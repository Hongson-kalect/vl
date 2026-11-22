"""Tách lớp trong suốt từ các bản sửa: base2 (đầu+cổ), cloth_*, brows/eyes/mouth patch, hair_front/hair_back, head_*."""
import os, sys, glob
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(__file__))
D = os.path.dirname(__file__); OUT = os.environ.get('OUT', 'out'); raw = os.path.join(D, OUT, 'raw'); lay = os.path.join(D, OUT, 'layers'); os.makedirs(lay, exist_ok=True)
YCUT = 490                     # dưới cằm: từ đây trở xuống là lớp trang phục
BOX = {'brows': (225, 290), 'eyes': (275, 380), 'mouth': (370, 450)}   # hàng (y) của từng vùng mặt

def L(a): return a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11
def rgba(rgb, alpha): return Image.fromarray(np.dstack([rgb, np.clip(alpha, 0, 255).astype(np.uint8)]), 'RGBA')
def feather(m, px): return np.clip(ndi.gaussian_filter(m.astype(float), px) * 255 * 1.0, 0, 255)
def clean(m, minpx=120):
    lab, n = ndi.label(m);
    if n == 0: return m
    sz = ndi.sum(m, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, s in enumerate(sz) if s >= minpx]); return keep

def silhouette(a):
    """Tách nhân vật khỏi nền trơn: khác màu nền ở mép ảnh."""
    border = np.concatenate([a[:6].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.median(border, 0); d = np.abs(a - bg).max(2)
    m = ndi.binary_closing(d > 16, iterations=2); m = ndi.binary_fill_holes(m)
    lab, n = ndi.label(m)
    if n > 1: sz = ndi.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sz)))
    return m

def open_(n): return np.asarray(Image.open(os.path.join(raw, n + '.png')).convert('RGB')).astype(float)

base = open_('base2'); H, W = base.shape[:2]
sil_b = silhouette(base)
ys = np.arange(H)[:, None] * np.ones((1, W))
# 1. lớp đầu + cổ
a = sil_b & (ys < YCUT + 40)
rgba(base.astype(np.uint8), feather(a, 1.2)).save(os.path.join(lay, 'head_base.png'))

# 2. trang phục: toàn bộ phần thân từ YCUT trở xuống theo silhouette của chính ảnh đó (kể cả bản gốc áo lót)
for f in ['base2'] + sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(raw, 'cloth_*.png'))):
    e = open_(f); s = silhouette(e) & (ys >= YCUT - 6)
    fade = np.clip((ys - (YCUT - 6)) / 14.0, 0, 1)
    rgba(e.astype(np.uint8), feather(s, 1.0) * fade).save(os.path.join(lay, ('cloth_lot' if f == 'base2' else f) + '.png'))

# 3. bộ phận mặt: vá theo vùng đổi
for f in sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(raw, '*.png'))):
    kind = f.split('_')[0]
    if kind not in BOX: continue
    e = open_(f); y0, y1 = BOX[kind]
    d = np.abs(e - base).max(2) > 38
    d[:y0] = False; d[y1:] = False; d[:, :250] = False; d[:, -250:] = False
    d = clean(d, 25)
    if d.sum() == 0: print('trống', f); continue
    m = ndi.binary_dilation(d, iterations=9); m = ndi.binary_closing(m, iterations=4)
    rgba(e.astype(np.uint8), feather(m, 4)).save(os.path.join(lay, f + '.png'))

# 4. tóc: phần trong silhouette đầu = tóc trước (đè lên mặt), phần ngoài = tóc sau (nằm dưới đầu)
face_core = np.zeros((H, W), bool); face_core[285:495, 305:465] = True
sil_head = ndi.binary_dilation(sil_b, iterations=2)
for f in sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(raw, 'hair_*.png'))):
    e = open_(f); h = (L(e) < 125) & (L(base) - L(e) > 30)
    h = ndi.binary_closing(h, iterations=3); h = ndi.binary_fill_holes(h); h = clean(h, 200)
    h &= ~face_core
    low = ndi.binary_opening(h, iterations=3); h = np.where(ys >= 480, low, h)   # bỏ nét viền vai bị lệch nhẹ
    front = h & sil_head & (ys < 700); back = h & ~sil_head
    # tóc dài rủ trước ngực nằm trong silhouette thân: giữ ở lớp trước
    front |= h & sil_head
    dark = L(e) < 140   # bỏ quầng màu nền ở mép tóc
    rgba(e.astype(np.uint8), feather(ndi.binary_dilation(front, iterations=1), 1.0) * dark).save(os.path.join(lay, f + '_front.png'))
    rgba(e.astype(np.uint8), feather(ndi.binary_dilation(back, iterations=2), 1.0) * dark).save(os.path.join(lay, f + '_back.png'))

# 5. đội đầu
for f in sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(raw, 'head_*.png'))):
    e = open_(f); d = np.abs(e - base).max(2) > 38; d[330:] = False; d = clean(d, 150)
    m = ndi.binary_fill_holes(ndi.binary_closing(d, iterations=4)); m = ndi.binary_dilation(m, iterations=2)
    rgba(e.astype(np.uint8), feather(m, 1.2)).save(os.path.join(lay, f + '.png'))
print(len(glob.glob(os.path.join(lay, '*.png'))))
