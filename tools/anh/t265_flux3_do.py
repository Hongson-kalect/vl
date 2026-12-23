# Đo FLUX 3 Klein và so với klein 4B / Krea 2: tốc độ, số bước, realistic, thủy mặc, selfie, sửa ảnh.
import os, json
from PIL import Image, ImageDraw, ImageFont
import comfy
from t257_krea2_wf import BAI as MUC, RA as RA_MUC
from t258_krea2_selfie import A, B, ANIME, SEMI, RA as RA_SELF
from t261_do_model import chay, giai_phong, P, W, H
from t262_krea2_thuc import BAI as THUC, RA as RA_THUC
from t264_flux3_klein import flux3, flux3_sua, RA

F = ImageFont.truetype('arial.ttf', 16)


def bang(ten, cot, hang, o=(250, 300)):
    w, h = o
    b = Image.new('RGB', (w * len(cot), 26 + h * hang), 'white')
    d = ImageDraw.Draw(b)
    for x, (nhan, ds) in enumerate(cot):
        d.text((x * w + 6, 4), nhan, fill='black', font=F)
        for y, p in enumerate(ds):
            im = Image.open(p)
            im.thumbnail((w - 4, h - 4), Image.LANCZOS)
            b.paste(im, (x * w + (w - im.width) // 2, 26 + y * h + (h - im.height) // 2))
    b.save(f'{RA}/{ten}.jpg', quality=92)


def ve(g, ten):
    comfy.run(g, '9').save(f'{RA}/{ten}.png')


# 1. tốc độ như bảng t261
giai_phong()
lan = [chay(flux3(P, W, H, 100 + i), '9') for i in range(3)]
print('do', json.dumps({'lan_dau': round(lan[0][0], 1), 'sau': round((lan[1][0] + lan[2][0]) / 2, 1),
                        'vram': round(max(x[1] for x in lan), 1), 'ram': round(max(x[2] for x in lan), 1)}), flush=True)
for s in (4, 8, 16):
    t, _, _ = chay(flux3(THUC[0][1], W, H, 21, s), '9')
    ve(flux3(THUC[0][1], W, H, 21, s), f'buoc{s}')
    print('buoc', s, round(t, 1), flush=True)
for w, h in ((640, 896), (1088, 1440), (1440, 2048)):
    chay(flux3(P, w, h, 1), '9')
    t, v, r = chay(flux3(P, w, h, 2), '9')
    print('co', w, h, round(t, 1), 'vram', round(v, 1), 'ram', round(r, 1), flush=True)
bang('b_buoc', [(f'{s} buoc', [f'{RA}/buoc{s}.png']) for s in (4, 8, 16)], 1, (360, 490))

# 2. realistic (cùng prompt, cỡ, seed với t262/t263)
for i, (ten, p) in enumerate(THUC):
    w, h = (1536, 1024) if ten == 'ruong' else (1088, 1440)
    ve(flux3(p, w, h, 21 + i), ten)
K = os.path.join(os.path.dirname(RA), 'so_thuc')
for n, ds in ((1, THUC[:3]), (2, THUC[3:])):
    bang(f'b_thuc{n}', [('klein 4B', [f'{K}/klein_{t}.png' for t, _ in ds]), ('Krea 2', [f'{RA_THUC}/{t}.png' for t, _ in ds]),
                        ('FLUX 3 klein', [f'{RA}/{t}.png' for t, _ in ds])], 3)

# 3. thủy mặc (cùng prompt, seed 7 với t257)
for ten, w, h, p in MUC:
    ve(flux3(p, w, h, 7), f'muc_{ten}')
bang('b_muc', [('klein 4B', [f'{RA_MUC}/{t}__klein.png' for t, *_ in MUC]), ('Krea 2', [f'{RA_MUC}/{t}__krea.png' for t, *_ in MUC]),
               ('FLUX 3 klein', [f'{RA}/muc_{t}.png' for t, *_ in MUC])], 4)

# 4. selfie anime + semi
ds = []
for ma, style in (('anime', ANIME), ('semi', SEMI)):
    for i, p in enumerate((A, B)):
        ve(flux3(style + p, 896, 1216, 11 + i), f'{ma}_{i + 1}')
        ds.append(f'{ma}_{i + 1}')
bang('b_selfie', [('Krea 2', [f'{RA_SELF}/{t}.png' for t in ds]), ('FLUX 3 klein', [f'{RA}/{t}.png' for t in ds])], 4)

# 5. sửa ảnh: cùng ảnh gốc, klein 4B so với FLUX 3
goc = f'{RA_MUC}/nam__klein.png'
ten_up = comfy.upload(Image.open(goc), 'thanhha_goc_nam.png')
YC = [('ao', 'Change the robe to a dark blue hanfu with silver trim. Keep the face, pose and ink painting style unchanged.',
       'The man in <ref_image_0>, same face, same pose and same ink wash painting style, now wearing a dark blue hanfu with silver trim, everything else unchanged.'),
      ('cuoi', 'Make him smile warmly and add falling snow. Keep identity, clothes and art style unchanged.',
       'The man in <ref_image_0>, same identity, same clothes and same ink wash painting style, now smiling warmly while snow falls around him.')]
for ma, k, f3 in YC:
    comfy.edit(Image.open(goc).convert('RGB'), k, seed=5).save(f'{RA}/sua_klein_{ma}.png')
    t, v, _ = chay(flux3_sua(ten_up, f3, 5), '9')
    ve(flux3_sua(ten_up, f3, 5), f'sua_f3_{ma}')
    print('sua', ma, round(t, 1), 'vram', round(v, 1), flush=True)
bang('b_sua', [('anh goc', [goc, goc]), ('klein 4B sua', [f'{RA}/sua_klein_{m}.png' for m, *_ in YC]),
               ('FLUX 3 sua', [f'{RA}/sua_f3_{m}.png' for m, *_ in YC])], 2, (300, 440))
