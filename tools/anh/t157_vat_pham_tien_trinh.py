"""Cơ chế VẬT PHẨM TIẾN TRÌNH: vật phẩm rèn luyện / đột phá / cảm ngộ, điều kiện đột phá theo 19 nấc, nguồn có được (bán theo địa tầng và lĩnh vực thế lực, túi NPC theo chức vụ, khu nguy hiểm theo bản đồ).
Dựa vào: canh_gioi.json (dot_pha, tai_nguyen), nguong_nguy_hiem.json (võ lực từng nút), vung_yeu_thu.json, the_luc.json, dia_tang.json.
Ra: vat_pham_tien_trinh.json, 32-vat-pham-tien-trinh.md.  Mọi hệ số là THAM KHẢO; chỉ có cơ chế."""
import json, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
CG = J('canh_gioi'); NG = J('nguong_nguy_hiem'); ZN = J('vung_yeu_thu'); ZN = ZN['vung'] if isinstance(ZN, dict) and 'vung' in ZN else ZN
B = J('ban_do'); NODE = {n['id']: n for n in B['nut']}; DT = J('dia_tang'); CLS = DT['phan_loai_nut_hien_co']

# loại vật phẩm
LOAI = {'thuoc_chua': 'thuốc chữa, cầm máu, giải nội thương', 'dan_ren': 'thuốc / đan rèn luyện (tăng tiến độ trong nấc)', 'dan_dot_pha': 'đan hỗ trợ đột phá (tăng tỉ lệ, giảm rủi ro)', 'cam_ngo': 'vật cảm ngộ (trà, hương, tàn quyển): tốn thời gian + tâm lực, không tiêu hao khác',
        'nguyen_lieu': 'nguyên liệu (dược liệu, kỳ trân) dùng luyện đan hoặc làm hàng', 'bi_kip': 'bí kíp / tàn quyển (nguồn học kĩ năng, nối với 25–27)', 'ky_tran': 'kỳ trân hiếm (ít khi bán)'}
