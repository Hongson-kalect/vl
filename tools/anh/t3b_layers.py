"""Bản 2 tách lớp: vùng mặt dùng mảng vá cố định (không để lộ bộ phận gốc), trang phục lấy cả dáng người.
Chạy: OUT=out5 python t3b_layers.py"""
import os, sys, glob
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(__file__); OUT = os.environ.get('OUT', 'out5')
raw = os.path.join(D, OUT, 'raw'); lay = os.path.join(D, OUT, 'layers'); os.makedirs(lay, exist_ok=True)
for f in glob.glob(os.path.join(lay, '*.png')): os.remove(f)
YCUT = 436
# Mốc khuôn mặt của mặt gốc này (x0, y0, x1, y1). Các bộ gốc khác sẽ đo lại mốc.
REG = {'brows': (280, 196, 505, 244), 'eyes': (282, 232, 500, 330), 'mouth': (325, 338, 455, 398)}

def L(a): return a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11
def rgba(rgb, alpha): return Image.fromarray(np.dstack([rgb.astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)]), 'RGBA')
def feather(m, px): return np.clip(ndi.gaussian_filter(m.astype(float), px) * 255, 0, 255)
def clean(m, minpx=120):
    lab, n = ndi.label(m)
    if n == 0: return m
    sz = ndi.sum(m, lab, range(1, n + 1)); return np.isin(lab, [i + 1 for i, s in enumerate(sz) if s >= minpx])
def silhouette(a):
    border = np.concatenate([a[:6].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.median(border, 0); d = np.abs(a - bg).max(2)
    m = ndi.binary_fill_holes(ndi.binary_closing(d > 30, iterations=2))
    lab, n = ndi.label(m)
    if n > 1: sz = ndi.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sz)))
    return m
def open_(n): return np.asarray(Image.open(os.path.join(raw, n + '.png')).convert('RGB')).astype(float)
names = lambda p: sorted(os.path.basename(x)[:-4] for x in glob.glob(os.path.join(raw, p + '*.png')))

base = open_('base2'); H, W = base.shape[:2]; ys = np.arange(H)[:, None] * np.ones((1, W)); xs = np.arange(W)[None, :] * np.ones((H, 1))
sil_b = silhouette(base)
base_b = ndi.gaussian_filter(base, (28, 28, 0))
# 1. đầu + cổ
rgba(base, feather(sil_b & (ys < YCUT + 40), 1.2)).save(os.path.join(lay, 'head_base.png'))
# 2. trang phục + dáng người (từ dưới cằm xuống), lớp 'cloth_lot' là khăn quấn gốc
for f in ['base2'] + names('cloth_'):
    e = open_(f); s = silhouette(e) & (ys >= YCUT - 6); fade = np.clip((ys - (YCUT - 6)) / 14.0, 0, 1)
    rgba(e, feather(s, 1.0) * fade).save(os.path.join(lay, ('cloth_lot' if f == 'base2' else f) + '.png'))
# 3. bộ phận mặt: mảng vá chữ nhật bo mềm phủ kín vùng gốc
for kind, (x0, y0, x1, y1) in REG.items():
    m = (xs >= x0) & (xs <= x1) & (ys >= y0) & (ys <= y1)
    a = feather(ndi.binary_erosion(m, iterations=6), 4)
    for f in names(kind + '_'):
        e = open_(f)
        adj = base_b + (e - ndi.gaussian_filter(e, (28, 28, 0)))   # giữ sáng tối nền của mặt gốc, chỉ lấy nét mực của biến thể
        rgba(np.clip(adj, 0, 255), a).save(os.path.join(lay, f + '.png'))
# 4. tóc: trong silhouette đầu = tóc trước, ngoài = tóc sau
core = (xs >= 300) & (xs <= 480) & (ys >= 240) & (ys <= 445)
sil_head = ndi.binary_dilation(sil_b, iterations=2)
for f in names('hair_'):
    e = open_(f); h = (L(e) < 105) & (L(base) - L(e) > 45)
    h = ndi.binary_fill_holes(ndi.binary_closing(h, iterations=2)); h = clean(h, 200) & ~core
    lowm = ndi.binary_opening(h, iterations=3); h = np.where(ys >= YCUT + 40, lowm, h)   # bỏ nét viền vai lệch nhẹ
    front = h & sil_head & (ys < YCUT + 40); low = h & sil_head & (ys >= YCUT + 40); back = h & ~sil_head; dark = L(e) < 150
    rgba(e, feather(ndi.binary_dilation(low, iterations=1), 1.0) * dark).save(os.path.join(lay, f + '_low.png'))   # tóc rủ xuống ngực: nằm dưới trang phục
    rgba(e, feather(ndi.binary_dilation(front, iterations=1), 1.0) * dark).save(os.path.join(lay, f + '_front.png'))
    rgba(e, feather(ndi.binary_dilation(back, iterations=2), 1.0) * dark).save(os.path.join(lay, f + '_back.png'))
# 5. đội đầu (xanh dương)
for f in names('head_'):
    e = open_(f); d = ((e[..., 2] - e[..., 0]) > 22) & (ys < 330); d = clean(ndi.binary_closing(d, iterations=3), 150)
    m = ndi.binary_dilation(ndi.binary_fill_holes(d), iterations=3)
    rgba(e, feather(m, 1.2)).save(os.path.join(lay, f + '.png'))
print(len(glob.glob(os.path.join(lay, '*.png'))))
