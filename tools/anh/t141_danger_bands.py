"""Ngưỡng nấc của thế lực (lính/cán bộ/thủ lĩnh), dải nguy hiểm của nút và vùng yêu thú, bản "đi từ nấc 1 đến 19" trên giấy, mô hình lan truyền thù hận.
Vào: chuc_vu_the_luc.json, pham_vi.json, ban_do.json, vung_yeu_thu.json, hung_thu.json.  Ra: nguong_nguy_hiem.json, 11-nguy-hiem-thong-tin-lan-truyen.md.
Tất cả là BẢN TÍNH TRÊN GIẤY từ dữ liệu nháp; chưa kiểm chứng bằng mô phỏng."""
import json, collections, statistics
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
CV = J('chuc_vu_the_luc')['the_luc']; SC = J('pham_vi'); B = J('ban_do'); ZN = J('vung_yeu_thu')['vung']; HT = {h['ten']: h for h in J('hung_thu')}; TL = {d['id']: d for d in J('the_luc')}
NODE = {n['id']: n for n in B['nut']}
# ---------- 1. ngưỡng thế lực: lính / cán bộ / thủ lĩnh ----------
FT = {}
for i, v in CV.items():
    soldier = [p['nac'] for p in v['chuc_vu'] if p['cap'] >= 6]; cadre = [p['nac'] for p in v['chuc_vu'] if 3 <= p['cap'] <= 5]; lead = v['nac_thu_lanh']
    FT[i] = {'ten': v['ten'], 'tang': v['tang'], 'thu_linh': lead, 'can_bo': [min(a for a, _ in cadre), max(b for _, b in cadre)] if cadre else None, 'linh': [min(a for a, _ in soldier), max(b for _, b in soldier)] if soldier else None}
by_t = collections.defaultdict(list)
for i, f in FT.items(): by_t[f['tang']].append(f)
def med(xs): return int(statistics.median(xs)) if xs else None
TT = {t: {'linh_toi_da_trung_vi': med([f['linh'][1] for f in l if f['linh']]), 'can_bo_trung_vi': med([(f['can_bo'][0] + f['can_bo'][1]) / 2 for f in l if f['can_bo']]), 'thu_linh_trung_vi': med([f['thu_linh'] for f in l])} for t, l in by_t.items()}
# đối chiếu với bảng 2 của tài liệu thù hận
DOICHIEU = [('Tiểu thế lực (C4)', 'đội trưởng 5–6, đồ chúng 3–4', 'C4'), ('Thế gia/môn phái bậc trung (C3)', 'trưởng lão 10–12, võ sĩ 8–9', 'C3'), ('Tổ chức xuyên quốc cấp phân đà (C1/C2)', 'đà chủ 11–13, sát thủ 7–9', 'C2'), ('Tổ chức xuyên quốc cấp tổng đàn (C1)', 'Đại Tông Sư 16–17, Tông Sư 14–15, tử sĩ 10–12', 'C1')]
# ---------- 2. dải nguy hiểm nút ----------
BAC = {1: (2, 4), 2: (5, 7), 3: (8, 11), 4: (12, 15), 5: (16, 18), 6: (19, 19)}
def env_of(n):
    out = []
    for z in ZN:
        if z['x'] is None: continue
        if ((n['x'] - z['x']) ** 2 + (n['y'] - z['y']) ** 2) ** 0.5 <= z['r'] + 1.5 and z['bac']: out.append((z['id'], z['ten'], BAC[z['bac'][0]][0], BAC[z['bac'][1]][1]))
    return out
DAI = [('Phàm Phu', 1, 1), ('Ngoại Luyện', 2, 4), ('Nội Tức', 5, 7), ('Thông Mạch', 8, 11), ('Hóa Kình / Tông Sư', 12, 15), ('Đại Tông Sư', 16, 18), ('Cực Cảnh', 19, 19)]
def dai_of(p): return next(d[0] for d in DAI if d[1] <= p <= d[2])
NB = {}
for nid, n in NODE.items():
    owners = [(i, v['tang']) for i, v in SC.items() if v['nut'].get(nid) == 3]; rk = {'C0': 0, 'C1': 1, 'C2': 2, 'C3': 3, 'C4': 4}
    owners.sort(key=lambda t: rk[t[1]]); top = [i for i, t in owners if t == owners[0][1]] if owners else []
    sold = max([FT[i]['linh'][1] for i in top if FT[i]['linh']] or [0]); cad = [FT[i]['can_bo'] for i in top if FT[i]['can_bo']]; cad_mid = int(statistics.mean([(a + b) / 2 for a, b in cad])) if cad else 0; lead = max([FT[i]['thu_linh'] for i in top] or [0])
    env = env_of(n); e_lo = min([e[2] for e in env] or [0]); e_hi = max([e[3] for e in env] or [0])
    NB[nid] = {'ten': n['ten'], 'quoc_gia': n['quoc_gia'], 'chu_nut': [TL[i]['ten'] for i in top], 'tang_chu': owners[0][1] if owners else None, 'nguoi': {'linh_toi_da': sold, 'can_bo': cad_mid, 'thu_linh': lead}, 'moi_truong': {'vung': [e[0] for e in env], 'nac_thu': [e_lo, e_hi] if env else None},
               'an_toan_tuong_doi_tu': max(cad_mid if owners else 0, e_hi), 'chet_nhanh_duoi': max(sold, e_lo), 'goc_bien_do': n['bien_do_vo_luc'] or None}
