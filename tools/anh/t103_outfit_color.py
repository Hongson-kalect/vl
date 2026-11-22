"""Đổi màu trang phục (cùng ý hair_color.py / skin_color.py): giữ nét mực + bóng (kênh V), chừa da (mặt nạ <tên>_skin.png).
recolor_outfit(im_rgba, skin_mask, main_hex, tint=0.0, tint_hex=None):
  - điểm ảnh có màu rõ (S cao): xoay màu (hue) theo độ lệch giữa màu chủ đạo hiện tại và main_hex -> giữ quan hệ nhiều màu (áo + đai khác màu);
  - điểm ảnh gần trung tính (trắng/xám/đen): nhuộm nhẹ theo tint (0..1) về tint_hex (mặc định = main_hex); tint=0 thì giữ nguyên.
Dùng thử: python t103_outfit_color.py   -> outfit_lib/color_test.jpg"""
import os, sys, colorsys
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__))


def hex2rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float) / 255


def rgb2hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn; v = mx; s = np.where(mx > 1e-6, d / np.maximum(mx, 1e-6), 0)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; h = np.zeros_like(mx); dd = np.maximum(d, 1e-6)
    h = np.where(mx == r, ((g - b) / dd) % 6, np.where(mx == g, (b - r) / dd + 2, (r - g) / dd + 4)) / 6.0; h = np.where(d < 1e-6, 0, h); return h % 1.0, s, v


def hsv2rgb(h, s, v):
    i = np.floor(h * 6).astype(int) % 6; f = h * 6 - np.floor(h * 6); p = v * (1 - s); q = v * (1 - f * s); t = v * (1 - (1 - f) * s)
    return np.choose(i[..., None] * np.ones(3, int), [np.stack(x, -1) for x in ((v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q))])


def recolor_outfit(im, skin, main_hex, tint=0.0, tint_hex=None, keep_leather=True):
    """AN TOÀN VỚI DA theo cách xây dựng: không bao giờ đổi điểm ảnh 'giống da' (hue ấm, bão hòa < 0.35, sáng V > 0.45), dù mặt nạ da có sót.
    Đổi: (1) điểm ảnh có hue lạnh/khác ấm và bão hòa >= 0.05 hoặc ấm nhưng bão hòa >= 0.35 -> xoay hue theo chủ đạo; (2) nếu tint>0: điểm ảnh trung tính (S < 0.05) tối hơn 0.93 (bóng xám của vải trắng/xám, vải đen) -> nhuộm.
    Vải ngà/trắng sáng và da luôn giữ nguyên. keep_leather: giữ dây da nâu (hue 0.03-0.12, S>=0.35, V<0.6)."""
    a = np.asarray(im.convert('RGBA')).astype(float) / 255; rgb, al = a[..., :3], a[..., 3]
    sk = np.asarray(skin.convert('L')).astype(float) / 255 if skin is not None else np.zeros(al.shape)
    if sk.shape != al.shape: sk = np.asarray(skin.resize(im.size)).astype(float) / 255
    h, s, v = rgb2hsv(rgb); warm = ((h < 0.17) | (h > 0.96))
    skinlike = warm & (s < 0.35) & (v > 0.45)                                   # da + vải ngà: không đụng
    base = (al > 0.1) & (sk < 0.3) & ~skinlike
    if keep_leather: base &= ~((h > 0.03) & (h < 0.12) & (s >= 0.35) & (v < 0.6))
    top = max(2, int(0.075 * al.shape[0])); base[:top, :] &= (s > 0.30)[:top, :]   # dải cổ trên cùng: chỉ đổi nếu là cổ áo có màu rõ
    tgt = hex2rgb(main_hex); th, ts, tv = rgb2hsv(tgt[None])
    col = base & (s >= 0.05); w = (s * v) * col; out = rgb.copy()
    if w.sum() > 0.005 * base.sum():
        ang = 2 * np.pi * h; dom = (np.arctan2((np.sin(ang) * w).sum(), (np.cos(ang) * w).sum()) / (2 * np.pi)) % 1.0
        out[col] = hsv2rgb((h + (th[0] - dom)) % 1.0, s, v)[col]
    if tint > 0:
        ns = base & (s < 0.05) & (v < 0.93); t2 = rgb2hsv((hex2rgb(tint_hex) if tint_hex else tgt)[None]); tint_s = min(0.75, max(0.35, t2[1][0]))
        tinted = hsv2rgb(np.full(h.shape, t2[0][0]), np.full(s.shape, tint_s), v); out[ns] = (rgb * (1 - tint) + tinted * tint)[ns]
    res = np.dstack([np.clip(out, 0, 1), al]); return Image.fromarray((res * 255 + 0.5).astype(np.uint8), 'RGBA')


def test():
    C = D + '/outfit_lib/cut4'; names = ['tc01__om_kiem__nu', 'vl04__om_kiem__nu', 'm23__khoanh_tay__nu', 'ds4a__tay_sau_lung__nu', 'vl02__khoanh_tay__nam', 'm17__om_kiem__nu']
    cols = [None, '#2e7d4f', '#9c2b2b', '#2b3f8c', '#c9a227', '#6b3fa0']
    H = 330; rows = []
    for n in names:
        p = f'{C}/{n}.png'
        if not os.path.exists(p): print('thiếu', n); continue
        im = Image.open(p).convert('RGBA'); sk = Image.open(f'{C}/{n}_skin.png'); row = []
        for c in cols:
            r = im if c is None else recolor_outfit(im, sk, c, tint=0.55)
            k = H / r.height; r = r.resize((int(r.width * k), H)); bg = Image.new('RGBA', r.size, (200, 200, 200, 255)); bg.alpha_composite(r); row.append(bg.convert('RGB'))
        rows.append(row)
    W = max(sum(i.width + 3 for i in r) for r in rows); S = Image.new('RGB', (W, len(rows) * (H + 3)), 'white')
    for ri, r in enumerate(rows):
        x = 0
        for i in r: S.paste(i, (x, ri * (H + 3))); x += i.width + 3
    S.save(D + '/outfit_lib/color_test.jpg', quality=85); print(S.size)


if __name__ == '__main__':
    test()
