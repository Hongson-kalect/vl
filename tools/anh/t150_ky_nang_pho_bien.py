"""Hệ võ kĩ / công pháp / tâm pháp: khung dữ liệu + bộ kĩ năng PHỔ BIẾN toàn bản đồ (lớp 1; sau đó đa quốc gia, rồi một quốc gia).
Ra: du_lieu/ky_nang_khung.json (từ điển: chỉ số, nguyên tố, khắc/hợp, trạng thái, binh khí, hình thức tu luyện),
    du_lieu/ky_nang_pho_bien.json (danh sách kĩ năng), 25a-ky-nang-pho-bien.md (bảng tóm tắt).
Mọi con số là HỆ SỐ THAM KHẢO (chưa test); khung ưu tiên cơ chế."""
import json, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'

# ---------------- khung ----------------
STATS = {  # khoá: (tên, vai trò, ghi chú đối chiếu engine hiện tại)
 'khi_huyet': ('Khí huyết', 'máu (HP)', 'hp'),
 'tan_cong': ('Tấn công', 'sát thương gốc', 'atk'),
 'phong_ngu': ('Phòng ngự', 'giảm sát thương nhận', 'def'),
 'toc_do': ('Tốc độ', 'nhịp đòn theo cặp, sinh ra né tránh', 'spd'),
 'the_luc': ('Thể lực', 'thanh thể chất (như hệ cũ): chân tay tốn thể lực; trong trận scale tấn công, phòng ngự, tốc độ', 'body (giữ nguyên)'),
 'thuc_hai': ('Thức hải', 'điểm thức hải: tối đa của tâm lực VÀ điểm chứa công pháp bị động (một con số, đã chốt)', 'tamHai + max mind → gộp'),
 'tam_luc': ('Tâm lực', 'thanh tinh thần (tối đa = điểm thức hải); cạn thì không làm được hành động cần tâm lực; trong trận scale nội công, chính xác, hội tâm', 'mind (giữ lại)'),
 'chinh_xac': ('Chính xác', 'tỉ lệ trúng = chính xác / (chính xác + né tránh)', 'acc'),
 'ne_tranh': ('Né tránh', 'suy ra từ tốc độ, cộng thêm từ kĩ năng', 'eva'),
 'hoi_tam': ('Hội tâm', 'điểm chí mạng. Tỉ lệ chí mạng của mỗi bên = hội tâm mình (nhân khí vận) / (hội tâm mình nhân khí vận + hội tâm đối thủ nhân khí vận); bằng nhau thì cả hai đều 50%', 'thay "sắc bén" (crit)'),
 'xuyen_giap': ('Xuyên giáp', 'bỏ qua một phần phòng ngự', 'pen'),
 'noi_cong': ('Nội công', 'pool để dùng hiệu ứng chủ động; tự hồi mỗi nhịp', 'nc'),
 'hut_mau': ('Hút máu', 'hồi khí huyết theo sát thương', 'ls'),
}
NGUYEN_TO = {  # khoá: tên, nơi tu luyện hợp (gắn vào bản đồ), hiếm
 'hoa': ('Hỏa', ['lo_lua', 'lo_ren', 'nui_lua'], 'pho_thong'),
 'thuy': ('Thủy', ['song_ho', 'bien', 'mua'], 'pho_thong'),
 'loi': ('Lôi', ['bao_giong', 'dinh_nui'], 'it_gap'),
 'am': ('Ám', ['ban_dem', 'hang_dong', 'u_coc'], 'pho_thong'),
 'quang': ('Quang', ['ban_ngay', 'chua_mieu', 'dinh_cao'], 'pho_thong'),
 'phong': ('Phong', ['dinh_nui', 'dong_trong', 'ven_bien'], 'pho_thong'),
 'bang': ('Băng', ['tuyet_son', 'hang_lanh', 'ho_bang'], 'it_gap'),
 'tho': ('Thổ', ['nui_da', 'mo', 'dong_bang'], 'pho_thong'),
 'moc': ('Mộc', ['rung', 'vuon_duoc', 'am_uot'], 'pho_thong'),
 'vo': ('Vô hệ', [], 'pho_thong'),
}
# khắc: A khắc B (A mạnh hơn B). Chu trình thiên nhiên + chu trình trời + chéo; quang/ám khắc nhau. Thang tham khảo.
KHAC = [('thuy', 'hoa'), ('hoa', 'moc'), ('moc', 'tho'), ('tho', 'thuy'), ('loi', 'bang'), ('bang', 'phong'), ('phong', 'loi'), ('loi', 'thuy'), ('tho', 'loi'), ('hoa', 'bang'), ('quang', 'am'), ('am', 'quang')]
HOP = [('thuy', 'moc'), ('moc', 'hoa'), ('hoa', 'tho'), ('phong', 'loi'), ('thuy', 'bang'), ('quang', 'hoa'), ('am', 'phong'), ('tho', 'moc')]
BINH_KHI = {'quyen': 'Quyền thủ', 'gay': 'Gậy', 'kiem': 'Kiếm', 'dao': 'Đao', 'thuong': 'Thương', 'cung': 'Cung (mới)', 'am_khi': 'Ám khí (mới)'}
TRANG_THAI = {  # id: tên, tác dụng, tối đa tầng, nguồn nguyên tố
 'thieu_dot': ('Thiêu đốt', 'mất khí huyết mỗi nhịp (theo tầng)', 3, 'hoa'),
 'am_uot': ('Thấm ướt', 'chịu thêm sát thương lôi và băng; giảm lửa', 3, 'thuy'),
 'te_liet': ('Tê liệt', 'xác suất mất nhịp đòn', 3, 'loi'),
 'mu_toi': ('Mù tối', 'giảm chính xác', 3, 'am'),
 'choi_sang': ('Chói sáng', 'giảm né tránh', 3, 'quang'),
 'chay_mau': ('Rách da', 'mất máu nhẹ mỗi nhịp, hết khi đứng yên', 3, 'phong'),
 'cham': ('Chậm', 'giảm tốc độ', 4, 'bang'),
 'dong_bang': ('Đóng băng', 'mất nhịp khi chồng đủ tầng chậm', 1, 'bang'),
 'nut_giap': ('Nứt giáp', 'giảm phòng ngự', 3, 'tho'),
 'nhiem_doc': ('Nhiễm độc', 'mất khí huyết mỗi nhịp, giảm hồi nội công', 3, 'moc'),
 'troi_buoc': ('Trói buộc', 'giảm tốc độ và né tránh', 2, 'moc'),
 'suy_yeu': ('Suy yếu', 'giảm tấn công', 3, 'vo'),
 'noi_thuong': ('Nội thương', 'giảm nội công tối đa và hồi nội công', 3, 'vo'),
 'hoang_so': ('Hoảng sợ', 'giảm hội tâm', 3, 'am'),
 'choang': ('Choáng', 'mất nhịp 1 lần', 1, 'tho'),
}
HINH_THUC = {
 'tinh_toa': 'ngồi tĩnh tu luyện (tốn tâm lực, ít thể lực)', 'luyen_tap': 'tập đòn / đánh bao cát (tốn thể lực)',
 'thuc_chien': 'thực chiến, tăng thuần thục theo đối thủ', 'tham_ngo': 'tham ngộ, tốn tâm lực nhiều',
 'hap_thu_nguyen_to': 'hấp thụ nguyên tố tự nhiên ở nơi hợp (lò lửa cho hỏa, bão cho lôi, đêm cho ám…)',
 'thay_chi_diem': 'thầy chỉ điểm (nhanh hơn, cần hảo cảm)', 'nhap_dinh': 'nhập định dưỡng tâm (tâm pháp)',
}
TAM_XA = ('cung', 'am_khi')   # tạm tắt: chưa có hệ khoảng cách / tầm xa
NAC = {'co_ban': (1, 6), 'tinh_thong': (5, 11)}   # nấc bắt đầu, nấc tối đa (thang 19 nấc)
TIER = {'co_ban': dict(he_so=1.0, tang=4, y_chat='thap'), 'tinh_thong': dict(he_so=1.8, tang=5, y_chat='vua')}

