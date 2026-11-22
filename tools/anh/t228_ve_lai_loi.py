"""t228: VẼ LẠI các ảnh chiến đấu lỗi (thừa tay / lệch giày): mỗi ảnh 3 phương án a-c (seed mới) -> figure_lib/chien_dau/_ve_lai/<kiểu>_<loại>_<giới>_<a-c>.png + bảng ve_lai.jpg.
Chọn xong chép đè vào chien_dau/<kiểu>/<loại>_<giới>.png (python t228_ve_lai_loi.py dat <kiểu> <loại> <giới> <a|b|c>)."""
import os, sys, shutil
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t227_ve_lai_hinh_dang as V

L = V.L; OUT = L + '/chien_dau/_ve_lai'; os.makedirs(OUT, exist_ok=True)
# (kiểu, loại, giới)
LIST = [('van_nhan', 'bua', 'nu'), ('van_nhan', 'tay_khong', 'nam'), ('thuong_gia', 'tay_khong', 'nam'), ('thuong_gia', 'kiem', 'nam'), ('thuong_gia', 'thuong', 'nam'), ('thuong_gia', 'dao', 'nam'),
        ('quan_lai', 'dao', 'nu'), ('doc_su', 'quat', 'nam'), ('dao_si', 'tay_khong', 'nu'), ('binh_si', 'tay_khong', 'nam')]
EXTRA = (" The figure has exactly two arms and exactly two hands, no extra arm and no extra hand. Both feet are planted correctly on the ground wearing a matching pair of black shoes of the same style, both pointing in believable directions, with no misplaced or mismatched shoe.")


def ve():
    W, H = 256, 384; sh = Image.new('RGB', (3 * W, len(LIST) * (H + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for r, (ma, vk, g) in enumerate(LIST):
        base = Image.open(f'{V.BASE}/{vk}_{g}.png').convert('RGB')
        for k in range(3):
            fn = f'{OUT}/{ma}_{vk}_{g}_{"abc"[k]}.png'
            if not os.path.exists(fn): comfy.edit(base, V.prompt(ma, vk, g) + EXTRA, seed=70000 + V.NUM[ma] * 10 + k * 3 + r, steps=8).save(fn); print('ok', fn, flush=True)
            sh.paste(Image.open(fn).resize((W, H)), (k * W, r * (H + 16) + 16)); d.text((k * W + 3, r * (H + 16) + 2), f'{ma} {vk} {g} {"abc"[k]}', fill=(0, 0, 0))
    sh.save(OUT + '/ve_lai.jpg', quality=86)


if __name__ == '__main__':
    if sys.argv[1:2] == ['dat']:
        _, _, ma, vk, g, k = sys.argv; shutil.copy(f'{OUT}/{ma}_{vk}_{g}_{k}.png', V.dst(ma, vk, g)); print('đã chọn', ma, vk, g, k)
    else: ve()
