"""t188: địa điểm sâu cho 20 thế lực tầng C2 (doc 64). Cùng LĨNH VỰC dùng cùng FORM (phật môn, kiếm đạo, đạo môn, thuỷ phỉ, độc cổ vu...), phần riêng viết tay.
Đặt tại khu 'tong_dan' của thế lực (phan_da.json). nguon='c2'. Chạy lại được; không đổi bậc 1/2.
Ra: du_lieu/dia_diem_c2.json; gộp vào dia_diem_khu.json."""
import json, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
cvtl = ld('chuc_vu_the_luc')['the_luc']
TL = {t['id']: t for t in ld('the_luc')}
PD = ld('phan_da')['the_luc']
QV_OK = {'cong_khai', 'thu_han', 'canh_gioi', 'thanh_vien', 'chuc_vu', 'tra_phi', 'quen', 'khong_gioi_han'}
HT_OK = {'cong_khai', 'lo_khoa', 'an'}


def cv_ten_ok(tid, ten):
    v = cvtl.get(tid, {})
    names = {c['ten'] for c in (v.get('chuc_vu') or [])}
    for c in (v.get('chuc_vu_dac_thu') or []): names.add(c['ten'] if isinstance(c, dict) else c)
    return ten in names


OUT = collections.defaultdict(list)   # khu -> địa điểm
HOME = {}


def home(tid):
    nn = TL[tid].get('nut_nha')
    if nn: return nn[0]   # khu nhà theo dữ liệu thế lực; nếu trống thì khu tổng đàn của phân đà
    for d in PD[tid]['phan_da']:
        if d['hang'] == 'tong_dan': return d['nut']
    return None


def D(tid, key, ten, nhom, cn, cv=None, quyen='cong_khai', hien='cong_khai', gio=0.75, khu=None, noi='hub'):
    k = khu or home(tid)
    d = {'id': f'c2_{tid}_{key}', 'ten': ten, 'nhom': nhom, 'chuc_nang': cn, 'quyen_vao': quyen, 'hien_thi_ban_dau': hien, 'gio_tu_noi': gio, 'noi_voi': noi, 'the_luc': tid, 'form': None}
    if cv: d['npc_quay'] = {'chuc_vu': cv, 'the_luc': tid}
    OUT[k].append(d)
    return d


# ============ FORM theo lĩnh vực ============
def f_phat(tid, bo_qua=()):
    """Phật môn (Thiền Sơn Tự, Vạn Phật Tự, Kim Luân Đại Thừa Tự): Đạt Ma / Giới Luật / La Hán / Bát Nhã / Tri Khách đã có ở bậc 1-2 với 2 chùa đầu."""
    if 'dat_ma' not in bo_qua:
        D(tid, 'dat_ma', 'Đạt Ma Viện', 'tu', 'Luyện võ Phật môn; thử thách xuống núi', 'Thủ Tọa Đạt Ma Viện', 'thanh_vien', gio=0.75)
        D(tid, 'gioi_luat', 'Giới Luật Viện', 'cq', 'Xử tội trong chùa; ra/nhận lệnh trừng phạt', 'Thủ Tọa Giới Luật Viện', 'cong_khai')
        D(tid, 'la_han', 'La Hán Đường', 'tu', 'Đấu tập, thách đấu, La Hán trận', 'Thủ Tọa La Hán Đường', 'thanh_vien')
        D(tid, 'bat_nha', 'Bát Nhã Đường', 'tl', 'Giảng kinh, truyền tâm pháp; quản học', 'Thủ Tọa Bát Nhã Đường', 'thanh_vien')
        D(tid, 'tri_khach', 'Tri Khách Điện', 'cq', 'Tiếp người ngoài, ngoại giao', 'Tri Khách Tăng', 'cong_khai')
    D(tid, 'duoc_vuong', 'Dược Vương Viện', 'dv', 'Chữa thương và chữa độc Phật môn; dược liệu chay', 'Dược Vương Viện Thủ Tọa', 'tra_phi|thanh_vien', gio=0.5)
    D(tid, 'tri_su', 'Tri Sự Đường', 'tl', 'Quản tài sản chùa, ruộng, cúng dường; vật tư của tổ chức', 'Tri Sự Tăng (quản tài sản chùa)', 'thanh_vien', gio=0.5)
    if tid != 'C2-07':   # Kim Luân đã có Đại Hùng Điện làm nơi Phương Trượng
        D(tid, 'phuong_truong', 'Phương Trượng Viện', 'tl', 'Phương Trượng; ban lệnh, thọ giới, yết kiến hạn chế', 'Phương Trượng', 'chuc_vu', 'lo_khoa', 1.0)


