"""t205: so sánh CÁCH ĐỔI MÀU trên trang phục/hình CÓ SẴN (không vẽ lại) — doc 71 §2D.
 (1) xoay sắc (t103 hiện có);
 (2) "xoá về đen trắng rồi áp màu": bỏ màu gốc, giữ độ sáng, ánh xạ độ sáng qua thang màu của palette (tối->đậm, giữa->màu chính, sáng->nhạt);
 (3) như (2) nhưng chia VÙNG theo màu gốc (k-means 2-3 cụm trong Lab, chỉ để tách áo/đai/viền) rồi mỗi vùng một màu palette; da và tóc/mực giữ nguyên.
Ra figure_lib/thu_hanh_dong/doi_mau_luminance.jpg. Chạy: python t205_thu_doi_mau_luminance.py"""
import os, sys, colorsys
import numpy as np
from PIL import Image, ImageDraw
from scipy.cluster.vq import kmeans2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t103_outfit_color as T

D = os.path.dirname(os.path.abspath(__file__)); FIG = os.path.normpath(D + '/../../game/art/figure'); OUT = D + '/figure_lib/thu_hanh_dong'
PAL = [('Môn phái', '#3b5b8c', '#e8e4d8'), ('Quan phủ', '#8c2f2f', '#1f3b6e'), ('Tà phái', '#2a2a2a', '#9c1f1f'), ('Y dược', '#e8e4d8', '#3a6b4a')]
h2 = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255


def rgb2lab(rgb):
    m = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    c = np.where(rgb > 0.04045, ((rgb + 0.055) / 1.055) ** 2.4, rgb / 12.92); xyz = c @ m.T / np.array([0.95047, 1, 1.08883])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116); return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn; r, g, b = a[..., 0], a[..., 1], a[..., 2]; h = np.zeros_like(mx); m = d > 1e-6
    h[m & (mx == r)] = (((g - b)[m & (mx == r)] / d[m & (mx == r)]) % 6) / 6; h[m & (mx == g)] = (((b - r)[m & (mx == g)] / d[m & (mx == g)]) + 2) / 6; h[m & (mx == b)] = (((r - g)[m & (mx == b)] / d[m & (mx == b)]) + 4) / 6
    return h, np.where(mx > 0, d / np.maximum(mx, 1e-6), 0), mx


def vung_vai(a):
    """điểm ảnh là vải: không trong suốt, không phải da (hue ấm, bão hoà thấp, sáng) và không phải mực đen sát (nét)."""
    rgb = a[..., :3]; al = a[..., 3]; h, s, v = hsv(rgb); warm = (h < 0.17) | (h > 0.96)
    da = warm & (s < 0.35) & (v > 0.45)
    return (al > 0.3) & ~da, (h, s, v)


def ramp(color, lum, lo=0.35, hi=1.0, gamma=1.0):
    """độ sáng 0..1 -> màu: nửa tối nhân đậm màu, nửa sáng pha trắng; lum = độ sáng gốc đã chuẩn hoá theo phân vị."""
    t = np.clip(lum, 0, 1) ** gamma
    dark = color * lo; light = color + (1 - color) * 0.55
    out = np.where(t[..., None] < 0.5, dark + (color - dark) * (t[..., None] * 2), color + (light - color) * ((t[..., None] - 0.5) * 2)); return np.clip(out, 0, 1)


def doi_luminance(im, main_hex, acc_hex=None, vung=1):
    a = np.asarray(im.convert('RGBA')).astype(float) / 255; rgb = a[..., :3]; m, (h, s, v) = vung_vai(a)
    lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    if m.sum() < 50: return im
    lo, hi = np.percentile(lum[m], [3, 97]); ln = np.clip((lum - lo) / max(hi - lo, 1e-3), 0, 1)
    out = rgb.copy(); idx = np.zeros(lum.shape, int)
    if vung > 1 and acc_hex:
        lab = rgb2lab(rgb)[m]; _, lb = kmeans2(lab[:, 1:], vung, minit='++', seed=3, missing='warn'); idx[m] = lb
        cnt = np.bincount(lb, minlength=vung); order = np.argsort(-cnt)       # cụm lớn nhất = áo chính, còn lại = phụ
    cols = [h2(main_hex)] + [h2(acc_hex)] * (vung - 1) if acc_hex else [h2(main_hex)]
    for k in range(vung):
        sel = m & ((idx == (order[k] if vung > 1 else 0)) if vung > 1 else True)
        out[sel] = ramp(cols[min(k, len(cols) - 1)], ln)[sel]
    return Image.fromarray((np.dstack([out, a[..., 3]]) * 255 + 0.5).astype(np.uint8), 'RGBA')


def cell(im, H=300):
    k = H / im.height; r = im.resize((int(im.width * k), H), Image.LANCZOS); bg = Image.new('RGBA', (r.width + 6, H), (232, 224, 206, 255)); bg.alpha_composite(r, (3, 0)); return bg.convert('RGB')


def main():
    figs = ['de_tu', 'quan_su', 'tuan_dinh', 'huyen_lenh', 'ba_lang']
    # thêm 2 trang phục chân dung có màu rõ (đã cắt, có mặt nạ da)
    cos = [p for p in ['tc01__om_kiem__nu', 'vl04__om_kiem__nu', 'm23__khoanh_tay__nu'] if os.path.exists(f'{D}/outfit_lib/cut4/{p}.png')]
    rows = []
    for n in figs + cos:
        path = f'{FIG}/{n}.png' if n in figs else f'{D}/outfit_lib/cut4/{n}.png'
        im = Image.open(path).convert('RGBA'); skin = Image.open(f'{D}/outfit_lib/cut4/{n}_skin.png') if n in cos else None
        row = [('gốc', cell(im))]
        lab = {0: 'xoay sắc (t103)', 1: 'đen-trắng→màu', 2: 'đen-trắng + tách vùng'}
        for lb, mh, ah in PAL[:2]:
            row.append((f'{lb}: xoay sắc', cell(T.recolor_outfit(im, skin, mh, tint=0.5))))
            row.append((f'{lb}: đen-trắng', cell(doi_luminance(im, mh))))
            row.append((f'{lb}: +tách vùng', cell(doi_luminance(im, mh, ah, 3))))
        rows.append((n, row))
    W = max(sum(c.width for _, c in r) for _, r in rows); H = 300
    sh = Image.new('RGB', (W, 20 + len(rows) * (H + 16)), (232, 224, 206)); d = ImageDraw.Draw(sh); y = 20
    for j, (lb, c) in enumerate(rows[0][1]):
        pass
    for n, r in rows:
        x = 0
        for lb, c in r: sh.paste(c, (x, y + 14)); d.text((x + 4, y), lb if n == rows[0][0] else '', fill=(60, 50, 40)); x += c.width
        d.text((4, y + 2), n, fill=(120, 40, 40)); y += H + 16
    sh.save(OUT + '/doi_mau_luminance.jpg', quality=88); print('->', OUT + '/doi_mau_luminance.jpg', 'hàng:', [n for n, _ in rows])


if __name__ == '__main__': main()
