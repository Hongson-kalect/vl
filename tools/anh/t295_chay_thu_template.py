# Chạy thử cả 6 template của t294 bằng API (ảnh thử là ảnh của dự án).
import json, time, urllib.request
from PIL import Image, ImageDraw
import comfy
from t284_zimage_tre_zreal import RA
from t288_workflow_20 import MAT
from t294_template import tat_ca
from t290_buoc_ve_goc import nhanh

BO = tat_ca()
dich = comfy.upload(Image.open(f'{RA}/k_phong_8_3.png').convert('RGB'), 'thanhha_thu_dich.png')
lo = Image.open(f'{RA}/k_mai_8_3.png').convert('RGBA').resize((864, 1536))
a = Image.new('L', lo.size, 255)
ImageDraw.Draw(a).ellipse((560, 330, 760, 560), fill=0)  # vùng vẽ lại = vùng trong suốt
lo.putalpha(a)
lo_ten = comfy.upload(lo, 'thanhha_thu_lo.png')


def chay(ten, g, ra, nhan):
    t = time.time()
    im = comfy.run(nhanh(g, ra), ra).convert('RGB')
    print(ten, nhan, im.size, round(time.time() - t, 1), 's', flush=True)
    im.save(f'{RA}/tpl_{ten}{nhan}.png')
    return im


kq = []
for bat in (False, True):
    g = BO['1_ve_zimage'][0]
    g['18']['inputs']['value'] = bat
    g['w']['inputs']['seed'] = 11 + bat
    kq.append(chay('1', g, 'h9', '_mat' if bat else ''))
    h = json.load(urllib.request.urlopen('http://127.0.0.1:8188/history?max_items=1'))
    p = list(h.values())[0]['prompt'][2]['w']['inputs']['populated_text']
    print('  wildcard ->', p[:90], '| con __:', '__' in p)
for bat in (False, True):
    g = BO['2_doi_mat_flux'][0]
    g['20']['inputs']['image'] = dich
    g['k']['inputs']['value'] = bat
    kq.append(chay('2', g, 'ra', '_f3' if bat else '_f2'))
g = BO['3_sua_anh_klein'][0]
g['20']['inputs']['image'] = dich
kq.append(chay('3', g, '13', ''))
g = BO['4_ve_lai_vung_klein'][0]
g['20']['inputs']['image'] = lo_ten
g['4']['inputs']['text'] = 'a small white songbird perched on a plum branch'
kq.append(chay('4', g, '13', ''))
kq.append(chay('5', BO['5_ve_krea2'][0], '9', ''))
kq.append(chay('6', BO['6_zimage_go_tieng_viet'][0], '9', ''))
b = Image.new('RGB', (1600, 800), (20, 20, 20))
for i, im in enumerate(kq):
    c = im.copy()
    c.thumbnail((400, 400))
    b.paste(c, ((i % 4) * 400, (i // 4) * 400))
b.save(f'{RA}/b_tpl.jpg', quality=90)
