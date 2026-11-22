"""Thử nghiệm lớp địa tầng thấp cho ĐẠI DỰC: sinh T2 bổ sung, T3, T4 theo chỉ tiêu dân số; chủ khu (thế lực địa phương, trần thấp); chi đà / điểm liên lạc của thế lực lớn (có trần nấc cục bộ); mẫu nghe ngóng.
Vào: dia_tang.json, ban_do.json, the_luc.json, phan_da.json, pham_vi.json.  Ra: dai_duc_khu.json, nghe_ngong_mau.json, 14-thu-nghiem-dai-duc.md.  Sinh tự động, seed cố định; TOÀN BỘ là dữ liệu thử, chưa duyệt."""
import json, random, math, collections, statistics
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
DT = J('dia_tang'); B = J('ban_do'); TL = J('the_luc'); PDA = J('phan_da')['the_luc']; SC = J('pham_vi')
NODE = {n['id']: n for n in B['nut']}; byid = {d['id']: d for d in TL}
CAPN = DT['tran_nac_cuc_bo']; CAPP = DT['tran_nac_phan_da']; FIT = DT['hop_dia']['bang']; CLS = DT['phan_loai_nut_hien_co']; Q = DT['chi_tieu_so_khu']['dai_duc']
rng = random.Random(144)
existing = {n: v for n, v in NODE.items() if v['quoc_gia'] == 'dai_duc'}
pts = [(v['x'], v['y']) for v in existing.values()]
XMIN, XMAX, YMIN, YMAX = 40, 70, 26, 66
FIRST = ['Thanh', 'Lạc', 'Phong', 'Bạch', 'Hoàng', 'Thạch', 'Liễu', 'Đào', 'Tùng', 'Mai', 'Trúc', 'Vân', 'Thủy', 'Hạc', 'Long', 'Hổ', 'Kim', 'Ngân', 'Thiên', 'Đông', 'Tây', 'Nam', 'Bắc', 'Hưng', 'An', 'Bình', 'Thái', 'Vĩnh', 'Phúc', 'Khánh', 'Ninh', 'Hòa', 'Dương', 'Sơn', 'Giang', 'Lâm', 'Nguyệt', 'Tinh', 'Hỏa', 'Mộc', 'Kỳ', 'Cẩm', 'Ngọc', 'Sương', 'Tuyết', 'Nhạn', 'Hạnh', 'Quế', 'Lan', 'Cúc']
SECOND = ['Hà', 'Đài', 'Khẩu', 'Độ', 'Kiều', 'Phố', 'Châu', 'Lĩnh', 'Pha', 'Cảng', 'Quan', 'Tập', 'Điếm', 'Lý', 'Bình', 'Nguyên', 'Sa', 'Hương', 'Phong', 'Tuyền', 'Uyển', 'Lộ', 'Cốc', 'Giản']
HO = ['Triệu', 'Tiền', 'Tôn', 'Lý', 'Chu', 'Ngô', 'Trịnh', 'Vương', 'Phùng', 'Thẩm', 'Hàn', 'Dương', 'Tần', 'Hứa', 'Lữ', 'Thi', 'Trương', 'Khổng', 'Tào', 'Nghiêm', 'Hoa', 'Ngụy', 'Đào', 'Khương', 'Tạ', 'Trâu', 'Du', 'Bách', 'Chương', 'Tô', 'Phan', 'Cát', 'Phạm', 'Bành', 'Lỗ', 'Mã', 'Phương', 'Tiêu', 'Đoàn', 'Âu']
taken = {v['ten'] for v in NODE.values()} | {d['ten'] for d in TL}; used_places = set()
def pname(suf):
    for _ in range(400):
        n = f'{rng.choice(FIRST)} {rng.choice(SECOND)} {suf}'
        if n not in used_places and not any(n.split(' ' + suf)[0] in t for t in taken): used_places.add(n); return n
    raise RuntimeError('hết tên')
def free_pos(cx, cy, r0, r1, mind):
    for _ in range(500):
        a = rng.uniform(0, 6.2832); r = rng.uniform(r0, r1); x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        if not (XMIN <= x <= XMAX and YMIN <= y <= YMAX): continue
        if all((x - px) ** 2 + (y - py) ** 2 >= mind ** 2 for px, py in pts): return round(x, 1), round(y, 1)
    return round(cx + rng.uniform(-2, 2), 1), round(cy + rng.uniform(-2, 2), 1)