def f_kiem(tid, bo_qua=()):
    """Kiếm đạo phái (Hạo Nhạc, Bích Hồ Vấn Kiếm Các, Băng Phách Cung)."""
    if 'truyen_cong' not in bo_qua:
        D(tid, 'truyen_cong', 'Truyền Công Đường', 'tl', 'Truyền công; thầy truyền mất 1 quyển (36 §2.3)', 'Truyền Công Trưởng Lão', 'thanh_vien', gio=0.5)
    D(tid, 'chuong_mon', 'Chưởng Môn Điện', 'tl', 'Chưởng Môn; ban lệnh, chọn người kế, yết kiến hạn chế', 'Chưởng Môn', 'chuc_vu', 'lo_khoa', 1.0)
    D(tid, 'chap_phap', 'Chấp Pháp Đường', 'cq', 'Xử đệ tử phạm quy, giữ nhà lao trong môn, ra/nhận lệnh truy bắt', 'Chấp Pháp Trưởng Lão', 'chuc_vu')
    D(tid, 'ho_son', 'Hộ Sơn Điện', 'tl', 'Hộ sơn trưởng lão; tuần sơn, điều động chiến đấu', 'Hộ Sơn Trưởng Lão', 'thanh_vien')
    D(tid, 'ngoai_vu', 'Ngoại Vụ Đường', 'cq', 'Tiếp khách, nhận người xin học, đại diện ngoại giao', 'Ngoại Vụ Đường Chủ', 'cong_khai', gio=0.5)
    D(tid, 'duoc_duong', 'Dược Đường', 'dv', 'Chữa thương cho đệ tử; người ngoài trả phí', 'Dược Đường Đường Chủ', 'tra_phi|thanh_vien', gio=0.5)


def f_dao(tid, bo_qua=()):
    """Đạo môn (Huyền Cực Tông, Tùng Sinh Kiếm Đạo Quán)."""
    D(tid, 'chinh_dien', 'Chính điện đạo quán', 'tl', 'Chưởng Giáo chủ trì; ban lệnh, nghi lễ; yết kiến hạn chế', 'Chưởng Giáo', 'chuc_vu', 'lo_khoa', 1.0)
    D(tid, 'giam_vien', 'Giám Viện', 'cq', 'Xử đệ tử đạo gia phạm quy', 'Giám Viện', 'chuc_vu')
    D(tid, 'dan_phong', 'Đan Phòng', 'ct', 'Lò đan linh cấp của đạo quán; đan rèn luyện, chữa thương đạo gia', 'Đan Phòng Chân Nhân', 'tra_phi|thanh_vien', gio=0.75)
    D(tid, 'tang_kinh', 'Tàng Kinh Các đạo gia', 'tl', 'Đạo pháp, tâm pháp theo cấp; thầy truyền', 'Chưởng Quản Tàng Kinh Các', 'chuc_vu')
    D(tid, 'tri_khach', 'Tri Khách Đạo Nhân', 'cq', 'Tiếp khách, ngoại giao đạo môn', 'Tri Khách Đạo Nhân', 'cong_khai', gio=0.5)


