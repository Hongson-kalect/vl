"""t184: địa điểm đặc thù VIẾT TAY cho 15 khu quan trọng (doc 61), bổ sung vào form khuôn (59), không đổi form.
Ra: the_gioi/du_lieu/dia_diem_dac_thu.json; gộp vào dia_diem_khu.json (nguon='dac_thu', chạy lại được).
Kiểm tra: id duy nhất, nối tới nơi tồn tại, chức vụ có trong chuc_vu_the_luc.json, thế lực có thật và có mặt tại khu."""
import json, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
QV_OK = {'cong_khai', 'thu_han', 'canh_gioi', 'thanh_vien', 'chuc_vu', 'tra_phi', 'quen', 'khong_gioi_han'}
HT_OK = {'cong_khai', 'lo_khoa', 'an'}   # trạng thái ban đầu; sự kiện đổi theo giai đoạn (60)

PLACES = {}


def P(khu, ten_khu):
    PLACES[khu] = {'ten_khu': ten_khu, 'dia_diem': [], 'canh_phu': []}
    return khu


def D(khu, id, ten, nhom, chuc_nang, chuc_vu=None, the_luc=None, quyen='cong_khai', hien='cong_khai', gio=0.5, noi='hub', ghi=None):
    d = {'id': id, 'ten': ten, 'nhom': nhom, 'chuc_nang': chuc_nang, 'quyen_vao': quyen, 'hien_thi_ban_dau': hien, 'gio_tu_noi': gio, 'noi_voi': noi}
    if chuc_vu: d['npc_quay'] = {'chuc_vu': chuc_vu, 'the_luc': the_luc}
    if ghi: d['ghi_chu'] = ghi
    PLACES[khu]['dia_diem'].append(d)


def C(khu, a, b, gio):
    PLACES[khu]['canh_phu'].append({'a': a, 'b': b, 'gio': gio})


# ===================== KINH ĐÔ (C0) =====================
k = P('NODE_01', 'Dực Kinh Hoàng Thành')
D(k, 'hoang_cung', 'Hoàng cung (Đại Nội)', 'cq', 'Hoàng Đế và triều chính; yết kiến, ban chiếu, ân xá; cấm quân canh giữ', 'Đại Nội Tổng Quản', 'C0-02', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'noi_cac', 'Nội Các / Lục Bộ nha môn', 'cq', 'Văn thư và thuế khoá quốc gia; ban nhiệm vụ chính quyền cấp nước, treo thưởng lớn', 'Thủ Phụ Nội Các', 'C0-02', 'cong_khai', 'cong_khai', 0.75)
D(k, 'thai_tu_phu', 'Phủ Thái Tử', 'tl', 'Một cực của nội cục tranh quyền (01 §10); chiêu mộ môn khách, giao việc ngầm', 'Thái Tử', 'C0-02', 'quen', 'lo_khoa', 0.75)
D(k, 'vuong_phu', 'Vương phủ (phe Vương Gia)', 'tl', 'Cực thứ hai của nội cục; đối trọng Thái Tử; chiêu mộ võ nhân', 'Vương Gia (tranh quyền)', 'C0-02', 'quen', 'lo_khoa', 0.75)
D(k, 'huyen_anh_ve_phu', 'Phủ Đô Đốc Huyền Ảnh Vệ', 'tl', 'Điều động Huyền Ảnh Vệ; ban và nhận lệnh truy nã, giám sát giang hồ', 'Đô Đốc Trấn Quốc (Huyền Ảnh Vệ)', 'C0-01', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'chieu_nguc', 'Chiếu Ngục (Bắc Trấn Phủ Ty)', 'cq', 'Ngục tối cao: giam tù trọng yếu, thẩm vấn; thế lực bị truy nã nặng bị giải về đây', 'Bắc Trấn Phủ Ty Trấn Phủ Sứ (Chiếu Ngục)', 'C0-01', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'tien_trang_lon', 'Tiền trang Khang Lạc', 'dv', 'Đổi bạc, ký gửi, hối phiếu liên nước; nguồn tin tài chính', None, None, 'tra_phi', 'cong_khai', 0.5)
D(k, 'dia_dao_hoang_thanh', 'Địa đạo dưới hoàng thành', 'hd', 'Lối mật nối cung, ngục và vài phủ lớn; chỉ lộ qua cơ duyên hoặc nội ứng', None, None, 'quen', 'an', 1.5)
C(k, 'hoang_cung', 'dia_dao_hoang_thanh', 0.5)
C(k, 'huyen_anh_ve_phu', 'chieu_nguc', 0.25)

