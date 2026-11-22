"""t202: THỬ NGHIỆM hình nhân vật cho bản đồ/trận đánh (doc 71):
 A) đổi màu theo thế lực trên hình đứng toàn thân có sẵn (t103 recolor, bảng màu t104);
 B) FLUX klein (ảnh tham chiếu) vẽ tư thế hành động từ một hình đứng: có giữ được nhân vật không?
Ra: tools/anh/figure_lib/thu_hanh_dong/ (doi_mau.jpg, hanh_dong_<nv>.jpg). Chạy: python t202_thu_hinh_hanh_dong.py [mau|dong]"""
import os, sys, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t103_outfit_color as T
import comfy

D = os.path.dirname(os.path.abspath(__file__)); FIG = os.path.normpath(D + '/../../game/art/figure'); OUT = D + '/figure_lib/thu_hanh_dong'
os.makedirs(OUT, exist_ok=True)
PAL = {'Quan phủ': '#8c2f2f', 'Môn phái': '#3b5b8c', 'Tà phái': '#2a2a2a', 'Tôn giáo': '#d19b2a', 'Tiêu cục': '#1f3b6e', 'Lục lâm': '#4a3626', 'Y dược': '#3a6b4a', 'Hoàng tộc': '#c9a227'}


def sheet_mau(names, H=300):
    rows = []
    for n in names:
        im = Image.open(f'{FIG}/{n}.png').convert('RGBA'); row = []
        for lb, c in [('gốc', None)] + list(PAL.items()):
            r = im if c is None else T.recolor_outfit(im, None, c, tint=0.5)
            k = H / r.height; r = r.resize((int(r.width * k), H)); bg = Image.new('RGBA', (r.width + 6, H), (232, 224, 206, 255)); bg.alpha_composite(r, (3, 0)); row.append(bg.convert('RGB'))
        rows.append(row)
    W = max(sum(i.width for i in r) for r in rows); sh = Image.new('RGB', (W, H * len(rows) + 22), (232, 224, 206)); y = 22
    for r in rows:
        x = 0
        for i in r: sh.paste(i, (x, y)); x += i.width
        y += H
    d = ImageDraw.Draw(sh); x = 0
    for (lb, i) in zip(['gốc'] + list(PAL), rows[0]): d.text((x + 6, 4), lb, fill=(60, 50, 40)); x += i.width
    sh.save(OUT + '/doi_mau.jpg', quality=88); print('đổi màu ->', OUT + '/doi_mau.jpg')


POSES = [
    ('chem', 'the same character, same face-less head, same clothes, same colors and same ink wash style, now in a dynamic sword slash action pose, one arm extended forward, full body, standing on a flat plain white background, no text'),
    ('do', 'the same character, same clothes, same colors and same ink wash style, now in a defensive guard pose, arms crossed in front of the body, leaning back slightly, full body, flat plain white background, no text'),
    ('nga', 'the same character, same clothes, same colors and same ink wash style, now knocked down lying on the ground on one side, full body, flat plain white background, no text'),
    ('thi_trien', 'the same character, same clothes, same colors and same ink wash style, now casting a technique with both hands raised and palms open, wide stance, full body, flat plain white background, no text'),
]


def sheet_dong(n, seed=5):
    im = Image.open(f'{FIG}/{n}.png').convert('RGBA'); H = 1024; k = H / im.height; im = im.resize((int(im.width * k), H), Image.LANCZOS)
    W = 768; canvas = Image.new('RGBA', (W, H), (255, 255, 255, 255)); canvas.alpha_composite(im, ((W - im.width) // 2, 0)); base = canvas.convert('RGB')
    outs = [('đứng (gốc)', base)]
    for key, p in POSES:
        outs.append((key, comfy.edit(base, p, seed=seed)))
    sh = Image.new('RGB', (W * len(outs) // 2 + 20, H // 2 + 24), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for i, (lb, im2) in enumerate(outs):
        sh.paste(im2.resize((W // 2, H // 2)), (i * (W // 2), 24)); d.text((i * (W // 2) + 6, 6), lb, fill=(0, 0, 0))
    sh.save(OUT + f'/hanh_dong_{n}.jpg', quality=88); print('hành động ->', OUT + f'/hanh_dong_{n}.jpg')


if __name__ == '__main__':
    m = sys.argv[1] if len(sys.argv) > 1 else 'mau'
    if m == 'mau': sheet_mau(['de_tu', 'quan_su', 'tuan_dinh', 'y_su'])
    else:
        for n in sys.argv[2:] or ['de_tu', 'quan_su']: sheet_dong(n)
