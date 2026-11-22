"""Thử Hassaku inpaint tóc lên mặt trống f01 (cùng vùng vẽ như t40). Ra hair_lib/hk_inp/<kiểu>_<seed>.png"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint_sdxl
import t40_hair as H
D = H.D; OUT = D + '/hair_lib/hk_inp'; os.makedirs(OUT, exist_ok=True)
POS = {
 'dai': 'masterpiece, best quality, 1girl, solo, hair only, long straight black hair, parted in the middle, hair falling past the shoulders, blank face, front view, symmetrical, monochrome ink illustration, simple white background',
 'bui': 'masterpiece, best quality, 1girl, solo, hair only, black hair tied up in a high bun with a plain cloth ribbon, parted in the middle, blank face, front view, symmetrical, monochrome ink illustration, simple white background',
}
NEG = 'lowres, worst quality, bad quality, eyes, eyebrows, nose, mouth, lips, face details, hair ornament, jewelry, text, watermark, signature, seal, colorful, blurry'
if __name__ == '__main__':
    base = Image.open(f'{H.SRC}/{H.FACE_A}.png').convert('RGB'); orig = np.asarray(base).astype(float); v = H.S[H.FACE_A]
    paint, sil, Y = H.masks(orig, v); m = ndi.gaussian_filter(ndi.binary_erosion(paint, iterations=3).astype(float), 3)
    W, Hh = base.size; S = (1152, 840)
    for k, p in POS.items():
        for sd in (1, 2, 3):
            f = f'{OUT}/{k}_{sd}.png'
            if os.path.exists(f): continue
            r = inpaint_sdxl(base.resize(S, Image.LANCZOS), Image.fromarray((m * 255).astype(np.uint8)).resize(S, Image.LANCZOS), p, NEG, seed=800 + sd, denoise=1.0).resize((W, Hh), Image.LANCZOS)
            comp = (np.asarray(r).astype(float) * m[..., None] + orig * (1 - m[..., None])).astype(np.uint8); Image.fromarray(comp).save(f); print('OK', f, flush=True)
    names = sorted(os.listdir(OUT)); sh = Image.new('RGB', (3 * 400, 2 * 292), 'white')
    for i, n in enumerate(names[:6]): sh.paste(Image.open(f'{OUT}/{n}').resize((400, 292)), ((i % 3) * 400, (i // 3) * 292))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng')