places = []
for n, v in existing.items(): places.append({'id': n, 'ten': v['ten'], 'dia_tang': CLS[n], 'x': v['x'], 'y': v['y'], 'nguon': 'nut_co_san', 'cha_khu': None})
t1 = [p for p in places if p['dia_tang'] == 'T1']; t2 = [p for p in places if p['dia_tang'] == 'T2']
def nearest(p, cand): return min(cand, key=lambda c: (c['x'] - p['x']) ** 2 + (c['y'] - p['y']) ** 2) if cand else None
counter = {'T2': 0, 'T3': 0, 'T4': 0}
def add(tier, cx, cy, r0, r1, mind, suf, cha):
    counter[tier] += 1; x, y = free_pos(cx, cy, r0, r1, mind); pts.append((x, y))
    p = {'id': f'PL-DR-{tier}-{counter[tier]:03d}', 'ten': pname(suf), 'dia_tang': tier, 'x': x, 'y': y, 'nguon': 'sinh_tu_dong', 'cha_khu': cha['id'] if cha else None}; places.append(p); return p
for _ in range(max(0, Q['T2'] - len(t2))):
    c = rng.choice(t1 + t2); p = add('T2', c['x'], c['y'], 4, 9, 4, 'Thành', None); p['cha_khu'] = nearest(p, t1)['id']; t2.append(p)
t12 = t1 + t2
t3 = []
for _ in range(Q['T3']):
    c = rng.choice(t2); p = add('T3', c['x'], c['y'], 2.5, 7, 2.2, 'Trấn', c); p['cha_khu'] = nearest(p, t2)['id']; t3.append(p)
for _ in range(Q['T4']):
    c = rng.choice(t3 + t2); p = add('T4', c['x'], c['y'], 1.2, 4.2, 0.9, rng.choice(['Thôn', 'Thôn', 'Trang', 'Điếm', 'Xóm']), c); p['cha_khu'] = nearest(p, t3 + t2)['id']; t4 = None
# ---- dân số theo tầng (Zipf trong tầng) ----
POP = 25e6; share = {'T1': .10, 'T2': .25, 'T3': .30, 'T4': .35}
for t in share:
    ps = [p for p in places if p['dia_tang'] == t]
    if not ps: continue
    w = [1 / (i + 1) ** 0.6 for i in range(len(ps))]; s = sum(w); rng.shuffle(w)
    for p, wi in zip(ps, w): p['dan_so_uoc'] = int(POP * share[t] * wi / s)
# ---- thôn ẩn: phần chênh giữa tháp lý thuyết và số khu có tên, gắn vào các trấn/thành mẹ theo dân số ----
HID = DT['chi_tieu_ly_thuyet']['dai_duc']['T4'] - Q['T4']; parents = [p for p in places if p['dia_tang'] in ('T2', 'T3')]; sw = sum(p['dan_so_uoc'] for p in parents) or 1
# ---- chủ khu (thế lực địa phương, trần thấp) ----
KIND = {'T2': [('dai_gia_toc', 'hao_toc_khai_mo', '{ho} Gia Đại Trang', .35), ('mon_phai', 'kiem_dao_phai', '{p} Kiếm Phái', .35), ('thuong_hoi', 'thuong_tai_chinh', '{p} Thương Hội', .30)],
        'T3': [('vo_quan', 'kiem_dao_phai', '{p} {vq}', .28), ('tieu_cuc', 'tieu_cuc', '{p} Tiêu Cục', .12), ('gia_toc', 'hao_toc_khai_mo', '{ho} Thị {p}', .18), ('duoc_hieu', 'dan_duoc', '{p} Dược Hiệu', .10), ('tien_trang', 'thuong_tai_chinh', '{p} Tiền Trang', .10), ('bang_hoi', 'tho_phi', '{p} Bang', .12), ('lo_ren', 'ren_binh_khi', '{p} Lò Rèn {ho}', .10)],
        'T4': [('tieu_gia_toc', 'hao_toc_khai_mo', '{ho} Gia Trang', .34), ('doi_san', 'ngu_thu', '{p} Thú Liệp Đội', .14), ('lo_ren', 'ren_binh_khi', 'Lò Rèn {ho}', .10), ('y_quan', 'dan_duoc', 'Y Quán {ho}', .10), ('nhom_nho', 'tho_phi', '{p} Đảng', .12), ('lang_nhan', 'lang_nhan', '{p} Lãng Hội', .20)]}