k = P('NODE_03', 'Ngân Hình Môn Tổng Nha')
D(k, 'bo_dau_dai_sanh', 'Đại sảnh Bộ Đầu', 'cq', 'Bảng truy nã toàn quốc, nhận và trả treo thưởng, giao người bị bắt', 'Kim Bài Bộ Đầu', 'C0-01', 'cong_khai', 'cong_khai', 0.25)
D(k, 'than_bo_phong', 'Phòng Thần Bộ', 'tl', 'Thần Bộ điều tra án lớn; giao vụ án khó cho người đủ danh tiếng', 'Thần Bộ (Ngân Hình Môn)', 'C0-01', 'chuc_vu', 'cong_khai', 0.5)
D(k, 'kho_ho_so', 'Kho hồ sơ truy nã', 'tl', 'Hồ sơ người bị truy nã, tiền án, nhân quả; mua/tra tin về một người', None, 'C0-01', 'chuc_vu', 'cong_khai', 0.5)
D(k, 'nha_lao_lpm', 'Nhà lao Ngân Hình Môn', 'cq', 'Giam người bị bắt chờ giao hoặc áp giải về Chiếu Ngục', 'Kim Bài Bộ Đầu', 'C0-01', 'chuc_vu', 'cong_khai', 0.5)

k = P('NODE_08', 'Vân Cảng Đô Thành')
D(k, 'hoi_dong_sanh', 'Sảnh Hội Đồng Thành Bang', 'cq', 'Họp liên minh 12 thành bang; ban nhiệm vụ cấp nước; bỏ phiếu chính sách', 'Hội Trưởng Hội Đồng Thành Bang', 'C0-03', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'kho_bac', 'Kho Bạc Vân Thủy', 'tl', 'Kho bạc tối thượng (nguồn Bạc của lục địa); phân bổ, vay, khoá tài chính', 'Tổng Quản Kho Bạc', 'C0-03', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'hai_quan', 'Hải quan Vân Cảng', 'cq', 'Thuế hàng ra/vào, kiểm hàng cấm, hải lộ Đông', 'Chưởng Hải Quan', 'C0-03', 'cong_khai', 'cong_khai', 0.75)
D(k, 'thuy_quan_ham_doanh', 'Doanh Thủy Quân Thiết Hạm', 'tl', 'Thuỷ quân Vân Thủy; điều động hải thuyền, trấn hải phỉ', 'Tổng Đốc Thủy Quân Thiết Hạm', 'C0-03', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'thuong_phap_vien', 'Thương Pháp Viện', 'cq', 'Xử tranh chấp thương mại giữa thương hội và thành bang', 'Pháp Quan Thương Pháp', 'C0-03', 'cong_khai', 'cong_khai', 0.75)

