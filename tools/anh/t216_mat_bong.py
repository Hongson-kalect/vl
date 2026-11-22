"""t216: thử mặt 'faceless có đổ bóng' (mặt trống + gợi mắt/mũi bằng bóng, không vẽ nét): sửa từ ảnh gốc đã chọn (seed 102, mặt trống), 3 seed, 2 kiểu.
S1: bóng mực xám nâu mềm ở hốc mắt, sống mũi, cằm. S2: như S1 nhưng bóng ngả đỏ nhạt (đổi màu được). Ra figure_lib/hinh_dong_l2/thu_mat_bong.jpg"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t214_tay_khong_l2 as T, t215_goc_dung_im_5seed as G
TAIL = "The exact same character from the reference image, same pose, same size, same hair, same teal robe and orange trim, same ink wash painting style, solid flat magenta background #ff00ff, no text, full body."
P = {'S1': "The blank oval face now has only very soft grey-brown ink wash shading that hints at the eye sockets, the nose bridge and the jaw line, no outlines, no drawn eyes, no pupils, no mouth, a minimalist shaded faceless mannequin face. ",
     'S2': "The blank oval face now has only very soft pale rose-red wash shading that hints at the eye sockets, the nose bridge and the lips, no outlines, no drawn eyes, no pupils, a minimalist faceless face with red tinted shadows. "}
if __name__ == '__main__':
    out = T.OUT; rows = []
    for g in ('nam', 'nu'):
        b = Image.open(f'{G.OUT}/trong_{g}_102.png').convert('RGB'); row = [('gốc 102', b)]
        for k in ('S1', 'S2'):
            for sd in (1, 2, 3):
                fn = f'{G.OUT}/bong_{k}_{g}_{sd}.png'
                im = Image.open(fn).convert('RGB') if os.path.exists(fn) else comfy.edit(b, P[k] + TAIL, seed=sd, steps=T.STEPS); im.save(fn); row.append((f'{k} s{sd}', im))
        rows.append(row)
    w, h = 256, 384; sh = Image.new('RGB', (7 * w, 2 * (h + 14)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for j, row in enumerate(rows):
        for k, (lb, im) in enumerate(row):
            sh.paste(im.resize((w, h)), (k * w, j * (h + 14) + 14)); d.text((k * w + 3, j * (h + 14) + 1), f'{["nam","nu"][j]} {lb}', fill=(0, 0, 0))
    sh.save(out + '/thu_mat_bong.jpg', quality=88)
    # phóng to đầu để xem
    hs = Image.new('RGB', (7 * 256, 2 * 256), (255, 255, 255))
    for j, row in enumerate(rows):
        for k, (lb, im) in enumerate(row): hs.paste(im.crop((128, 20, 384, 276)), (k * 256, j * 256))
    hs.save(out + '/thu_mat_bong_dau.jpg', quality=90); print('ok')
