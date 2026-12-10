"""Tạo hình khối 3D từ ảnh mặt trước / sau (dáng chữ T) bằng Hunyuan3D 2 multi-view turbo trong ComfyUI (cổng 8188).
Chạy: python tools/thu/hy3d/tao_hinh.py <tên_ra> [seed]  → ComfyUI/output/hy3d/<tên_ra>_*.glb
Cần: models/checkpoints/hunyuan3d-dit-v2-mv-turbo_fp16.safetensors (Comfy-Org/Hunyuan-3D-2.0). ~6-8 GB VRAM."""
import sys, os, json, time, urllib.request
from PIL import Image
sys.path.insert(0, 'tools/anh'); import comfy

def vuong(path, ra, cao=.9, S=1024):
    im = Image.open(path).convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im)
    bb = im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox(); c = bg.crop(bb).convert('RGB')
    k = min(S * cao / c.height, S * .98 / c.width); c = c.resize((int(c.width * k), int(c.height * k)), Image.LANCZOS)
    o = Image.new('RGB', (S, S), 'white'); o.paste(c, ((S - c.width) // 2, (S - c.height) // 2)); o.save(ra); return o

ten = sys.argv[1]; seed = int(sys.argv[2]) if len(sys.argv) > 2 else 1
X = 'thu_tran_3d/xuong2n/'
vs = {'front': vuong(X + 'mat_truoc.png', 'tools/thu/hy3d/front.png')}
if not os.environ.get('CHI_TRUOC'): vs['back'] = vuong(X + 'mat_sau.png', 'tools/thu/hy3d/back.png')
tai = {k: comfy.upload(v, f'hy3d_{k}.png') for k, v in vs.items()}
G = {'1': {'class_type': 'ImageOnlyCheckpointLoader', 'inputs': {'ckpt_name': os.environ.get('CKPT','hunyuan3d-dit-v2-mv-turbo_fp16.safetensors')}}}
n = 2; cv = {}
for k, f in tai.items():
    G[str(n)] = {'class_type': 'LoadImage', 'inputs': {'image': f}}
    G[str(n + 1)] = {'class_type': 'CLIPVisionEncode', 'inputs': {'clip_vision': ['1', 1], 'image': [str(n), 0], 'crop': 'center'}}
    cv[k] = [str(n + 1), 0]; n += 2
G['20'] = {'class_type': 'Hunyuan3Dv2ConditioningMultiView', 'inputs': {k: v for k, v in cv.items()}} if len(cv)>1 else {'class_type': 'Hunyuan3Dv2Conditioning', 'inputs': {'clip_vision_output': cv['front']}}
G['21'] = {'class_type': 'ModelSamplingAuraFlow', 'inputs': {'model': ['1', 0], 'shift': 1.0}}
G['22'] = {'class_type': 'EmptyLatentHunyuan3Dv2', 'inputs': {'resolution': int(os.environ.get('RES','4096')), 'batch_size': 1}}
G['23'] = {'class_type': 'KSampler', 'inputs': {'model': ['21', 0], 'positive': ['20', 0], 'negative': ['20', 1], 'latent_image': ['22', 0], 'seed': seed, 'steps': int(os.environ.get('STEPS','5')), 'cfg': float(os.environ.get('CFG','1')), 'sampler_name': 'euler', 'scheduler': 'normal', 'denoise': 1.0}}
G['24'] = {'class_type': 'VAEDecodeHunyuan3D', 'inputs': {'samples': ['23', 0], 'vae': ['1', 2], 'num_chunks': 8000, 'octree_resolution': int(os.environ.get('OCT','256'))}}
G['25'] = {'class_type': 'VoxelToMesh', 'inputs': {'voxel': ['24', 0], 'algorithm': os.environ.get('ALGO','surface net'), 'threshold': float(os.environ.get('THR','0.5'))}}
G['26'] = {'class_type': 'SaveGLB', 'inputs': {'mesh': ['25', 0], 'filename_prefix': f'hy3d/{ten}'}}
d = json.dumps({'prompt': G}).encode()
r = json.loads(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8188/prompt', d, {'Content-Type': 'application/json'})).read())
pid = r['prompt_id']; print('prompt', pid, flush=True)
for _ in range(600):
    h = json.loads(urllib.request.urlopen(f'http://127.0.0.1:8188/history/{pid}').read())
    if pid in h:
        print(json.dumps(h[pid]['status'], ensure_ascii=False)[:400]); print(json.dumps(h[pid].get('outputs'), ensure_ascii=False)[:400]); break
    time.sleep(3)
