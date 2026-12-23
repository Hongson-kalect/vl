# Chỉ công đoạn vẽ gốc (prompt + seed của t289): ảnh sau từng bước trong 8 bước, và so khi đặt tổng 4/5/8 bước.
import time
from PIL import Image, ImageChops, ImageDraw, ImageStat
import comfy
from t284_zimage_tre_zreal import RA
from t289_tung_buoc import SEED, g_goc


def nhanh(g, ra):
    can, cho = set(), [ra]
    while cho:
        k = cho.pop()
        if k not in can:
            can.add(k)
            cho += [v[0] for v in g[k]['inputs'].values() if isinstance(v, list)]
    return {k: g[k] for k in can}


def tach(k, ra):
    """Chạy đúng k bước đầu của lịch 8 bước (cùng nhiễu) -> ra=0: trạng thái, ra=1: ảnh model đoán."""
    g = g_goc()
    g['sch'] = {'class_type': 'BasicScheduler', 'inputs': {'model': ['z10', 0], 'scheduler': 'ddim_uniform', 'steps': 8, 'denoise': 1.0}}
    g['cat'] = {'class_type': 'SplitSigmas', 'inputs': {'sigmas': ['sch', 0], 'step': k}}
    g['gd'] = {'class_type': 'BasicGuider', 'inputs': {'model': ['z10', 0], 'conditioning': ['z4', 0]}}
    g['ks'] = {'class_type': 'KSamplerSelect', 'inputs': {'sampler_name': 'euler_ancestral'}}
    g['n1'] = {'class_type': 'RandomNoise', 'inputs': {'noise_seed': SEED}}
    g['p'] = {'class_type': 'SamplerCustomAdvanced', 'inputs': {'noise': ['n1', 0], 'guider': ['gd', 0], 'sampler': ['ks', 0],
                                                              'sigmas': ['cat', 0], 'latent_image': ['z6', 0]}}
    g['d'] = {'class_type': 'VAEDecode', 'inputs': {'samples': ['p', ra], 'vae': ['z3', 0]}}
    g['s'] = {'class_type': 'SaveImage', 'inputs': {'images': ['d', 0], 'filename_prefix': f'thanhha/goc_buoc{k}'}}
    return nhanh(g, 's')


def luoi(ds, ten, cot=4, o=(256, 455)):
    b = Image.new('RGB', (cot * o[0], o[1] * ((len(ds) + cot - 1) // cot)), (20, 20, 20))
    for i, (im, nhan) in enumerate(ds):
        c = im.resize(o, Image.LANCZOS)
        d = ImageDraw.Draw(c)
        d.rectangle((0, 0, o[0], 15), fill=(0, 0, 0))
        d.text((4, 2), nhan, fill=(255, 255, 0))
        b.paste(c, ((i % cot) * o[0], (i // cot) * o[1]))
    b.save(f'{RA}/{ten}.jpg', quality=92)


if __name__ == '__main__':
    doan, that = [], []
    for k in range(1, 9):
        for ra, ds, loai in ((1, doan, 'doan'), (0, that, 'that')):
            im = comfy.run(tach(k, ra), 's').convert('RGB')
            im.save(f'{RA}/goc_{loai}{k}.png')
            ds.append((im, f'buoc {k} - {"model doan" if ra else "trang thai that"}'))
        print('buoc', k, flush=True)
    luoi(doan, 'b_goc_doan')
    luoi(that, 'b_goc_that')
    chuan = comfy.run(nhanh(g_goc(), 'z9'), 'z9').convert('RGB')
    lech = lambda a, b: round(sum(ImageStat.Stat(ImageChops.difference(a, b)).mean) / 3, 2)
    print('lech tach vs KSampler 8 buoc:', lech(chuan, doan[-1][0]))
    print('lech so voi anh cuoi, tung buoc doan:', [lech(chuan, d[0]) for d in doan])
    ds = []
    for n in (3, 4, 5, 8):
        g = g_goc()
        g['z7']['inputs']['steps'] = n
        g['z9']['inputs']['filename_prefix'] = f'thanhha/goc_tong{n}'
        t = time.time()
        im = comfy.run(nhanh(g, 'z9'), 'z9').convert('RGB')
        t = round(time.time() - t, 1)
        im.save(f'{RA}/goc_tong{n}.png')
        ds.append((im, f'tong {n} buoc  {t}s'))
        print('tong', n, t, 's', flush=True)
    luoi(ds, 'b_goc_tong')
