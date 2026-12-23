# Krea 2 Turbo: graph cho các workflow ComfyUI + so sánh với FLUX.2 klein.
#   python t257_krea2_wf.py wf    -> ghi graph (dạng API) vào ComfyUI/input để trang web ComfyUI nạp và lưu thành workflow
#   python t257_krea2_wf.py so    -> chạy so sánh, ghép bảng ảnh vào tools/anh/out/krea2_so_sanh/
import sys, os, json, time
import comfy
from PIL import Image, ImageDraw, ImageFont

COMFY = r'D:\AI\A\ComfyUI'
RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'krea2_so_sanh')

INK = ('traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, '
       'dry brush texture, ancient wuxia setting, ')
BAI = [
    ('nen_thon', 1280, 768, INK + 'a quiet riverside village at dawn, bamboo grove, thatched houses, a stone bridge, small wooden boat, distant misty mountains, no people, no text'),
    ('nam', 832, 1216, INK + 'half body portrait of a weathered wandering swordsman about forty years old, short beard, calm sharp eyes, hair tied in a topknot, dark layered hanfu, sword on his back, realistic mature face, plain pale paper background, no text'),
    ('nu', 832, 1216, INK + 'half body portrait of a composed woman herbalist about thirty years old, long black hair pinned with a wooden hairpin, pale green layered hanfu, holding a bamboo basket of herbs, realistic mature face, plain pale paper background, no text'),
    ('cay_dao', 1024, 1024, INK + 'a single old peach tree with pink blossoms, full tree isolated and centered on a plain white background, no ground, no text'),
]


def krea(prompt, w, h, seed, lora=0.0):
    g = {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': 'krea2_turbo_fp8_scaled.safetensors', 'weight_dtype': 'default'}},
         '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen3vl_4b_fp8_scaled.safetensors', 'type': 'krea2'}},
         '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'qwen_image_vae.safetensors'}},
         '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['2', 0]}},
         '5': {'class_type': 'ConditioningZeroOut', 'inputs': {'conditioning': ['4', 0]}},
         '6': {'class_type': 'EmptyLatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
         '7': {'class_type': 'KSampler', 'inputs': {'model': ['1', 0], 'seed': seed, 'steps': 8, 'cfg': 1.0, 'sampler_name': 'euler', 'scheduler': 'simple',
                                                    'positive': ['4', 0], 'negative': ['5', 0], 'latent_image': ['6', 0], 'denoise': 1.0}},
         '8': {'class_type': 'VAEDecode', 'inputs': {'samples': ['7', 0], 'vae': ['3', 0]}},
         '9': {'class_type': 'SaveImage', 'inputs': {'images': ['8', 0], 'filename_prefix': 'thanhha/krea2'}}}
    if lora:
        g['10'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['1', 0], 'lora_name': 'krea2_darkbrush.safetensors', 'strength_model': lora}}
        g['7']['inputs']['model'] = ['10', 0]
        g['4']['inputs']['text'] = 'monochrome ink wash style, ' + prompt
    return g


def klein(prompt, w, h, seed):
    g = comfy._base(prompt, w, h, seed)
    g['13']['inputs']['filename_prefix'] = 'thanhha/klein'
    return g


def klein_sua():
    g = comfy._base('Change the clothes to a dark blue hanfu. Keep the face, pose and art style unchanged.', 1024, 1024, 1, ref='example.png')
    g['23'] = {'class_type': 'ImageScaleToTotalPixels', 'inputs': {'image': ['20', 0], 'upscale_method': 'lanczos', 'megapixels': 1.0, 'resolution_steps': 16}}
    g['24'] = {'class_type': 'GetImageSize', 'inputs': {'image': ['23', 0]}}
    g['21']['inputs']['pixels'] = ['23', 0]
    for n in ('6', '7'):
        g[n]['inputs']['width'] = ['24', 0]
        g[n]['inputs']['height'] = ['24', 1]
    g['13']['inputs']['filename_prefix'] = 'thanhha/klein_sua'
    return g


def klein_inpaint():
    g = klein_sua()
    g['4']['inputs']['text'] = 'a red silk ribbon, same ink wash style'
    # mặt nạ vẽ bằng MaskEditor của chính node LoadImage; phóng mặt nạ không cần vì dùng ảnh gốc, không thu phóng
    del g['23'], g['24']
    g['24'] = {'class_type': 'GetImageSize', 'inputs': {'image': ['20', 0]}}
    g['21']['inputs']['pixels'] = ['20', 0]
    g['33'] = {'class_type': 'SetLatentNoiseMask', 'inputs': {'samples': ['21', 0], 'mask': ['20', 1]}}
    g['11']['inputs']['latent_image'] = ['33', 0]
    del g['6']
    g['13']['inputs']['filename_prefix'] = 'thanhha/klein_inpaint'
    return g


