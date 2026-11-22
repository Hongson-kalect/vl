"""Phân phe đại cục cho TẤT CẢ 99 thế lực (người dùng chốt: phe theo thế lực, không theo từng NPC).
Giữ nguyên 35 thế lực Đại Chu đã phân ở t147 (dai_cuc_phe.json); 64 thế lực còn lại phân theo THÁI ĐỘ NƯỚC (đã duyệt) và khối phe + lĩnh vực + ngoại lệ đã nêu ở 17.
Ra: phe_the_luc_99.json, 17a-phan-phe-99-the-luc.md.  Seed cố định.  Đề xuất, chưa duyệt."""
import json, random, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
TL = J('the_luc'); OLD = J('dai_cuc_phe')['phan_phe_dai_chu']; rng = random.Random(155)
QN = {'dai_chu': 'Đại Chu', 'nam_so': 'Nam Sở', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Bách Việt', 'dong_doanh': 'Đông Doanh', 'vung_dem': 'Vùng đệm'}
PN = {'phan_thien': 'Phản Thiên', 'tuan_chi_thi': 'Theo chỉ thị', 'trung_lap': 'Trung lập', 'chia_re': 'Chia rẽ'}
KHOI = {'chanh_phai': (0.55, 0.15, 0.30), 'hac_dao': (0.25, 0.55, 0.20), 'bi_truyen': (0.30, 0.40, 0.30), 'thuong_dich_vu': (0.20, 0.30, 0.50), 'trieu_dinh': (0.30, 0.50, 0.20)}
# thiên hướng theo thái độ nước (phản thiên, theo chỉ thị, trung lập): nhân với trọng số khối rồi chuẩn hoá
BIAS = {'thiet_lan': (4.0, 0.25, 0.5), 'sa_da': (0.4, 2.5, 0.6), 'dong_doanh': (0.4, 2.5, 0.6), 'nam_so': (0.5, 0.4, 3.0), 'tuyet_son': (0.5, 0.25, 3.5), 'vung_dem': (0.3, 0.3, 4.0)}
STANCE = {'dai_chu': 'noi_chien', 'bach_viet': 'noi_chien', 'nam_so': 'khong_quan_tam', 'tuyet_son': 'khong_quan_tam', 'thiet_lan': 'thuan_phan', 'sa_da': 'quy_thuan', 'dong_doanh': 'quy_thuan', 'vung_dem': 'vung_dem'}
# thế lực chỉ định theo ngoại lệ đã duyệt ở 17 (khớp theo tên)
FIX = [('Kim Luân', 'phan_thien', None, 'nước quy thuận có ngoại lệ: Kim Luân Đại Thừa Tự có thể phản', None),
       ('Băng Phách Cung', 'trung_lap', None, 'Tuyết Sơn ngoài cuộc, **xuất thế ở P3 và theo Phản Thiên**', 'P3→phan_thien'),
       ('Vạn Phật Tự', 'trung_lap', None, 'Tuyết Sơn ngoài cuộc, **xuất thế ở P3 và theo Phản Thiên**', 'P3→phan_thien')]
res = {}; src = {}
for d in TL:
    fid = d['id']; q = d['quoc_gia']
    if fid in OLD:
        o = OLD[fid]; res[fid] = {'phe': o['phe'], 'dong_co': o.get('dong_co'), 'ly_do': o['ly_do'], 'doi_phe': o.get('lat_phe_o_ngay') and f"ngày {o['lat_phe_o_ngay']}→tuan_chi_thi", 'nguon': 'dai_chu_thu_nghiem'}; continue
    hit = next((f for f in FIX if f[0] in d['ten']), None)
    if hit: res[fid] = {'phe': hit[1], 'dong_co': hit[2], 'ly_do': hit[3], 'doi_phe': hit[4], 'nguon': 'chi_dinh'}; continue
    kh = KHOI.get(d['phe'], (0.3, 0.4, 0.3)); lv = d['linh_vuc']
    if q == 'bach_viet' and d['tang'] != 'C0':   # nội chiến: bản tộc chống giáo phái
        if lv in ('doc_co_vu', 'ma_giao_sat_thu', 'sat_thu_mat_dao') or d['phe'] == 'hac_dao': w = (0.15, 0.75, 0.10)
        elif lv in ('man_toc', 'ngu_thu', 'dan_duoc', 'kiem_dao_phai', 'hao_toc_khai_mo') or d['phe'] == 'chanh_phai': w = (0.70, 0.10, 0.20)
        else: w = (0.30, 0.25, 0.45)
        ph = rng.choices(['phan_thien', 'tuan_chi_thi', 'trung_lap'], weights=w)[0]; why = 'Bách Việt nội chiến: bản tộc/chính phái chống, giáo phái/hắc đạo theo chỉ thị (sinh tự động)'
    elif q == 'dong_doanh' and lv == 'hai_tac_thuy_phi':   # hải tặc tách ra phản hoặc tự lập
        ph = rng.choice(['phan_thien', 'trung_lap']); why = 'Đông Doanh quy thuận nhưng hải tặc tách ra phản hoặc tự lập'
    elif d['tang'] == 'C0':   # cơ quan thể chế của nước theo thái độ nước
        ph = {'thiet_lan': 'phan_thien', 'sa_da': 'tuan_chi_thi', 'dong_doanh': 'tuan_chi_thi', 'nam_so': 'trung_lap', 'tuyet_son': 'trung_lap', 'bach_viet': 'chia_re', 'vung_dem': 'trung_lap'}.get(q, 'trung_lap'); why = f'cơ quan thể chế theo thái độ nước ({STANCE.get(q)})'
    else:
        b = BIAS.get(q, (1, 1, 1)); w = [kh[i] * b[i] for i in range(3)]; ph = rng.choices(['phan_thien', 'tuan_chi_thi', 'trung_lap'], weights=w)[0]; why = f'theo thái độ nước ({STANCE.get(q)}) và khối {d["phe_ten"]} (sinh tự động)'
    dc = ('huyet_te_tu_cuong' if d['phe'] == 'hac_dao' else 'tay_sai') if ph == 'tuan_chi_thi' else None
    res[fid] = {'phe': ph, 'dong_co': dc, 'ly_do': why, 'doi_phe': None, 'nguon': 'sinh_tu_dong'}
assert len(res) == len(TL) == 99
byq = collections.defaultdict(collections.Counter)
for d in TL: byq[d['quoc_gia']][res[d['id']]['phe']] += 1
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'ghi_chu': 'Phe theo THẾ LỰC (người dùng chốt: không phân theo từng NPC). 35 thế lực Đại Chu giữ nguyên từ t147. NPC theo phe thế lực; NPC của thế lực chia_re chọn phe theo tag/tính cách.', 'the_luc': {d['id']: {'ten': d['ten'], 'tang': d['tang'], 'quoc_gia': d['quoc_gia'], **res[d['id']]} for d in TL}}, open(D + r'\phe_the_luc_99.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
tot = collections.Counter(v['phe'] for v in res.values()); nsrc = collections.Counter(v['nguon'] for v in res.values())
L = ['# Phân phe đại cục cho 99 thế lực (sinh bởi t155_phe_99_the_luc.py; người dùng chốt phe theo thế lực)', '', '> **Đã chấp nhận phe sinh tự động cho các thế lực (2026-11-19).** Phe theo **thế lực**, không theo từng NPC (người dùng cân nhắc rồi bỏ vì quá nhiều). NPC theo phe thế lực của mình; NPC của thế lực **chia rẽ** chọn phe theo tag và tính cách. 35 thế lực Đại Chu giữ từ `17`; 64 thế lực còn lại sinh theo thái độ nước (đã duyệt) và khối phe. Dữ liệu: `du_lieu/phe_the_luc_99.json`.', '',
     f"Tổng: Phản Thiên **{tot['phan_thien']}**, Theo chỉ thị **{tot['tuan_chi_thi']}**, Trung lập **{tot['trung_lap']}**, Chia rẽ **{tot['chia_re']}** (nguồn: Đại Chu thử nghiệm {nsrc['dai_chu_thu_nghiem']}, chỉ định {nsrc['chi_dinh']}, sinh tự động {nsrc['sinh_tu_dong']}).", '',
     '## 1. Theo nước', '', '| Nước | Thái độ | Số thế lực | Phản Thiên | Theo chỉ thị | Trung lập | Chia rẽ |', '|---|---|---|---|---|---|---|']
for q in QN:
    if q in byq: c = byq[q]; L.append(f"| {QN[q]} | {STANCE[q]} | {sum(c.values())} | {c['phan_thien']} | {c['tuan_chi_thi']} | {c['trung_lap']} | {c['chia_re']} |")
L += ['', '## 2. Quy tắc phân (sinh tự động)', '', '- **Thiết Lân (thuần phản):** đa số Phản Thiên; thiểu số bị mua chuộc (theo chỉ thị) hoặc trung lập.', '- **Sa Đà, Đông Doanh (quy thuận):** đa số theo chỉ thị; ngoại lệ: Kim Luân Đại Thừa Tự phản; hải tặc Đông Doanh phản hoặc tự lập.', '- **Nam Sở, Tuyết Sơn (ngoài cuộc):** đa số trung lập; **Băng Phách Cung và Vạn Phật Tự** (Tuyết Sơn) **lật sang Phản Thiên ở pha P3**.', '- **Bách Việt (nội chiến):** bản tộc/chính phái chống, giáo phái/hắc đạo theo chỉ thị.', '- **Cơ quan thể chế (C0)** theo thái độ nước; Bách Việt chia rẽ.', '- **Động cơ:** hắc đạo theo chỉ thị → huyết tẩy tự cường; còn lại → tay sai.', '',
      '## 3. Danh sách (trừ Đại Chu, đã ở `17`)', '', '| Thế lực | Nước | Tầng | Phe | Động cơ | Đổi phe | Nguồn |', '|---|---|---|---|---|---|---|']
for d in sorted(TL, key=lambda d: (d['quoc_gia'], d['tang'], d['id'])):
    if d['quoc_gia'] == 'dai_chu': continue
    r = res[d['id']]; L.append(f"| {d['ten']} | {QN[d['quoc_gia']]} | {d['tang']} | {PN[r['phe']]} | {r['dong_co'] or '—'} | {r['doi_phe'] or '—'} | {r['nguon']} |")
L += ['', '## 4. Việc cần quyết', '1. ~~Chấp nhận phe sinh tự động~~ → **đã chấp nhận**; người dùng có thể chỉnh lẻ từng thế lực chủ chốt sau.', '2. Thế lực **chia rẽ**: NPC chọn phe theo tag/tính cách thế nào (đề xuất: theo `trung_thanh`, `hai_long`, `cuong_tin`, `vi_tha`, `tan_bao` và cấp bậc).', '']
open(G + r'\17a-phan-phe-99-the-luc.md', 'w', encoding='utf-8').write('\n'.join(L))
print(dict(tot), dict(nsrc)); [print(q, dict(c)) for q, c in byq.items()]