# ---------------- hồ sơ nguyên tố cho CÔNG PHÁP (công kích) ----------------
# (tên cơ bản, tên tinh thông, dmg, xuyên giáp, trạng thái gây, xác suất, tiêu hao nội công, tiêu hao khác, mô tả hiệu ứng)
CP = {
 'hoa': ('Hỏa Diễm Chưởng', 'Liệt Diễm Ấn', 1.30, 0.00, 'thieu_dot', 0.35, 9, {}, 'đòn lửa gây sát thương cao và thiêu đốt có tầng'),
 'thuy': ('Lưu Thủy Chưởng', 'Cuồng Lan Ấn', 1.10, 0.00, 'am_uot', 0.40, 8, {'the_luc': 2}, 'đòn nước làm thấm ướt: địch chịu thêm sát thương lôi/băng'),
 'loi': ('Dẫn Lôi Chỉ', 'Kinh Lôi Ấn', 1.20, 0.15, 'te_liet', 0.25, 10, {}, 'lôi chỉ xuyên giáp, có xác suất tê liệt đối thủ'),
 'am': ('Ám Ảnh Chỉ', 'Huyền Ám Ấn', 1.10, 0.05, 'mu_toi', 0.35, 7, {'tam_luc': 4}, 'đòn bóng tối che mắt địch; tốn tâm lực, hợp sát chiêu chí mạng (cộng hội tâm)'),
 'quang': ('Thánh Quang Chỉ', 'Phá Tà Quang Ấn', 1.10, 0.00, 'choi_sang', 0.35, 8, {'tam_luc': 3}, 'chói sáng làm địch khó né; khắc ám và ma'),
 'phong': ('Phong Nhận Chưởng', 'Toàn Phong Ấn', 1.00, 0.10, 'chay_mau', 0.30, 6, {'the_luc': 1}, 'nhiều nhát gió nhanh, xuyên giáp nhẹ, rách da'),
 'bang': ('Hàn Sương Chưởng', 'Băng Tinh Ấn', 1.10, 0.00, 'cham', 0.45, 8, {}, 'sương lạnh làm chậm tầng; chồng đủ thì đóng băng'),
 'tho': ('Hoàng Thổ Chưởng', 'Địa Chấn Ấn', 1.25, 0.05, 'nut_giap', 0.35, 9, {'the_luc': 3}, 'đòn nặng gây nứt giáp, có thể gây choáng'),
 'moc': ('Thanh Đằng Chỉ', 'Cổ Mộc Ấn', 0.95, 0.00, 'nhiem_doc', 0.40, 7, {'tam_luc': 2}, 'dây leo trói và độc; hút một ít sinh lực'),
 'vo': ('Phá Khí Chưởng', 'Liệt Không Chỉ', 1.15, 0.10, None, 0.0, 8, {}, 'thuần kình lực, không trạng thái nhưng xuyên giáp ổn định'),
}
# mọi nguyên tố đều có bản tinh thông (quang, ám như hệ thường)
CP_TT = ['hoa', 'thuy', 'loi', 'am', 'quang', 'phong', 'bang', 'tho', 'moc', 'vo']