def so_sanh():
    _, w, h, p = BAI[1]
    g = klein(p, w, h, 1)
    for k, n in krea(p, w, h, 1).items():
        n['inputs'] = {a: (['1' + v[0].zfill(2), v[1]] if isinstance(v, list) else v) for a, v in n['inputs'].items()}
        g['1' + k.zfill(2)] = n
    g['200'] = {'class_type': 'PrimitiveStringMultiline', 'inputs': {'value': p}}
    g['4']['inputs']['text'] = g['104']['inputs']['text'] = ['200', 0]
    return g


def wf():
    _, w, h, p = BAI[1]
    ds = [
        ('01_krea2_ve_anh', krea(BAI[0][3], 1280, 768, 1), 'Krea 2 Turbo: vẽ ảnh từ chữ. 8 bước, CFG 1, 1024–2048 px.'),
        ('02_krea2_thuy_mac', krea(BAI[0][3], 1280, 768, 1, lora=0.8), 'Krea 2 + LoRA darkbrush (thủy mặc đơn sắc). Giữ câu "monochrome ink wash style" đầu prompt. Chỉnh strength 0.5–1.'),
        ('03_klein_ve_anh', klein(p, w, h, 1), 'FLUX.2 klein 4B: vẽ ảnh từ chữ (quy trình game đang dùng). 4 bước.'),
        ('04_klein_sua_anh', klein_sua(), 'FLUX.2 klein: sửa ảnh theo lời dặn. Chọn ảnh ở Load Image, viết điều cần đổi + điều cần giữ.'),
        ('05_klein_inpaint', klein_inpaint(), 'FLUX.2 klein: vẽ lại một vùng. Chuột phải Load Image > Open in MaskEditor > tô vùng cần vẽ lại > Save. Cạnh ảnh nên chia hết cho 16.'),
        ('06_so_sanh_klein_krea2', so_sanh(), 'Cùng một prompt, ra 2 ảnh: klein và Krea 2. Sửa prompt ở ô Primitive String.'),
    ]
    with open(os.path.join(COMFY, 'input', '_thanhha_wf_api.json'), 'w', encoding='utf-8') as f:
        json.dump([{'ten': a, 'api': b, 'ghi': c} for a, b, c in ds], f, ensure_ascii=False)
    print(len(ds), 'graph')


def so():
    os.makedirs(RA, exist_ok=True)
    cot = [('klein 4B (4 buoc)', 'klein', lambda p, w, h: (klein(p, w, h, 7), '13')),
           ('Krea 2 Turbo (8 buoc)', 'krea', lambda p, w, h: (krea(p, w, h, 7), '9')),
           ('Krea 2 + darkbrush 0.8', 'krea_mac', lambda p, w, h: (krea(p, w, h, 7, lora=0.8), '9'))]
    gio = {}
    for _, ma, f in cot:
        for ten, w, h, p in BAI:
            g, ra = f(p, w, h)
            t = time.time()
            im = comfy.run(g, ra)
            gio[f'{ma}/{ten}'] = round(time.time() - t, 1)
            im.save(f'{RA}/{ten}__{ma}.png')
            print(ma, ten, gio[f'{ma}/{ten}'], 's', flush=True)
    json.dump(gio, open(f'{RA}/thoi_gian.json', 'w'), indent=1)
    ghep(cot)


def ghep(cot):
    O, H = 420, 28
    bang = Image.new('RGB', (O * len(cot), H + O * len(BAI)), 'white')
    d = ImageDraw.Draw(bang)
    f = ImageFont.truetype('arial.ttf', 18)
    for x, (nhan, ma, _) in enumerate(cot):
        d.text((x * O + 8, 4), nhan, fill='black', font=f)
        for y, (ten, *_r) in enumerate(BAI):
            im = Image.open(f'{RA}/{ten}__{ma}.png')
            im.thumbnail((O - 6, O - 6), Image.LANCZOS)
            bang.paste(im, (x * O + (O - im.width) // 2, H + y * O + (O - im.height) // 2))
    bang.save(f'{RA}/bang.jpg', quality=90)


if __name__ == '__main__':
    {'wf': wf, 'so': so}[sys.argv[1]]()
