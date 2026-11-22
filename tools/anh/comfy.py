"""Thư viện nhỏ gọi ComfyUI (FLUX.2 klein 4B): sinh ảnh và sửa ảnh."""
import json, time, urllib.request, urllib.parse, io, uuid
from PIL import Image
H = 'http://127.0.0.1:8188'

def _post(path, data, headers=None):
    req = urllib.request.Request(H + path, data=data, headers=headers or {})
    return json.loads(urllib.request.urlopen(req).read())

def upload(img, name=None):
    name = name or ('up_' + uuid.uuid4().hex[:8] + '.png')
    buf = io.BytesIO(); img.convert('RGB').save(buf, 'PNG')
    b = uuid.uuid4().hex
    body = (f'--{b}\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\nContent-Type: image/png\r\n\r\n').encode() + buf.getvalue() + (f'\r\n--{b}\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\ntrue\r\n--{b}--\r\n').encode()
    r = _post('/upload/image', body, {'Content-Type': 'multipart/form-data; boundary=' + b})
    return r['name']

def run(graph, out_node):
    r = _post('/prompt', json.dumps({'prompt': graph}).encode(), {'Content-Type': 'application/json'})
    pid = r['prompt_id']
    while True:
        time.sleep(1)
        h = json.loads(urllib.request.urlopen(H + '/history/' + pid).read()).get(pid)
        if h and h['status'].get('completed'): break
        if h and h['status'].get('status_str') == 'error': raise RuntimeError(str(h['status']['messages'][-1])[:500])
    im = h['outputs'][out_node]['images'][0]
    q = urllib.parse.urlencode({'filename': im['filename'], 'subfolder': im['subfolder'], 'type': im['type']})
    return Image.open(io.BytesIO(urllib.request.urlopen(H + '/view?' + q).read())).convert('RGB')

def _base(prompt_node_text, w, h, seed, lora=None, ref=None, steps=4):
    g = {'1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': 'flux-2-klein-4b-fp8.safetensors', 'weight_dtype': 'default'}},
         '2': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': 'qwen_3_4b.safetensors', 'type': 'flux2'}},
         '3': {'class_type': 'VAELoader', 'inputs': {'vae_name': 'flux2-vae.safetensors'}},
         '4': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt_node_text, 'clip': ['2', 0]}}}
    cond = ['4', 0]
    if ref:
        g['20'] = {'class_type': 'LoadImage', 'inputs': {'image': ref}}
        g['21'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['20', 0], 'vae': ['3', 0]}}
        g['22'] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': cond, 'latent': ['21', 0]}}
        cond = ['22', 0]
    g.update({'5': {'class_type': 'BasicGuider', 'inputs': {'model': ['1', 0], 'conditioning': cond}},
              '6': {'class_type': 'EmptyFlux2LatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
              '7': {'class_type': 'Flux2Scheduler', 'inputs': {'steps': steps, 'width': w, 'height': h}},
              '8': {'class_type': 'KSamplerSelect', 'inputs': {'sampler_name': 'euler'}},
              '9': {'class_type': 'RandomNoise', 'inputs': {'noise_seed': seed}},
              '11': {'class_type': 'SamplerCustomAdvanced', 'inputs': {'noise': ['9', 0], 'guider': ['5', 0], 'sampler': ['8', 0], 'sigmas': ['7', 0], 'latent_image': ['6', 0]}},
              '12': {'class_type': 'VAEDecode', 'inputs': {'samples': ['11', 0], 'vae': ['3', 0]}},
              '13': {'class_type': 'SaveImage', 'inputs': {'images': ['12', 0], 'filename_prefix': 'tach/tmp'}}})
    return g

def gen(prompt, w=768, h=1024, seed=1, steps=4):
    return run(_base(prompt, w, h, seed, steps=steps), '13')

def edit(img, prompt, seed=1, steps=4):
    """Sửa ảnh theo lời chỉ dẫn; kích thước ra bằng kích thước vào."""
    name = upload(img)
    return run(_base(prompt, img.width, img.height, seed, ref=name, steps=steps), '13')


def inpaint(img, mask, prompt, seed=1, refmode=True):
    """Inpaint: vẽ lại CHỈ vùng mask (ảnh L, trắng = vẽ lại). Latent gốc + SetLatentNoiseMask; ảnh gốc làm tham chiếu."""
    n1 = upload(img); n2 = upload(mask.convert('RGB'))
    w, h = img.size
    g = _base(prompt, w, h, seed, ref=n1 if refmode else None)
    g['30'] = {'class_type': 'LoadImageMask', 'inputs': {'image': n2, 'channel': 'red'}}
    g['31'] = {'class_type': 'LoadImage', 'inputs': {'image': n1}}
    g['32'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['31', 0], 'vae': ['3', 0]}}
    g['33'] = {'class_type': 'SetLatentNoiseMask', 'inputs': {'samples': ['32', 0], 'mask': ['30', 0]}}
    g['11']['inputs']['latent_image'] = ['33', 0]
    return run(g, '13')


