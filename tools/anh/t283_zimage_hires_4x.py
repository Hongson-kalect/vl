# Z-Image Turbo 9:16 -> phóng RealESRGAN 4x, thu về 1.5x -> Z-Image vẽ lại nhẹ (hires có model phóng).
import os, time
import comfy
from t266_zimage import zimage
from t280_ve_lon_va_hires import net

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'kiem_tu')
W, H = 864, 1536  # 9:16
P = ('A female sword cultivator from Chinese xianxia fantasy, an adult woman, sitting cross-legged in meditation on a flat mossy rock in the middle of a clear '
     'mountain lake, beside a tall waterfall. Her face is exquisitely beautiful and detailed: a smooth oval face, delicate arched eyebrows, long dark eyelashes, '
     'eyes gently closed in serene focus, a small straight nose, soft rose-coloured lips, flawless porcelain skin, a tiny red mark between her brows. '
     'Long black hair half tied with a white jade hairpin, strands drifting in the breeze. Flowing layered white and pale blue silk hanfu with wide sleeves spread '
     'over the rock, hands resting in a meditation seal on her lap. A long slender sword with a faint blue glow floats upright beside her. Mist from the waterfall, '
     'ripples on the water, pine trees on the cliffs, soft morning light. Photorealistic cinematic fantasy photograph, sharp focus, highly detailed.')


def flow(seed, denoise=0.3):
    """Ảnh ra: node '9' = ảnh gốc, node 'h9' = sau hires."""
    g = zimage(P, W, H, seed)
    g['9']['inputs']['filename_prefix'] = 'thanhha/kt_goc'
    g['u1'] = {'class_type': 'UpscaleModelLoader', 'inputs': {'model_name': 'RealESRGAN_x4plus.pth'}}
    g['u2'] = {'class_type': 'ImageUpscaleWithModel', 'inputs': {'upscale_model': ['u1', 0], 'image': ['8', 0]}}
    g['u3'] = {'class_type': 'ImageScaleBy', 'inputs': {'image': ['u2', 0], 'upscale_method': 'lanczos', 'scale_by': 0.375}}
    g['h6'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['u3', 0], 'vae': ['3', 0]}}
    g['h7'] = {'class_type': 'KSampler', 'inputs': dict(g['7']['inputs'], latent_image=['h6', 0], denoise=denoise)}
    g['h8'] = {'class_type': 'VAEDecode', 'inputs': {'samples': ['h7', 0], 'vae': ['3', 0]}}
    g['h9'] = {'class_type': 'SaveImage', 'inputs': {'images': ['h8', 0], 'filename_prefix': 'thanhha/kt_hires'}}
    return g


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for seed in (101, 205, 317):
        g = flow(seed)
        t = time.time()
        im = comfy.run(g, 'h9')
        im.save(f'{RA}/ho_{seed}.png')
        goc = comfy.run(g, '9')
        goc.save(f'{RA}/ho_{seed}_goc.png')
        from PIL import Image
        print(seed, im.size, round(time.time() - t, 1), 's net', net(goc.resize(im.size, Image.LANCZOS)), '->', net(im),
              os.path.getsize(f'{RA}/ho_{seed}.png') // 1024, 'KB', flush=True)