# ---------------- võ kĩ (binh khí) ----------------
# khoá: (tên cơ bản, tên tinh thông | None, tương thích binh khí, dmg, chính xác, sắc bén, xuyên giáp, trạng thái, xác suất, nc, mô tả)
VK = {
 'quyen': ('Thái Tổ Trường Quyền', 'Thiết Quyền Phá Thạch', {'quyen': 1.2, 'gay': 0.8, 'dao': 0.7, 'kiem': 0.6, 'thuong': 0.6}, 1.00, 0.0, 0.0, 0.0, 'choang', 0.10, 4, 'đòn quyền nặng gọn, thi thoảng làm choáng'),
 'gay': ('Mộc Côn Pháp', 'Hàng Long Côn', {'gay': 1.2, 'thuong': 1.0, 'dao': 0.7, 'kiem': 0.6, 'quyen': 0.6}, 1.00, 0.0, 0.0, 0.0, 'cham', 0.20, 4, 'côn quét làm chậm bước địch'),
 'kiem': ('Tam Tài Kiếm Pháp', 'Truy Phong Kiếm', {'kiem': 1.2, 'dao': 0.8, 'thuong': 0.8, 'gay': 0.6, 'quyen': 0.5}, 0.95, 0.10, 0.10, 0.0, 'chay_mau', 0.20, 5, 'kiếm nhanh, chính xác, dễ chí mạng, rách da'),
 'dao': ('Phách Phong Đao', 'Bá Đao Trảm', {'dao': 1.2, 'kiem': 0.8, 'gay': 0.7, 'thuong': 0.7, 'quyen': 0.5}, 1.20, 0.0, 0.0, 0.0, 'chay_mau', 0.25, 5, 'đao chém nặng, dễ gây chảy máu'),
 'thuong': ('Hồng Anh Thương', 'Phá Giáp Thương', {'thuong': 1.2, 'gay': 1.0, 'kiem': 0.7, 'dao': 0.7, 'quyen': 0.5}, 0.90, 0.05, 0.0, 0.25, 'nut_giap', 0.20, 6, 'thương đâm xuyên giáp, làm nứt giáp'),
 'cung': ('Xạ Tiễn Cơ Bản', 'Liên Châu Tiễn', {'cung': 1.2, 'am_khi': 0.6}, 0.95, 0.20, 0.10, 0.10, None, 0.0, 5, 'bắn xa chính xác; hợp đánh từ xa (cần kĩ thuật vị trí, chưa có trong engine)'),
 'am_khi': ('Phi Tiêu Thủ Pháp', 'Mãn Thiên Hoa Vũ', {'am_khi': 1.2, 'cung': 0.5, 'kiem': 0.4}, 0.80, 0.15, 0.20, 0.0, 'nhiem_doc', 0.20, 4, 'ám khí nhỏ nhanh, tẩm độc được; sát thương gốc thấp'),
}

