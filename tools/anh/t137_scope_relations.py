"""Phạm vi hoạt động theo tầng (ảnh hưởng theo nút) + ma trận quan hệ nước 7x7 + luật quan hệ mặc định + ngoại lệ.
Vào: du_lieu/the_luc.json, ban_do.json, phan_bo_the_luc.json, phan_tich/quan_he_the_luc.json.  Ra: du_lieu/pham_vi.json, quan_he.json, 06-pham-vi-quan-he.md.
Chạy sau t136, t133, t135.  Mọi con số là THAM KHẢO (cần test)."""
import json, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda p: json.load(open(p, encoding='utf-8'))
T = J(D + r'\the_luc.json'); B = J(D + r'\ban_do.json'); PB = {p['the_luc']: p for p in J(D + r'\phan_bo_the_luc.json')}; REL = J(G + r'\phan_tich\quan_he_the_luc.json')
byid = {d['id']: d for d in T}; NODE = {n['id']: n for n in B['nut']}
adj = collections.defaultdict(set)
for e in B['canh']: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
def hops(src, maxh):
    dist = {src: 0}; q = [src]
    for x in q:
        if dist[x] >= maxh: continue
        for y in adj[x]:
            if y not in dist: dist[y] = dist[x] + 1; q.append(y)
    return dist
# ---------- 1. PHẠM VI ----------
RULE = {'C0': 'toàn bộ nút của nước nhà: mức 3 ở kinh đô, mức 2 các nút còn lại', 'C1': 'nút nhà mức 3; toàn nước nhà mức 1; mỗi nước hoạt động phụ: nút thành trì đầu tiên mức 2 + các thành trì còn lại mức 1',
        'C2': 'nút nhà 3; kề 1 bước 2; kề 2–3 bước (cùng nước nhà) 1', 'C3': 'nút nhà 3; kề 1 bước (cùng nước) 1', 'C4': 'chỉ nút nhà (mức 3)'}
CAP = {'dai_chu': 'NODE_01', 'nam_so': 'NODE_08', 'thiet_lan': 'NODE_14', 'sa_da': 'NODE_19', 'tuyet_son': 'NODE_24', 'bach_viet': 'NODE_29', 'dong_doanh': 'NODE_34'}
def nodes_of(q): return [n for n, v in NODE.items() if v['quoc_gia'] == q]
def big_city(q):
    c = [n for n in nodes_of(q) if NODE[n]['loai'].startswith('Thành')]; return c or nodes_of(q)
SC = {}
for d in T:
    p = PB[d['id']]; homes = [x for x in [p['nut_chinh']] + p['nut_phu'] if x] or [CAP.get(d['quoc_gia'])]; lv = {}
    def put(n, v):
        if n and v > lv.get(n, 0): lv[n] = v
    q = d['quoc_gia']; t = d['tang']
    for h in homes: put(h, 3)
    if t == 'C0':
        for n in nodes_of(q): put(n, 2)
        put(CAP.get(q), 3)
    elif t == 'C1':
        for n in nodes_of(q): put(n, 1)
        for q2 in d['quoc_gia_phu']:
            c = big_city(q2); put(c[0], 2)
            for n in c[1:]: put(n, 1)
    elif t == 'C2':
        for h in homes:
            for n, k in hops(h, 3).items():
                if NODE[n]['quoc_gia'] == q or k <= 1: put(n, {0: 3, 1: 2}.get(k, 1))
    elif t == 'C3':
        for h in homes:
            for n, k in hops(h, 1).items():
                if k == 1 and NODE[n]['quoc_gia'] == q: put(n, 1)
    SC[d['id']] = {'ten': d['ten'], 'tang': t, 'quoc_gia': q, 'nut': lv}