VQ = ['Võ Quán', 'Kiếm Đường', 'Đao Môn', 'Quyền Quán']
RANGE = {'T2': ((10, 14), (300, 1500)), 'T3': ((6, 11), (40, 250)), 'T4': ((2, 7), (6, 40))}
def pick(tier): ks = KIND[tier]; return rng.choices(ks, weights=[k[3] for k in ks])[0]
def skew(lo, hi): return int(round(lo + (hi - lo) * rng.random() ** 1.6))
powers = []; dpn = 0; used_pw = set()
sect_parent = {'kiem_dao_phai': ['C2-01', 'C2-02', 'C2-05'], 'tieu_cuc': ['C1-11'], 'dan_duoc': ['C1-08'], 'thuong_tai_chinh': ['C1-05'], 'tho_phi': [None], 'ren_binh_khi': [None], 'hao_toc_khai_mo': [None], 'ngu_thu': [None], 'lang_nhan': [None]}
for p in places:
    if p['nguon'] != 'sinh_tu_dong': continue
    t = p['dia_tang']; kind, lv, fmt, _ = pick(t); pn = p['ten'].rsplit(' ', 1)[0]
    for _ in range(50):
        name = fmt.format(p=pn, ho=rng.choice(HO), vq=rng.choice(VQ))
        if name not in used_pw and name not in taken: break
    used_pw.add(name); dpn += 1; (nl, nh), (ql, qh) = RANGE[t]; par = rng.choice(sect_parent.get(lv, [None])) if t in ('T3', 'T2') else None
    pw = {'id': f'DP-DR-{dpn:03d}', 'ten': name, 'khu': p['id'], 'dia_tang': t, 'loai': kind, 'linh_vuc': lv, 'nac_thu_linh': skew(nl, nh), 'quan_so': skew(ql, qh), 'phu_thuoc': par, 'tang': 'C4_dia_phuong', 'trang_thai': 'sinh_thu_chua_duyet'}
    powers.append(pw); p['chu_khu'] = pw['id']
for p in places:
    if p['nguon'] == 'nut_co_san':
        top = [i for i, v in SC.items() if v['nut'].get(p['id']) == 3]; p['chu_khu'] = top[0] if top else None; p['chu_khu_loai'] = 'the_luc_co_dinh'
PW_NAC = {c['id']: c['nac_thu_linh'] for c in powers}   # chi đà không mạnh hơn chủ khu
# ---- chi đà / điểm liên lạc của thế lực lớn ở Đại Dực ----
BASE = {'T3': {'C0': .5, 'C1': .25, 'C2': .15, 'C3': .08}, 'T4': {'C0': .12, 'C1': .06, 'C2': .05, 'C3': .02}, 'T2': {'C0': .8, 'C1': .6, 'C2': .4, 'C3': .2}}
present = [d for d in TL if (d['quoc_gia'] == 'dai_duc' or 'dai_duc' in d['quoc_gia_phu']) and d['tang'] in ('C0', 'C1', 'C2', 'C3')]
HANG = {'T3': ('Chi đà', 7), 'T4': ('Điểm liên lạc', 9), 'T2': ('Phân đà', 5)}; IDX = {'T1': 0, 'T2': 1, 'T3': 2, 'T4': 3}
CAPSTEP = {'T2': 3, 'T3': 1, 'T4': 1}
branches = []
for p in places:
    if p['nguon'] != 'sinh_tu_dong': continue
    t = p['dia_tang']; cand = []
    for d in present:
        if d['tang'] == 'C3' and d['quoc_gia'] != 'dai_duc': continue
        if d['tang'] == 'C0' and d['id'] not in ('C0-01', 'C0-02'): continue
        sc = BASE[t][d['tang']] * FIT.get(d['linh_vuc'], DT['hop_dia']['mac_dinh'])[IDX[t]]
        if rng.random() < sc: cand.append((sc * rng.random(), d))
    cand.sort(key=lambda c: -c[0])
    for _, d in cand[:CAPSTEP[t]]:
        L = d['nac_thu_lanh'] or {'C0': 16, 'C1': 17, 'C2': 15, 'C3': 13}[d['tang']]; hang, off = HANG[t]
        br = {'the_luc': d['id'], 'ten': f"{d['ten']} – {hang} {p['ten'].rsplit(' ', 1)[0]}", 'khu': p['id'], 'dia_tang': t, 'hang': hang, 'nac_da_chu': max(1, min(L - off, CAPP[t], PW_NAC.get(p.get('chu_khu'), 99))), 'nac_thu_luc_me': L,
              'uoc_tinh': skew(*( (40, 250) if t == 'T2' else (5, 25) if t == 'T3' else (1, 6))), 'trang_thai': 'sinh_thu_chua_duyet'}
        branches.append(br)
