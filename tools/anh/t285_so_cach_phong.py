# So các cách phóng trên cùng một ảnh gốc (t284, seed 101): chỉ model 4x / chỉ 1.5x + vẽ lại 0.3 / 4x thu về 1.5x không vẽ lại / đủ cả.
import os, time
from PIL import Image, ImageDraw
import comfy
from t280_ve_lon_va_hires import net
from t284_zimage_tre_zreal import flow, RA

SEED, CO = 101, (1296, 2304)


def chay(giu, ra):
    g = flow(SEED)
    g.update(giu)
    can, cho = set(), [ra]
    while cho:
        k = cho.pop()
        if k not in can:
            can.add(k)
            cho += [v[0] for v in g[k]['inputs'].values() if isinstance(v, list)]
    t = time.time()
    im = comfy.run({k: g[k] for k in can}, ra).convert('RGB')
    return im, round(time.time() - t, 1)


def luu(anh):
    return {'class_type': 'SaveImage', 'inputs': {'images': anh, 'filename_prefix': 'thanhha/so_phong'}}


f = flow(SEED)
lanczos = {'u3': {'class_type': 'ImageScaleBy', 'inputs': {'image': f['z9']['inputs']['images'], 'upscale_method': 'lanczos', 'scale_by': 1.5}}}
ds = [('goc', 'goc', {}, 'z9'),
      ('chi_4x', '4x', {'s': luu(['u2', 0])}, 's'),
      ('ve_lai', '1.5x + ve lai 0.3', lanczos, 'h9'),
      ('thu_15', '4x thu ve 1.5x', {'s': luu(['u3', 0])}, 's'),
      ('du', '4x thu 1.5x + ve lai', {}, 'h9')]
mat = []
for ten, nhan, giu, ra in ds:
    im, giay = chay(giu, ra)
    p = f'{RA}/so_{ten}.png'
    im.save(p)
    cung = im.resize(CO, Image.LANCZOS)
    print(ten, im.size, giay, 's', 'net', round(float(net(cung))), os.path.getsize(p) // 1024, 'KB', flush=True)
    w, h = im.size
    o = im.crop((int(w * .35), int(h * .22), int(w * .63), int(h * .37))).resize((340, 324), Image.LANCZOS)
    ImageDraw.Draw(o).text((6, 6), nhan, fill=(255, 255, 0))
    mat.append(o)
b = Image.new('RGB', (1020, 648))
for i, o in enumerate(mat):
    b.paste(o, ((i % 3) * 340, (i // 3) * 324))
b.save(f'{RA}/b_so_mat.png')
