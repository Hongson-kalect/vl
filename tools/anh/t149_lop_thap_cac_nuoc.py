"""Nhân mô hình lớp địa tầng thấp của Đại Dực (t144) ra 6 nước còn lại: sinh T2 bổ sung, T3, T4 theo chỉ tiêu trong game; chủ khu (thế lực địa phương, trần thấp); chi đà / điểm liên lạc của thế lực lớn; thôn ẩn; thuật ngữ gọi theo nước (chỉ là lớp hiển thị).
Vào: dia_tang.json, ban_do.json, the_luc.json, phan_da.json.  Ra: khu_cac_nuoc.json, 14a-lop-thap-cac-nuoc.md.  Seed cố định; TOÀN BỘ là dữ liệu thử, chưa duyệt.  Chạy sau t143/t144."""
import json, random, math, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
DT = J('dia_tang'); B = J('ban_do'); TL = J('the_luc'); PDA = J('phan_da')['the_luc']
NODE = {n['id']: n for n in B['nut']}; byid = {d['id']: d for d in TL}
CAPN = DT['tran_nac_cuc_bo']; CAPP = DT['tran_nac_phan_da']; FIT = DT['hop_dia']['bang']; CLS = DT['phan_loai_nut_hien_co']
QALL = DT['chi_tieu_so_khu']; QLT = DT['chi_tieu_ly_thuyet']
taken = {v['ten'] for v in NODE.values()} | {d['ten'] for d in TL}
try:
    taken |= {p['ten'] for p in J('dai_chu_khu')['khu']} | {c['ten'] for c in J('dai_chu_khu')['the_luc_dia_phuong']}
except Exception: pass
used_places = set(); used_pw = set()