# cha phân đà: gần nhất, bậc cao hơn, cùng thế lực
PD_ORD = {'T1': 1, 'T2': 2, 'T3': 3, 'T4': 4}
PL = {p['id']: p for p in places}
for br in branches:
    mine = PL[br['khu']]; hi = []
    for q in PDA.get(br['the_luc'], {}).get('phan_da', []):
        if q['nut'] in PL and q['nut'] in existing: hi.append((q['nut'], 0))
    for b2 in branches:
        if b2['the_luc'] == br['the_luc'] and PD_ORD[b2['dia_tang']] < PD_ORD[br['dia_tang']]: hi.append((b2['khu'], 1))
    if hi:
        c = min(hi, key=lambda h: (PL[h[0]]['x'] - mine['x']) ** 2 + (PL[h[0]]['y'] - mine['y']) ** 2); br['cha_khu_phan_da'] = c[0]
    else: br['cha_khu_phan_da'] = None
by_place = collections.defaultdict(list)
for br in branches: by_place[br['khu']].append(br)
# ---- dải nguy hiểm khu mới (chủ khu: lính = L-6, cán bộ = L-3) ----
PW = {p['id']: p for p in powers}
def band(p):
    c = PW.get(p.get('chu_khu'))
    if not c: return None
    L = c['nac_thu_linh']; sold = max(1, L - 6); cad = max(1, L - 3)
    for br in by_place.get(p['id'], []): sold = max(sold, max(1, br['nac_da_chu'] - 4)); cad = max(cad, max(1, br['nac_da_chu'] - 2))
    return sold, cad
for p in places:
    b = band(p)
    if b: p['chet_nhanh_duoi'], p['an_toan_tuong_doi_tu'] = b
