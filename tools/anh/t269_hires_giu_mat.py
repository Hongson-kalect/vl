# Đề K-pop (t267): (1) FLUX 3 và klein 4B vẽ 2 lượt (phóng 1.5x trong điểm ảnh rồi KSampler denoise thấp);
# (2) Krea 2 giữ mặt cô idol HƯ CẤU bằng LoRA Identity Edit (node comfyui-krea2edit): V2 so với v1.2, thêm FLUX 3 sửa ảnh.
# LoRA V2 chỉ miễn phí cho phi thương mại; v1.2 theo giấy phép Krea 2.
import ast, os, sys, time
from PIL import Image, ImageDraw, ImageFont
import comfy
from t257_krea2_wf import krea, klein
from t264_flux3_klein import flux3, flux3_sua

D = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(D, 'out')
RA = os.path.join(R, 'hires')
GOC = os.path.join(R, 'idol', 'don_2.png')
# lấy đúng prompt/cỡ/seed của t267 mà không chạy lại nó
BAI = next(ast.literal_eval(n.value) for n in ast.parse(open(os.path.join(D, 't267_idol_3model.py'), encoding='utf-8').read()).body
           if isinstance(n, ast.Assign) and n.targets[0].id == 'BAI' if isinstance(n.targets[0], ast.Name))


def luot2(g, anh, model, pos, neg, vae, seed, steps, denoise=0.35, phong=1.5):
    """Nối lượt 2 sau node ảnh `anh`; ảnh ra ở node '45'."""
    g['40'] = {'class_type': 'ImageScaleBy', 'inputs': {'image': anh, 'upscale_method': 'lanczos', 'scale_by': phong}}
    g['41'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['40', 0], 'vae': vae}}
    g['43'] = {'class_type': 'KSampler', 'inputs': {'model': model, 'seed': seed, 'steps': steps, 'cfg': 1.0, 'sampler_name': 'euler',
                                                    'scheduler': 'simple', 'positive': pos, 'negative': neg, 'latent_image': ['41', 0], 'denoise': denoise}}
    g['44'] = {'class_type': 'VAEDecode', 'inputs': {'samples': ['43', 0], 'vae': vae}}
    g['45'] = {'class_type': 'SaveImage', 'inputs': {'images': ['44', 0], 'filename_prefix': 'thanhha/hires'}}
    return g


def flux3_2(p, w, h, seed):
    g = flux3(p, w, h, seed, 8)
    return luot2(g, ['8', 0], ['1', 0], ['4', 0], ['5', 0], ['3', 0], seed, 8)


def klein_2(p, w, h, seed):
    g = klein(p, w, h, seed)
    g['30'] = {'class_type': 'ConditioningZeroOut', 'inputs': {'conditioning': ['4', 0]}}
    return luot2(g, ['12', 0], ['1', 0], ['4', 0], ['30', 0], ['3', 0], seed, 4)


def krea_mat(anh, prompt, w, h, seed, lora='krea2_identity_edit_v2_r128.safetensors', cho='beside (right of target)', boost=2.0):
    """anh = tên file trong ComfyUI/input (mặt nhân vật hư cấu hoặc người đã đồng ý)."""
    g = krea(prompt, w, h, seed)
    del g['4']
    g['6'] = {'class_type': 'EmptySD3LatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}}
    g['20'] = {'class_type': 'LoadImage', 'inputs': {'image': anh}}
    g['21'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['20', 0], 'vae': ['3', 0]}}
    g['22'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['1', 0], 'lora_name': lora, 'strength_model': 1.0}}
    g['23'] = {'class_type': 'Krea2EditModelPatch', 'inputs': {'model': ['22', 0], 'source_latent': ['21', 0], 'vae': ['3', 0], 'source_image': ['20', 0],
               'target_latent': ['6', 0], 'ref_boost': boost, 'ref_boost_a': 1.0, 'fit_mode': 'fit', 'ref_position': cho, 'ref_position_a': 'aligned (trained)'}}
    g['24'] = {'class_type': 'Krea2EditGroundedEncode', 'inputs': {'clip': ['2', 0], 'prompt': prompt, 'image': ['20', 0], 'grounding_px': 768, 'system_prompt': ''}}
    g['5']['inputs']['conditioning'] = ['24', 0]
    g['7']['inputs'].update({'model': ['23', 0], 'positive': ['24', 0]})
    g['9']['inputs']['filename_prefix'] = 'thanhha/krea2_mat'
    return g


