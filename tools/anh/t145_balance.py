"""Cân bằng cao tầng giữa các nước (2026-11-19, theo yêu cầu "nước cùng tồn tại thì cao tầng phải tương đương"). Idempotent.
Chạy SAU t136 và TRƯỚC t133/t135.  Mục tiêu: mỗi nước 3–4 Đại Tông Sư (Đại Dực tối đa 5) theo bảng quốc gia; mỗi nước 1–2 tổ chức xuyên quốc (C1) đặt nhà."""
import json
P = r'D:\Code\Game\the_gioi\du_lieu\the_luc.json'
T = json.load(open(P, encoding='utf-8')); by = {d['id']: d for d in T}
TT = 'da_chinh_can_bang_2026-11-19'
def note(d, s): d['ghi_chu'] = (d['ghi_chu'] + ' | ' if d['ghi_chu'] else '') + s if s not in d['ghi_chu'] else d['ghi_chu']
# 1) nấc thủ lĩnh theo bảng quốc gia (Đại Tông Sư nấc >= 16)
SET = {'C3-33': (16, 'Vu Tộc Đại Trưởng Lão Linh Nhĩ là Đại Tông Sư (bảng Vạn Diệp)'), 'C3-34': (16, 'Vạn Độc Giáo Chủ Độc Lan Cổ Vương là Đại Tông Sư (bảng Vạn Diệp)'), 'C3-36': (16, 'Tùng Sinh Chân Nhất là Đại Tông Sư (bảng Đông Doanh)'),
       'C2-10': (16, 'Khổ Tu Tăng Vô Trần là Đại Tông Sư (bảng Tuyết Sơn); nấc đặt theo bảng quốc gia'), 'C2-02': (15, 'nấc thủ lĩnh đặt tạm 15 (không là Đại Tông Sư; Đại Dực đã đủ 5)'), 'C2-04': (15, 'nấc thủ lĩnh đặt tạm 15 (không là Đại Tông Sư; Đại Dực đã đủ 5)'),
       'C0-05': (16, 'Sa Hoàng Huyễn Đao Vương là Đại Tông Sư (bảng Sa Đà)'), 'C0-06': (17, 'Hoạt Phật Đệ Cửu Thế là Đại Tông Sư (bảng Tuyết Sơn)'), 'C0-01': (15, 'Hạ Đô Đốc Trấn Quốc từ 16 xuống 15 để Đại Dực khớp 4 Đại Tông Sư gốc (Thần Bộ, Đại Nội Tổng Quản, Thần Kiếm Quốc Sư, Trấn Bắc Đại Tướng Quân) + Huyền Cực Tông')}
for i, (n, g) in SET.items(): by[i]['nac_thu_lanh'] = n; note(by[i], g); by[i]['trang_thai'] = TT
# 2) Bích Ba Đảo, Hỏa Ma Tông: thủ lĩnh Đại Tông Sư -> nâng C2
C2T = by['C2-03']['tang_ten']
for i, g in (('C3-13', 'Bích Ba Đảo Chủ là Đại Tông Sư (bảng Vân Thủy): nâng C3→C2'), ('C3-22', 'Hỏa Ma Tông Chủ Hỏa Viêm Lão Quái là Đại Tông Sư (bảng Sa Đà): nâng C3→C2')):
    d = by[i]; d['tang'] = 'C2'; d['tang_ten'] = C2T; d['nac_thu_lanh'] = 16; d['trang_thai'] = TT; note(d, g)
# 3) chuyển nơi đặt nhà của 2 C1 (Đại Dực có 4 -> 2)
QT = {d['quoc_gia']: d['quoc_gia_ten'] for d in T}
MOVE = {'C1-04': ('nam_so', ['dai_chu', 'thiet_lan', 'sa_da', 'tuyet_son'], ['NODE_09'], 'Chuyển nhà Đại Dực→Vân Thủy: ghi chú gốc cho thấy Thiên Cơ Lâu Mật Thám là nhánh Vân Thủy; bảng Vân Thủy có Thiên Cơ Lâu Lâu Chủ là Đại Tông Sư'),
        'C1-02': ('sa_da', ['nam_so', 'dai_chu', 'dong_doanh', 'thiet_lan'], ['NODE_20'], 'Chuyển nhà Đại Dực→Sa Đà để cân bằng số C1 mỗi nước (Đại Dực 4→2)')}
for i, (q, phu, nut, g) in MOVE.items():
    d = by[i]; d['quoc_gia'] = q; d['quoc_gia_ten'] = QT[q]; d['quoc_gia_phu'] = phu; d['nut_nha'] = nut; d['trang_thai'] = TT; note(d, g)
# 4) C1 mà thủ lĩnh trùng với Đại Tông Sư của bảng quốc gia: tính vào số Đại Tông Sư quốc gia của nước nhà
for i in ('C1-04', 'C1-05', 'C1-06'): by[i]['dts_quoc_gia'] = True
for d in T: d.setdefault('dts_quoc_gia', False)
json.dump(T, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import collections
c1 = collections.Counter(d['quoc_gia'] for d in T if d['tang'] == 'C1'); print('C1 theo nước', dict(c1))
