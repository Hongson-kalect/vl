# Hires 1.5x bằng Z-Image sau khi klein ghép mặt: thử denoise 0.2 / 0.3 / 0.4.
import time
from PIL import Image, ImageDraw
import comfy
from t266_zimage import zimage
from t274_ghep_nhan_vat import CANH, RA

TI_LE = 1.5


def hires(anh, prompt, denoise, seed=7):
    g = zimage(prompt, 16, 16, seed)
    g['20'] = {'class_type': 'LoadImage', 'inputs': {'image': anh}}
    g['21'] = {'class_type': 'ImageScaleBy', 'inputs': {'image': ['20', 0], 'upscale_method': 'lanczos', 'scale_by': TI_LE}}
    g['6'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['21', 0], 'vae': ['3', 0]}}
    g['7']['inputs']['denoise'] = denoise
    g['9']['inputs']['filename_prefix'] = 'thanhha/hires'
    return g


if __name__ == '__main__':
    p = dict(CANH)['cafe']
    goc = Image.open(f'{RA}/cafe_klein.png').convert('RGB')
    ten = comfy.upload(goc, 'thanhha_hires_vao.png')
    W, H = (int(goc.width * TI_LE), int(goc.height * TI_LE))
    cot = [('phong thuong', goc.resize((W, H), Image.LANCZOS))]
    for d in (0.2, 0.3, 0.4):
        t = time.time()
        im = comfy.run(hires(ten, p, d), '9')
        im.save(f'{RA}/h_{int(d * 100)}.png')
        cot.append((f'denoise {d}', im))
        print(d, im.size, round(time.time() - t, 1), 's', flush=True)
    b = Image.new('RGB', (1600, 420), 'white')
    for i, (n, im) in enumerate(cot):
        w, h = im.size
        c = im.crop((int(.40 * w), int(.17 * h), int(.40 * w) + 400, int(.17 * h) + 400))  # cận mặt, đúng điểm ảnh
        b.paste(c, (i * 400, 20))
        ImageDraw.Draw(b).text((i * 400 + 6, 5), n, fill='black')
    b.save(f'{RA}/b_hires.jpg', quality=93)
