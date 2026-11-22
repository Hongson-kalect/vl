"""Kiểm tra tĩnh dữ liệu thế giới (chạy sau cùng, sau t136..t141). Ra: the_gioi/12a-ket-qua-kiem-tra-tu-dong.md (ghi đè mỗi lần chạy).
Mỗi kiểm tra: PASS / WARN / FAIL. Danh sách test đầy đủ (kể cả test cần mô phỏng/chơi thử): the_gioi/12-danh-sach-test.md."""
import json, glob, os, collections, datetime
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
res = []
def chk(i, ten, ok, detail='', warn=False): res.append((i, ten, 'PASS' if ok else ('WARN' if warn else 'FAIL'), detail))
# S0: mọi JSON đọc được
bad = []
for f in glob.glob(D + r'\*.json'):
    try: json.load(open(f, encoding='utf-8'))
    except Exception as e: bad.append(os.path.basename(f))
chk('S01', 'Mọi file JSON trong du_lieu/ đọc được', not bad, ', '.join(bad))
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
T = J('the_luc'); B = J('ban_do'); SC = J('pham_vi'); CV = J('chuc_vu_the_luc')['the_luc']; NG = J('nguong_nguy_hiem'); ZN = J('vung_yeu_thu')['vung']; QG = {q['id']: q for q in J('quoc_gia')}; PB = J('phan_bo_the_luc')
ids = [d['id'] for d in T]; byid = {d['id']: d for d in T}; NODE = {n['id']: n for n in B['nut']}
chk('S02', 'Id thế lực không trùng', len(ids) == len(set(ids)))
names = [d['ten'] for d in T]; dup = [k for k, v in collections.Counter(names).items() if v > 1]
chk('S03', 'Tên thế lực không trùng', not dup, ', '.join(dup))
# đồ thị liên thông
adj = collections.defaultdict(set)
for e in B['canh']: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
seen = set(); st = [next(iter(NODE))]
while st:
    x = st.pop()
    if x in seen: continue
    seen.add(x); st += list(adj[x] - seen)
chk('S04', 'Đồ thị bản đồ liên thông', seen == set(NODE), f'{len(seen)}/{len(NODE)} nút')
noedge = [n for n in NODE if not adj[n]]; chk('S05', 'Không có nút cô lập', not noedge, ', '.join(noedge))
# thế lực có nút
nonode = [p['the_luc'] for p in PB if not p['nut_chinh']]; chk('S06', 'Mọi thế lực gắn ≥ 1 nút chính', not nonode, ', '.join(nonode))
# cha hợp lệ, không vòng
badp = [d['id'] for d in T if d['cha'] and d['cha'] not in byid]; chk('S07', 'Cha của mọi thế lực tồn tại', not badp, ', '.join(badp))
def cyc(i):
    s = set()
    while i:
        if i in s: return True
        s.add(i); i = byid[i]['cha'] if i in byid else None
    return False
