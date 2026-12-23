# (1) klein vẽ cùng prompt realistic của t262; (2) Krea 2 theo số bước; (3) VRAM/thời gian Krea 2 theo cỡ ảnh.
import os, json
from PIL import Image, ImageDraw, ImageFont
from t257_krea2_wf import krea, klein
from t261_do_model import chay, giai_phong
from t262_krea2_thuc import BAI, RA as RK

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'so_thuc')
os.makedirs(RA, exist_ok=True)
F = ImageFont.truetype('arial.ttf', 18)
co = lambda ten: (1536, 1024) if ten == 'ruong' else (1088, 1440)


def dan(bang, duong, x, y, w, h):
    im = Image.open(duong)
    im.thumbnail((w - 4, h - 4), Image.LANCZOS)
    bang.paste(im, (x + (w - im.width) // 2, y + (h - im.height) // 2))


# 1. klein
import comfy
for i, (ten, p) in enumerate(BAI):
    w, h = co(ten)
    t, v, r = chay(klein(p, w, h, 21 + i), '13')
    Image.new('RGB', (1, 1))  # giữ chỗ
    comfy.run(klein(p, w, h, 21 + i), '13').save(f'{RA}/klein_{ten}.png')
    print('klein', ten, round(t, 1), 's', flush=True)
W, H, T = 250, 332, 28
for phan, ds in ((1, BAI[:3]), (2, BAI[3:])):
    bang = Image.new('RGB', (W * 2, T + H * 3), 'white')
    d = ImageDraw.Draw(bang)
    d.text((8, 4), 'klein 4B', fill='black', font=F)
    d.text((W + 8, 4), 'Krea 2 Turbo', fill='black', font=F)
    for y, (ten, _) in enumerate(ds):
        dan(bang, f'{RA}/klein_{ten}.png', 0, T + y * H, W, H)
        dan(bang, f'{RK}/{ten}.png', W, T + y * H, W, H)
    bang.save(f'{RA}/bang_klein_krea_{phan}.jpg', quality=92)

# 2. số bước
BUOC = (4, 8, 12, 20)
chon = [0, 5]  # bà cụ, kiếm khách
giay = {}
for i in chon:
    ten, p = BAI[i]
    for s in BUOC:
        g = krea(p, 896, 1216, 21 + i)
        g['7']['inputs']['steps'] = s
        t, _, _ = chay(g, '9')
        giay.setdefault(s, []).append(round(t, 1))
        comfy.run(g, '9').save(f'{RA}/buoc{s}_{ten}.png')
    print('buoc', ten, giay, flush=True)
W, H = 280, 380
bang = Image.new('RGB', (W * len(BUOC), T + H * 2), 'white')
d = ImageDraw.Draw(bang)
for x, s in enumerate(BUOC):
    d.text((x * W + 8, 4), f'{s} buoc', fill='black', font=F)
    for y, i in enumerate(chon):
        dan(bang, f'{RA}/buoc{s}_{BAI[i][0]}.png', x * W, T + y * H, W, H)
bang.save(f'{RA}/bang_buoc.jpg', quality=92)

# 3. cỡ ảnh
for w, h in ((640, 896), (896, 1216), (1088, 1440), (1440, 2048)):
    giai_phong()
    t1, v1, r1 = chay(krea(BAI[0][1], w, h, 1), '9')
    t2, v2, r2 = chay(krea(BAI[0][1], w, h, 2), '9')
    print('co', f'{w}x{h}', 'giay', round(t2, 1), 'vram_dinh', round(max(v1, v2), 1), 'ram', round(max(r1, r2), 1), flush=True)
