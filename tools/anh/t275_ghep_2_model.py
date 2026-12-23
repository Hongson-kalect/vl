# Một flow ghép nhân vật bằng cả klein 4B và FLUX 3 (chung ảnh cảnh, ảnh mặt, VAE); thử chọn "đổi tóc" / "giữ tóc" bằng prompt.
import os
from PIL import Image
import comfy
from t269_hires_giu_mat import GOC, bang
from t271_qwen_edit import flux3_hai
from t274_ghep_nhan_vat import klein_ghep, RA

GIU = 'Keep the pose, clothes, background, lighting and expression unchanged. Photorealistic.'
KLEIN = {'doi_toc': 'Replace the face and hair of the woman in image 1 with the face and hairstyle of the woman in image 2. ' + GIU,
         'giu_toc': 'Replace only the facial features of the woman in image 1 with those of the woman in image 2. Keep the hair and hairstyle of image 1 exactly. ' + GIU}
F3 = {'doi_toc': '<ref_image_0> with the woman\'s face and hairstyle replaced by those of the woman from <ref_image_1>. ' + GIU,
      'giu_toc': '<ref_image_0> with only the woman\'s facial features replaced by those of the woman from <ref_image_1>; her hair and hairstyle stay exactly as in <ref_image_0>. ' + GIU}


def hai_model(canh, mat, kieu='doi_toc', seed=5):
    """Ảnh ra: node '13' = klein, node 'f9' = FLUX 3. Cỡ ảnh theo ảnh cảnh."""
    g = klein_ghep(canh, mat, 1088, 1440, seed)
    g['4']['inputs']['text'] = KLEIN[kieu]
    g['26'] = {'class_type': 'GetImageSize', 'inputs': {'image': ['20', 0]}}
    for nut in ('6', '7'):
        g[nut]['inputs'].update({'width': ['26', 0], 'height': ['26', 1]})
    g['13']['inputs']['filename_prefix'] = 'thanhha/ghep_klein'
    f = flux3_hai(canh, mat, F3[kieu], seed)
    chung = {'3': '3', '10': '20', '13': '23'}  # VAE + 2 ảnh dùng chung
    for k, v in f.items():
        if k in chung:
            continue
        v['inputs'] = {a: ([chung.get(b[0], 'f' + b[0]), b[1]] if isinstance(b, list) else b) for a, b in v['inputs'].items()}
        g['f' + k] = v
    g['f9']['inputs']['filename_prefix'] = 'thanhha/ghep_flux3'
    return g


if __name__ == '__main__':
    mat = comfy.upload(Image.open(GOC).convert('RGB'), 'thanhha_mat_hu_cau.png')
    CANH = ('cafe', 'mua')
    for ma in CANH:
        canh = comfy.upload(Image.open(f'{RA}/{ma}_canh.png').convert('RGB'), f'thanhha_ghep_{ma}.png')
        for kieu in KLEIN:
            g = hai_model(canh, mat, kieu)
            comfy.run(g, '13').save(f'{RA}/{ma}_{kieu}_klein.png')
            comfy.run(g, 'f9').save(f'{RA}/{ma}_{kieu}_f3.png')
            print(ma, kieu, 'xong', flush=True)
    bang('b_toc', [('canh Z-Image', [f'{RA}/{m}_canh.png' for m in CANH])]
         + [(f'{ten} {k}', [f'{RA}/{m}_{k}_{ma}.png' for m in CANH]) for ten, ma in (('klein', 'klein'), ('FLUX3', 'f3')) for k in KLEIN],
         (300, 400), RA)
