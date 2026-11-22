"""THẦN CÔNG: vài kĩ năng rất hiếm, ngưỡng cảnh giới rất dài, đường cong tăng KÉO DÀI (không yếu thế dần theo cảnh giới), mạnh hơn kĩ năng cùng cảnh giới; thuộc thế lực lớn hoặc cơ duyên.
Tên lấy từ `quoc_gia.json` (mục van_hoa_vo_hoc) của chính thế giới. Ra: ky_nang_than_cong.json, 27-pham-cap-va-than-cong.md.  Hệ số THAM KHẢO.  Chạy sau t150–t152."""
import json, copy
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
TL = J('the_luc'); CV = J('chuc_vu_the_luc')['the_luc']; KH = J('ky_nang_khung'); BASE = {s['id']: s for s in J('ky_nang_pho_bien')['kinh_nang']}
TANG = {'C0': 0, 'C1': 1, 'C2': 2, 'C3': 3, 'C4': 4}
def find(q, domains, *names):
    for nm in names:
        for d in TL:
            if nm in d['ten']: return d
    c = sorted([d for d in TL if d['quoc_gia'] == q and d['linh_vuc'] in domains], key=lambda d: (TANG[d['tang']], d['id']))
    return c[0] if c else None
STO = {'hoa': 'thieu_dot', 'thuy': 'am_uot', 'loi': 'te_liet', 'am': 'mu_toi', 'quang': 'choi_sang', 'phong': 'chay_mau', 'bang': 'cham', 'tho': 'nut_giap', 'moc': 'nhiem_doc'}
K_THAN = 4.5   # hệ số phẩm 'thần' so với phẩm hạ (THAM KHẢO, cần test)
# (id, tên, mẫu, nấc bắt đầu, nguồn, nguyên tố lai, trạng thái, tuỳ chỉnh chỉ số, mô tả, tương thích binh khí ghi đè)
SPEC = [
 ('TC-01', 'Hoàng Gia Long Khí Quyết', 'tp_vo_the_chat_1', 6, ('the_luc', ('dai_chu', ['quan_phu'], 'Triều Đình Đại Dực')), None, None, {'thuc_hai': 0.30, 'hoi_tam': 0.20}, 'long khí hoàng gia, nâng thể chất, thức hải và hội tâm'),
 ('TC-02', 'Cửu Long Thần Kiếm', 'vk_kiem_2', 6, ('the_luc', ('dai_chu', ['kiem_dao_phai'], 'Huyền Cực Tông')), 'quang', ('choi_sang', .30), {'hoi_tam': 0.20}, 'cửu long kiếm khí, chói sáng; kiếm của Đại Dực', None),
 ('TC-03', 'Bích Ba Lưu Thủy Kiếm', 'vk_kiem_2', 5, ('the_luc', ('nam_so', ['kiem_dao_phai', 'quan_phu', 'hao_toc_khai_mo'], None)), 'thuy', ('am_uot', .35), {'ne_tranh': 0.20}, 'kiếm nước biếc chảy, nhu mà không dứt', None),
 ('TC-04', 'Thần Ma Trọng Phủ Quyết', 'vk_dao_2', 7, ('the_luc', ('thiet_lan', ['man_toc', 'quan_phu'], None)), None, ('choang', .30), {'xuyen_giap': 0.20}, 'trọng phủ nặng nghìn cân; hiện ghép với đao/gậy vì chưa có loại binh khí "phủ"', {'dao': 1.0, 'gay': 1.0, 'thuong': 0.6, 'kiem': 0.5, 'quyen': 0.5}),
 ('TC-05', 'Hoàn Sa Đao Quyết', 'vk_dao_2', 5, ('the_luc', ('sa_da', ['quan_phu', 'hai_tac_thuy_phi', 'ma_giao_sat_thu', 'kiem_dao_phai'], None)), 'tho', ('nut_giap', .30), {'toc_do': 0.15}, 'đao cát cuốn, vây quanh đối thủ', None),
 ('TC-06', 'Đại Nhật Như Lai Chưởng', 'cp_quang_2', 7, ('the_luc', ('tuyet_son', ['phat_mon'], None)), None, ('choi_sang', .40), {}, 'chưởng đại nhật, chói sáng khắc tà và ám'),
 ('TC-07', 'Cửu Chuyển Kim Cương Bất Hoại Thể', 'tp_tho_phong_ngu_2', 6, ('the_luc', ('tuyet_son', ['phat_mon'], None)), None, None, {'khi_huyet': 0.30}, 'chín lần chuyển, thân bất hoại'),
 ('TC-08', 'Vạn Độc Hóa Cốt Chưởng', 'cp_moc_2', 6, ('the_luc', ('bach_viet', ['doc_co_vu'], None)), None, ('nhiem_doc', .60), {}, 'chưởng độc hoá xương, chồng độc nhanh'),
 ('TC-09', 'Cực Ý Nhất Đao Trảm', 'vk_dao_2', 7, ('the_luc', ('dong_doanh', ['kiem_dao_phai', 'quan_phu', 'hai_tac_thuy_phi'], None)), None, ('chay_mau', .40), {'hoi_tam': 0.30}, 'một đao sinh tử, hội tâm rất cao', None),

 ('TC-11', 'Vô Tướng Kim Quang Quyết', 'cp_quang_2', 6, ('vo_chu', {'noi_id': 'NODE_05', 'noi': 'Thiền Sơn Tự', 'su_kien': 'DK-07', 'mo_ta': 'kinh cổ thủ phái giấu trong Thiền Sơn Tự; lộ ra qua manh mối kinh cổ'}), None, ('choi_sang', .40), {'hoi_tam': 0.15}, 'kim quang vô tướng, chói sáng khắc ám'),
 ('TC-12', 'Hàn Uyên Tuyệt Thế Kiếm', 'vk_kiem_2', 6, ('vo_chu', {'noi_id': 'NODE_47', 'noi': 'Cực Bắc Hàn Nguyên', 'su_kien': None, 'mo_ta': 'di tích kiếm băng dưới tầng băng cổ'}), 'bang', ('cham', .35), {'hoi_tam': 0.20}, 'kiếm băng cổ, chậm rồi đóng băng', None),
 ('TC-13', 'Phần Thiên Ma Hỏa Điển', 'cp_hoa_2', 7, ('vo_chu', {'noi_id': None, 'noi': 'Ma Thần Trảo Điện', 'the_luc_lien_quan': 'C2-12', 'su_kien': None, 'mo_ta': 'cổ điển cất trong điện, chưa ai luyện được'}), None, ('thieu_dot', .50), {}, 'ma hoả đốt trời, thiêu đốt chồng nhanh'),
 ('TC-14', 'Dạ Vô Quang Ám Hành Quyết', 'cp_am_2', 5, ('vo_chu', {'noi_id': 'NODE_06', 'noi': 'Vô Ảnh Các (Hắc Thị)', 'su_kien': None, 'mo_ta': 'thử thách ngầm của Vô Ảnh Các, không bán'}), None, ('mu_toi', .45), {'ne_tranh': 0.20}, 'bóng đêm vô quang, mù tối và ẩn hành'),
 ('TC-15', 'Địa Mạch Long Tượng Công', 'tp_tho_phong_ngu_2', 6, ('vo_chu', {'noi_id': 'NODE_42', 'noi': 'Thạch Hành Sơn Mặc Lũy', 'su_kien': None, 'mo_ta': 'cơ duyên của ẩn thế Mặc Lão Thiết (AT-DC-02): bí tịch ông giữ nhưng chưa luyện'}), None, None, {'khi_huyet': 0.30, 'phong_ngu': 0.20}, 'sức địa mạch long tượng, thân vững như núi'),
 ('TC-16', 'Tứ Cực Lôi Đình Kinh', 'cp_loi_2', 6, ('vo_chu', {'noi_id': 'NODE_46', 'noi': 'Thiên Lôn Tuyết Lĩnh', 'su_kien': None, 'mo_ta': 'đỉnh bão giông; phải qua thử thách sét'}), None, ('te_liet', .35), {'xuyen_giap': 0.15}, 'lôi đình bốn phương, tê liệt và xuyên giáp'),
 ('TC-10', 'Thái Hư Quan Thiên Kinh', 'tp_vo_hoi_tam_1', 4, ('co_duyen', 'chuỗi cơ duyên của ẩn thế cao nhân Quan Thiên Lão Nhân (AT-DC-07); không thuộc thế lực nào'), None, None, {'thuc_hai': 0.40, 'hoi_tam': 0.30}, 'quan thiên tượng, thấy nhân quả; nâng thức hải và hội tâm'),
]
OUT = []; src_rows = []
for sp in SPEC:
    tid, ten, bid, nb, nguon, lai, tt, extra, note = sp[:9]; aff = sp[9] if len(sp) > 9 else None
    b = copy.deepcopy(BASE[bid]); kb = 1.8 if bid.endswith('_2') else 1.0; r = K_THAN / kb; dr = (1 + 0.4 * (K_THAN - 1)) / (1 + 0.4 * (kb - 1)); nt = 18
    s = {'id': tid, 'ten': ten, 'loai': b['loai'], 'pham_vi': 'than_cong', 'pham_cap': 'than', 'do_hiem': 'than_cong', 'nguyen_to': b['nguyen_to'], 'nac_bat_dau': nb, 'nac_toi_da': nt, 'so_tang': nt - nb + 1, 'duong_cong': 'keo_dai',
         'tu_chat_can': {'loai': b['tu_chat_can']['loai'], 'khoa': b['tu_chat_can']['khoa'], 'muc': 'cao'}, 'trong_so_thuc_hai': 3, 'do_kho_hoc': 'rat_cao',
         'chi_so_bi_dong': {a: round(v * r, 2) for a, v in b['chi_so_bi_dong'].items()}, 'hinh_thuc_tu_luyen': b['hinh_thuc_tu_luyen'], 'rieng': copy.deepcopy(b['rieng']), 'mau_goc': bid, 'do_kin': 'bi_truyen', 'ban_cong_khai': False, 'ban_mon': True}
    for a, v in extra.items(): s['chi_so_bi_dong'][a] = round(s['chi_so_bi_dong'].get(a, 0) + v * K_THAN, 2)
    if aff: s['rieng']['tuong_thich_binh_khi'] = aff
    effs = []
    for e in b['hieu_ung_chu_dong']:
        e = copy.deepcopy(e); e['ten'] = ten; e['mo_ta'] = note
        if 'he_so_sat_thuong' in e: e['he_so_sat_thuong'] = round(e['he_so_sat_thuong'] * dr, 2)
        if e.get('xuyen_giap'): e['xuyen_giap'] = round(e['xuyen_giap'] * r, 2)
        e['tieu_hao'] = {a: round(v * r) for a, v in e['tieu_hao'].items()}
        if tt: e['trang_thai_xau'] = [{'trang_thai': tt[0], 'xac_suat': tt[1], 'tang': 1}]
        if lai:
            s['rieng']['nguyen_to_phu'] = lai; st = STO.get(lai)
            if st and st not in [t['trang_thai'] for t in e.get('trang_thai_xau', [])]: e.setdefault('trang_thai_xau', []).append({'trang_thai': st, 'xac_suat': 0.25, 'tang': 1})
            e['ti_le_sat_thuong_nguyen_to'] = 0.25; e['tieu_hao']['noi_cong'] = e['tieu_hao'].get('noi_cong', 0) + round(3 * K_THAN)
        effs.append(e)
    s['hieu_ung_chu_dong'] = effs; s['lai'] = bool(lai)
    def slots(fid):
        ch = sorted(CV.get(fid, {}).get('chuc_vu', []), key=lambda c: (c['cap'], c['ten'])); return [c['ten'] for c in ch if c['cap'] <= 2][:3]
    if nguon[0] == 'the_luc':
        q, doms, nm = nguon[1]; d = find(q, doms, *([nm] if nm else [])); sl = slots(d['id'])
        s['nguon'] = {'loai': 'the_luc', 'the_luc': d['id'], 'ten_the_luc': d['ten'], 'yeu_cau': 'giữ một trong các chức vụ điều kiện (không bán)'}
        s['chuc_vu_dieu_kien'] = sl; s['nguoi_nam_giu_ban_dau'] = [{'chuc_vu': c, 'the_luc': d['id'], 'trang_thai': 'chua_tao_npc'} for c in sl]; s['trang_thai_so_huu'] = 'co_chu'
        s['ke_vi'] = {'quy_tac': 'người nắm giữ qua đời (tử trận…) thì người kế vị chức vụ đó bắt đầu học', 'toc_do_hoc': 'nhanh hơn bình thường (hệ số tham khảo 1,5, cần test)'}
    elif nguon[0] == 'vo_chu':
        s['nguon'] = {'loai': 'co_duyen_vo_chu', **nguon[1]}; s['nguoi_nam_giu_ban_dau'] = []; s['trang_thai_so_huu'] = 'vo_chu'
    else:
        s['nguon'] = {'loai': 'co_duyen', 'mo_ta': nguon[1]}; s['nguoi_nam_giu_ban_dau'] = [{'npc': 'AT-DC-07 Quan Thiên Lão Nhân'}]; s['trang_thai_so_huu'] = 'co_chu'
    s['so_npc_nam_toi_da'] = 3; s['nguoi_choi_tinh_vao_gioi_han'] = False; s['khi_nguoi_nam_chet_khong_ke_vi'] = 'tro_lai_vo_chu'
    s['ghi_chu'] = 'khung mẫu, hệ số tham khảo; tên lấy từ quoc_gia.json hoặc tạo mới'
    OUT.append(s)
