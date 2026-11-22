"""Lọc tai khỏi ảnh tóc: tai là ô SÁNG nhỏ kín nằm lọt giữa các sợi tóc (không thông ra nền ngoài hay khoảng mặt trống).
Tìm các ô sáng đó, tô đè bằng màu mực của tóc (kèm nét viền tai) cho tóc liền khối.
Dùng: python t60_ear_filter.py in.png out.png [mask.png]"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi

def remove_ears(im, dbg=None, min_a=60, max_a=5000):
    a = np.array(im.convert('RGB')).astype(float); lum = a.mean(2)
    light = lum > 165
    light = ndi.binary_opening(light, iterations=1)
    lab, n = ndi.label(light)
    h, w = lum.shape
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    sizes = ndi.sum(light, lab, range(n + 1))
    ear = np.zeros_like(light)
    for i in range(1, n + 1):
        if i in border or not (min_a <= sizes[i] <= max_a): continue
        c = lab == i
        if (a[..., 0][c] - a[..., 2][c]).mean() < 14: continue   # sợi bóng của tóc thì trung tính, tai thì hồng
        ear |= c
    if not ear.any(): return im, 0
    kill = ndi.binary_dilation(ear, iterations=3)
    ink = a[(lum < 70)].mean(0) if (lum < 70).any() else np.array([30, 30, 30])
    soft = ndi.gaussian_filter(kill.astype(float), 1.2)[..., None]
    out = a * (1 - soft) + ink * soft
    if dbg: Image.fromarray((kill * 255).astype('uint8')).save(dbg)
    return Image.fromarray(out.astype('uint8')), int(ear.sum())

if __name__ == '__main__':
    im, n = remove_ears(Image.open(sys.argv[1]), sys.argv[3] if len(sys.argv) > 3 else None)
    im.save(sys.argv[2]); print('ear px', n)
