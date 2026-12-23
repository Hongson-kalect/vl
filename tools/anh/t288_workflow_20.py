# Workflow 20: Z-Image Turbo + Z-Real 864x1536 -> (bật/tắt) đổi mặt klein -> 4x thu 1.5x -> vẽ lại euler/simple 3 bước denoise 0.3.
import json, sys
from PIL import Image
import comfy
from t284_zimage_tre_zreal import MAU, RA
from t287_nam_dang import CANH, NV, DUOI

MAT = 'thanhha_mat_cat_dau.png'  # nhân vật hư cấu, người dùng thay ảnh của mình ở node LoadImage


def graph(ghep=False, seed=523, prompt=None):
    g = json.loads(Image.open(MAU).info['prompt'])
    del g['13']
    g['z4']['inputs']['text'] = prompt or (CANH[4][1] + '，' + NV + DUOI)
    g['17']['inputs']['text'] = ''
    g['z6']['inputs'].update(width=864, height=1536)
    g['z7']['inputs']['seed'] = seed
    g['a1']['inputs']['image'] = MAT
    g['z9']['inputs']['filename_prefix'] = 'thanhha/w20_goc'
    g['18'] = {'class_type': 'PrimitiveBoolean', 'inputs': {'value': ghep}}
    g['19'] = {'class_type': 'ComfySwitchNode', 'inputs': {'switch': ['18', 0], 'on_false': ['z8', 0], 'on_true': ['12', 0]}}
    g['u1'] = {'class_type': 'UpscaleModelLoader', 'inputs': {'model_name': 'RealESRGAN_x4plus.pth'}}
    g['u2'] = {'class_type': 'ImageUpscaleWithModel', 'inputs': {'upscale_model': ['u1', 0], 'image': ['19', 0]}}
    g['u3'] = {'class_type': 'ImageScaleBy', 'inputs': {'image': ['u2', 0], 'upscale_method': 'lanczos', 'scale_by': 0.375}}
    g['h6'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['u3', 0], 'vae': ['z3', 0]}}
    g['h7'] = {'class_type': 'KSampler', 'inputs': dict(g['z7']['inputs'], latent_image=['h6', 0], sampler_name='euler',
                                                        scheduler='simple', steps=3, denoise=0.3)}
    g['h8'] = {'class_type': 'VAEDecode', 'inputs': {'samples': ['h7', 0], 'vae': ['z3', 0]}}
    g['h9'] = {'class_type': 'SaveImage', 'inputs': {'images': ['h8', 0], 'filename_prefix': 'thanhha/w20'}}
    return g


if __name__ == '__main__':
    import time
    for ten, ghep in (('tat', False), ('bat', True)):
        t = time.time()
        comfy.run(graph(ghep), 'h9').save(f'{RA}/w20_{ten}.png')
        print(ten, round(time.time() - t, 1), 's', flush=True)
    # ảnh ngay sau bước đổi mặt (trước phóng) để xem bước vẽ lại có làm lệch mặt không
    g = graph(True)
    g['x'] = {'class_type': 'SaveImage', 'inputs': {'images': ['19', 0], 'filename_prefix': 'thanhha/w20_ghep'}}
    comfy.run(g, 'x').save(f'{RA}/w20_ghep.png')
    o = [Image.open(f'{RA}/w20_{k}.png').convert('RGB') for k in ('tat', 'ghep', 'bat')]
    ref = Image.open(f'D:/AI/A/ComfyUI/input/{MAT}').convert('RGB')
    b = Image.new('RGB', (1360, 340))
    ref.thumbnail((340, 340))
    b.paste(ref, (0, 0))
    for i, im in enumerate(o):
        w, h = im.size
        b.paste(im.crop((int(w * .28), int(h * .34), int(w * .68), int(h * .565))).resize((340, 340), Image.LANCZOS), ((i + 1) * 340, 0))
    b.save(f'{RA}/b_w20.jpg', quality=92)
