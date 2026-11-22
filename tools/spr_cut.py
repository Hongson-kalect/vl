"""Tách nền giấy trắng của sprite công trình (game/art/raw_*.png) thành PNG trong suốt game/art/spr_*.png.
Nền = vùng gần màu giấy nối liền với viền ảnh; vùng giấy bên trong công trình (sân, tường) giữ nguyên.
Dùng: python spr_cut.py town:1 forest:1 mine:2 camp:1"""
import os, sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'art')
def cut(src, dst, maxw=420):
    im = np.asarray(Image.open(src).convert('RGB')).astype(float)
    b = np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3), im[:, :8].reshape(-1, 3), im[:, -8:].reshape(-1, 3)]); paper = np.median(b, 0)
    d = np.abs(im - paper).max(2); near = d < 26
    lab, n = ndi.label(near); edge = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); edge.discard(0)
    area = ndi.sum(near, lab, range(1, n + 1)); big = {i + 1 for i, v in enumerate(area) if v > 250}   # cả khoảng giấy kín bên trong nếu đủ lớn
    bg = np.isin(lab, list(edge | big)); bg = ndi.binary_opening(bg, iterations=1)
    a = np.where(bg, 0.0, 1.0)
    soft = np.clip((d - 14) / 36, 0, 1); a = np.where(ndi.binary_dilation(bg, iterations=3), np.minimum(1.0, soft * 1.3), a)   # mép mềm quanh nét mực
    a = ndi.gaussian_filter(a, 0.7)
    lab2, n2 = ndi.label(ndi.binary_dilation(a > 0.2, iterations=6)); sz = ndi.sum(a > 0.2, lab2, range(1, n2 + 1)); keep = [i + 1 for i, v in enumerate(sz) if v >= 0.04 * max(sz)]   # bỏ vết rời nhỏ (dấu đỏ, chấm mực)
    a = a * np.isin(lab2, keep)
    out = np.dstack([im, a * 255]).astype(np.uint8); ys, xs = np.where(a > 0.12); o = Image.fromarray(out, 'RGBA').crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    if o.width > maxw: o = o.resize((maxw, round(o.height * maxw / o.width)), Image.LANCZOS)
    o.save(dst); return o.size
if __name__ == '__main__':
    for a in sys.argv[1:]:
        k, i = a.split(':'); print(k, cut(f'{ART}/raw_{k}_{i}.png', f'{ART}/spr_{k}.png'))
