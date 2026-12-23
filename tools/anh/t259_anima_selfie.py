# Cùng prompt selfie của t258 vẽ bằng Anima (2 lượt như workflow anima.json của người dùng), ghép cạnh ảnh Krea 2.
import os, time
import comfy
from PIL import Image, ImageDraw, ImageFont
from t258_krea2_selfie import A, B, RA as RA_KREA

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'anima_selfie')
Q = 'masterpiece, best quality, very aesthetic, newest, highres, safe, 1girl, solo, '
NEG = 'nsfw, lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, jpeg artifacts, signature, watermark, text'
BO = [('anime', 'anime illustration, clean line art, cel shading. ', None),
      ('semi', 'semi-realistic, painterly, realistic proportions and lighting. ', 'anima\\semireal.safetensors'),
      ('real', 'photorealistic photograph, smartphone selfie, natural light. ', 'anima\\semireal.safetensors')]


def anima(prompt, w, h, seed, lora=None, unet='anima-DeltaMix29B_deltaMix29bv40Styled.safetensors'):
    def ks(model, latent, steps, cfg, denoise):
        return {'class_type': 'KSampler', 'inputs': {'model': model, 'seed': seed, 'steps': steps, 'cfg': cfg, 'sampler_name': 'er_sde',
                'scheduler': 'simple', 'positive': ['4', 0], 'negative': ['5', 0], 'latent_image': latent, 'denoise': denoise}}
    model = ['10', 0] if lora else ['1', 0]
    g = {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': unet, 'weight_dtype': 'default'}},
         '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen_3_06b_base.safetensors', 'type': 'stable_diffusion'}},
         '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'qwen_image_vae.safetensors'}},
         '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['2', 0]}},
         '5': {'class_type': 'CLIPTextEncode', 'inputs': {'text': NEG, 'clip': ['2', 0]}},
         '6': {'class_type': 'EmptyLatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
         '7': ks(model, ['6', 0], 15, 2.0, 1.0),
         '11': {'class_type': 'LatentUpscaleBy', 'inputs': {'samples': ['7', 0], 'upscale_method': 'nearest-exact', 'scale_by': 1.5}},
         '12': ks(model, ['11', 0], 6, 3.0, 0.35),
         '8': {'class_type': 'VAEDecode', 'inputs': {'samples': ['12', 0], 'vae': ['3', 0]}},
         '9': {'class_type': 'SaveImage', 'inputs': {'images': ['8', 0], 'filename_prefix': 'thanhha/anima'}}}
    if lora:
        g['10'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['1', 0], 'lora_name': lora, 'strength_model': 1.0}}
    return g


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for ma, style, lora in BO:
        for i, p in enumerate((A, B)):
            t = time.time()
            comfy.run(anima(Q + style + p, 832, 1216, 11 + i, lora), '9').save(f'{RA}/{ma}_{i + 1}.png')
            print(ma, i + 1, round(time.time() - t, 1), 's', flush=True)
    # bảng: mỗi hàng một phong cách; trái 2 ảnh Krea 2, phải 2 ảnh Anima
    W, H, T, L, KHE = 240, 336, 28, 28, 14
    bang = Image.new('RGB', (L + W * 4 + KHE, T + H * 3), 'white')
    d = ImageDraw.Draw(bang)
    f = ImageFont.truetype('arial.ttf', 18)
    d.text((L + 8, 4), 'Krea 2 Turbo', fill='black', font=f)
    d.text((L + W * 2 + KHE + 8, 4), 'Anima (DeltaMix)', fill='black', font=f)
    for y, (ma, _, _l) in enumerate(BO):
        nhan = Image.new('RGB', (H, L), 'white')
        ImageDraw.Draw(nhan).text((H // 2 - 35, 4), {'anime': 'Anime', 'semi': 'Semi-real', 'real': 'Realistic'}[ma], fill='black', font=f)
        bang.paste(nhan.rotate(90, expand=True), (0, T + y * H))
        for x, nguon in enumerate((f'{RA_KREA}/{ma}_1', f'{RA_KREA}/{ma}_2', f'{RA}/{ma}_1', f'{RA}/{ma}_2')):
            im = Image.open(nguon + '.png')
            im.thumbnail((W - 4, H - 4), Image.LANCZOS)
            bang.paste(im, (L + x * W + (KHE if x > 1 else 0) + (W - im.width) // 2, T + y * H + (H - im.height) // 2))
    bang.save(f'{RA}/bang_so.jpg', quality=92)
