"""t201: SỰ KIỆN VẬN HÀNH CỦA THẾ GIỚI (doc 70): danh mục mẫu (đại hội tỉ thí, chiến tranh thế lực, bí cảnh, cơ duyên toàn bản đồ, biến động),
khung vòng đời, ngân sách lịch cho 1 năm game, và MÔ PHỎNG ĐẦU KỲ để kiểm chứng (độ bất ngờ của đại hội, độ dài/thiệt hại chiến tranh, sức chứa bí cảnh,
tranh đoạt cơ duyên, tải hành động NPC). Ra: du_lieu/su_kien_the_gioi.json, du_lieu/su_kien_the_gioi_mo_phong.json. Chạy lại được (seed 201).
Mọi con số là ĐỀ XUẤT, cần test."""
import json, math, random, statistics, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
HE_SO = [1, 3, 6, 12, 20, 35, 60, 100, 160, 260, 420, 700, 1200, 2000, 3500, 7000, 15000, 35000, 100000]   # nấc 1..19 (01 §2)

# ---------------- từ vựng hành động (để NPC chọn ở bộ chọn hành động 33 §2, người chơi cũng dùng) ----------------
VOCAB = {
    'ghi_danh': 'ghi danh tham dự', 'xem': 'đến xem / theo dõi', 'co_vu': 'cổ vũ, kết giao', 'dat_cuoc': 'đặt cược / mua bán quanh hội',
    'thi_dau': 'thi đấu / tỉ thí', 'tham_chien': 'ra trận cho một phe', 'chon_phe': 'chọn phe / đổi phe', 'hoa_giai': 'hoà giải, nói giúp, đứng giữa',
    'hau_can': 'hậu cần, tiếp tế, chữa thương', 'ho_tong': 'hộ tống, mở đường', 'do_tham': 'dò thám, bán tin', 'bao_ve': 'bảo vệ nơi / người', 'rut_lui': 'rút lui, sơ tán',
    'tien_vao': 'tiến vào bí cảnh/di tích', 'tranh_doat': 'tranh đoạt vật', 'ho_ve_vat': 'giữ vật, bảo vệ người nắm vật', 'truy_sat': 'truy sát người nắm vật',
    'ban_tin': 'bán/lan tin', 'dau_gia': 'đấu giá, mua bán vật hiếm', 'cuu_tro': 'cứu trợ, chữa bệnh', 'tri_an': 'điều tra, xử tội', 'thu_hoach': 'thu hoạch thiên tài địa bảo',
    'dung_ngoai': 'đứng ngoài, trục lợi', 'canh_ve': 'canh giữ, giữ trật tự',
}
CHEDO = ('cot_truyen', 'thuong', 'ca_hai')


def P(id, ten, ngay, npc, nguoi, tin='lan_truyen'):
    return {'id': id, 'ten': ten, 'ngay': ngay, 'hanh_dong_npc': npc, 'hanh_dong_nguoi_choi': nguoi, 'tin': tin}