ids = [s['id'] for s in OUT]; assert len(set(ids)) == len(ids)
names = {b['ten'] for b in BASE.values()} | {x['ten'] for f in ('ky_nang_van_hoa', 'ky_nang_quoc_gia', 'ky_nang_the_luc') for x in J(f)['kinh_nang']}
for s in OUT:
    assert s['ten'] not in names; assert all(a in KH['chi_so'] for a in s['chi_so_bi_dong']), s['id']
    for e in s['hieu_ung_chu_dong']:
        assert all(a in ('noi_cong', 'the_luc', 'tam_luc', 'khi_huyet') for a in e['tieu_hao']); [KH['trang_thai'][t['trang_thai']] for t in e.get('trang_thai_xau', [])]
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_vi': 'than_cong', 'kinh_nang': OUT}, open(D + r'\ky_nang_than_cong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- đối chiếu độ mạnh: thần công vs kĩ năng thường (tương đối, THAM KHẢO) ----
# sức mạnh tương đối ~ hệ_số_phẩm × đường_cong(nấc); phổ thường bão hoà ở nấc tối đa; thần công kéo dài
def curve(n, nb, nt, kind): return 1.3 ** ((min(n, nt) if kind == 'bao_hoa' else n) - nb)
def rel(n, nb, nt, k, kind): return k * curve(n, nb, nt, kind) if n >= nb else 0
rows = []
for n in (5, 8, 11, 14, 18):
    normal_best = max(rel(n, nb, nt, k, 'bao_hoa') for nb, nt, k in ((1, 6, 1.0), (5, 11, 1.8), (7, 14, 2.5), (8, 16, 3.0), (9, 18, 3.6)))
    than = max(rel(n, s['nac_bat_dau'], s['nac_toi_da'], K_THAN, 'keo_dai') for s in OUT)
    rows.append((n, round(normal_best, 1), round(than, 1)))