# ---------------- tâm pháp ----------------
# (tên, nguyên tố, vai trò, chỉ số bị động, hiệu ứng chủ động mô tả, hiệu ứng buff, tiêu hao, hình thức tu luyện, ghi)
TP = [
 ('Xích Dương Tâm Pháp', 'hoa', 'tang_cuong', {'tan_cong': 0.30, 'noi_cong': 0.10}, 'Dương Hoả Quán Thể', 'tăng tấn công, kháng thiêu đốt', {'noi_cong': 8}, ['tinh_toa', 'hap_thu_nguyen_to']),
 ('Chỉ Thủy Tâm Quyết', 'thuy', 'phuc_hoi', {'noi_cong': 0.35, 'thuc_hai': 0.20}, 'Tĩnh Thủy Hộ Thần', 'hồi nội công nhanh trong vài nhịp', {'tam_luc': 6}, ['tinh_toa', 'nhap_dinh']),
 ('Lôi Tức Tâm Pháp', 'loi', 'tang_toc', {'toc_do': 0.25, 'chinh_xac': 0.15}, 'Lôi Quang Bộ', 'tăng tốc độ ngắn, tăng nhịp đòn', {'noi_cong': 9}, ['hap_thu_nguyen_to', 'luyen_tap']),
 ('Ẩn Tức Tâm Pháp', 'am', 'an_than', {'ne_tranh': 0.25, 'hoi_tam': 0.10}, 'Ám Ảnh Liễm Tức', 'né tránh cao, giảm bị để ý; chiêu sau dễ chí mạng', {'tam_luc': 7}, ['nhap_dinh', 'hap_thu_nguyen_to']),
 ('Thanh Minh Tâm Pháp', 'quang', 'hoi_tam', {'hoi_tam': 0.35, 'thuc_hai': 0.15}, 'Thanh Minh Tụ Tâm', 'giải trạng thái xấu, tăng hội tâm một lúc', {'tam_luc': 8}, ['nhap_dinh', 'hap_thu_nguyen_to']),
 ('Ngự Phong Tâm Pháp', 'phong', 'tang_toc', {'toc_do': 0.30, 'ne_tranh': 0.15}, 'Ngự Phong Hành', 'tăng tốc độ và né tránh', {'noi_cong': 7, 'the_luc': 2}, ['luyen_tap', 'hap_thu_nguyen_to']),
 ('Hàn Tâm Quyết', 'bang', 'hoi_tam', {'hoi_tam': 0.30, 'phong_ngu': 0.15}, 'Hàn Tâm Bất Động', 'tăng hội tâm và phòng ngự, kháng chậm và hoảng sợ', {'tam_luc': 6}, ['tinh_toa', 'hap_thu_nguyen_to']),
 ('Hậu Thổ Tâm Pháp', 'tho', 'phong_ngu', {'phong_ngu': 0.40, 'khi_huyet': 0.20}, 'Hậu Thổ Hộ Thể', 'tăng phòng ngự, kháng nứt giáp', {'noi_cong': 8}, ['luyen_tap', 'hap_thu_nguyen_to']),
 ('Hồi Xuân Tâm Pháp', 'moc', 'phuc_hoi', {'khi_huyet': 0.35, 'noi_cong': 0.15}, 'Xuân Hồi Đại Địa', 'hồi khí huyết dần theo nhịp, giải độc', {'tam_luc': 6, 'noi_cong': 4}, ['tinh_toa', 'hap_thu_nguyen_to']),
 ('Dưỡng Sinh Quyết', 'vo', 'the_chat', {'khi_huyet': 0.45, 'noi_cong': 0.35}, 'Trường Sinh Tức', 'tăng tối đa khí huyết và nội công', {'noi_cong': 4}, ['tinh_toa']),
 ('Thiết Bố Sam', 'vo', 'phong_ngu', {'phong_ngu': 0.50, 'khi_huyet': 0.15, 'noi_cong': 0.10}, 'Thiết Bố Phòng Thân', 'giảm sát thương nhận bằng nội công', {'noi_cong': 9, 'the_luc': 3}, ['luyen_tap']),
 ('Định Thần Quyết', 'vo', 'hoi_tam', {'thuc_hai': 0.40, 'hoi_tam': 0.20}, 'Định Thần Thủ Tâm', 'tăng thức hải tối đa và hội tâm, kháng hoảng sợ', {'tam_luc': 7}, ['nhap_dinh']),
 ('Tụ Khí Quyết', 'vo', 'phuc_hoi', {'noi_cong': 0.45}, 'Tụ Khí Quy Nguyên', 'tăng nội công tối đa, hồi nhanh', {'tam_luc': 5}, ['tinh_toa']),
 ('Du Bộ Pháp', 'vo', 'tang_toc', {'toc_do': 0.30, 'ne_tranh': 0.20}, 'Du Thân Bộ', 'tăng tốc độ và né tránh', {'the_luc': 3}, ['luyen_tap']),
]
TP_TT = ['Chỉ Thủy Tâm Quyết', 'Hậu Thổ Tâm Pháp', 'Thanh Minh Tâm Pháp', 'Thiết Bố Sam']   # có bản tinh thông (tên thêm "· Tinh Thông")

