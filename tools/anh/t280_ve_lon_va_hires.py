# Vẽ lớn ngay từ đầu so với hires: đo độ nét (phương sai Laplacian) và so cận cảnh cùng điểm ảnh.
import time
import numpy as np
from PIL import Image, ImageDraw
import comfy
from t266_zimage import zimage
from t276_mot_flow_nhieu_mau import mot_flow
from t279_hires_sau_ghep import hires
from t274_ghep_nhan_vat import RA

P = ('candid photograph of a young Korean woman with straight black hair and see-through bangs sitting at a cafe window table holding a paper cup, '
     'cream knit sweater, soft daylight, realistic, sharp focus')
W, H, SEED = 944, 1632, 91
LW, LH = 1408, 2448


def net(im):
    a = np.asarray(im.convert('L'), dtype=float)
    l = -4 * a[1:-1, 1:-1] + a[:-2, 1:-1] + a[2:, 1:-1] + a[1:-1, :-2] + a[1:-1, 2:]
    return round(float(l.var()), 1)


def ve(g, node, ten):
    t = time.time()
    im = comfy.run(g, node)
    im.save(f'{RA}/n_{ten}.png')
    print(ten, im.size, 'net', net(im), round(time.time() - t, 1), 's', flush=True)
    return im


if __name__ == '__main__':
    nho = ve(zimage(P, W, H, SEED), '9', 'nho')
    phong = nho.resize((int(W * 1.5), int(H * 1.5)), Image.LANCZOS)
    print('phong net', net(phong))
    lon = ve(zimage(P, LW, LH, SEED), '9', 'lon')
    ten = comfy.upload(nho, 'thanhha_hires_vao.png')
    kieu = [('h_euler_a_25', 'euler_ancestral', 'simple', 0.25), ('h_res_40', 'res_multistep', 'simple', 0.40),
            ('h_sde_35', 'dpmpp_sde', 'beta', 0.35)]
    ra = {}
    for ma, s, sch, d in kieu:
        g = hires(ten, P, d)
        g['7']['inputs'].update(sampler_name=s, scheduler=sch)
        ra[ma] = ve(g, '9', ma)
    mat = comfy.upload(Image.open(f'{RA}/mat_cat_dau.png').convert('RGB'), 'thanhha_mat_cat_dau.png')
    ghep_lon = ve(mot_flow(P, [mat], SEED, LW, LH), '13', 'ghep_lon')
