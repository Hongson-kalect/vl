"""Bổ sung tầng C2 cho Thiết Lân / Bách Việt / Đông Doanh (đề xuất 2026-11-19): nâng 3 mục C3 lên C2 + thêm 5 thế lực C2 mới theo Đại Tông Sư trong bảng quốc gia.
Idempotent. Chạy SAU t134 và TRƯỚC t133/t135 (t132/t134 ghi đè the_luc.json nên phải chạy lại file này).  Id giữ cố định (id không mã hoá tầng; tầng là trường `tang`)."""
import json
P = r'D:\Code\Game\the_gioi\du_lieu\the_luc.json'
T = json.load(open(P, encoding='utf-8')); by = {d['id']: d for d in T}
PHE = {'chanh_phai': 'Danh môn chánh phái', 'hac_dao': 'Hắc đạo & lục lâm', 'bi_truyen': 'Bí truyền & cổ phái', 'trieu_dinh': 'Triều đình & thể chế', 'thuong_dich_vu': by['C1-05']['phe_ten']}
C2T = by['C2-03']['tang_ten']; TRANG_THAI = 'da_duyet_2026-11-19'
PROMOTE = {'C3-33': ('Linh Nhĩ Cổ Tộc', 'Vu Tộc Đại Trưởng Lão Linh Nhĩ (Đại Tông Sư, bảng quốc gia Bách Việt); thần cung thủ.', 'C0-07'),
           'C3-34': ('Vạn Độc Giáo', 'Độc Lan Cổ Vương, Vạn Độc Giáo Chủ (Đại Tông Sư, bảng quốc gia Bách Việt).', 'C1-09'),
           'C3-36': ('Tùng Sinh Kiếm Đạo Quán', 'Đông Hải Kiếm Thánh Tùng Sinh Chân Nhất (Đại Tông Sư, bảng quốc gia Đông Doanh).', None)}
NEW = [dict(id='C2-11', ten='Thiết Mộc Hãn Tộc', quoc_gia='thiet_lan', phu=['tuyet_son', 'dai_chu'], lv='man_toc', phe='bi_truyen', qs=3000, nac=18, thu='Khả Hãn Thiết Mộc Nhi (Đại Tông Sư)', nut=['NODE_16'], cha='C0-04', gc='Thị tộc của Khả Hãn; Đại Tông Sư số 1 Thiết Lân (bảng quốc gia). Trục kế vị Khả Hãn giữa các thị tộc.'),
       dict(id='C2-12', ten='Ma Thần Trảo Điện', quoc_gia='thiet_lan', phu=['dai_chu'], lv='ma_giao_sat_thu', phe='hac_dao', qs=1500, nac=17, thu='Thảo Nguyên Ma Thần Trảo (Đại Tông Sư)', nut=['NODE_18'], cha=None, gc='Đại Tông Sư hắc đạo của Thiết Lân; đối trọng với Tế Ty Lang Đồ Đằng.'),
       dict(id='C2-13', ten='Thập Vạn Đại Sơn Thú Vương Điện', quoc_gia='bach_viet', phu=[], lv='ngu_thu', phe='bi_truyen', qs=4000, nac=17, thu='Thập Vạn Đại Sơn Thú Vương Khống Thú (Đại Tông Sư)', nut=['NODE_33'], cha='C0-07', gc='Điều khiển hung thú; vị trí thực là Thập Vạn Đại Sơn (chưa có nút, tạm gắn Đầm Lầy Tử Vong).'),
       dict(id='C2-14', ten='Cửu Long Hải Đạo Đoàn', quoc_gia='dong_doanh', phu=['nam_so', 'dai_chu'], lv='hai_tac_thuy_phi', phe='hac_dao', qs=6000, nac=17, thu='Cửu Long Hải Đạo Vương Tiêu Thiên Hạo (Đại Tông Sư)', nut=['NODE_35'], cha=None, gc='Đối thủ của Thất Tinh Hải Minh trên biển. Tên "Cướp biển Cửu Long" trong tham chiếu treo.'),
       dict(id='C2-15', ten='U Minh Đảo', quoc_gia='dong_doanh', phu=[], lv='tinh_bao', phe='bi_truyen', qs=800, nac=17, thu='U Minh Đảo Chủ Thần Toán Tử (Đại Tông Sư)', nut=['NODE_37'], cha=None, gc='Đảo ẩn, bói toán - mưu sĩ; bán dự báo.')]
QN = {d['quoc_gia']: d['quoc_gia_ten'] for d in T}
for i, (ten, gc, cha) in PROMOTE.items():
    d = by[i]; d['tang'] = 'C2'; d['tang_ten'] = C2T; d['trang_thai'] = TRANG_THAI
    if cha and not d['cha']: d['cha'] = cha; d['cha_chua_duyet'] = False
    d['ghi_chu'] = (d['ghi_chu'] + ' | ' if d['ghi_chu'] else '') + 'Nâng C3→C2: ' + gc
for n in NEW:
    if n['id'] in by: continue
    d = dict(ten=n['ten'], ten_cu=[], hop_nhat_tu=[], tang='C2', tang_ten=C2T, quoc_gia=n['quoc_gia'], quoc_gia_ten=QN[n['quoc_gia']], quoc_gia_phu=n['phu'], linh_vuc=n['lv'], quan_so=n['qs'], so_phan_da=None, nac_thu_lanh=n['nac'], thu_lanh=[n['thu']], ghi_chu=n['gc'], cha=n['cha'], nut_nha=n['nut'], id=n['id'], phe=n['phe'], phe_ten=PHE[n['phe']], cha_chua_duyet=False, trang_thai=TRANG_THAI, thanh_vien=[])
    T.append(d); by[d['id']] = d
by['C3-11']['cha'] = None; by['C3-11']['cha_chua_duyet'] = False; by['C3-11']['ghi_chu'] = (by['C3-11']['ghi_chu'] + ' | ' if by['C3-11']['ghi_chu'] else '') + 'Gỡ cha C1-02 (2026-11-19): văn bản quan hệ cho thấy đối thủ của Khôi Lỗi Các, không phải thành viên.'
for d in T: d['thanh_vien'] = sorted(x['id'] for x in T if x['cha'] == d['id'])
json.dump(T, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import collections; print(len(T), 'thế lực', dict(collections.Counter(d['tang'] for d in T)))
