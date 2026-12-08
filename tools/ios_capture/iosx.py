"""Image helpers for turning iOS Simulator screenshots into web assets.

All coordinates passed around are in points (pt); screenshots are 3x (1 pt = 3 px).
"""
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi

S = 3  # Simulator screenshots of iPhone 17 are @3x
K4 = np.array([[0, .25, 0], [.25, 0, .25], [0, .25, 0]], np.float32)


def load(path):
    return np.asarray(Image.open(path).convert('RGB')).astype(np.float32)


def save_rgb(a, path, **kw):
    Image.fromarray(np.clip(a, 0, 255).round().astype(np.uint8)).save(path, **kw)


def save_rgba(rgb, alpha01, path, **kw):
    out = np.dstack([np.clip(rgb, 0, 255), np.clip(alpha01, 0, 1) * 255]).round().astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(path, **kw)


def px(*v):
    return [int(round(x * S)) for x in v]


def rectmask(shape, x0, y0, x1, y1):
    m = np.zeros(shape[:2], bool)
    a = px(x0, y0, x1, y1)
    m[a[1]:a[3], a[0]:a[2]] = True
    return m


def feather(mask, r):
    im = Image.fromarray((mask.astype(np.float32) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    return np.asarray(im, np.float32) / 255


def inpaint(img, mask, init=None, iters=3000):
    """Harmonic (Laplace) fill of `mask`, good for smooth wallpaper and glass."""
    ys, xs = np.where(mask)
    if not len(ys):
        return img
    y0, y1, x0, x1 = max(ys.min() - 4, 0), ys.max() + 5, max(xs.min() - 4, 0), xs.max() + 5
    sub = img[y0:y1, x0:x1].copy()
    m = mask[y0:y1, x0:x1]
    if init is not None:
        sub[m] = init[y0:y1, x0:x1][m]
    for _ in range(iters):
        for c in range(3):
            sm = ndi.convolve(sub[..., c], K4, mode='nearest')
            sub[..., c][m] = sm[m]
    out = img.copy()
    out[y0:y1, x0:x1] = sub
    return out


def median_bg(img, region, size):
    ys, xs = np.where(region)
    y0, y1, x0, x1 = max(ys.min() - size, 0), ys.max() + size + 1, max(xs.min() - size, 0), xs.max() + size + 1
    bg = img.copy()
    sub = img[y0:y1, x0:x1]
    bg[y0:y1, x0:x1] = np.stack([ndi.median_filter(sub[..., c], size=size) for c in range(3)], -1)
    return bg


def glyphmask(img, region, thr=24, grow=5, size=31):
    """Pixels inside `region` that stand out from a median-filtered background (text, glyphs)."""
    bg = median_bg(img, region, size)
    d = (np.abs(img - bg).max(2) > thr) & region
    return ndi.binary_dilation(d, iterations=grow), bg


def remove_glyphs(img, boxes, thr=24, size=121, iters=4000):
    """Inpaint text/glyphs inside the given pt boxes (status bar, home indicator, ...)."""
    mask = np.zeros(img.shape[:2], bool)
    init = img.copy()
    for box, t, sz in boxes:
        m, bg = glyphmask(img, rectmask(img.shape, *box), thr=t, size=sz)
        mask |= m
        init[m] = bg[m]
    return inpaint(img, mask, init=init, iters=iters)


def patch(base, src, box, r=8):
    """Replace a pt box of `base` with `src`, brightness-matched on a ring around it, feathered."""
    m = rectmask(base.shape, *box)
    ring = ndi.binary_dilation(m, iterations=30) & ~ndi.binary_dilation(m, iterations=10)
    off = (base[ring] - src[ring]).mean(0)
    f = feather(m, r)[..., None]
    return base * (1 - f) + (src + off) * f


def overlay(src, bg, box, pad=3, thr=6, text_box=None):
    """Cut a UI element (dock, pill, platter) out of `src` where it differs from the clean wallpaper `bg`.
    Returns (rgb, alpha, [x, y, w, h] in pt)."""
    x0, y0, x1, y1 = px(box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad)
    c = src[y0:y1, x0:x1].copy()
    b = bg[y0:y1, x0:x1]
    d = np.abs(c - b).max(2) > thr
    d = ndi.binary_fill_holes(ndi.binary_closing(d, iterations=6))
    lab, _ = ndi.label(d)
    d = lab == (np.bincount(lab.ravel())[1:].argmax() + 1)
    a = feather(ndi.binary_dilation(d, iterations=3), 1.5)
    if text_box is not None:
        tb = np.zeros(d.shape, bool)
        t = px(*text_box)
        tb[t[1] - y0:t[3] - y0, t[0] - x0:t[2] - x0] = True
        g, gb = glyphmask(c, tb, thr=14, grow=3)
        c = inpaint(c, g, init=gb)
    return c, a, [x0 / S, y0 / S, (x1 - x0) / S, (y1 - y0) / S]


# ---------- Apple's continuous ("squircle") corner, taken from the Simulator framebuffer mask ----------
class Corner:
    def __init__(self, mask_svg):
        d = re.search(r'd="(M [^"]+)"', open(mask_svg).read()).group(1)
        toks = re.findall(r'[MCLZ]|-?[\d.]+', d)
        seq, cur, buf = [], None, []
        for t in toks:
            if t in 'MCLZ':
                cur = t
                continue
            buf.append(float(t))
            if cur == 'C' and len(buf) == 6:
                seq.append(buf)
                buf = []
            elif cur in 'ML' and len(buf) == 2:
                buf = []
        w = float(re.search(r'viewBox="0 0 ([\d.]+)', open(mask_svg).read()).group(1))
        self.corner = []
        for v in seq:
            self.corner.append(v)
            if abs(v[4] - w) < 1e-3:
                break
        self.W = w
        self.E = w - float(re.search(r'M ([\d.]+) 0', d).group(1))  # corner extent in mask px

    def path(self, w, h, e):
        """SVG path of a continuous-corner rect, size w x h, corner extent e (same units)."""
        s = e / self.E
        f = lambda x, y: f'{x:.2f} {y:.2f}'
        tr = lambda x, y: (w - e + (x - (self.W - self.E)) * s, y * s)
        br = lambda x, y: (lambda X, Y: (w - Y, h - e + (X - (w - e))))(*tr(x, y))
        bl = lambda x, y: (lambda X, Y: (e - (X - (w - e)), h - Y))(*tr(x, y))
        tl = lambda x, y: (lambda X, Y: (Y, e - (X - (w - e))))(*tr(x, y))
        out = [f'M {f(e, 0)}', f'L {f(w - e, 0)}']
        for fn, line in ((tr, f'L {f(w, h - e)}'), (br, f'L {f(e, h)}'), (bl, f'L {f(0, e)}'), (tl, 'Z')):
            for v in self.corner:
                out.append('C ' + ' '.join(f(*fn(v[i], v[i + 1])) for i in (0, 2, 4)))
            out.append(line)
        return ' '.join(out)

    def raster(self, w, h, e, ss=6):
        """Anti-aliased alpha mask (float 0..1) of size round(w) x round(h) px."""
        cmds = []
        for t in re.findall(r'[MLCZ]|-?[\d.]+', self.path(w, h, e)):
            if t in 'MLCZ':
                cmds.append([t])
            else:
                cmds[-1].append(float(t))
        poly, cp = [], None
        for c in cmds:
            if c[0] in 'ML':
                cp = (c[1], c[2])
                poly.append(cp)
            elif c[0] == 'C':
                p0, c1, c2, p3 = map(np.array, (cp, c[1:3], c[3:5], c[5:7]))
                for t in np.linspace(0, 1, 16)[1:]:
                    poly.append(tuple((1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * c1 + 3 * (1 - t) * t ** 2 * c2 + t ** 3 * p3))
                cp = tuple(p3)
        im = Image.new('L', (int(round(w * ss)), int(round(h * ss))), 0)
        ImageDraw.Draw(im).polygon([(x * ss, y * ss) for x, y in poly], fill=255)
        return np.asarray(im.resize((int(round(w)), int(round(h))), Image.LANCZOS), np.float32) / 255

    def fit(self, samples, w, h, extents):
        """Best corner extent (px) for hard masks `samples` of size w x h px."""
        best = None
        for e in extents:
            m = self.raster(w, h, e) > 0.5
            err = sum(np.abs(m ^ s).sum() for s in samples)
            if best is None or err < best[1]:
                best = (float(e), int(err))
        return best


def unpremultiply(c, bg, alpha):
    """Recover the foreground of an anti-aliased edge composited over a known background."""
    a = alpha[..., None]
    return np.where(a > 0.02, (c - (1 - a) * bg) / np.maximum(a, 1e-3), 0)


def rim_delta(icon_rgb, mask):
    """Liquid Glass edge shading of a real icon, as a luminance-only delta (to put on custom icons)."""
    inside = mask > 0.99
    dist = ndi.distance_transform_edt(inside)
    band = (dist < 14) & (mask > 0.01)
    src = (dist >= 14) & (dist < 20)
    idx = ndi.distance_transform_edt(~src, return_distances=False, return_indices=True)
    fill = icon_rgb[idx[0], idx[1]]
    fill = np.stack([ndi.gaussian_filter(fill[..., c], 4) for c in range(3)], -1)
    delta = np.where(band[..., None], icon_rgb - fill, 0) * np.clip((14 - dist) / 6, 0, 1)[..., None]
    return np.repeat(delta.mean(2, keepdims=True), 3, 2)


def dim_ratio(with_notif, without, skip_rows):
    """Per-row brightness ratio iOS applies to the lock wallpaper while a notification is shown."""
    H = with_notif.shape[0]
    ratio = np.full(H, np.nan)
    valid = np.abs(with_notif - without).max(2) < 60
    for y in range(H):
        if any(a <= y <= b for a, b in skip_rows):
            continue
        v = valid[y] & (without[y].mean(1) > 20)
        if v.sum() > 200:
            ratio[y] = np.median(with_notif[y, v].mean(1) / without[y, v].mean(1))
    ys = np.arange(H)
    ok = ~np.isnan(ratio)
    return np.clip(np.polyval(np.polyfit(ys[ok], ratio[ok], 6), ys), 0, 1)