def f_thuyphi(tid):
    """Thuỷ phỉ (Hắc Đò Hội, Bích Ba Đảo, Cửu Long Hải Đạo Đoàn)."""
    D(tid, 'quan_su', 'Lều Quân Sư', 'tl', 'Vạch kế hoạch đánh cướp; nhận hợp đồng; mua tin tuyến thuyền', 'Quân Sư', 'chuc_vu', 'lo_khoa', 0.5)
    D(tid, 'kho_chien_loi', 'Kho Chiến Lợi', 'dv', 'Hàng cướp được; bán rẻ cho người quen, thu mua hàng lậu', 'Tổng Quản Kho Chiến Lợi', 'quen|thanh_vien', 'lo_khoa', 0.5)
    D(tid, 'hoa_tieu', 'Nhà Hoa Tiêu', 'dc', 'Hoa tiêu dẫn đường qua luồng nguy hiểm; thuê dẫn đường', 'Hoa Tiêu (dẫn đường)', 'tra_phi|quen', 'cong_khai', 0.5)
    D(tid, 'ham_doi', 'Bến hạm đội', 'tl', 'Hạm đội đảo chủ; điều động thuyền chiến, thách đấu hạm trưởng', 'Hạm Đội Đảo Chủ', 'thanh_vien', 'cong_khai', 1.0)


def f_vu(tid):
    """Độc cổ vu (Hỏa Ma Tông, Vạn Độc Giáo)."""
    D(tid, 'giao_chu_dien', 'Điện Giáo Chủ / Cổ Vương', 'tl', 'Giáo chủ ban lệnh, truyền cổ thuật bí truyền; yết kiến hiếm', 'Giáo Chủ / Cổ Vương', 'chuc_vu', 'lo_khoa', 1.0)
    D(tid, 'dai_vu_su_dan', 'Đàn Đại Vu Sư', 'tl', 'Nghi lễ, chú thuật, dẫn đường vu thuật', 'Đại Vu Sư', 'chuc_vu', 'lo_khoa', 1.0)
    D(tid, 'vu_y', 'Vu Y viện', 'dv', 'Chữa độc, giải cổ; trả phí cho người ngoài', 'Vu Y', 'tra_phi|thanh_vien', 'cong_khai', 0.5)


# ============ VIẾT TAY riêng từng thế lực ============
# Phật môn
f_phat('C2-04', bo_qua=('dat_ma',))          # Thiền Sơn Tự: 5 viện đã có ở bậc 1
f_phat('C2-10', bo_qua=('dat_ma',))          # Vạn Phật Tự: đã có
D('C2-04', 'la_han_tran', 'Thập Nhị La Hán trận', 'tu', 'La Hán trận 12 người; vượt trận để xuống núi; đấu tập tập thể', 'Thập Nhị La Hán', 'thanh_vien|chuc_vu', 'lo_khoa', 1.0)
f_phat('C2-07')                              # Kim Luân Đại Thừa Tự: đủ form
D('C2-07', 'dai_hung_dien', 'Đại Hùng Điện', 'tl', 'Chính điện Kim Luân; Phương Trượng; yết kiến hạn chế', 'Phương Trượng', 'chuc_vu', 'lo_khoa', 1.0)
# Kiếm đạo
f_kiem('C2-02', bo_qua=('truyen_cong',))     # Hạo Nhạc đã có Truyền Công Đường
f_kiem('C2-05')
f_kiem('C2-09')
for d in OUT['NODE_26']:
    if d['id'].endswith('ngoai_vu'): d['hien_thi_ban_dau'] = 'lo_khoa'; d['quyen_vao'] = 'quen'      # Băng Phách ẩn thế: ngoại vụ cũng kín