cy = [d['id'] for d in T if cyc(d['id'])]; chk('S08', 'Không có vòng cha–con', not cy, ', '.join(cy))
# trần nấc thủ lĩnh theo tầng
CAPT = {'C4': 7, 'C3': 15, 'C2': 18, 'C1': 18, 'C0': 18}; over = [f"{d['id']} {d['ten']} ({d['nac_thu_lanh']}>{CAPT[d['tang']]})" for d in T if d['nac_thu_lanh'] and d['nac_thu_lanh'] > CAPT[d['tang']]]
chk('S09', 'Nấc thủ lĩnh không vượt trần tầng (C4 ≤ 7, C3 ≤ 15)', not over, '; '.join(over))
# thủ lĩnh theo bảng quốc gia (Đại Tông Sư) xếp C3
ds = [d['ten'] for d in T if d['tang'] in ('C3', 'C4') and (d['nac_thu_lanh'] or 0) >= 16]
chk('S10', 'Thủ lĩnh Đại Tông Sư (nấc ≥ 16) không xếp C3/C4', not ds, ', '.join(ds))
# chức vụ
nol = [i for i, v in CV.items() if not v['chuc_vu'] or v['chuc_vu'][0]['cap'] != 1]; chk('S11', 'Mọi thế lực có chức vụ thủ lĩnh (cấp 1)', not nol, ', '.join(nol))
nocap = [i for i, v in CV.items() if v['chua_co_nguoi_cam_dau']]; chk('S12', 'Mọi thế lực có người cầm đầu (NPC thật)', not nocap, f'{len(nocap)} thế lực chưa có: ' + ', '.join(nocap), warn=True)
# nút có chủ
nown = [n for n, b in NG['nut'].items() if not b['chu_nut']]; chk('S13', 'Mọi nút có thế lực chi phối (mức 3)', not nown, ', '.join(NODE[n]['ten'] for n in nown), warn=True)
nrng = [n['ten'] for n in B['nut'] if not n.get('bien_do_vo_luc')]; chk('S14', 'Mọi nút có biên độ võ lực gốc', not nrng, f'{len(nrng)} nút thiếu', warn=True)
nz = [z['id'] for z in ZN if z['x'] is None]; chk('S15', 'Mọi vùng yêu thú có vị trí', not nz, ', '.join(nz), warn=True)
# phân bố kiểu dân số
pop = {'dai_chu': 25, 'nam_so': 18, 'thiet_lan': 5, 'sa_da': 6, 'tuyet_son': 3, 'bach_viet': 4, 'dong_doanh': 3.5}; tp = sum(pop.values())
nc = collections.Counter(n['quoc_gia'] for n in B['nut'] if n['quoc_gia'] in pop); tn = sum(nc.values())
dev = {q: round((nc[q] / tn) / (pop[q] / tp), 2) for q in pop}; bad = {q: v for q, v in dev.items() if v > 1.5 or v < 0.67}
chk('S16', 'Số nút mỗi nước tỉ lệ với dân số (lệch ≤ 1,5×)', not bad, 'tỉ số nút/dân số: ' + ', '.join(f'{q} {v}' for q, v in dev.items()), warn=True)
low_nodes = [n for n, b in NG['nut'].items() if b['an_toan_tuong_doi_tu'] and b['an_toan_tuong_doi_tu'] <= 6]
EXTRA = []
for fn in ('dai_chu_khu', 'khu_cac_nuoc'):
    if os.path.exists(D + chr(92) + fn + '.json'):
        X = J(fn); EXTRA += X['khu'] if 'khu' in X else [p for o in X['quoc_gia'].values() for p in o['khu']]
low_pl = [p for p in EXTRA if p['nguon'] == 'sinh_tu_dong' and p.get('an_toan_tuong_doi_tu', 99) <= 6]
low_ct = {NODE[n]['quoc_gia'] for n in low_nodes} | {('dai_chu' if p['id'].startswith('PL-DC') else {'NS': 'nam_so', 'TL': 'thiet_lan', 'SD': 'sa_da', 'TS': 'tuyet_son', 'BV': 'bach_viet', 'DD': 'dong_doanh'}[p['id'].split('-')[1]]) for p in low_pl}
chk('S17', 'Có khu cho nấc thấp (an toàn tương đối từ ≤ nấc 6) ở mỗi nước', all(q in low_ct for q in pop), f'{len(low_nodes)} nút + {len(low_pl)} khu sinh thêm; nước có: ' + ', '.join(sorted(low_ct)))
lvl = [r for r in NG['nut_theo_nac'] if r['nac'] <= 5]; mx = max(r['tuong_doi_an_toan'] for r in lvl)
mx2 = max(sum(1 for p in EXTRA if p['nguon'] == 'sinh_tu_dong' and p.get('an_toan_tuong_doi_tu', 99) <= r['nac']) + r['tuong_doi_an_toan'] for r in lvl); tot = len(NODE) + sum(1 for p in EXTRA if p['nguon'] == 'sinh_tu_dong')
chk('S18', 'Ở nấc ≤ 5 có ≥ 25% nút/khu tương đối an toàn', mx2 >= 0.25 * tot, f'tối đa {mx2}/{tot} (nút {mx}/{len(NODE)} chưa tính khu sinh thêm)')
late = [r for r in NG['nut_theo_nac'] if r['nac'] >= 16]; chk('S19', 'Ở nấc ≥ 16 vẫn còn nút nguy hiểm (không bị "bỏ phí")', any(r['nguy_hiem'] + r['chet_nhanh'] > 0 for r in late), 'nấc 18: ' + str([r for r in late if r['nac'] == 18][0]['tuong_doi_an_toan']) + '/48 an toàn', warn=True)
owners = collections.Counter();
for n in NODE:
    t = [v['tang'] for v in SC.values() if v['nut'].get(n) == 3]; owners[min(t) if t else 'khong'] += 1
