# Đo thời gian từng node/từng bước của workflow 20 (tắt đổi mặt) và lưu ảnh sau mỗi bước vẽ lại (tách sigma, cho ra đúng ảnh như KSampler).
import asyncio, json, time, uuid
import aiohttp
from PIL import Image, ImageChops
import comfy
from t284_zimage_tre_zreal import RA
from t287_nam_dang import NV, DUOI
from t288_workflow_20 import graph

CANH = '细雨中的江南石拱桥，青石板路，河面涟漪，远处白墙黛瓦，她撑着一把油纸伞站在桥上，微微侧头看向镜头，半身到全身像，柔和阴天光线'
SEED = 631
URL = 'http://127.0.0.1:8188'


async def do_gio(g):
    cid = uuid.uuid4().hex
    ds = []
    async with aiohttp.ClientSession() as s:
        async with s.ws_connect(f'{URL}/ws?clientId={cid}', max_msg_size=0) as ws:
            pid = (await (await s.post(f'{URL}/prompt', json={'prompt': g, 'client_id': cid})).json())['prompt_id']
            async for m in ws:
                if m.type != aiohttp.WSMsgType.TEXT:
                    continue
                d = json.loads(m.data)
                x = d.get('data', {})
                if x.get('prompt_id') != pid:
                    continue
                t = time.perf_counter()
                if d['type'] == 'executing':
                    ds.append((t, x['node'], None))
                    if x['node'] is None:
                        break
                elif d['type'] == 'progress':
                    ds.append((t, x.get('node'), x['value']))
    return ds


def g_goc():
    return graph(False, SEED, CANH + '，' + NV + DUOI)


def g_tach():
    g = g_goc()
    del g['h9']
    g['sch'] = {'class_type': 'BasicScheduler', 'inputs': {'model': ['z10', 0], 'scheduler': 'simple', 'steps': 3, 'denoise': 0.3}}
    g['c1'] = {'class_type': 'SplitSigmas', 'inputs': {'sigmas': ['sch', 0], 'step': 1}}
    g['c2'] = {'class_type': 'SplitSigmas', 'inputs': {'sigmas': ['c1', 1], 'step': 1}}
    g['gd'] = {'class_type': 'BasicGuider', 'inputs': {'model': ['z10', 0], 'conditioning': ['z4', 0]}}
    g['ks'] = {'class_type': 'KSamplerSelect', 'inputs': {'sampler_name': 'euler'}}
    g['n1'] = {'class_type': 'RandomNoise', 'inputs': {'noise_seed': SEED}}
    g['n0'] = {'class_type': 'DisableNoise', 'inputs': {}}
    truoc, doan = ['h6', 0], (['c1', 0], ['c2', 0], ['c2', 1])
    for i, sig in enumerate(doan, 1):
        g[f'p{i}'] = {'class_type': 'SamplerCustomAdvanced', 'inputs': {'noise': ['n1' if i == 1 else 'n0', 0], 'guider': ['gd', 0],
                                                                        'sampler': ['ks', 0], 'sigmas': sig, 'latent_image': truoc}}
        truoc = [f'p{i}', 0]
        for loai, ra in (('that', 0), ('doan', 1)):
            g[f'd{loai}{i}'] = {'class_type': 'VAEDecode', 'inputs': {'samples': [f'p{i}', ra], 'vae': ['z3', 0]}}
            g[f's{loai}{i}'] = {'class_type': 'SaveImage', 'inputs': {'images': [f'd{loai}{i}', 0], 'filename_prefix': f'thanhha/buoc_{loai}{i}'}}
    g['sphong'] = {'class_type': 'SaveImage', 'inputs': {'images': ['u3', 0], 'filename_prefix': 'thanhha/buoc_phong'}}
    return g


if __name__ == '__main__':
    comfy.run(graph(False, 7, 'a green apple on a table'), 'h9')  # nạp sẵn model, đồng thời xoá cache cũ
    g = g_goc()
    ds = asyncio.run(do_gio(g))
    TEN = {'z7': 've goc', 'z8': 'giai ma', 'u2': 'phong 4x', 'u3': 'thu 1.5x', 'h6': 'ma hoa', 'h7': 've lai', 'h8': 'giai ma cuoi', 'h9': 'luu'}
    dau, truoc, nut = ds[0][0], ds[0][0], ds[0][1]
    moc = truoc
    for t, n, v in ds[1:]:
        if v is not None:
            if n in ('z7', 'h7'):
                print(f'  {TEN[n]} buoc {v}: {t - moc:.1f}s', flush=True)
                moc = t
        else:
            print(f'{TEN.get(nut, nut)}: {t - truoc:.1f}s', flush=True)
            truoc, nut, moc = t, n, t
    print(f'tong {ds[-1][0] - dau:.1f}s')
    cuoi = comfy.run(g, 'h9').convert('RGB')
    cuoi.save(f'{RA}/buoc_cuoi.png')
    t = g_tach()
    for k in ['sphong'] + [f's{l}{i}' for i in (1, 2, 3) for l in ('that', 'doan')]:
        comfy.run(t, k).save(f'{RA}/buoc_{k[1:]}.png')
    comfy.run(g_goc(), 'z9').save(f'{RA}/buoc_goc.png')
    lech = ImageChops.difference(cuoi, Image.open(f'{RA}/buoc_that3.png').convert('RGB')).getextrema()
    print('lech tach vs KSampler (max moi kenh):', [x[1] for x in lech])
