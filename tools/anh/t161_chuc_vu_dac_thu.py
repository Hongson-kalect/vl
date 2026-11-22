# -*- coding: utf-8 -*-
"""t161: thêm chuc_vu_dac_thu (chức vụ đặc thù, quyen_han tuỳ chọn) cho thế lực lớn vào the_gioi/du_lieu/chuc_vu_the_luc.json. Chạy lại được (ghi đè trường đó)."""
import json, os
P = os.path.normpath(os.path.dirname(os.path.abspath(__file__)) + '/../../the_gioi/du_lieu/chuc_vu_the_luc.json')
d = json.load(open(P, encoding='utf-8')); H = d['the_luc']
QH = {'chap_phap': 'xử tội trong thế lực / khu, ra và nhận treo thưởng (37 §1)', 'dieu_dong': 'điều động quân / thành viên chiến đấu của thế lực',
      'quan_ly_khu': 'quản lý một khu / nút do thế lực nắm (mỏ, lao động)', 'quan_ly_kinh_te': 'phân bổ bạc, cống hiến, giá trong phạm vi thế lực', 'tin_tuc': 'thu thập, mua bán tin tức của thế lực', 'giao_hoc': 'truyền công, quản học'}
# (mã, tên, cấp, vai trò, số lượng, nấc tuyệt đối hoặc ('lech',thấp,cao) so với thủ lĩnh, quyền hạn hoặc None)
R = [('C0-01', 'Tứ Đại Thần Bộ', 3, 'chap_phap', 4, (-3, -1), 'chap_phap'),
     ('C0-02', 'Tứ Bổ Đầu', 4, 'chap_phap', 4, [9, 12], 'chap_phap'),
     ('C0-02', 'Cửu Môn Đề Đốc', 3, 'chien_dau', 9, [10, 13], 'dieu_dong'),
     ('C0-03', 'Thập Nhị Thành Chủ Tham Chính', 4, 'chi_huy', 12, [8, 12], 'quan_ly_khu'),
     ('C0-04', 'Thập Nhị Vạn Phu Trưởng', 4, 'chien_dau', 12, (-6, -3), 'dieu_dong'),
     ('C0-05', 'Bát Đại Hộ Thương Sứ', 4, 'tai_chinh', 8, (-6, -4), 'quan_ly_kinh_te'),
     ('C0-06', 'Tứ Đại Kim Cang Hộ Pháp', 3, 'chien_dau', 4, (-3, -1), None),
     ('C0-07', 'Ngũ Độc Vu Sư', 3, 'chien_dau', 5, (-4, -2), None),
     ('C0-08', 'Tứ Đại Gia Lão', 3, 'chi_huy', 4, (-3, -1), 'dieu_dong'),
     ('C1-01', 'Bát Quái Chân Nhân', 3, 'giao_hoc', 8, (-4, -2), 'giao_hoc'),
     ('C1-02', 'Thập Nhị Địa Sát Khôi Lỗi Sư', 4, 'chien_dau', 12, (-6, -4), None),
     ('C1-03', 'Thập Nhị Sát Tinh', 4, 'chien_dau', 12, (-6, -4), 'chap_phap'),
     ('C1-04', 'Thập Nhị Thiên Nhĩ', 4, 'tinh_bao', 12, (-6, -4), 'tin_tuc'),
     ('C1-05', 'Cửu Đại Chưởng Quỹ', 4, 'tai_chinh', 9, (-6, -4), 'quan_ly_kinh_te'),
     ('C1-06', 'Tứ Đại Dũng Sĩ', 3, 'chien_dau', 4, (-4, -2), None),
     ('C1-07', 'Tứ Đại Thánh Sứ', 3, 'chien_dau', 4, (-4, -2), 'chap_phap'),
     ('C1-08', 'Tứ Đại Đan Sư', 4, 'y_duoc', 4, (-5, -3), None),
     ('C1-09', 'Ngũ Độc Cổ Vương', 3, 'chien_dau', 5, (-4, -2), None),
     ('C1-10', 'Thất Tinh Đảo Chủ', 3, 'chien_dau', 7, (-4, -2), 'quan_ly_khu'),
     ('C1-11', 'Tứ Đại Kim Bài Tiêu Đầu', 4, 'van_chuyen', 4, (-5, -3), None),
     ('C1-12', 'Thập Nhị Đội Trưởng', 4, 'chien_dau', 12, (-6, -4), 'dieu_dong'),
     ('C2-04', 'Thập Nhị La Hán', 4, 'chien_dau', 12, (-6, -3), None)]
for v in H.values(): v.pop('chuc_vu_dac_thu', None)
for ma, ten, cap, vt, n, nac, qh in R:
    v = H[ma]; N = v['nac_thu_lanh']
    nc = nac if isinstance(nac, list) else [N + nac[0], N + nac[1]]
    x = {'ten': ten, 'cap': cap, 'vai_tro': vt, 'nac': nc, 'co_y_tao': True, 'min': n, 'max': n}
    if qh: x['quyen_han'] = qh
    v.setdefault('chuc_vu_dac_thu', []).append(x)
d['quyen_han_dac_thu'] = QH
d['ghi_chu'] += ' | chuc_vu_dac_thu: chức vụ riêng của thế lực lớn (t161, 2026-11-20); quyen_han tuỳ chọn, mô tả ở khoá quyen_han_dac_thu.'
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('ok', len(R), 'chức vụ đặc thù,', sum(x['max'] for x in [y for v in H.values() for y in v.get('chuc_vu_dac_thu', [])]), 'NPC')