sk = []
def sid(prefix, key, tier): return f"{prefix}_{key}_{'1' if tier == 'co_ban' else '2'}"
def lo_nac(t): return NAC[t]

# công pháp
for key, (n1, n2, dmg, pen, tt, xs, nc, extra, mo) in CP.items():
    for t in ('co_ban', 'tinh_thong'):
        if t == 'tinh_thong' and key not in CP_TT: continue
        name = n1 if t == 'co_ban' else n2; k = TIER[t]['he_so']; nb, nm = lo_nac(t)
        cost = {'noi_cong': round(nc * k)}; [cost.__setitem__(a, round(b * k)) for a, b in extra.items()]
        sk.append({'id': sid('cp', key, t), 'ten': name, 'loai': 'cong_phap', 'pham_vi': 'pho_bien', 'pham_cap': 'ha' if t == 'co_ban' else 'trung', 'do_hiem': NGUYEN_TO[key][2], 'nguyen_to': key,
                   'nac_bat_dau': nb, 'nac_toi_da': nm, 'so_tang': TIER[t]['tang'], 'tu_chat_can': {'loai': 'nguyen_to', 'khoa': key, 'muc': TIER[t]['y_chat']},
                   'chi_so_bi_dong': {'tan_cong': round(0.15 * k, 2), **({'xuyen_giap': round(pen * 0.5 * k, 2)} if pen else {})},
                   'hinh_thuc_tu_luyen': (['tinh_toa', 'tham_ngo'] + (['hap_thu_nguyen_to'] if key != 'vo' else [])),
                   'hieu_ung_chu_dong': [{'ten': name, 'mo_ta': mo, 'he_so_sat_thuong': round(dmg * (1 + 0.4 * (k - 1)), 2), 'xuyen_giap': round(pen * k, 2), 'muc_tieu': 'don', 'tieu_hao': cost,
                                          'trang_thai_xau': ([{'trang_thai': tt, 'xac_suat': xs, 'tang': 1}] if tt else [])}],
                   'rieng': {'nguyen_to': key, 'khong_can_binh_khi': True}, 'ghi_chu': 'khung mẫu, hệ số tham khảo'})
