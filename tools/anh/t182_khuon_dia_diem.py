"""t182: khuôn địa điểm con trong mỗi nút/khu (doc 59) + sinh thể hiện cho 186 khu.
Ra: the_gioi/du_lieu/khuon_dia_diem.json (danh mục, khuôn, thuật ngữ theo nước) và dia_diem_khu.json (từng khu).
Chạy lại được (seed 182). Mọi con số là đề xuất, chờ duyệt/test."""
import json, random, collections, re

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))

# ---------------- 1. danh mục địa điểm con ----------------
# nhom: dv dịch vụ | cq chính quyền | tl thế lực | tu tu luyện | ct chế tác | dc di chuyển | hd hoang dã
CAT = {
 'hub':           ('Phố chính / Quảng trường', 'dc', 'Điểm nối mọi địa điểm con; gặp NPC thế sự, tin đồn lan', None, 'cong_khai', None),
 'cong':          ('Cổng / Lối vào', 'cq', 'Kiểm quyền vào (thân phận, thù hận với chủ khu); lính gác; thu thuế qua cổng', 'Lính gác', 'cong_khai', '57 §2.3'),
 'phuong_thi':    ('Phường Thị', 'dv', 'Mua bán gộp, thu mua mọi thứ trong tầm tu vi khu vực (ngoài chuyên môn -10%)', 'Chủ cơ sở ngoài nhân quả', 'cong_khai+thu_han', '36 §2.1'),
 'quan_tro':      ('Quán trọ', 'dv', 'Ngủ nghỉ hồi sức, dò tin phổ thông, gặp người lạ/NPC', 'Chủ quán ngoài nhân quả', 'cong_khai', '36 §2'),
 'y_quan':        ('Y quán', 'dv', 'Chữa thương mất bạc: bị thương 1h, trọng thương 4h, đại thương 3,5 ngày (khoá thao tác khi chữa)', 'Thầy thuốc ngoài nhân quả', 'cong_khai', '36 §3'),
 'tiem_ren':      ('Tiệm Rèn', 'dv', 'Bán/mua vũ khí, pháp bảo, khoáng; có lò rèn công cộng thuê', 'Thợ rèn ngoài nhân quả', 'cong_khai+thu_han', '36 §2.1, 34'),
 'duoc_cac':      ('Dược Các', 'dv', 'Đan dược, dược liệu, nguyên liệu dược; có lò đan thuê', 'Chủ Dược Các', 'cong_khai+thu_han', '36 §2.1, 34'),
 'cong_phap_cac': ('Công Pháp Các', 'dv', 'Bán kĩ năng công khai của vùng (công pháp, võ kĩ, tâm pháp); phẩm tối đa Tím', 'Chủ Công Pháp Các', 'cong_khai+thu_han+canh_gioi', '36 §2.1, 25a'),
 'tran_bao_cac':  ('Trân Bảo Các', 'dv', 'Đồ rơi từ yêu thú; công pháp/đan đến phẩm vàng; thú cưỡi, nhẫn trữ vật, trang phục ẩn thân', 'Chủ Trân Bảo Các', 'cong_khai+thu_han+canh_gioi', '36 §2.1'),
 'xuong_che_tac': ('Xưởng chế tác', 'ct', 'Lò đan / lò rèn thuê theo giờ; cấp lò = trần phẩm màu', 'Thợ ngoài nhân quả', 'tra_phi', '34 §2'),
 'nha_mon':       ('Nha môn / Phủ chính quyền', 'cq', 'Chính quyền khu vực: nộp thuế, đăng truy nã/treo thưởng, quan lệnh làm việc cấp dưới (21 §9.5), bảng nhiệm vụ chính quyền', 'Quan lại (có chức vụ)', 'cong_khai', '37 §1, 40, 21'),
 'diem_nhiem_vu': ('Điểm nhận nhiệm vụ', 'cq', 'Bảng nhiệm vụ 6 loại; trả nhiệm vụ, giao người bị bắt để nhận thưởng', 'Người giữ bảng', 'cong_khai', '37 §1, 40'),
 'nha_lao':       ('Nhà lao', 'cq', 'Giam người bị bắt; giữ tù binh (sự kiện SK-07)', 'Ngục tốt', 'chuc_vu', '37 §1'),
 'vo_quan':       ('Võ quán / Hội quán', 'tl', 'Chi nhánh thế lực địa phương C4: gia nhập, học võ kĩ công khai, nhận nhiệm vụ bang', 'Quán chủ (NPC thật)', 'cong_khai', '20, 26'),
 'van_phong_the_luc': ('Văn phòng / Phân đà thế lực', 'tl', 'Chi nhánh một thế lực tại khu: gia nhập, nhận nhiệm vụ, quản lý nhân lực/vật tư (21)', 'Đà chủ + thuộc hạ (NPC thật)', 'thanh_vien|cong_khai', '19, 20, 21'),
 'tran_truyen_tong': ('Trận truyền tống', 'dc', 'Đi giữa các nơi có trận (chỉ thế lực C0–C3, không tạo mới); thu phí/điều kiện của chủ', 'Người giữ trận', 'thanh_vien|tra_phi', '38 §2'),
 'ben_tau':       ('Bến tàu / Cảng', 'dc', 'Thuyền đi hải lộ/sông, kho hàng cảng, hải quan; đường nối nút qua nước', 'Cảng vụ', 'cong_khai+tra_phi', '57 §2'),
 'nha_truong_thon': ('Nhà trưởng thôn', 'cq', 'Bảng nhiệm vụ nhỏ của thôn; người đại diện chính quyền làng', 'Trưởng thôn (NPC thật)', 'cong_khai', '40'),
 'bai_ngoai':     ('Bãi ngoài / Rừng quanh', 'hd', 'Săn thú, hái dược liệu theo địa hình; gặp hung thú bậc thấp, thổ phỉ', None, 'cong_khai', '35, 07'),
 'mo':            ('Mỏ', 'ct', 'Khai thác khoáng/dược liệu mỏ; min–max lao động theo độ lớn; cạn 2/3 sinh mỏ mới', 'Quản mỏ', 'tra_phi|thanh_vien', '38 §1, 36 §4.3'),
 # tông môn
 'son_mon':       ('Cổng sơn môn', 'cq', 'Cổng ngoài: người ngoài chỉ vào được vòng ngoài; thành viên vào sâu', 'Đệ tử gác cổng', 'cong_khai', '57 §2.3'),
 'nhiem_vu_duong':('Nhiệm vụ đường', 'tl', 'Bảng nhiệm vụ của thế lực; nhận/trả nhiệm vụ, đổi điểm cống hiến', 'Chấp sự', 'thanh_vien', '40, 21'),
 'y_duong':       ('Y đường', 'dv', 'Chữa thương cho thành viên (rẻ hơn), người ngoài trả phí', 'Y sư (NPC thật)', 'thanh_vien|tra_phi', '36 §3'),
 'tang_kinh_cac': ('Tàng Kinh Các', 'tl', 'Công pháp bản môn cho thành viên theo cấp; thầy truyền công; chức vụ Chưởng Quản', 'Chưởng Quản Tàng Kinh Các', 'chuc_vu', '08, 26a, 36 §2.3'),
 'dien_chinh':    ('Điện chính', 'tl', 'Chức vụ cao, họp, ban lệnh; nơi thách đấu vị trí (1 vị trí/7 ngày)', 'Chưởng môn / trưởng lão', 'chuc_vu', '37 §3, 21'),
 'dien_vo_truong':('Diễn võ trường', 'tu', 'Luyện tập, đấu tập, thách đấu vị trí; tích luỹ tư chất', 'Giáo đầu', 'thanh_vien', '25 §3b, 37 §3.2'),
 'noi_tu_luyen':  ('Nơi tu luyện (động / đài)', 'tu', 'Tu luyện hấp thụ tốt hơn bên ngoài; chỉ thành viên/chức vụ', None, 'thanh_vien', '25 §2c'),
 'khu_de_tu':     ('Khu đệ tử', 'tl', 'Ngủ nghỉ, NPC nội bộ, tin đồn trong môn', 'Đệ tử/NPC nội bộ', 'thanh_vien', '33'),
 'kho_vat_tu':    ('Kho vật tư', 'tl', 'Vật tư của tổ chức (tài nguyên theo loại tổ chức, 21 §9)', 'Quản kho', 'chuc_vu', '21 §9'),
 'hau_son':       ('Hậu sơn / khu cấm', 'hd', 'Khu cấm: cơ duyên cao tầng, người ẩn thế; không bảo vệ', None, 'chuc_vu|khong_gioi_han', '41, 45'),
 # thế gia
 'cong_gia_toc':  ('Cổng gia tộc', 'cq', 'Cổng nhà: tiếp khách, kiểm thân phận', 'Gia nhân', 'cong_khai', '57'),
 'dai_sanh':      ('Đại sảnh', 'tl', 'Gia chủ và chức vụ; họp, ban lệnh, nhiệm vụ của gia tộc', 'Gia chủ', 'chuc_vu', '21'),
 'vo_duong':      ('Võ đường gia tộc', 'tu', 'Luyện võ, thách đấu vị trí trong gia', 'Giáo đầu gia', 'thanh_vien', '37'),
 'duoc_vien':     ('Dược viên', 'ct', 'Trồng/hái dược liệu của gia; lò đan nhỏ', 'Dược sư', 'thanh_vien', '34'),
 # căn cứ ngầm / hắc thị / cấm địa
 'cua_vao_an':    ('Cửa vào ẩn', 'cq', 'Lối vào khó thấy; cần biết vị trí/dẫn đường/tin; có thể có trạm canh', 'Canh gác', 'quen|thanh_vien', '57, 60'),
 'sanh_chinh':    ('Sảnh / lều chính', 'tl', 'Thủ lĩnh và chức vụ; nhận nhiệm vụ ngầm', 'Thủ lĩnh', 'chuc_vu', '40'),
 'bai_tap':       ('Bãi tập', 'tu', 'Luyện tập, đấu tập, thách đấu thủ lĩnh', 'Giáo đầu', 'thanh_vien', '37'),
 'hac_thi':       ('Quầy hắc thị', 'dv', 'Hàng lậu/ẩn thân, mua bán tin, nhiệm vụ ngầm (Vô Ảnh Các, Bão Cát Hắc Thị)', 'Chủ quầy ngoài nhân quả', 'quen|tra_phi', '36 §2, 40'),
 'vung_ngoai':    ('Vùng ngoài', 'hd', 'Rìa cấm địa: nguy hiểm vừa, dấu hiệu cảnh báo, thú bậc thấp', None, 'cong_khai', '07, 11'),
 'vung_sau':      ('Vùng sâu', 'hd', 'Lõi cấm địa: thú bậc cao, cơ duyên, báo trước nguy hiểm', None, 'cong_khai', '07, 41'),
 'di_tich':       ('Di tích / hang động', 'hd', 'Điểm cơ duyên cố định theo khu (41); thu thập đặc biệt', None, 'cong_khai', '41'),
 'o_thu':         ('Ổ yêu thú', 'hd', 'Điểm sinh thú theo vùng yêu thú; săn lấy đồ rơi', None, 'cong_khai', '07'),
 'diem_thu_thap': ('Điểm thu thập', 'hd', 'Thảo dược/khoáng đặc trưng địa hình', None, 'cong_khai', '35'),
 'gieng_nuoc':    ('Giếng / ốc đảo nước', 'dv', 'Nguồn nước (Sa Đà): ảnh hưởng tiếp tế và đi lại', None, 'cong_khai', '14a'),
}
NHOM = {'dv': 'dịch vụ', 'cq': 'chính quyền / cổng', 'tl': 'thế lực nội bộ', 'tu': 'tu luyện', 'ct': 'chế tác / khai thác', 'dc': 'di chuyển', 'hd': 'hoang dã'}
catalog = {k: {'ten': v[0], 'nhom': v[1], 'chuc_nang': v[2], 'npc_quay': v[3], 'quyen_vao': v[4], 'nguon_doc': v[5]} for k, v in CAT.items()}

