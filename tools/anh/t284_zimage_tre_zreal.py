# Phong cách trẻ trung theo ảnh mẫu của người dùng: Z-Image Turbo + LoRA Z-Real (thiết lập đọc từ metadata ảnh mẫu) + hires qua model phóng 4x.
import os, time, json
from PIL import Image
import comfy

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'kiem_tu')
MAU = 'D:/AI/A/ComfyUI/output/thanhha/canh_zimage_00043_.png'
P = ('夏天，光线明亮，瀑布旁的湖中大石上，一位二十出头的年轻古风女子，清冷灵动，面容精致白净，水汪汪灵动的大眼睛，浅粉色嘴唇，淡雅妆容，'
     '长发，发髻，空气刘海，编发，白玉流苏，丝带，长发与衣袂随风飘动，身着飘逸纯白的修仙汉服广袖长裙，腰间系素雅白绸带，简约的金丝玉珠项坠与耳饰，'
     '在大石头上盘腿打坐修仙，双手在身前结印，身姿挺拔，神情从容，一柄泛着淡蓝微光的长剑悬浮在身侧，脸颊与衣襟上零星沾着几滴水珠，'
     '随手一拍的感觉，绝妙构图，电影感，光的美学，亮色增亮，HDR效果，写意仙侠，高级感，实拍质感，自然白天光线，真人感，发丝光，抓拍感，仙气，画面清晰锐利')


def goc():
    """Chỉ giữ nhánh vẽ Z-Image (tổ tiên của node lưu 'z9') trong graph của ảnh mẫu."""
    g = json.loads(Image.open(MAU).info['prompt'])
    giu, cho = set(), ['z9']
    while cho:
        k = cho.pop()
        if k not in giu:
            giu.add(k)
            cho += [v[0] for v in g[k]['inputs'].values() if isinstance(v, list)]
    return {k: g[k] for k in giu}


def flow(seed, prompt=P, w=864, h=1536, denoise=0.3):
    """Ảnh ra: 'z9' = ảnh gốc, 'h9' = sau hires 1.5x."""
    g = goc()
    g['z4']['inputs']['text'] = prompt
    g['z6']['inputs'].update(width=w, height=h)
    g['z7']['inputs']['seed'] = seed
    g['z9']['inputs']['filename_prefix'] = 'thanhha/tre_goc'
    anh = g['z9']['inputs']['images']
    vae = g[anh[0]]['inputs']['vae']
    g['u1'] = {'class_type': 'UpscaleModelLoader', 'inputs': {'model_name': 'RealESRGAN_x4plus.pth'}}
    g['u2'] = {'class_type': 'ImageUpscaleWithModel', 'inputs': {'upscale_model': ['u1', 0], 'image': anh}}
    g['u3'] = {'class_type': 'ImageScaleBy', 'inputs': {'image': ['u2', 0], 'upscale_method': 'lanczos', 'scale_by': 0.375}}
    g['h6'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['u3', 0], 'vae': vae}}
    g['h7'] = {'class_type': 'KSampler', 'inputs': dict(g['z7']['inputs'], latent_image=['h6', 0], denoise=denoise)}
    g['h8'] = {'class_type': 'VAEDecode', 'inputs': {'samples': ['h7', 0], 'vae': vae}}
    g['h9'] = {'class_type': 'SaveImage', 'inputs': {'images': ['h8', 0], 'filename_prefix': 'thanhha/tre_hires'}}
    return g


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for seed in (101, 205, 317):
        t = time.time()
        comfy.run(flow(seed), 'h9').save(f'{RA}/tre_{seed}.png')
        print(seed, round(time.time() - t, 1), 's', flush=True)
    o = [Image.open(f'{RA}/tre_{s}.png').convert('RGB').resize((340, 604)) for s in (101, 205, 317)]
    b = Image.new('RGB', (1020, 604))
    for i, im in enumerate(o):
        b.paste(im, (i * 340, 0))
    b.save(f'{RA}/b_tre.jpg', quality=90)