k = P('NODE_14', 'Long Thành Thảo Nguyên')
D(k, 'vuong_dinh_truong', 'Vương Đình (Đại Trướng Đại Hãn)', 'cq', 'Trung tâm quyền lực Thiết Lân: yết kiến Đại Hãn, ban lệnh, xử thị tộc', 'Đại Hãn (Khả Hãn)', 'C0-04', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'hoi_dong_tu_truong', 'Lều Hội Đồng Tù Trưởng', 'tl', 'Họp tù trưởng thị tộc; tranh quyền kế vị; kết minh', 'Chủ Tịch Hội Đồng Tù Trưởng', 'C0-04', 'chuc_vu', 'cong_khai', 0.75)
D(k, 'ky_binh_doanh', 'Doanh Kỵ Binh', 'tl', 'Kỵ binh Hãn Vệ; điều động nam hạ khi cạn lương', 'Đại Tướng Kỵ Binh', 'C0-04', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'cho_ngua', 'Chợ ngựa', 'dv', 'Mua bán ngựa chiến, thú cưỡi thảo nguyên, bộ lông, da', None, None, 'cong_khai', 'cong_khai', 0.75)

k = P('NODE_19', 'Sa Lạc Thành Ốc Đảo')
D(k, 'sa_hoang_phu', 'Phủ Sa Hoàng Minh Chủ', 'cq', 'Điều phối 8 nước ốc đảo; yết kiến Sa Hoàng; ban lệnh liên minh', 'Sa Hoàng Minh Chủ', 'C0-05', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'thuy_lenh_vien', 'Viện Thủy Lệnh', 'cq', 'Phân bổ nguồn nước các ốc đảo: giá nước, hạn mức, tranh chấp nguồn', 'Thủy Lệnh (quản nguồn nước)', 'C0-05', 'cong_khai', 'cong_khai', 0.75)
D(k, 'thuong_lo_phu', 'Phủ Tổng Quản Thương Lộ', 'tl', 'Con Đường Tơ Lụa: cấp phép đoàn buôn, trừng trị khái phỉ, nhận nhiệm vụ hộ tống', 'Tổng Quản Thương Lộ', 'C0-05', 'cong_khai', 'cong_khai', 0.75)
D(k, 'ky_ma_hoi', 'Hội Kỵ Mã Sa Mạc', 'tl', 'Kỵ xạ lạc đà, tuần tra sa mạc, bảo hộ hành trình', 'Hội Trưởng Hội Kỵ Mã Sa Mạc', 'C0-05', 'thanh_vien', 'cong_khai', 1.0)

k = P('NODE_24', 'Thánh Thành Bạch Đài')
D(k, 'tang_gia_vien', 'Viện Tăng Già', 'cq', 'Hiệp thương thần quyền; ban lệnh đến các đại tự', 'Viện Trưởng Viện Tăng Già', 'C0-06', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'hoat_phat_dien', 'Điện Hoạt Phật', 'tl', 'Nơi ở và thuyết pháp của Hoạt Phật; yết kiến cực hiếm', 'Hoạt Phật Đệ Cửu Thế', 'C0-06', 'chuc_vu', 'lo_khoa', 1.5)
D(k, 'gioi_luat_vien_bd', 'Giới Luật Viện', 'cq', 'Xử tội trong tăng đoàn và khách hành hương phạm giới', 'Thủ Tọa Giới Luật Viện', 'C0-06', 'cong_khai', 'cong_khai', 0.75)
D(k, 'kim_cuong_ho_phap_doanh', 'Doanh Kim Cương Hộ Pháp', 'tl', 'Lực lượng bảo vệ thánh thành; điều động khi đại kiếp', 'Kim Cương Hộ Pháp', 'C0-06', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'cung_duong_vien', 'Viện cúng dường', 'dv', 'Tiếp khách hành hương, nhận cúng dường, đổi bạc lấy phúc duyên, tin tức Tuyết Sơn', 'Quản Gia Tự Viện (tài sản)', 'C0-06', 'cong_khai', 'cong_khai', 0.5)

