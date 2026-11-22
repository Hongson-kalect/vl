"""Tách mỗi bộ phận thành lõi mực sạch + tiểu tiết riêng (bóng mờ, ửng đỏ, bóng má) và áp lên khuôn mặt trống.
Chạy: python t9_layers2.py [faceless.png]   (mặc định adult/faceless2.png)"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(__file__))
import t8_apply as T8
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
FACE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(A, 'faceless2.png')
TG = dict(top=64, chin=424, cx=385)          # đỉnh đầu / cằm / tâm của khuôn mặt trống mới
face = Image.open(FACE).convert('RGBA')
NAMES = ['base', 'base+1', 'base+2', 'base3', 'base4', 'base5', 'base6', 'base7']
for s in ('eyes_core', 'eyes_shade', 'nose_core', 'nose_shade', 'mouth_core', 'mouth_shade', 'blush', 'shade'): os.makedirs(os.path.join(OUT, s), exist_ok=True)
def lum(a): return a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11
def split_part(p, k):
    p = T8.clean_part(p, k); a = np.asarray(p).astype(float); al = a[..., 3] / 255.0; rgb = a[..., :3]
    l = lum(rgb); mx = rgb.max(2); mn = rgb.min(2); chroma = (mx - mn)            # độ bão hoà thô
    dark = np.clip((120 - l) / 30, 0, 1); Hh, Ww = al.shape; yy, xx = np.mgrid[0:Hh, 0:Ww]
    core = dark
    if k == 'nose': core = dark * np.clip((yy - 0.40 * Hh) / (0.12 * Hh), 0, 1)          # sống mũi/bóng hai bên là tiểu tiết, lõi chỉ có cánh mũi + chóp
    if k == 'mouth':                                                                       # thân môi nằm trong elip quanh miệng; ngoài elip (bóng cằm, vệt) là tiểu tiết
        ell = np.clip(1.6 - np.sqrt(((xx - Ww / 2) / (0.40 * Ww)) ** 2 + ((yy - 0.50 * Hh) / (0.42 * Hh)) ** 2) * 1.0, 0, 1)
        core = np.maximum(dark, np.clip((al - 0.25) / 0.4, 0, 1)) * ell
    core = np.clip(ndi.gaussian_filter(core, 0.5), 0, 1)
    ca = al * core; sa = al * (1 - core)
    def mk(alpha): b = a.copy(); b[..., 3] = np.clip(alpha, 0, 1) * 255; return Image.fromarray(b.astype(np.uint8), 'RGBA')
    return mk(ca), mk(sa * 0.9)
def get_parts(n):
    out = {}
    for k in ('eyes', 'nose', 'mouth'):
        b = T8.BOX[n][k]; full = Image.open(os.path.join(OUT, k, n + '.png')).convert('RGBA').crop(b)
        c, s = split_part(full, k); out[k] = (c, s, b)
    return out
# --- 2. ửng đỏ + bóng má/thái dương từ khung mặt đã khớp màu ---
    a = a / 255.0; a = np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92)
    M = np.array([[.4124564, .3575761, .1804375], [.2126729, .7151522, .0721750], [.0193339, .1191920, .9503041]])
    xyz = a @ M.T / np.array([.95047, 1, 1.08883]); f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def lab(a):
    a = a / 255.0; a = np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92)
    M = np.array([[.4124564, .3575761, .1804375], [.2126729, .7151522, .0721750], [.0193339, .1191920, .9503041]])
    xyz = a @ M.T / np.array([.95047, 1, 1.08883]); f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def make_extras(n):
    fr = np.asarray(Image.open(os.path.join(OUT, 'frame_match', n + '.png')).convert('RGBA')).astype(float)
    rgb = fr[..., :3]; sil = fr[..., 3] > 200; H, W = sil.shape; yy, xx = np.mgrid[0:H, 0:W]
    top, chin, cx = T8.S[n]
    inner = ndi.binary_erosion(sil, iterations=14) & (yy < chin - 6) & (yy > 215)
    B = T8.BOX[n]; excl = np.zeros_like(inner)
    for k in ('eyes', 'nose', 'mouth'):
        b = B[k]; excl |= (xx >= b[0] - 6) & (xx < b[2] + 6) & (yy >= b[1] - 6) & (yy < b[3] + 6)
    # ửng đỏ chỉ lấy vùng má (không lấy trong hộp bộ phận)
    L = lab(rgb); ref = np.median(L[ndi.binary_erosion(sil, iterations=14) & (yy < 190) & (yy > 105)], 0)
    ea = L[..., 1] - ref[1]
    exw = 1 - np.clip(ndi.gaussian_filter(excl.astype(float), 6) * 1.4, 0, 1)      # loại trừ mềm, không để lộ ô chữ nhật
    bl = np.clip((ea - 2.0) / 7.0, 0, 0.5) * inner * exw
    bl = ndi.gaussian_filter(bl, 3.5)
    sh = np.clip((ref[0] - L[..., 0] - 4.0) / 24.0, 0, 0.5) * inner * exw * np.clip((yy - 215) / 25.0, 0, 1)
    sh = ndi.gaussian_filter(sh, 2.5)
    pink = np.zeros((H, W, 4), np.uint8); pink[..., :3] = (214, 132, 132); pink[..., 3] = (bl * 255).astype(np.uint8)
    grey = np.zeros((H, W, 4), np.uint8); grey[..., :3] = (72, 70, 74); grey[..., 3] = (sh * 255).astype(np.uint8)
    return Image.fromarray(pink, 'RGBA'), Image.fromarray(grey, 'RGBA')
def place_overlay(base_im, layer, n):
    """Dán lớp phủ cả mặt (ửng đỏ / bóng): co giãn dọc theo tỉ lệ đầu-cằm rồi đặt vào khuôn mặt trống."""
    top, chin, cx = T8.S[n]; Hs = chin - top; Ht = TG['chin'] - TG['top']
    box = (230, top - 6, 540, chin + 8); crop = layer.crop(box)
    h = int(round(crop.height * Ht / Hs)); crop = crop.resize((crop.width, h), Image.LANCZOS)
    pos = (int(round(TG['cx'] - (cx - 230))), int(round(TG['top'] - 6 * Ht / Hs)))
    base_im.alpha_composite(crop, pos)
def compose(n, with_extras=False, shade_k=1.0):
    top_s, chin_s, cx_s = T8.S[n]; Hs = chin_s - top_s; Ht = TG['chin'] - TG['top']; im = face.copy()
    pink, grey = make_extras(n); parts = get_parts(n)
    if with_extras:
        if shade_k:
            g = np.asarray(grey).copy(); g[..., 3] = (g[..., 3] * shade_k).astype(np.uint8); place_overlay(im, Image.fromarray(g, 'RGBA'), n)
        place_overlay(im, pink, n)
        for k in ('eyes', 'nose', 'mouth'):
            c, s, b = parts[k]; _put(im, s, b, n, top_s, Hs, Ht, cx_s)
    for k in ('eyes', 'nose', 'mouth'):
        c, s, b = parts[k]; _put(im, c, b, n, top_s, Hs, Ht, cx_s)
    return im
def _put(im, p, b, n, top_s, Hs, Ht, cx_s):
    cx_src = (b[0] + b[2]) / 2; cy_src = (b[1] + b[3]) / 2
    cx = TG['cx'] + (cx_src - cx_s); cy = TG['top'] + (cy_src - top_s) * Ht / Hs
    im.alpha_composite(p, (int(round(cx - p.width / 2)), int(round(cy - p.height / 2))))
if __name__ == '__main__':
    CR = (225, 45, 545, 450); w = 250; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 8, h * 2 + 18), (252, 250, 245)); d = ImageDraw.Draw(sh)
    for i, n in enumerate(NAMES):
        pink, grey = make_extras(n); pink.save(os.path.join(OUT, 'blush', n + '.png')); grey.save(os.path.join(OUT, 'shade', n + '.png'))
        for k, (c, s, b) in get_parts(n).items(): c.save(os.path.join(OUT, k + '_core', n + '.png')); s.save(os.path.join(OUT, k + '_shade', n + '.png'))
        a = compose(n, False); b2 = compose(n, True); a.convert('RGB').save(os.path.join(A, 'f2_core_' + n + '.png')); b2.convert('RGB').save(os.path.join(A, 'f2_full_' + n + '.png'))
        sh.paste(a.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), (i * w, 18)); sh.paste(b2.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), (i * w, 18 + h))
        d.text((i * w + 4, 3), n, fill=(180, 0, 0))
    d.text((4, h + 4), '', fill=(0, 0, 0)); sh.save(os.path.join(A, 'f2_sheet.jpg'), quality=90)
