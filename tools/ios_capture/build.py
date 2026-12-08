#!/usr/bin/env python3
"""Builds site/assets/ios from iOS Simulator captures (see README.md for how to capture them).

  python3 tools/ios_capture/build.py [--work tools/ios_capture/work] [--only light|dark|icons]

Needs: numpy, pillow, scipy (pip install -r tools/ios_capture/requirements.txt).
"""
import argparse
import json
import os
import pathlib
import shutil

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

from iosx import (S, Corner, dim_ratio, feather, glyphmask, inpaint, load, overlay, patch, px, rectmask,
                  rim_delta, save_rgb, save_rgba, unpremultiply)

ROOT = pathlib.Path(__file__).resolve().parents[2]
WEBP = dict(quality=92, method=6)

# Where SpringBoard put things on iPhone 17 / iOS 27 (pt), measured from the captures.
STATUS_TIME, STATUS_ICONS = (30, 14, 120, 52), (262, 14, 402, 56)
PILL, PILL_TEXT, DOCK = (161.33, 703.67, 240.67, 733.67), (166, 707, 237, 731), (16.67, 753.67, 385.67, 857)
HOME_INDICATOR, LOCK_CLOCK = (120, 852, 282, 874), (40, 76, 362, 214)
CAL_WIDGET = (211.67, 90, 376, 254.33)
ICONS_A = {  # layout A (see layout.py): slot -> app
    'news': (30.33, 290.67), 'health': (122.67, 290.67), 'contacts': (215.67, 290.67), 'reminders': (308, 290.67),
    'photos': (30.33, 391), 'maps': (122.67, 391),
    'wallet': (36.67, 773.33), 'fitness': (124.67, 773.33), 'messages': (213.33, 773.33), 'settings': (301.33, 773.33)}
ICONS_P2 = {'safari': (30.33, 90), 'calendar': (122.67, 90), 'files': (308, 90), 'passwords': (215.67, 190.33)}


def walls(ref, sfx, out):
    """Clean home + dimmed lock wallpapers, and the glass dock / pill / notification platter, for one appearance."""
    clean, lock, notif = load(ref / f'clean{sfx}.png'), load(ref / f'lock2{sfx}.png'), load(ref / f'notif_lock{sfx}.png')
    lock_c = clear_lock_ui(lock)
    home = clean
    for box in (STATUS_TIME, STATUS_ICONS, (150, 695, 252, 742), (6, 744, 396, 868)):
        home = patch(home, lock_c, box)
    lockw = patch(lock_c, home, LOCK_CLOCK)
    ratio = dim_ratio(notif, lock, skip_rows=[(1945, 2400), (340, 640)])
    lock_dim = lockw * ratio[:, None, None]
    print(f'  [{sfx or "light"}] notification dimming: top {ratio[300]:.3f}  middle {ratio[1300]:.3f}  bottom {ratio[-1]:.3f}')
    for n, im in (('home', home), ('lock', lock_dim)):
        save_rgb(im, out / f'wall-{n}{sfx}@3x.webp', quality=90, method=6)
        Image.open(out / f'wall-{n}{sfx}@3x.webp').resize((804, 1748), Image.LANCZOS).save(out / f'wall-{n}{sfx}@2x.webp', quality=90, method=6)
    geo = {}
    rgb, a, geo['dock'] = overlay(clean, home, DOCK)
    save_rgba(rgb, a, out / f'dock{sfx}.webp', **WEBP)
    rgb, a, geo['pill'] = overlay(clean, home, PILL, text_box=PILL_TEXT)
    save_rgba(rgb, a, out / f'pill{sfx}.webp', **WEBP)
    rgb, a, geo['notif'] = platter(notif, lock_dim)
    save_rgba(rgb, a, out / f'notif{sfx}.webp', **WEBP)
    return home, geo


def clear_lock_ui(lock):
    """Removes the lock screen's status glyphs, the little bar under them and the home indicator. They always sit in
    the same boxes, so the boxes are filled outright. Capture the lock screen while the "Swipe up to open" hint is
    off (iOS pulses it): with the hint showing, the home indicator sits higher."""
    boxes = [(284, 22, 371, 43), (300, 45, 354, 52), (126, 858, 276, 869)]
    out = lock.copy()
    for b in boxes:
        x0, y0, x1, y1 = px(*b)
        # seed: per column, linear blend between the rows just above and below the box, then smooth
        top, bot = out[y0 - 2:y0].mean(0), out[y1:y1 + 2].mean(0)
        t = np.linspace(0, 1, y1 - y0)[:, None, None]
        out[y0:y1, x0:x1] = top[None, x0:x1] * (1 - t) + bot[None, x0:x1] * t
        out = inpaint(out, rectmask(out.shape, *b), iters=400)
    return out


