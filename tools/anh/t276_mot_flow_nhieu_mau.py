# Một flow: Z-Image vẽ cảnh từ prompt -> klein 4B thay mặt+tóc bằng nhân vật HƯ CẤU. So 1 ảnh mẫu với 3 ảnh mẫu.
import os, time
from PIL import Image
import comfy
from t264_flux3_klein import flux3_sua
from t266_zimage import zimage
from t269_hires_giu_mat import GOC, bang
from t274_ghep_nhan_vat import CANH, RA


def mot_flow(prompt_canh, mat, seed=91, w=1088, h=1440):
    """mat = danh sách tên ảnh mẫu của MỘT nhân vật trong ComfyUI/input. Ảnh ra: node '13'; cảnh Z-Image: node 'z9'."""
    g = comfy._base('', w, h, 5)
    z = zimage(prompt_canh, w, h, seed)
    for k, v in z.items():
        v['inputs'] = {a: (['z' + b[0], b[1]] if isinstance(b, list) else b) for a, b in v['inputs'].items()}
        g['z' + k] = v
    g['z9']['inputs']['filename_prefix'] = 'thanhha/canh_zimage'
    so = ', '.join(str(i + 2) for i in range(len(mat)))
    g['4']['inputs']['text'] = (f'Replace the face and hair of the woman in image 1 with those of the woman shown in image {so} (one and the same person). '
                                'Keep the pose, clothes, background, lighting and facial expression of image 1 unchanged. Photorealistic.')
    cond = ['4', 0]
    for i, anh in enumerate([None] + list(mat)):
        if anh:
            g[f'a{i}'] = {'class_type': 'LoadImage', 'inputs': {'image': anh}}
        g[f'e{i}'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': [f'a{i}', 0] if anh else ['z8', 0], 'vae': ['3', 0]}}
        g[f'r{i}'] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': cond, 'latent': [f'e{i}', 0]}}
        cond = [f'r{i}', 0]
    g['5']['inputs']['conditioning'] = cond
    g['13']['inputs']['filename_prefix'] = 'thanhha/mot_flow'
    return g


if __name__ == '__main__':
    mat1 = comfy.upload(Image.open(GOC).convert('RGB'), 'thanhha_mat_hu_cau.png')
    them = [('cuoi', 'laughing heartily with eyes squeezed into crescents, front view'),
            ('nghieng', 'seen in three-quarter side view turned to her left, calm neutral expression')]
    mats = [mat1]
    for i, (ma, ta) in enumerate(them):
        p = f'Close-up studio portrait of the woman from <ref_image_0>, identical face, hair and identity, {ta}, plain pink backdrop. Photorealistic photograph.'
        comfy.run(flux3_sua(mat1, p, 101 + i, 8), '9').save(f'{RA}/mau_{ma}.png')
        mats.append(comfy.upload(Image.open(f'{RA}/mau_{ma}.png').convert('RGB'), f'thanhha_mau_{ma}.png'))

    thu = [m for m in CANH if m[0] in ('mua', 'cuoi')]
    for ma, p in thu:
        seed = 91 + [x[0] for x in CANH].index(ma)
        for n, ds in ((1, mats[:1]), (3, mats)):
            g = mot_flow(p, ds, seed)
            t = time.time()
            comfy.run(g, '13').save(f'{RA}/{ma}_mau{n}.png')
            print(ma, n, 'mau', round(time.time() - t, 1), flush=True)
            comfy.run(g, 'z9').save(f'{RA}/{ma}_canh.png')
    bang('b_mau', [('3 anh mau', [GOC, f'{RA}/mau_cuoi.png', f'{RA}/mau_nghieng.png']),
                   ('canh Z-Image', [f'{RA}/{m}_canh.png' for m, _ in thu]),
                   ('ghep 1 mau', [f'{RA}/{m}_mau1.png' for m, _ in thu]),
                   ('ghep 3 mau', [f'{RA}/{m}_mau3.png' for m, _ in thu])], (360, 480), RA)