# (id, tên, loại, nấc dùng từ, đến, độ hiếm, tác dụng cơ chế, nơi bán chính (lĩnh vực thế lực), ghi chú)
IT = [
 ('IT-001', 'Thuốc cầm máu', 'thuoc_chua', 1, 6, 'pho_thong', 'cầm máu, giảm thương tích nhẹ', ['dan_duoc', 'thuong_tai_chinh'], ''),
 ('IT-002', 'Thang Dược Dục', 'dan_ren', 2, 4, 'pho_thong', 'ngâm tắm rèn da; thiếu thì tích ám thương (rủi ro)', ['dan_duoc'], 'ngải cứu, xuyên khung, hồng hoa, rượu trắng'),
 ('IT-003', 'Cao Bổ Huyết', 'dan_ren', 3, 5, 'pho_thong', 'rèn cơ; cần No Đủ cao', ['dan_duoc'], 'đương quy, hoàng kỳ, xương thú'),
 ('IT-004', 'Cao Dán Cốt Tủy', 'dan_ren', 4, 5, 'pho_thong', 'rèn xương; tốn bạc nhất giai đoạn', ['dan_duoc'], ''),
 ('IT-005', 'Tục Đoạn Tán', 'dan_ren', 4, 6, 'pho_thong', 'liền xương, giảm thương khi luyện cốt', ['dan_duoc'], 'tục đoạn, cốt toái bổ, huyết kiệt'),
 ('IT-006', 'Dẫn Khí Đan', 'dan_dot_pha', 5, 6, 'pho_thong', 'tăng tỉ lệ cảm khí (nấc 5)', ['dan_duoc'], 'nhân sâm non, phục linh, cam thảo'),
 ('IT-007', 'Thanh Tâm Tán', 'thuoc_chua', 5, 8, 'pho_thong', 'giải tẩu hỏa nhẹ, trấn tâm', ['dan_duoc'], ''),
 ('IT-008', 'Hoàng Tinh Đan', 'dan_ren', 6, 8, 'pho_thong', 'tăng tiến độ tụ khí', ['dan_duoc'], ''),
 ('IT-009', 'Bổ Khí Hoàn', 'dan_ren', 6, 9, 'it_gap', 'bổ khí, rèn nội công', ['dan_duoc'], 'đảng sâm, bạch truật, linh chi rừng'),
 ('IT-010', 'Hành Mạch Tán', 'dan_dot_pha', 8, 9, 'it_gap', 'hỗ trợ xung kích chính kinh, giảm rủi ro rách mạch', ['dan_duoc'], 'xuyên sơn giáp, đào nhân, hồng hoa, nhân sâm 10 năm'),
 ('IT-011', 'Tiểu Hoàn Đan', 'dan_dot_pha', 9, 10, 'it_gap', 'hỗ trợ thông xung – đới mạch', ['dan_duoc'], 'hà thủ ô đỏ, lộc nhung, kỳ xà'),
 ('IT-012', 'Đại Hoàn Đan', 'dan_dot_pha', 10, 11, 'hiem', 'hỗ trợ xung Nhâm – Đốc (cửa ải sinh tử)', ['dan_duoc'], 'thiên sơn tuyết liên, nhân sâm 50 năm, mật gấu đen'),
 ('IT-013', 'Trúc Cơ Dịch', 'dan_dot_pha', 10, 11, 'hiem', 'thay Đại Hoàn Đan, nền cho kỳ kinh bát mạch', ['dan_duoc'], ''),
 ('IT-014', 'Cửu Chuyển Hộ Mạch Đan', 'dan_dot_pha', 11, 12, 'hiem', 'hỗ trợ thông kỳ kinh bát mạch; phải kết hợp địa điểm cực đoan', ['dan_duoc'], 'dùng ở Hỏa Quật, Hàn Đàm'),
 ('IT-015', 'Thuốc trị nội thương chuyên sâu', 'thuoc_chua', 12, 15, 'it_gap', 'chữa nội thương nặng khi đối đầu cao thủ', ['dan_duoc'], ''),
 ('IT-016', 'Dược liệu dưỡng tạng phủ', 'nguyen_lieu', 13, 15, 'it_gap', 'dưỡng tạng phủ khi thực chiến sinh tử', ['dan_duoc'], ''),
 ('IT-017', 'Trà Ngộ Đạo', 'cam_ngo', 14, 15, 'hiem', 'tăng tốc tích điểm lĩnh ngộ (tốn thời gian + tâm lực)', ['phat_mon', 'dao_mon', 'tu_hanh'], ''),
 ('IT-018', 'Trầm Hương Tĩnh Tâm', 'cam_ngo', 14, 15, 'hiem', 'tĩnh tâm, tăng tích điểm lĩnh ngộ', ['phat_mon', 'dao_mon'], ''),
 ('IT-019', 'Tàn quyển bí kíp cổ', 'bi_kip', 13, 16, 'hiem', 'đọc để ngộ; nguồn mảnh kĩ năng', [], 'nằm ở di tích, túi cao thủ'),
 ('IT-020', 'Bí kíp nội gia thượng thừa', 'bi_kip', 13, 14, 'hiem', 'nâng ám kình', ['kiem_dao_phai'], 'thế lực lớn giữ'),
 ('IT-021', 'Kỳ trân dưỡng thần', 'ky_tran', 16, 17, 'ky_tran', 'dưỡng thần trước khi vào bí cảnh', [], 'cơ duyên ngộ đạo tại cấm địa'),
 ('IT-022', 'Tử Linh Chi Ngàn Năm', 'ky_tran', 17, 18, 'ky_tran', 'dưỡng thần, giữ thanh tỉnh khi bế quan', [], ''),
 ('IT-023', 'Ngọc Tủy', 'ky_tran', 17, 18, 'ky_tran', 'dưỡng thần, giữ thanh tỉnh', [], ''),
 ('IT-024', 'Mảnh Thần Công Trấn Thế', 'bi_kip', 18, 19, 'ky_tran', 'ghép đủ mảnh thất truyền để lên nấc 19 (gắn thần công, `27`)', [], 'không bán; chỉ qua cơ duyên / tranh đoạt'),
 ('IT-025', 'Nhân sâm non', 'nguyen_lieu', 5, 8, 'pho_thong', 'nguyên liệu luyện Dẫn Khí Đan', ['dan_duoc'], ''),
 ('IT-026', 'Nhân sâm 10 năm', 'nguyen_lieu', 8, 10, 'it_gap', 'nguyên liệu Hành Mạch Tán', ['dan_duoc'], ''),
 ('IT-027', 'Nhân sâm 50 năm', 'nguyen_lieu', 10, 12, 'hiem', 'nguyên liệu Đại Hoàn Đan', ['dan_duoc'], ''),
 ('IT-028', 'Thiên sơn tuyết liên', 'nguyen_lieu', 10, 12, 'hiem', 'nguyên liệu Đại Hoàn Đan; mọc ở núi tuyết', [], 'Tuyết Sơn, Thiên Lôn'),
 ('IT-029', 'Mật gấu đen', 'nguyen_lieu', 8, 11, 'it_gap', 'nguyên liệu; từ hung thú', ['ngu_thu'], ''),
 ('IT-030', 'Thịt thú rừng', 'nguyen_lieu', 2, 5, 'pho_thong', 'ăn bổ; nấu cao bổ huyết', ['ngu_thu'], ''),
]
IDS = {i[0] for i in IT}

