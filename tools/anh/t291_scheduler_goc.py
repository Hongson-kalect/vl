# Vẽ gốc ít bước: thử sampler/scheduler x số bước (prompt + seed t289); in lịch nhiễu thật.
import asyncio, json, sys, time, urllib.request
from PIL import Image
import comfy
from t284_zimage_tre_zreal import RA
from t289_tung_buoc import do_gio, g_goc
from t290_buoc_ve_goc import luoi, nhanh


def lich(sched, buoc, denoise=1.0):
    g = g_goc()
    g['sch'] = {'class_type': 'BasicScheduler', 'inputs': {'model': ['z10', 0], 'scheduler': sched, 'steps': buoc, 'denoise': denoise}}
    g = nhanh(g, 'sch')
    g['pv'] = {'class_type': 'PreviewAny', 'inputs': {'source': ['sch', 0]}}
    asyncio.run(do_gio(g))
    h = json.load(urllib.request.urlopen('http://127.0.0.1:8188/history?max_items=1'))
    return list(h.values())[0]['outputs']['pv']['text'][0].replace('tensor(', '').rstrip(')')


def goc(sampler, sched, buoc, seed=None):
    g = g_goc()
    g['z7']['inputs'].update(sampler_name=sampler, scheduler=sched, steps=buoc)
    if seed:
        g['z7']['inputs']['seed'] = seed
    g['z9']['inputs']['filename_prefix'] = 'thanhha/lich'
    t = time.time()
    im = comfy.run(nhanh(g, 'z9'), 'z9').convert('RGB')
    return im, round(time.time() - t, 1)


COT = (4, 5, 6, 8)
HANG = [('euler_ancestral', 'ddim_uniform'), ('euler_ancestral', 'simple'), ('euler_ancestral', 'beta'), ('res_multistep', 'simple'), ('euler', 'beta')]

if __name__ == '__main__':
    for s, n in (('ddim_uniform', 3), ('ddim_uniform', 4), ('ddim_uniform', 5), ('ddim_uniform', 8), ('simple', 5), ('beta', 5)):
        print('lich', s, n, lich(s, n), flush=True)
    print('lich ve lai simple 3 @0.3', lich('simple', 3, 0.3), flush=True)
    for i, (sm, sc) in enumerate(HANG):
        ds = []
        for n in COT:
            im, t = goc(sm, sc, n)
            im.save(f'{RA}/lich_{sm}_{sc}_{n}.png')
            ds.append((im, f'{sm}/{sc} {n}b {t}s'))
            print(sm, sc, n, t, flush=True)
        luoi(ds, f'b_lich{i}')
    b = Image.new('RGB', (1024, 455 * len(HANG)))
    for i in range(len(HANG)):
        b.paste(Image.open(f'{RA}/b_lich{i}.jpg'), (0, 455 * i))
    b.save(f'{RA}/b_lich.jpg', quality=90)