LB = {'vo_ki': 'võ kĩ', 'cong_phap': 'công pháp', 'tam_phap': 'tâm pháp'}
L = ['# Phẩm cấp và thần công (sinh bởi t153_than_cong.py; ý tưởng người dùng, 2026-11-19)', '', '> **Hệ số tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ky_nang_than_cong.json` (' + str(len(OUT)) + ' thần công: 10 có chủ, 6 vô chủ). Hệ kĩ năng: `25`; thế lực: `26`.', '',
     '## 1. Trả lời: phẩm cấp và hệ số nhân', '',
     '- **Hệ cũ (`game/data.js`) có chia phẩm cấp không?** Không có trường "phẩm" riêng. Chỉ có `g` (cảnh giới gốc), độ khó `dif`, trọng số `w`, điểm `pts` và `mod` chỉnh tay. Sức mạnh = `skillScale × skillBase × gradeGrow^(cảnh giới hiệu dụng − 1)`, nên **`g` cao thì mạnh hơn**; các tầng sau yếu dần (`tierDecay` 0,8). Hai công pháp cùng `g` chỉ khác nhau ở `mod` chỉnh tay.',
     '- **Dữ liệu mới** chưa có phẩm rõ ràng: độ mạnh nằm ngầm trong hệ số theo lớp (phổ biến, vùng, quốc gia, thế lực). Mình thêm trường **`pham_cap`** rõ ràng (hạ / trung / thượng / cực / thần) cho mọi kĩ năng.',
     '- **Có cần hệ số riêng cho từng công pháp không?** Đề xuất **một hệ thống chung**: *độ mạnh = hệ số phẩm cấp × đường cong theo cảnh giới*, còn mỗi kĩ năng chỉ có **"hình dạng"** riêng (chia sức mạnh vào chỉ số nào: tấn công, xuyên giáp, tốc độ, hội tâm…) và **hiệu ứng riêng** (trạng thái, tiêu hao). **Hệ số riêng chỉ cho thần công và vài kĩ năng đặc biệt.** Lý do: dễ cân bằng và test, sinh dữ liệu hàng loạt, NPC mô phỏng dùng cùng công thức.', '',
     '| Phẩm | Ý nghĩa | Ví dụ hiện có |', '|---|---|---|', '| Hạ | phổ thông, học ở đâu cũng có | 26 kĩ năng cơ bản (`25a`) |', '| Trung | phổ biến bậc tinh thông, quốc gia xuất thân | tinh thông, quốc gia (`25a`, `25b`) |', '| Thượng | kĩ năng vùng văn hoá, bản môn thế lực | `25b`, `26a` |', '| Cực | bản môn lõi, bí truyền của C0–C2 | `26a` (`bi_truyen`) |', '| Thần | thần công, rất hiếm | mục 2 |', '',
     '## 2. Thần công (người dùng chốt hướng)', '',
     '**Ý:** vài thần công có **ngưỡng cảnh giới rất dài**, **không yếu thế dần theo cảnh giới** so với công pháp khác, thậm chí **mạnh hơn công pháp cùng cảnh giới**; là công pháp của **thế lực lớn** hoặc **cơ duyên** mới đạt được.', '',
     '**Cách thiết kế (đề xuất):**', '- Dải nấc dài: bắt đầu nấc 4–7, **tối đa nấc 18**, mỗi nấc mở một tầng (`so_tang = nấc tối đa − nấc bắt đầu + 1`, khoảng 12–15 tầng), trong khi kĩ năng thường chỉ 4–6 tầng.', '- **Đường cong `keo_dai`:** sức mạnh tăng liên tục tới nấc 18, **không suy theo tầng** (kĩ năng thường: `bao_hoa`, bão hoà ở nấc tối đa của nó).', f'- **Hệ số phẩm thần** cao hơn mọi phẩm khác ở mọi nấc (tham khảo {K_THAN} so với hạ phẩm = 1).', '- **Cái giá:** chiếm nhiều thức hải (`trong_so_thuc_hai` = 3, gấp 3 kĩ năng thường), **độ khó học rất cao**, **yêu cầu tư chất cao**, tâm lực và nội công tiêu hao lớn.', '- **Nguồn:** thế lực lớn (cần chức vụ cấp 3 trở lên hoặc công trạng, **không bán**) hoặc **cơ duyên** (chuỗi nhiệm vụ). Quy tắc nắm giữ ở mục 2b.', '',
     '### Danh sách', '', '| Mã | Thần công | Loại | Nấc | Lai | Nguồn / trạng thái |', '|---|---|---|---|---|---|']