def platter(nl, dimmed):
    """Notification platter without its icon and text (they are drawn by the page)."""
    d = np.abs(nl - dimmed).max(2)
    m = d > 6
    m[:1900] = False
    m[2450:] = False
    m = ndi.binary_fill_holes(ndi.binary_closing(m, iterations=8))
    lab, _ = ndi.label(m)
    m = lab == (np.bincount(lab.ravel())[1:].argmax() + 1)
    ys, xs = np.where(m)
    y0, y1, x0, x1 = ys.min() - 6, ys.max() + 7, xs.min() - 6, xs.max() + 7
    crop = nl[y0:y1, x0:x1].copy()
    mm = m[y0:y1, x0:x1]
    inner = ndi.binary_erosion(mm, iterations=20)
    med = np.stack([ndi.median_filter(crop[..., c], size=41) for c in range(3)], -1)
    g = ndi.binary_dilation((np.abs(crop - med).max(2) > 10) & inner, iterations=4)
    # The app icon sits at x 25..69 pt: fill each row linearly between the glass on both sides.
    ix0, ix1 = int(23 * S) - x0, int(71 * S) - x0
    iy0, iy1 = int(689 * S) - y0, int(739 * S) - y0
    g[iy0:iy1, ix0:ix1] = False
    crop = inpaint(crop, g, init=med, iters=2500)
    L, R = crop[iy0:iy1, ix0 - 4:ix0 - 1].mean(1), crop[iy0:iy1, ix1 + 1:ix1 + 4].mean(1)
    t = np.linspace(0, 1, ix1 - ix0)[None, :, None]
    fill = L[:, None, :] * (1 - t) + R[:, None, :] * t
    tex = crop[iy0:iy1, ix1 + 30:ix1 + 30 + (ix1 - ix0)]
    hp = tex - np.stack([ndi.gaussian_filter(tex[..., c], 3) for c in range(3)], -1)
    w = np.clip(np.minimum(np.arange(iy1 - iy0), np.arange(iy1 - iy0)[::-1]) / 10, 0, 1)[:, None, None]
    crop[iy0:iy1, ix0:ix1] = crop[iy0:iy1, ix0:ix1] * (1 - w) + (fill + hp) * w
    a = feather(ndi.binary_dilation(mm, iterations=2), 1.2)
    return crop, a, [x0 / S, y0 / S, (x1 - x0) / S, (y1 - y0) / S]


def widget_plate(src, home, corner, e, out_path, light):
    """The Calendar widget's plate with its text removed (used for the portfolio's own widgets)."""
    a = px(*CAL_WIDGET)
    c = src[a[1]:a[3], a[0]:a[2]].copy()
    al = corner.raster(c.shape[1], c.shape[0], e)
    c = unpremultiply(c, home[a[1]:a[3], a[0]:a[2]], al)
    inside = ndi.binary_erosion(al > 0.98, iterations=24)
    g, bg = glyphmask(c, inside, thr=12, grow=4, size=61)
    c = inpaint(c, g, init=bg, iters=1500)
    save_rgba(c, al, out_path, quality=94, method=6)


def widget_extent(src, home, corner):
    a = px(*CAL_WIDGET)
    hard = np.abs(src[a[1]:a[3], a[0]:a[2]] - home[a[1]:a[3], a[0]:a[2]]).max(2) > 10
    return corner.fit([hard], hard.shape[1], hard.shape[0], np.arange(100, 125, 1))[0]


def icons(ref, home, corner, out):
    A, P2 = load(ref / 'layoutA.png'), load(ref / 'page2.png')
    size = 64 * S
    hard = [np.abs(src[px(y)[0]:px(y + 64)[0], px(x)[0]:px(x + 64)[0]] - home[px(y)[0]:px(y + 64)[0], px(x)[0]:px(x + 64)[0]]).max(2) > 10
            for src, (x, y) in [(A, ICONS_A['news']), (A, ICONS_A['health']), (A, ICONS_A['reminders']), (P2, ICONS_P2['safari']), (P2, ICONS_P2['files'])]]
    e, err = corner.fit(hard, size, size, np.arange(55, 75, 0.5))
    print(f'  icon corner extent {e / S:.3f} pt (mismatch {err} px)')
    M = corner.raster(size, size, e)
    cut = {}
    for table, src in ((ICONS_A, A), (ICONS_P2, P2)):
        for name, (x, y) in table.items():
            sl = (slice(px(y)[0], px(y)[0] + size), slice(px(x)[0], px(x)[0] + size))
            rgb = unpremultiply(src[sl], home[sl], M)
            cut[name] = rgb
            if name in ('contacts', 'reminders', 'photos', 'maps', 'safari', 'messages', 'settings', 'calendar', 'files', 'wallet', 'news'):
                save_rgba(rgb, M, out / f'icon-{name}.webp', **WEBP)

    def glassify(img, ref_name, path):
        base = np.asarray(img.convert('RGB').resize((size, size), Image.LANCZOS), np.float32)
        save_rgba(base + rim_delta(cut[ref_name], M), M, path, **WEBP)

    glassify(Image.open(ROOT / 'site/assets/icons/magnit.png'), 'passwords', out / 'icon-magnit.webp')
    glassify(Image.open(ROOT / 'site/assets/icons/sawab.png'), 'messages', out / 'icon-sawab.webp')
    glassify(Image.open(ROOT / 'site/assets/icons/camping.png'), 'messages', out / 'icon-camping.webp')
    li = Image.new('RGB', (576, 576), (10, 102, 194))
    ImageDraw.Draw(li).text((288, 300), 'in', font=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 300, index=1), fill='white', anchor='mm')
    glassify(li, 'messages', out / 'icon-linkedin.webp')
    mail = ref / 'mac-mail.png'  # macOS Mail icon (same artwork; the Simulator has no Mail app), 1024 px
    if mail.exists():
        mm = np.asarray(Image.open(mail).convert('RGBA').crop((100, 100, 924, 924)).resize((size, size), Image.LANCZOS), np.float32)
        save_rgba(mm[..., :3] / np.maximum(mm[..., 3:] / 255, 1e-3), M, out / 'icon-mail.webp', **WEBP)
    return e