chk('S20', 'Có nút do thế lực nhỏ (C3/C4) làm chủ ≥ 30% (lớp thấp của "dân số")', (owners['C3'] + owners['C4']) / len(NODE) >= 0.3, 'chủ nút theo tầng: ' + ', '.join(f'{k} {v}' for k, v in sorted(owners.items())), warn=True)
# mẫu chức vụ
fams = {d['linh_vuc'] for d in T}; mau = J('chuc_vu_mau'); miss = [f for f in fams if f not in mau['mau'] and f != 'quan_phu']
chk('S21', 'Mọi lĩnh vực có bộ chức vụ', not miss, ', '.join(miss))
# quan hệ ngoại lệ trỏ id tồn tại
QH = J('quan_he'); badq = [e for e in QH['ngoai_le_chot'] if e['a'] not in byid or e['b'] not in byid]; chk('S22', 'Ngoại lệ quan hệ trỏ tới thế lực tồn tại', not badq, str(len(badq)))
# thế lực động: loại bộ chức vụ, tên không trùng
SK = J('su_kien_ca_co')['su_kien']; kb = {k for s in SK for k in s['kieu_bang']}; known = {'tho_phi', 'thuy_tac', 'sat_thu_luc_lam', 'linh_danh_thue', 'lang_nhan', 'tan_du_mon_phai'}
chk('S23', 'Sự kiện cái cớ chỉ dùng kiểu băng đã khai báo', kb <= known, ', '.join(kb - known))
TN = J('ten_the_luc_dong'); allsamp = [n for v in TN['mau_6_ten_moi_loai'].values() for n in v]; ex = set(names) | {c for d in T for c in d['ten_cu']}
chk('S24', 'Tên mẫu thế lực động không trùng thế lực cố định', not (set(allsamp) & ex))
# trận nấc: chức vụ vượt thủ lĩnh
viol = []
for i, v in CV.items():
    if v['tang'] == 'C0': continue
    L = v['nac_thu_lanh']
    for p in v['chuc_vu']:
        if p['cap'] > 1 and p['nac'][1] > L + 1: viol.append(f"{i} {p['ten']}")
