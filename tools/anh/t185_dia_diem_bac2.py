"""t185: địa điểm đặc thù bậc 2 (doc 62).
 A) viết tay cho 24 khu đặc thù còn lại (tông môn, thế gia, căn cứ, hắc thị, cấm địa) — nguon 'dac_thu2';
 B) sinh theo LĨNH VỰC thế lực chủ cho các khu còn lại (thành/trấn/tông môn/thế gia/căn cứ, không T4, không trung tâm) — nguon 'linh_vuc'.
Chạy lại được; không đụng bậc 1 (t184). Số liệu đề xuất, chờ duyệt."""
import json, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
cvtl = ld('chuc_vu_the_luc')['the_luc']
TL = {t['id']: t for t in ld('the_luc')}
QV_OK = {'cong_khai', 'thu_han', 'canh_gioi', 'thanh_vien', 'chuc_vu', 'tra_phi', 'quen', 'khong_gioi_han'}
HT_OK = {'cong_khai', 'lo_khoa', 'an'}


def cv_theo_vai(tid, vai):
    """Chức vụ thấp cấp nhất (cap nhỏ nhất) của thế lực theo vai trò; None nếu không có."""
    ds = [c for c in (cvtl.get(tid, {}).get('chuc_vu') or []) if c.get('vai_tro') == vai]
    return min(ds, key=lambda c: c['cap'])['ten'] if ds else None


def cv_ten_ok(tid, ten):
    v = cvtl.get(tid, {})
    return ten in {c['ten'] for c in (v.get('chuc_vu') or [])} | {c['ten'] for c in (v.get('chuc_vu_dac_thu') or []) if isinstance(c, dict)}


A = collections.defaultdict(list)   # khu -> địa điểm
CANH = collections.defaultdict(list)


def D(khu, id, ten, nhom, cn, tid=None, vai=None, quyen='cong_khai', hien='cong_khai', gio=0.5, noi='hub'):
    d = {'id': id, 'ten': ten, 'nhom': nhom, 'chuc_nang': cn, 'quyen_vao': quyen, 'hien_thi_ban_dau': hien, 'gio_tu_noi': gio, 'noi_voi': noi}
    if tid and vai:
        cv = cv_theo_vai(tid, vai)
        if cv: d['npc_quay'] = {'chuc_vu': cv, 'the_luc': tid}
    elif tid:
        d['the_luc'] = tid
    A[khu].append(d)