for s in OUT: L.append(f"| {s['id']} | {s['ten']} | {LB[s['loai']]} | {s['nac_bat_dau']}–{s['nac_toi_da']} ({s['so_tang']} tầng) | {KH['nguyen_to'][s['rieng']['nguyen_to_phu']]['ten'] if s['lai'] else ''} | {(s['nguon'].get('ten_the_luc') + ' (chức vụ: ' + ', '.join(s['chuc_vu_dieu_kien']) + ')') if s['nguon']['loai'] == 'the_luc' else ('vô chủ: ' + s['nguon']['noi']) if s['trang_thai_so_huu'] == 'vo_chu' else 'cơ duyên (Quan Thiên Lão Nhân đang nắm)'} |")
L += ['', '**10 thần công có chủ** (TC-01 đến TC-10) bao phủ cả 7 nước (Đại Dực 2, Vân Thủy, Thiết Lân, Sa Đà, Tuyết Sơn 2, Vạn Diệp, Phù Hải) và 1 cơ duyên (Quan Thiên Lão Nhân nắm). **6 thần công vô chủ** (TC-11 đến TC-16) chưa ai nắm, có thể có qua sự kiện, cơ duyên hoặc thử thách ở địa điểm riêng. Thần Ma Trọng Phủ Quyết đang ghép với đao/gậy vì chưa có loại binh khí "phủ" (cung, ám khí, phủ cần hệ khoảng cách/loại binh khí mới).', '',
      '### Đối chiếu độ mạnh tương đối (**tham khảo, mô phỏng thô theo công thức chung**)', '', 'Tỉ lệ mạnh nhất của thần công so với kĩ năng thường tốt nhất cùng nấc (hệ số phẩm × 1,3^(nấc − nấc bắt đầu)); chỉ để thấy **hình dạng đường cong**, không phải số cân bằng:', '', '| Nấc | Thường tốt nhất | Thần công tốt nhất | Tỉ lệ |', '|---|---|---|---|']