# ---- cấu hình theo nước: mã, dân (triệu), thuật ngữ gọi, kho tên, thiên hướng loại chủ khu ----
HO0 = ['Triệu', 'Tiền', 'Tôn', 'Lý', 'Chu', 'Ngô', 'Trịnh', 'Vương', 'Phùng', 'Thẩm', 'Hàn', 'Dương', 'Tần', 'Hứa', 'Lữ', 'Trương', 'Khổng', 'Tào', 'Hoa', 'Khương', 'Tạ', 'Phan', 'Phạm', 'Mã', 'Phương', 'Đoàn']
C = {
 'nam_so': dict(ma='NS', dan=18, thuat={'T2': 'Thành', 'T3': 'Trấn', 'T4': ['Thôn', 'Thôn', 'Bến', 'Trại']},
   first=['Thương', 'Lạc', 'Mộc', 'Hà', 'Vân', 'Trạch', 'Liên', 'Xích', 'Hồng', 'Thủy', 'Đàm', 'Lục', 'Chướng', 'Tiêu', 'Tương', 'Cửu', 'Dung', 'Hoành', 'Giang', 'Nhiễu', 'Cẩm', 'Thạch'],
   second=['Giang', 'Đàm', 'Độ', 'Bộ', 'Châu', 'Hồ', 'Khê', 'Lâm', 'Trạch', 'Phố', 'Bình', 'Câu', 'Xá'], ho=HO0,
   ua={'duoc_hieu': 1.8, 'bang_hoi': 1.3, 'gia_toc': 1.2, 'tieu_cuc': 1.0}),
 'thiet_lan': dict(ma='TL', dan=5, thuat={'T2': 'Lũy', 'T3': 'Đồn', 'T4': ['Trại', 'Doanh', 'Bộ']},
   first=['Thiết', 'Hắc', 'Huyền', 'Cương', 'Hàn', 'Lang', 'Hùng', 'Báo', 'Thương', 'Kình', 'Huyết', 'Ưng', 'Thạch', 'Liệt', 'Phong'],
   second=['Nhai', 'Lĩnh', 'Khẩu', 'Phong', 'Nguyên', 'Cốc', 'Hãn', 'Quan', 'Pha', 'Sơn'], ho=['Thiết', 'Hộ', 'Bạt', 'Ô', 'Khất', 'Thác', 'Mộc', 'Hãn', 'Lạt', 'Tát'],
   ua={'lo_ren': 3.0, 'vo_quan': 1.5, 'thuong_hoi': .3, 'tien_trang': .2, 'duoc_hieu': .4}),
 'sa_da': dict(ma='SD', dan=6, thuat={'T2': 'Thành', 'T3': 'Ốc Đảo', 'T4': ['Trạm', 'Giếng', 'Lều']},
   first=['Hoàng', 'Sa', 'Kim', 'Hỏa', 'Nhật', 'Lạc', 'Đà', 'Bích', 'Liệt', 'Vân', 'Thiên', 'Tinh', 'Cốt', 'Phong'],
   second=['Sa', 'Tuyền', 'Châu', 'Quan', 'Lộ', 'Hải', 'Thạch', 'Nguyên', 'Cảng', 'Thành'], ho=['Hạ', 'Sa', 'Cát', 'Mạc', 'Hách', 'Tát', 'Bố', 'Mạn'],
   ua={'tieu_cuc': 2.5, 'thuong_hoi': 1.5, 'tien_trang': 1.5, 'lo_ren': .6, 'duoc_hieu': 1.2}),
 'tuyet_son': dict(ma='TS', dan=3, thuat={'T2': 'Thành', 'T3': 'Trại', 'T4': ['Bản', 'Động', 'Am']},
   first=['Tuyết', 'Băng', 'Hàn', 'Bạch', 'Vân', 'Phong', 'Thanh', 'Kính', 'Tùng', 'Nhạn', 'Sương', 'Ngọc', 'Lăng', 'Tịch'],
   second=['Phong', 'Lĩnh', 'Cốc', 'Nhai', 'Đỉnh', 'Pha', 'Thủy', 'Động', 'Đài', 'Sơn'], ho=['Bạch', 'Tuyết', 'Lăng', 'Thanh', 'Tịch', 'Vân', 'Băng', 'Quan'],
   ua={'doi_san': 3.0, 'duoc_hieu': 1.5, 'vo_quan': 1.2, 'tien_trang': 0.0, 'thuong_hoi': .4}),
 'bach_viet': dict(ma='BV', dan=4, thuat={'T2': 'Phủ', 'T3': 'Châu', 'T4': ['Làng', 'Bản', 'Buôn']},
   first=['Mộc', 'Ngạn', 'Phù', 'Dung', 'Nam', 'Thủy', 'Tượng', 'Cổ', 'Xích', 'Diệp', 'Lam', 'Lĩnh', 'Tiêu', 'Đào', 'Cẩm'],
   second=['Hà', 'Giang', 'Khê', 'Lâm', 'Hải', 'Phố', 'Đàm', 'Sơn', 'Bình', 'Cảng'], ho=['Mộc', 'Ngạn', 'Tắc', 'Sâm', 'Nông', 'Diêu', 'Mạc', 'Quỳ'],
   ua={'duoc_hieu': 1.5, 'bang_hoi': 1.5, 'tieu_cuc': 1.3, 'tien_trang': .7}),
 'dong_doanh': dict(ma='DD', dan=3.5, thuat={'T2': 'Thành', 'T3': 'Cảng', 'T4': ['Thôn', 'Ấp', 'Đảo']},
   first=['Anh', 'Phù', 'Tang', 'Hải', 'Phong', 'Lãng', 'Triều', 'Lạc', 'Nguyệt', 'Phi', 'Hồ', 'Tùng', 'Thạch', 'Vũ'],
   second=['Đảo', 'Cảng', 'Tân', 'Bình', 'Khẩu', 'Hải', 'Giản', 'Nguyên', 'Lăng', 'Thạch'], ho=['Tá', 'Đằng', 'Tùng', 'Đảo', 'Cung', 'Thạch', 'Mộc', 'Sơn', 'Điền', 'Tiểu'],
   ua={'vo_quan': 1.8, 'lo_ren': 1.5, 'tien_trang': .7, 'bang_hoi': 1.2, 'duoc_hieu': .8}),
}
KIND = {'T2': [('dai_gia_toc', 'hao_toc_khai_mo', '{ho} Gia Đại Trang', .35, 'gia_toc'), ('mon_phai', 'kiem_dao_phai', '{p} Kiếm Phái', .35, 'vo_quan'), ('thuong_hoi', 'thuong_tai_chinh', '{p} Thương Hội', .30, 'thuong_hoi')],
        'T3': [('vo_quan', 'kiem_dao_phai', '{p} {vq}', .28, 'vo_quan'), ('tieu_cuc', 'tieu_cuc', '{p} Tiêu Cục', .12, 'tieu_cuc'), ('gia_toc', 'hao_toc_khai_mo', '{ho} Thị {p}', .18, 'gia_toc'), ('duoc_hieu', 'dan_duoc', '{p} Dược Hiệu', .10, 'duoc_hieu'), ('tien_trang', 'thuong_tai_chinh', '{p} Tiền Trang', .10, 'tien_trang'), ('bang_hoi', 'tho_phi', '{p} Bang', .12, 'bang_hoi'), ('lo_ren', 'ren_binh_khi', '{p} Lò Rèn {ho}', .10, 'lo_ren')],
        'T4': [('tieu_gia_toc', 'hao_toc_khai_mo', '{ho} Gia Trang', .34, 'gia_toc'), ('doi_san', 'ngu_thu', '{p} Thú Liệp Đội', .14, 'doi_san'), ('lo_ren', 'ren_binh_khi', 'Lò Rèn {ho}', .10, 'lo_ren'), ('y_quan', 'dan_duoc', 'Y Quán {ho}', .10, 'duoc_hieu'), ('nhom_nho', 'tho_phi', '{p} Đảng', .12, 'bang_hoi'), ('lang_nhan', 'lang_nhan', '{p} Lãng Hội', .20, 'lang_nhan')]}