# võ kĩ
for key, (n1, n2, aff, dmg, acc, crit, pen, tt, xs, nc, mo) in VK.items():
    for t in ('co_ban', 'tinh_thong'):
        name = n1 if t == 'co_ban' else n2; k = TIER[t]['he_so']; nb, nm = lo_nac(t)
        sk.append({'id': sid('vk', key, t), 'ten': name, 'loai': 'vo_ki', 'pham_vi': 'pho_bien', 'pham_cap': 'ha' if t == 'co_ban' else 'trung', 'do_hiem': 'pho_thong', 'nguyen_to': None,
                   'nac_bat_dau': nb, 'nac_toi_da': nm, 'so_tang': TIER[t]['tang'], 'tu_chat_can': {'loai': 'binh_khi', 'khoa': key, 'muc': TIER[t]['y_chat']},
                   'chi_so_bi_dong': {'tan_cong': round(0.20 * k, 2), **({'chinh_xac': round(acc * k, 2)} if acc else {}), **({'hoi_tam': round(crit * k, 2)} if crit else {}), **({'xuyen_giap': round(pen * k, 2)} if pen else {})},
                   'hinh_thuc_tu_luyen': ['luyen_tap', 'thuc_chien', 'thay_chi_diem'],
                   'hieu_ung_chu_dong': [{'ten': name, 'mo_ta': mo, 'he_so_sat_thuong': round(dmg * (1 + 0.4 * (k - 1)), 2), 'xuyen_giap': round(pen * k, 2), 'muc_tieu': 'don', 'tieu_hao': {'noi_cong': round(nc * k), 'the_luc': round(3 * k)},
                                          'trang_thai_xau': ([{'trang_thai': tt, 'xac_suat': xs, 'tang': 1}] if tt else [])}],
                   'rieng': {'tuong_thich_binh_khi': aff, 'nguyen_to_phu': None}, 'ghi_chu': 'khung mẫu, hệ số tham khảo', 'kich_hoat': key not in TAM_XA, **({'ly_do_tat': 'chưa làm khoảng cách / tầm xa (chiến đấu đứng im)'} if key in TAM_XA else {})})
# tâm pháp
for (name, key, vt, bd, ten_cd, mo_cd, cost, ht) in TP:
    for t in ('co_ban', 'tinh_thong'):
        if t == 'tinh_thong' and name not in TP_TT: continue
        k = TIER[t]['he_so']; nb, nm = lo_nac(t); nm_name = name if t == 'co_ban' else name + ' · Tinh Thông'
        sk.append({'id': sid('tp', f"{key}_{vt}", t) if False else f"tp_{key}_{vt}_{'1' if t == 'co_ban' else '2'}", 'ten': nm_name, 'loai': 'tam_phap', 'pham_vi': 'pho_bien', 'pham_cap': 'ha' if t == 'co_ban' else 'trung', 'do_hiem': NGUYEN_TO[key][2], 'nguyen_to': key,
                   'nac_bat_dau': nb, 'nac_toi_da': nm, 'so_tang': TIER[t]['tang'], 'tu_chat_can': {'loai': 'nguyen_to', 'khoa': key, 'muc': TIER[t]['y_chat']},
                   'chi_so_bi_dong': {a: round(b * k, 2) for a, b in bd.items()},
                   'hinh_thuc_tu_luyen': ht, 'hieu_ung_chu_dong': [{'ten': ten_cd, 'mo_ta': mo_cd, 'muc_tieu': 'ban_than', 'tieu_hao': {a: round(b * k) for a, b in cost.items()}, 'thoi_gian_nhip': 6 + 2 * (k > 1), 'trang_thai_xau': []}],
                   'rieng': {'vai_tro': vt, 'nguyen_to': key}, 'ghi_chu': 'khung mẫu, hệ số tham khảo'})