def gen_sdxl(prompt, negative, w=1024, h=1024, seed=1, ckpt='illu-2D-hassakuXLIllustrious_v34.safetensors', steps=28, cfg=5.5, sampler='euler_ancestral', scheduler='normal'):
    """SDXL / Illustrious (Hassaku...): prompt kiểu tag danbooru + negative."""
    g = {'1': {'class_type': 'CheckpointLoaderSimple', 'inputs': {'ckpt_name': ckpt}},
         '2': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['1', 1]}},
         '3': {'class_type': 'CLIPTextEncode', 'inputs': {'text': negative, 'clip': ['1', 1]}},
         '4': {'class_type': 'EmptyLatentImage', 'inputs': {'width': w, 'height': h, 'batch_size': 1}},
         '5': {'class_type': 'KSampler', 'inputs': {'model': ['1', 0], 'seed': seed, 'steps': steps, 'cfg': cfg, 'sampler_name': sampler, 'scheduler': scheduler, 'positive': ['2', 0], 'negative': ['3', 0], 'latent_image': ['4', 0], 'denoise': 1.0}},
         '6': {'class_type': 'VAEDecode', 'inputs': {'samples': ['5', 0], 'vae': ['1', 2]}},
         '7': {'class_type': 'SaveImage', 'inputs': {'images': ['6', 0], 'filename_prefix': 'tach/sdxl'}}}
    return run(g, '7')


def inpaint_sdxl(img, mask, prompt, negative, seed=1, ckpt='illu-2D-hassakuXLIllustrious_v34.safetensors', steps=28, cfg=5.5, sampler='euler_ancestral', scheduler='normal', denoise=1.0):
    """SDXL inpaint: vẽ lại chỉ vùng mask (ảnh L, trắng = vẽ lại)."""
    n1 = upload(img); n2 = upload(mask.convert('RGB'))
    g = {'1': {'class_type': 'CheckpointLoaderSimple', 'inputs': {'ckpt_name': ckpt}},
         '2': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['1', 1]}},
         '3': {'class_type': 'CLIPTextEncode', 'inputs': {'text': negative, 'clip': ['1', 1]}},
         '4': {'class_type': 'LoadImage', 'inputs': {'image': n1}},
         '5': {'class_type': 'LoadImageMask', 'inputs': {'image': n2, 'channel': 'red'}},
         '6': {'class_type': 'VAEEncode', 'inputs': {'pixels': ['4', 0], 'vae': ['1', 2]}},
         '7': {'class_type': 'SetLatentNoiseMask', 'inputs': {'samples': ['6', 0], 'mask': ['5', 0]}},
         '8': {'class_type': 'KSampler', 'inputs': {'model': ['1', 0], 'seed': seed, 'steps': steps, 'cfg': cfg, 'sampler_name': sampler, 'scheduler': scheduler, 'positive': ['2', 0], 'negative': ['3', 0], 'latent_image': ['7', 0], 'denoise': denoise}},
         '9': {'class_type': 'VAEDecode', 'inputs': {'samples': ['8', 0], 'vae': ['1', 2]}},
         '10': {'class_type': 'SaveImage', 'inputs': {'images': ['9', 0], 'filename_prefix': 'tach/sdxl_inp'}}}
    return run(g, '10')