# điều kiện đột phá theo nấc (theo canh_gioi.json); vật phẩm hỗ trợ + hành vi + nơi + rủi ro (định tính)
DP = {
 1: ('lao động, học quyền cước ở thôn', [], [], 'ít'), 2: ('đánh bao cát, chịu đòn ở võ quán, nắng gắt gió lạnh', ['IT-002'], ['vo_quan'], 'ám thương nếu thiếu thuốc'),
 3: ('khuân vác, đốn củi, rèn sắt, vác đá chạy bộ', ['IT-003', 'IT-030'], ['ben_tau', 'lo_ren'], 'kiệt sức'), 4: ('đánh mộc nhân, luyện dưới thác, chịu đòn binh khí cùn', ['IT-004', 'IT-005'], ['thac_nuoc', 'vo_quan'], 'tốn bạc, gãy xương'),
 5: ('ngồi thiền, vận Tâm Pháp Nhập Môn (bắt buộc có tâm pháp)', ['IT-006', 'IT-025'], [], 'tỉ lệ thành công mặc định thấp'), 6: ('vận công hằng ngày, luyện chiêu kết hợp điều tức', ['IT-007'], [], 'sai nhánh thì thổ huyết'),
 7: ('cày thuần thục tâm pháp, dùng dược thiện bổ khí', ['IT-008', 'IT-009'], [], 'ít'), 8: ('tích đầy nội lực rồi xung kích huyệt đạo', ['IT-010', 'IT-026'], [], 'rách kinh mạch nếu xung kích chay'),
 9: ('xung kích mạch kết hợp luyện công cường độ cao', ['IT-011'], [], 'rủi ro cao'), 10: ('xung Nhâm – Đốc, hoặc nhờ cao thủ cảnh giới cao hơn truyền công hộ pháp', ['IT-012', 'IT-013', 'IT-027', 'IT-028'], ['nhờ_cao_thu'], 'cửa ải sinh tử'),
 11: ('đan dược cực phẩm + tu luyện ở địa điểm cực đoan', ['IT-014'], ['hoa_quat', 'han_dam'], 'cần địa điểm đặc biệt'), 12: ('luyện tối thiểu 2 bộ võ công lên Đại Thành, rèn qua thực chiến', ['IT-015'], [], 'đan dược tăng lực mất tác dụng'),
 13: ('khiêu chiến cao thủ, ép kình lực qua trận sinh tử', ['IT-016', 'IT-020'], [], 'có thể chết'), 14: ('tăng ngộ tính, đọc tàn quyển cổ, quan sát thiên nhiên', ['IT-017', 'IT-018', 'IT-019'], ['thac', 'dinh_nui'], 'tốn thời gian'),
 15: ('tự sáng tạo một bộ võ học và đánh bại một Tông Sư', [], [], 'không cần đan; cần danh vọng và thực chiến đỉnh'), 16: ('trải biến cố nhân sinh / tâm ma lớn, vào bí cảnh di tích võ đạo', ['IT-021'], ['bi_canh', 'cam_dia'], 'tâm ma'),
 17: ('sống ẩn dật hoặc bế quan, tước bỏ giác quan', ['IT-022', 'IT-023'], ['hang_toi'], 'tâm ma, thức hải loạn'), 18: ('quên chiêu hoa mỹ, đưa võ kĩ cơ bản lên 100%, hoàn thành nhân quả', [], [], 'không dùng vật phẩm ngoài'),
 19: ('Đại Tông Sư Vô Cực + Thần Công Trấn Thế + thiên thời địa lợi', ['IT-024'], [], 'duy nhất một lần trong đời')}