json.dump(SC, open(D + r'\pham_vi.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
cov = {n: [(i, v['nut'][n]) for i, v in SC.items() if n in v['nut']] for n in NODE}
# ---------- 2. QUAN HỆ NƯỚC ----------
QN = {'dai_chu': 'Đại Dực', 'nam_so': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Vạn Diệp', 'dong_doanh': 'Đông Doanh'}
CM = {('dai_chu', 'thiet_lan'): (-3, 'chiến sự Nhạn Môn liên miên', 'cao'), ('dai_chu', 'nam_so'): (1, 'hoà hoãn, giao thương', 'cao'), ('dai_chu', 'sa_da'): (1, 'buôn ngọc đổi tơ lụa lương thảo (Con Đường Tơ Lụa)', 'cao'), ('dai_chu', 'bach_viet'): (-1, 'chướng khí chắn biên; đề phòng nhau', 'trung'),
      ('dai_chu', 'dong_doanh'): (-1, 'cướp phá bờ biển / hộ tống thương thuyền', 'trung'), ('dai_chu', 'tuyet_son'): (1, 'khách hành hương cúng dường', 'trung'), ('nam_so', 'dong_doanh'): (-1, 'buôn bán lẫn chống cướp biển; Đông Doanh phụ thuộc lương thực Vân Thủy', 'cao'),
      ('nam_so', 'bach_viet'): (0, 'buôn độc dược lấy bạc, ngờ vực nhau', 'trung'), ('nam_so', 'sa_da'): (1, 'Con Đường Tơ Lụa', 'cao'), ('nam_so', 'thiet_lan'): (0, 'xa nhau', 'thấp'), ('nam_so', 'tuyet_son'): (0, 'xa nhau', 'thấp'),
      ('thiet_lan', 'tuyet_son'): (0, 'kính sợ thần quyền (không thù, không thân)', 'trung'), ('thiet_lan', 'sa_da'): (-1, 'tranh bãi cỏ', 'trung'), ('thiet_lan', 'bach_viet'): (0, 'xa nhau', 'thấp'), ('thiet_lan', 'dong_doanh'): (0, 'xa nhau', 'thấp'),
      ('sa_da', 'tuyet_son'): (1, 'giao lưu Mật Tông', 'trung'), ('sa_da', 'bach_viet'): (1, 'trao đổi độc dược - khoáng sản', 'trung'), ('sa_da', 'dong_doanh'): (0, 'xa nhau', 'thấp'), ('tuyet_son', 'bach_viet'): (0, 'xa nhau', 'thấp'), ('tuyet_son', 'dong_doanh'): (0, 'xa nhau', 'thấp'), ('bach_viet', 'dong_doanh'): (0, 'trao đổi độc dược lấy muối biển, nhưng hải phận giáp nhau', 'thấp')}
def cm(a, b): return CM.get((a, b)) or CM.get((b, a))
# ---------- 3. LUẬT MẶC ĐỊNH ----------
OPPK = {tuple(sorted(k)): v for k, v in {('chanh_phai', 'hac_dao'): -2, ('trieu_dinh', 'hac_dao'): -2, ('trieu_dinh', 'chanh_phai'): 1}.items()}
LUAT = 'điểm = 0.7×nước (khác nước) hoặc +0.5 (cùng nước) + cùng khối +1 + tương quan khối (chính đạo/triều đình vs hắc đạo −2, triều đình vs chính đạo +1) + 0.5 nếu một bên là thương/dịch vụ + (−1 nếu cùng lĩnh vực) + cha-con +3 / anh em +1'
def default(a, b):
    if a['id'] == b['id']: return 0
    s = 0.0
    if a['quoc_gia'] != b['quoc_gia']:
        c = cm(a['quoc_gia'], b['quoc_gia']); s += c[0] * 0.7 if c else 0
    else: s += 0.5
    if a['phe'] == b['phe'] and a['phe'] != 'thuong_dich_vu': s += 1
    s += OPPK.get(tuple(sorted((a['phe'], b['phe']))), 0)
    if 'thuong_dich_vu' in (a['phe'], b['phe']) and a['phe'] != b['phe']: s += 0.5
    if a['linh_vuc'] == b['linh_vuc']: s -= 1
    if a['cha'] == b['id'] or b['cha'] == a['id']: s += 3
    elif a['cha'] and a['cha'] == b['cha']: s += 1
    return round(s, 1)
sign = lambda x: (x > 0.9) - (x < -0.9)
src2id = {}
for d in T:
    for s in d['hop_nhat_tu']: src2id[s] = d['id']
EX = {}
for r in REL:
    a, b = src2id.get(r['tu']), src2id.get(r['den'])
    if not a or not b or a == b: continue
    EX.setdefault(tuple(sorted((a, b))), []).append(({'hop': 2, 'thu': -2, 'khac': 0}[r['sac_thai']], r['sac_thai']))
EXC = []; agree = 0
for (a, b), Ls in sorted(EX.items()):
    A, Bb = byid[a], byid[b]; df = default(A, Bb); expl = sum(x for x, _ in Ls) / len(Ls)
    ok = sign(df) == sign(expl) or sign(expl) == 0; agree += ok
    EXC.append({'a': a, 'b': b, 'ten_a': A['ten'], 'ten_b': Bb['ten'], 'mac_dinh': df, 'van_ban': expl, 'khop': ok, 'sac_thai': [s for _, s in Ls]})
FINAL = [{'a': e['a'], 'b': e['b'], 'ten_a': e['ten_a'], 'ten_b': e['ten_b'], 'diem': round(e['van_ban'], 1), 'luat_cho': e['mac_dinh'], 'nguon': 'van_ban'} for e in EXC if abs(e['van_ban']) >= 1]
json.dump({'thang': {'-3': 'chiến/tử thù', '-2': 'đối địch', '-1': 'đề phòng, cạnh tranh', '0': 'xa/trung lập', '1': 'giao thương, thân thiện', '2': 'đồng minh'},
           'ma_tran_quoc_gia': [{'a': a, 'b': b, 'diem': c[0], 'ly_do': c[1], 'do_chac': c[2]} for (a, b), c in CM.items()],
           'luat_mac_dinh': LUAT, 'ngoai_le_tu_van_ban': EXC, 'ngoai_le_chot': FINAL, 'trang_thai': 'da_chot_2026-11-19', 'so_lieu_tham_khao': True}, open(D + r'\quan_he.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
c1 = [d for d in T if d['tang'] == 'C1']
# ---------- Tài liệu ----------
L = ['# Phạm vi hoạt động và quan hệ (sinh tự động bởi t137_scope_relations.py)', '', '> Mọi con số là **tham khảo, cần test**. Phạm vi và quan hệ sinh từ *luật theo tầng* + vài ngoại lệ, để không phải khai báo tay hàng trăm cặp.', '',
     '## 1. Số lượng sau bổ sung', '', f'- {len(T)} thế lực. Đã nâng 3 mục C3→C2 (Linh Nhĩ Cổ Tộc, Vạn Độc Giáo, Tùng Sinh Kiếm Đạo Quán) và thêm 5 C2 mới (Thiết Mộc Hãn Tộc, Ma Thần Trảo Điện, Thập Vạn Đại Sơn Thú Vương Điện, Cửu Long Hải Đạo Đoàn, U Minh Đảo) theo Đại Tông Sư của bảng quốc gia. **Trạng thái: đã duyệt 2026-11-19.**', '',
     '| Nước | C0 | C1 | C2 | C3 | C4 | Tổng |', '|---|---|---|---|---|---|---|']
for q, n in list(QN.items()) + [('vung_dem', 'Vùng đệm')]:
    c = collections.Counter(d['tang'] for d in T if d['quoc_gia'] == q); L.append(f"| {n} | {c['C0']} | {c['C1']} | {c['C2']} | {c['C3']} | {c['C4']} | {sum(c.values())} |")
L += ['', 'Số Đại Tông Sư mỗi nước (bảng gốc): Đại Dực 4, Vân Thủy 4, Tuyết Sơn 4, còn lại 3. Nhiều Đại Tông Sư là thủ lĩnh của C0/C1/C2, nên số C2 không bắt buộc bằng số Đại Tông Sư.', '',
      '## 2. Phạm vi hoạt động theo tầng', '', 'Ba mức ảnh hưởng tại một nút: **3** trụ sở/chi phối, **2** mạnh, **1** có mặt. Luật (dữ liệu: `du_lieu/pham_vi.json`):', '', *[f'- **{t}**: {r}' for t, r in RULE.items()], '',
      '### Độ phủ theo nút', '', '| Nút | Tên | Nước | Số thế lực có mặt | Mức 3 |', '|---|---|---|---|---|']
for n, v in NODE.items():
    cs = cov[n]; L.append(f"| {n[5:]} | {v['ten']} | {QN.get(v['quoc_gia'], v['quoc_gia'])} | {len(cs)} | {sum(1 for _, k in cs if k == 3)} |")
vals = sorted((len(cov[n]), n) for n in NODE)
L += ['', 'Nút ít thế lực nhất: ' + ', '.join(f"{NODE[n]['ten']} ({k})" for k, n in vals[:6]) + '. Nút đông nhất: ' + ', '.join(f"{NODE[n]['ten']} ({k})" for k, n in vals[-5:]) + '.', '',
      '## 3. Ma trận quan hệ giữa các nước (−3…+2)', '', '| | ' + ' | '.join(QN.values()) + ' |', '|---|' + '---|' * 7]
for a in QN:
    L.append(f'| **{QN[a]}** | ' + ' | '.join('—' if a == b else f'{cm(a, b)[0]:+d}' for b in QN) + ' |')
L += ['', 'Lý do từng cặp: `du_lieu/quan_he.json` (`ma_tran_quoc_gia`). Các cặp "xa nhau" đặt 0 vì văn bản không nói gì (độ chắc thấp). Cặp nóng: **Đại Dực–Thiết Lân −3**; căng nhẹ: Đại Dực–Vạn Diệp, Đại Dực–Đông Doanh, Vân Thủy–Đông Doanh, Thiết Lân–Sa Đà.', '',
      '## 4. Luật quan hệ mặc định giữa hai thế lực', '', f'`{LUAT}`', '', 'Quy ước: ≥ +1 thân thiện, ≤ −1 thù, giữa là trung lập. Chỉ khai báo tay ngoại lệ.', '',
      f'**Kiểm tra luật với văn bản:** {len(EXC)} cặp có quan hệ rút được từ văn bản (sau khi gộp thực thể); luật mặc định *khớp dấu* với {agree}/{len(EXC)} (văn bản chỉ "khác/trung lập" tính là khớp). Các cặp *không khớp* (đã chốt thành ngoại lệ, xem mục 4a):', '', '| Thế lực A | Thế lực B | Luật | Văn bản | Sắc thái |', '|---|---|---|---|---|']
for e in EXC:
    if not e['khop']: L.append(f"| {e['ten_a']} | {e['ten_b']} | {e['mac_dinh']:+} | {e['van_ban']:+} | {','.join(e['sac_thai'])} |")
L += ['', '### 4a. Ngoại lệ đã chốt (2026-11-19)', '', f'Giá trị chốt = điểm theo văn bản (nguồn: các cạnh trong `phan_tich/quan_he_the_luc.json` sau khi gộp thực thể): thù −2, hợp +2, hỗn hợp lấy trung bình; cặp chỉ "khác" (buôn bán, nể sợ) coi là 0 và dùng luật mặc định. Tổng **{len(FINAL)}** ngoại lệ, ghi đè luật mặc định. Thù: {sum(1 for f in FINAL if f["diem"] < 0)}, hợp: {sum(1 for f in FINAL if f["diem"] > 0)}. Danh sách đầy đủ: `du_lieu/quan_he.json` (`ngoai_le_chot`). Đã gỡ liên kết cha Khôi Lỗi Các → Thái Hành Mặc Môn Lũy (văn bản cho thấy hai bên là đối thủ).', '', '## 5. Ma trận 12 đại tổ chức (C1), tính từ luật', '', '| | ' + ' | '.join(d['ten'][:10] for d in c1) + ' |', '|---|' + '---|' * len(c1)]
for a in c1:
    L.append(f"| **{a['ten'][:14]}** | " + ' | '.join('—' if a is b else f'{default(a, b):+.1f}' for b in c1) + ' |')
deg = collections.Counter()
for (a, b) in EX: deg[a] += 1; deg[b] += 1
L += ['', '## 6. "Trục" của thế giới (được nhắc nhiều nhất, sau khi gộp)', '', *[f"- **{byid[i]['ten']}** ({byid[i]['tang']}, {QN.get(byid[i]['quoc_gia'], '')}): {k} quan hệ" for i, k in deg.most_common(8)], '',
      '## 7. Còn thiếu', '', '- Cặp C1×C1: luật chỉ đoán theo khối và nước; cần rà tay tử thù / liên minh thật.', '- 12 thế lực không có quan hệ nào rút được từ văn bản (phần lớn nhóm danh môn) chỉ có quan hệ theo luật.', '- Quan hệ thế lực → NPC (thân phận) và thù hận 6 cấp chưa làm.', '']
open(G + r'\06-pham-vi-quan-he.md', 'w', encoding='utf-8').write('\n'.join(L))
print('ngoại lệ', len(EXC), 'khớp', agree, '| nút ít nhất', [(NODE[n]['ten'], k) for k, n in vals[:6]], '| đông nhất', [(NODE[n]['ten'], k) for k, n in vals[-4:]])
