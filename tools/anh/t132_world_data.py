"""Dữ liệu sạch phần còn lại: cảnh giới (19 nấc + 7 đại), chủng tộc + cộng đồng văn hoá, 7 quốc gia, hung thú (hợp nhất 2 danh sách), vùng đệm/cấm địa, nút bản đồ gốc (CHƯA phân bố) -> the_gioi/du_lieu/*.json.
Sinh tài liệu the_gioi/01-boi-canh.md. Chạy sau t129, t130, t131.  Mọi con số: tham khảo, cần test (cờ so_lieu_tham_khao)."""
import os, re, json, glob, collections
G = r'D:\Code\Game\the_gioi'; RAW = G + r'\du_lieu_goc'; OUT = G + r'\du_lieu'; DUMP = r'D:\Code\Game\tools\anh\xlsx_dump'
J = lambda n: json.load(open(f'{RAW}\\{n}.json', encoding='utf-8')); V = lambda r: list(r.values())
def save(n, o): json.dump(o, open(f'{OUT}\\{n}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---- cảnh giới ----
cg = J('canh_gioi_CG'); cl = J('chenh_lech_suc_manh'); canh = []
for i, (a, b) in enumerate(zip(cg, cl), 1):
    x = V(a); y = V(b)
    canh.append({'nac': i, 'ma': x[0], 'dai_canh_gioi': re.sub(r'^\d+\.\s*', '', y[1]), 'tieu_canh_gioi': re.sub(r'^\d+\.\s*', '', x[2]), 'ban_chat': x[3], 'bieu_hien': x[4], 'dot_pha': x[5], 'tai_nguyen': x[6], 'ung_dung_mo_phong': x[7],
                 'he_so_co_ban': y[3], 'luc_so_nhap': y[4], 'luc_vien_man': y[5], 'ty_le_chap': y[6], 'vuot_cap': y[7], 'khac_che': y[8], 'so_lieu_tham_khao': True})
save('canh_gioi', canh)
rows = [[c.strip() for c in l.split(' | ')] for l in open(glob.glob(DUMP + '/*Mô Phỏng Nhân Sinh__2_Co_Che*')[0], encoding='utf-8').read().split('\n') if l.strip()]
DAI = ['Phàm Phu', 'Ngoại Luyện', 'Nội Tức', 'Thông Mạch', 'Hóa Kình (Tông Sư)', 'Đại Tông Sư', 'Võ Đạo Cực Cảnh']
dai = []
for r in rows:
    if r[0] in DAI and len(r) >= 5: dai.append({'dai_canh_gioi': r[0], 'thanh_trang_thai_moi': r[1], 'chi_so_moi': r[2], 'trang_bi_slot': r[3], 'cong_phap_tam_phap': r[4]})
save('dai_canh_gioi', dai)
rows3 = [[c.strip() for c in l.split(' | ')] for l in open(glob.glob(DUMP + '/*Cơ Chế & Trang Bị Mới.txt')[0], encoding='utf-8').read().split(chr(10)) if l.strip()]
h3 = next(r for r in rows3 if r[0] == 'STT')
save('co_che_mo_khoa_chi_tiet', [dict(zip(h3, r)) for r in rows3 if re.match(r'^\d+\.0$', r[0])])
# ---- chủng tộc ----
r1 = J('chung_toc_RAC_ban1'); r2 = J('chung_toc_ban2'); chung = []
for a, b in zip(r1, r2):
    x = V(a); y = V(b)
    chung.append({'ten': re.sub(r'\s*\(.*\)', '', y[1]).strip(), 'ten_cu': [x[2], y[1]], 'sinh_hoc': y[2], 'chi_so': y[3], 'thien_phu': y[4], 'binh_khi_diem_yeu': y[5], 'dia_ban': y[6], 'vi_the': y[7], 'tu_luyen_so_truong': x[5], 'nhuoc_diem': x[6], 'ty_le_dan_so': x[7], 'tiem_nang': x[8], 'so_lieu_tham_khao': True})
save('chung_toc', chung)
VAN_HOA = [{'id': 'han_trung_tho', 'ten': 'Trung Thổ / Giang Nam', 'chung_toc': 'Nhân Tộc', 'quoc_gia': ['dai_chu', 'nam_so']}, {'id': 'thao_nguyen', 'ten': 'Man Tộc Thảo Nguyên', 'chung_toc': 'Nhân Tộc + Cự Cốt Tộc', 'quoc_gia': ['thiet_lan'], 'ghi_chu': '"Man Tộc" trong bảng quốc gia là cộng đồng người; Cự Cốt Tộc là chủng tộc (hai bảng chưa phân biệt)'},
           {'id': 'tay_vuc', 'ten': 'Tây Cương Sa Mạc', 'chung_toc': 'Nhân Tộc + Bán Huyết', 'quoc_gia': ['sa_da']}, {'id': 'tuyet_son', 'ten': 'Khổ Tu Tuyết Sơn', 'chung_toc': 'Nhân Tộc', 'quoc_gia': ['tuyet_son'], 'ghi_chu': '"Dị Tộc Băng Nguyên" (15%) chưa có chỉ số riêng: đề xuất bỏ hoặc coi là Nhân Tộc thích nghi lạnh'},
           {'id': 'nam_cuong', 'ten': 'Miêu Man / Nam Cương', 'chung_toc': 'Linh Nhĩ Tộc + Nhân Tộc', 'quoc_gia': ['bach_viet'], 'ghi_chu': '"Bản tộc Miêu Man" là cộng đồng người'}, {'id': 'hai_dao', 'ten': 'Đảo Quốc / Hải Vực', 'chung_toc': 'Hải Du Tộc + Nhân Tộc', 'quoc_gia': ['dong_doanh'], 'ghi_chu': '"Võ Sĩ Đảo Quốc" là cộng đồng người'}]
save('van_hoa', VAN_HOA)
# ---- quốc gia ----
QID = ['dai_chu', 'nam_so', 'thiet_lan', 'sa_da', 'tuyet_son', 'bach_viet', 'dong_doanh']; qg = []
for k, r in zip(QID, J('quoc_gia')):
    v = V(r); qg.append({'id': k, 'ten': re.sub(r'^\d+\.\s*', '', v[1]), 'dai_vung': v[2], 'chung_toc_chu_dao': v[3], 'kinh_do': 'Dực Kinh' if k == 'dai_chu' else v[4], 'dan_so': v[5], 'the_che': v[6], 'van_hoa_vo_hoc': v[7], 'dai_tong_su_quan_luc': v[8], 'dac_tinh_chien_luoc': v[9], 'bien_gioi': v[10] if len(v) > 10 else '', 'so_lieu_tham_khao': True})
save('quoc_gia', qg)
# ---- hung thú: hợp nhất 2 danh sách theo họ ----
b1 = {V(r)[2]: V(r) for r in J('hung_thu_BST_ban1')}; b2 = {V(r)[2]: V(r) for r in J('hung_thu_loai_ban2')}
SP = [('Xích Lân Cự Mãng', 'xa', ['Xích Lân Cự Mãng', 'Hắc Thủy U Mãng (Mãng Xà Khổng Lồ)'], 4), ('Băng Tinh Mãng Xà', 'xa', ['Băng Tinh Mãng Xà (Trăn Băng Hang Đá)'], 3), ('Thiết Bì Hắc Hùng', 'hung', ['Thiết Bì Hắc Hùng (Gấu Lưng Thép)'], 1), ('Băng Phách Huyền Hùng', 'hung', ['Băng Phách Huyền Hùng'], 4),
      ('Thương Ưng Móng Thép', 'dieu', ['Thương Ưng Móng Thép (Đại Bàng Vách Đá)'], 1), ('Kim Điêu Liệp Phong', 'dieu', ['Kim Điêu Liệp Phong'], 3), ('Kim Sí Điêu Hoàng', 'dieu', ['Kim Sí Điêu Hoàng (Chim Điêu Cánh Vàng)'], 5), ('Xích Viêm Liệp Báo', 'bao_ho', ['Xích Viêm Liệp Báo (Báo Lửa Sa Mạc)'], 2), ('U Ảnh Báo Ma', 'bao_ho', ['U Ảnh Báo Ma'], 3), ('Bạch Hổ Thú Vương', 'bao_ho', ['Bạch Hổ Thú Vương (Chúa Sơn Lâm Tuyết)'], 5),
      ('Cửu Tiết Thiết Ngô Công', 'giap_trung', ['Cửu Tiết Thiết Ngô Công (Rết 9 Đốt)'], 1), ('Hắc Giáp Địa Tích', 'giap_trung', ['Hắc Giáp Địa Tích'], 3), ('Huyết Chu Độc Tướng', 'giap_trung', ['Huyết Chu Độc Tướng'], 4), ('Huyết Bức Vương', 'khac', ['Huyết Bức Vương (Chúa Dơi Hút Máu)'], 3), ('Thiết Lân Cự Tê', 'khac', ['Thiết Lân Cự Tê'], 4), ('Cự Thể Kình Ngư', 'khac', ['Cự Thể Kình Ngư Biến Dị'], 5), ('Bạch Mao Viễn Cổ Viên', 'khac', ['Bạch Mao Viễn Cổ Viên'], 5), ('Viêm Nham Cự Quy', 'khac', ['Viêm Nham Cự Quy'], 5)]
BAC = {0: 'Dã thú sơ khai (Phàm Phu)', 1: 'Cường Cốt (Ngoại Luyện)', 2: 'Tụ Khí (Nội Tức)', 3: 'Khai Mạch (Thông Mạch)', 4: 'Kình Thú (Hóa Kình)', 5: 'Lĩnh vực Thú Vương (Đại Tông Sư)', 6: 'Thái Cổ Dị Chủng (Cực Cảnh)'}
thu = []; miss = []
for ten, ho, src, bac in SP:
    rec = {'ten': ten, 'ho': ho, 'bac': bac, 'bac_ten': BAC[bac], 'ten_cu': src, 'so_lieu_tham_khao': True}
    for s in src:
        if s in b1: v = b1[s]; rec.update({'canh_gioi_tuong_duong': v[4], 'dia_ban': v[5], 'dac_tinh': v[6], 'nguyen_lieu': v[7], 'canh_bao': v[8]}); break
        if s in b2: v = b2[s]; rec.update({'canh_gioi_tuong_duong': v[3], 'dia_ban': v[4], 'dac_tinh': v[5], 'nguyen_lieu': v[6], 'gia_bac': v[7]}); break
    else: miss.append(src)
    thu.append(rec)
save('hung_thu', thu); print('hung thú', len(thu), 'thiếu', miss)
save('vung_dem_cam_dia', [dict(zip(['stt', 'ma', 'ten', 'vi_tri', 'dia_mao', 'yeu_thu_di_tuong', 'canh_gioi_khuyen_nghi', 'co_duyen', 'cam_ky_mo_phong'], V(r))) for r in J('cam_dia_vung_dem_CD')])
nodes = J('nut_ban_do_NODE'); fl = {d['nut_nha'][0]: d for d in json.load(open(OUT + r'\the_luc.json', encoding='utf-8')) if d['nut_nha']}
save('nut_ban_do_goc_chua_phan_bo', [{'id': V(r)[0], 'ten': V(r)[1], 'loai': V(r)[2], 'quoc_gia': V(r)[3], 'toa_do_ket_noi': V(r)[4], 'bien_do_vo_luc': V(r)[5], 'tuong_tac': V(r)[6], 'san_vat': V(r)[7], 'su_kien': V(r)[8], 'the_luc_nha_de_xuat': fl[V(r)[0]]['id'] if V(r)[0] in fl else None, 'trang_thai': 'chua_phan_bo'} for r in nodes])
print('đã ghi', [os.path.basename(f) for f in glob.glob(OUT + '/*.json')])