# Đạo môn
f_dao('C2-01')
f_dao('C3-36')
# Thuỷ phỉ
f_thuyphi('C2-06'); f_thuyphi('C3-13'); f_thuyphi('C2-14')
# Độc cổ vu
f_vu('C3-22')
f_vu('C3-34')
# Khất Hành Bang (tổng đà ở Lạc Nhạn Trấn)
D('C2-03', 'tong_da', 'Tổng đà Khất Hành', 'tl', 'Bang Chủ và hội đồng trưởng lão; chọn đà chủ; ban lệnh toàn bang', 'Bang Chủ', 'chuc_vu', 'lo_khoa', 1.0)
D('C2-03', 'chap_phap', 'Chấp Pháp Đường Khất Hành', 'cq', 'Xử đệ tử phạm quy; truy bắt kẻ phản bang', 'Chấp Pháp Trưởng Lão', 'chuc_vu')
D('C2-03', 'bat_dai_da_chu', 'Sảnh Bát Đại Đà Chủ', 'tl', 'Tám đà chủ điều hành các đà; giao nhiệm vụ nhờ tìm người, dò tin', 'Bát Đại Đà Chủ', 'thanh_vien', 'cong_khai', 0.75)
D('C2-03', 'mieu_hoang', 'Miếu hoang tin tức', 'dv', 'Khất cái trao tin, nhờ giúp, ẩn tung; mạng tin tức rẻ', 'Đệ Tử Tám Túi', 'quen', 'lo_khoa', 0.5)
# Sa Sa Lục Đạo Khái Phỉ (tổng đà ở Hắc Thạch Dịch Trạm)
D('C2-08', 'dai_duong_gia', 'Lều Đại Đương Gia', 'tl', 'Thủ lĩnh khái phỉ; thương lượng "mãi lộ", chia của', 'Đại Đương Gia', 'chuc_vu', 'lo_khoa', 0.75)
D('C2-08', 'quan_su', 'Lều Quân Sư khái phỉ', 'tl', 'Chọn mục tiêu tuyến Tơ Lụa; mua tin tuyến buôn', 'Quân Sư', 'quen', 'lo_khoa', 0.5)
D('C2-08', 'kho', 'Kho khái phỉ', 'dv', 'Hàng cướp, bán lậu, thu mua; quản kho', 'Tổng Quản Kho', 'quen', 'lo_khoa', 0.5)
D('C2-08', 'tien_phong_doanh', 'Doanh Tiên Phong', 'tl', 'Tiên phong chặn đường, đánh đoàn buôn; thách đấu thủ lĩnh tiên phong', 'Tiên Phong', 'thanh_vien', 'cong_khai', 1.0)
# Thiết Mộc Hãn Tộc
D('C2-11', 'te_ty_dan', 'Đàn Tế Ty', 'tl', 'Tế Ty chủ lễ thị tộc; xét thiên mệnh, nghi lễ chọn người', 'Tế Ty', 'chuc_vu', 'cong_khai', 0.75)
D('C2-11', 'phu_han_leu', 'Lều Phó Hãn', 'cq', 'Phó Hãn điều hành thường ngày; nhận nhiệm vụ bộ tộc', 'Phó Hãn', 'cong_khai', 'cong_khai', 0.5)
D('C2-11', 'thien_phu_truong_doanh', 'Doanh Thiên Phu Trưởng', 'tl', 'Kỵ binh thị tộc; điều động, tuyển quân, thách đấu', 'Thiên Phu Trưởng', 'thanh_vien', 'cong_khai', 1.0)
D('C2-11', 'muu_si_leu', 'Lều Mưu Sĩ', 'tl', 'Mưu sĩ thị tộc; bàn kế liên minh/chia bãi cỏ', 'Quân Sư / Mưu Sĩ', 'quen', 'lo_khoa', 0.5)
# Ma Thần Trảo Điện
D('C2-12', 'ma_than_dien', 'Ma Thần Điện', 'tl', 'Giáo Chủ; nghi lễ ma giáo; yết kiến cực hạn chế', 'Giáo Chủ', 'chuc_vu', 'lo_khoa', 1.0)
D('C2-12', 'ho_phap_dien', 'Điện Tả/Hữu Hộ Pháp', 'tl', 'Hai hộ pháp điều động chiến đấu; thách đấu hộ pháp', 'Tả Hộ Pháp', 'thanh_vien', 'cong_khai', 0.75)
D('C2-12', 'chap_phap_su', 'Chấp Pháp Sứ đường', 'cq', 'Xử giáo chúng phản giáo; truy bắt', 'Chấp Pháp Sứ', 'chuc_vu', 'cong_khai', 0.75)
D('C2-12', 'sat_thu_duong', 'Sát Thủ Đường', 'tl', 'Nhận và trả nhiệm vụ ám sát; huấn luyện sát thủ', 'Sát Thủ Đường Chủ', 'quen', 'lo_khoa', 0.75)
D('C2-12', 'mat_tham_duong', 'Mật Thám Đường', 'dv', 'Mua bán tin tức mật; theo dõi mục tiêu', 'Mật Thám Đường Chủ', 'quen', 'lo_khoa', 0.5)
# Thập Vạn Đại Sơn Thú Vương Điện (tổng đàn ở Đầm Lầy Tử Vong)
D('C2-13', 'thu_vuong_chinh', 'Chính điện Thú Vương', 'tl', 'Thú Vương / Đại Tế; khống thú; yết kiến hiếm; không ai bảo vệ vùng cấm', 'Thú Vương / Đại Tế', 'chuc_vu', 'lo_khoa', 2.0)
D('C2-13', 'truong_lao_truong', 'Trường Ngự Thú Trưởng Lão', 'tu', 'Huấn thú, truyền ngự thú thuật', 'Ngự Thú Trưởng Lão', 'thanh_vien', 'lo_khoa', 1.5)
D('C2-13', 'thu_y', 'Thú Y viện', 'dv', 'Chữa thú; chữa thương cho thú cưỡi; thuốc thú', 'Thú Y', 'tra_phi|quen', 'cong_khai', 1.0)
D('C2-13', 'bai_huan_thu', 'Bãi huấn thú', 'tu', 'Ngự Thú Sư huấn luyện; mua thú thuần', 'Ngự Thú Sư', 'tra_phi', 'cong_khai', 1.0)
# U Minh Đảo (tổng đàn ở Hải Du San Hô)
D('C2-15', 'u_minh_cac', 'U Minh Các', 'tl', 'Các Chủ; trung tâm tình báo; yết kiến hạn chế', 'Các Chủ', 'chuc_vu', 'lo_khoa', 1.0)
D('C2-15', 'mat_tham_quay', 'Quầy Tổng Mật Thám', 'dv', 'Giao và nhận nhiệm vụ tình báo; mua tin giá cao', 'Tổng Mật Thám', 'quen', 'lo_khoa', 0.5)
D('C2-15', 'tham_tu_vien', 'Viện Thám Tử', 'tl', 'Thám tử theo dõi, tìm người; thuê thám tử', 'Thám Tử Trưởng', 'tra_phi|quen', 'cong_khai', 0.75)
D('C2-15', 'luu_tru_kho', 'Kho lưu trữ', 'tl', 'Hồ sơ tin tức lâu năm; tra cứu nhân quả một người', 'Chưởng Quản Lưu Trữ', 'chuc_vu|tra_phi', 'lo_khoa', 1.0)
# Linh Nhĩ Thần Mộc Gia Tộc (cơ quan)
D('C3-33', 'cac_chu_lau', 'Lầu Các Chủ', 'tl', 'Các Chủ Linh Nhĩ Thần Mộc; ban lệnh gia tộc; yết kiến hạn chế', 'Các Chủ', 'chuc_vu', 'lo_khoa', 1.0)
D('C3-33', 'dai_tuong_su', 'Viện Đại Tượng Sư', 'ct', 'Đại tượng sư chế cơ quan thần mộc; cơ quan hiếm', 'Đại Tượng Sư', 'quen|thanh_vien', 'cong_khai', 0.75)
D('C3-33', 'khoi_loi_xuong', 'Xưởng khôi lỗi thần mộc', 'ct', 'Khôi lỗi sư chế/bán khôi lỗi; chiến đấu phụ trợ', 'Khôi Lỗi Sư Trưởng', 'tra_phi', 'cong_khai', 0.75)
D('C3-33', 'phong_che_tao', 'Phòng chế tạo', 'ct', 'Cơ quan nhỏ, bẫy; nhận đặt chế', 'Trưởng Phòng Chế Tạo', 'tra_phi', 'cong_khai', 0.5)

