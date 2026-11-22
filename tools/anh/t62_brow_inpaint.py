"""Bỏ nét giống lông mày/mi nằm trong khoảng trống mặt (nét mực mảnh tách khỏi khối tóc) bằng inpaint FLUX -> giấy trống.
Dùng: python t62_brow_inpaint.py in.png out.png"""
import sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
P = 'clean blank plain cream rice paper, completely empty, smooth paper texture only, nothing drawn here, no eyebrows, no eyes, no eyelashes, no lines'
def brow_mask(im):
    lum = np.array(im.convert('RGB')).astype(float).mean(2)
    dark = lum < 130
    big = ndi.binary_dilation(ndi.binary_opening(dark, structure=np.ones((9, 9))), iterations=1)
    thin = dark & ~big
    # nét mày/mi: có giấy sáng ngay trên VÀ ngay dưới (khoảng mặt trống), sợi tóc thì không
    light = lum > 170
    up = ndi.maximum_filter(np.roll(light, 10, 0), size=(1, 1)); dn = np.roll(light, -10, 0)
    thin &= ndi.binary_dilation(dn, iterations=1)
    lab, n = ndi.label(ndi.binary_dilation(thin, iterations=2))
    sz = ndi.sum(thin, lab, range(n + 1)); m = np.zeros_like(dark)
    H, W = dark.shape
    for i in range(1, n + 1):
        c = lab == i; ys, xs = np.nonzero(c)
        # chỉ lấy nét nằm giữa ảnh (khoảng mặt), dạng ngang, không phải sợi tóc dọc ngoài rìa
        if sz[i] < 25 or not (W * .25 < xs.mean() < W * .75): continue
        if (xs.max() - xs.min()) < 1.2 * (ys.max() - ys.min()): continue
        m |= c
    return m
def fix(im, seed=5):
    im = im.convert('RGB'); m = brow_mask(im)
    if not m.any(): return im
    m = ndi.binary_dilation(m, iterations=7)
    res = inpaint(im, Image.fromarray((m * 255).astype('uint8')), P, seed=seed, refmode=False).convert('RGB').resize(im.size)
    soft = ndi.gaussian_filter(m.astype(float), 2.0)[..., None]
    return Image.fromarray((np.array(res) * soft + np.array(im) * (1 - soft)).astype('uint8'))
if __name__ == '__main__':
    fix(Image.open(sys.argv[1])).save(sys.argv[2]); print('ok')