VQ = ['Võ Quán', 'Kiếm Đường', 'Đao Môn', 'Quyền Quán']
RANGE = {'T2': ((10, 14), (300, 1500)), 'T3': ((6, 11), (40, 250)), 'T4': ((2, 7), (6, 40))}
BASE = {'T3': {'C0': .5, 'C1': .25, 'C2': .15, 'C3': .08}, 'T4': {'C0': .12, 'C1': .06, 'C2': .05, 'C3': .02}, 'T2': {'C0': .8, 'C1': .6, 'C2': .4, 'C3': .2}}
HANG = {'T3': ('Chi đà', 7), 'T4': ('Điểm liên lạc', 9), 'T2': ('Phân đà', 5)}; IDX = {'T1': 0, 'T2': 1, 'T3': 2, 'T4': 3}; CAPSTEP = {'T2': 3, 'T3': 1, 'T4': 1}
PD_ORD = {'T1': 1, 'T2': 2, 'T3': 3, 'T4': 4}
allpts = [(v['x'], v['y'], v['quoc_gia']) for v in NODE.values()]

def run(q, cfg, seed):
    rng = random.Random(seed); ma = cfg['ma']; Q = QALL[q]
    existing = {n: v for n, v in NODE.items() if v['quoc_gia'] == q}
    xs = [v['x'] for v in existing.values()]; ys = [v['y'] for v in existing.values()]
    XMIN, XMAX, YMIN, YMAX = max(1, min(xs) - 6), min(99, max(xs) + 6), max(1, min(ys) - 6), min(99, max(ys) + 6)
    pts = list(allpts)
    def pname(suf):
        for _ in range(600):
            base = f"{rng.choice(cfg['first'])} {rng.choice(cfg['second'])}"
            if base not in used_places and not any(base in t for t in taken): used_places.add(base); return base, f'{base} {suf}'
        raise RuntimeError('hết tên ' + q)
    def free_pos(cx, cy, r0, r1, mind):
        for _ in range(900):
            a = rng.uniform(0, 6.2832); r = rng.uniform(r0, r1); x, y = cx + r * math.cos(a), cy + r * math.sin(a)
            if not (XMIN <= x <= XMAX and YMIN <= y <= YMAX): continue
            if any((x - px) ** 2 + (y - py) ** 2 < mind ** 2 for px, py, _ in pts): continue
            nr = min(pts, key=lambda t: (x - t[0]) ** 2 + (y - t[1]) ** 2)
            if nr[2] != q: continue
            return round(x, 1), round(y, 1)
        return round(cx + rng.uniform(-1.2, 1.2), 1), round(cy + rng.uniform(-1.2, 1.2), 1)
    places = [{'id': n, 'ten': v['ten'], 'dia_tang': CLS[n], 'x': v['x'], 'y': v['y'], 'nguon': 'nut_co_san', 'cha_khu': None} for n, v in existing.items()]
    t1 = [p for p in places if p['dia_tang'] == 'T1']; t2 = [p for p in places if p['dia_tang'] == 'T2']
    nearest = lambda p, cand: min(cand, key=lambda c: (c['x'] - p['x']) ** 2 + (c['y'] - p['y']) ** 2) if cand else None
    counter = {'T2': 0, 'T3': 0, 'T4': 0}; th = cfg['thuat']
    def add(tier, cx, cy, r0, r1, mind, suf):
        counter[tier] += 1; x, y = free_pos(cx, cy, r0, r1, mind); pts.append((x, y, q)); base, name = pname(suf)
        p = {'id': f'PL-{ma}-{tier}-{counter[tier]:03d}', 'ten': name, 'ten_goc': base, 'thuat_ngu': suf, 'dia_tang': tier, 'x': x, 'y': y, 'nguon': 'sinh_tu_dong', 'cha_khu': None}; places.append(p); return p
    anchor1 = t1 or t2
    for _ in range(max(0, Q['T2'] - len(t2))):
        c = rng.choice(anchor1 + t2); p = add('T2', c['x'], c['y'], 4, 8, 3.5, th['T2']); p['cha_khu'] = nearest(p, t1 or anchor1)['id']; t2.append(p)
    t3 = []
    for _ in range(Q['T3']):
        c = rng.choice(t2 or anchor1); p = add('T3', c['x'], c['y'], 2.2, 6, 2.0, th['T3']); p['cha_khu'] = nearest(p, t2 or anchor1)['id']; t3.append(p)
    for _ in range(Q['T4']):
        c = rng.choice(t3 + t2); p = add('T4', c['x'], c['y'], 1.0, 3.8, 0.8, rng.choice(th['T4'])); p['cha_khu'] = nearest(p, t3 + t2)['id']
    # dân số
    POP = cfg['dan'] * 1e6; share = {'T1': .10, 'T2': .25, 'T3': .30, 'T4': .35}
    for t in share:
        ps = [p for p in places if p['dia_tang'] == t]
        if not ps: continue
        w = [1 / (i + 1) ** 0.6 for i in range(len(ps))]; s = sum(w); rng.shuffle(w)
        for p, wi in zip(ps, w): p['dan_so_uoc'] = int(POP * share[t] * wi / s)
    HID = QLT[q]['T4'] - Q['T4']; parents = [p for p in places if p['dia_tang'] in ('T2', 'T3')]; sw = sum(p['dan_so_uoc'] for p in parents) or 1
    # chủ khu
    def pick(tier):
        ks = KIND[tier]; ws = [k[3] * cfg['ua'].get(k[4], 1.0) for k in ks]
        if sum(ws) == 0: ws = [k[3] for k in ks]
        return rng.choices(ks, weights=ws)[0]
    skew = lambda lo, hi: int(round(lo + (hi - lo) * rng.random() ** 1.6))
    home_sects = lambda lv: [d['id'] for d in TL if d['quoc_gia'] == q and d['linh_vuc'] == lv and d['tang'] in ('C1', 'C2')]
    powers = []; dpn = 0
    for p in places:
        if p['nguon'] != 'sinh_tu_dong': continue
        t = p['dia_tang']; kind, lv, fmt, _, _k = pick(t); pn = p['ten_goc']
        for _ in range(50):
            name = fmt.format(p=pn, ho=rng.choice(cfg['ho']), vq=rng.choice(VQ))
            if name not in used_pw and name not in taken: break
        used_pw.add(name); dpn += 1; (nl, nh), (ql, qh) = RANGE[t]
        cand = home_sects(lv) if t in ('T2', 'T3') else []
        pw = {'id': f'DP-{ma}-{dpn:03d}', 'ten': name, 'khu': p['id'], 'dia_tang': t, 'loai': kind, 'linh_vuc': lv, 'nac_thu_linh': skew(nl, nh), 'quan_so': skew(ql, qh), 'phu_thuoc': rng.choice(cand) if cand else None, 'tang': 'C4_dia_phuong', 'trang_thai': 'sinh_thu_chua_duyet'}
        powers.append(pw); p['chu_khu'] = pw['id']
    for p in places:
        if p['nguon'] == 'nut_co_san': p['chu_khu'] = None; p['chu_khu_loai'] = 'the_luc_co_dinh'
    PW_NAC = {c['id']: c['nac_thu_linh'] for c in powers}
    # chi đà / điểm liên lạc
    present = [d for d in TL if d['tang'] in ('C0', 'C1', 'C2', 'C3') and (d['quoc_gia'] == q or q in d['quoc_gia_phu'])]
    branches = []
    for p in places:
        if p['nguon'] != 'sinh_tu_dong': continue
        t = p['dia_tang']; cand = []
        for d in present:
            home = d['quoc_gia'] == q
            if d['tang'] == 'C3' and not home: continue
            if d['tang'] == 'C0' and not home: continue
            sc = BASE[t][d['tang']] * FIT.get(d['linh_vuc'], DT['hop_dia']['mac_dinh'])[IDX[t]]
            if rng.random() < sc: cand.append((sc * rng.random(), d))
        cand.sort(key=lambda c: -c[0])
        for _, d in cand[:CAPSTEP[t]]:
            L = d['nac_thu_lanh'] or {'C0': 16, 'C1': 17, 'C2': 15, 'C3': 13}[d['tang']]; hang, off = HANG[t]
            branches.append({'the_luc': d['id'], 'ten': f"{d['ten']} – {hang} {p['ten_goc']}", 'khu': p['id'], 'dia_tang': t, 'hang': hang, 'nac_da_chu': max(1, min(L - off, CAPP[t], PW_NAC.get(p.get('chu_khu'), 99))), 'nac_thu_luc_me': L,
                             'uoc_tinh': skew(*((40, 250) if t == 'T2' else (5, 25) if t == 'T3' else (1, 6))), 'trang_thai': 'sinh_thu_chua_duyet'})
    PL = {p['id']: p for p in places}
    for br in branches:
        mine = PL[br['khu']]; hi = []
        for qd in PDA.get(br['the_luc'], {}).get('phan_da', []):
            if qd['nut'] in existing: hi.append((qd['nut'], 0))
        for b2 in branches:
            if b2['the_luc'] == br['the_luc'] and PD_ORD[b2['dia_tang']] < PD_ORD[br['dia_tang']]: hi.append((b2['khu'], 1))
        br['cha_khu_phan_da'] = min(hi, key=lambda h: (PL[h[0]]['x'] - mine['x']) ** 2 + (PL[h[0]]['y'] - mine['y']) ** 2)[0] if hi else None
    by_place = collections.defaultdict(list)
    for br in branches: by_place[br['khu']].append(br)
    PW = {p['id']: p for p in powers}
    for p in places:
        c = PW.get(p.get('chu_khu'))
        if not c: continue
        L = c['nac_thu_linh']; sold = max(1, L - 6); cad = max(1, L - 3)
        for br in by_place.get(p['id'], []): sold = max(sold, max(1, br['nac_da_chu'] - 4)); cad = max(cad, max(1, br['nac_da_chu'] - 2))
        p['chet_nhanh_duoi'], p['an_toan_tuong_doi_tu'] = sold, cad
    return {'seed': seed, 'thuat_ngu': th, 'dan_trieu': cfg['dan'], 'khu': places, 'the_luc_dia_phuong': powers, 'chi_da': branches}

