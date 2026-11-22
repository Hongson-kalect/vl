"""Mô hình địa tầng (T1–T4) + phân đà: chỉ tiêu số khu theo dân số, phân loại 48 nút hiện có, sinh phân đà cho 99 thế lực, quy tắc lan thù/gia nhập, đề xuất giảm cấp.
Vào: du_lieu/the_luc.json, ban_do.json, pham_vi.json, phan_bo_the_luc.json, chuc_vu_the_luc.json.  Ra: dia_tang.json, phan_da.json, 13-dia-tang-phan-da.md.  Số liệu THAM KHẢO.
Không sửa the_luc.json: các đề xuất giảm cấp chỉ nằm trong tài liệu, chờ duyệt."""
import json, collections, statistics, math
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
T = J('the_luc'); B = J('ban_do'); SC = J('pham_vi'); CV = J('chuc_vu_the_luc')['the_luc']; PB = {p['the_luc']: p for p in J('phan_bo_the_luc')}
byid = {d['id']: d for d in T}; NODE = {n['id']: n for n in B['nut']}
QN = {'dai_chu': 'Đại Chu', 'nam_so': 'Nam Sở', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Bách Việt', 'dong_doanh': 'Đông Doanh'}
POP = {'dai_chu': 25, 'nam_so': 18, 'thiet_lan': 5, 'sa_da': 6, 'tuyet_son': 3, 'bach_viet': 4, 'dong_doanh': 3.5}
# ---------- mô hình địa tầng ----------
TIER = {'T1': {'ten': 'Trung tâm', 'vi_du': 'kinh thành, thánh địa, đại tông môn', 'chu_nut_nac': [14, 18], 'dan_so': 0.10},
        'T2': {'ten': 'Thành', 'vi_du': 'thành lớn, tông môn, đại gia tộc', 'chu_nut_nac': [10, 15], 'dan_so': 0.25},
        'T3': {'ten': 'Trấn', 'vi_du': 'thị trấn, môn phái/gia tộc phụ thuộc tông môn', 'chu_nut_nac': [6, 11], 'dan_so': 0.30},
        'T4': {'ten': 'Thôn', 'vi_du': 'làng, nhóm nhỏ, tiểu gia tộc', 'chu_nut_nac': [2, 7], 'dan_so': 0.35}}
def quota(p): return {'T1': max(1, round(p / 8)), 'T2': max(3, round(p * 0.32)), 'T3': max(8, round(p * 1.0)), 'T4': max(30, round(p * 4))}
Q = {q: quota(POP[q]) for q in POP}   # lý thuyết (tháp dân số đầy đủ)
def quota_game(p): return {'T1': max(1, round(p / 8)), 'T2': max(3, round(p * 0.32)), 'T3': max(4, round(p * 0.5)), 'T4': max(8, round(p * 1.2))}   # trong game: chỉ khu CÓ TÊN, có ý nghĩa; phần còn lại là thôn ẩn sinh khi cần
QG = {q: quota_game(POP[q]) for q in POP}
# phân loại 48 nút hiện có
CAPS = {'NODE_01', 'NODE_08', 'NODE_14', 'NODE_19', 'NODE_24', 'NODE_29', 'NODE_34'}
GREAT = {'NODE_04', 'NODE_05', 'NODE_11', 'NODE_26', 'NODE_27', 'NODE_32', 'NODE_36'}   # thánh địa / đại tông môn
cls = {}
for n, v in NODE.items():
    if n in CAPS or n in GREAT: cls[n] = 'T1'
    elif v['loai'].startswith('Căn') or n == 'NODE_39': cls[n] = 'KDB'   # khu đặc biệt: căn cứ ngầm, hoang dã, nguy hiểm ("thành phố nguy hiểm")
    else: cls[n] = 'T2'
cc = collections.defaultdict(collections.Counter)
for n, c in cls.items(): cc[NODE[n]['quoc_gia']][c] += 1
# ---------- hợp địa: lĩnh vực × địa tầng ----------
FIT = {'kiem_dao_phai': (1.2, 1.0, .7, .4), 'dao_mon': (1.2, 1.0, .7, .4), 'phat_mon': (1.2, 1.0, .8, .5), 'ma_giao_sat_thu': (.5, .8, 1.0, .8), 'sat_thu_mat_dao': (.3, .7, 1.0, .9), 'hai_tac_thuy_phi': (.3, .8, 1.0, .9), 'tho_phi': (.1, .3, .8, 1.0), 'thuong_tai_chinh': (1.1, 1.2, .8, .4), 'tieu_cuc': (1.0, 1.2, .9, .5),
       'dan_duoc': (1.0, 1.0, .8, .6), 'doc_co_vu': (.4, .6, .9, 1.1), 'co_quan': (1.0, 1.0, .6, .3), 'ngu_thu': (.4, .6, .9, 1.1), 'man_toc': (.5, .7, 1.0, 1.1), 'tinh_bao': (1.2, 1.0, .8, .5), 'linh_danh_thue': (.8, 1.0, 1.0, .6), 'khat_cai_bang': (1.0, 1.0, 1.1, 1.2),
       'ren_binh_khi': (.9, 1.0, .9, .6), 'hao_toc_khai_mo': (.6, .9, 1.0, .8), 'quan_phu': (1.2, 1.0, .6, .3)}
FIT_DEF = (.8, .9, .9, .8); IDX = {'T1': 0, 'T2': 1, 'T3': 2, 'T4': 3}; WT = {'T1': 1.0, 'T2': 0.7, 'T3': 0.4, 'T4': 0.15, 'KDB': 0.5}
CAPN = {'T1': 18, 'T2': 15, 'T3': 11, 'T4': 7, 'KDB': 15}   # trần nấc của CHỦ KHU / thế lực địa phương
CAPP = {'T1': 18, 'T2': 13, 'T3': 9, 'T4': 5, 'KDB': 13}   # trần nấc của đà chủ phân đà (thấp hơn chủ khu: phân đà không áp đảo khu nhỏ)   # trần nấc cục bộ theo địa tầng: phân đà của tổ chức lớn ở thôn vẫn bị trần 7
RANKS = {'tong_dan': ('Tổng đàn / Bản doanh', 0), 'T1': ('Phân đà lớn', 3), 'T2': ('Phân đà', 5), 'KDB': ('Cứ điểm', 5), 'T3': ('Chi đà', 7), 'T4': ('Điểm liên lạc', 9)}
adj = collections.defaultdict(set)
for e in B['canh']: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
def hops(s):
    d = {s: 0}; q = [s]
    for x in q:
        for y in adj[x]:
            if y not in d: d[y] = d[x] + 1; q.append(y)
    return d
H = {n: hops(n) for n in NODE}
ORD = {'tong_dan': 0, 'T1': 1, 'T2': 2, 'KDB': 2, 'T3': 3, 'T4': 4}
PD = {}; stats = collections.defaultdict(list)
for d in T:
    lv = SC[d['id']]['nut']; homes = [x for x in [PB[d['id']]['nut_chinh']] + PB[d['id']]['nut_phu'] if x]; L = CV[d['id']]['nac_thu_lanh']; fit = FIT.get(d['linh_vuc'], FIT_DEF)
    br = []
    for n, v in lv.items():
        if v < 2: continue
        home = n in homes and v == 3
        rk = 'tong_dan' if home else cls[n]
        w = WT[cls[n]] * (1 if v == 3 else 0.5) * (2.0 if home else 1.0)   # sức mạnh chỉ phụ thuộc địa tầng: phân đà ở T1 luôn mạnh hơn ở T4
        br.append({'nut': n, 'dia_tang': cls[n], 'hang': rk, 'ten_hang': RANKS[rk][0], 'muc': v, 'w': w, 'nac_da_chu': max(1, min(L - RANKS[rk][1], CAPP[cls[n]]))})
    tw = sum(b['w'] for b in br) or 1
    for b in br:
        b['ty_le_quan_so'] = round(b['w'] / tw, 3); b['uoc_tinh'] = int(d['quan_so'] * b['w'] / tw) if d['quan_so'] else None; del b['w']
    for b in br:   # cha = phân đà cao hơn gần nhất (số bước bản đồ nhỏ nhất)
        higher = [c for c in br if ORD[c['hang']] < ORD[b['hang']]]
        b['cha_phan_da'] = min(higher, key=lambda c: H[b['nut']].get(c['nut'], 99))['nut'] if higher else None
    PD[d['id']] = {'ten': d['ten'], 'tang': d['tang'], 'phan_da': sorted(br, key=lambda b: (ORD[b['hang']], b['nut']))}
    stats[d['tang']].append(len(br))
tot_br = sum(len(v['phan_da']) for v in PD.values())
# ---------- đề xuất giảm cấp (theo quy tắc, chỉ đề xuất) ----------
DEM = []
for d in T:
    nct = len({PB[d['id']]['nut_chinh']} | set(PB[d['id']]['nut_phu']))
    ncountry = 1 + len(d['quoc_gia_phu'])
    if d['tang'] == 'C1' and ncountry < 3: DEM.append((d['id'], d['ten'], 'C1', 'C2', f'chỉ hoạt động ở {ncountry} nước (C1 cần ≥ 3 nước)'))
    if d['tang'] == 'C2' and d['quan_so'] and d['quan_so'] < 1000 and (d['nac_thu_lanh'] or 0) < 16: DEM.append((d['id'], d['ten'], 'C2', 'C3', f"quân số {d['quan_so']} < 1000 và thủ lĩnh nấc {d['nac_thu_lanh']} < 16"))
# ---------- lan thù theo phân đà, gia nhập ----------
SPREAD = {'len_phan_da_cha_moi_buoc': 0.5, 'xuong_phan_da_con': 0.7, 'phan_da_anh_em_cung_cha': 0.2, 'phan_da_khac_nuoc_cung_the_luc': 0.05, 'diem_the_luc': 'max(điểm các phân đà) + 0,3 × tổng điểm còn lại (trần = 2× phân đà cao nhất)', 'diem_phan_da_dia_phuong': '1,0 × điểm trực tiếp; các phân đà khác nhận phần lan theo hệ số trên'}
JOIN = {'T4': {'ten': 'Điểm liên lạc', 'nac_toi_thieu': 1, 'dieu_kien': 'quen biết 1 thành viên'}, 'T3': {'ten': 'Chi đà', 'nac_toi_thieu': 3, 'dieu_kien': 'thử thách nhỏ hoặc người giới thiệu'}, 'KDB': {'ten': 'Cứ điểm', 'nac_toi_thieu': 4, 'dieu_kien': 'người giới thiệu cùng nghề'}, 'T2': {'ten': 'Phân đà', 'nac_toi_thieu': 5, 'dieu_kien': 'thành tích + giới thiệu'}, 'T1': {'ten': 'Phân đà lớn', 'nac_toi_thieu': 7, 'dieu_kien': 'thành tích lớn hoặc thư tiến cử của phân đà cấp dưới'}, 'tong_dan': {'ten': 'Tổng đàn', 'nac_toi_thieu': 9, 'dieu_kien': 'thăng điều hoặc mời'}, 'thang_dieu': 'đang là thành viên một phân đà: xin lên phân đà bậc trên chỉ cần 70% nấc yêu cầu và không cần giới thiệu nếu đủ thành tích; xin thẳng vào phân đà lớn mà không qua bậc dưới: phải đủ nấc và có thư tiến cử'}
json.dump({'trang_thai': 'de_xuat_2026-11-19', 'so_lieu_tham_khao': True, 'dia_tang': TIER, 'chi_tieu_so_khu': QG, 'chi_tieu_ly_thuyet': Q, 'chi_tieu_ghi_chu': 'chi_tieu_so_khu = số khu CÓ TÊN trong game (T3 ≈ 0,5×dân, T4 ≈ 1,2×dân, tối thiểu 4/8); chi_tieu_ly_thuyet = tháp dân số đầy đủ, phần chênh là thôn ẩn (không tên, sinh theo phạm vi ảnh hưởng khi người chơi đến)', 'phan_loai_nut_hien_co': cls, 'hop_dia_y_nghia': 'KHÔNG ảnh hưởng sức mạnh. Chỉ là xác suất/độ dày hiện diện của nghề ở từng địa tầng (dùng khi phân bổ chi đà/điểm liên lạc).', 'tran_nac_cuc_bo': CAPN, 'tran_nac_phan_da': CAPP, 'hop_dia': {'cot': ['T1', 'T2', 'T3', 'T4'], 'bang': {k: list(v) for k, v in FIT.items()}, 'mac_dinh': list(FIT_DEF)}, 'trong_so_phan_dà'.replace('à', 'a'): WT, 'hang_phan_da': {k: {'ten': v[0], 'nac_thap_hon_thu_linh': v[1]} for k, v in RANKS.items()}, 'lan_thu': SPREAD, 'gia_nhap': JOIN, 'de_xuat_giam_cap': [dict(id=a, ten=b, tu=c, xuong=e, ly_do=f) for a, b, c, e, f in DEM]}, open(D + r'\dia_tang.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'sinh_tu_dong_tu_pham_vi_2026-11-19', 'ghi_chu': 'Chỉ có phân đà ở nút hiện có (T1/T2/KDB). Chưa có T3/T4 vì chưa có khu cấp thấp. uoc_tinh = quân số × tỉ lệ (None nếu thế lực chưa có quân số).', 'the_luc': PD}, open(D + r'\phan_da.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------- tài liệu ----------
sm = lambda t: (min(stats[t]), int(statistics.mean(stats[t])), max(stats[t]))
L = ['# Địa tầng, thế lực nhiều tầng và phân đà (sinh bởi t143_place_tiers_branches.py)', '', '> **Đề xuất, số liệu tham khảo.** Dữ liệu: `du_lieu/dia_tang.json`, `du_lieu/phan_da.json`. Không sửa `the_luc.json`; các đề xuất giảm cấp chờ bạn duyệt.', '',
     '## 1. Mô hình bạn đưa ra, chuẩn hoá', '', '| Địa tầng | Tên | Ví dụ | Nấc "chủ nút" điển hình | Tỉ lệ dân (tham khảo) |', '|---|---|---|---|---|']
for k, v in TIER.items(): L.append(f"| {k} | {v['ten']} | {v['vi_du']} | {v['chu_nut_nac'][0]}–{v['chu_nut_nac'][1]} | {int(v['dan_so'] * 100)}% |")
L += ['', '- Thêm loại **KDB (khu đặc biệt)**: căn cứ ngầm, hắc thị, cấm địa, thành trì nguy hiểm: tập trung sức mạnh như "thành phố" nhưng không thuộc cấp dân cư thường (theo ý bạn: khu nguy hiểm đóng vai thành phố).', '- Một thế lực **trải nhiều địa tầng** qua *phân đà*: sức mạnh mỗi phân đà tỉ lệ với địa tầng nơi đóng quân (trọng số T1 = 1,0, T2 = 0,7, T3 = 0,4, T4 = 0,15, KDB = 0,5) nhân *hệ số hợp địa* theo lĩnh vực (mục 3).', '',
      '## 2. Chỉ tiêu số khu theo dân số (tháp cỡ) và hiện trạng', '', '**Lý thuyết** (tháp dân số đầy đủ): T1 ≈ dân/8 triệu, T2 ≈ 0,32×dân, T3 ≈ 1×dân, T4 ≈ 4×dân. **Trong game** (theo bạn: quá nhiều khu nhỏ thì vô nghĩa): chỉ giữ khu CÓ TÊN: T3 ≈ 0,5×dân (tối thiểu 4), T4 ≈ 1,2×dân (tối thiểu 8); phần còn lại là *thôn ẩn* (xem mục 7). Các khu T3/T4 **không cần đặt tên tay**: sinh theo mẫu "địa phương" từ thế lực/phân đà có ảnh hưởng (như bạn nói: NPC khác sinh theo phạm vi ảnh hưởng).', '',
      '| Nước | Dân (triệu) | Lý thuyết T1/T2/T3/T4 | Trong game T1/T2/T3/T4 | Hiện có T1 | T2 | KDB | T3 | T4 |', '|---|---|---|---|---|---|---|---|---|']
for q in POP:
    c = cc[q]; Qq = Q[q]; Gg = QG[q]; L.append(f"| {QN[q]} | {POP[q]} | {Qq['T1']}/{Qq['T2']}/{Qq['T3']}/{Qq['T4']} | {Gg['T1']}/{Gg['T2']}/{Gg['T3']}/{Gg['T4']} | {c['T1']} | {c['T2']} | {c['KDB']} | 0 | 0 |")
sT = {k: sum(Q[q][k] for q in Q) for k in ('T1', 'T2', 'T3', 'T4')}
L += ['', f"Tổng chỉ tiêu: T1 {sT['T1']}, T2 {sT['T2']}, T3 {sT['T3']}, T4 {sT['T4']}. Hiện có 14 nút T1, 24 nút T2, 10 nút KDB (phân loại ở `dia_tang.json`, `phan_loai_nut_hien_co`: T1 = 7 kinh đô + 7 thánh địa/đại tông môn). **Thiếu hoàn toàn T3 và T4** (≈ {sT['T3']} trấn và ≈ {sT['T4']} thôn), và nhiều nước thừa T1/T2 so với tỉ lệ dân (đặc biệt Tuyết Sơn, Bách Việt, Đông Doanh).", '',
      '## 3. Sức mạnh phân đà và hợp địa', '', 'Theo ý bạn: **phân đà ở nơi lớn luôn mạnh hơn phân đà ở nơi nhỏ** của cùng một thế lực (phân đà kinh thành mạnh hơn phân đà làng). Vì vậy sức mạnh chỉ theo địa tầng (trọng số T1 = 1,0 > T2 0,7 > T3 0,4 > T4 0,15) và mức ảnh hưởng; **hợp địa không còn nhân vào sức mạnh** (bản trước đã làm sát thủ ở trấn mạnh hơn ở kinh thành, trái ý bạn). Bảng dưới chỉ cho biết *nghề nào hay có chi đà ở địa tầng nào* khi phân bổ.', '', '**Trần nấc cục bộ** theo địa tầng. Chủ khu (thế lực địa phương): ' + ', '.join(f'{k} {v}' for k, v in CAPN.items()) + '. **Đà chủ phân đà** (thấp hơn, để phân đà không áp đảo chủ khu): ' + ', '.join(f'{k} {v}' for k, v in CAPP.items()) + '. Nhờ vậy đắc tội một điểm liên lạc ở thôn chỉ gặp đà chủ nấc ≤ 5, dù tổ chức mẹ là C1.', '', '| Lĩnh vực | T1 | T2 | T3 | T4 |', '|---|---|---|---|---|']
for k, v in FIT.items(): L.append(f'| {k} | ' + ' | '.join(str(x) for x in v) + ' |')
L += ['', f'Mặc định (lĩnh vực chưa khai báo): {FIT_DEF}.', '',
      '## 4. Phân đà (sinh tự động cho 99 thế lực)', '', f'Từ `pham_vi.json`: mỗi nút mà thế lực có mức ảnh hưởng ≥ 2 là một phân đà. Hạng: **Tổng đàn/Bản doanh** (nút nhà), **Phân đà lớn** (T1), **Phân đà** (T2), **Cứ điểm** (KDB); sẽ có **Chi đà** (T3) và **Điểm liên lạc** (T4) khi có khu cấp thấp. Nấc đà chủ = nấc thủ lĩnh − (0 / 3 / 5 / 5 / 7 / 9). Số quân chia theo trọng số.', '', f'Tổng **{tot_br}** phân đà. Số phân đà mỗi thế lực (ít / trung bình / nhiều):', '', '| Tầng | Ít | Trung bình | Nhiều |', '|---|---|---|---|']
for t in ['C0', 'C1', 'C2', 'C3', 'C4']: a, b, c = sm(t); L.append(f'| {t} | {a} | {b} | {c} |')
L += ['', '**Quan hệ giữa các phân đà:** cha = phân đà bậc cao hơn gần nhất trên bản đồ (theo số bước); cùng cha = anh em; các phân đà khác nước cùng thế lực nối qua tổng đàn. Quan hệ với thế lực khác tại một nút = luật mặc định × phân đà (phân đà lớn thì quan hệ nặng, chi đà nhỏ thì nhẹ).', '', '**Lan thù (nhỏ hơn):** đắc tội một phân đà thì phân đà đó nhận 100% điểm; phần lan ra:', '',
      '| Hướng | Hệ số |', '|---|---|', f"| Lên phân đà cha (mỗi bước) | {SPREAD['len_phan_da_cha_moi_buoc']} |", f"| Xuống phân đà con | {SPREAD['xuong_phan_da_con']} |", f"| Phân đà anh em (cùng cha) | {SPREAD['phan_da_anh_em_cung_cha']} |", f"| Phân đà khác nước, cùng thế lực | {SPREAD['phan_da_khac_nuoc_cung_the_luc']} |", '', f"Điểm thù của *cả thế lực* = {SPREAD['diem_the_luc']}. Đắc tội một chi đà nhỏ thì thế lực lớn gần như không biết (hệ số 0,5ⁿ ở các bước lên, bị cắt bởi giới hạn lan ở `11`); đắc tội tổng đàn thì lan xuống mọi phân đà (0,7 mỗi bước).", '',
      '**Gia nhập (leo thang):** vào phân đà thấp dễ, vào phân đà lớn khó, nhưng người đã là thành viên được thăng điều dễ hơn.', '', '| Hạng | Nấc tối thiểu | Điều kiện |', '|---|---|---|']
for k in ('T4', 'T3', 'KDB', 'T2', 'T1', 'tong_dan'): L.append(f"| {JOIN[k]['ten']} | {JOIN[k]['nac_toi_thieu']} | {JOIN[k]['dieu_kien']} |")
L += ['', f"Thăng điều: {JOIN['thang_dieu']}.", '', '## 5. Đề xuất cho vấn đề "quá nhiều tổ chức lớn, thiếu hệ thống nhỏ"', '',
      '### 5.1 Giảm cấp (đề xuất theo quy tắc; **chưa áp**)', '', 'Quy tắc: C1 phải hoạt động ≥ 3 nước; C2 phải có quân số ≥ 1000 hoặc thủ lĩnh nấc ≥ 16.', '', '| Mã | Thế lực | Từ | Xuống | Lý do |', '|---|---|---|---|---|']
for a, b, c, e, f in DEM: L.append(f'| {a} | {b} | {c} | {e} | {f} |')
if not DEM: L.append('| — | không có | | | |')
L += ['', 'Lưu ý: nhiều C1 chưa có quân số (7/12 trống) nên quy tắc quân số chưa dùng được cho C1;. Ba mục nâng C2 trước đó (Linh Nhĩ, Vạn Độc Giáo, Tùng Sinh) có quân số nhỏ (240–350) nhưng thủ lĩnh đã chỉnh lên nấc 16 (Đại Tông Sư theo bảng quốc gia, t145) nên đạt tiêu chí "tinh hoa" và không còn trong danh sách giảm cấp.', '',
      '### 5.2 Tạo thế lực mới theo mô hình', '', f"- Không viết tay từng thế lực nhỏ. Sinh **địa phương** theo mẫu: mỗi khu T3/T4 có 1 *chủ khu* (một phân đà hoặc gia tộc/nhóm nhỏ độc lập) + 0–3 thế lực nhỏ. Cần khoảng ≈ {sT['T3']} khu T3 và ≈ {sT['T4']} khu T4 theo chỉ tiêu (có thể giảm nếu người chơi không đi hết).", '- **Tiểu gia tộc / nhóm nhỏ độc lập** (tầng 5 trong mô hình thế lực động) là chủ khu T4 mặc định khi không có phân đà nào chiếm.', '- **Môn phái/gia tộc phụ thuộc** (T3) là con của tông môn/đại gia tộc ở T2/T1: dùng quan hệ cha–con có sẵn.', '',
      '### 5.3 Phân đà có quan hệ với nhau', '', 'Đã nêu ở mục 4: cha–con, anh em, lan thù theo hệ số, thăng điều khi gia nhập.', '',
      '### 5.4 Đề xuất thêm', '', '1. **Một chủ khu duy nhất mỗi khu** (1 chủ + tối đa 3–6 thế lực nhỏ) để khu nhỏ không đông đúc như khu lớn; tỉ lệ ảnh hưởng của chủ khu cho biết "sức mạnh địa phương".', '2. **Bảo hộ / triều cống:** môn phái phụ thuộc nộp cống cho tông môn, đổi lại được bảo hộ; mất bảo hộ thì bị thế lực khác nuốt (nguồn sự kiện).', '3. **Lên bậc thang địa tầng:** nhiệm vụ "từ thôn lên trấn lên thành" dẫn dắt người chơi theo nấc (liên quan nhóm test D, mục 12).', '4. **Quân số tập trung ở phân đà:** thủ lĩnh tổ chức lớn không cần quân số khổng lồ trong bản ghi; quân số thực ở phân đà (đã chia ở `phan_da.json`).', '5. **Kinh thành có luật riêng:** quan phủ mạnh làm giảm hợp địa của sát thủ/thổ phỉ ở T1 (đã có trong bảng hợp địa); gây sự ở T1 lan thù mạnh hơn (hệ số lan lên cho C0).', '6. **Tên và biểu tượng phân đà:** "Thiên Ngoại Lâu – Phân đà Lạc Dương" — tự sinh từ tên thế lực + tên khu.', '',
      '## 6. Việc cần quyết', '', '1. Duyệt chỉ tiêu số khu (mục 2) và phân loại 14 nút T1 (mục 2).', '2. Bảng hợp địa (mục 3): đúng ý chưa, hay cần đổi chiều ở nghề nào.', '3. Duyệt hoặc chỉnh danh sách giảm cấp (mục 5.1) và tiêu chí tầng (có tính "tinh hoa" không).', '4. Có tạo khu T3/T4 ngay (sinh tự động) hay chỉ làm một vài khu mẫu để test trước (khuyến nghị: một nước, ví dụ Đại Chu: ~10 T3 và ~40 T4).', '']
import numpy as np
N = 250; xs = (np.arange(N) + 0.5) * 100 / N; X, Y = np.meshgrid(xs, xs); CLSN = list(POP) + ['vung_dem']; sc = np.zeros((len(CLSN), N, N))
for n in B['nut']:
    if n['quoc_gia'] in CLSN: sc[CLSN.index(n['quoc_gia'])] += np.exp(-((X - n['x']) ** 2 + (Y - n['y']) ** 2) / (2 * 6.5 ** 2))
land = sc.sum(0) > 0.12; am = sc.argmax(0); AREA = {q: float(((am == i) & land).sum()) * (100 / N) ** 2 for i, q in enumerate(CLSN)}
KM2 = (B['ti_le_km_moi_100_don_vi'] / 100) ** 2
L += ['## 7. Số lượng theo sức mạnh và diện tích (hiện trạng) và vì sao giảm trong game', '', '**Diện tích** là ước lượng từ bố cục nút tạm (toạ độ và tỉ lệ km là giả định), chỉ để so sánh tương đối. **Đại Chu đang là nơi thử hệ thống phân cấp trước**, nên hiện chỉ Đại Chu có lớp thấp; chênh lệch số khu so với các nước khác là tạm thời cho đến khi nhân ra.', '',
      '| Nước | Dân (triệu) | Diện tích (nghìn km², ước) | Mật độ (người/km²) | Thế lực cố định C0/C1/C2/C3/C4 | Tổng | Thế lực / 1.000 đơn vị² |', '|---|---|---|---|---|---|---|']
tot = collections.Counter()
for q in POP:
    c = collections.Counter(d['tang'] for d in T if d['quoc_gia'] == q); tot.update(c); a = AREA[q]; ar = a * KM2 / 1000
    L.append(f"| {QN[q]} | {POP[q]} | {ar:.0f} | {POP[q] * 1000 / max(ar, 1):.0f} | {c['C0']}/{c['C1']}/{c['C2']}/{c['C3']}/{c['C4']} | {sum(c.values())} | {sum(c.values()) / (a / 1000):.1f} |")
L += ['', f"**Hình dạng tháp hiện tại** (C4 : C3 : C2 : C1 : C0 = {tot['C4']} : {tot['C3']} : {tot['C2']} : {tot['C1']} : {tot['C0']}): gần như phẳng, nhiều thế lực lớn hơn nhỏ. Tháp thật phải kiểu 100 : 30 : 10 : 3 : 1.", '',
      '**Chi phí của việc đủ tháp lý thuyết:** riêng Đại Chu 25 trấn + 100 thôn ≈ 125 chủ khu, mỗi chủ khu có 3–9 NPC cố ý tạo ⇒ ≈ 700 NPC chỉ cho phần nhỏ của một nước, trong khi một ván chơi 1–2 năm game chỉ ghé khoảng vài chục khu. Phần lớn sẽ không bao giờ được thấy: vô nghĩa với người chơi và tốn công kiểm tra.', '',
      '**Nguyên tắc giảm:** *một khu có tên chỉ tồn tại nếu có ít nhất một thứ riêng* (dịch vụ, nhiệm vụ, nhân vật đáng nhớ, tài nguyên, quan hệ thế lực). Khu không có thứ riêng thì không đặt tên; nó là **thôn ẩn**: một con số gắn vào trấn mẹ (số thôn, dân số); khi người chơi đến thì sinh nội dung theo mẫu và lưu lại. Như vậy vẫn giữ tháp dân số trong mô phỏng mà không phải viết từng khu.', '', '| Nước | T3 có tên (lý thuyết → trong game) | T4 có tên (lý thuyết → trong game) | Thôn ẩn ước |', '|---|---|---|---|']
for q in POP: L.append(f"| {QN[q]} | {Q[q]['T3']} → {QG[q]['T3']} | {Q[q]['T4']} → {QG[q]['T4']} | {Q[q]['T4'] - QG[q]['T4']} |")
L += ['', f"Tổng khu có tên trong game: T1 {sum(QG[q]['T1'] for q in POP)}, T2 {sum(QG[q]['T2'] for q in POP)}, T3 {sum(QG[q]['T3'] for q in POP)}, T4 {sum(QG[q]['T4'] for q in POP)} (lý thuyết: T3 {sT['T3']}, T4 {sT['T4']}). Ước ≈ {sum(QG[q]['T3'] for q in POP) * 6 + sum(QG[q]['T4'] for q in POP) * 3} NPC cố ý tạo cho chủ khu T3/T4 toàn thế giới (thay vì ≈ {sT['T3'] * 6 + sT['T4'] * 3}).", '', 'Còn cần test: đủ khu để người chơi nấc 1–5 có lựa chọn nhưng không bị loãng (test B10, D01).', '']
open(G + r'\13-dia-tang-phan-da.md', 'w', encoding='utf-8').write('\n'.join(L))
print('phan da', tot_br, {t: sm(t) for t in stats}, '| giam cap', [(a, b, e) for a, b, c, e, f in DEM], '| cc', {QN[q]: dict(cc[q]) for q in POP}, '| chi tieu', sT)