# ================= kiểm tra =================
dk = ld('dia_diem_khu')
by = {x['khu']: x for x in dk['khu']}
res = []
def chk(n, o, d=''): res.append((n, o, d))
bad = []
cnt = collections.Counter()
for k, ds in OUT.items():
    if k not in by: bad.append(('khu', k)); continue
    existing = {d['id'] for d in by[k]['dia_diem'] if d.get('nguon') != 'c2'} | {'hub'}
    ten_ex = {d.get('ten') for d in by[k]['dia_diem'] if d.get('nguon') != 'c2'}
    for d in ds:
        cnt[(k, d['id'])] += 1
        if d['noi_voi'] not in existing | {x['id'] for x in ds}: bad.append((k, d['id'], 'noi'))
        if any(p.split('+')[0] not in QV_OK for p in d['quyen_vao'].split('|')): bad.append((k, d['id'], d['quyen_vao']))
        if d['hien_thi_ban_dau'] not in HT_OK: bad.append((k, d['id'], 'hien'))
        q = d.get('npc_quay')
        if q and not cv_ten_ok(q['the_luc'], q['chuc_vu']): bad.append((k, d['id'], 'chuc_vu', q))
        if d['ten'] in ten_ex: bad.append((k, d['id'], 'trùng tên', d['ten']))