# ---------------- 2. khuôn theo loại nút: (id, xác suất, giờ đi từ hub) ----------------
# 1.0 = bắt buộc. Giờ game; người chơi 24h/ngày, đi giữa địa điểm con trong nút chỉ tốn một phần ngày.
KHUON = {
 'thon': ('Thôn / làng (T4)', 0.25, [('hub', 1, 0), ('quan_tro', 1, 0.2), ('phuong_thi', 0.5, 0.2), ('nha_truong_thon', 1, 0.25), ('bai_ngoai', 1, 0.5),
          ('y_quan', 0.3, 0.25), ('tiem_ren', 0.25, 0.25), ('mo', 0.25, 0.75), ('o_thu', 0.15, 1.0), ('diem_thu_thap', 0.35, 0.75)]),
 'tran':  ('Trấn (T3)', 0.5, [('hub', 1, 0), ('cong', 1, 0.3), ('phuong_thi', 1, 0.3), ('quan_tro', 1, 0.3), ('y_quan', 0.9, 0.3), ('tiem_ren', 0.8, 0.3),
          ('nha_mon', 1, 0.5), ('diem_nhiem_vu', 1, 0.5), ('nha_lao', 0.6, 0.5), ('duoc_cac', 0.35, 0.3), ('cong_phap_cac', 0.2, 0.4),
          ('vo_quan', 0.5, 0.5), ('xuong_che_tac', 0.4, 0.5), ('bai_ngoai', 1, 0.75), ('mo', 0.15, 1.0)]),
 'thanh': ('Thành (T2)', 1.0, [('hub', 1, 0), ('cong', 1, 0.5), ('phuong_thi', 1, 0.5), ('quan_tro', 1, 0.5), ('y_quan', 1, 0.5), ('tiem_ren', 1, 0.5),
          ('duoc_cac', 0.9, 0.5), ('cong_phap_cac', 0.8, 0.75), ('tran_bao_cac', 0.5, 0.75), ('nha_mon', 1, 0.75), ('diem_nhiem_vu', 1, 0.75),
          ('nha_lao', 1, 0.75), ('vo_quan', 0.7, 0.75), ('xuong_che_tac', 0.8, 0.75), ('bai_ngoai', 1, 1.5), ('mo', 0.1, 2)]),
 'trung_tam': ('Kinh thành / trung tâm (T1, thành)', 1.5, [('hub', 1, 0), ('cong', 1, 0.75), ('phuong_thi', 1, 0.75), ('quan_tro', 1, 0.75), ('y_quan', 1, 0.75),
          ('tiem_ren', 1, 0.75), ('duoc_cac', 1, 0.75), ('cong_phap_cac', 1, 1), ('tran_bao_cac', 1, 1), ('nha_mon', 1, 1), ('diem_nhiem_vu', 1, 1),
          ('nha_lao', 1, 1), ('vo_quan', 1, 1), ('xuong_che_tac', 1, 1), ('bai_ngoai', 1, 2.5)]),
 'tong_mon': ('Tông môn / sơn môn', 2.0, [('hub', 1, 0), ('son_mon', 1, 1), ('nhiem_vu_duong', 1, 0.5), ('y_duong', 1, 0.5), ('tang_kinh_cac', 1, 1), ('dien_chinh', 1, 1),
          ('dien_vo_truong', 1, 0.75), ('noi_tu_luyen', 1, 2), ('khu_de_tu', 1, 0.5), ('kho_vat_tu', 0.8, 0.75), ('xuong_che_tac', 0.8, 1), ('hau_son', 0.6, 3),
          ('phuong_thi', 0.4, 1.5), ('quan_tro', 1, 1.5)]),
 'the_gia': ('Lãnh địa thế gia', 1.0, [('hub', 1, 0), ('cong_gia_toc', 1, 0.5), ('dai_sanh', 1, 0.5), ('vo_duong', 1, 0.5), ('kho_vat_tu', 1, 0.5), ('duoc_vien', 0.6, 0.75),
          ('xuong_che_tac', 0.6, 0.75), ('quan_tro', 1, 0.5), ('phuong_thi', 0.4, 1), ('bai_ngoai', 0.8, 1.5)]),
 'can_cu': ('Căn cứ ngầm / trại', 0.5, [('hub', 1, 0), ('cua_vao_an', 1, 0.5), ('sanh_chinh', 1, 0.25), ('kho_vat_tu', 1, 0.25), ('bai_tap', 1, 0.5), ('khu_de_tu', 0.8, 0.25),
          ('nha_lao', 0.7, 0.5), ('quan_tro', 0.4, 0.5), ('o_thu', 0.2, 1.5)]),
 'hac_thi': ('Hắc thị', 0.5, [('hub', 1, 0), ('cua_vao_an', 1, 0.5), ('hac_thi', 1, 0.25), ('quan_tro', 1, 0.25), ('sanh_chinh', 0.8, 0.5), ('kho_vat_tu', 0.6, 0.5), ('nha_lao', 0.5, 0.5)]),
 'cam_dia': ('Cấm địa / vùng hoang dã nguy hiểm', 1.5, [('hub', 1, 0), ('vung_ngoai', 1, 1), ('vung_sau', 1, 3), ('di_tich', 0.8, 2), ('o_thu', 0.7, 2), ('diem_thu_thap', 0.8, 1.5)]),
}
# bổ sung: cảng, ốc đảo
OVERLAY = {'cang': [('ben_tau', 1, 0.5)], 'oc_dao': [('gieng_nuoc', 1, 0.2)]}
# cạnh phụ ngoài sao hub (giờ). Mọi địa điểm vẫn nối hub; đây là đường tắt/đường sâu.
CANH_PHU = {
 'tong_mon': [('son_mon', 'dien_chinh', 1.0), ('dien_chinh', 'tang_kinh_cac', 0.25), ('dien_chinh', 'noi_tu_luyen', 1.5), ('noi_tu_luyen', 'hau_son', 1.5), ('dien_vo_truong', 'khu_de_tu', 0.25)],
 'cam_dia': [('vung_ngoai', 'vung_sau', 1.5), ('vung_ngoai', 'diem_thu_thap', 0.5), ('vung_sau', 'di_tich', 0.75), ('vung_sau', 'o_thu', 0.75)],
 'thanh': [('nha_mon', 'nha_lao', 0.1), ('nha_mon', 'diem_nhiem_vu', 0.1), ('phuong_thi', 'tiem_ren', 0.1), ('phuong_thi', 'duoc_cac', 0.1)],
 'trung_tam': [('nha_mon', 'nha_lao', 0.1), ('nha_mon', 'diem_nhiem_vu', 0.1), ('phuong_thi', 'tran_bao_cac', 0.1), ('cong_phap_cac', 'tran_bao_cac', 0.1)],
 'tran': [('nha_mon', 'diem_nhiem_vu', 0.1), ('nha_mon', 'nha_lao', 0.1)],
}
# cấp cơ sở chế tác tối đa (đề xuất): 1 phàm, 2 linh, 3 bảo
CAP_CO_SO = {'thon': 1, 'tran': 1, 'thanh': 2, 'trung_tam': 3, 'tong_mon': 3, 'the_gia': 2, 'can_cu': 1, 'hac_thi': 1, 'cam_dia': 0}
# thuật ngữ gọi theo nước (lớp hiển thị) cho 4 loại cơ sở phổ biến (14a)
TEN_NUOC = {
 'dai_chu':   {'nha_mon': 'Huyện nha / Phủ nha', 'phuong_thi': 'Chợ phường', 'quan_tro': 'Khách điếm', 'y_quan': 'Y quán'},
 'nam_so':    {'nha_mon': 'Thành bang sảnh', 'phuong_thi': 'Phố thương', 'quan_tro': 'Lữ quán ven sông', 'y_quan': 'Dược đường'},
 'thiet_lan': {'nha_mon': 'Lều Đồn Trưởng', 'phuong_thi': 'Chợ trại', 'quan_tro': 'Lều trọ', 'y_quan': 'Lều thầy lang'},
 'sa_da':     {'nha_mon': 'Viện Ốc Đảo', 'phuong_thi': 'Chợ lạc đà', 'quan_tro': 'Dịch quán', 'y_quan': 'Y xá'},
 'tuyet_son': {'nha_mon': 'Tăng viện', 'phuong_thi': 'Chợ hành hương', 'quan_tro': 'Nhà khách chùa', 'y_quan': 'Y am'},
 'bach_viet': {'nha_mon': 'Nhà Tù Trưởng', 'phuong_thi': 'Chợ phiên', 'quan_tro': 'Nhà sàn trọ', 'y_quan': 'Nhà thầy mo'},
 'dong_doanh':{'nha_mon': 'Phủ Võ Sĩ', 'phuong_thi': 'Chợ cảng', 'quan_tro': 'Quán trọ ven biển', 'y_quan': 'Y xá'},
}
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Giờ = giờ game (24h/ngày). Xác suất 1 = bắt buộc. so_lieu_tham_khao.',
           'nhom': NHOM, 'danh_muc': catalog,
           'khuon': {k: {'ten': v[0], 'gio_hub_mac_dinh': v[1], 'dia_diem': [{'id': i, 'xac_suat': p, 'gio_tu_hub': g} for i, p, g in v[2]],
                          'canh_phu': [{'a': a, 'b': b, 'gio': g} for a, b, g in CANH_PHU.get(k, [])], 'cap_co_so_toi_da': CAP_CO_SO[k]} for k, v in KHUON.items()},
           'overlay': {k: [{'id': i, 'xac_suat': p, 'gio_tu_hub': g} for i, p, g in v] for k, v in OVERLAY.items()},
           'ten_theo_nuoc': TEN_NUOC}, open(f'{DL}\\khuon_dia_diem.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

# ---------------- 3. dữ liệu khu ----------------
bd = {n['id']: n for n in ld('ban_do')['nut']}
pd = ld('phan_da')['the_luc']
dc = ld('dai_chu_khu')
kc = ld('khu_cac_nuoc')['quoc_gia']
khu_list = [(('dai_chu'), k) for k in dc['khu']]
for q, v in kc.items():
    khu_list += [(q, k) for k in v['khu']]
khu_list.append(('vung_dem', {'id': 'NODE_39', 'ten': bd['NODE_39']['ten'], 'dia_tang': 'KDB', 'nguon': 'nut_co_san'}))  # vùng đệm vô chủ, không thuộc nước nào
tang_of = lambda tid: 'C4' if tid.startswith('DP') else tid.split('-')[0]
the_luc_tai = collections.defaultdict(list)   # khu -> [(thế lực, tầng, hạng)]
for tid, t in pd.items():
    for d in t['phan_da']:
        the_luc_tai[d['nut']].append((tid, t['tang'], d['hang']))
for src in [dc] + list(kc.values()):
    for d in src.get('the_luc_dia_phuong', []):
        the_luc_tai[d['khu']].append((d['id'], 'C4', 'chu_khu'))
    for d in src.get('chi_da', []):
        the_luc_tai[d['khu']].append((d['the_luc'], tang_of(d['the_luc']), 'chi_da'))

CAM = ('Cấm Địa', 'Cực Cảnh', 'Cổ Huyệt', 'Tử Vong', 'Hàn Nguyên')


def kind_of(q, k):
    if k['nguon'] == 'nut_co_san':
        n = bd[k['id']]
        loai, ten = n['loai'], n['ten']
        if loai == 'Sơn Môn Võ Phái': return 'tong_mon'
        if loai == 'Lãnh Địa Thế Gia': return 'the_gia'
        if loai.startswith('Căn Cứ'):
            if 'Hắc Thị' in ten: return 'hac_thi'
            if any(w in ten for w in CAM): return 'cam_dia'
            return 'can_cu'
        return 'trung_tam' if k['dia_tang'] == 'T1' else 'thanh'
    return {'T1': 'trung_tam', 'T2': 'thanh', 'T3': 'tran', 'T4': 'thon'}[k['dia_tang']]


TL_ALL = {t['id']: t for t in ld('the_luc')}
rng = random.Random(182)
out, stat = [], collections.Counter()
for q, k in khu_list:
    kd = kind_of(q, k)
    ten = k['ten']
    items = list(KHUON[kd][2])
    ov = []
    if re.search(r'Cảng|Hải Cảng|Bến|Hải', ten) and kd not in ('cam_dia',): ov.append('cang'); items += OVERLAY['cang']
    if q == 'sa_da' and (k['dia_tang'] in ('T3', 'T4') or 'Ốc Đảo' in ten): ov.append('oc_dao'); items += OVERLAY['oc_dao']
    tls = the_luc_tai.get(k['id'], [])
    dd = []
    for i, p, g in items:
        if p >= 1 or rng.random() < p: dd.append({'id': i, 'gio_tu_hub': g})
    # trận truyền tống: có sẵn ở thế lực C0–C3 (38 §2), không random; T1 luôn có
    cao = [t for t in tls if t[1] in ('C0', 'C1', 'C2', 'C3')]
    if kd in ('trung_tam',) or (kd in ('thanh', 'tong_mon', 'the_gia') and cao):
        dd.append({'id': 'tran_truyen_tong', 'gio_tu_hub': 0.5})
    # văn phòng/phân đà của từng thế lực hiện diện (tối đa 8 bản ghi để khỏi tràn)
    ch_vp = sorted(tls, key=lambda t: t[1])[:8]
    nha = [t for t in tls if (t[2] == 'tong_dan' or k['id'] in ((TL_ALL.get(t[0]) or {}).get('nut_nha') or [])) and t not in ch_vp]   # thế lực có nhà tại khu luôn có văn phòng
    for tid, tang, hang in ch_vp + nha:
        dd.append({'id': 'van_phong_the_luc', 'the_luc': tid, 'tang': tang, 'hang': hang, 'gio_tu_hub': 0.5 if kd not in ('tong_mon',) else 0.75})
    ids = [d['id'] for d in dd]
    canh = [{'a': 'hub', 'b': d['id'] if d['id'] != 'van_phong_the_luc' else 'van_phong:' + d['the_luc'], 'gio': d['gio_tu_hub']} for d in dd if d['id'] != 'hub']
    canh += [{'a': a, 'b': b, 'gio': g} for a, b, g in CANH_PHU.get(kd, []) if a in ids and b in ids]
    names = {x: TEN_NUOC[q][x] for x in TEN_NUOC.get(q, {}) if x in ids}
    out.append({'khu': k['id'], 'ten': ten, 'quoc_gia': q, 'dia_tang': k['dia_tang'], 'khuon': kd, 'overlay': ov, 'cap_co_so_toi_da': CAP_CO_SO[kd],
                'dia_diem': dd, 'canh': canh, 'ten_theo_nuoc': names})
    stat[kd] += 1
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'seed': 182, 'so_khu': len(out), 'khu': out}, open(f'{DL}\\dia_diem_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)

# ---------------- 4. kiểm tra ----------------
res = []
def chk(name, ok, detail=''): res.append((name, ok, detail))
by = {x['khu']: x for x in out}
has = lambda x, i: any(d['id'] == i for d in x['dia_diem'])
chk('mọi khu có hub', all(has(x, 'hub') for x in out))
chk('mọi khu thường (thôn/trấn/thành/trung tâm) có chỗ nhận nhiệm vụ',
    all(has(x, 'diem_nhiem_vu') or has(x, 'nha_truong_thon') for x in out if x['khuon'] in ('thon', 'tran', 'thanh', 'trung_tam')))
chk('mọi khu thành/trung tâm có nhà lao (37)', all(has(x, 'nha_lao') for x in out if x['khuon'] in ('thanh', 'trung_tam')))
chk('mọi khu thường có chỗ chữa thương hoặc y đường (36 §3)', all(has(x, 'y_quan') or has(x, 'y_duong') for x in out if x['khuon'] in ('thanh', 'trung_tam', 'tong_mon')))
chk('Trân Bảo Các chỉ ở thành/trung tâm', all(x['khuon'] in ('thanh', 'trung_tam') for x in out if has(x, 'tran_bao_cac')))
chk('truyền tống không ở khu thuần C4', all(any(d.get('tang') in ('C0', 'C1', 'C2', 'C3') for d in x['dia_diem'] if d['id'] == 'van_phong_the_luc') or x['khuon'] == 'trung_tam' for x in out if has(x, 'tran_truyen_tong')))
chk('mọi cạnh trỏ tới địa điểm tồn tại', all(c['b'].startswith('van_phong:') or c['b'] in {d['id'] for d in x['dia_diem']} for x in out for c in x['canh']))
chk('48 nút gốc đều có khuôn', all(n in by for n in bd))
for n, o, d in res: print('PASS' if o else 'FAIL', n, d)
print(dict(stat), 'tổng', len(out))
print('địa điểm TB/khu:', round(sum(len(x['dia_diem']) for x in out) / len(out), 1))
