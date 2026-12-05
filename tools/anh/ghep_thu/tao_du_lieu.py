# Sinh dữ liệu cho trang ghép thử (index.html): du_lieu.js, ảnh nhỏ nho/, áo đổi màu mau/. Chạy lại sau mỗi lần thêm / sửa lớp.
#   D:\AI\thu-see-through\venv\Scripts\python tools/anh/ghep_thu/tao_du_lieu.py
import os, sys, json, time
from PIL import Image
G = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/'); ANH = os.path.dirname(G)
ST = 'D:/AI/thu-see-through'; sys.path.insert(0, ST)
import doi_mau                                                    # đổi màu áo (chỉ bộ nữ)

THU = ['toc_sau', 'trang_phuc', 'toc_ben', 'khuon_mat', 'mui', 'mieng', 'mat', 'may', 'toc_truoc']
NHOM = {'ao': ['trang_phuc'], 'toc': ['toc_sau', 'toc_ben', 'toc_truoc'], 'khuon_mat': ['khuon_mat'],
        'mat': ['mat'], 'may': ['may'], 'mui': ['mui'], 'mieng': ['mieng']}
NEN = {'nu': 'tn02', 'nam': 'nm05'}                               # người dùng làm nền cho ảnh nhỏ
CT = {'rau_quai': ('rau', 'Râu quai nón'), 'rau_ba_chom': ('rau', 'Râu ba chòm'), 'rau_ria': ('rau', 'Ria mép'), 'rau_lom_chom': ('rau', 'Râu lởm chởm'),
      'rau_bac': ('rau', 'Râu bạc'), 'rau_hoa_ram': ('rau', 'Râu hoa râm'), 'seo_ma': ('seo', 'Sẹo má'), 'seo_may': ('seo', 'Sẹo mày'), 'seo_mui': ('seo', 'Sẹo mũi'),
      'tai_vong_nam': ('tai', 'Khuyên bạc'), 'tai_ngoc': ('tai', 'Khuyên ngọc'), 'tai_vang': ('tai', 'Vòng vàng'), 'tai_trai': ('tai', 'Ngọc trai'), 'tai_tua': ('tai', 'Tua đỏ')}
doc = lambda f: json.load(open(f, encoding='utf-8'))
TAG = doc(ANH + '/thieu_nu/tags.json')
PHU = doc(ANH + '/../../the_gioi/du_lieu/chan_dung_phu.json')['anh']
TEN_TP = {}
for dong in open(ANH + '/../../demo/he/than_phan.js', encoding='utf-8').read().split('ten: {', 1)[1].split('}', 1)[0].split(','):
    if ':' in dong:
        k, v = dong.split(':', 1); TEN_TP[k.strip()] = v.strip().strip("'")

def mo(k, p, t):
    return Image.open(f'{ANH}/thieu_{k}/v11/{p}/{t}.png').convert('RGBA')

ra = {'v': int(time.time()), 'thu': THU, 'nhom': NHOM, 'ten_tp': TEN_TP, 'bo': {}}
for g in ('nu', 'nam'):
    R = f'{ANH}/thieu_{g}/v11'
    neo = doc(R + '/neo.json')['nhan_vat']
    co = {p: {f[:-4] for f in os.listdir(f'{R}/{p}') if f.endswith('.png')} for p in THU}
    kho = {n: sorted(set.intersection(*[co[p] for p in ds])) for n, ds in NHOM.items()}
    tp = {'ao': {}, 'toc': {}}; kieu = {'ao': {}, 'toc': {}}; mau = {}
    if g == 'nu':
        for n, muc in (('ao', 'trang_phuc'), ('toc', 'toc')):
            kho[n] = [t for t in kho[n] if not TAG[muc].get(t, {}).get('bo')]
            for t in kho[n]:
                tp[n][t] = TAG[muc].get(t, {}).get('than_phan', []); kieu[n][t] = TAG[muc].get(t, {}).get('kieu', '')
    else:                                                         # bộ nam chưa có tags.json: dùng bảng gắn nháp theo ảnh
        for n in tp:
            for t in kho[n]:
                tp[n][t] = PHU.get(t, {}).get('than_phan', [])
    for t in kho['ao']:
        ds = [m for m in (TAG['trang_phuc'].get(t, {}).get('mau_doi', []) if g == 'nu' else []) if m != 'gốc']
        if ds:
            a, L, w, d, _ = doi_mau.vai(t)
            mau[t] = {}
            for m in ds:
                f = f'mau/{t}_{list(doi_mau.MAU).index(m)}.webp'; os.makedirs(G + '/mau', exist_ok=True)
                Image.fromarray(doi_mau.doi(a, L, w, doi_mau.MAU[m])).save(f'{G}/{f}', quality=92, method=4)
                mau[t][m] = f
    # ảnh nhỏ cho bảng chọn: từng món đặt trên mặt nền
    os.makedirs(f'{G}/nho/{g}', exist_ok=True)
    for n, ds in NHOM.items():
        for t in kho[n]:
            ma = {p: NEN[g] for p in THU}
            for p in ds:
                ma[p] = t
            b = Image.new('RGBA', (1280, 1280), (127, 174, 140, 255))
            for p in THU:
                if n == 'ao' and p.startswith('toc'):
                    continue
                if os.path.exists(f'{R}/{p}/{ma[p]}.png'):
                    b.alpha_composite(mo(g, p, ma[p]))
            hop = (300, 330, 984, 1100) if n == 'ao' else (440, 70, 840, 520) if n == 'toc' else (500, 190, 784, 510)
            c = b.convert('RGB').crop(hop); c.thumbnail((130, 160)); c.save(f'{G}/nho/{g}/{n}_{t}.webp', quality=85)
    for t in kho['toc']:                                           # ảnh nhỏ riêng cho tóc sau (khi chọn tách)
        b = Image.new('RGBA', (1280, 1280), (127, 174, 140, 255)); b.alpha_composite(mo(g, 'toc_sau', t))
        c = b.convert('RGB').crop((380, 60, 904, 800)); c.thumbnail((130, 160)); c.save(f'{G}/nho/{g}/toc_sau_{t}.webp', quality=85)
    ct = {}
    d = f'{ANH}/thieu_{g}/chi_tiet'
    for f in sorted(os.listdir(d)):
        t = f[:-4]
        if t in CT:
            ct.setdefault(CT[t][0], []).append([t, CT[t][1]])
    ra['bo'][g] = dict(kho=kho, tp=tp, kieu=kieu, mau=mau, chi_tiet=ct, co={t: neo[t]['co_dau'] for t in neo if 'co_dau' in neo[t]})
    print(g, {n: len(v) for n, v in kho.items()}, 'áo đổi màu', sum(map(len, mau.values())))
open(G + '/du_lieu.js', 'w', encoding='utf-8').write('window.DL = ' + json.dumps(ra, ensure_ascii=False) + ';\n')