# ---------------- kiểm tra ----------------
ids = [s['id'] for s in sk]; assert len(ids) == len(set(ids)), 'trùng id'
names = [s['ten'] for s in sk]; assert len(names) == len(set(names)), 'trùng tên'
for s in sk:
    assert 1 <= s['nac_bat_dau'] <= s['nac_toi_da'] <= 19, s['id']
    assert all(a in STATS for a in s['chi_so_bi_dong']), s['id']
    for e in s['hieu_ung_chu_dong']:
        for tx in e.get('trang_thai_xau', []): assert tx['trang_thai'] in TRANG_THAI, s['id']
        assert all(a in ('noi_cong', 'the_luc', 'tam_luc', 'khi_huyet') for a in e['tieu_hao']), s['id']
    for h in s['hinh_thuc_tu_luyen']: assert h in HINH_THUC, s['id']
    if s['loai'] == 'vo_ki': assert all(b in BINH_KHI for b in s['rieng']['tuong_thich_binh_khi']), s['id']
    if s['nguyen_to']: assert s['nguyen_to'] in NGUYEN_TO, s['id']
for el in NGUYEN_TO:
    assert any(s['loai'] == 'cong_phap' and s['nguyen_to'] == el for s in sk), 'thiếu công pháp ' + el
    assert any(s['loai'] == 'tam_phap' and s['nguyen_to'] == el for s in sk), 'thiếu tâm pháp ' + el
for b in BINH_KHI: assert any(s['loai'] == 'vo_ki' and s['tu_chat_can']['khoa'] == b for s in sk), 'thiếu võ kĩ ' + b
for a, b in KHAC + HOP: assert a in NGUYEN_TO and b in NGUYEN_TO

SCALE = {'the_luc': {'tan_cong': 'đầy đủ', 'phong_ngu': 'đầy đủ', 'toc_do': 'nhẹ (0,8 + 0,2×hệ số)'}, 'tam_luc': {'noi_cong': 'đầy đủ', 'chinh_xac': 'nhẹ (0,85 + 0,15×hệ số)', 'hoi_tam': 'phần vượt gốc nhân hệ số'}}
CHI_MANG = {'khoang_ti_le': [0, 100], 'cong_thuc': 'X = HX*KVX / (HX*KVX + HY*KVY); bằng nhau thì 50%', 'khi_van': 'cần kiểm tra thực tế (MVP: cộng (khí vận − 50)/400 vào tỉ lệ chí mạng)'}
PHAM_CAP = {'ha': 'hạ phẩm (phổ thông)', 'trung': 'trung phẩm', 'thuong': 'thượng phẩm', 'cuc': 'cực phẩm (bản môn lõi, bí truyền)', 'than': 'thần công (rất hiếm, đường cong kéo dài)'}
DUONG_CONG = {'bao_hoa': 'tăng theo cảnh giới tới nấc tối đa rồi phẳng/suy dần (mặc định)', 'keo_dai': 'tăng liên tục suốt dải nấc, không suy theo tầng (thần công)'}
khung = {'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_cap': PHAM_CAP, 'duong_cong': DUONG_CONG, 'scale_theo_thanh': SCALE, 'chi_mang': CHI_MANG, 'ghi_chu': 'Khung hệ võ kĩ / công pháp / tâm pháp. Hệ số tham khảo.',
         'chi_so': {k: {'ten': v[0], 'vai_tro': v[1], 'doi_chieu_engine': v[2]} for k, v in STATS.items()},
         'nguyen_to': {k: {'ten': v[0], 'noi_tu_luyen_hop': v[1], 'do_hiem': v[2]} for k, v in NGUYEN_TO.items()},
         'khac': [{'manh': a, 'yeu': b} for a, b in KHAC], 'hop': [{'a': a, 'b': b} for a, b in HOP],
         'binh_khi': BINH_KHI, 'trang_thai': {k: {'ten': v[0], 'tac_dung': v[1], 'toi_da_tang': v[2], 'nguon': v[3]} for k, v in TRANG_THAI.items()},
         'hinh_thuc_tu_luyen': HINH_THUC, 'bac': {k: {'nac_bat_dau': v[0], 'nac_toi_da': v[1], **TIER[k]} for k, v in NAC.items()}}