chk('S25', 'Chức vụ dưới thủ lĩnh không vượt thủ lĩnh quá 1 nấc (trừ C0)', not viol, ', '.join(viol[:6]))
# chain chạy được: tập tin đầu ra tồn tại
need = ['the_luc', 'ban_do', 'pham_vi', 'quan_he', 'chuc_vu_the_luc', 'vung_yeu_thu', 'nguong_nguy_hiem', 'su_kien_ca_co', 'ten_the_luc_dong', 'the_luc_dong_quy_tac']; miss = [n for n in need if not os.path.exists(f'{D}\\{n}.json')]
chk('S26', 'Đủ file dữ liệu đầu ra của chuỗi script', not miss, ', '.join(miss))
# ---- Đại Dực thử nghiệm (nếu có) ----
if os.path.exists(D + r'\dai_chu_khu.json'):
    DC = J('dai_chu_khu'); pl = DC['khu']; cnt = collections.Counter(p['dia_tang'] for p in pl); Qd = J('dia_tang')['chi_tieu_so_khu']['dai_chu']
    chk('S27', 'Đại Dực: số khu T2/T3/T4 đạt chỉ tiêu dân số (±20%)', all(abs(cnt[t] - Qd[t]) <= 0.2 * Qd[t] for t in ('T2', 'T3', 'T4')), f"có T2 {cnt['T2']}/{Qd['T2']}, T3 {cnt['T3']}/{Qd['T3']}, T4 {cnt['T4']}/{Qd['T4']}")
    nochu = [p['id'] for p in pl if p['dia_tang'] in ('T3', 'T4') and not p.get('chu_khu')]; chk('S28', 'Đại Dực: mọi khu T3/T4 có chủ khu', not nochu, str(len(nochu)))
    CAPN = J('dia_tang')['tran_nac_cuc_bo']; CAPP = J('dia_tang')['tran_nac_phan_da']; over = [b['ten'] for b in DC['chi_da'] if b['nac_da_chu'] > CAPP[b['dia_tang']]]; over += [c['ten'] for c in DC['the_luc_dia_phuong'] if c['nac_thu_linh'] > CAPN[c['dia_tang']]]
    chk('S29', 'Đại Dực: nấc đà chủ / chủ khu không vượt trần cục bộ theo địa tầng', not over, '; '.join(over[:4]))
    lowd = [p for p in pl if p['dia_tang'] in ('T3', 'T4') and p.get('an_toan_tuong_doi_tu', 99) <= 6]; chk('S30', 'Đại Dực: ≥ 25% khu tương đối an toàn từ nấc ≤ 6', len(lowd) >= 0.25 * len(pl), f'{len(lowd)}/{len(pl)} khu')
    nm = [c['ten'] for c in DC['the_luc_dia_phuong']]; allnames = names + [p['ten'] for p in pl]; dupn = [k for k, v in collections.Counter(nm + allnames).items() if v > 1 and k in nm]
    chk('S31', 'Đại Dực: tên thế lực địa phương không trùng', not dupn, ', '.join(dupn[:4]))
    PWN = {c['id']: c['nac_thu_linh'] for c in DC['the_luc_dia_phuong']}; PLX = {p['id']: p for p in pl}; bd = collections.defaultdict(list)
    for b in DC['chi_da']: bd[b['khu']].append(b['nac_da_chu'])
    dom = [k for k, v in bd.items() if k in PLX and PLX[k].get('chu_khu') in PWN and max(v) > PWN[PLX[k]['chu_khu']]]
    chk('S32', 'Đại Dực: chi đà không mạnh hơn chủ khu ở > 25% khu có chi đà', len(dom) <= 0.25 * max(1, len(bd)), f'{len(dom)}/{len(bd)} khu')
    hh = collections.Counter(p.get('an_toan_tuong_doi_tu') for p in pl if p['nguon'] == 'sinh_tu_dong'); tot_h = sum(hh.values()); mid = {k: v for k, v in hh.items() if k >= 3}; top = max(mid.values()) / tot_h
    chk('S33', 'Đại Dực: ở nấc ≥ 3 không có nấc nào chứa > 25% số khu (dồn ở nấc 1–2 là chủ ý: hình tháp)', top <= 0.25, f'nấc ≥ 3 đông nhất chiếm {int(top * 100)}%; nấc 1–2 chiếm {int(100 * (hh.get(1, 0) + hh.get(2, 0)) / tot_h)}%')
# ---- cân bằng cao tầng giữa các nước ----
CVT = J('chuc_vu_the_luc')['the_luc']; dts = collections.Counter()
for i, v in CVT.items():
    d = byid[i]
    if d['tang'] == 'C1' and not d.get('dts_quoc_gia'): continue
    L0 = d['nac_thu_lanh'] or 0
    if (d['tang'] in ('C2', 'C3') or d.get('dts_quoc_gia')) and L0 >= 16: dts[d['quoc_gia']] += 1
    if d['tang'] == 'C0':
        if L0 >= 16: dts[d['quoc_gia']] += 1
        for p in v['chuc_vu']:
            if p['cap'] in (2, 3) and p['nac'][0] >= 16 and not p.get('trung_voi'): dts[d['quoc_gia']] += 1