CATALOG = [
    # ===================== ĐẠI HỘI / TỈ THÍ =====================
    {'id': 'DH-01', 'ten': 'Thiên Hạ Võ Lâm Đại Hội', 'nhom': 'dai_hoi', 'mo_ta': 'Đại hội lớn nhất: quần hùng thiên hạ tranh danh hiệu và một phần thưởng lớn. Lần hiếm, báo trước lâu.',
     'chu_the': {'loai': 'lien_minh', 'quy_tac': 'thế lực C0/C1 chính đạo đứng đầu một nước luân phiên (Đại Dực, Vân Thủy, Tuyết Sơn...)', 'ma_the_luc_goi_y': ['C1-01', 'C0-02', 'C0-06']},
     'lich': {'so_lan_moi_van': 1, 'ngay_goi_y': 200, 'bao_truoc_ngay': 40, 'chu_ky_nam': 3},
     'dieu_kien_mo': ['không có chiến tranh toàn nước đang cao điểm', 'chủ đại hội còn tồn tại'], 'dia_diem': {'khu': 'trung_tam (T1) của nước chủ', 'dia_diem_con': ['luan_kiem_dai', 'dien_vo_truong', 'dau_gia']},
     'pha': [P('cong_bo', 'Phát thiệp', 40, ['ban_tin', 'xem'], ['ghi_danh', 'ban_tin']), P('ghi_danh', 'Ghi danh và vòng loại', 15, ['ghi_danh', 'thi_dau'], ['ghi_danh', 'thi_dau', 'dat_cuoc']),
             P('chinh_thuc', 'Các vòng đấu', 8, ['thi_dau', 'xem', 'co_vu', 'dat_cuoc', 'canh_ve'], ['thi_dau', 'xem', 'dat_cuoc', 'co_vu']), P('be_mac', 'Trao thưởng', 2, ['xem', 'ban_tin'], ['xem', 'ban_tin'])],
     'tham_gia': {'so_cho': 64, 'nac_toi_thieu': 7, 'quy_tac': 'cử đại diện thế lực (C0-C3 mỗi nơi 1–2 người mạnh nhất, không bắt buộc) + tự do ghi danh qua vòng loại; người chơi đủ nấc và danh tiếng', 'uu_tien_npc': {'hieu_chien': 0.6, 'danh_vong': 0.5, 'tham_lam': 0.3, 'to_mo': 0.2, 'nhat_gan': 0.02}},
     'giai_quyet': {'npc_vs_npc': 'công thức trận có phương sai (B1, 25 §11): xác suất thắng theo hệ số cảnh giới và nhiễu', 'nguoi_choi': 'trận thật theo hàng đợi (24 §3)', 'quy_tac_dac_biet': 'tỉ thí KHÔNG chết (chốt 2026-11-21, doc 70 §11): thua có thể bị thương nặng; không có tỉ thí sinh tử'},
     'thuong': ['danh hiệu "Thiên hạ đệ nhất" (tag, hiển thị)', 'thần binh/công pháp phẩm cao (nhóm loại trừ, 55 §1)', 'danh tiếng + cống hiến cho thế lực đại diện'],
     'he_qua': ['uy tín thế lực đại diện tăng', 'ân oán sinh ra từ trận đấu (thù hận khi gây thương nặng)', 'chức vụ trống có thể được lấp bởi người thắng (37 §3.1)'], 'che_do': 'ca_hai', 'nhom_loai_tru': 'DH-THIENHA'},
    {'id': 'DH-02', 'ten': 'Đại hội tỉ thí quốc gia', 'nhom': 'dai_hoi', 'mo_ta': 'Mỗi nước một lần mỗi năm do cơ quan thể chế C0 tổ chức, chọn người đại diện và tuyển lính/cống hiến.',
     'chu_the': {'loai': 'the_luc', 'quy_tac': 'thế lực C0 của nước (Triều Đình, Hội Đồng Thành Bang, Vương Đình, Sa Hoàng Phủ, Viện Tăng Già, Hội Tù Trưởng, Huyền Phủ)'},
     'lich': {'so_lan_moi_nam': 7, 'rai_deu_ngay': True, 'bao_truoc_ngay': 20}, 'dieu_kien_mo': ['C0 chủ còn tồn tại', 'không đang bị thôn tính nặng (chế độ cốt truyện)'],
     'dia_diem': {'khu': 'kinh đô của nước (T1)', 'dia_diem_con': ['luan_kiem_dai', 'dien_vo_truong']},
     'pha': [P('cong_bo', 'Cáo thị', 20, ['ban_tin', 'ghi_danh'], ['ghi_danh']), P('chinh_thuc', 'Thi đấu loại trực tiếp', 5, ['thi_dau', 'xem', 'canh_ve'], ['thi_dau', 'xem', 'dat_cuoc']), P('be_mac', 'Phong thưởng', 1, ['xem'], ['xem'])],
     'tham_gia': {'so_cho': 32, 'nac_toi_thieu': 5, 'quy_tac': 'người trong nước ghi danh; thế lực địa phương cử người', 'uu_tien_npc': {'hieu_chien': 0.5, 'danh_vong': 0.5, 'tham_lam': 0.4, 'trong_nghia': 0.2}},
     'giai_quyet': {'npc_vs_npc': 'như DH-01', 'nguoi_choi': 'trận thật'}, 'thuong': ['chức vị võ quan/đại diện (đề nghị chức vụ)', 'bạc, vật phẩm theo nấc', 'danh tiếng trong nước'],
     'he_qua': ['người thắng được tuyển vào thế lực C0 nếu muốn', 'kinh đô đông, giá cả tăng, tin lan nhanh'], 'che_do': 'ca_hai'},
    {'id': 'DH-03', 'ten': 'Hội luận võ / luận đạo / luận kinh theo lĩnh vực', 'nhom': 'dai_hoi', 'mo_ta': 'Kiếm đạo luận kiếm, đạo môn luận đạo, Phật môn luận kinh: điểm số, không giết, đổi công pháp bản môn.',
     'chu_the': {'loai': 'the_luc', 'quy_tac': 'thế lực tầng C2 cùng lĩnh vực (kiem_dao_phai, dao_mon, phat_mon, doc_co_vu, co_quan, dan_duoc)'},
     'lich': {'so_lan_moi_nam': 6, 'bao_truoc_ngay': 15}, 'dieu_kien_mo': ['thế lực chủ còn tồn tại', 'không có thù hận cao giữa các bên mời'], 'dia_diem': {'khu': 'tông môn chủ nhà', 'dia_diem_con': ['luan_kiem_dai', 'bat_nha', 'dien_vo_truong']},
     'pha': [P('cong_bo', 'Mời luận', 15, ['ghi_danh', 'ban_tin'], ['ghi_danh']), P('chinh_thuc', 'Vòng luận', 4, ['thi_dau', 'xem', 'co_vu'], ['thi_dau', 'xem']), P('be_mac', 'Tổng kết', 1, ['xem', 'ban_tin'], ['xem'])],
     'tham_gia': {'so_cho': 16, 'nac_toi_thieu': 6, 'quy_tac': 'đệ tử và khách các môn cùng lĩnh vực; người ngoài có thư mời', 'uu_tien_npc': {'to_mo': 0.4, 'danh_vong': 0.35, 'hieu_chien': 0.25, 'trong_nghia': 0.2}},
     'giai_quyet': {'npc_vs_npc': 'điểm theo tư chất lĩnh vực và hệ số cảnh giới, phương sai nhỏ', 'nguoi_choi': 'trận có luật (không giết) hoặc đối đáp lựa chọn'}, 'thuong': ['cơ hội học công pháp bản môn hợp lệ (không cừu hận, 26 §3)', 'quan hệ giữa các môn'],
     'he_qua': ['quan hệ hai môn tốt lên/xấu đi theo kết quả', 'có thể mở đường hoà giải chiến tranh'], 'che_do': 'ca_hai'},
    {'id': 'DH-04', 'ten': 'Võ quán tỉ thí địa phương', 'nhom': 'dai_hoi', 'mo_ta': 'Tỉ thí nhỏ ở thành/trấn: thử sức, kiếm bạc, được thầy để mắt.', 'chu_the': {'loai': 'khu', 'quy_tac': 'võ quán/hội quán T2-T3 (khuôn 59)'},
     'lich': {'so_lan_moi_khu_moi_nam': 4, 'bao_truoc_ngay': 5}, 'dieu_kien_mo': ['khu có vo_quan hoặc dien_vo_truong'], 'dia_diem': {'khu': 'T2/T3', 'dia_diem_con': ['vo_quan', 'dien_vo_truong']},
     'pha': [P('cong_bo', 'Dán bảng', 5, ['ghi_danh', 'xem'], ['ghi_danh']), P('chinh_thuc', 'Tỉ thí', 1, ['thi_dau', 'xem', 'dat_cuoc'], ['thi_dau', 'xem', 'dat_cuoc'])],
     'tham_gia': {'so_cho': 8, 'nac_toi_thieu': 2, 'quy_tac': 'người trong khu và lân cận', 'uu_tien_npc': {'hieu_chien': 0.4, 'tham_lam': 0.35, 'danh_vong': 0.3}}, 'giai_quyet': {'npc_vs_npc': 'như DH-01', 'nguoi_choi': 'trận thật'},
     'thuong': ['bạc', 'được võ quán nhận làm đệ tử/khách'], 'he_qua': ['danh tiếng nhẹ trong khu'], 'che_do': 'ca_hai'},
    {'id': 'DH-05', 'ten': 'Hội đấu giá thiên hạ', 'nhom': 'dai_hoi', 'mo_ta': 'Thương hội mở đấu giá vật hiếm; không đánh nhau nhưng nảy sinh tranh đoạt sau hội (ghi nhớ người trúng).',
     'chu_the': {'loai': 'the_luc', 'quy_tac': 'thương hội C1/C3 (Cửu Châu Thương Minh, Vạn Bảo...)'}, 'lich': {'so_lan_moi_nam': 4, 'bao_truoc_ngay': 12}, 'dieu_kien_mo': ['thương hội còn tồn tại'],
     'dia_diem': {'khu': 'thành thương nghiệp T1/T2', 'dia_diem_con': ['dau_gia']}, 'pha': [P('cong_bo', 'Phát danh mục', 12, ['ban_tin', 'xem'], ['ban_tin']), P('chinh_thuc', 'Phiên đấu', 1, ['dau_gia', 'xem', 'canh_ve'], ['dau_gia', 'xem'])],
     'tham_gia': {'so_cho': 40, 'nac_toi_thieu': 1, 'quy_tac': 'có vé hoặc đủ bạc; vật lên sàn theo nấc', 'uu_tien_npc': {'tham_lam': 0.4, 'to_mo': 0.2}}, 'giai_quyet': {'npc_vs_npc': 'giá cao nhất thắng; NPC nghèo bỏ', 'nguoi_choi': 'đấu giá thật'},
     'thuong': ['vật phẩm trúng thầu (nguồn đồ hiếm)'], 'he_qua': ['người trúng vật quý bị theo dõi (mở CD-02/CD-01 như nguồn tin)'], 'che_do': 'ca_hai'},
    # ===================== CHIẾN TRANH / TÔNG MÔN CHIẾN =====================
    {'id': 'CT-01', 'ten': 'Tông môn chiến', 'nhom': 'chien_tranh', 'mo_ta': 'Hai môn phái/thế lực C2-C3 giao tranh vì ân oán, địa bàn, bí kíp hoặc kế vị; kéo dài nhiều ngày, nhiều trận.',
     'chu_the': {'loai': 'hai_the_luc', 'quy_tac': 'cặp thế lực có thù hận/tranh chấp (quan hệ thế lực, 02a, 17a) và cùng/kề nhau về địa lý'},
     'lich': {'dong_thoi_toi_da': 3, 'moi_van': '2–4', 'khoi_phat': 'tích tụ căng thẳng vượt ngưỡng (xem §3 doc 70)'}, 'dieu_kien_mo': ['thù hận giữa hai thế lực vượt ngưỡng', 'không có thế lực cao hơn đang hoà giải thành công'],
     'dia_diem': {'khu': 'khu của bên bị đánh; có thể sinh bản đồ vùng chiến (36 §5.3)', 'dia_diem_con': ['son_mon', 'dien_chinh', 'dien_vo_truong', 'kho_vat_tu']},
     'pha': [P('cang_thang', 'Căng thẳng', 15, ['do_tham', 'ban_tin', 'hoa_giai', 'chon_phe'], ['hoa_giai', 'chon_phe', 'ban_tin', 'do_tham']), P('toi_hau_thu', 'Tối hậu thư', 3, ['chon_phe', 'hoa_giai', 'rut_lui'], ['chon_phe', 'hoa_giai']),
             P('giao_tranh', 'Giao tranh', 14, ['tham_chien', 'hau_can', 'bao_ve', 'rut_lui', 'do_tham', 'dung_ngoai'], ['tham_chien', 'hau_can', 'bao_ve', 'hoa_giai', 'rut_lui', 'dung_ngoai', 'do_tham']),
             P('ket_cuc', 'Kết cục', 3, ['hau_can', 'ban_tin', 'rut_lui'], ['hau_can', 'ban_tin', 'tri_an'])],
     'tham_gia': {'so_cho': 'thành viên hai thế lực (theo cấp, 21) + khách mời + người ngoài chọn phe', 'nac_toi_thieu': 1, 'quy_tac': 'NPC thành viên mặc định theo thế lực; NPC ngoài chọn theo tag (trọng nghĩa, tham lam, nhát gan, hiếu chiến) và quan hệ', 'uu_tien_npc': {'hieu_chien': 0.5, 'trong_nghia': 0.4, 'tham_lam': 0.3, 'nhat_gan': 0.05}},
     'giai_quyet': {'npc_vs_npc': 'trận số lượng lớn mỗi ngày (24 §3, 33 §5): sức mạnh gộp theo hệ số cảnh giới, sĩ khí, địa hình; thiệt hại theo tỉ lệ; NPC thân phận có thể tử trận (cap mỗi ván)', 'nguoi_choi': 'nhận trận thật ở vùng chiến; quyết định dừng ở điểm lựa chọn'},
     'thuong': ['chiến lợi phẩm', 'cống hiến/chức vụ cho người lập công', 'danh tiếng'], 'he_qua': ['thua: mất khu/chi đà (đổi chủ), chức vụ trống (37 §3.1), đệ tử tản đi sinh băng tầng 5 (09)', 'thù hận mới giữa các bên và người ngoài đã chọn phe', 'thế lực thắng mạnh hơn nhưng kiệt quệ'], 'che_do': 'ca_hai'},
    {'id': 'CT-02', 'ten': 'Bang hội tranh địa bàn', 'nhom': 'chien_tranh', 'mo_ta': 'Băng nhóm tầng thấp (C4, tầng 5) đánh nhau tranh mỏ, bến, đường buôn; nhỏ, nhanh, nhiều.', 'chu_the': {'loai': 'hai_the_luc', 'quy_tac': 'hai thế lực C4/tầng 5 cùng khu hoặc kề nhau'},
     'lich': {'moi_van': '8–12', 'dong_thoi_toi_da': 6}, 'dieu_kien_mo': ['mỏ/bến/đường có giá trị', 'áp lực tag tham vọng cao'], 'dia_diem': {'khu': 'T3/T4 có mỏ hoặc bến', 'dia_diem_con': ['mo', 'ben_tau', 'bai_ngoai']},
     'pha': [P('cang_thang', 'Va chạm', 5, ['do_tham', 'chon_phe'], ['chon_phe', 'hoa_giai']), P('giao_tranh', 'Hỗn chiến', 4, ['tham_chien', 'rut_lui', 'dung_ngoai'], ['tham_chien', 'hoa_giai', 'dung_ngoai']), P('ket_cuc', 'Chia chác', 1, ['ban_tin'], ['ban_tin'])],
     'tham_gia': {'so_cho': 'băng viên + người ngoài thuê/giúp', 'nac_toi_thieu': 1, 'quy_tac': 'như CT-01 thu nhỏ', 'uu_tien_npc': {'hieu_chien': 0.4, 'tham_lam': 0.4}}, 'giai_quyet': {'npc_vs_npc': 'như CT-01 thu nhỏ', 'nguoi_choi': 'trận thật hoặc đứng ngoài'},
     'thuong': ['quyền khai thác mỏ/bến', 'bạc'], 'he_qua': ['mỏ đổi chủ', 'dân khu chịu thiệt (sự kiện địa phương chạm vào)'], 'che_do': 'ca_hai'},
    {'id': 'CT-03', 'ten': 'Biên chiến quốc gia', 'nhom': 'chien_tranh', 'mo_ta': 'Giao tranh theo mùa ở biên giới: Khuyết Môn (Đại Dực–Thiết Lân), hải lộ Đông, Con Đường Tơ Lụa.',
     'chu_the': {'loai': 'hai_nuoc', 'quy_tac': 'cặp nước thù địch/căng thẳng theo 02a (mạch căng thẳng có sẵn ở 01 §10)', 'cap_nuoc_goi_y': [['dai_duc', 'thiet_lan'], ['van_thuy', 'phu_hai'], ['sa_da', 'van_thuy']]},
     'lich': {'moi_nam': '1–3', 'mua': 'đông (Khuyết Môn), quanh năm (hải lộ)'}, 'dieu_kien_mo': ['thảo nguyên cạn lương / hải phỉ lộng hành / khái phỉ chặn đường', 'không có hiệp ước hoà bình mới ký'],
     'dia_diem': {'khu': 'ải biên giới (Khuyết Môn Quan, bến hải lộ, trạm dịch)', 'dia_diem_con': ['khuyet_mon_quan', 'doanh_bien_phong', 'bai_chien_truong']},
     'pha': [P('cang_thang', 'Điều quân', 20, ['do_tham', 'hau_can', 'chon_phe', 'ho_tong'], ['hau_can', 'do_tham', 'chon_phe', 'ho_tong']), P('giao_tranh', 'Chiến dịch', 20, ['tham_chien', 'hau_can', 'bao_ve', 'rut_lui'], ['tham_chien', 'hau_can', 'bao_ve', 'rut_lui', 'dung_ngoai']), P('ket_cuc', 'Đình chiến', 5, ['hoa_giai', 'ban_tin'], ['hoa_giai', 'ban_tin'])],
     'tham_gia': {'so_cho': 'quân và võ quan hai nước; người ngoài làm lính đánh thuê, tiêu cục, hậu cần', 'nac_toi_thieu': 1, 'quy_tac': 'chức vụ quân sự (Trấn Bắc Đại Tướng Quân, Đại Tướng Kỵ Binh...) tự điều quân; NPC khác theo hợp đồng/tag', 'uu_tien_npc': {'hieu_chien': 0.4, 'trong_nghia': 0.3, 'tham_lam': 0.3}},
     'giai_quyet': {'npc_vs_npc': 'trận quy mô lớn theo ngày, địa hình ải và nguồn lương', 'nguoi_choi': 'trận thật ở vùng chiến, nhiệm vụ hậu cần/hộ tống/dò thám'}, 'thuong': ['quân công', 'giá thuê cao', 'chiến lợi phẩm'],
     'he_qua': ['ranh giới ảnh hưởng đổi', 'tin chiến sự lan khắp nước, giá lương thực biến động', 'có thể kéo thế lực xuyên quốc (Thiên Lang Minh, tiêu cục) vào'], 'che_do': 'ca_hai'},
    {'id': 'CT-04', 'ten': 'Thanh trừng giang hồ', 'nhom': 'chien_tranh', 'mo_ta': 'Cơ quan thể chế (Huyền Ảnh Vệ, Triều Đình, Huyền Phủ) truy diệt một thế lực bị coi là phản/ma đạo; bất đối xứng.',
     'chu_the': {'loai': 'the_luc_va_muc_tieu', 'quy_tac': 'C0 chính quyền + một thế lực C2-C4 bị truy nã (ma giáo, sát thủ, bang phái nổi loạn)'}, 'lich': {'moi_van': '1–2'},
     'dieu_kien_mo': ['thế lực mục tiêu gây thù hận/tội nặng với chính quyền', 'chính quyền đủ sức'], 'dia_diem': {'khu': 'khu của mục tiêu', 'dia_diem_con': ['nha_mon', 'nha_lao', 'hang_o']},
     'pha': [P('cang_thang', 'Lệnh truy nã', 10, ['do_tham', 'ban_tin', 'rut_lui'], ['ban_tin', 'do_tham']), P('giao_tranh', 'Vây quét', 7, ['tham_chien', 'rut_lui', 'bao_ve', 'tri_an'], ['tham_chien', 'bao_ve', 'rut_lui', 'tri_an']), P('ket_cuc', 'Giải quyết', 2, ['tri_an', 'ban_tin'], ['tri_an', 'ban_tin'])],
     'tham_gia': {'so_cho': 'quan binh và võ lâm chính đạo; mục tiêu và người che chở', 'nac_toi_thieu': 1, 'quy_tac': 'treo thưởng (37 §1); người chơi có thể theo hai phía', 'uu_tien_npc': {'trong_nghia': 0.4, 'tham_lam': 0.35, 'hieu_chien': 0.3}},
     'giai_quyet': {'npc_vs_npc': 'như CT-01', 'nguoi_choi': 'nhận nhiệm vụ treo thưởng/che chở'}, 'thuong': ['tiền thưởng truy nã', 'chức vụ chính quyền'], 'he_qua': ['thế lực mục tiêu tan hoặc ẩn; đệ tử thành băng tầng 5', 'chính quyền uy tín tăng'], 'che_do': 'ca_hai'},
    # ===================== BÍ CẢNH =====================
    {'id': 'BC-01', 'ten': 'Bí cảnh định kỳ (thiên tượng mở cửa)', 'nhom': 'bi_canh', 'mo_ta': 'Cửa bí cảnh mở theo thiên tượng trong vài chục ngày; nhiều tầng, giới hạn nấc và số người; đóng cửa là hết.',
     'chu_the': {'loai': 'thien_nhien', 'quy_tac': 'khu do sự kiện sinh (60): ô dự trữ ngoài bản đồ lớn hoặc cửa ẩn gắn vào khu thật'}, 'lich': {'moi_van': '4–6', 'thoi_han_ngay': [10, 20], 'bao_truoc_ngay': 7},
     'dieu_kien_mo': ['thiên tượng (ngày trăng, nhật thực, mùa)', 'chưa quá số bí cảnh mở đồng thời (3)'], 'dia_diem': {'khu': 'khu ngoài bản đồ + cửa vào là địa điểm ẩn trong khu thật (60 §2)', 'dia_diem_con': ['cua_vao_an', 'vung_ngoai', 'vung_sau', 'di_tich']},
     'pha': [P('dau_hieu', 'Dấu hiệu', 7, ['do_tham', 'ban_tin', 'ghi_danh'], ['do_tham', 'ban_tin']), P('mo_cua', 'Mở cửa', 12, ['tien_vao', 'tranh_doat', 'bao_ve', 'rut_lui', 'truy_sat', 'canh_ve'], ['tien_vao', 'tranh_doat', 'ho_tong', 'bao_ve', 'rut_lui', 'truy_sat']),
             P('dong_cua', 'Đóng cửa', 1, ['rut_lui'], ['rut_lui']), P('hau_qua', 'Sau bí cảnh', 5, ['ban_tin', 'truy_sat', 'ho_ve_vat'], ['ban_tin', 'truy_sat', 'ho_ve_vat'])],
     'tham_gia': {'so_cho': 24, 'nac_toi_thieu': 5, 'nac_toi_da': 14, 'quy_tac': 'đủ nấc, có vé/ biết cửa (độ quen, 29 §5.7); người chưa ra khi cửa đóng bị kẹt (tử vong hoặc mất vật)', 'uu_tien_npc': {'to_mo': 0.4, 'tham_lam': 0.45, 'hieu_chien': 0.3, 'nhat_gan': 0.03}},
     'giai_quyet': {'npc_vs_npc': 'điểm sống sót theo nấc so với tầng, may rủi, hợp tác; tranh chấp vật quý thành trận', 'nguoi_choi': 'đi trong bản đồ nhỏ của bí cảnh (khuôn vung_yeu_thu mở rộng)'},
     'thuong': ['vật phẩm/công pháp độc nhất mỗi bí cảnh (nhóm loại trừ)', 'nguyên liệu cao cấp', 'tăng tư chất'], 'he_qua': ['người nắm vật bị truy sát sau khi ra', 'thế lực cử người tăng/hao quân', 'bí cảnh đóng rồi biến mất (khu bị xoá)'], 'che_do': 'ca_hai', 'nhom_loai_tru': 'BC-VAT'},
    {'id': 'BC-02', 'ten': 'Di tích cổ mở', 'nhom': 'bi_canh', 'mo_ta': 'Di tích trong vùng yêu thú (VY-xx) lộ ra sau mưa lũ/động đất; thấp hơn bí cảnh, canh gác bởi thú vùng.', 'chu_the': {'loai': 'thien_nhien', 'quy_tac': 'vùng yêu thú có di_tich (68 §2)'},
     'lich': {'moi_van': '6–10', 'thoi_han_ngay': [5, 10]}, 'dieu_kien_mo': ['vùng thú có cơ duyên', 'thiên tai/mưa'], 'dia_diem': {'khu': 'vùng yêu thú', 'dia_diem_con': ['di_tich', 'vung_sau']},
     'pha': [P('dau_hieu', 'Lộ ra', 3, ['do_tham', 'ban_tin'], ['do_tham']), P('mo_cua', 'Có thể vào', 6, ['tien_vao', 'tranh_doat', 'rut_lui'], ['tien_vao', 'tranh_doat', 'rut_lui']), P('hau_qua', 'Sau đó', 2, ['ban_tin'], ['ban_tin'])],
     'tham_gia': {'so_cho': 12, 'nac_toi_thieu': 3, 'quy_tac': 'theo nấc khuyến nghị vùng', 'uu_tien_npc': {'to_mo': 0.35, 'tham_lam': 0.4, 'hieu_chien': 0.2}}, 'giai_quyet': {'npc_vs_npc': 'như BC-01', 'nguoi_choi': 'sự kiện vùng thú (68 §3)'},
     'thuong': ['vật cổ, nguyên liệu bậc cao'], 'he_qua': ['thú vùng bị khuấy động'], 'che_do': 'ca_hai'},
    {'id': 'BC-03', 'ten': 'Cố đô ngoài đại lục', 'nhom': 'bi_canh', 'mo_ta': 'Thế giới ẩn ngoài bản đồ lớn, rất hiếm; có đồ thị nhỏ riêng, tích hợp cốt truyện đại kiếp (chế độ cốt truyện).', 'chu_the': {'loai': 'thien_nhien', 'quy_tac': 'ô dự trữ ngoài bản đồ (60 §5, mẫu DD-MAU-03)'},
     'lich': {'moi_van': '0–1', 'thoi_han_ngay': [20, 30], 'chi_pha_dai_kiep': ['P1', 'P2']}, 'dieu_kien_mo': ['chế độ cốt truyện', 'tin đại kiếp đã lan'], 'dia_diem': {'khu': 'ngoài bản đồ', 'dia_diem_con': ['cua_vao_an', 'dien_chinh', 'hau_son']},
     'pha': [P('dau_hieu', 'Điềm báo', 10, ['do_tham', 'ban_tin'], ['do_tham']), P('mo_cua', 'Mở cửa', 20, ['tien_vao', 'tranh_doat', 'bao_ve', 'rut_lui'], ['tien_vao', 'tranh_doat', 'bao_ve', 'rut_lui'])],
     'tham_gia': {'so_cho': 16, 'nac_toi_thieu': 12, 'quy_tac': 'cao tầng; chỉ biết cửa nếu có mảnh sự thật (15 §4)', 'uu_tien_npc': {'to_mo': 0.5, 'tham_lam': 0.3}}, 'giai_quyet': {'npc_vs_npc': 'như BC-01 nhưng nguy hiểm cao', 'nguoi_choi': 'đồ thị riêng'},
     'thuong': ['mảnh sự thật về Tu Chân giới', 'công pháp tối cao'], 'he_qua': ['khóa cốt truyện đại kiếp', 'thay đổi thái độ thế lực lớn'], 'che_do': 'cot_truyen'},
    # ===================== CƠ DUYÊN TOÀN BẢN ĐỒ =====================
    {'id': 'CD-01', 'ten': 'Thần công / thần binh xuất thế', 'nhom': 'co_duyen_toan_ban', 'mo_ta': 'Vật vô chủ (6 thần công TC-11..16 và vài thần binh) lộ ra: tin lan khắp nơi, ai cũng tranh; người nắm vật thành mục tiêu.',
     'chu_the': {'loai': 'vat', 'quy_tac': 'kho thần công vô chủ (27 §2c) và thần binh; vị trí chọn lúc tạo ván; xuất thế theo lịch hoặc do NPC tự hành tìm được (rất hiếm)'}, 'lich': {'moi_van': '3–5', 'khoang_cach_toi_thieu_ngay': 40},
     'dieu_kien_mo': ['vật chưa có chủ', 'chưa quá số vật xuất thế đồng thời (2)'], 'dia_diem': {'khu': 'vùng yêu thú/cấm địa/bí cảnh (68, 60)', 'dia_diem_con': ['di_tich', 'vung_sau']},
     'pha': [P('lo_tin', 'Lộ tin', 5, ['ban_tin', 'do_tham', 'truy_sat'], ['ban_tin', 'do_tham']), P('tranh_doat', 'Tranh đoạt', 25, ['tranh_doat', 'truy_sat', 'ho_ve_vat', 'bao_ve', 'rut_lui', 'ban_tin'], ['tranh_doat', 'truy_sat', 'ho_ve_vat', 'bao_ve', 'ban_tin', 'rut_lui']),
             P('ngoi_nghi', 'Ổn định', 10, ['ho_ve_vat', 'ban_tin'], ['ho_ve_vat', 'ban_tin'])],
     'tham_gia': {'so_cho': 'không giới hạn', 'nac_toi_thieu': 1, 'quy_tac': 'ai biết tin theo độ quen; người nắm vật hiển thị khi dùng', 'uu_tien_npc': {'tham_lam': 0.55, 'hieu_chien': 0.35, 'to_mo': 0.3, 'nhat_gan': 0.02}},
     'giai_quyet': {'npc_vs_npc': 'chuỗi trận quyền sở hữu: người thắng giữ/giết hoặc nhận dâng (27 §2c); người thua tự phế xin dâng, có thể bị từ chối và giết', 'nguoi_choi': 'trận thật, chạy trốn, hộ tống'},
     'thuong': ['thần công/thần binh (tối đa 3 NPC nắm thần công, người chơi không tính)'], 'he_qua': ['không có cơ chế huỷ công pháp', 'thế lực người nắm vật bị nhắm', 'tin lan làm thay đổi chiến tranh (CT-01 thêm cớ)'], 'che_do': 'ca_hai', 'nhom_loai_tru': 'CD-THANCONG'},
    {'id': 'CD-02', 'ten': 'Linh dược / thiên tài địa bảo chín muồi', 'nhom': 'co_duyen_toan_ban', 'mo_ta': 'Thảo mộc/khoáng quý chín theo mùa ở nơi nhất định; có thời hạn, thú canh giữ.', 'chu_the': {'loai': 'thien_nhien', 'quy_tac': 'vùng yêu thú/rừng/núi/đầm, chọn lúc tạo ván'},
     'lich': {'moi_van': '8–12', 'thoi_han_ngay': [7, 15]}, 'dieu_kien_mo': ['mùa/thiên tượng hợp'], 'dia_diem': {'khu': 'vùng thú hoặc bãi ngoài', 'dia_diem_con': ['diem_thu_thap', 'vung_sau']},
     'pha': [P('dau_hieu', 'Hương lạ', 3, ['do_tham', 'ban_tin', 'thu_hoach'], ['do_tham', 'ban_tin']), P('chin', 'Chín muồi', 8, ['thu_hoach', 'tranh_doat', 'bao_ve', 'ho_ve_vat'], ['thu_hoach', 'tranh_doat', 'bao_ve', 'ho_ve_vat'])],
     'tham_gia': {'so_cho': 'không giới hạn', 'nac_toi_thieu': 1, 'quy_tac': 'ai biết nơi', 'uu_tien_npc': {'tham_lam': 0.4, 'to_mo': 0.35}}, 'giai_quyet': {'npc_vs_npc': 'ai đến trước hạ thú canh giữ; tranh chấp thành trận', 'nguoi_choi': 'sự kiện vùng thú'},
     'thuong': ['nguyên liệu cao cấp (đan đột phá, 34)'], 'he_qua': ['nguyên liệu hiếm vào thị trường', 'vùng thú bị khuấy động'], 'che_do': 'ca_hai'},
    {'id': 'CD-03', 'ten': 'Truyền thừa cao nhân', 'nhom': 'co_duyen_toan_ban', 'mo_ta': 'Cao nhân ẩn thế sắp viên tịch mở truyền thừa: chọn người theo tâm tính, không theo sức mạnh.', 'chu_the': {'loai': 'nguoi', 'quy_tac': 'ẩn thế cao nhân (NPK, không được bảo vệ, 24 §1.5)'},
     'lich': {'moi_van': '1–2', 'thoi_han_ngay': [20, 30]}, 'dieu_kien_mo': ['cao nhân còn sống và già'], 'dia_diem': {'khu': 'khu ẩn (60)', 'dia_diem_con': ['cua_vao_an', 'hau_son']},
     'pha': [P('lo_tin', 'Tin thấp thoáng', 10, ['ban_tin', 'do_tham'], ['ban_tin', 'do_tham']), P('thu_thach', 'Thử tâm', 10, ['tien_vao', 'tranh_doat'], ['tien_vao']), P('chon', 'Chọn truyền nhân', 2, ['rut_lui'], ['rut_lui'])],
     'tham_gia': {'so_cho': 8, 'nac_toi_thieu': 8, 'quy_tac': 'qua thử tâm (dấu ấn đạo đức, 41 §11)', 'uu_tien_npc': {'trong_nghia': 0.4, 'nhan_tu': 0.35, 'to_mo': 0.3}}, 'giai_quyet': {'npc_vs_npc': 'điểm theo dấu ấn nhân hậu/tội của từng NPC', 'nguoi_choi': 'chuỗi thử thách lựa chọn'},
     'thuong': ['công pháp/thần công, chức vụ truyền nhân'], 'he_qua': ['truyền nhân nắm công pháp, có thể bị truy sát'], 'che_do': 'ca_hai'},
    # ===================== BIẾN ĐỘNG (mở rộng) =====================
    {'id': 'BD-01', 'ten': 'Thiên tai / dịch bệnh diện rộng', 'nhom': 'bien_dong', 'mo_ta': 'Hạn, lũ, dịch bệnh trong một vùng; thúc đẩy cứu trợ, di cư, sinh băng, giá lương thực.', 'chu_the': {'loai': 'thien_nhien', 'quy_tac': 'vùng nông nghiệp/sông'},
     'lich': {'moi_van': '2–4', 'thoi_han_ngay': [20, 40]}, 'dieu_kien_mo': ['mùa/thiên tượng'], 'dia_diem': {'khu': 'nhiều khu T3-T4', 'dia_diem_con': ['y_quan', 'nha_truong_thon', 'phuong_thi']},
     'pha': [P('xuat_hien', 'Khởi phát', 5, ['cuu_tro', 'rut_lui', 'ban_tin'], ['cuu_tro', 'ban_tin']), P('cao_diem', 'Cao điểm', 15, ['cuu_tro', 'hau_can', 'rut_lui', 'dung_ngoai'], ['cuu_tro', 'hau_can', 'dung_ngoai']), P('lui', 'Lắng', 10, ['hau_can'], ['hau_can'])],
     'tham_gia': {'so_cho': 'mọi người trong vùng', 'nac_toi_thieu': 1, 'quy_tac': 'tự nguyện', 'uu_tien_npc': {'nhan_tu': 0.4, 'trong_nghia': 0.3, 'tham_lam': 0.1}}, 'giai_quyet': {'npc_vs_npc': 'tỉ lệ cứu trợ đủ/thiếu', 'nguoi_choi': 'cứu trợ, trục lợi (dấu ấn)'},
     'thuong': ['hảo cảm khu vực', 'danh tiếng'], 'he_qua': ['dân tản, sinh băng thổ phỉ (SK-01 trong 10)', 'giá lương thực tăng'], 'che_do': 'ca_hai'},
    {'id': 'BD-02', 'ten': 'Đại lễ / tang lễ chấn động', 'nhom': 'bien_dong', 'mo_ta': 'Lễ kế vị, hôn lễ liên minh hoặc tang lễ của người lớn; quần hùng tụ về, ân oán nổi lên.', 'chu_the': {'loai': 'the_luc', 'quy_tac': 'thế lực C0-C2 (kế vị: 37 §3.1)'},
     'lich': {'moi_van': '3–5'}, 'dieu_kien_mo': ['chức vụ cao đổi chủ hoặc liên minh ký'], 'dia_diem': {'khu': 'trụ sở thế lực', 'dia_diem_con': ['dien_chinh', 'quan_tro']},
     'pha': [P('chuan_bi', 'Chuẩn bị', 7, ['ban_tin', 'xem', 'hau_can'], ['xem', 'ban_tin']), P('dien_ra', 'Diễn ra', 3, ['xem', 'co_vu', 'canh_ve', 'do_tham'], ['xem', 'co_vu', 'canh_ve', 'do_tham'])],
     'tham_gia': {'so_cho': 'khách mời và người xem', 'nac_toi_thieu': 1, 'quy_tac': 'thư mời hoặc tự đến', 'uu_tien_npc': {'to_mo': 0.4, 'danh_vong': 0.3}}, 'giai_quyet': {'npc_vs_npc': 'quan hệ giữa các khách', 'nguoi_choi': 'sự kiện thế lực (45)'},
     'thuong': ['quan hệ', 'tin tức'], 'he_qua': ['nơi tụ hội dễ phát sinh tập kích/ám sát'], 'che_do': 'ca_hai'},
]

