# Z-Image Turbo fp8 (bản Kijai): đo tốc độ, so realistic với Krea 2 / FLUX 3 Klein, thử độ đa dạng theo seed.
# Thiết lập theo mẫu ComfyUI: 8 bước, cfg 1, res_multistep/simple, ModelSamplingAuraFlow shift 3.
import os, json

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'zimage')


def zimage(prompt, w, h, seed, steps=8):
    return {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': 'z-image-turbo_fp8_scaled_e4m3fn_KJ.safetensors', 'weight_dtype': 'default'}},
            '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen_3_4b.safetensors', 'type': 'lumina2'}},
            '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'ae.safetensors'}},
            '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['2', 0]}},
            '5': {'class_type': 'ConditioningZeroOut', 'inputs': {'conditioning': ['4', 0]}},
            '10': {'class_type': 'ModelSamplingAuraFlow', 'inputs': {'model': ['1', 0], 'shift': 3.0}},
            '6': {'class_type': 'EmptySD3LatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
            '7': {'class_type': 'KSampler', 'inputs': {'model': ['10', 0], 'seed': seed, 'steps': steps, 'cfg': 1.0, 'sampler_name': 'res_multistep',
                                                       'scheduler': 'simple', 'positive': ['4', 0], 'negative': ['5', 0], 'latent_image': ['6', 0], 'denoise': 1.0}},
            '8': {'class_type': 'VAEDecode', 'inputs': {'samples': ['7', 0], 'vae': ['3', 0]}},
            '9': {'class_type': 'SaveImage', 'inputs': {'images': ['8', 0], 'filename_prefix': 'thanhha/zimage'}}}


if __name__ == '__main__':
    from PIL import Image, ImageDraw, ImageFont
    import comfy
    from t261_do_model import chay, giai_phong, P, W, H
    from t262_krea2_thuc import BAI as THUC, RA as RA_THUC

    os.makedirs(RA, exist_ok=True)
    F = ImageFont.truetype('arial.ttf', 16)

    def ve(g, ten):
        comfy.run(g, '9').save(f'{RA}/{ten}.png')

    def bang(ten, cot, hang, o=(250, 300)):
        w, h = o
        b = Image.new('RGB', (w * len(cot), 26 + h * hang), 'white')
        d = ImageDraw.Draw(b)
        for x, (nhan, ds) in enumerate(cot):
            d.text((x * w + 6, 4), nhan, fill='black', font=F)
            for y, p in enumerate(ds):
                im = Image.open(p)
                im.thumbnail((w - 4, h - 4), Image.LANCZOS)
                b.paste(im, (x * w + (w - im.width) // 2, 26 + y * h + (h - im.height) // 2))
        b.save(f'{RA}/{ten}.jpg', quality=92)

    giai_phong()
    lan = [chay(zimage(P, W, H, 100 + i), '9') for i in range(3)]
    print('do', json.dumps({'lan_dau': round(lan[0][0], 1), 'sau': round((lan[1][0] + lan[2][0]) / 2, 1),
                            'vram': round(max(x[1] for x in lan), 1), 'ram': round(max(x[2] for x in lan), 1)}), flush=True)
    for s in (4, 8, 12):
        t, _, _ = chay(zimage(THUC[0][1], W, H, 21, s), '9')
        ve(zimage(THUC[0][1], W, H, 21, s), f'buoc{s}')
        print('buoc', s, round(t, 1), flush=True)
    for w, h in ((640, 896), (1088, 1440), (1440, 2048)):
        chay(zimage(P, w, h, 1), '9')
        t, v, r = chay(zimage(P, w, h, 2), '9')
        print('co', w, h, round(t, 1), 'vram', round(v, 1), 'ram', round(r, 1), flush=True)
    bang('b_buoc', [(f'{s} buoc', [f'{RA}/buoc{s}.png']) for s in (4, 8, 12)], 1, (340, 470))

    # cùng prompt, cỡ, seed với t262 (Krea 2) và t265 (FLUX 3)
    for i, (ten, p) in enumerate(THUC):
        w, h = (1536, 1024) if ten == 'ruong' else (1088, 1440)
        ve(zimage(p, w, h, 21 + i), ten)
    F3 = os.path.join(os.path.dirname(RA), 'flux3')
    for n, ds in ((1, THUC[:3]), (2, THUC[3:])):
        bang(f'b_thuc{n}', [('Krea 2', [f'{RA_THUC}/{t}.png' for t, _ in ds]), ('FLUX 3 klein', [f'{F3}/{t}.png' for t, _ in ds]),
                            ('Z-Image Turbo', [f'{RA}/{t}.png' for t, _ in ds])], 3, (300, 380))

    # 4 seed cùng một prompt
    for s in range(4):
        ve(zimage(P, 896, 1216, 500 + s), f'seed{s}')
    bang('b_seed', [(f'seed {500 + s}', [f'{RA}/seed{s}.png']) for s in range(4)], 1)