def bang(ten, cot, o, nguon):
    F = ImageFont.truetype('arial.ttf', 18)
    w, h = o
    hang = max(len(ds) for _, ds in cot)
    b = Image.new('RGB', (w * len(cot), 28 + h * hang), 'white')
    d = ImageDraw.Draw(b)
    for x, (nhan, ds) in enumerate(cot):
        d.text((x * w + 6, 4), nhan, fill='black', font=F)
        for y, p in enumerate(ds):
            im = Image.open(p)
            im.thumbnail((w - 4, h - 4), Image.LANCZOS)
            b.paste(im, (x * w + (w - im.width) // 2, 28 + y * h + (h - im.height) // 2))
    b.save(f'{nguon}/{ten}.jpg', quality=92)


def ve(g, nut, duong):
    t = time.time()
    comfy.run(g, nut).save(duong)
    return round(time.time() - t, 1)


def phan_hires():
    from t261_do_model import chay
    for ten, f, nut1 in (('f3', flux3_2, '9'), ('klein', klein_2, '13')):
        for ma, w, h, seed, p in BAI:
            t, v, r = chay(f(p, w, h, seed), '45')
            comfy.run(f(p, w, h, seed), '45').save(f'{RA}/{ten}_{ma}_2.png')
            comfy.run(f(p, w, h, seed), nut1).save(f'{RA}/{ten}_{ma}_1.png')
            print(ten, ma, '2 luot', round(t, 1), 's vram', round(v, 1), 'ram', round(r, 1), flush=True)
    I = os.path.join(R, 'idol')
    for ma, o in (('don', (400, 530)), ('nhom', (700, 530))):
        bang(f'b_{ma}', [('klein 1 luot', [f'{RA}/klein_{ma}_1.png']), ('klein 2 luot', [f'{RA}/klein_{ma}_2.png'])], o, RA)
        bang(f'b3_{ma}', [('FLUX 3 1 luot', [f'{RA}/f3_{ma}_1.png']), ('FLUX 3 2 luot', [f'{RA}/f3_{ma}_2.png']),
                          ('Z-Image (cu)', [f'{I}/{ma}_2.png'])], o, RA)


CANH = [('san_khau', 1088, 1440, 41, 'a K-pop idol performing on a concert stage, full body, black leather cropped jacket, pleated skirt, knee-high boots, '
         'headset microphone, dynamic dance pose, magenta and blue spotlights'),
        ('doi_thuong', 1088, 1440, 42, 'sitting on the floor of a dance practice room in a grey oversized hoodie, hair tied in a high ponytail, '
         'holding a water bottle, laughing, mirrors behind her, full body'),
        ('nhom', 1440, 1088, 43, 'a K-pop girl group of four women in their early twenties on stage in matching black and white outfits; she stands in the center, '
         'the other three have short blonde, auburn and wavy brown hair')]


def phan_mat():
    ten = comfy.upload(Image.open(GOC).convert('RGB'), 'thanhha_mat_hu_cau.png')
    for ma, w, h, seed, c in CANH:
        p = f'the same woman from the photo, {c}. Photorealistic photograph.'
        print(ma, 'krea v2', ve(krea_mat(ten, p, w, h, seed), '9', f'{RA}/mat_v2_{ma}.png'), flush=True)
        print(ma, 'krea v1.2', ve(krea_mat(ten, p, w, h, seed, 'krea2_identity_edit_v1_2_r128.safetensors', 'aligned (trained)', 1.0), '9',
                                  f'{RA}/mat_v12_{ma}.png'), flush=True)
    for ma, w, h, seed, c in CANH:
        p = f'The woman from <ref_image_0>, identical face and identity, {c}. Photorealistic photograph.'
        print(ma, 'flux3', ve(flux3_sua(ten, p, seed, 8), '9', f'{RA}/mat_f3_{ma}.png'), flush=True)
    bang('b_mat', [('anh goc', [GOC] * 3)] + [(n, [f'{RA}/mat_{k}_{m}.png' for m, *_ in CANH]) for n, k in
                  (('Krea V2', 'v2'), ('Krea v1.2', 'v12'), ('FLUX 3 sua', 'f3'))], (360, 480), RA)


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for phan in sys.argv[1:] or ['hires', 'mat']:
        {'hires': phan_hires, 'mat': phan_mat}[phan]()