for n, a, b in rows: L.append(f'| {n} | {a} | {b} | {round(b / a, 2) if a else "—"} |')
L += ['', 'Hiểu: theo mô phỏng thô này thần công **mạnh hơn rõ rệt (khoảng 2 đến 4,6 lần)** kĩ năng thường cùng nấc và **khoảng cách lớn dần** ở nấc cao vì kĩ năng thường đã bão hoà. Đúng hướng "không yếu thế dần", nhưng **có thể quá mạnh**: nếu bạn muốn chỉ "nhỉnh hơn" thì giảm hệ số phẩm thần hoặc cho thần công cũng bão hoà chậm; giá trị chờ test (không chỉnh lúc này).', '',
      '## 3. Bán công khai và nguồn học (ngoại lệ cừu hận, đã chốt 2026-11-19)', '', '- Thế lực **bán công pháp công khai, bán thật** (không phải bán chui) thì người ngoài dùng không bị cừu hận. **Hiếm** (cờ `ban_cong_khai`, khoảng một phần mười kĩ năng bản môn); bỏ cơ chế này cũng được.', '- **Học qua mô phỏng nhưng đã mua công pháp thì vẫn ổn:** quy tắc nguồn học: mỗi người nắm một kĩ năng có danh sách **nguồn** (`mua_cong_khai`, `thay_truyen`, `xuat_mon_hop_le`, `tang`, `co_duyen`, `mo_phong`, `hoc_lom`). **Chỉ cần có một nguồn chính đáng** (mua công khai, thầy truyền, xuất môn, tặng, cơ duyên trong ân hạn) thì không bị tính cừu hận; học chỉ bằng mô phỏng hoặc học lỏm thì vẫn có nguy cơ.', '- **Thần công không bán** (không có `ban_cong_khai`).', '',
      '## 2b. Nắm giữ, kế vị và thần công vô chủ (người dùng chốt, 2026-11-19)', '',
      '- **Giới hạn nắm giữ:** **tối đa 3 NPC** cùng nắm một thần công; **người chơi không tính vào giới hạn** (người chơi vẫn cần đủ điều kiện nguồn học).',
      '- **Điều kiện là chức vụ:** với thần công của thế lực, NPC chỉ nắm được khi giữ **một chức vụ điều kiện** (cấp 1–2: người đứng đầu, phó, thái thượng trưởng lão…; tối đa 3 chức vụ khớp với giới hạn). Danh sách chức vụ ở `chuc_vu_dieu_kien`.',
      '- **Kế vị:** nếu người nắm **tử trận hoặc qua đời**, **người kế vị chức vụ đó bắt đầu học** thần công, **nhanh hơn bình thường** (hệ số tham khảo 1,5, cần test). Số người nắm không vượt 3.',
      '- **Cơ duyên và vô chủ:** thần công nắm theo cơ duyên (không theo chức vụ) mà người nắm chết không truyền thì **trở lại vô chủ** (bí tịch tái xuất, có thể thành mục tiêu tranh đoạt).',
      '- **6 thần công vô chủ** (TC-11 đến TC-16): chưa ai nắm, nằm ở địa điểm hoặc sự kiện riêng (kinh cổ Thiền Sơn Tự, di tích Cực Bắc, Ma Thần Trảo Điện, Vô Ảnh Các, Thạch Hành Sơn Mặc Lũy, Thiên Lôn Tuyết Lĩnh). Người chơi **có thể có được** qua sự kiện, cơ duyên, thử thách. NPC tự hành cũng có thể tìm thấy (xác suất rất thấp, chờ chốt).', '',
      '## 2c. Thần công vô chủ: tìm thấy, lộ tin, tranh đoạt (người dùng chốt, 2026-11-19)', '',
      '- **NPC tự hành có thể tìm thấy** thần công vô chủ (xác suất rất thấp).',
      '- **Người đứng đầu thế lực sẽ học nó** nếu một NPC của thế lực có được (người tìm thấy dâng lên; người đứng đầu nắm theo quy tắc chức vụ ở 2b).',
      '- **Lộ tin:** nếu bị lộ thì **lan truyền theo cơ chế game**: qua người bán tin (Khất Hành Bang, tửu quán, Thiên Nhĩ Các) và tin đồn, **không phải sự kiện lan truyền bắt buộc**; tin có thể đúng, sai, trễ.',
      '- **Tranh đoạt:** NPC khác **không sợ** thì có thể **đến đánh chiếm** (tag `tham_vo`, mục tiêu `san_cong_phap`, thế lực hiếu chiến). Người chơi cũng có thể.',
      '- **Khi đánh bại người cầm:** kẻ thắng có thể **giết và lấy công pháp**. Người thua có thể **xin dâng và tự phế công pháp** đó (tự quên, giao lại), **kẻ thắng có thể từ chối và giết**.',
      '- **Không có cơ chế huỷ công pháp** (đã cân nhắc rồi bỏ): thần công chỉ **chuyển chủ** hoặc **trở lại vô chủ**, không bao giờ biến mất khỏi thế giới.', '',
      '## 4. Câu hỏi còn mở', '1. ~~Giới hạn số người nắm~~ → **tối đa 3 NPC, người chơi không tính**, kế vị học nhanh (mục 2b).', '2. **Hệ số phẩm thần** (và cả bảng hạ/trung/thượng/cực) cần test thực tế.', '3. ~~NPC tự hành có tìm thấy thần công vô chủ không~~ → **có, rất hiếm** (mục 2c); còn mở: xác suất cụ thể (cần test) và cách người nắm giữ phản ứng khi bị lộ.', '4. Cần thêm loại binh khí **phủ**, **cung**, **ám khí** khi có hệ khoảng cách.', '']
open(G + r'\27-pham-cap-va-than-cong.md', 'w', encoding='utf-8').write('\n'.join(L))
print(len(OUT), 'thần công OK', rows)
