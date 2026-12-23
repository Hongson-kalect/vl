# Z-Image vẽ cảnh (người bất kỳ), rồi klein 4B / FLUX 3 thay người đó bằng nhân vật HƯ CẤU (out/idol/don_2.png).
import os, time
from PIL import Image
import comfy
from t266_zimage import zimage
from t269_hires_giu_mat import GOC, bang
from t271_qwen_edit import flux3_hai

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'ghep')
CANH = [('cafe', 'candid photograph of a young Korean woman with long black hair sitting by a cafe window in a cream knit sweater, '
         'holding a coffee cup, looking at the camera, soft daylight, natural skin texture, 50mm lens'),
        ('mua', 'candid night photograph of a young Korean woman in a black trench coat holding a transparent umbrella on a rainy neon street, '
         'three-quarter body, natural skin texture'),
        ('cuoi', 'candid photograph of a young Korean woman with a high ponytail in a grey hoodie sitting cross-legged in a dance practice room, '
         'laughing with eyes closed, natural skin texture')]
YC = ('Replace the face and hair of the woman in image 1 with the face of the woman in image 2. Keep the pose, clothes, background, '
      'lighting and expression of image 1 unchanged. Photorealistic.')


def klein_ghep(canh, mat, w, h, seed):
    g = comfy._base(YC, w, h, seed, ref=canh)
    g['23'] = {'class_type': 'LoadImage', 'inputs': {'image': mat}}
    g['24'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['23', 0], 'vae': ['3', 0]}}
    g['25'] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': ['22', 0], 'latent': ['24', 0]}}
    g['5']['inputs']['conditioning'] = ['25', 0]
    g['13']['inputs']['filename_prefix'] = 'thanhha/ghep'
    return g


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    mat = comfy.upload(Image.open(GOC).convert('RGB'), 'thanhha_mat_hu_cau.png')
    ten = {}
    for i, (ma, p) in enumerate(CANH):
        comfy.run(zimage(p, 1088, 1440, 91 + i), '9').save(f'{RA}/{ma}_canh.png')
        ten[ma] = comfy.upload(Image.open(f'{RA}/{ma}_canh.png').convert('RGB'), f'thanhha_ghep_{ma}.png')
    for i, (ma, _) in enumerate(CANH):
        t = time.time()
        comfy.run(klein_ghep(ten[ma], mat, 1088, 1440, 5 + i), '13').save(f'{RA}/{ma}_klein.png')
        print(ma, 'klein', round(time.time() - t, 1), flush=True)
    yc3 = ('<ref_image_0> with the woman\'s face and hair replaced by those of the woman from <ref_image_1>; pose, clothes, background, '
           'lighting and expression exactly as in <ref_image_0>. Photorealistic photograph.')
    for i, (ma, _) in enumerate(CANH):
        t = time.time()
        comfy.run(flux3_hai(ten[ma], mat, yc3, 5 + i), '9').save(f'{RA}/{ma}_f3.png')
        print(ma, 'flux3', round(time.time() - t, 1), flush=True)
    bang('bang', [('nhan vat', [GOC] * 3), ('Z-Image ve canh', [f'{RA}/{m}_canh.png' for m, _ in CANH]),
                  ('+ klein ghep', [f'{RA}/{m}_klein.png' for m, _ in CANH]), ('+ FLUX 3 ghep', [f'{RA}/{m}_f3.png' for m, _ in CANH])], (360, 480), RA)