# ---------------- ngân sách lịch cho 365 ngày (đề xuất) ----------------
NGAN_SACH = {'DH-01': 1, 'DH-02': 7, 'DH-03': 6, 'DH-04': 24, 'DH-05': 4, 'CT-01': 3, 'CT-02': 10, 'CT-03': 3, 'CT-04': 1, 'BC-01': 5, 'BC-02': 8, 'BC-03': 1, 'CD-01': 4, 'CD-02': 10, 'CD-03': 2, 'BD-01': 3, 'BD-02': 4}

# ---------------- kiểm tra cấu trúc ----------------
res = []
def chk(n, o, d=''): res.append((n, o, d))
dia_diem_keys = set(ld('khuon_dia_diem')['danh_muc'])
extra_ok = {'luan_kiem_dai', 'dien_vo_truong', 'dau_gia', 'son_mon', 'dien_chinh', 'kho_vat_tu', 'khuyet_mon_quan', 'doanh_bien_phong', 'bai_chien_truong', 'mo', 'ben_tau', 'bai_ngoai', 'hang_o', 'nha_mon', 'nha_lao',
            'cua_vao_an', 'vung_ngoai', 'vung_sau', 'di_tich', 'diem_thu_thap', 'bat_nha', 'vo_quan', 'hau_son', 'y_quan', 'nha_truong_thon', 'phuong_thi', 'quan_tro'}
