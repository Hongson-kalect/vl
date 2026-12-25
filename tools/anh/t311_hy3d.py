"""Ảnh -> lưới 3D bằng Hunyuan3D v2 mv chạy tại máy (ComfyUI 8188).  python t311_hy3d.py ra.glb truoc.png [sau.png] [trai.png] [hat=1] [luoi=384] [giu=1]
Giấy phép Hunyuan3D: Tencent community license (có vùng không cho dùng) -> phải kiểm trước khi phát hành."""
import sys, os, shutil, json, time, urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import comfy
def nen(p, giu=False):   # tách nền bằng loang từ mép, đặt giữa khung vuông trắng (mọi góc nhìn dùng chung tỉ lệ)
    a = Image.open(p).convert('RGB'); b = a.filter(ImageFilter.GaussianBlur(1)); M = (255, 0, 255)
    for q in ((0, 0), (a.width - 1, 0), (0, a.height - 1), (a.width - 1, a.height - 1), (0, a.height // 2), (a.width - 1, a.height // 2), (a.width // 2, a.height - 1), (a.width // 2, 0)):
        if b.getpixel(q) != M: ImageDraw.floodfill(b, q, M, thresh=26)
    m = Image.fromarray(((np.array(b) != M).any(2) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)); box = m.getbbox(); a.paste((255, 255, 255), mask=m.point(lambda v: 255 - v))
    if giu: return a.resize((1024, 1024))   # ảnh cận đầu: vai chạm mép, giữ nguyên khung cho trước và sau khớp nhau
    c = a.crop(box); s = 920 / max(c.size); c = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS); o = Image.new('RGB', (1024, 1024), 'white'); o.paste(c, ((1024 - c.width) // 2, (1024 - c.height) // 2)); return o
if __name__ == '__main__':
    kv = dict(x.split('=') for x in sys.argv[1:] if '=' in x); f = [x for x in sys.argv[1:] if '=' not in x]; ra, anh = f[0], f[1:]
    g = {'1': {'class_type': 'ImageOnlyCheckpointLoader', 'inputs': {'ckpt_name': 'hunyuan3d-dit-v2-mv_fp16.safetensors'}}, '2': {'class_type': 'ModelSamplingAuraFlow', 'inputs': {'model': ['1', 0], 'shift': 1.0}}, '3': {'class_type': 'Hunyuan3Dv2ConditioningMultiView', 'inputs': {}}}
    for i, (k, p) in enumerate(zip(('front', 'back', 'left'), anh)):
        if p == '-': continue
        im = nen(p, kv.get('giu') == '1'); im.save(ra[:-4] + f'_{k}.png'); g[f'1{i}'] = {'class_type': 'LoadImage', 'inputs': {'image': comfy.upload(im)}}; g[f'2{i}'] = {'class_type': 'CLIPVisionEncode', 'inputs': {'clip_vision': ['1', 1], 'image': [f'1{i}', 0], 'crop': 'none'}}; g['3']['inputs'][k] = [f'2{i}', 0]
    g['4'] = {'class_type': 'EmptyLatentHunyuan3Dv2', 'inputs': {'resolution': 3072, 'batch_size': 1}}
    g['5'] = {'class_type': 'KSampler', 'inputs': {'model': ['2', 0], 'seed': int(kv.get('hat', 1)), 'steps': 30, 'cfg': 5.0, 'sampler_name': 'euler', 'scheduler': 'normal', 'positive': ['3', 0], 'negative': ['3', 1], 'latent_image': ['4', 0], 'denoise': 1.0}}
    g['6'] = {'class_type': 'VAEDecodeHunyuan3D', 'inputs': {'samples': ['5', 0], 'vae': ['1', 2], 'num_chunks': 20000, 'octree_resolution': int(kv.get('luoi', 384))}}
    g['7'] = {'class_type': 'VoxelToMesh', 'inputs': {'voxel': ['6', 0], 'algorithm': 'surface net', 'threshold': 0.6}}
    g['8'] = {'class_type': 'SaveGLB', 'inputs': {'mesh': ['7', 0], 'filename_prefix': 'mesh/thanhha'}}
    t = time.time(); r = comfy._post('/prompt', json.dumps({'prompt': g}).encode(), {'Content-Type': 'application/json'})
    while True:
        time.sleep(1); h = json.loads(urllib.request.urlopen(comfy.H + '/history/' + r['prompt_id']).read()).get(r['prompt_id'])
        if h and h['status'].get('status_str') == 'error': sys.exit(str(h['status']['messages'][-1])[:600])
        if h and h['status'].get('completed'): break
    o = next(iter(h['outputs']['8'].values()))[0]; shutil.copy(os.path.join(r'D:\AI\A\ComfyUI\output', o['subfolder'], o['filename']), ra); print('XONG', ra, os.path.getsize(ra) // 1024, 'KB', round(time.time() - t), 's')
