# Thử Krea 2 Turbo: selfie nhân vật nữ trưởng thành (hư cấu) ở 3 phong cách, mỗi phong cách 2 ảnh.
import os, sys, time
import comfy
from PIL import Image, ImageDraw, ImageFont
from t257_krea2_wf import krea

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'krea2_selfie')
ANIME = 'high quality modern anime illustration, clean line art, cel shading, vivid colors. '
SEMI = 'semi-realistic digital painting, painterly rendering, realistic proportions and lighting with slightly stylized features. '
REAL = 'candid photograph taken with a smartphone front camera, photorealistic, soft natural light, smooth natural skin, youthful 25 year old face. '

A = ('Selfie of an adult woman in her mid twenties with a short silver bob and amber eyes, oversized cream knit sweater, '
     'holding the phone at arm length, winking and making a peace sign, cozy cafe by a rainy window, wide angle front camera view')
B = ('Selfie of an adult woman in her late twenties with long black hair in a high ponytail, red and white hanfu inspired jacket, '
     'holding the phone at arm length, relaxed smile, old town street with red lanterns at golden hour, wide angle front camera view')
BO = [('anime', ANIME), ('semi', SEMI), ('real', REAL)]

if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for ma, style in BO:
        if len(sys.argv) > 1 and ma != sys.argv[1]: continue
        for i, p in enumerate((A, B)):
            t = time.time()
            comfy.run(krea(style + p, 896, 1216, 11 + i), '9').save(f'{RA}/{ma}_{i + 1}.png')
            print(ma, i + 1, round(time.time() - t, 1), 's', flush=True)
    W, H, T = 340, 461, 28
    bang = Image.new('RGB', (W * 3, T + H * 2), 'white')
    d = ImageDraw.Draw(bang)
    f = ImageFont.truetype('arial.ttf', 18)
    for x, (ma, _) in enumerate(BO):
        d.text((x * W + 8, 4), {'anime': 'Anime', 'semi': 'Semi-real', 'real': 'Realistic'}[ma], fill='black', font=f)
        for y in range(2):
            im = Image.open(f'{RA}/{ma}_{y + 1}.png')
            im.thumbnail((W - 4, H - 4), Image.LANCZOS)
            bang.paste(im, (x * W + 2, T + y * H + 2))
    bang.save(f'{RA}/bang.jpg', quality=92)