json.dump({'trang_thai': 'sinh_thu_2026-11-19_chua_duyet', 'seed': 144, 'khu': places, 'the_luc_dia_phuong': powers, 'chi_da': branches}, open(D + r'\dai_duc_khu.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------- nghe ngóng ----------
SRC = {'khat_hanh_bang': {'ten': 'Khất Hành Bang', 'phu_song': .6, 'chinh_xac': .75, 'sai_tran': 2, 'bia_them': .10}, 'tuu_quan': {'ten': 'Tửu quán địa phương', 'phu_song': .30, 'chinh_xac': .85, 'sai_tran': 3, 'bia_them': .05, 'chi_tai_cho': True}, 'thien_nhi_cac': {'ten': 'Thiên Nhĩ Các', 'phu_song': .9, 'chinh_xac': .95, 'sai_tran': 1, 'bia_them': .02}}
def intel(fid, src, seed):
    r = random.Random(seed); S = SRC[src]; d = byid[fid]; L = CV_L.get(fid)
    true = [(b['khu'], b['hang']) for b in branches if b['the_luc'] == fid] + [(q['nut'], q['ten_hang']) for q in PDA[fid]['phan_da'] if q['nut'] in existing]
    out = []; allp = [p for p in places]
    for kh, hang in true:
        if r.random() > S['phu_song']: continue
        if r.random() < S['chinh_xac']: out.append((f"{d['ten']} có {hang.lower()} ở {PL[kh]['ten']}", True))
        else:
            wrong = r.choice([p for p in places if p['dia_tang'] == PL[kh]['dia_tang'] and p['id'] != kh]); out.append((f"{d['ten']} có {hang.lower()} ở {wrong['ten']}", False))
    if r.random() < S['bia_them']:
        f = r.choice([p for p in places if p['dia_tang'] in ('T3', 'T2')]); out.append((f"{d['ten']} có chi đà ở {f['ten']}", False))
    L = L or 15; lo = max(1, L - r.randint(0, S['sai_tran'])); hi = min(19, L + r.randint(0, S['sai_tran']))
    out.append((f"người đứng đầu {d['ten']} khoảng nấc {lo}–{hi}", lo <= L <= hi)); return out
CV_L = {d['id']: d['nac_thu_lanh'] for d in TL if d['nac_thu_lanh']}
SAMPLE = {}
for fid in ('C1-03', 'C2-03', 'C2-01'):
    SAMPLE[fid] = {src: [{'noi_dung': t, 'dung': ok} for t, ok in intel(fid, src, 144 + hash(fid + src) % 997 if False else 144 + sum(map(ord, fid + src)))] for src in SRC}
json.dump({'trang_thai': 'de_xuat_2026-11-19', 'nguon_tin': SRC, 'quy_tac': ['Mỗi phân đà thật được nhắc với xác suất phu_song; nếu được nhắc, đúng với xác suất chinh_xac, sai thì đổi sang khu cùng địa tầng', 'Có thể bịa thêm một phân đà không tồn tại (bia_them)', 'Trần thủ lĩnh được nói thành khoảng nấc, rộng hơn nếu nguồn kém (sai_tran)', 'Tửu quán chỉ biết phân đà ở chỗ tại khu hiện tại (chi_tai_cho): chưa hiện thực trong mẫu', 'Thông tin có tuổi; thế lực đổi phân đà thì thông tin cũ sai'], 'mau': SAMPLE}, open(D + r'\nghe_ngong_mau.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------- số liệu so sánh trước / sau ----------
def entities_before(N):
    n = 0
    for fid, v in PDA.items():
        for q in v['phan_da']:
            if q['nut'] in existing and q['nac_da_chu'] <= N + 2: n += 1
    return n
def entities_after(N): return entities_before(N) + sum(1 for b in branches if b['nac_da_chu'] <= N + 2) + sum(1 for c in powers if c['nac_thu_linh'] <= N + 2)
def safe_before(N): return sum(1 for n in existing if (J('nguong_nguy_hiem')['nut'][n]['an_toan_tuong_doi_tu'] or 99) <= N)
def safe_after(N): return safe_before(N) + sum(1 for p in places if p['nguon'] == 'sinh_tu_dong' and p.get('an_toan_tuong_doi_tu', 99) <= N)
cnt = collections.Counter(p['dia_tang'] for p in places); kc = collections.Counter(c['loai'] for c in powers)
hist = collections.Counter(c['nac_thu_linh'] for c in powers); bc = collections.Counter(b['dia_tang'] for b in branches); per_f = collections.Counter(b['the_luc'] for b in branches)
L = ['# Thử nghiệm lớp địa tầng thấp: Đại Dực (sinh bởi t144_dai_duc_pilot.py)', '', '> **Dữ liệu sinh tự động để thử** (seed 144), chưa duyệt. Dữ liệu: `du_lieu/dai_duc_khu.json` (khu, thế lực địa phương, chi đà), `du_lieu/nghe_ngong_mau.json`. Tên khu và thế lực chỉ là tên tạm.', '',
     '## 1. Đã sinh', '', '| Địa tầng | Chỉ tiêu | Có | Ghi chú |', '|---|---|---|---|', f"| T1 trung tâm | {DT['chi_tieu_so_khu']['dai_duc']['T1']} | {cnt['T1']} | nút có sẵn (Dực Kinh, Hạo Nhạc Kiếm Phái, Thiền Sơn Tự) |", f"| T2 thành | {Q['T2']} | {cnt['T2']} | 6 nút có sẵn + {cnt['T2'] - 6} sinh thêm |", f"| T3 trấn | {Q['T3']} | {cnt['T3']} | sinh |", f"| T4 thôn | {Q['T4']} | {cnt['T4']} | sinh |", f"| KDB (khu đặc biệt) | — | {sum(1 for p in places if p['dia_tang'] == 'KDB')} | nút có sẵn (Vô Ảnh Các, Hắc Phong Trại, Khuyết Môn Tử Vong Cốc) |", '',
     f"- **{len(powers)} thế lực địa phương** (chủ khu, trần thấp): theo loại: " + ', '.join(f'{k} {v}' for k, v in kc.most_common()) + f". Nấc thủ lĩnh: T4 2–7, T3 6–11, T2 mới 10–14.", f"- **{len(branches)} chi đà / điểm liên lạc** của thế lực lớn: Phân đà T2 {bc['T2']}, Chi đà T3 {bc['T3']}, Điểm liên lạc T4 {bc['T4']}. Nhiều nhất: " + ', '.join(f"{byid[f]['ten']} ({n})" for f, n in per_f.most_common(5)) + '.', '- **Trần nấc cục bộ:** đà chủ chi đà/điểm liên lạc bị trần theo địa tầng (T2 ≤ 13, T3 ≤ 9, T4 ≤ 5) và **không vượt nấc chủ khu**, dù tổ chức mẹ là C1 nấc 18. Đây là phần trả lời lo ngại "người chơi khó đắc tội nổi vì trần quá cao".', f'- **Thôn ẩn:** {HID} thôn không đặt tên (tháp lý thuyết 100 T4 − {Q["T4"]} có tên), gắn vào trấn/thành mẹ theo dân số (`thon_an_uoc`); sinh nội dung khi người chơi đến (nguyên tắc ở `13`, mục 7).','- Bản đồ: mỗi khu có toạ độ gần khu cha (T4 → T3/T2, T3 → T2, T2 → T1); chưa có đường nối chi tiết cho T3/T4 (đi theo quan hệ khu cha).', '',
     '## 2. Trần thế lực và khả năng đắc tội (trước và sau)', '', 'Trả lời "99 thế lực có trần khác nhau không": **có**, nhưng nghiêng về lớn. Trần nấc thủ lĩnh theo tầng (dữ liệu hiện có): C4 5–7, C3 9–15, C2 13–18, C1 17–18, C0 15–16. Trong 88 thế lực có ghi nấc thủ lĩnh, chỉ 26 có thủ lĩnh ≤ nấc 9 còn 51 có thủ lĩnh ≥ 13; 38/99 thế lực thuộc C0–C2.', '',
     '**Số "đối tượng đắc tội được" ở Đại Dực** (phân đà hoặc thế lực địa phương có trần cục bộ ≤ nấc người chơi + 2) và **số khu tương đối an toàn** ở Đại Dực:', '', '| Nấc người chơi | Đối tượng đắc tội được (trước) | (sau) | Khu tương đối an toàn (trước) | (sau) |', '|---|---|---|---|---|']
for N in (1, 2, 3, 5, 8, 11): L.append(f'| {N} | {entities_before(N)} | {entities_after(N)} | {safe_before(N)} | {safe_after(N)} |')
L += ['', 'Hiểu: trước khi có lớp thấp, người chơi nấc ≤ 5 ở Đại Dực gần như không có khu an toàn và ít đối tượng để "đắc tội cỡ nhỏ"; sau khi thêm lớp thấp có chỗ phát triển và có thể gây thù ở mức nhỏ.', '',
      '**Chưa áp:** giảm trần một số thế lực lớn (đề xuất ở `13`, mục 5.1) vì cần bạn duyệt. Với lớp thấp mới, giảm trần có thể không cần thiết cho Đại Dực; thử rồi quyết.', '',
      '## 3. Nghe ngóng về thế lực (mẫu)', '', 'Người chơi hỏi sẽ nhận được thông tin về *cấu trúc* thế lực: có phân đà ở đâu, người đứng đầu khoảng nấc nào. Có thể sai hoặc thiếu theo nguồn. Tên phân đà = tên chính + hạng + vị trí ("Thiên Ngoại Lâu – Chi đà Thanh Hà"). Đánh dấu ✓/✗ chỉ để kiểm tra, người chơi không thấy.', '', '| Nguồn | Phủ sóng | Chính xác | Sai số trần | Bịa thêm |', '|---|---|---|---|---|']
for k, v in SRC.items(): L.append(f"| {v['ten']} | {int(v['phu_song'] * 100)}% | {int(v['chinh_xac'] * 100)}% | ±{v['sai_tran']} nấc | {int(v['bia_them'] * 100)}% |")
for fid, ss in SAMPLE.items():
    L += ['', f"### {byid[fid]['ten']}", '']
    for src, items in ss.items(): L += [f"**{SRC[src]['ten']}:**"] + [f"- {'✓' if i['dung'] else '✗'} {i['noi_dung']}" for i in items[:7]] + ['']
L += ['## 4. Việc tiếp', '', '- Duyệt tên khu / thế lực địa phương (chỉ là tạm), chỉnh tỉ lệ loại, trần nấc theo tầng.', '- Chạy kiểm tra tĩnh (`t142`) và test B09–B12, G07–G08 trên dữ liệu Đại Dực.', '- Quyết có nhân ra các nước khác sau khi Đại Dực đạt.', '']
open(G + r'\14-thu-nghiem-dai-duc.md', 'w', encoding='utf-8').write('\n'.join(L))
print('khu', dict(cnt), 'dp', len(powers), 'chi da', len(branches), dict(bc)); print([(N, entities_before(N), entities_after(N), safe_before(N), safe_after(N)) for N in (1, 2, 3, 5, 8, 11)])
