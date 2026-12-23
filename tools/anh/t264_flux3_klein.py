# FLUX 3 Image Klein (chưng cất, int8): so với klein 4B và Krea 2 trên bộ prompt realistic + thủy mặc. Cần ComfyUI >= 0.41.
# Thiết lập theo mẫu chính thức image_flux3_klein_distilled_t2i: 16 bước, cfg 1, euler/simple, không dùng prompt upsampler.
import os
import comfy

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'flux3')


def flux3(prompt, w, h, seed, steps=16):
    return {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': 'flux3_image_klein_sd_int8_convrot.safetensors', 'weight_dtype': 'default'}},
            '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen3vl_4b_fp8_scaled.safetensors', 'type': 'flux3'}},
            '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'flux2-vae.safetensors'}},
            '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['2', 0]}},
            '5': {'class_type': 'CLIPTextEncode', 'inputs': {'text': '', 'clip': ['2', 0]}},
            '6': {'class_type': 'EmptyFlux2LatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
            '7': {'class_type': 'KSampler', 'inputs': {'model': ['1', 0], 'seed': seed, 'steps': steps, 'cfg': 1.0, 'sampler_name': 'euler',
                                                       'scheduler': 'simple', 'positive': ['4', 0], 'negative': ['5', 0], 'latent_image': ['6', 0], 'denoise': 1.0}},
            '8': {'class_type': 'VAEDecode', 'inputs': {'samples': ['7', 0], 'vae': ['3', 0]}},
            '9': {'class_type': 'SaveImage', 'inputs': {'images': ['8', 0], 'filename_prefix': 'thanhha/flux3'}}}


def flux3_sua(anh, prompt, seed, steps=16):
    """Sửa ảnh: anh = tên file trong ComfyUI/input. Prompt nên tả cả ảnh sau khi sửa, gọi ảnh gốc là <ref_image_0>."""
    g = flux3(prompt, 1024, 1024, seed, steps)
    del g['5'], g['6']
    g['10'] = {'class_type': 'LoadImage', 'inputs': {'image': anh}}
    g['11'] = {'class_type': 'ConditioningZeroOut', 'inputs': {'conditioning': ['4', 0]}}
    g['12'] = {'class_type': 'ReferenceMultiLatent', 'inputs': {'positive': ['4', 0], 'negative': ['11', 0], 'vae': ['3', 0],
               'resolution': 'resize', 'resolution.megapixels': 1.0, 'images.image0': ['10', 0]}}
    g['7']['inputs'].update({'positive': ['12', 0], 'negative': ['12', 1], 'latent_image': ['12', 2]})
    g['9']['inputs']['filename_prefix'] = 'thanhha/flux3_sua'
    return g
