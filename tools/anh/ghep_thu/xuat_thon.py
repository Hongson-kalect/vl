# Ghép chân dung cho nhân vật thôn Thanh Hà (lớp See-through + ảnh dùng nguyên) -> demo/thon/cd/<mã>.webp nền trong.
#   D:\AI\thu-see-through\venv\Scripts\python tools/anh/ghep_thu/xuat_thon.py
# Gán người bằng tay (tạm): NG = ghép lớp, ma theo thứ tự (áo, tóc, mặt, mắt, mày, mũi, miệng); NGUYEN = ảnh nguyên.
import os, sys, json, cv2, numpy as np
from PIL import Image
G = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/'); ANH = os.path.dirname(G); ST = 'D:/AI/thu-see-through'
sys.path.insert(0, ST); import chung, doi_mau
RA = ANH + '/../../demo/thon/cd/'; os.makedirs(RA, exist_ok=True)
THU = ['toc_sau', 'trang_phuc', 'toc_ben', 'khuon_mat', 'mui', 'mieng', 'mat', 'may', 'toc_truoc']
# mã: (giới, áo, tóc, mặt, mắt, mày, mũi, miệng, [chi tiết], màu áo)
NG = {
    'de_tu':       ('nam', 'nm05', 'nm05', 'nm05', 'nm05', 'nm05', 'nm05', 'nm05', [], None),
    'y_nu':        ('nu', 'tn04', 'tn03', 'tn17', 'tn17', 'tn17', 'tn17', 'tn17', [], None),
    'co_lan':      ('nu', 'tn12', 'tn17', 'tn36', 'tn36', 'tn36', 'tn36', 'tn36', ['tai_ngoc'], None),
    'tuu_lau':     ('nu', 'tn36', 'tn10', 'tn08', 'tn08', 'tn08', 'tn08', 'tn08', ['tai_tua'], 'đỏ gỉ'),
    'lao_ban_gao': ('nam', 'nm09', 'nm09', 'nm09', 'nm09', 'nm09', 'nm09', 'nm09', ['rau_ria'], None),
    'hang_thit':   ('nam', 'nm20', 'nm20', 'nm20', 'nm20', 'nm06', 'nm11', 'nm20', ['rau_quai'], None),
    'ta_tap_hoa':  ('nam', 'nm17', 'nm17', 'nm17', 'nm17', 'nm17', 'nm17', 'nm17', ['rau_hoa_ram'], None),
    'chu_com':     ('nam', 'nm27', 'nm11', 'nm09', 'nm11', 'nm11', 'nm09', 'nm11', ['rau_lom_chom'], None),
    'chuot':       ('nam', 'nm08', 'nm08', 'nm17', 'nm08', 'nm17', 'nm17', 'nm08', [], None),
    'su_gia':      ('nam', 'nm02', 'nm10', 'nm13', 'nm13', 'nm13', 'nm13', 'nm13', ['rau_ria'], None),
    'bo_dau':      ('nam', 'nm10', 'nm10', 'nm10', 'nm10', 'nm10', 'nm10', 'nm10', ['seo_ma'], None),
    'do_dau':      ('nam', 'nm14', 'nm14', 'nm14', 'nm14', 'nm14', 'nm14', 'nm14', [], None),
    'tuan_dinh':   ('nam', 'nm14', 'nm11', 'nm19', 'nm19', 'nm19', 'nm19', 'nm19', ['rau_lom_chom'], None),
    'trieu_van_kim': ('nam', 'nm15', 'nm15', 'nm09', 'nm09', 'nm15', 'nm09', 'nm09', ['rau_hoa_ram'], None),
    'ho_tam':      ('nam', 'nm01', 'nm01', 'nm01', 'nm01', 'nm01', 'nm01', 'nm01', ['seo_may'], None),
    'tieu_dau':    ('nam', 'nm11', 'nm06', 'nm05', 'nm06', 'nm05', 'nm06', 'nm05', ['rau_quai'], None),
    'tlh_bang':    ('nam', 'nm13', 'nm07', 'nm07', 'nm07', 'nm07', 'nm07', 'nm07', ['rau_ria'], None),
    'tlh_dau':     ('nam', 'nm21', 'nm21', 'nm20', 'nm21', 'nm21', 'nm20', 'nm21', ['seo_may'], None),
    'boss':        ('nam', 'nm22', 'nm08', 'nm20', 'nm07', 'nm20', 'nm11', 'nm20', ['rau_quai', 'seo_ma'], None),
    'nhi_dau':     ('nam', 'nm06', 'nm06', 'nm06', 'nm06', 'nm06', 'nm06', 'nm06', ['rau_lom_chom', 'seo_mui'], None),
    'quan_su':     ('nam', 'nm12', 'nm12', 'nm12', 'nm13', 'nm12', 'nm12', 'nm13', ['rau_ba_chom'], None),
}
NGUYEN = {'tho_ren': 'vaonam/nm03', 'vo_quan_chu': 'vaothem/nm24', 'y_su': 'vaothem/nm29', 'ba_lang': 'vaothem/tn40', 'ba_sau': 'vaothem/tn38',
          'lao_phuong': 'vaothem/nm25', 'cai_cai': 'vaonam/nm04', 'huyen_lenh': 'vaothem/nm23'}
HOP = (322, 30, 962, 883)                     # ô cắt 3:4 trên khung 1280 (mắt ở hàng 309, trục 642)

