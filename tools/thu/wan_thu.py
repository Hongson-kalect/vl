"""Thử Wan 2.2 5B (ComfyUI) tạo chuyển động từ một ảnh tĩnh (the_gioi/108).
   python tools/thu/wan_thu.py <ảnh> <thư mục ra> "<mô tả chuyển động>" [seed] [số khung]"""
import sys, os, io, json, time, urllib.request, urllib.parse
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'anh'))
import comfy
from PIL import Image

src, ra, mo = sys.argv[1], sys.argv[2], sys.argv[3]
seed = int(sys.argv[4]) if len(sys.argv) > 4 else 7
so = int(sys.argv[5]) if len(sys.argv) > 5 else 49
W, H = 480, 704
os.makedirs(ra, exist_ok=True)
im = Image.open(src).convert('RGB')
s = min(W / im.width, H / im.height); t = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
nen = Image.new('RGB', (W, H), t.getpixel((3, 3))); nen.paste(t, ((W - t.width) // 2, H - t.height))
ten = comfy.upload(nen)
am = 'camera movement, zoom, background change, scenery, blurry, extra limbs, deformed hands, two swords, text, watermark'
g = {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': 'wan2.2_ti2v_5B_fp16.safetensors', 'weight_dtype': 'default'}},
     '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'umt5_xxl_fp8_e4m3fn_scaled.safetensors', 'type': 'wan'}},
     '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'wan2.2_vae.safetensors'}},
     '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': mo, 'clip': ['2', 0]}},
     '5': {'class_type': 'CLIPTextEncode', 'inputs': {'text': am, 'clip': ['2', 0]}},
     '6': {'class_type': 'LoadImage', 'inputs': {'image': ten}},
     '7': {'class_type': 'Wan22ImageToVideoLatent', 'inputs': {'vae': ['3', 0], 'width': W, 'height': H, 'length': so, 'batch_size': 1, 'start_image': ['6', 0]}},
     '8': {'class_type': 'ModelSamplingSD3', 'inputs': {'model': ['1', 0], 'shift': 8.0}},
     '9': {'class_type': 'KSampler', 'inputs': {'model': ['8', 0], 'seed': seed, 'steps': 20, 'cfg': 5.0, 'sampler_name': 'uni_pc', 'scheduler': 'simple', 'positive': ['4', 0], 'negative': ['5', 0], 'latent_image': ['7', 0], 'denoise': 1.0}},
     '10': {'class_type': 'VAEDecodeTiled', 'inputs': {'samples': ['9', 0], 'vae': ['3', 0], 'tile_size': 256, 'overlap': 64, 'temporal_size': 64, 'temporal_overlap': 8}},
     '11': {'class_type': 'SaveImage', 'inputs': {'images': ['10', 0], 'filename_prefix': 'thu_wan'}}}
t0 = time.time()
comfy._post('/free', json.dumps({'unload_models': True, 'free_memory': True}).encode(), {'Content-Type': 'application/json'}) if False else None
urllib.request.urlopen(urllib.request.Request(comfy.H + '/free', data=json.dumps({'unload_models': True, 'free_memory': True}).encode(), headers={'Content-Type': 'application/json'})).read()
pid = comfy._post('/prompt', json.dumps({'prompt': g}).encode(), {'Content-Type': 'application/json'})['prompt_id']
while True:
    time.sleep(3)
    h = json.loads(urllib.request.urlopen(comfy.H + '/history/' + pid).read()).get(pid)
    if h and h['status'].get('completed'): break
    if h and h['status'].get('status_str') == 'error': raise SystemExit(str(h['status']['messages'][-1])[:800])
ks = []
for i, o in enumerate(h['outputs']['11']['images']):
    q = urllib.parse.urlencode({'filename': o['filename'], 'subfolder': o['subfolder'], 'type': o['type']})
    k = Image.open(io.BytesIO(urllib.request.urlopen(comfy.H + '/view?' + q).read())).convert('RGB'); k.save(f'{ra}/{i:03d}.png'); ks.append(k)
n = 12; chon = [ks[round(i * (len(ks) - 1) / (n - 1))] for i in range(n)]
sh = Image.new('RGB', (6 * 240, 2 * 352), 'white')
for i, k in enumerate(chon): sh.paste(k.resize((240, 352)), ((i % 6) * 240, (i // 6) * 352))
sh.save(f'{ra}/bang.png')
ks[0].resize((320, 469)).save(f'{ra}/dong.webp', save_all=True, append_images=[k.resize((320, 469)) for k in ks[1:]], duration=42, loop=0, quality=80)
print(f'{len(ks)} khung, {time.time() - t0:.0f} giây')