bad_act = [(c['id'], p['id'], a) for c in CATALOG for p in c['pha'] for a in p['hanh_dong_npc'] + p['hanh_dong_nguoi_choi'] if a not in VOCAB]
chk('mọi hành động trong pha thuộc từ vựng', not bad_act, bad_act[:5])
bad_dd = [(c['id'], d) for c in CATALOG for d in c['dia_diem']['dia_diem_con'] if d not in dia_diem_keys and d not in extra_ok]
chk('mọi địa điểm con thuộc danh mục địa điểm (59) hoặc loại đã có', not bad_dd, bad_dd[:5])
chk('chế độ hợp lệ', all(c['che_do'] in CHEDO for c in CATALOG))
chk('mọi mẫu có đủ khoá bắt buộc', all(all(k in c for k in ('id', 'ten', 'nhom', 'chu_the', 'lich', 'dieu_kien_mo', 'pha', 'tham_gia', 'giai_quyet', 'thuong', 'he_qua', 'che_do')) for c in CATALOG))
chk('id duy nhất và ngân sách khớp danh mục', len({c['id'] for c in CATALOG}) == len(CATALOG) and set(NGAN_SACH) == {c['id'] for c in CATALOG})
data_tc = ld('ky_nang_than_cong'); tc = {x['id'] for x in data_tc['kinh_nang']}
chk('thần công vô chủ TC-11..16 có trong dữ liệu (CD-01)', all(f'TC-{i}' in tc for i in range(11, 17)), sorted(tc)[:3])
vy = ld('vung_yeu_thu_khu')['vung']
chk('có đủ vùng thú có di tích cho BC-02', sum(1 for z in vy if z.get('co_duyen')) >= 6, sum(1 for z in vy if z.get('co_duyen')))
TH = ld('the_luc')
chk('thế lực chủ gợi ý của DH-01 có thật', all(any(t['id'] == k for t in TH) for k in CATALOG[0]['chu_the']['ma_the_luc_goi_y']), CATALOG[0]['chu_the']['ma_the_luc_goi_y'])