# nguồn bán theo địa tầng: nấc tối đa mặt hàng thường có
BAN_TOI_DA = {'T4': 5, 'T3': 8, 'T2': 11, 'T1': 15, 'KDB': 19}
BAN_HIEM = {'T4': ['pho_thong'], 'T3': ['pho_thong', 'it_gap'], 'T2': ['pho_thong', 'it_gap', 'hiem'], 'T1': ['pho_thong', 'it_gap', 'hiem'], 'KDB': ['pho_thong', 'it_gap', 'hiem', 'ky_tran']}
TUI_NPC = {1: 'kỳ trân, bí kíp, đan cao nhất (theo nấc thủ lĩnh)', 2: 'đan cao, bí kíp', 3: 'đan cao, bí kíp nhỏ', 4: 'đan trung, thuốc chữa', 5: 'đan thường, bạc', 6: 'thuốc chữa, bạc', 7: 'bạc, đồ ăn'}
DAI = {'Phàm Phu': (1, 1), 'Ngoại Luyện': (2, 4), 'Nội Tức': (5, 7), 'Thông Mạch': (8, 11), 'Hóa Kình': (12, 15), 'Tông Sư': (12, 15), 'Đại Tông Sư': (16, 18), 'Cực Cảnh': (19, 19)}
def zone_nac(z):
    t = z.get('canh_gioi_khuyen_nghi') or ''
    for k, r in DAI.items():
        if k in t: return r
    return (max(1, z['bac'][0] * 2 if z.get('bac') else 5),) * 2
def items_for(lo, hi, rarities):
    return [i[0] for i in IT if i[3] <= hi and i[4] >= lo and i[5] in rarities and i[2] != 'ky_tran' or (i[2] == 'ky_tran' and 'ky_tran' in rarities and i[3] <= hi and i[4] >= lo)]

# ---- nút bản đồ ----
nut = {}
for nid, v in NG['nut'].items():
    lo = v['chet_nhanh_duoi']; hi = max(v['nguoi']['thu_linh'] or 0, v['an_toan_tuong_doi_tu'] or 0, lo + 2); tier = CLS.get(nid, 'T2')
    ban = items_for(max(1, lo - 2), min(hi, BAN_TOI_DA[tier]), BAN_HIEM[tier])
    tim = items_for(max(1, lo), hi, ['it_gap', 'hiem', 'ky_tran']) if tier in ('KDB', 'T1') or v['chet_nhanh_duoi'] >= 8 else []
    nut[nid] = {'ten': v['ten'], 'dia_tang': tier, 'vo_luc': {'chet_nhanh_duoi': v['chet_nhanh_duoi'], 'an_toan_tu': v['an_toan_tuong_doi_tu'], 'thu_linh': v['nguoi']['thu_linh']}, 'ban': ban, 'tim_duoc_o_nguy_hiem': tim}