def status_glyphs(ref, home, out):
    """Signal / Wi-Fi / battery, from a white app background and from the wallpaper (two backgrounds = exact alpha)."""
    Lg, C2 = load(ref / 'settings_light.png'), load(ref / 'clean.png')
    x0, x1, y0, y1 = 862, 1102, 75, 121
    l, c, b = Lg[y0:y1, x0:x1], C2[y0:y1, x0:x1], home[y0:y1, x0:x1]
    sat = lambda a: a.max(2) - a.min(2)
    bx = np.where(((sat(l) > 40) | (sat(c) > 40)).any(0))[0].min() - 6
    W = l.shape[1]
    glyph = np.arange(W)[None, :] < bx
    a = np.where(glyph, (np.clip((255 - l.min(2)) / 255, 0, 1) + np.clip(((c - b) / np.maximum(255 - b, 8)).max(2), 0, 1)) / 2, 0)
    ab = np.nan_to_num(np.clip(1 - (l - c).sum(2) / np.where(np.abs((255 - b).sum(2)) < 30, np.nan, (255 - b).sum(2)), 0, 1))
    F = unpremultiply(c, b, ab)
    for name, ink in (('white', 255), ('black', 0)):
        rgb = np.where(glyph[..., None], ink, np.clip(F, 0, 255))
        save_rgba(rgb, np.where(glyph, a, ab), out / f'sbar-icons-{name}.png')


def back_buttons(ref, out):
    """The Liquid Glass back button of a Settings sub-page (44 pt at 16, 62), cut out with a 3 pt margin."""
    for mode, bg in (('light', (242, 242, 247)), ('dark', (0, 0, 0))):
        f = ref / f'set_general_{mode}.png'
        if not f.exists():
            continue
        c = load(f)[59 * S:59 * S + 150, 13 * S:13 * S + 150]
        yy, xx = np.mgrid[0:150, 0:150]
        r = np.hypot(xx - 74.5, yy - 74.5)
        d = np.abs(c - np.array(bg, np.float32)).max(2)
        a = np.clip(np.where(r <= 66, 1, d / 12), 0, 1) * np.clip((74 - r) / 3, 0, 1)
        save_rgba(c, a, out / f'back-{mode}.webp', quality=94, method=6)


def chrome(work, out):
    for f, dst in (('PhoneComposite', 'bezel'), ('Mute_BTN', 'mute-btn'), ('Vol_BTN', 'vol-btn'), ('X_Power_BTN', 'power-btn')):
        src = work / 'dev' / f'{f}.svg'
        if src.exists():
            shutil.copy(src, out / f'{dst}.svg')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--work', default=str(pathlib.Path(__file__).parent / 'work'))
    ap.add_argument('--out', default=str(ROOT / 'site/assets/ios'))
    ap.add_argument('--only', choices=['light', 'dark', 'icons'])
    args = ap.parse_args()
    work, out = pathlib.Path(args.work), pathlib.Path(args.out)
    ref = work / 'ref'
    out.mkdir(parents=True, exist_ok=True)
    corner = Corner(work / 'dev' / 'mask.svg')
    geo = {}
    home = None
    if args.only in (None, 'light', 'icons'):
        print('light')
        home, geo['light'] = walls(ref, '', out) if args.only != 'icons' else (load(out / 'wall-home@3x.webp'), {})
    if args.only in (None, 'icons'):
        e = icons(ref, home, corner, out)
        status_glyphs(ref, home, out)
        back_buttons(ref, out)
        chrome(work, out)
        geo['icon_extent_pt'] = e / S
    if args.only in (None, 'light'):
        we = widget_extent(load(ref / 'layoutA.png'), home, corner)
        geo['widget_extent_pt'] = we / S
        widget_plate(load(ref / 'layoutA.png'), home, corner, we, out / 'widget-light.webp', True)
    if args.only in (None, 'dark') and (ref / 'clean_dark.png').exists():
        print('dark')
        home_d, geo['dark'] = walls(ref, '_dark', out)
        we = geo.get('widget_extent_pt', 37.333) * S
        widget_plate(load(ref / 'layoutA_dark.png'), home_d, corner, we, out / 'widget-dark.webp', False)
    json.dump(geo, open(work / 'geometry.json', 'w'), indent=1)
    print(json.dumps(geo))


if __name__ == '__main__':
    os.chdir(pathlib.Path(__file__).parent)
    main()
