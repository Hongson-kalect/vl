"""Bảng so sánh trang sức: hàng 1 = tự vẽ bằng code, hàng 2-3 = ComfyUI (đã tách nền giấy)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)) + '/accessory_lib'
names = ['tram_ngoc', 'bo_dieu', 'hoa_mau_don', 'no_ruy_bang', 'hoa_tai_ngoc', 'dai_vai']
def cut_paper(im):
    a = np.asarray(im.convert('RGBA')).astype(float); paper = np.median(a[:14, :14].reshape(-1, 4)[:, :3], 0); dist = np.abs(a[..., :3] - paper).max(2)
    a[..., 3] = np.clip((dist - 18) / 40, 0, 1) * 255; return Image.fromarray(a.astype('uint8'), 'RGBA')
if __name__ == '__main__':
    w = 300; sh = Image.new('RGB', (6 * w, 3 * w), (240, 232, 216))
    for c, k in enumerate(names):
        for r, src in enumerate([f'{D}/draw/{k}.png', f'{D}/comfy/{k}_1.png', f'{D}/comfy/{k}_2.png']):
            if not os.path.exists(src): continue
            im = Image.open(src).convert('RGBA').resize((w - 10, w - 10), Image.LANCZOS)
            if r > 0: im = cut_paper(im)
            sh.paste(im, (c * w + 5, r * w + 5), im)
        ImageDraw.Draw(sh).text((c * w + 6, 6), k, fill=(255, 0, 0))
    sh.save(D + '/so_sanh.jpg', quality=90); print('ok')