k = P('NODE_29', 'Thanh Diệp Trại Bản Doanh')
D(k, 'tu_truong_hoi_truong', 'Trường họp Hội Tù Trưởng', 'cq', 'Họp các bản tộc; chia phe bài ngoại/thân ngoại; ban lệnh liên bản', 'Tù Trưởng Bản Tộc', 'C0-07', 'cong_khai', 'cong_khai', 0.75)
D(k, 'dai_vu_su_dan', 'Đàn Đại Vu Sư', 'tl', 'Nghi lễ và dẫn đường vu thuật; ban phúc/chú; yết kiến hiếm', 'Đại Vu Sư', 'C0-07', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'vu_y_vien', 'Viện Vu Y', 'dv', 'Chữa thương bằng vu y và dược cổ; chữa độc', 'Vu Y Trưởng', 'C0-07', 'cong_khai', 'cong_khai', 0.5)
D(k, 'tuong_binh_doanh', 'Doanh Tượng Binh', 'tl', 'Tượng binh bản tộc; điều động phòng thủ', 'Thủ Lĩnh Tượng Binh', 'C0-07', 'chuc_vu', 'cong_khai', 1.0)
D(k, 'cho_doc_thao', 'Chợ muối và độc thảo', 'dv', 'Đổi muối lấy độc thảo với Vân Thủy/Sa Đà; nguyên liệu độc', None, None, 'cong_khai', 'cong_khai', 0.75)

k = P('NODE_34', 'Bồng Lai Thành Hải Cảng')
D(k, 'huyen_phu', 'Huyền Phủ (Phủ Chinh Di Đại Tướng Quân)', 'cq', 'Chính quyền võ sĩ thống nhất đảo; yết kiến Đại Tướng Quân; ban lệnh', 'Chinh Di Đại Tướng Quân', 'C0-08', 'chuc_vu', 'lo_khoa', 1.0)
D(k, 'vo_si_doanh', 'Doanh Võ Sĩ', 'tl', 'Võ sĩ tinh nhuệ; thách đấu vị trí, nhận nhiệm vụ trấn hải', 'Thống Lĩnh Võ Sĩ', 'C0-08', 'thanh_vien', 'cong_khai', 0.75)
D(k, 'gia_lao_vien', 'Viện Gia Lão', 'cq', 'Hội đồng gia lão; xét thù oán giữa các đảo chủ', 'Gia Lão', 'C0-08', 'chuc_vu', 'cong_khai', 0.75)
D(k, 'am_nhan_the', 'Thế Ám Nhẫn', 'tl', 'Cơ quan tình báo/ám sát của Huyền Phủ; nhiệm vụ ngầm', 'Ám Nhẫn Đầu Lĩnh', 'C0-08', 'quen', 'an', 1.0)

# ===================== TÔNG MÔN / CÁC NƠI ĐẶC THÙ =====================
k = P('NODE_04', 'Hạo Nhạc Kiếm Phái')
D(k, 'kiem_trung', 'Kiếm Trủng', 'tu', 'Mộ kiếm các đời; tu luyện kiếm đạo, cảm ngộ; cơ duyên kiếm', None, 'C2-02', 'thanh_vien', 'cong_khai', 2.0)
D(k, 'luan_kiem_dai', 'Luận Kiếm Đài', 'tu', 'Đài thách đấu công khai theo kiếm đạo; thách đấu vị trí (1/7 ngày)', 'Đại Sư Huynh', 'C2-02', 'cong_khai', 'cong_khai', 1.0)
D(k, 'truyen_cong_duong', 'Truyền Công Đường', 'tl', 'Truyền công cho đệ tử; thầy truyền mất 1 quyển (36 §2.3)', 'Truyền Công Trưởng Lão', 'C2-02', 'thanh_vien', 'cong_khai', 0.5)
D(k, 'huyen_cuc_quan', 'Huyền Cực Quán', 'tl', 'Đạo quán của Huyền Cực Tông tại đây; đạo pháp, chữa thương đạo gia', None, 'C2-01', 'quen', 'lo_khoa', 1.0)

