# Giữ mặt một nhân vật HƯ CẤU (ảnh idol Z-Image ở out/idol) qua 3 cảnh mới: klein 4B so với FLUX 3 Klein.
import os, time
from PIL import Image, ImageDraw, ImageFont
import comfy
from t264_flux3_klein import flux3_sua

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
RA = os.path.join(R, 'giu_mat')
os.makedirs(RA, exist_ok=True)
GOC = os.path.join(R, 'idol', 'don_2.png')
CANH = [('cafe', 'sitting by the window of a cozy cafe in a cream knit sweater, holding a coffee cup, soft daylight'),
        ('pho', 'walking on a rainy night street under neon signs in a black trench coat, holding a transparent umbrella, side three-quarter view'),
        ('hanfu', 'wearing a flowing pale blue hanfu with her hair in a traditional updo with a jade hairpin, standing in a bamboo forest')]

goc = Image.open(GOC).convert('RGB')
ten = comfy.upload(goc, 'thanhha_mat_hu_cau.png')
for ma, c in CANH:
    t = time.time()
    comfy.edit(goc, f'The same woman, identical face, now {c}. Photorealistic.', seed=5).save(f'{RA}/klein_{ma}.png')
    t1 = time.time()
    comfy.run(flux3_sua(ten, f'The woman from <ref_image_0>, identical face and identity, now {c}. Photorealistic photograph.', 5, 8), '9').save(f'{RA}/f3_{ma}.png')
    print(ma, 'klein', round(t1 - t, 1), 'flux3', round(time.time() - t1, 1), flush=True)

F = ImageFont.truetype('arial.ttf', 18)
cot = [('anh goc', [GOC] * 3), ('klein 4B', [f'{RA}/klein_{m}.png' for m, _ in CANH]), ('FLUX 3 klein', [f'{RA}/f3_{m}.png' for m, _ in CANH])]
b = Image.new('RGB', (320 * 3, 28 + 430 * 3), 'white')
d = ImageDraw.Draw(b)
for x, (nhan, ds) in enumerate(cot):
    d.text((x * 320 + 6, 4), nhan, fill='black', font=F)
    for y, p in enumerate(ds):
        im = Image.open(p)
        im.thumbnail((316, 426), Image.LANCZOS)
        b.paste(im, (x * 320 + (320 - im.width) // 2, 28 + y * 430))
b.save(f'{RA}/bang.jpg', quality=92)