def ghep(v):
    g, ao, toc, mat, *phan, ct, mau = v
    R = f'{ANH}/thieu_{g}/v11'; neo = json.load(open(R + '/neo.json', encoding='utf-8'))['nhan_vat']
    ma = dict(trang_phuc=ao, toc_sau=toc, toc_ben=toc, toc_truoc=toc, khuon_mat=mat, mat=phan[0], may=phan[1], mui=phan[2], mieng=phan[3])
    k = chung.ti_le_cap(neo[mat]['co_dau'], neo[toc]['co_dau'])
    b = Image.new('RGBA', (1280, 1280))
    for p in THU:
        if p == 'toc_truoc':
            for c in ct:
                b.alpha_composite(Image.open(f'{ANH}/thieu_{g}/chi_tiet/{c}.png').convert('RGBA'))
        if p == 'trang_phuc' and mau:
            a, L, w, d, _ = doi_mau.vai(ao); lop = Image.fromarray(doi_mau.doi(a, L, w, doi_mau.MAU[mau]))
        else:
            lop = Image.open(f'{R}/{p}/{ma[p]}.png').convert('RGBA')
        if p.startswith('toc') and k != 1:
            lop = Image.fromarray(chung.keo_dau(np.array(lop), k))
        if p == 'khuon_mat' and toc != mat:
            c = np.array(lop); d = chung.keo_dau(np.array(Image.open(f'{R}/{p}/{toc}.png').convert('RGBA')), k)
            c[:262, :, 3] = np.minimum(c[:262, :, 3], d[:262, :, 3]); lop = Image.fromarray(c)
        b.alpha_composite(lop)
    return b

def nguyen(duong):                            # ảnh nguyên nền xanh phẳng 1072x1280 -> tách nền, đặt vào khung 1280 (trục 536 -> 642)
    s = np.array(Image.open(f'{ST}/{duong}_luc.png').convert('RGB')).astype(np.float32)
    vien = np.concatenate([s[:300, :60].reshape(-1, 3), s[:300, -60:].reshape(-1, 3)])
    lab = cv2.cvtColor(s / 255, cv2.COLOR_RGB2LAB); m = np.median(cv2.cvtColor(vien[None] / 255, cv2.COLOR_RGB2LAB)[0], axis=0)
    d = np.hypot(lab[..., 1] - m[1], lab[..., 2] - m[2]) + np.abs(lab[..., 0] - m[0]) * .25
    nen = (d < 11).astype(np.uint8)
    n, nh, tk, _ = cv2.connectedComponentsWithStats(nen, 4)
    H, W = nen.shape
    ngoai = [i for i in range(1, n) if tk[i, 0] == 0 or tk[i, 1] == 0 or tk[i, 0] + tk[i, 2] == W or tk[i, 4] > 40]       # nền ngoài + khe giữa tay, thân, lọn tóc
    nen = np.isin(nh, ngoai)
    gan = cv2.dilate(nen.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    al = np.where(nen, 0.0, 1.0); al[gan & ~nen] = np.clip((d[gan & ~nen] - 8) / 14, 0, 1)
    al = cv2.GaussianBlur(al.astype(np.float32), (0, 0), .6)
    rgb = s.copy(); mep = cv2.dilate(nen.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
    tran = np.maximum(rgb[..., 1] - np.maximum(rgb[..., 0], rgb[..., 2]), 0); rgb[..., 1] -= np.where(mep, tran, tran * .8)                      # khử ám xanh (mấy ảnh này không có đồ màu lục)
    a = Image.fromarray(np.dstack([rgb, al * 255]).round().astype(np.uint8))
    b = Image.new('RGBA', (1280, 1280)); b.paste(a, (642 - 536, 4)); return b

tat = {**{k: ghep(v) for k, v in NG.items()}, **{k: nguyen(v) for k, v in NGUYEN.items()}}
for k, im in tat.items():
    im.crop(HOP).resize((480, 640), Image.LANCZOS).save(RA + k + '.webp', quality=90, method=5)
# bảng xem: đặt lên nền nơi ở
nguoi = json.loads(__import__('subprocess').check_output(['node', '-e', "global.window=global;require(process.argv[1]);const D=window.THON||window.D||Object.values(window).find(v=>v&&v.nguoi);console.log(JSON.stringify(D.nguoi))", os.path.abspath(ANH + '/../../demo/thon/data_thon.js')]).decode('utf-8'))
from PIL import ImageDraw, ImageFont
ds = [k for k in nguoi if k in tat]; W, H = 240, 320; cot = 8
bg = Image.new('RGBA', (W * cot, H * ((len(ds) + cot - 1) // cot))); v = ImageDraw.Draw(bg); f = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 15)
for i, k in enumerate(ds):
    x, y = i % cot * W, i // cot * H
    bg.alpha_composite(Image.open(f"{RA}nen_{nguoi[k]['noi']}.webp").convert('RGBA').resize((W - 3, H - 3)), (x, y))
    bg.alpha_composite(Image.open(RA + k + '.webp').convert('RGBA').resize((W - 3, H - 3), Image.LANCZOS), (x, y))
    v.rectangle([x, y + H - 24, x + W - 4, y + H - 4], fill=(30, 20, 10, 200)); v.text((x + 6, y + H - 23), nguoi[k]['ten'], font=f, fill=(255, 240, 210))
bg.convert('RGB').save(G + '/nho/thon_bang.jpg', quality=90)
print('xuất', len(tat), 'người; thiếu:', [k for k in nguoi if k not in tat])