PHAT = [('dat_ma_vien', 'Đạt Ma Viện', 'tu', 'Luyện võ Phật môn; thử thách xuống núi', 'Thủ Tọa Đạt Ma Viện', 'thanh_vien'),
        ('gioi_luat_vien', 'Giới Luật Viện', 'cq', 'Xử tội trong chùa; ra/nhận lệnh trừng phạt', 'Thủ Tọa Giới Luật Viện', 'cong_khai'),
        ('la_han_duong', 'La Hán Đường', 'tu', 'Đấu tập, thách đấu, La Hán trận', 'Thủ Tọa La Hán Đường', 'thanh_vien'),
        ('bat_nha_duong', 'Bát Nhã Đường', 'tl', 'Giảng kinh, truyền tâm pháp; quản học', 'Thủ Tọa Bát Nhã Đường', 'thanh_vien'),
        ('tri_khach_dien', 'Tri Khách Điện', 'cq', 'Tiếp người ngoài, ngoại giao, nhận khách hành hương', 'Tri Khách Tăng', 'cong_khai')]
k = P('NODE_05', 'Thiền Sơn Tự')
for i, t, n, c, cv, q in PHAT: D(k, i + '_ts', t, n, c, cv, 'C2-04', q, 'cong_khai', 0.75)
D(k, 'thap_lam', 'Tháp Lâm', 'hd', 'Rừng tháp cao tăng viên tịch; người ẩn thế, cơ duyên Phật môn; không ai bảo vệ', None, 'C2-04', 'khong_gioi_han', 'an', 2.0)
k = P('NODE_27', 'Vạn Phật Tự Sơn Môn')
for i, t, n, c, cv, q in PHAT: D(k, i + '_vp', t, n, c, cv, 'C2-10', q, 'cong_khai', 0.75)
D(k, 'thanh_dia_hanh_huong', 'Thánh địa hành hương', 'dv', 'Điểm cuối đường hành hương Tuyết Sơn; nghỉ chân, dâng hương, tin tức vùng', None, 'C2-10', 'cong_khai', 'cong_khai', 1.0)
D(k, 'bang_phach_lien_lac', 'Điểm liên lạc Băng Phách Cung', 'tl', 'Nơi Băng Phách Cung liên lạc ngoại giới; chỉ người quen hoặc có tín vật', None, 'C2-09', 'quen', 'lo_khoa', 0.75)

k = P('NODE_22', 'Hỏa Ma Tông Sơn Môn')
D(k, 'hoa_son_mieng', 'Miệng núi lửa tế lễ', 'tu', 'Tu luyện hỏa kình, tế lễ; nguy hiểm cao, dung nham', None, 'C3-22', 'thanh_vien', 'cong_khai', 2.0)
D(k, 'hoa_luyen_dong', 'Động hỏa luyện', 'ct', 'Lò rèn/lò đan bảo cấp nhờ dung nham; trần phẩm cao nhất vùng', 'Cổ Sư', 'C3-22', 'thanh_vien', 'cong_khai', 1.5)
D(k, 'doc_co_vien_hm', 'Cổ Trùng Viện', 'ct', 'Nuôi cổ, chế độc; Độc Sư Trưởng Lão và Cổ Sư', 'Độc Sư Trưởng Lão', 'C3-22', 'thanh_vien', 'cong_khai', 0.75)
D(k, 'thanh_nu_dien_hm', 'Điện Thánh Nữ', 'tl', 'Thánh Nữ chủ trì nghi lễ và điều động; yết kiến hạn chế', 'Thánh Nữ', 'C3-22', 'chuc_vu', 'lo_khoa', 1.0)