json.dump(khung, open(D + r'\ky_nang_khung.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_vi': 'pho_bien (lớp 1: toàn bản đồ)', 'kinh_nang': sk}, open(D + r'\ky_nang_pho_bien.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---------------- bảng tóm tắt ----------------
c = collections.Counter((s['loai'], s['tu_chat_can']['muc']) for s in sk)
L = ['# Kĩ năng phổ biến toàn bản đồ (sinh bởi t150_ky_nang_pho_bien.py)', '', '> **Khung mẫu, hệ số tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ky_nang_pho_bien.json`, từ điển: `du_lieu/ky_nang_khung.json`. Thiết kế hệ thống: `25-he-thong-vo-ky-cong-phap-tam-phap.md`.', '',
     f"Tổng **{len(sk)}** kĩ năng: võ kĩ {sum(1 for s in sk if s['loai']=='vo_ki')}, công pháp {sum(1 for s in sk if s['loai']=='cong_phap')}, tâm pháp {sum(1 for s in sk if s['loai']=='tam_phap')}. Bậc: cơ bản (nấc 1–6), tinh thông (nấc 5–11). Phần cao hơn (nấc 11+) để dành cho đa quốc gia / một quốc gia.", '',
     '## Võ kĩ (theo binh khí)', '', '| Binh khí | Cơ bản | Tinh thông | Gây trạng thái |', '|---|---|---|---|']
for key, v in VK.items(): L.append(f"| {BINH_KHI[key]} | {v[0]} | {v[1]} | {TRANG_THAI[v[7]][0] if v[7] else '—'} |")
L += ['', '*Cung và ám khí đang **tạm tắt** (`kich_hoat: false`) vì chưa làm khoảng cách / tầm xa (chiến đấu đứng im).*']
L += ['', '## Công pháp (theo nguyên tố)', '', '| Nguyên tố | Hiếm | Cơ bản | Tinh thông | Trạng thái gây | Nơi tu luyện hợp |', '|---|---|---|---|---|---|']
for key, v in CP.items(): L.append(f"| {NGUYEN_TO[key][0]} | {NGUYEN_TO[key][2]} | {v[0]} | {v[1] if key in CP_TT else '— (để lớp đa quốc gia)'} | {TRANG_THAI[v[4]][0] if v[4] else '—'} | {', '.join(NGUYEN_TO[key][1]) or '—'} |")
L += ['', '## Tâm pháp', '', '| Nguyên tố | Tên | Vai trò | Chỉ số bị động (tham khảo) | Hiệu ứng chủ động | Bản tinh thông |', '|---|---|---|---|---|---|']
for (name, key, vt, bd, ten_cd, mo_cd, cost, ht) in TP: L.append(f"| {NGUYEN_TO[key][0]} | {name} | {vt} | {', '.join(f'{STATS[a][0]} +{b}' for a, b in bd.items())} | {ten_cd}: {mo_cd} | {'có' if name in TP_TT else '—'} |")
L += ['', '## Quan hệ nguyên tố (tham khảo)', '', '- **Khắc** (mạnh → yếu): ' + ', '.join(f'{NGUYEN_TO[a][0]}→{NGUYEN_TO[b][0]}' for a, b in KHAC) + '.', '- **Hợp** (cộng hưởng khi cùng trang bị): ' + ', '.join(f'{NGUYEN_TO[a][0]}–{NGUYEN_TO[b][0]}' for a, b in HOP) + '.', '- **Vô hệ**: trung tính, không khắc không bị khắc.', '']
open(G + r'\25a-ky-nang-pho-bien.md', 'w', encoding='utf-8').write('\n'.join(L))
print(len(sk), dict(collections.Counter(s['loai'] for s in sk)), 'OK')
