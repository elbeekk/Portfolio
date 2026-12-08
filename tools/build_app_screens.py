#!/usr/bin/env python3
"""Build the in-phone app screens (site/assets/screens/*.webp) as true iPhone 17 frames.

Every output is 804 x 1748 px = the mockup's 402 x 874 pt screen at 2x, edge to edge, so an app fills
the phone exactly like a real launch: no letterboxing, no black bands. The phone draws its own live
status bar on top, so any status bar baked into a capture is erased here.

Sources (not in this repo):
  Magnit: ~/StudioProjects/magnit/mobile/docs/appstore/raw-delivery/uz/*.png
          raw iPhone 17 Simulator captures, 1206 x 2622 (402 x 874 pt @3x): same device as the mockup.
  Sawab:  apps-demo-patches/sawab/files/demo_screenshots/*.png
          Flutter web captures, 780 x 1688 (390 x 844 pt @2x) with a 10 pt black strip and rounded
          black corners at the top and no status bar. They are cropped, widened to 402 pt, given a
          62 pt status-bar safe area, and brought back to 874 pt by dropping only flat rows (empty
          gaps between sections), never rows with content or the bottom navigation.
  Camping: tools/ios_capture/work/camping/*.png (git-ignored)
          the Swift Student Challenge app (github.com/elbeekk/Camping, a .swiftpm). Captured on the
          iPhone 17 Simulator, light mode, `simctl status_bar override --time 9:41`:
            xcodebuild -scheme Camping -destination 'platform=iOS Simulator,name=iPhone 17' build
            (Playgrounds apps build to a bare executable: wrap it with its *_AppModule.bundle and an
            Info.plist that has UILaunchScreen into Camping.app, `codesign -s -`, then simctl install)
            simctl spawn <udid> defaults write elbek.Campy hasSeenOnboarding -bool true
            home.png (launch) -> category.png (First 10 Minutes) -> topic.png (The STOP Method),
            each with `simctl io <udid> screenshot`. Those captures have 4 px black rows at the top and
            bottom edge; they are repainted from their neighbours.

Usage:  python3 tools/build_app_screens.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'site' / 'assets' / 'screens'
MAGNIT = Path.home() / 'StudioProjects/magnit/mobile/docs/appstore/raw-delivery/uz'
CAMPING = ROOT / 'tools/ios_capture/work/camping'
SAWAB = ROOT / 'apps-demo-patches/sawab/files/demo_screenshots'

W, H = 804, 1748            # 402 x 874 pt @2x
SB = 62 * 2                 # iPhone 17 status-bar safe area, px @2x
QUALITY = 84


def save(img, name):
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f'{name}.webp'
    img.convert('RGB').save(path, 'WEBP', quality=QUALITY, method=6)
    print(f'{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB')


# ---------- Magnit: native frames, erase the frozen "09:41" status bar ----------
def erase_status_bar(img):
    """Repaint the time and the status glyphs with the background, column by column.

    Each column is a vertical blend between a row above the glyphs (y = 8 pt) and one below them
    (y = 52 pt), which keeps flat colours and the soft vertical gradients these headers use.
    """
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    s = a.shape[1] / 402                     # px per pt
    top, bot = int(8 * s), int(52 * s)
    y0, y1 = int(12 * s), int(50 * s)
    t = ((np.arange(y0, y1) - top) / (bot - top))[:, None, None]
    for x0, x1 in ((16, 140), (268, 392)):   # time (leading ear), glyphs (trailing ear)
        c0, c1 = int(x0 * s), int(x1 * s)
        a[y0:y1, c0:c1] = a[top, c0:c1][None] * (1 - t) + a[bot, c0:c1][None] * t
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def magnit(src, name):
    img = erase_status_bar(Image.open(MAGNIT / src))
    save(img.resize((W, H), Image.LANCZOS), name)


# ---------- Camping: own Simulator captures, black edge rows + frozen status bar removed ----------
def camping(src, name, edge=4):
    a = np.asarray(Image.open(CAMPING / src).convert('RGB')).copy()
    a[:edge] = a[edge]                       # the Simulator's 4 px black rows at the top and bottom
    a[-edge:] = a[-edge - 1]
    save(erase_status_bar(Image.fromarray(a)).resize((W, H), Image.LANCZOS), name)


# ---------- Sawab: rebuild into an iPhone 17 frame ----------
def drop_flat_rows(a, count, lo, hi):
    """Remove `count` rows in [lo, hi) that equal the row above them (empty gaps), spreading the cut
    over every gap and keeping at least 40% of each so the spacing still reads naturally."""
    diff = np.abs(np.diff(a.astype(np.int16), axis=0)).max(axis=(1, 2))
    flat = np.zeros(len(a), bool)
    flat[1:] = diff <= 3
    runs, y = [], lo
    while y < hi:
        if flat[y]:
            start = y
            while y < hi and flat[y]:
                y += 1
            runs.append([start, y])
        else:
            y += 1
    budget = [int((e - s) * 0.6) for s, e in runs]
    if sum(budget) < count:
        raise SystemExit(f'not enough empty rows: need {count}, have {sum(budget)}')
    take = [0] * len(runs)
    while sum(take) < count:                 # one row at a time from the gap with most room left
        i = max(range(len(runs)), key=lambda k: budget[k] - take[k])
        take[i] += 1
    keep = np.ones(len(a), bool)
    for (s, e), n in zip(runs, take):
        mid = (s + e) // 2
        keep[mid - n // 2: mid - n // 2 + n] = False
    return a[keep]


def fill_corners(img, box=72):
    """The web captures have black rounded screen corners baked in at the top. Flood-fill each one from
    the screen corner over pixels clearly darker than the page (text near the corner is not connected
    to it, so it stays), grow it by a pixel for the anti-aliased rim, and paint it with the page colour
    of that row, sampled in the middle third of the screen (the edges have buttons)."""
    from scipy import ndimage
    a = np.asarray(img).copy()
    f = a[:box].astype(np.float32)
    lum = f[..., 0] * 0.299 + f[..., 1] * 0.587 + f[..., 2] * 0.114
    w = a.shape[1]
    mid = slice(w // 3, 2 * w // 3)
    page_lum = np.median(lum[:, mid])
    page_rgb = np.median(a[:box, mid], axis=1).astype(np.uint8)   # one colour per row
    for x0, seed in ((0, (0, 0)), (w - box, (0, box - 1))):
        labels, _ = ndimage.label(lum[:, x0:x0 + box] < page_lum * 0.88)
        if not labels[seed]:
            continue
        mask = ndimage.binary_dilation(labels == labels[seed])
        ys, xs = np.where(mask)
        a[ys, x0 + xs] = page_rgb[ys]
    return Image.fromarray(a)


def sawab(src, name, hero=False, nav=180, crop=20):
    img = Image.open(SAWAB / src).convert('RGB')
    img = img.crop((0, crop, img.width, img.height))         # the 10 pt black strip
    if crop:
        img = fill_corners(img)                                  # and the rounded corners under it
    img = img.resize((W, round(img.height * W / img.width)), Image.LANCZOS)
    a = np.asarray(img)
    a = drop_flat_rows(a, len(a) + SB - H, 40, len(a) - nav)   # keep the bottom navigation intact
    if hero:
        # The photo runs under the status bar, as in a real app: its top edge, stretched up and
        # defocused (the round buttons sit on that edge, so a plain mirror would reflect them).
        strip = Image.fromarray(np.repeat(a[:1], SB + 40, axis=0)).filter(ImageFilter.GaussianBlur(24))
        top = np.asarray(strip)[:SB]
        fade = np.linspace(1, 0, 24)[:, None, None]             # melt the seam into the photo
        a = a.copy()
        a[:24] = (top[-1:] * fade + a[:24] * (1 - fade)).astype(np.uint8)
    else:
        # Extend the header background: its most common colour (a button may touch the first row).
        row = a[0].reshape(-1, 3)
        colors, counts = np.unique(row, axis=0, return_counts=True)
        top = np.broadcast_to(colors[counts.argmax()], (SB, W, 3)).astype(np.uint8)
    save(Image.fromarray(np.concatenate([top, a])), name)


if __name__ == '__main__':
    magnit('01-home-delivery.png', 'magnit-home')
    magnit('02-catalog.png', 'magnit-catalog')
    magnit('03-cart.png', 'magnit-cart')
    camping('home.png', 'camping-home')
    camping('category.png', 'camping-category')
    camping('topic.png', 'camping-topic')
    sawab('01_home.png', 'sawab-home')
    sawab('03_product.png', 'sawab-product', hero=True, nav=150)
    sawab('04_cart.png', 'sawab-cart', nav=150, crop=0)   # captured without the strip