k = P('NODE_32', 'Vạn Độc Giáo Tổng Đàn')
D(k, 'doc_tri', 'Độc trì', 'ct', 'Hồ nuôi độc vật và luyện độc; nguyên liệu độc hiếm', 'Độc Sư Trưởng Lão', 'C3-34', 'thanh_vien', 'cong_khai', 1.0)
D(k, 'co_trung_vien', 'Cổ Trùng Viện', 'ct', 'Nuôi cổ, truyền cổ thuật bản môn', 'Cổ Sư', 'C3-34', 'thanh_vien', 'cong_khai', 0.75)
D(k, 'vu_y_duong_vd', 'Vu Y đường', 'dv', 'Chữa độc, giải cổ (trả phí cho người ngoài)', 'Vu Y', 'C3-34', 'tra_phi', 'cong_khai', 0.5)
D(k, 'thu_vuong_dien', 'Thú Vương Điện', 'tl', 'Điện khống thú Thập Vạn Đại Sơn; chuồng thú, ngự thú', None, 'C2-13', 'quen', 'lo_khoa', 1.5)

# ===================== HẮC THỊ / BIÊN ẢI =====================
k = P('NODE_06', 'Vô Ảnh Các (Hắc Thị)')
D(k, 'dau_gia_dem', 'Đấu giá đêm', 'dv', 'Bán đấu giá vật hiếm, trang phục ẩn thân, thú cưỡi; mở theo đêm', None, None, 'quen', 'lo_khoa', 0.5)
D(k, 'bang_hac_nhiem', 'Bảng nhiệm vụ ngầm', 'cq', 'Nhiệm vụ ám sát, thu thập tin, vận chuyển lậu; nhận và trả', None, 'C1-03', 'quen', 'lo_khoa', 0.5)
D(k, 'quay_tin_tuc', 'Quầy mua bán tin', 'dv', 'Mua bán tin tức, tra người, tin giá cao; nơi thu tin cho nhiều phe', None, 'C1-04', 'quen', 'cong_khai', 0.25)
D(k, 'loi_thoat_bi_mat', 'Lối thoát bí mật', 'dc', 'Đường chạy khi hắc thị bị vây; chỉ chủ quầy và người quen biết', None, None, 'quen', 'an', 1.0)

k = P('NODE_38', 'Khuyết Môn Tử Vong Cốc')
D(k, 'khuyet_mon_quan', 'Khuyết Môn Quan (ải)', 'cq', 'Cửa ải Đại Dực–Thiết Lân: kiểm soát qua biên, chiến sự mùa đông, tuyển lính', 'Trấn Bắc Đại Tướng Quân', 'C0-02', 'cong_khai', 'cong_khai', 1.0)
D(k, 'doanh_bien_phong', 'Doanh biên phòng', 'tl', 'Đồn trú, điều quân, nhận nhiệm vụ tuần biên', None, 'C0-02', 'thanh_vien', 'cong_khai', 1.0)
D(k, 'bai_chien_truong', 'Bãi chiến trường cổ', 'hd', 'Nhặt cổ binh khí, tàn quyển Sa Trường; bậc thú thấp, nguy hiểm theo mùa', None, None, 'cong_khai', 'cong_khai', 2.0)
D(k, 'huyet_quan', 'Huyết Quan', 'hd', 'Quan tài/hầm chôn quân cổ; cơ duyên và tai ương; không ai bảo vệ', None, None, 'khong_gioi_han', 'an', 3.0)
C(k, 'khuyet_mon_quan', 'doanh_bien_phong', 0.5)

# ---------------------------------------------------------------------------------------
cv = ld('chuc_vu_the_luc')['the_luc']
tl = {t['id']: t for t in ld('the_luc')}
dk = ld('dia_diem_khu')
by = {x['khu']: x for x in dk['khu']}


def chuc_vu_names(tid):
    v = cv.get(tid, {})
    return {c['ten'] for c in (v.get('chuc_vu') or [])} | {c['ten'] for c in (v.get('chuc_vu_dac_thu') or []) if isinstance(c, dict)}


res = []
def chk(name, ok, detail=''): res.append((name, ok, detail))

