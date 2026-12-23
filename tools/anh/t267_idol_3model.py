# Krea 2 / FLUX 3 Klein / Z-Image: idol K-pop hư cấu (người lớn), 1 ảnh đơn + 1 ảnh nhóm 4, cùng cỡ và seed, mỗi model 8 bước.
import os, time
from PIL import Image, ImageDraw, ImageFont
import comfy
from t257_krea2_wf import krea
from t264_flux3_klein import flux3
from t266_zimage import zimage

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'idol')
BAI = [('don', 1088, 1440, 31,
        'Professional photoshoot of a K-pop idol, a Korean woman 23 years old, long glossy black hair with curtain bangs, '
        'dewy stage makeup, silver sequin cropped jacket over a white top, small earrings, looking at the camera with a soft smile, '
        'pastel studio backdrop, soft beauty lighting, 85mm lens, sharp focus, photorealistic'),
       ('nhom', 1440, 1088, 32,
        'Group photo of a K-pop girl group, exactly four Korean women in their early twenties standing side by side, '
        'each with a different hairstyle: long black hair, short blonde bob, auburn ponytail, dark brown wavy hair. '
        'Coordinated black and white stage outfits, confident poses, concert stage with colorful spotlights, '
        'full upper bodies visible, all faces sharp, photorealistic')]
MODEL = [('Krea 2', krea), ('FLUX 3 klein', lambda p, w, h, s: flux3(p, w, h, s, 8)), ('Z-Image Turbo', zimage)]

os.makedirs(RA, exist_ok=True)
for i, (ten, f) in enumerate(MODEL):
    for ma, w, h, seed, p in BAI:
        t = time.time()
        comfy.run(f(p, w, h, seed), '9').save(f'{RA}/{ma}_{i}.png')
        print(ten, ma, round(time.time() - t, 1), flush=True)

F = ImageFont.truetype('arial.ttf', 18)
for ma, o, cot, hang in (('don', (400, 530), 3, 1), ('nhom', (960, 726), 1, 3)):
    b = Image.new('RGB', (o[0] * cot, (o[1] + 28) * hang), 'white')
    d = ImageDraw.Draw(b)
    for i, (ten, _) in enumerate(MODEL):
        x, y = (i * o[0], 0) if cot > 1 else (0, i * (o[1] + 28))
        d.text((x + 6, y + 4), ten, fill='black', font=F)
        im = Image.open(f'{RA}/{ma}_{i}.png')
        im.thumbnail(o, Image.LANCZOS)
        b.paste(im, (x, y + 28))
    b.save(f'{RA}/b_{ma}.jpg', quality=92)