OUT = {}
for i, (q, cfg) in enumerate(C.items()): OUT[q] = run(q, cfg, 149 + i)
json.dump({'trang_thai': 'sinh_thu_2026-11-19_chua_duyet', 'ghi_chu': 'Nhân mô hình Đại Dực (t144) cho 6 nước còn lại. Thuật ngữ gọi (Thành/Trấn/Thôn...) chỉ là lớp hiển thị; logic vẫn là địa tầng T1-T4.', 'quoc_gia': OUT}, open(D + r'\khu_cac_nuoc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---------- tài liệu ----------
NAME = {'nam_so': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Vạn Diệp', 'dong_doanh': 'Đông Doanh'}
L = ['# Lớp địa tầng thấp ở 6 nước còn lại (sinh bởi t149_lop_thap_cac_nuoc.py)', '', '> **Dữ liệu sinh tự động để thử** (seed 149–154), nhân mô hình Đại Dực (`14`). Chưa duyệt; tên khu và thế lực địa phương chỉ là tên tạm. Dữ liệu: `du_lieu/khu_cac_nuoc.json`.', '',
     '## 1. Thuật ngữ gọi theo nước (lớp hiển thị)', '', 'Logic vẫn là địa tầng T1–T4; mỗi nước chỉ đổi *từ gọi* để đúng không khí. Đại Dực giữ Thành / Trấn / Thôn (Trang, Điếm, Xóm).', '', '| Nước | T2 | T3 | T4 |', '|---|---|---|---|', '| Đại Dực | Thành | Trấn | Thôn, Trang, Điếm, Xóm |']
for q, cfg in C.items(): L.append(f"| {NAME[q]} | {cfg['thuat']['T2']} | {cfg['thuat']['T3']} | {', '.join(dict.fromkeys(cfg['thuat']['T4']))} |")
L += ['', '## 2. Số lượng đã sinh', '', '| Nước | T1 | T2 (chỉ tiêu) | T3 (chỉ tiêu) | T4 (chỉ tiêu) | KDB | Thế lực địa phương | Chi đà / điểm liên lạc | Thôn ẩn |', '|---|---|---|---|---|---|---|---|---|']
for q in C:
    o = OUT[q]; cn = collections.Counter(p['dia_tang'] for p in o['khu']); Q = QALL[q]
    L.append(f"| {NAME[q]} | {cn['T1']} | {cn['T2']} ({Q['T2']}) | {cn['T3']} ({Q['T3']}) | {cn['T4']} ({Q['T4']}) | {cn['KDB']} | {len(o['the_luc_dia_phuong'])} | {len(o['chi_da'])} |")
L += ['', 'Khác Đại Dực: nước nhỏ chỉ có T3 = 4, T4 = 8 khu có tên (chỉ tiêu trong game); phần còn lại là thôn ẩn. Đại Dực nhiều hơn là do đang là nơi thử nghiệm (đã nói).', '', '## 3. Thiên hướng loại chủ khu theo nước (tham khảo)', '']
for q, cfg in C.items():
    kc = collections.Counter(c['loai'] for c in OUT[q]['the_luc_dia_phuong'])
    L.append(f"- **{NAME[q]}**: " + ', '.join(f'{k} {v}' for k, v in kc.most_common()) + '.')
L += ['', '## 4. Mẫu tên đã sinh (tạm)', '']
for q in C:
    ps = [p['ten'] for p in OUT[q]['khu'] if p['nguon'] == 'sinh_tu_dong']
    L.append(f"- **{NAME[q]}**: " + '; '.join(ps[:2] + ps[len(ps) // 2:len(ps) // 2 + 2] + ps[-2:]) + '.')
L += ['', '## 5. Nấc khu an toàn tương đối (nấc ≤ 6)', '', '| Nước | Khu có tên an toàn từ nấc ≤ 6 |', '|---|---|']
for q in C: L.append(f"| {NAME[q]} | {sum(1 for p in OUT[q]['khu'] if p.get('an_toan_tuong_doi_tu', 99) <= 6)} / {sum(1 for p in OUT[q]['khu'] if p['nguon'] == 'sinh_tu_dong')} |")
L += ['', '## 6. Việc tiếp', '', '- (Đã duyệt thuật ngữ gọi theo nước.) Còn duyệt tên tạm; chỉnh thiên hướng loại chủ khu.', '- Chạy `t142` (S17/S18 đã tính khu mới) và các test lớp thấp (B09–B12, G07–G08) cho 6 nước.', '- Gán lịch ảnh hưởng đại cục theo thái độ nước (`17`) thay vì thôn tính đồng loạt (chờ chốt quy tắc "tồn tại theo mặc định").', '']
open(G + r'\14a-lop-thap-cac-nuoc.md', 'w', encoding='utf-8').write('\n'.join(L))
for q in C:
    o = OUT[q]; print(q, dict(collections.Counter(p['dia_tang'] for p in o['khu'])), 'dp', len(o['the_luc_dia_phuong']), 'chi da', len(o['chi_da']), 'an toan<=6', sum(1 for p in o['khu'] if p.get('an_toan_tuong_doi_tu', 99) <= 6))