okd = all(3 <= dts[q] <= (5 if q == 'dai_chu' else 4) for q in pop)
chk('S34', 'Mỗi nước 3–4 Đại Tông Sư quốc gia (Đại Dực ≤ 5); không tính 2 lần chức vụ trùng người', okd, ', '.join(f'{q} {dts[q]}' for q in pop))
c1h = collections.Counter(d['quoc_gia'] for d in T if d['tang'] == 'C1'); chk('S35', 'Mỗi nước đặt nhà 1–2 tổ chức xuyên quốc (C1)', all(1 <= c1h[q] <= 2 for q in pop), ', '.join(f'{q} {c1h[q]}' for q in pop))
if os.path.exists(D + r'\dai_chu_dai_kiep.json'):
    DK = J('dai_chu_dai_kiep'); n = DK['n_ngay']; sch = DK['lich_thon_tinh']; PLD = {p['id']: p for p in J('dai_chu_khu')['khu']}
    badd = [s_['khu'] for s_ in sch if not (0 <= s_['ngay_bi_thon_tinh'] <= n)]; chk('S36', 'Đại kiếp Đại Dực: mọi ngày thôn tính nằm trong [0, n]', not badd, ', '.join(badd))
    badp = [k for k in DK['bao_ve'] if k not in PLD]; chk('S37', 'Đại kiếp Đại Dực: khu được bảo vệ tồn tại', not badp, ', '.join(badp))
    hid = DK['an_the_cao_nhan']; extra = sum(1 for h in hid if h['tinh_vao_dts_quoc_gia']); chk('S38', 'Đại kiếp Đại Dực: ẩn thế tính vào Đại Tông Sư không làm Đại Dực vượt 5', dts['dai_chu'] + extra <= 5, f"Đại Dực {dts['dai_chu']} + ẩn thế {extra}")
    chk('S39', 'Đại kiếp Đại Dực: ẩn thế còn lại ≤ nấc 15; công pháp mỗi người duy nhất', all(h['nac'] <= 15 for h in hid if not h['tinh_vao_dts_quoc_gia']) and len({h['cong_phap_ten'] for h in hid}) == len(hid), '')
    prev = [s_ for s_ in sch if s_['bao_ve'] is None and s_['ngay_bi_thon_tinh'] < DK['pha'][2]['tu']]; chk('S40', 'Đại kiếp Đại Dực: không khu nào bị thôn tính trước pha P2 (huyết tẩy)', not prev, str(len(prev)))
if os.path.exists(D + r'\dai_cuc_phe.json'):
    PH = J('dai_cuc_phe'); need = [d['id'] for d in T if d['quoc_gia'] == 'dai_chu' or d['tang'] == 'C1']; miss = [i for i in need if i not in PH['phan_phe_dai_chu']]
    chk('S41', 'Đại kiếp: mọi thế lực Đại Dực và mọi C1 có phe', not miss, ', '.join(miss)); chk('S42', 'Đại kiếp: 7 nước đều có thái độ và đủ 4 kiểu', len(PH['thai_do_nuoc']) == 7 and {v['thai_do'] for v in PH['thai_do_nuoc'].values()} >= {'noi_chien', 'khong_quan_tam', 'thuan_phan_tu_chan', 'quy_thuan'}, '')
    kc = collections.Counter(x['ket_cuc'] for x in J('dai_chu_dai_kiep')['lich_thon_tinh']); chk('S43', 'Đại kiếp Đại Dực: đủ 3 kiểu kết cục thôn tính (diệt / đổi chủ / thành ổ)', all(kc[k] > 0 for k in ('bi_diet', 'doi_chu', 'thanh_o')), str(dict(kc)))
if os.path.exists(D + r'\dai_cuc_phe.json'):
    PH2 = J('dai_cuc_phe'); bz = {z['id'] for z in ZN}; sch_ids = {x['khu'] for x in J('dai_chu_dai_kiep')['lich_thon_tinh']}
    chk('S44', 'Hung thú ngoài đại cục: không có phe, vùng yêu thú không nằm trong lịch thôn tính', PH2['hung_thu']['tham_gia_dai_cuc'] is False and not (bz & sch_ids), '')
c = collections.Counter(r[2] for r in res)
L = [f'# Kết quả kiểm tra tĩnh (tự động, {datetime.date.today()})', '', f'Sinh bởi `tools/anh/t142_world_checks.py`; ghi đè mỗi lần chạy. **PASS {c["PASS"]} · WARN {c["WARN"]} · FAIL {c["FAIL"]}**. WARN = dữ liệu còn thiếu hoặc cần quyết; FAIL = lỗi nhất quán hoặc không đạt mục tiêu thiết kế.', '', '| Mã | Kiểm tra | Kết quả | Chi tiết |', '|---|---|---|---|']
for i, t, s, d in res: L.append(f"| {i} | {t} | **{s}** | {d} |")
open(G + r'\12a-ket-qua-kiem-tra-tu-dong.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(dict(c)); [print(i, s, t, '|', d[:140]) for i, t, s, d in res if s != 'PASS']
