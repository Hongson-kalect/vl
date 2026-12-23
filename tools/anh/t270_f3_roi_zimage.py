# Truyện bám nhân vật: FLUX 3 sửa ảnh (giữ mặt, ảnh ở out/hires/mat_f3_*) rồi Z-Image img2img denoise thấp để lấy chất ảnh thật.
import ast, os, time
from PIL import Image
import comfy
from t266_zimage import zimage
from t269_hires_giu_mat import CANH, GOC, RA as RA_MAT, bang

RA = os.path.join(os.path.dirname(RA_MAT), 'f3_zimage')
MUC = (0.25, 0.45)


def phu(anh, prompt, seed, denoise):
    g = zimage(prompt, 8, 8, seed)
    g['20'] = {'class_type': 'LoadImage', 'inputs': {'image': anh}}
    g['6'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['20', 0], 'vae': ['3', 0]}}
    g['7']['inputs']['denoise'] = denoise
    return g


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for ma, w, h, seed, c in CANH:
        ten = comfy.upload(Image.open(f'{RA_MAT}/mat_f3_{ma}.png').convert('RGB'), f'thanhha_f3_{ma}.png')
        for d in MUC:
            t = time.time()
            p = f'candid photograph of a young Korean woman with long black hair and bangs, {c}, natural skin texture'
            comfy.run(phu(ten, p, seed, d), '9').save(f'{RA}/{ma}_{int(d * 100)}.png')
            print(ma, d, round(time.time() - t, 1), flush=True)
    bang('bang', [('anh goc', [GOC] * 3), ('FLUX 3', [f'{RA_MAT}/mat_f3_{m}.png' for m, *_ in CANH])]
         + [(f'+ Z-Image {d}', [f'{RA}/{m}_{int(d * 100)}.png' for m, *_ in CANH]) for d in MUC], (360, 480), RA)