vung = {}
for z in ZN:
    lo, hi = zone_nac(z); vung[z['id']] = {'ten': z['ten'], 'nac_khu_vuc': [lo, hi], 'thu': z.get('loai_thu'), 'co_duyen_goc': z.get('co_duyen'), 'roi_hoac_tim': items_for(lo, hi + 1, ['pho_thong', 'it_gap', 'hiem', 'ky_tran'])[:10]}
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'ghi_chu': 'Vật phẩm tiến trình theo canh_gioi.json; nguồn: bán, túi NPC, khu nguy hiểm.', 'loai': LOAI, 'vat_pham': [{'id': a, 'ten': b, 'loai': c, 'nac_tu': d, 'nac_den': e, 'do_hiem': f, 'tac_dung': g, 'noi_ban': h, 'ghi_chu': k} for a, b, c, d, e, f, g, h, k in IT],
           'dieu_kien_dot_pha': {str(n): {'hanh_vi': v[0], 'vat_pham_ho_tro': v[1], 'noi_chon': v[2], 'rui_ro': v[3]} for n, v in DP.items()},
           'nguon': {'ban_theo_dia_tang': {'nac_toi_da': BAN_TOI_DA, 'do_hiem_co_ban': BAN_HIEM}, 'tui_npc_theo_cap_chuc_vu': TUI_NPC, 'khu_nguy_hiem': 'đồ ở nút / vùng yêu thú có võ lực từ chet_nhanh_duoi tới thu_linh; càng nguy hiểm càng hiếm', 'ban_theo_linh_vuc': 'xem vat_pham[*].noi_ban'},
           'nut': nut, 'vung_yeu_thu': vung}, open(D + r'\vat_pham_tien_trinh.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for n, v in DP.items():
    for x in v[1]: assert x in IDS, (n, x)

# ---- tài liệu ----
L = ['# Vật phẩm tiến trình theo bản đồ (sinh bởi t157_vat_pham_tien_trinh.py, 2026-11-19)', '', '> **Cơ chế đề xuất, chưa có số.** Dữ liệu: `du_lieu/vat_pham_tien_trinh.json`. Dựa vào `canh_gioi.json` (đột phá và tài nguyên từng nấc), võ lực từng nút (`11`), vùng yêu thú (`07`), lĩnh vực thế lực (`02`), địa tầng (`13`).', '',
     '## 1. Ý chính', '', '- **Vật phẩm rèn luyện, đột phá, cảm ngộ** lấy từ **ba nguồn**: (1) **bán** bởi NPC hoặc thế lực (theo địa tầng và lĩnh vực), (2) **trong túi NPC** (theo chức vụ), (3) **tìm ở khu nguy hiểm** (theo võ lực của nút hoặc vùng yêu thú).', '- **Mỗi nấc có điều kiện đột phá riêng** (hành vi, vật phẩm hỗ trợ, địa điểm, rủi ro), lấy từ dữ liệu cảnh giới: bảng ở mục 3. Vật phẩm chỉ **hỗ trợ** (tăng tỉ lệ, giảm rủi ro); từ nấc 15 trở lên chủ yếu là **hành vi, tâm cảnh và cơ duyên**.',
     '- **Vật phẩm cảm ngộ** (trà ngộ đạo, trầm hương, tàn quyển) **chỉ tốn thời gian và tâm lực** (đã chốt ở `25`).', '', '## 2. Danh mục vật phẩm (' + str(len(IT)) + ')', '', '| Mã | Tên | Loại | Nấc dùng | Hiếm | Tác dụng | Nơi bán chính |', '|---|---|---|---|---|---|---|']
for a, b, c, d, e, f, g, h, k in IT: L.append(f"| {a} | {b} | {c} | {d}–{e} | {f} | {g}{' (' + k + ')' if k else ''} | {', '.join(h) or '—'} |")
L += ['', '**Loại:** ' + '; '.join(f'`{k}` {v}' for k, v in LOAI.items()) + '.', '', '## 3. Điều kiện đột phá theo nấc (từ dữ liệu cảnh giới)', '', '| Nấc | Cần làm | Vật phẩm hỗ trợ | Nơi chốn | Rủi ro |', '|---|---|---|---|---|']
ITN = {i[0]: i[1] for i in IT}
for n, v in DP.items(): L.append(f"| {n} | {v[0]} | {', '.join(ITN[x] for x in v[1]) or '—'} | {', '.join(v[2]) or '—'} | {v[3]} |")
L += ['', '## 4. Nguồn có được', '', '**4.1 Bán theo địa tầng và lĩnh vực:** nơi bán càng lớn thì mặt hàng càng cao và hiếm.', '', '| Địa tầng | Mặt hàng tới nấc | Độ hiếm có thể bán |', '|---|---|---|'] + [f"| {t} | {BAN_TOI_DA[t]} | {', '.join(BAN_HIEM[t])} |" for t in ('T4', 'T3', 'T2', 'T1', 'KDB')] + ['', 'Thế lực bán theo **lĩnh vực** (cột "nơi bán chính" ở mục 2): dược hiệu và đan phòng bán thuốc, đan; phật môn và đạo môn bán vật cảm ngộ; kiếm phái giữ bí kíp thượng thừa; ngư thú bán nguyên liệu thú. **Nơi chợ đen (KDB)** bán cả kỳ trân nhưng nguy hiểm.', '',
      '**4.2 Trong túi NPC (theo cấp chức vụ):**', '', '| Cấp chức vụ | Hay mang |', '|---|---|'] + [f'| {k} | {v} |' for k, v in TUI_NPC.items()] + ['', '(Dùng khi đánh bại hoặc kết giao NPC; NPC cũng dùng vật phẩm của mình để đột phá, tức **NPC tự hành cũng cần nguồn vật phẩm**.)', '',
      '**4.3 Khu nguy hiểm:** mỗi nút và vùng yêu thú có **dải nấc võ lực** (từ "chết nhanh dưới" tới nấc thủ lĩnh). Đi vào khu có võ lực cao hơn mình mới có cơ hội tìm vật phẩm hiếm. Ví dụ vài nút:', '', '| Nút | Địa tầng | Võ lực (chết nhanh dưới → thủ lĩnh) | Có thể bán | Có thể tìm ở nguy hiểm |', '|---|---|---|---|---|']
for nid in ('NODE_01', 'NODE_05', 'NODE_06', 'NODE_38', 'NODE_47'):
    if nid in nut: v = nut[nid]; L.append(f"| {v['ten']} | {v['dia_tang']} | {v['vo_luc']['chet_nhanh_duoi']} → {v['vo_luc']['thu_linh'] or '— (không có thủ lĩnh cố định)'} | {len(v['ban'])} món | {len(v['tim_duoc_o_nguy_hiem'])} món |")
L += ['', 'Vùng yêu thú (21): ví dụ ' + '; '.join(f"{v['ten']} (nấc {v['nac_khu_vuc'][0]}–{v['nac_khu_vuc'][1]})" for v in list(vung.values())[:3]) + '.', '',
      '## 5. Việc cần quyết', '1. **NPC không tương tác** (nền khu vực: dân thường, lính gác…) có là **nguồn vật phẩm** không, hay chỉ là nền tạo võ lực khu vực.', '2. Vật phẩm có **tác dụng ngẫu nhiên / rủi ro** (đan hỏng, đan giả) không.', '3. Người chơi **tự luyện đan** từ nguyên liệu hay chỉ mua; thợ y dược NPC luyện thế nào (liên hệ kinh tế thế lực, `30` D2).', '']
open(G + r'\32-vat-pham-tien-trinh.md', 'w', encoding='utf-8').write('\n'.join(L))
print(len(IT), 'vật phẩm;', len(nut), 'nút;', len(vung), 'vùng yêu thú')
