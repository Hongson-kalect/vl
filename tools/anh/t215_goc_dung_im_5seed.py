"""t215: bước 1 của quy trình chọn (512x768, L2, 8 bước): 5 seed ảnh gốc đứng im mỗi giới, hai kiểu mặt: TRỐNG (faceless) và có mắt đỏ (đối chứng).
Ra figure_lib/hinh_dong_l2/goc/<mat>_<giới>_<seed>.png và so_sanh_goc.jpg. Chạy: python t215_goc_dung_im_5seed.py"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t214_tay_khong_l2 as T

OUT = T.OUT + '/goc'; os.makedirs(OUT, exist_ok=True); SEEDS = [101, 102, 103, 104, 105]; W, H = 512, 768
KEY_B = ("the long robe is entirely one solid medium teal color, the sash belt, cuffs and collar trim are one solid saturated orange color, black boots, pale natural skin tone, "
         "solid flat magenta background #ff00ff, no shadow on the ground, no text, full body")
MAT = {'trong': "the face is a completely smooth blank oval skin-colored mask with absolutely no eyes, no eyebrows, no nose and no mouth, an empty featureless face, ",
       'mat': "the face has two small eyes with pure saturated red irises and black eyelash lines, closed mouth, "}
for g in ('nam', 'nu'):
    pass
if __name__ == '__main__':
    cells = []
    for mk in ('trong', 'mat'):
        for g in ('nam', 'nu'):
            row = []
            for sd in SEEDS:
                fn = f'{OUT}/{mk}_{g}_{sd}.png'
                if os.path.exists(fn): im = Image.open(fn).convert('RGB')
                else:
                    pr = f"full body figure of {T.WHO[g]}, ancient Chinese wuxia character, {T.POSE['dung_im']}, {T.L2}{T.TOC['A']}, {MAT[mk]}{KEY_B}"
                    if mk == 'trong': pr = pr.replace(', youthful face', '').replace(', youthful delicate face', '')
                    im = comfy.gen(pr, W, H, sd, steps=T.STEPS); im.save(fn)
                row.append(im)
            cells.append((f'{mk} {g}', row))
    h = 480; w = int(W * h / H); sh = Image.new('RGB', (len(SEEDS) * w, 4 * (h + 14)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for j, (lb, row) in enumerate(cells):
        for k, im in enumerate(row): sh.paste(im.resize((w, h)), (k * w, j * (h + 14) + 14)); d.text((k * w + 3, j * (h + 14) + 1), f'{lb} seed {SEEDS[k]}', fill=(0, 0, 0))
    sh.save(T.OUT + '/so_sanh_goc.jpg', quality=88); print('->', T.OUT + '/so_sanh_goc.jpg', sh.size)