# ---------------- mô phỏng đầu kỳ ----------------
rng = random.Random(201)
TAGS = ['hieu_chien', 'tham_lam', 'to_mo', 'trong_nghia', 'nhat_gan', 'nhan_tu', 'danh_vong', 'chinh_truc', 'da_nghi']
TAG_W = [0.16, 0.12, 0.12, 0.12, 0.12, 0.10, 0.10, 0.08, 0.08]
class NPC:
    __slots__ = ('id', 'nac', 'tag', 'luc', 'power', 'chet')
def nac_ngau_nhien():
    r = rng.random()
    if r < 0.62: return rng.randint(1, 6)
    if r < 0.88: return rng.randint(7, 11)
    if r < 0.975: return rng.randint(12, 15)
    return rng.randint(16, 18)
H = ld('ho_so_the_luc')['the_luc']; TLID = sorted(H)
POP = []
for i in range(748):
    n = NPC(); n.id = i; n.nac = nac_ngau_nhien(); n.tag = rng.choices(TAGS, TAG_W)[0]; n.luc = rng.choice(TLID) if rng.random() < 0.38 else None
    n.power = HE_SO[n.nac - 1] * rng.lognormvariate(0, 0.25); n.chet = False; POP.append(n)
def muon_tham_gia(n, uu): return rng.random() < uu.get(n.tag, 0.05)

