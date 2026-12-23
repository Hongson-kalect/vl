# Qwen-Image-Edit 2511 bản GGUF Q4_K_M: giữ nhân vật hư cấu qua cảnh mới + cảnh hai nhân vật, so với FLUX 3.
# Thiết lập theo mẫu ComfyUI image_qwen_image_edit_2511: shift 3.1, CFGNorm, LoRA Lightning 4 bước, cfg 1, euler/simple.
import os, sys, time
from PIL import Image
import comfy
from t261_do_model import chay, giai_phong
from t264_flux3_klein import flux3_sua
from t266_zimage import zimage
from t269_hires_giu_mat import CANH, GOC, RA as RA_MAT, bang

RA = os.path.join(os.path.dirname(RA_MAT), 'qwen')


def qwen(anh, prompt, w, h, seed):
    """anh = danh sách 1–3 tên file trong ComfyUI/input; prompt gọi chúng là image 1, image 2..."""
    g = {'1': {'class_type': 'UnetLoaderGGUF', 'inputs': {'unet_name': 'qwen-image-edit-2511-Q4_K_M.gguf'}},
         '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen_2.5_vl_7b_fp8_scaled.safetensors', 'type': 'qwen_image'}},
         '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'qwen_image_vae.safetensors'}},
         '10': {'class_type': 'ModelSamplingAuraFlow', 'inputs': {'model': ['1', 0], 'shift': 3.1}},
         '11': {'class_type': 'CFGNorm', 'inputs': {'model': ['10', 0], 'strength': 1.0}},
         '12': {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['11', 0], 'lora_name': 'Qwen-Image-Edit-2511-Lightning-4steps-V1.0-bf16.safetensors', 'strength_model': 1.0}},
         '4': {'class_type': 'TextEncodeQwenImageEditPlus', 'inputs': {'clip': ['2', 0], 'vae': ['3', 0], 'prompt': prompt}},
         '5': {'class_type': 'TextEncodeQwenImageEditPlus', 'inputs': {'clip': ['2', 0], 'vae': ['3', 0], 'prompt': ''}},
         '13': {'class_type': 'FluxKontextMultiReferenceLatentMethod', 'inputs': {'conditioning': ['4', 0], 'reference_latents_method': 'index_timestep_zero'}},
         '14': {'class_type': 'FluxKontextMultiReferenceLatentMethod', 'inputs': {'conditioning': ['5', 0], 'reference_latents_method': 'index_timestep_zero'}},
         '6': {'class_type': 'EmptySD3LatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
         '7': {'class_type': 'KSampler', 'inputs': {'model': ['12', 0], 'seed': seed, 'steps': 4, 'cfg': 1.0, 'sampler_name': 'euler', 'scheduler': 'simple',
                                                    'positive': ['13', 0], 'negative': ['14', 0], 'latent_image': ['6', 0], 'denoise': 1.0}},
         '8': {'class_type': 'VAEDecode', 'inputs': {'samples': ['7', 0], 'vae': ['3', 0]}},
         '9': {'class_type': 'SaveImage', 'inputs': {'images': ['8', 0], 'filename_prefix': 'thanhha/qwen_sua'}}}
    for i, ten in enumerate(anh):
        g[f'2{i}'] = {'class_type': 'LoadImage', 'inputs': {'image': ten}}
        g['4']['inputs'][f'image{i + 1}'] = g['5']['inputs'][f'image{i + 1}'] = [f'2{i}', 0]
    return g


def flux3_hai(a, b, prompt, seed):
    g = flux3_sua(a, prompt, seed, 8)
    g['13'] = {'class_type': 'LoadImage', 'inputs': {'image': b}}
    g['12']['inputs']['images.image1'] = ['13', 0]
    return g


NAM = ('Professional portrait of a fictional Korean man 26 years old, short tousled dark brown hair, sharp jawline, thin silver glasses, '
       'a small mole under his left eye, navy blue turtleneck, plain light grey studio backdrop, soft lighting, photorealistic')
HAI = [('hai_cafe', 'sitting across a small table in a cozy cafe, she wears a cream knit sweater, he wears a brown coat, both smiling and talking'),
       ('hai_mua', 'walking side by side under one umbrella on a rainy neon street at night, full body')]


def main():
    os.makedirs(RA, exist_ok=True)
    nu = comfy.upload(Image.open(GOC).convert('RGB'), 'thanhha_mat_hu_cau.png')
    p_nam = f'{RA}/nam_goc.png'
    if not os.path.exists(p_nam):
        comfy.run(zimage(NAM, 1088, 1440, 51), '9').save(p_nam)
    nam = comfy.upload(Image.open(p_nam).convert('RGB'), 'thanhha_nam_hu_cau.png')

    giai_phong()
    for ma, w, h, seed, c in CANH:
        w2, h2 = (1184, 896) if w > h else (896, 1184)
        g = qwen([nu], f'The woman in image 1, same face and identity, {c}. Photorealistic photograph.', w2, h2, seed)
        t, v, r = chay(g, '9')
        comfy.run(g, '9').save(f'{RA}/{ma}.png')
        print(ma, round(t, 1), 'vram', round(v, 1), 'ram', round(r, 1), flush=True)
    for i, (ma, c) in enumerate(HAI):
        g = qwen([nu, nam], f'The woman in image 1 and the man in image 2, keeping both faces and identities, {c}. Photorealistic photograph.', 896, 1184, 61 + i)
        t, v, r = chay(g, '9')
        comfy.run(g, '9').save(f'{RA}/{ma}.png')
        print(ma, round(t, 1), 'vram', round(v, 1), 'ram', round(r, 1), flush=True)
    for i, (ma, c) in enumerate(HAI):
        g = flux3_hai(nu, nam, f'The woman from <ref_image_0> and the man from <ref_image_1>, identical faces and identities, {c}. Photorealistic photograph.', 61 + i)
        t, v, r = chay(g, '9')
        comfy.run(g, '9').save(f'{RA}/f3_{ma}.png')
        print('flux3', ma, round(t, 1), 'vram', round(v, 1), flush=True)

    bang('b_mot', [('anh goc', [GOC] * 3), ('Qwen-Edit Q4', [f'{RA}/{m}.png' for m, *_ in CANH]),
                   ('FLUX 3', [f'{RA_MAT}/mat_f3_{m}.png' for m, *_ in CANH]), ('Krea v1.2', [f'{RA_MAT}/mat_v12_{m}.png' for m, *_ in CANH])], (360, 480), RA)
    bang('b_hai', [('nu goc', [GOC] * 2), ('nam goc', [p_nam] * 2), ('Qwen-Edit Q4', [f'{RA}/{m}.png' for m, _ in HAI]),
                   ('FLUX 3', [f'{RA}/f3_{m}.png' for m, _ in HAI])], (360, 480), RA)


if __name__ == '__main__':
    main()
