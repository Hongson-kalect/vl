# Cỡ gốc 944x1632: prompt làm mềm so với prompt sắc nét; phóng 1.5x bằng lanczos / Anime6B / RealESRGAN x4plus.
import time
from PIL import Image, ImageDraw
import comfy
from t266_zimage import zimage
from t274_ghep_nhan_vat import RA
from t278_sua_loi_ghep import CANH as MEM
from t280_ve_lon_va_hires import net, W, H

NET = ('A portrait of a young woman with dark hair and pale skin in strong afternoon sunlight, one side of her face lit and the other in shadow. '
       'Looking upwards with a melancholic expression. Sharp focus, deep depth of field, crisp detail on eyes, hair strands and skin texture, '
       'clear digital photograph.')
CF = ('candid photograph of a young Korean woman with straight black hair and see-through bangs sitting at a cafe window table holding a paper cup, '
      'cream knit sweater, soft daylight, realistic')
CF_NET = CF + ', sharp focus, deep depth of field, crisp detail, high resolution'
PHONG = (int(W * 1.5), int(H * 1.5))


def phong_model(anh, model):
    """Phóng 4x bằng model rồi thu về 1.5x. Ảnh ra node 'u4'."""
    return {'u0': {'class_type': 'LoadImage', 'inputs': {'image': anh}},
            'u1': {'class_type': 'UpscaleModelLoader', 'inputs': {'model_name': model}},
            'u2': {'class_type': 'ImageUpscaleWithModel', 'inputs': {'upscale_model': ['u1', 0], 'image': ['u0', 0]}},
            'u3': {'class_type': 'ImageScale', 'inputs': {'image': ['u2', 0], 'upscale_method': 'lanczos', 'width': PHONG[0], 'height': PHONG[1], 'crop': 'disabled'}},
            'u4': {'class_type': 'SaveImage', 'inputs': {'images': ['u3', 0], 'filename_prefix': 'thanhha/phong'}}}


def bang(cot, ten, tam=(.5, .22)):
    b = Image.new('RGB', (400 * len(cot), 1100), 'white')
    d = ImageDraw.Draw(b)
    for i, (n, im) in enumerate(cot):
        t = im.copy()
        t.thumbnail((400, 680))
        b.paste(t, (i * 400, 20))
        d.text((i * 400 + 6, 5), f'{n}  (net {net(im)})', fill='black')
        x, y = int(tam[0] * im.width) - 200, int(tam[1] * im.height) - 200
        b.paste(im.crop((x, y, x + 400, y + 400)), (i * 400, 700))
    b.save(f'{RA}/{ten}', quality=94)


if __name__ == '__main__':
    ra = {}
    for ma, p, seed in (('mem', MEM, 97611688318574), ('sac', NET, 97611688318574), ('cf', CF, 91), ('cf_sac', CF_NET, 91)):
        ra[ma] = comfy.run(zimage(p, W, H, seed), '9')
        ra[ma].save(f'{RA}/p_{ma}.png')
        print(ma, net(ra[ma]), flush=True)
    bang([('prompt mem', ra['mem']), ('prompt sac net', ra['sac']), ('cafe', ra['cf']), ('cafe + sac net', ra['cf_sac'])], 'b_prompt.jpg', (.5, .3))

    ten = comfy.upload(ra['cf_sac'], 'thanhha_phong_vao.png')
    cot = [('lanczos', ra['cf_sac'].resize(PHONG, Image.LANCZOS))]
    for n, m in (('anime6B', 'R-4x-ESRGAN2B-Anime6B.pth'), ('RealESRGAN x4plus', 'RealESRGAN_x4plus.pth')):
        t = time.time()
        im = comfy.run(phong_model(ten, m), 'u4')
        im.save(f'{RA}/p_{n.split()[0]}.png')
        cot.append((n, im))
        print(n, im.size, net(im), round(time.time() - t, 1), 's', flush=True)
    bang(cot, 'b_phong.jpg')
    bang(cot, 'b_phong_ao.jpg', (.7, .62))