# --- tỉ thí: ba cơ chế so sánh ---
CAU_HINH = {'tho': (1.0, 0.45), 'nen': (0.4, 0.55), 'hang_muc': (0.4, 0.55)}   # (số mũ nén hệ số cảnh giới, độ nhiễu): kĩ thuật/khắc chế/luật thi đấu bù chênh lệch (01 §1)
def thang(a, b, mu, sg): return mu * math.log(a.power) + rng.gauss(0, sg) >= mu * math.log(b.power) + rng.gauss(0, sg)
def bracket(ds, mu, sg):
    cur = ds[:]; rng.shuffle(cur); chet = 0
    while len(cur) > 1:
        nxt = []
        for i in range(0, len(cur) - 1, 2):
            a, b = cur[i], cur[i + 1]; w = a if thang(a, b, mu, sg) else b; l = b if w is a else a
            if w.power / l.power > 6 and rng.random() < 0.015: chet += 1
            nxt.append(w)
        if len(cur) % 2: nxt.append(cur[-1])
        cur = nxt
    return cur[0], chet
HANG = [(5, 8), (9, 12), (13, 15), (16, 18)]
def mo_phong_dai_hoi(spec, mode, lan=300):
    ket = collections.Counter(); nac_thang = []; so = []
    uu = spec['tham_gia']['uu_tien_npc']; cho = spec['tham_gia']['so_cho']; lo = spec['tham_gia']['nac_toi_thieu']; mu, sg = CAU_HINH[mode]
    for _ in range(lan):
        ds = [n for n in POP if n.nac >= lo and muon_tham_gia(n, uu)]; so.append(len(ds)); ds.sort(key=lambda n: -n.power)
        if len(ds) > cho: ds = ds[:cho // 2] + rng.sample(ds[cho // 2:], cho - cho // 2)
        rank = {n.id: i for i, n in enumerate(sorted(ds, key=lambda n: -n.power))}
        if mode == 'hang_muc':   # mỗi hạng cảnh giới một bảng, chung kết giữa các nhà vô địch hạng
            ch = []
            for l, h in HANG:
                g = [n for n in ds if l <= n.nac <= h]
                if g:
                    w, c = bracket(g, mu, sg); ch.append(w); ket['chet'] += c
                    if len(g) >= 4: ket['hang_%d_n' % l] += 1; ket['hang_%d_top' % l] += w.power == max(x.power for x in g)
            w, c = bracket(ch, 0.22, 0.7) if len(ch) > 1 else (ch[0], 0); ket['chet'] += c
        else: w, c = bracket(ds, mu, sg); ket['chet'] += c
        r = rank[w.id]; nac_thang.append(w.nac); ket['top1'] += r == 0; ket['top4'] += r < 4; ket['ngoai10'] += r >= 10; ket['nac_thap'] += w.nac <= 11
    return {'so_nguoi_tb': round(statistics.mean(so), 1), 'top1_thang': round(ket['top1'] / lan, 3), 'top4_thang': round(ket['top4'] / lan, 3), 'ngoai_top10': round(ket['ngoai10'] / lan, 3),
            'nac_thang_tb': round(statistics.mean(nac_thang), 1), 'nguoi_thang_nac_<=11': round(ket['nac_thap'] / lan, 3), 'thuong_nang_moi_dai_hoi': round(ket['chet'] / lan, 3),
            'nguoi_manh_nhat_hang_thang': {'%d-%d' % (l, h): round(ket['hang_%d_top' % l] / ket['hang_%d_n' % l], 3) for l, h in HANG if ket['hang_%d_n' % l]}}

# --- chiến tranh: sĩ khí, cao thủ, sự cố ---
def mo_phong_chien_tranh(lan=1500):
    out = {'ngay': [], 'be_thang': 0, 'tt_thang': [], 'tt_thua': [], 'npc_chet': []}; bins = {'can_suc_<1.5': [0, 0], '1.5-3': [0, 0], '>3': [0, 0]}
    forces = [(k, H[k].get('quan_so') or 400, H[k].get('nac_thu_lanh') or 8) for k in TLID if H[k]['tang'] in ('C2', 'C3') or (H[k].get('quan_so') or 0) < 3000]
    for _ in range(lan):
        (ka, qa, na), (kb, qb, nb) = rng.sample(forces, 2)
        if max(qa, qb) / min(qa, qb) > 8: continue   # chỉ các cặp có thể giao chiến (chênh quân số <= 8 lần)
        sa, sb = qa * rng.lognormvariate(0, 0.5), qb * rng.lognormvariate(0, 0.5); ma = mb = 100.0; da = db = 0.0; ngay = 0; chet = 0; sa0, sb0 = sa, sb
        while ma > 30 and mb > 30 and ngay < 45:
            ngay += 1; hero = 1 + 0.06 * (na - nb)                      # cao thủ đầu lĩnh chênh nấc: lợi thế phụ
            ra = max(0.05, min(0.95, sa * max(0.5, hero) / (sa * max(0.5, hero) + sb)))
            la = 0.025 * (1 - ra) * 2 * rng.uniform(0.4, 1.6); lb = 0.025 * ra * 2 * rng.uniform(0.4, 1.6)
            sa *= 1 - la; sb *= 1 - lb; da += la; db += lb; ma -= 100 * la * 1.2 + rng.gauss(0, 3); mb -= 100 * lb * 1.2 + rng.gauss(0, 3)
            if rng.random() < 0.20:   # sự cố: tướng bị hạ / tiếp viện / phản bội / thiếu lương (hai phía, có thể đảo chiều)
                kind = rng.choice(['tuong_ha', 'tiep_vien', 'phan_boi', 'thieu_luong']); ben = rng.random() < 0.5
                if kind == 'tuong_ha':
                    if ben: mb -= 30
                    else: ma -= 30
                elif kind == 'tiep_vien':
                    if ben: sa *= 1.2
                    else: sb *= 1.2
                elif kind == 'phan_boi':
                    if ben: sb *= 0.85; mb -= 8
                    else: sa *= 0.85; ma -= 8
                else:
                    if ben: ma -= 10
                    else: mb -= 10
            chet += sum(1 for _ in range(6) if rng.random() < 0.012)
        out['ngay'].append(ngay); out['npc_chet'].append(chet)
        a_thang = ma > mb; manh = (sa0 >= sb0) == a_thang
        rr = max(sa0, sb0) / min(sa0, sb0); bk = 'can_suc_<1.5' if rr < 1.5 else '1.5-3' if rr < 3 else '>3'; bins[bk][0] += 1; bins[bk][1] += (not manh)
        out['be_thang'] += (not manh); out['tt_thang'].append(da if a_thang else db); out['tt_thua'].append(db if a_thang else da)
    n = len(out['ngay'])
    return {'so_cuoc': n, 'yeu_thang_theo_ti_le_suc_manh': {k: (round(v[1] / v[0], 3) if v[0] else None, v[0]) for k, v in bins.items()}, 'ngay_tb': round(statistics.mean(out['ngay']), 1), 'ngay_max': max(out['ngay']), 'ben_yeu_hon_thang': round(out['be_thang'] / n, 3), 'ton_that_ben_thang_tb': round(statistics.mean(out['tt_thang']), 3),
            'ton_that_ben_thua_tb': round(statistics.mean(out['tt_thua']), 3), 'npc_chet_moi_cuoc_chien_tb': round(statistics.mean(out['npc_chet']), 2)}

def mo_phong_bi_canh(lan=300):
    spec = next(c for c in CATALOG if c['id'] == 'BC-01'); uu = spec['tham_gia']['uu_tien_npc']; cho = spec['tham_gia']['so_cho']
    out = {'vao': [], 'song': [], 'chet': [], 'dien': [], 'nac_chu_vat': []}
    for _ in range(lan):
        tang = rng.randint(7, 12); lo, hi = spec['tham_gia']['nac_toi_thieu'], spec['tham_gia']['nac_toi_da']
        ds = [n for n in POP if lo <= n.nac <= hi and muon_tham_gia(n, uu)]; ds = rng.sample(ds, min(len(ds), cho)); song = []
        for n in ds:
            p = max(0.08, min(0.97, 0.62 + 0.09 * (n.nac - tang) + (0.05 if n.tag != 'nhat_gan' else 0)))
            if rng.random() < p: song.append(n)
        out['vao'].append(len(ds)); out['song'].append(len(song)); out['chet'].append(len(ds) - len(song)); out['dien'].append(len(ds) / cho)
        if song: out['nac_chu_vat'].append(max(song, key=lambda n: n.power ** 0.4 * rng.lognormvariate(0, 0.5)).nac)
    return {'nguoi_vao_tb': round(statistics.mean(out['vao']), 1), 'lap_day_suc_chua': round(statistics.mean(out['dien']), 2), 'song_sot_tb': round(statistics.mean(out['song']), 1),
            'chet_tb': round(statistics.mean(out['chet']), 1), 'ti_le_chet': round(sum(out['chet']) / max(1, sum(out['vao'])), 3), 'nac_nguoi_giu_vat_tb': round(statistics.mean(out['nac_chu_vat']), 1)}

P_TRUYEN = {'vat_thanh_thoai': 0.25, 'tin_thuong': 0.08}
def mo_phong_co_duyen(p_truyen, lan=200, cap_theo_duoi=40):
    out = {'biet': [], 'doi_chu': [], 'nac_chu_cuoi': [], 'ung_vien': []}
    for _ in range(lan):
        biet = {rng.randrange(748)}
        for ngay in range(10):
            moi = set()
            for i in list(biet):
                for _k in range(3):
                    if rng.random() < p_truyen: moi.add(rng.randrange(748))
            biet |= moi
        out['biet'].append(len(biet) / 748)
        uv = [n for n in POP if n.id in biet and muon_tham_gia(n, {'tham_lam': 0.55, 'hieu_chien': 0.35, 'to_mo': 0.3, 'nhat_gan': 0.02, 'trong_nghia': 0.08, 'nhan_tu': 0.05, 'danh_vong': 0.1, 'chinh_truc': 0.05, 'da_nghi': 0.1})]
        uv = rng.sample(uv, min(len(uv), cap_theo_duoi)); out['ung_vien'].append(len(uv))
        if not uv: out['doi_chu'].append(0); out['nac_chu_cuoi'].append(0); continue
        chu = rng.choice(uv); dc = 0
        for n in uv:
            if n is not chu and thang(n, chu, 0.4, 0.55): chu = n; dc += 1
        out['doi_chu'].append(dc); out['nac_chu_cuoi'].append(chu.nac)
    ok = [x for x in out['nac_chu_cuoi'] if x]
    return {'p_truyen_moi_lien_he_moi_ngay': p_truyen, 'ti_le_dan_biet_sau_10_ngay': round(statistics.mean(out['biet']), 3), 'ung_vien_tranh_tb': round(statistics.mean(out['ung_vien']), 1), 'doi_chu_tb': round(statistics.mean(out['doi_chu']), 2),
            'nac_chu_cuoi_tb': round(statistics.mean(ok), 1), 'ti_le_chu_la_cao_thu_nac_12_tro_len': round(sum(1 for x in ok if x >= 12) / len(ok), 3)}

dh_spec = {c['id']: c for c in CATALOG if c['id'] in ('DH-01', 'DH-02', 'DH-03', 'DH-04')}
so_sanh = {m: mo_phong_dai_hoi(dh_spec['DH-01'], m) for m in CAU_HINH}
dai_hoi = {k: mo_phong_dai_hoi(v, 'hang_muc') for k, v in dh_spec.items()}
chien = mo_phong_chien_tranh(); bi_canh = mo_phong_bi_canh()
co_duyen = {k: mo_phong_co_duyen(v) for k, v in P_TRUYEN.items()}

NPC_NGAY = 748 * 365
def tg(c, so_cho, ngay): return min(dai_hoi[c]['so_nguoi_tb'], so_cho) * ngay
tai = {   # ngày-NPC mỗi năm (ước lượng): người tham dự thật = min(ứng viên, chỗ) x số ngày dính + khán giả khu
    'DH-01': 1 * (tg('DH-01', 64, 8) + 150 * 0.5), 'DH-02': 7 * (tg('DH-02', 32, 5) + 40 * 0.5), 'DH-03': 6 * (tg('DH-03', 16, 4) + 15), 'DH-04': 24 * (tg('DH-04', 8, 2) + 8), 'DH-05': 4 * 25,
    'CT-01': 3 * 60 * 14 * 0.35, 'CT-02': 10 * 12 * 5, 'CT-03': 3 * 60 * 20 * 0.4, 'CT-04': 1 * 40 * 7,
    'BC-01': 5 * bi_canh['nguoi_vao_tb'] * 8, 'BC-02': 8 * 8 * 4, 'BC-03': 1 * 12 * 20,
    'CD-01': 4 * co_duyen['vat_thanh_thoai']['ung_vien_tranh_tb'] * 12, 'CD-02': 10 * 20 * 4, 'CD-03': 2 * 8 * 10, 'BD-01': 3 * 60 * 6, 'BD-02': 4 * 30 * 3}
tong_tai = sum(tai.values())
hm = so_sanh['hang_muc']; tho = so_sanh['tho']
chk('PHÁT HIỆN: hệ số cảnh giới thô làm đại hội gần như định sẵn (top 1 thắng > 60%)', tho['top1_thang'] > 0.6, tho)
chk('đại hội theo hạng: trong mỗi hạng người mạnh nhất hạng thắng 8–60% (có bất ngờ, hạng đông người thì khó đoán hơn), chung kết người mạnh nhất toàn đại hội thắng ≤ 60%', all(0.08 <= v <= 0.6 for v in hm['nguoi_manh_nhat_hang_thang'].values()) and hm['top1_thang'] <= 0.6, {'hang': hm['nguoi_manh_nhat_hang_thang'], 'top1': hm['top1_thang']})
chk('đại hội KHÔNG có người chết (chốt doc 70 §11); chỉ thương nặng, ≤ 1/đại hội', all(v['thuong_nang_moi_dai_hoi'] <= 1.0 for v in dai_hoi.values()), {k: v['thuong_nang_moi_dai_hoi'] for k, v in dai_hoi.items()})
yb = chien['yeu_thang_theo_ti_le_suc_manh']
chk('chiến tranh 8–40 ngày; yếu hơn thắng: cân sức 35–50%, chênh 1,5–3 lần 12–35%, chênh >3 lần ≤ 15%; NPC chết ≤ 3/cuộc', 8 <= chien['ngay_tb'] <= 40 and 0.35 <= (yb['can_suc_<1.5'][0] or 0) <= 0.5 and 0.12 <= (yb['1.5-3'][0] or 0) <= 0.35 and (yb['>3'][0] or 0) <= 0.15 and chien['npc_chet_moi_cuoc_chien_tb'] <= 3, chien)
chk('bí cảnh lấp 60–100% sức chứa, tử vong 15–45%', 0.6 <= bi_canh['lap_day_suc_chua'] <= 1.0 and 0.15 <= bi_canh['ti_le_chet'] <= 0.45, bi_canh)
chk('cơ duyên thần thoại: tin lan 20–70% dân sau 10 ngày, đổi chủ ≥ 1; tin thường lan chậm hơn (< 20%)', 0.2 <= co_duyen['vat_thanh_thoai']['ti_le_dan_biet_sau_10_ngay'] <= 0.7 and co_duyen['vat_thanh_thoai']['doi_chu_tb'] >= 1 and co_duyen['tin_thuong']['ti_le_dan_biet_sau_10_ngay'] < 0.2, co_duyen)
chk('tải hành động NPC do sự kiện thế giới ≤ 8% tổng ngày-NPC (có trần 40 người theo đuổi mỗi cơ duyên)', tong_tai / NPC_NGAY <= 0.08, '%.1f%% (%d / %d)' % (100 * tong_tai / NPC_NGAY, tong_tai, NPC_NGAY))

json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Danh mục sự kiện vận hành thế giới (doc 70). Số liệu để test.', 'tu_vung_hanh_dong': VOCAB, 'ngan_sach_365_ngay': NGAN_SACH, 'mau': CATALOG,
           'rang_buoc_rut_ra_tu_mo_phong': {'dai_hoi': 'chia hạng theo cảnh giới (5-8, 9-12, 13-15, 16-18), nén hệ số (số mũ 0,4) và nhiễu trong hạng; chung kết giữa các nhà vô địch hạng nén mạnh hơn (số mũ 0,22); danh hiệu theo hạng và danh hiệu thiên hạ', 'chien_tranh': 'sĩ khí + cao thủ đầu lĩnh + sự cố (tướng bị hạ, tiếp viện, phản bội, thiếu lương)',
                                             'co_duyen': 'tin thần thoại lan nhanh (0,25 mỗi liên hệ mỗi ngày); trần 40 NPC theo đuổi mỗi cơ duyên', 'tai': 'tổng tải sự kiện thế giới ≤ 8% ngày-NPC'}},
          open(f'{DL}\\su_kien_the_gioi.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'mo_phong_dau_ky_seed_201', 'so_sanh_co_che_dai_hoi_DH01': so_sanh, 'dai_hoi_theo_hang': dai_hoi, 'chien_tranh': chien, 'bi_canh': bi_canh, 'co_duyen': co_duyen, 'tai_hanh_dong': {k: int(v) for k, v in tai.items()}, 'ti_le_tai': round(tong_tai / NPC_NGAY, 4)},
          open(f'{DL}\\su_kien_the_gioi_mo_phong.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('mẫu:', len(CATALOG), dict(collections.Counter(c['nhom'] for c in CATALOG)))
print('so sánh đại hội DH-01:'); [print('  ', k, v) for k, v in so_sanh.items()]
print('đại hội theo hạng:', {k: (v['top1_thang'], v['ngoai_top10'], v['thuong_nang_moi_dai_hoi']) for k, v in dai_hoi.items()})
print('chiến tranh:', chien); print('bí cảnh:', bi_canh); print('cơ duyên:', co_duyen)
print('tải hành động:', {k: int(v) for k, v in tai.items()}, '| tổng %.1f%% ngày-NPC' % (100 * tong_tai / NPC_NGAY))