ids_all = collections.Counter(d['id'] for p in PLACES.values() for d in p['dia_diem'])
chk('id địa điểm đặc thù duy nhất', all(n == 1 for n in ids_all.values()), [i for i, n in ids_all.items() if n > 1])
bad = []
for khu, p in PLACES.items():
    if khu not in by: bad.append(('khu', khu)); continue
    ex = {d['id'] for d in by[khu]['dia_diem']} | {d['id'] for d in p['dia_diem']}
    ex.add('hub')
    for d in p['dia_diem']:
        if d['noi_voi'] not in ex: bad.append((khu, d['id'], 'noi_voi', d['noi_voi']))
        if d['quyen_vao'] not in QV_OK: bad.append((khu, d['id'], 'quyen_vao', d['quyen_vao']))
        if d['hien_thi_ban_dau'] not in HT_OK: bad.append((khu, d['id'], 'hien', d['hien_thi_ban_dau']))
    for c in p['canh_phu']:
        if c['a'] not in ex or c['b'] not in ex: bad.append((khu, 'canh', c))
chk('khu tồn tại, nối/quyền/hiển thị hợp lệ', not bad, bad[:6])
bad = []
warn = []
for khu, p in PLACES.items():
    for d in p['dia_diem']:
        q = d.get('npc_quay')
        if not q: continue
        if q['the_luc'] not in tl: bad.append((d['id'], 'thế lực', q['the_luc'])); continue
        if q['chuc_vu'] not in chuc_vu_names(q['the_luc']): bad.append((d['id'], q['the_luc'], q['chuc_vu']))
        pres = {x.get('the_luc') for x in by[khu]['dia_diem'] if x['id'] == 'van_phong_the_luc'}
        if q['the_luc'] not in pres: warn.append((khu, d['id'], q['the_luc']))
chk('chức vụ và thế lực của NPC quầy có trong dữ liệu', not bad, bad[:8])
chk('(cảnh báo) thế lực của quầy chưa có văn phòng tại khu', True, warn[:6])
chk('15 khu viết tay', len(PLACES) == 15, len(PLACES))

# ---- gộp vào dia_diem_khu.json (idempotent) ----
for x in dk['khu']:
    x['dia_diem'] = [d for d in x['dia_diem'] if d.get('nguon') != 'dac_thu']
    x['canh'] = [c for c in x['canh'] if c.get('nguon') != 'dac_thu']
    p = PLACES.get(x['khu'])
    if not p: continue
    x['dac_thu'] = True
    for d in p['dia_diem']:
        e = {'id': 'dt:' + d['id'], 'ten': d['ten'], 'nhom': d['nhom'], 'quyen_vao': d['quyen_vao'], 'hien_thi_ban_dau': d['hien_thi_ban_dau'],
             'gio_tu_hub': d['gio_tu_noi'], 'nguon': 'dac_thu'}
        if 'npc_quay' in d: e['npc_quay'] = d['npc_quay']
        x['dia_diem'].append(e)
        x['canh'].append({'a': 'hub' if d['noi_voi'] == 'hub' else d['noi_voi'], 'b': 'dt:' + d['id'], 'gio': d['gio_tu_noi'], 'nguon': 'dac_thu'})
    for c in p['canh_phu']:
        x['canh'].append({'a': 'dt:' + c['a'], 'b': 'dt:' + c['b'], 'gio': c['gio'], 'nguon': 'dac_thu'})
json.dump(dk, open(f'{DL}\\dia_diem_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Viết tay; gộp vào khuôn (59). hien_thi_ban_dau là trạng thái lúc tạo ván, sự kiện đổi theo giai đoạn (60).',
           'so_khu': len(PLACES), 'so_dia_diem': sum(len(p['dia_diem']) for p in PLACES.values()), 'khu': PLACES},
          open(f'{DL}\\dia_diem_dac_thu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('tổng địa điểm đặc thù:', sum(len(p['dia_diem']) for p in PLACES.values()), 'trên', len(PLACES), 'khu')
