# Thử sampler/scheduler/số bước ở bước vẽ lại (đủ 3 bước), ảnh gốc 720x1280 -> 1080x1920. Ảnh gốc giữ nguyên seed 101 và thiết lập vẽ của t284.
import os, sys, time
from PIL import Image, ImageDraw
import comfy
from t280_ve_lon_va_hires import net
from t284_zimage_tre_zreal import flow, RA

SEED, W, H = 101, 720, 1280


def ve(sampler, sched, buoc=8, ten=None, w=W, h=H, ra='h9'):
    g = flow(SEED, w=w, h=h)
    g['h7']['inputs'].update(sampler_name=sampler, scheduler=sched, steps=buoc)
    if ra == 'z9':
        for k in ('u1', 'u2', 'u3', 'h6', 'h7', 'h8', 'h9'):
            del g[k]
    t = time.time()
    im = comfy.run(g, ra).convert('RGB')
    giay = round(time.time() - t, 1)
    im.save(f'{RA}/s_{ten}.png')
    return im, giay


def mat(im, nhan, o=(.35, .22, .63, .37)):
    w, h = im.size
    c = im.crop((int(w * o[0]), int(h * o[1]), int(w * o[2]), int(h * o[3]))).resize((340, 324), Image.LANCZOS)
    d = ImageDraw.Draw(c)
    d.rectangle((0, 0, 340, 16), fill=(0, 0, 0))
    d.text((5, 3), nhan, fill=(255, 255, 0))
    return c


def bang(os_, ten):
    b = Image.new('RGB', (1020, 324 * ((len(os_) + 2) // 3)))
    for i, c in enumerate(os_):
        b.paste(c, ((i % 3) * 340, (i // 3) * 324))
    b.save(f'{RA}/{ten}.png')


CAP = [('euler_ancestral', 'ddim_uniform'), ('euler_ancestral', 'beta'), ('euler', 'simple'), ('euler', 'beta'),
       ('res_multistep', 'simple'), ('res_multistep', 'beta'), ('dpmpp_2m', 'beta'), ('dpmpp_2m', 'karras'),
       ('dpmpp_2m_sde', 'beta'), ('dpmpp_sde', 'beta'), ('uni_pc', 'normal'), ('deis', 'beta')]

if __name__ == '__main__':
    goc, t = ve('euler', 'simple', ten='goc', ra='z9')
    print('goc', goc.size, t, 's', flush=True)
    o = []
    ve('euler', 'simple', 2, 'nong')  # để sẵn ảnh gốc + ảnh phóng trong cache, thời gian sau chỉ còn bước vẽ lại
    for i, (s, c) in enumerate(CAP):
        im, t = ve(s, c, ten=f'{i:02d}_{s}_{c}')
        print(f'{i:02d}', s, c, t, 's net', round(float(net(im))), flush=True)
        o.append(mat(im, f'{i:02d} {s} / {c}  {t}s'))
    bang(o[:6], 'b_s1')
    bang(o[6:], 'b_s2')