# ===== A. 24 khu viết tay =====
D('NODE_07', 'phong_phiet_phong', 'Đại sảnh Hắc Phong', 'tl', 'Trại chủ và thủ lĩnh Huyết Đao Môn/Xích Phong; chia của, ban lệnh', 'C3-02', 'chi_huy', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_07', 'kho_tang_vat', 'Kho tang vật cướp', 'tl', 'Cất hàng cướp, vũ khí; quản kho; tin vụ cướp', 'C3-02', 'tai_chinh', 'chuc_vu', 'lo_khoa', 0.5)
D('NODE_07', 'khat_hanh_lien_lac', 'Điểm liên lạc Khất Hành Bang', 'tl', 'Đệ tử Khất Hành bang trao tin, nhận nhiệm vụ, giúp người ẩn tung', 'C2-03', 'tinh_bao', 'quen', 'lo_khoa', 0.5)
D('NODE_41', 'lo_duc_chinh', 'Lò đúc lớn Thẩm Gia', 'ct', 'Lò đúc bảo cấp: rèn vũ khí, pháp bảo; trần phẩm cao nhất Đại Dực; thu mua khoáng', 'C3-03', 'che_tac', 'tra_phi', 'cong_khai', 0.75)
D('NODE_41', 'kho_khoang', 'Kho khoáng và quặng', 'ct', 'Quặng, tinh thiết; đổi vật tư lấy hàng rèn', 'C3-03', None, 'tra_phi', 'cong_khai', 0.5)
D('NODE_41', 'dia_pha_mo', 'Hầm mỏ dưới lò', 'ct', 'Khai mỏ lao động; nguy cơ sập hầm; có thể thành mỏ cạn rồi sinh mỏ mới', 'C3-03', None, 'tra_phi', 'cong_khai', 1.5)
D('NODE_42', 'mac_mon_truong', 'Trường Mặc Môn', 'tu', 'Học cơ quan thuật phòng thủ; mặc gia cơ quan phòng ngự', 'C3-11', 'giao_hoc', 'thanh_vien', 'cong_khai', 0.75)
D('NODE_42', 'xuong_co_quan_tl', 'Xưởng cơ quan lũy', 'ct', 'Chế cơ quan, bẫy, khôi lỗi phòng thủ', 'C3-11', 'che_tac', 'tra_phi', 'cong_khai', 1.0)
D('NODE_42', 'thanh_tuong_thach_hanh', 'Tường lũy Thạch Hành', 'cq', 'Tuyến phòng thủ ranh Đại Dực–Sa Đà; kiểm soát qua núi', None, None, 'cong_khai', 'cong_khai', 1.0)
D('NODE_43', 'thanh_loan_dien', 'Điện Thanh Loan', 'tl', 'Chưởng môn Thanh Loan Phái; thách đấu kiếm; truyền kiếm pháp', 'C3-09', 'chi_huy', 'chuc_vu', 'cong_khai', 0.75)
D('NODE_43', 'am_vu_mon_vien', 'Viện Ám Vũ', 'tl', 'Ám Vũ Môn: ám khí và ám sát; nhiệm vụ ngầm', 'C3-12', 'chap_phap', 'quen', 'lo_khoa', 0.75)
D('NODE_43', 'luong_son_ho', 'Hồ lương sơn Tùng Trung', 'hd', 'Điểm thu thập dược liệu, thú núi bồn địa', None, None, 'cong_khai', 'cong_khai', 1.5)
D('NODE_10', 'van_bao_dai_sanh', 'Đại sảnh Vạn Bảo', 'tl', 'Tổng đàn thương hội: ký hợp đồng lớn, vay bạc, bảo hiểm hàng', 'C1-05', 'tai_chinh', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_10', 'kho_van_bao', 'Kho vạn bảo', 'dv', 'Kho hàng lớn; thu mua mọi thứ trong tầm tu vi; hàng sỉ', 'C1-05', None, 'tra_phi', 'cong_khai', 0.75)
D('NODE_10', 'hang_dau_gia_van_bao', 'Hội đấu giá Vạn Bảo', 'dv', 'Đấu giá công khai định kỳ; vật phẩm đến phẩm vàng', None, None, 'tra_phi|canh_gioi', 'lo_khoa', 0.5)
D('NODE_11', 'van_kiem_cac', 'Vấn Kiếm Các', 'tl', 'Bích Hồ Vấn Kiếm Các: luận kiếm, thách đấu, truyền kiếm pháp', 'C2-05', 'chi_huy', 'chuc_vu', 'cong_khai', 0.75)
D('NODE_11', 'kiem_ho_bich', 'Hồ rửa kiếm', 'tu', 'Tu luyện kiếm ý bên hồ; cơ duyên kiếm', 'C2-05', None, 'thanh_vien', 'cong_khai', 1.0)
D('NODE_11', 'thuyen_ben_giang_nam', 'Bến thuyền Giang Nam', 'dc', 'Đi lại đường thuỷ Giang Nam', None, None, 'tra_phi', 'cong_khai', 0.5)
D('NODE_12', 'bich_ba_thuy_trai', 'Thủy trại Bích Ba', 'tl', 'Căn cứ thuỷ phỉ đảo; hạm đội nhỏ; điều động đánh cướp', 'C3-13', 'chi_huy', 'thanh_vien', 'cong_khai', 0.75)
D('NODE_12', 'hang_dong_ngoc_thuy', 'Hang chứa hàng lậu', 'dv', 'Hàng lậu thuỷ lộ: buôn lậu, đồ cướp', 'C3-13', None, 'quen', 'lo_khoa', 0.75)
D('NODE_12', 'cau_ben_dao', 'Cầu bến đảo', 'dc', 'Nối đảo với đất liền; thuyền nhỏ theo giờ triều', None, None, 'cong_khai', 'cong_khai', 0.5)
D('NODE_13', 'hac_do_hoi_ben', 'Bến Hắc Đò', 'tl', 'Hắc Đò Hội: thu phí đò, cướp thuyền, thương lượng', 'C2-06', 'chi_huy', 'thanh_vien', 'cong_khai', 0.5)
D('NODE_13', 'ham_dam_lay', 'Hầm đầm lầy', 'tl', 'Cất giữ người và hàng; lối đi qua đầm; giữ con tin', 'C2-06', None, 'quen', 'lo_khoa', 1.0)
D('NODE_13', 'noi_ngu_doc_xa', 'Trại Hắc Mãng', 'ct', 'Trại độc xà; nguyên liệu độc; Hắc Mãng Độc Xà Trại phân đà', 'C3-32', 'che_tac', 'quen', 'lo_khoa', 1.0)
D('NODE_44', 'co_to_yen_phu', 'Yến phủ', 'tl', 'Cô Lam Yến Gia: gia chủ, kiếm pháp gia truyền; tiếp khách thế gia', 'C3-14', 'chi_huy', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_44', 'tham_thi_trang_vien', 'Trang viên Thẩm thị', 'tl', 'Hào tộc Giang Nam Thẩm Thị: kho lương, ruộng, thuế đồng', 'C3-15', 'tai_chinh', 'quen', 'lo_khoa', 0.75)
D('NODE_44', 'bich_ho_dao', 'Đảo giữa Bích Hồ', 'hd', 'Đảo nhỏ trong hồ; ẩn sĩ, cơ duyên; đi bằng thuyền', None, None, 'cong_khai', 'an', 1.0)
D('NODE_16', 'thiet_moc_dai_truong', 'Đại trướng Thiết Mộc', 'tl', 'Hãn tộc Thiết Mộc: thị tộc trưởng, chia bãi cỏ, ban lệnh', 'C2-11', 'chinh_tri', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_16', 'cu_nham_dong', 'Động Cự Nham', 'tu', 'Thiết Cốt Cự Nham Môn luyện thể cứng; tăng thể lực', 'C3-21', 'giao_hoc', 'thanh_vien', 'cong_khai', 1.0)
D('NODE_16', 'cho_thuc_pham_cua_tay', 'Chợ trại Thiết Mộc', 'dv', 'Đổi da, thịt khô, thuốc men; thu mua', None, None, 'cong_khai', 'cong_khai', 0.5)
D('NODE_17', 'lang_do_dang_dai_dien', 'Đại điện Lang Đồ Đằng', 'tl', 'Đại Tế Ty chủ trì lễ; chọn Đại Hãn, nghi lễ lang tộc', 'C0-04', 'nghi_le', 'chuc_vu', 'cong_khai', 0.75)
D('NODE_17', 'da_lang_dai', 'Đài tế sói', 'tu', 'Tế Ma Thần Trảo Điện; Tập luyện lang tộc', 'C2-12', None, 'thanh_vien', 'lo_khoa', 1.0)
D('NODE_17', 'cot_than_tran', 'Trận bia lang', 'hd', 'Nơi cổ lễ; cơ duyên Lang tộc; không ai bảo vệ', None, None, 'khong_gioi_han', 'an', 2.0)
D('NODE_18', 'huyet_lang_doanh_chinh', 'Doanh chính Huyết Lang', 'tl', 'Khắc Liệt Huyết Lang Tộc: ngự thú, điều thú săn người', 'C3-20', 'chi_huy', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_18', 'chuong_lang', 'Chuồng sói', 'ct', 'Nuôi sói chiến, ngự thú; mua thú cưỡi', 'C3-20', None, 'tra_phi', 'cong_khai', 0.75)
D('NODE_18', 'ham_am_dao', 'Hầm ám đao', 'tl', 'Luyện đao ám sát; nhiệm vụ ngầm', 'C2-12', None, 'quen', 'lo_khoa', 0.75)
D('NODE_21', 'kim_sa_tu_dinh', 'Từ đường Kim Sa', 'tl', 'Gia tộc Kim Sa: gia chủ, họp tộc; hào tộc khai mỏ', 'C3-25', 'chinh_tri', 'chuc_vu', 'cong_khai', 0.5)
D('NODE_21', 'duoc_vuong_cac', 'Dược Vương Các', 'ct', 'Lò đan linh cấp; dược liệu Tây Cương; chữa độc sa mạc', 'C3-23', 'che_tac', 'tra_phi', 'cong_khai', 0.75)
D('NODE_21', 'mo_ngoc', 'Mỏ ngọc/đá quý', 'ct', 'Khai thác ngọc, khoáng; quanh có khái phỉ', None, None, 'tra_phi', 'cong_khai', 1.5)
D('NODE_23', 'bao_cat_cho_den', 'Chợ đen bão cát', 'dv', 'Hàng lậu Tây Cương, thuốc độc; di chuyển theo bão cát', None, None, 'quen', 'lo_khoa', 0.5)
D('NODE_23', 'ham_tru_bao', 'Hầm trú bão', 'dc', 'Chỗ trú bão và lối thoát', None, None, 'cong_khai', 'cong_khai', 0.5)
D('NODE_48', 'hoa_diem_co_quan_tran', 'Trận cơ quan Hỏa Diệm', 'ct', 'Tây Cương Hỏa Diệm Cơ Quan Lũy: bẫy lửa, cơ quan phòng thủ', 'C3-26', 'che_tac', 'thanh_vien', 'cong_khai', 1.0)
D('NODE_48', 'kim_luan_vien_tuong', 'Viện kinh Kim Luân', 'tl', 'Kim Luân Đại Thừa Tự: liên lạc tăng nhân, giảng kinh', 'C2-07', 'giao_hoc', 'cong_khai', 'cong_khai', 0.75)
D('NODE_48', 'lo_dung_nham', 'Lò dung nham', 'ct', 'Rèn pháp bảo bằng dung nham; lệ thuộc núi lửa', None, None, 'tra_phi', 'lo_khoa', 1.5)
D('NODE_26', 'bang_phach_chinh_dien', 'Chính điện Băng Phách', 'tl', 'Băng Phách Cung: Thánh Nữ chủ trì; ẩn thế; chỉ ra khi đại kiếp', 'C2-09', 'chi_huy', 'chuc_vu', 'lo_khoa', 1.0)
D('NODE_26', 'ham_bang', 'Băng quật tu luyện', 'tu', 'Tu luyện hàn công, tâm pháp; thể lực/thức hải', 'C2-09', None, 'thanh_vien', 'lo_khoa', 2.0)
D('NODE_26', 'cong_bang_phach', 'Cổng ẩn thế', 'cq', 'Cổng vào ẩn; người ngoài không thấy; chỉ dẫn đường mới vào', None, None, 'quen', 'an', 1.0)
D('NODE_28', 'bang_phong_huyet_ngoai', 'Cổ huyệt ngoài', 'hd', 'Cửa hang băng; thú bậc thấp, bẫy lạnh', None, None, 'cong_khai', 'cong_khai', 1.0)
D('NODE_28', 'bang_phong_huyet_trong', 'Cổ huyệt sâu', 'hd', 'Băng quật sâu; cơ duyên, thú bậc cao; báo trước nguy hiểm', None, None, 'cong_khai', 'lo_khoa', 2.5)
D('NODE_46', 'han_mai_kiem_vien', 'Viện Hàn Mai', 'tl', 'Hàn Mai Kiếm Tông: kiếm pháp băng; thách đấu', 'C3-30', 'chi_huy', 'chuc_vu', 'cong_khai', 0.75)
D('NODE_46', 'am_quy_dong', 'Động Âm Quỷ', 'tl', 'Âm Quỷ Tông: tà công, nhiệm vụ ngầm; kín', 'C3-31', 'chi_huy', 'quen', 'lo_khoa', 1.0)
D('NODE_46', 'tuyet_linh_khau', 'Khẩu ải Tuyết Lĩnh', 'cq', 'Qua núi Thiên Lôn; kiểm soát hành lữ', None, None, 'cong_khai', 'cong_khai', 1.0)
D('NODE_47', 'ngu_hung_mon', 'Môn Ngự Hùng', 'tl', 'Cực Bắc Ngự Hùng Môn: ngự gấu, luyện thể', 'C3-29', 'chi_huy', 'thanh_vien', 'cong_khai', 0.75)
D('NODE_47', 'bach_lang_lui', 'Lũy Bạch Lang', 'tl', 'Thú Săn Lũy: săn thú băng; bán da, vật thú', 'C4-16', None, 'cong_khai', 'cong_khai', 0.75)
D('NODE_47', 'han_nguyen_ao', 'Vùng băng nguyên sâu', 'hd', 'Băng nguyên vô chủ; thú bậc cao; cơ duyên Cực Bắc', None, None, 'cong_khai', 'lo_khoa', 3.0)
D('NODE_31', 'than_moc_dai_thu', 'Đại thụ thần mộc', 'tl', 'Linh Nhĩ Thần Mộc Gia Tộc: đại trưởng lão; cây thiêng; họp tộc', 'C3-33', 'nghi_le', 'chuc_vu', 'cong_khai', 0.75)
D('NODE_31', 'thu_trang_nha', 'Nhà trên cây', 'dv', 'Nghỉ chân, trao đổi; người ngoài vào qua dẫn đường', None, None, 'cong_khai', 'cong_khai', 0.5)
D('NODE_31', 'hac_mang_doc_xa_trai_nho', 'Trại độc xà nhỏ', 'ct', 'Hắc Mãng Độc Xà Trại và Hắc Miêu Độc Trùng Trại: nuôi độc', 'C3-32', 'che_tac', 'quen', 'lo_khoa', 1.0)
D('NODE_33', 'dam_ngoai', 'Bìa đầm lầy', 'hd', 'Rìa đầm độc; thuỷ phỉ đầm; thú bậc 4', None, None, 'cong_khai', 'cong_khai', 1.0)
D('NODE_33', 'dam_tam', 'Tâm đầm lầy', 'hd', 'Lõi đầm độc; cơ duyên thuỷ lộ; nguy hiểm rất cao', None, None, 'cong_khai', 'lo_khoa', 3.0)
D('NODE_36', 'tung_sinh_kiem_duong', 'Kiếm đường Tùng Sinh', 'tu', 'Đạo quán kiếm đạo; luận kiếm; truyền kiếm đạo', 'C3-36', 'giao_hoc', 'cong_khai', 'cong_khai', 0.75)
D('NODE_36', 'u_minh_lien_lac', 'Điểm liên lạc U Minh Đảo', 'tl', 'U Minh Đảo tình báo; mua bán tin; kín', 'C2-15', None, 'quen', 'lo_khoa', 0.75)
D('NODE_37', 'trieu_tich_ngoc_trai', 'Bãi ngọc trai Triều Tịch', 'ct', 'Triều Tịch San Hô Phường: nuôi ngọc trai, san hô; hàng hiếm hải sản', 'C4-24', None, 'tra_phi', 'cong_khai', 1.0)
D('NODE_37', 'hai_du_toc_phu', 'Tộc phủ Hải Du', 'tl', 'Gia tộc Hải Du: thuỷ chiến; gia chủ; thuyền chiến', None, None, 'cong_khai', 'cong_khai', 0.5)
D('NODE_37', 'cuu_long_hai_dao_bien', 'Hạm Cửu Long', 'dc', 'Hải đạo đoàn: thuyền cướp, thuê tàu, hải lộ', 'C2-14', None, 'quen', 'lo_khoa', 0.75)
D('NODE_39', 'dinh_van_tieu_duong', 'Đường lên đỉnh', 'hd', 'Đường lên đỉnh Vân Tiêu; bão tuyết, thú bậc 5', None, None, 'cong_khai', 'cong_khai', 3.0)
D('NODE_39', 'dinh_van_tieu_dinh', 'Cực đỉnh', 'hd', 'Cực cảnh: Kim Sí Điêu Hoàng; cơ duyên tối thượng; không ai bảo vệ', None, None, 'khong_gioi_han', 'an', 4.0)

# ===== B. sinh theo lĩnh vực =====
TEMPLATE = {
    'kiem_dao_phai': ('vo_duong_kiem', 'Võ đường kiếm', 'tu', 'Luyện kiếm, thách đấu vị trí; chi nhánh võ phái', 'giao_hoc', 'thanh_vien', 'cong_khai', 0.5),
    'hai_tac_thuy_phi': ('ham_hang_lau', 'Hầm hàng lậu', 'dv', 'Hàng lậu thuỷ lộ, buôn lậu, tin tặc', None, 'quen', 'lo_khoa', 0.75),
    'dan_duoc': ('lo_dan_lon', 'Lò đan lớn', 'ct', 'Lò đan cấp cao thuê theo giờ; dược liệu', 'che_tac', 'tra_phi', 'cong_khai', 0.75),
    'doc_co_vu': ('co_trung_vien', 'Viện cổ trùng', 'ct', 'Nuôi cổ, nguyên liệu độc', 'che_tac', 'quen', 'lo_khoa', 0.75),
    'ma_giao_sat_thu': ('mat_dan', 'Mật đàn', 'tl', 'Nơi tụ họp giáo chúng; nhiệm vụ ngầm', None, 'quen', 'lo_khoa', 0.75),
    'ngu_thu': ('chuong_thu', 'Chuồng thú', 'ct', 'Nuôi thú, mua thú cưỡi, thuần thú', None, 'tra_phi', 'cong_khai', 0.75),
    'tho_phi': ('hang_o', 'Hang ổ', 'tl', 'Nơi cất tang vật, họp băng', None, 'thanh_vien', 'lo_khoa', 1.0),
    'co_quan': ('xuong_co_quan', 'Xưởng cơ quan', 'ct', 'Chế cơ quan, bẫy, khôi lỗi', 'che_tac', 'tra_phi', 'cong_khai', 0.75),
    'thuong_tai_chinh': ('kho_tien', 'Kho tiền / hội quán', 'dv', 'Đổi bạc, vay, ký gửi, hối phiếu', None, 'tra_phi', 'cong_khai', 0.5),
    'phat_mon': ('chua_nho', 'Chùa nhỏ', 'tu', 'Tụng kinh, trú chân, cầu an; tâm pháp phổ thông', None, 'cong_khai', 'cong_khai', 0.5),
    'dao_mon': ('dao_quan', 'Đạo quán', 'tu', 'Đạo pháp, trú chân, chữa thương đạo gia', None, 'cong_khai', 'cong_khai', 0.5),
    'man_toc': ('leu_toc_truong', 'Lều tộc trưởng', 'cq', 'Tộc trưởng ban lệnh; nhiệm vụ bộ tộc', 'chinh_tri', 'cong_khai', 'cong_khai', 0.5),
    'tieu_cuc': ('kho_tieu', 'Kho tiêu cục', 'dv', 'Gửi hàng, nhận tiêu, thuê hộ tống', None, 'tra_phi', 'cong_khai', 0.5),
    'ren_binh_khi': ('lo_duc_phu', 'Lò đúc', 'ct', 'Rèn vũ khí; trần phẩm theo cấp lò', 'che_tac', 'tra_phi', 'cong_khai', 0.75),
    'tinh_bao': ('quay_tin_dp', 'Quầy tin', 'dv', 'Mua bán tin tức', None, 'quen', 'cong_khai', 0.25),
    'linh_danh_thue': ('trai_linh_thue', 'Trại lính thuê', 'tl', 'Thuê lính, nhận hợp đồng', None, 'tra_phi', 'cong_khai', 0.75),
    'khat_cai_bang': ('phan_da_khat', 'Phân đà ăn mày', 'tl', 'Đệ tử bang tin tức; nhờ giúp, tìm người', None, 'quen', 'lo_khoa', 0.5),
    'hao_toc_khai_mo': ('trang_vien', 'Trang viện hào tộc', 'tl', 'Ruộng, mỏ, gia nhân; thuế riêng', None, 'quen', 'lo_khoa', 0.75),
    'sat_thu_mat_dao': ('mat_that', 'Mật thất sát thủ', 'tl', 'Nhận và trả nhiệm vụ ám sát', None, 'quen', 'an', 0.75),
    'det_may_am_khi': ('xuong_det', 'Xưởng dệt / ám khí', 'ct', 'Dệt, ám khí', None, 'tra_phi', 'cong_khai', 0.75),
    'van_tai_lac_da': ('bai_lac_da', 'Bãi lạc đà', 'dc', 'Thuê lạc đà, đoàn buôn sa mạc', None, 'tra_phi', 'cong_khai', 0.5),
    'ngoc_trai_hai_san': ('bai_ngoc_trai', 'Bãi ngọc trai / hải sản', 'ct', 'Nuôi, thu hái, bán hải sản và ngọc', None, 'tra_phi', 'cong_khai', 1.0),
    'lang_nhan': ('leu_lang_nhan', 'Lều lãng nhân', 'dv', 'Nơi tụ họp lãng nhân; tin tức đường phố', None, 'cong_khai', 'cong_khai', 0.5),
}
dk = ld('dia_diem_khu')
dc = ld('dai_duc_khu'); kc = ld('khu_cac_nuoc')['quoc_gia']
dp = {d['id']: d for src in [dc] + list(kc.values()) for d in src.get('the_luc_dia_phuong', [])}
nut_tl = collections.defaultdict(list)
for t in TL.values():
    for n in t.get('nut_nha') or []: nut_tl[n].append(t)
TANG = lambda tang: {'C0': 0, 'C1': 1, 'C2': 2, 'C3': 3, 'C4': 4}.get(tang[:2], 5)

B = collections.defaultdict(list)
for x in dk['khu']:
    if x['khuon'] in ('trung_tam', 'thon') or x['khu'] in A or x.get('dac_thu'): continue
    cand = []   # (tầng, linh_vuc, tid, tên thế lực)
    if x['khu'].startswith('NODE_'):
        for t in nut_tl.get(x['khu'], []):
            if t['linh_vuc'] != 'quan_phu': cand.append((TANG(t['tang']), t['linh_vuc'], t['id'], t['ten']))
    else:
        for d in x['dia_diem']:
            pass
    ck = next((k for k in dc['khu'] + [kk for q in kc.values() for kk in q['khu']] if k['id'] == x['khu']), None)
    if ck and ck.get('chu_khu') in dp:
        t = dp[ck['chu_khu']]
        cand.append((4, t['linh_vuc'], t['id'], t['ten']))
    seen, ch = set(), []
    for tang, lv, tid, ten in sorted(cand):
        if lv in TEMPLATE and lv not in seen: seen.add(lv); ch.append((lv, tid, ten))
    for lv, tid, ten in ch[:2]:
        i, nm, nh, cn, vai, qv, ht, g = TEMPLATE[lv]
        d = {'id': f'{i}_{tid}', 'ten': f'{nm} ({ten})', 'nhom': nh, 'chuc_nang': cn, 'quyen_vao': qv, 'hien_thi_ban_dau': ht, 'gio_tu_noi': g, 'noi_voi': 'hub', 'the_luc': tid, 'linh_vuc': lv}
        if vai and tid in cvtl:
            cvn = cv_theo_vai(tid, vai)
            if cvn: d['npc_quay'] = {'chuc_vu': cvn, 'the_luc': tid}
        B[x['khu']].append(d)

# ===== kiểm tra =====
by = {x['khu']: x for x in dk['khu']}
res = []
def chk(n, o, d=''): res.append((n, o, d))
ids_exist = collections.Counter()
for src in (A, B):
    for k, ds in src.items():
        for d in ds: ids_exist[(k, d['id'])] += 1
chk('id duy nhất trong khu (bậc 2)', all(n == 1 for n in ids_exist.values()), [i for i, n in ids_exist.items() if n > 1][:5])
bad = []
for src in (A, B):
    for k, ds in src.items():
        if k not in by: bad.append(('khu', k)); continue
        base = {d['id'] for d in by[k]['dia_diem'] if d.get('nguon') not in ('dac_thu2', 'linh_vuc')} | {'hub'}
        base |= {d['id'].replace('dt:', '') for d in by[k]['dia_diem'] if d.get('nguon') == 'dac_thu'}
        base |= {d['id'] for d in ds}
        for d in ds:
            if d['noi_voi'] not in base: bad.append((k, d['id'], 'noi'))
            if d['quyen_vao'].split('|')[0].split('+')[0] not in QV_OK: bad.append((k, d['id'], d['quyen_vao']))
            if d['hien_thi_ban_dau'] not in HT_OK: bad.append((k, d['id'], 'hien'))
            q = d.get('npc_quay')
            if q and not cv_ten_ok(q['the_luc'], q['chuc_vu']): bad.append((k, d['id'], 'chuc_vu', q))
            if d.get('the_luc') and d['the_luc'] not in TL and d['the_luc'] not in dp: bad.append((k, d['id'], 'the_luc'))
chk('nối/quyền/hiển thị/chức vụ/thế lực hợp lệ', not bad, bad[:6])
chk('24 khu viết tay đủ', len(A) == 24, len(A))
# thế lực quầy phải có mặt tại khu hoặc là thế lực nhà
warn = []
for k, ds in A.items():
    pres = {d.get('the_luc') for d in by[k]['dia_diem'] if d['id'] == 'van_phong_the_luc'}
    for d in ds:
        t = (d.get('npc_quay') or {}).get('the_luc') or d.get('the_luc')
        if t and t not in pres: warn.append((k, d['id'], t))
chk('(cảnh báo) thế lực quầy chưa có văn phòng tại khu', True, f'{len(warn)} chỗ: {warn[:5]}')
chk('mỗi khu B tối đa 2 địa điểm', all(len(v) <= 2 for v in B.values()))

# ===== gộp (idempotent) =====
for x in dk['khu']:
    x['dia_diem'] = [d for d in x['dia_diem'] if d.get('nguon') not in ('dac_thu2', 'linh_vuc')]
    x['canh'] = [c for c in x['canh'] if c.get('nguon') not in ('dac_thu2', 'linh_vuc')]
    for nguon, src in (('dac_thu2', A), ('linh_vuc', B)):
        for d in src.get(x['khu'], []):
            e = {'id': 'dt:' + d['id'], 'ten': d['ten'], 'nhom': d['nhom'], 'quyen_vao': d['quyen_vao'], 'hien_thi_ban_dau': d['hien_thi_ban_dau'],
                 'gio_tu_hub': d['gio_tu_noi'], 'nguon': nguon}
            for f in ('npc_quay', 'the_luc', 'linh_vuc'):
                if f in d: e[f] = d[f]
            x['dia_diem'].append(e)
            x['canh'].append({'a': 'hub' if d['noi_voi'] == 'hub' else 'dt:' + d['noi_voi'], 'b': 'dt:' + d['id'], 'gio': d['gio_tu_noi'], 'nguon': nguon})
        if src is A and x['khu'] in A: x['dac_thu'] = True
json.dump(dk, open(f'{DL}\\dia_diem_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'bac2_viet_tay': A, 'bac2_linh_vuc': B}, open(f'{DL}\\dia_diem_bac2.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
na, nb = sum(len(v) for v in A.values()), sum(len(v) for v in B.values())
print('A viết tay:', na, 'địa điểm /', len(A), 'khu | B theo lĩnh vực:', nb, 'địa điểm /', len(B), 'khu')
print('lĩnh vực dùng:', dict(collections.Counter(d['linh_vuc'] for v in B.values() for d in v)))
tot = collections.Counter(d.get('nguon', 'khuon') for x in dk['khu'] for d in x['dia_diem'])
print('tổng địa điểm theo nguồn:', dict(tot))