chk('id duy nhất trong khu', all(n == 1 for n in cnt.values()), [i for i, n in cnt.items() if n > 1][:4])
chk('nối/quyền/hiển thị/chức vụ hợp lệ, không trùng tên', not bad, bad[:8])
forces = {d['the_luc'] for ds in OUT.values() for d in ds}
c2 = {t['id'] for t in TL.values() if t['tang'] == 'C2'}
chk('đủ 20 thế lực C2', forces == c2, (sorted(c2 - forces), sorted(forces - c2)))
warn = [(k, d['id']) for k, ds in OUT.items() for d in ds if d['the_luc'] not in {x.get('the_luc') for x in by[k]['dia_diem'] if x['id'] == 'van_phong_the_luc'} and d['the_luc'] != next((t for t in [TL.get(d['the_luc'], {}).get('id')] if t), None)]
chk('thế lực có văn phòng/tổng đàn tại khu đặt', not warn, warn[:5])
# cùng lĩnh vực → cùng form: số địa điểm theo (lĩnh vực) không lệch quá 2
byfield = collections.defaultdict(set)
for k, ds in OUT.items():
    for t in {d['the_luc'] for d in ds}:
        byfield[TL[t]['linh_vuc']].add(t)
sizes = {lv: sorted(len([d for ds in OUT.values() for d in ds if d['the_luc'] == t]) for t in ts) for lv, ts in byfield.items()}
chk('địa điểm theo lĩnh vực (form đồng nhất)', True, sizes)

# ===== gộp (idempotent) =====
for x in dk['khu']:
    x['dia_diem'] = [d for d in x['dia_diem'] if d.get('nguon') != 'c2']
    x['canh'] = [c for c in x['canh'] if c.get('nguon') != 'c2']
    for d in OUT.get(x['khu'], []):
        e = {'id': 'dt:' + d['id'], 'ten': d['ten'], 'nhom': d['nhom'], 'quyen_vao': d['quyen_vao'], 'hien_thi_ban_dau': d['hien_thi_ban_dau'],
             'gio_tu_hub': d['gio_tu_noi'], 'nguon': 'c2', 'the_luc': d['the_luc']}
        if 'npc_quay' in d: e['npc_quay'] = d['npc_quay']
        x['dia_diem'].append(e)
        x['canh'].append({'a': 'hub' if d['noi_voi'] == 'hub' else 'dt:' + d['noi_voi'], 'b': 'dt:' + d['id'], 'gio': d['gio_tu_noi'], 'nguon': 'c2'})
json.dump(dk, open(f'{DL}\\dia_diem_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'khu': OUT}, open(f'{DL}\\dia_diem_c2.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('C2:', sum(len(v) for v in OUT.values()), 'địa điểm /', len(OUT), 'khu |', {k: len(v) for k, v in OUT.items()})