# ---------- 3. đi từ nấc 1 đến 19 ----------
rows = []
for p in range(1, 20):
    c = collections.Counter()
    for nid, b in NB.items():
        if p < b['chet_nhanh_duoi']: c['chet_nhanh'] += 1
        elif p < b['an_toan_tuong_doi_tu']: c['nguy_hiem'] += 1
        else: c['tuong_doi_an_toan'] += 1
    rows.append((p, dai_of(p), c['chet_nhanh'], c['nguy_hiem'], c['tuong_doi_an_toan']))
first_safe = {nid: b['an_toan_tuong_doi_tu'] for nid, b in NB.items()}
safe_early = [nid for nid, v in first_safe.items() if v <= 4]; never = [nid for nid, v in first_safe.items() if v >= 17]
hist = collections.Counter(dai_of(max(1, min(19, v))) for v in first_safe.values())
# vùng yêu thú trong bảng
ZB = [{'id': z['id'], 'ten': z['ten'], 'loai': z['loai'], 'nac_thu': [BAC[z['bac'][0]][0], BAC[z['bac'][1]][1]] if z['bac'] else None, 'goc': z['canh_gioi_khuyen_nghi']} for z in ZN]
json.dump({'trang_thai': 'ban_tinh_tren_giay_2026-11-19', 'ghi_chu': 'chet_nhanh_duoi: dưới nấc này kể cả lính thường/thú yếu đã giết được khi gây sự. an_toan_tuong_doi_tu: từ nấc này trở lên cán bộ/thú mạnh nhất trong dải không còn áp đảo (vẫn có thể chết nếu bị thù hận cấp cao). Chưa test.', 'thu_theo_tang': TT, 'the_luc': FT, 'nut': NB, 'vung_yeu_thu': ZB, 'dai_canh_gioi': DAI, 'nut_theo_nac': [dict(nac=r[0], dai=r[1], chet_nhanh=r[2], nguy_hiem=r[3], tuong_doi_an_toan=r[4]) for r in rows]}, open(D + r'\nguong_nguy_hiem.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------- 4. mô hình lan truyền (tham số tham khảo) ----------
W_CAP = {1: 1.0, 2: 0.9, 3: 0.7, 4: 0.5, 5: 0.3, 6: 0.15, 7: 0.05}
W_ROLE = {'tinh_bao': 1.3, 'chap_phap': 1.2, 'ngoai_giao': 1.1, 'chi_huy': 1.1, 'chien_dau': 1.0, 'tai_chinh': 0.9, 'giao_hoc': 0.9, 'y_duoc': 0.7, 'che_tac': 0.7, 'van_chuyen': 0.9, 'hau_can': 0.8, 'nghi_le': 0.9, 'chinh_tri': 1.1}
W_REL = {'cha_con': 1.0, 'cung_khoi': 0.5, 'dong_minh': 0.7, 'ke_thu_cua_ke_thu': 0.4, 'trung_lap': 0.1, 'doi_dich': -0.3}
DECAY_HOP = 0.6
L = ['# Nguy hiểm, thông tin và lan truyền thù hận (bản tính trên giấy)', '', '> Sinh bởi `tools/anh/t141_danger_bands.py`. **Bản tính trên giấy từ dữ liệu nháp, chưa kiểm chứng**. Dữ liệu: `du_lieu/nguong_nguy_hiem.json`. Các bước 3–4 của đề xuất trước (đi từ nấc 1→19, vòng chơi thu nhỏ) theo ý bạn cần *thử nghiệm*, nên phần dưới chỉ là đầu vào cho thử nghiệm, không phải kết luận.', '',
     '## 0. Điều chỉnh theo ý bạn', '',
     '1. **Không có bảng "nấc để thế lực chú ý / bắt đầu truy sát" cố định.** Ngưỡng này thuộc hệ **thù hận** (đã có 6 cấp, điểm 1–2.001+, lực lượng truy sát theo quy mô, trong `xlsx_dump/…4. Cơ Chế Thù Hận & Truy Sát.txt`) và **ảnh hưởng lan truyền** sẽ tự kích phát. Dưới đây là mô hình lan truyền (mục 5); nấc chỉ dùng làm *độ mạnh của lực lượng phản ứng*.',
     '2. **Thông tin về nguy hiểm không hiển thị sẵn**: người chơi phải hỏi người bán tin (Khất Hành Bang, tửu quán, Thiên Nhĩ Các) hoặc nghe ngóng/mô phỏng. Nút/vùng chưa biết hoặc chưa đến thì **xám** để tránh ngợp (mục 4).',
     '3. **Một số nơi cần quyền hạn** mới vào được. Đánh canh cửa vẫn được nhưng gây cừu hận lan mạnh trong khu (mục 3 và 5).', '',
     '## 1. Ngưỡng nấc của thế lực: lính, cán bộ, thủ lĩnh (từ khung chức vụ)', '', 'Đây chỉ là *thang sức mạnh*, không phải ngưỡng truy sát. Chi tiết từng thế lực: `nguong_nguy_hiem.json` (`the_luc`).', '', '| Tầng | Lính tối đa (trung vị) | Cán bộ (trung vị) | Thủ lĩnh (trung vị) |', '|---|---|---|---|']
for t in ['C0', 'C1', 'C2', 'C3', 'C4']: L.append(f"| {t} | {TT[t]['linh_toi_da_trung_vi']} | {TT[t]['can_bo_trung_vi']} | {TT[t]['thu_linh_trung_vi']} |")
L += ['', '**Đối chiếu với bảng lực lượng truy sát trong tài liệu thù hận** (để thấy hai nguồn có nhất quán không):', '', '| Quy mô (tài liệu thù hận) | Lực lượng nấc trong tài liệu | Tầng tương ứng | Cán bộ / lính theo khung chức vụ |', '|---|---|---|---|']
for a, b, t in DOICHIEU: L.append(f"| {a} | {b} | {t} | cán bộ {TT[t]['can_bo_trung_vi']}, lính tối đa {TT[t]['linh_toi_da_trung_vi']}, thủ lĩnh {TT[t]['thu_linh_trung_vi']} |")
L += ['', 'Nhận xét: nếu hai cột lệch nhiều (ví dụ lính C3 theo khung chức vụ cao hơn đội truy sát C3 của tài liệu), cần chọn một nguồn làm chuẩn và chỉnh nguồn kia khi test.', '',
      '## 2. Dải nguy hiểm theo nút (tính từ thế lực chủ nút và thú trong vùng)', '', 'Với mỗi nút: **chết nhanh dưới** = nấc thấp hơn thì kể cả lính thường hay thú yếu nhất giết được khi *gây sự*; **tương đối an toàn từ** = nấc từ đó trở lên thì cán bộ cùng thú mạnh nhất trong dải không còn áp đảo. Nguy hiểm *con người* chỉ kích hoạt khi có thù hận/quyền hạn (mục 5), còn nguy hiểm *môi trường* (thú, địa hình) luôn có.', '', '| Nút | Nước | Chủ nút (tầng) | Lính tối đa | Cán bộ | Thủ lĩnh | Thú (nấc) | Chết nhanh < | An toàn tương đối ≥ |', '|---|---|---|---|---|---|---|---|---|']
for nid, b in NB.items():
    ct = ', '.join(b['chu_nut'][:2]) + (f" ({b['tang_chu']})" if b['tang_chu'] else '—'); mt = f"{b['moi_truong']['nac_thu'][0]}–{b['moi_truong']['nac_thu'][1]}" if b['moi_truong']['nac_thu'] else '—'
    L.append(f"| {nid[5:]} {b['ten']} | {b['quoc_gia']} | {ct} | {b['nguoi']['linh_toi_da']} | {b['nguoi']['can_bo']} | {b['nguoi']['thu_linh']} | {mt} | {b['chet_nhanh_duoi']} | {b['an_toan_tuong_doi_tu']} |")
L += ['', '### Vùng yêu thú', '', 'Bậc thú → nấc tương đương: 1 = 2–4, 2 = 5–7, 3 = 8–11, 4 = 12–15, 5 = 16–18, 6 = 19 (theo nhãn trong `hung_thu.json`).', '', '| Vùng | Loại | Nấc thú | Cảnh giới khuyến nghị (gốc) |', '|---|---|---|---|']
for z in ZB: L.append(f"| {z['id']} {z['ten']} | {'vô chủ' if z['loai'] == 'vo_chu' else 'trong nước'} | {'–'.join(map(str, z['nac_thu'])) if z['nac_thu'] else '—'} | {z['goc'] or '—'} |")
L += ['', '## 3. Quyền hạn vào các nút (đề xuất)', '', 'Nơi không phải ai cũng vào được. Đánh canh cửa là một lựa chọn, đổi lại thù hận lan mạnh (mục 5). Cách vào: *lệnh bài*, *thư giới thiệu*, *thân phận phù hợp* (tăng nhân, thương nhân, quan), *hối lộ*, *vũ lực*.', '',
      '| Nút | Mức | Cách vào hợp lệ | Hậu quả khi đánh canh cửa |', '|---|---|---|---|', '| 01 Dực Kinh Hoàng Thành | kiểm tra (thành) / cấm (cung cấm) | thân phận, lệnh bài, thông hành | Huyền Ảnh Vệ truy nã toàn nước, thù cấp 4+ |', '| 03 Ngân Hình Môn Tổng Nha | cấm | thư giới thiệu, thân phận quan | thù cấp 4 với Triều đình |', '| 14 Long Thành (Vương Đình) | kiểm tra | thân phận, người dẫn đường | thù cấp 3–4 với Thiên Lang Minh và Vương Đình |', '| 24 Thánh Thành Bạch Đài | kiểm tra | hành hương, thân phận tăng, thư giới thiệu | thù cấp 3 với Viện Tăng Già |', '| 26 Băng Phách Cung (Ẩn Thế) | ẩn | đã được mời, dẫn đường, thành tích | thù cấp 4, lan sang Tuyết Sơn |', '| 27 Vạn Phật Tự | kiểm tra | dâng hương, thân phận tăng | thù cấp 3 với Phật môn |', '| 32 Vạn Độc Giáo Tổng Đàn | cấm | người của Cổ Thần Minh dẫn | thù cấp 4 với Vạn Diệp |', '| 33 Đầm Lầy Tử Vong / 38 Khuyết Môn / 39 Vân Tiêu | cấm địa (môi trường) | chuẩn bị, mô phỏng | không có thù hận (nguy hiểm thuần môi trường) |', '| 12 Bích Ba Đảo, 36 Tùng Sinh Kiếm Đạo Quán | kiểm tra | thư giới thiệu, thử thách | thù cấp 3 với thế lực nhà |', '',
      'Đây là gợi ý ban đầu: danh sách đầy đủ cần rà tay sau khi chốt bản đồ.', '',
      '## 4. Thông tin và xám bản đồ', '', '| Trạng thái nút/vùng | Hiển thị | Cách có |', '|---|---|---|', '| Chưa biết | **xám**, không có nhãn nguy hiểm | mặc định |', '| Nghe đồn | tên và mức nguy hiểm *khoảng* (dải rộng), có thể sai | hỏi người bán tin, nghe ngóng ở tửu quán |', '| Đã mô phỏng | dải hẹp, thế lực chủ nút, cách vào | trả Bạc mô phỏng |', '| Đã đến | chính xác theo thời điểm đã đến; cũ dần (thông tin hết hạn) | đi qua / ở lại |', '',
      'Nguồn thông tin: Khất Hành Bang (rộng, rẻ, thô), tửu quán và dịch trạm (theo nút, độ trễ thấp), Thiên Nhĩ Các (đắt, chính xác, có thể bán thông tin của người chơi cho kẻ khác), NPC quen biết (tuỳ quan hệ). Mỗi nguồn có *độ tin cậy* và *độ trễ*; thông tin cũ có thể sai (thế lực đổi chủ nút, thú di chuyển).', '', '### Số liệu tham khảo: bao nhiêu nút ở mỗi dải nấc', '', '| Nấc | Đại cảnh giới | Chết nhanh | Nguy hiểm | Tương đối an toàn |', '|---|---|---|---|---|']
for r in rows: L.append(f'| {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]} |')
L += ['', '**Số nút mở theo đại cảnh giới** (nút lần đầu thành "tương đối an toàn" ở đại cảnh giới nào): ' + ', '.join(f'{k} {v}' for k, v in hist.items()) + '.', '', f"- Nút an toàn tương đối rất sớm (≤ nấc 4): {', '.join(NODE[n]['ten'] for n in safe_early) or 'không có'}.", f"- Nút chỉ an toàn ở nấc ≥ 17: {', '.join(NODE[n]['ten'] for n in never) or 'không có'}.", '',
      '**Cảnh báo về cách đọc:** nút nào không có thế lực chủ (nên cán bộ = 0) hoặc không có thú trong vùng sẽ hiện "an toàn từ nấc 0": đó là *thiếu dữ liệu*, không phải an toàn thật. Khi test cần bổ sung hoặc gán tay.', '',
      '## 5. Lan truyền thù hận (mô hình tự kích phát; tham số tham khảo)', '', 'Khi người chơi (hoặc băng của người chơi) gây thù với một thế lực F, điểm thù hận không chỉ cộng vào F mà **lan** ra theo từng NPC:', '',
      '`lan(NPC) = điểm × w_chức_vụ × w_vai_trò × w_quan_hệ × 0,6^số_bước_bản_đồ × độ_tin_của_nguồn_tin`', '',
      '| Chức vụ (cấp) | w_chức_vụ | | Vai trò | w_vai_trò |', '|---|---|---|---|---|']
caps = sorted(W_CAP.items()); roles = sorted(W_ROLE.items(), key=lambda x: -x[1])
for k in range(max(len(caps), len(roles))):
    c = f'cấp {caps[k][0]} | {caps[k][1]}' if k < len(caps) else ' | '; r = f'{roles[k][0]} | {roles[k][1]}' if k < len(roles) else ' | '; L.append(f'| {c} | | {r} |')
L += ['', f"Quan hệ giữa NPC (hoặc thế lực) với F: cha–con {W_REL['cha_con']}, đồng minh {W_REL['dong_minh']}, cùng khối {W_REL['cung_khoi']}, kẻ thù của kẻ thù {W_REL['ke_thu_cua_ke_thu']}, trung lập {W_REL['trung_lap']}, đối địch {W_REL['doi_dich']} (đối địch *giảm* thù, thậm chí có thiện cảm với người chơi).", '',
      '- **Ai lan nhanh hơn:** tình báo, chấp pháp, ngoại giao và chỉ huy lan nhanh (tin lan nhờ nghề); cấp càng cao càng được nghe; hậu cần, y dược, chế tác lan yếu.', '- **Tự kích phát:** khi điểm thù hận của một thế lực qua mốc cấp (1–100, 101–300, …), lực lượng truy sát *suy ra* từ quy mô thế lực (bảng 2 trong tài liệu thù hận); nấc đội truy sát lấy từ khung chức vụ (mục 1), không cần bảng ngưỡng riêng.', '- **Đánh canh cửa (mục 3):** hạ lính cấp 6–7 cộng điểm thấp mỗi người nhưng số người nhiều; hạ cán bộ cấp 3–5 cộng điểm lớn và lan nhanh nhờ tình báo/chấp pháp; thủ lĩnh bị hạ thì nhảy thẳng cấp thù cao.', '- **Giới hạn lan:** bước bản đồ tối đa 4 (0,6⁴ ≈ 0,13); NPC chỉ nhận nếu `độ tin` đủ (có người kể hoặc chứng kiến); phần thù lan ra thấp hơn 1 điểm bị bỏ.', '',
      '## 6. Thử nghiệm cần làm (bước 3–4 của đề xuất trước)', '', '1. **Đi từ nấc 1→19 (mô phỏng không giao diện):** dùng bảng ở mục 2 và 4 làm đầu vào; kiểm tra có đoạn nấc nào gần như không có nút "nguy hiểm vừa" (khoảng trống), nút nào luôn nguy hiểm hoặc luôn an toàn (bị bỏ phí).', '2. **Vòng chơi thu nhỏ:** xuất thân ở làng nhỏ, đi qua 3–4 nút (kèm hỏi tin, gặp thế lực, một sự kiện cái cớ và một lần gây thù để xem lan truyền). Đo: số lần chết, độ dài, độ ngợp thông tin.', '3. Chỉnh tham số mục 5 sau khi đo (đặc biệt `0,6` mỗi bước và trọng số chức vụ).', '']
open(G + r'\11-nguy-hiem-thong-tin-lan-truyen.md', 'w', encoding='utf-8').write('\n'.join(L))
print(TT); print('hist', dict(hist)); print('sớm', [NODE[n]['ten'] for n in safe_early], '| ≥17', [NODE[n]['ten'] for n in never]); print(rows[:19])
