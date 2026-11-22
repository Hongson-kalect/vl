"""Dựng DỮ LIỆU BỐI CẢNH SẠCH từ dữ liệu gốc + quyết định hợp nhất / đổi tên (viết tay trong file này, chạy lại được).
Vào: the_gioi/du_lieu_goc/*.json, the_gioi/phan_tich/the_luc_hop_nhat.json (t129, t130).  Ra: the_gioi/du_lieu/*.json + the_gioi/02-the-luc-phan-cap.md, 03-doi-ten.md (sinh tự động).
Quyết định của người dùng 2026-11-19: dùng hệ cảnh giới 7 đại / 19 nấc; phân tích thế lực trước khi phân bố bản đồ; gộp trùng lặp; số liệu chỉ tham khảo (cần test); cân nhắc đổi tên."""
import os, re, json, collections
G = r'D:\Code\Game\the_gioi'; RAW = G + r'\du_lieu_goc'; AN = G + r'\phan_tich'; OUT = G + r'\du_lieu'; os.makedirs(OUT, exist_ok=True)
J = lambda p: json.load(open(p, encoding='utf-8')); reg = {r['ma_goc']: r for r in J(AN + r'\the_luc_hop_nhat.json')}
def save(n, o): json.dump(o, open(f'{OUT}\\{n}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
QG = {'dai_chu': 'Đại Dực Hoàng Triều', 'nam_so': 'Vân Thủy Liên Minh', 'thiet_lan': 'Thiết Lân Vương Đình', 'sa_da': 'Sa Đà Bát Quốc', 'tuyet_son': 'Tuyết Sơn Thánh Vực', 'bach_viet': 'Vạn Diệp & Linh Nhĩ Cổ Quốc', 'dong_doanh': 'Phù Hải & Thất Tinh Hải Vực', 'vung_dem': 'Vùng đệm / cấm địa'}
TANG = {'C0': 'Cơ quan thể chế (thuộc quốc gia)', 'C1': 'Đại tổ chức xuyên quốc', 'C2': 'Đại môn phái / đại thế lực quốc gia', 'C3': 'Thế gia & môn phái bậc trung', 'C4': 'Thế lực địa phương'}
# ---- HỢP NHẤT: (tên mới, ma_goc chính, [ma_goc gộp vào], tầng ép (hoặc None), quốc gia ép, ghi chú) ----
GROUPS = [
 ('Cửu Châu Thương Minh', 'TCX-02', ['TL-02'], 'C1', 'nam_so', 'Cùng một tổ chức nhưng gốc có 4 tên: Cửu Châu Thương Minh, Vân Thủy Thương Minh Bát Phủ, Vạn Bảo Thương Hội (nút 10), "Hội trưởng Vạn Bảo" (bảng quốc gia). 2 thủ lĩnh mâu thuẫn (Thẩm Thiên Phú nấc 17 / Vạn Tam Thiên nấc 15) -> chọn Thẩm Thiên Phú làm Minh chủ, Bát Phủ là hội đồng Vân Thủy.'),
 ('Thiên Nhĩ Các', 'TCX-03', ['FAC_20'], 'C1', 'dai_chu', 'Thiên Cơ Lâu Mật Thám (FAC_20) là một mạng tình báo như Thiên Nhĩ Các -> làm nhánh Vân Thủy; bỏ tên "Thiên Cơ Lâu" để khỏi nhầm với Thiên Cơ Khôi Lỗi Các.'),
 ('Thất Tinh Hải Minh', 'TCX-09', ['TL-09'], 'C1', 'dong_doanh', 'Thất Tinh Hắc Kỳ Hải Tặc = lực lượng chiến đấu của Hải Minh; thủ lĩnh Long Đằng Hải làm Minh chủ.'),
 ('Cổ Thần Minh', 'TCX-10', ['TL-10'], 'C1', 'bach_viet', 'Cổ Tiên Vu Giáo (tôn giáo) và Cổ Thần Minh (liên hiệp) cùng một nền văn minh -> một tổ chức; Cổ Tiên Lão Mẫu làm Minh chủ.'),
 ('Thiên Lang Minh', 'TCX-11', ['TL-11'], 'C1', 'thiet_lan', 'Lang Thần Huyết Tế Giáo là mặt tôn giáo của Thiên Lang Minh; Đại Tế Tư làm Minh chủ.'),
 ('Huyền Cực Tông', 'TL-04', ['FAC_03'], 'C2', 'dai_chu', 'Thái Cực Tung Sơn Tông + Võ Đang Chân Truyền Phái là cùng một dòng đạo gia nội gia; đặt tại dãy Thái Hòa (3 nguồn ghi 3 núi khác nhau: Tung Sơn / Thái Hòa / Thái Sơn).'),
 ('Băng Phách Cung', 'TL-12', ['FAC_10'], 'C2', 'tuyet_son', 'Vạn Tuyết Thánh Cung Ẩn Môn + Băng Phách Cung Kiếm Tộc + nút 26 Băng Phách Cung là cùng một ẩn môn nữ kiếm tu.'),
 ('Hàn Mai Kiếm Tông', 'TGM-17', ['FAC_04'], 'C3', 'tuyet_son', 'Thiên Lôn Hàn Mai Kiếm Tông + Côn Lân Kiếm Các cùng một ý tưởng (kiếm tông biên giới Tuyết Sơn).'),
 ('Cô Lam Yến Gia', 'TGM-07', ['FAC_07'], 'C3', 'nam_so', 'Cô Lam Yến Gia Kiếm Các + Cô Lam Mộ Dung Thị: hai gia tộc kiếm cùng một thành.'),
 ('Tứ Hải Ngân Hào', 'TGM-24', ['FAC_18'], 'C3', 'dong_doanh', 'Đông Hải Thất Tinh Ngân Hào + Tứ Hải Thương Bang: cùng tài chính - thương mại Đông Hải.'),
 ('Vạn Độc Giáo', 'TGM-19', ['FAC_13'], 'C3', 'bach_viet', 'Nam Cương Cổ Thần Tông + Vạn Độc Giáo Phân Đà (nút 32 là Vạn Độc Giáo Tổng Đàn) -> một giáo phái độc đạo, thành viên của Cổ Thần Minh.'),
 ('Tùng Sinh Kiếm Đạo Quán', 'TGM-22', [], 'C3', 'dong_doanh', 'Trùng với nút 36 (Liễu Sinh Kiếm Đạo Quán); đổi "Liễu Sinh" -> "Tùng Sinh".'),
]
SINGLE_RENAME = {'FAC_01': 'Khất Hành Bang', 'FAC_02': 'Thanh Loan Phái', 'FAC_05': 'Nam Viên Thiền Tự', 'FAC_06': 'Tùng Trung Ám Vũ Môn', 'TL-01': 'Huyền Ảnh Vệ & Ngân Hình Môn', 'TL-03': 'Huyền Phủ Võ Sĩ Đoàn'}
C1_ORDER = ['TCX-01', 'TCX-02', 'TCX-03', 'TCX-04', 'TCX-05', 'TCX-06', 'TCX-07', 'TCX-08', 'TCX-09', 'TCX-10', 'TCX-11', 'TCX-12']
COUNTRY_FORCE = {'TCX-01': 'dai_chu', 'TCX-04': 'dong_doanh', 'TCX-05': 'tuyet_son', 'TCX-06': 'vung_dem', 'TCX-07': 'sa_da', 'TCX-08': 'dai_chu', 'TCX-12': 'dai_chu', 'FAC_11': 'dai_chu', 'FAC_20': 'nam_so', 'TGM-25': 'vung_dem', 'FAC_06': 'dai_chu', 'FAC_01': 'dai_chu'}
# nút bản đồ gốc -> thế lực (đề xuất; chỉ các nút KHÔNG phải chợ/thành trì thuần)
NODE_FAC = {'NODE_03': 'TL-01', 'NODE_10': 'TCX-02', 'NODE_11': 'TL-05', 'NODE_17': 'TCX-11', 'NODE_21': 'FAC_09', 'NODE_26': 'TL-12', 'NODE_31': 'TGM-20', 'NODE_32': 'TGM-19', 'NODE_36': 'TGM-22', 'NODE_07': 'FAC_11', 'NODE_13': 'TL-07', 'NODE_38': 'TCX-01'}
# thế lực được nút nhắc nhưng chưa có trong danh sách -> tạo từ nút (cần duyệt)
FROM_NODE = [('Hạo Nhạc Kiếm Phái', 'NODE_04', 'C2', 'dai_chu', 'kiem_dao_phai', 'Tung Sơn Kiếm Phái ở nút 04 (kiếm cương mãnh) khác Huyền Cực Tông (đạo gia nội gia); đổi tên để khỏi trùng núi.'),
             ('Thiền Sơn Tự', 'NODE_05', 'C2', 'dai_chu', 'phat_mon', 'Nút 05 Thiếu Thất Sơn là tổng viện Phật môn, nhưng danh sách chỉ có Nam Viên (chi nhánh) -> thiếu tổng viện.'),
             ('Bích Ba Đảo', 'NODE_12', 'C3', 'nam_so', 'hai_tac_thuy_phi', 'Nút 12 Bích Ba Đảo Thủy Trại và "Bích Ba Đảo Chủ" (bảng quốc gia, Đại Tông Sư) chưa có thế lực.'),
             ('Hỏa Ma Tông', 'NODE_22', 'C3', 'sa_da', 'doc_co_vu', 'Nút 22; được FAC_03/FAC_04 nhắc là kẻ thù; bảng quốc gia có "Hỏa Ma Tông Chủ" (Đại Tông Sư) nhưng không có mục.'),
             ('Vạn Phật Tự', 'NODE_27', 'C2', 'tuyet_son', 'phat_mon', 'Nút 27 + "Viện Tăng Già / Hoạt Phật" của Tuyết Sơn (thế lực thần quyền duy nhất của nước này) chưa có mục.')]
# phần cha-con theo luật lĩnh vực (đề xuất, chưa duyệt): lĩnh vực -> id C1 làm cha
PARENT_BY_DOMAIN = {'tieu_cuc': 'TCX-04', 'dan_duoc': 'TCX-05', 'co_quan': 'TCX-12', 'tinh_bao': 'TCX-03'}
PARENT_EXPLICIT = {'FAC_14': 'TCX-07', 'TGM-04': 'TCX-12', 'TGM-14': 'TCX-12', 'FAC_16': 'TCX-04', 'FAC_17': 'TCX-04', 'TGM-01': 'TCX-05', 'TGM-13': 'TCX-05', 'FAC_19': 'TCX-05', 'TGM-21': 'TCX-10', 'TLN-22': 'TCX-09', 'TLN-07': 'TL-07', 'FAC_02': 'TCX-08', 'FAC_05': 'NODE_05', 'TL-05': 'TCX-08', 'TL-04': 'TCX-08', 'TL-12': None, 'TGM-10': 'TCX-11', 'TGM-12': 'TCX-11', 'TLN-18': 'TCX-10', 'TLN-25': 'TCX-10', 'TGM-16': 'TL-12', 'TGM-20': 'TCX-10', 'TLN-04': 'TCX-05', 'TLN-15': 'TCX-05', 'TLN-20': 'TCX-05'}
CLAN = [('Thẩm Gia', ['TGM-02', 'TGM-06'], 'Hà Bình Thẩm Gia Lò Đúc + Giang Nam Thẩm Thị Hào Tộc + (Minh chủ Cửu Châu mang họ Thẩm): đề xuất coi là MỘT đại gia tộc nhiều nhánh (rèn đúc - tiền trang - thương hội), không gộp thực thể.')]
final = []; used = set(); idmap = {}
DOMAIN_FORCE = {'TGM-01': 'dan_duoc', 'TGM-06': 'thuong_tai_chinh', 'FAC_09': 'hao_toc_khai_mo', 'TCX-06': 'linh_danh_thue', 'TGM-20': 'co_quan', 'TGM-25': 'sat_thu_mat_dao', 'TLN-08': 'det_may_am_khi', 'TLN-12': 'van_tai_lac_da', 'TLN-17': 'tu_hanh', 'TLN-21': 'lang_nhan', 'TLN-23': 'ngoc_trai_hai_san', 'TLN-16': 'ngu_thu'}
def mk(ten, ma_list, tier, country, note='', domain=None, primary=None):
    p = reg[primary or ma_list[0]]; domain = domain or DOMAIN_FORCE.get(ma_list[0]); rs = [reg[m] for m in ma_list]
    q = [r['quan_so'] for r in rs if r['quan_so'] and r['nguon'] != 'TCX']; n = [r['nac_thu_lanh'] for r in rs if r['nac_thu_lanh']]; pd = [r['quan_so'] for r in rs if r['nguon'] == 'TCX' and r['quan_so']]
    return {'ten': ten, 'ten_cu': [r['ten_goc'] for r in rs], 'hop_nhat_tu': ma_list, 'tang': tier, 'tang_ten': TANG[tier], 'quoc_gia': country, 'quoc_gia_ten': QG.get(country, country), 'quoc_gia_phu': [c for c in p['quoc_gia'] if c != country][:4], 'linh_vuc': domain or p['linh_vuc'],
            'quan_so': max(q) if q else None, 'so_phan_da': pd[0] if pd else None, 'nac_thu_lanh': max(n) if n else None, 'thu_lanh': [r['thu_lanh'] for r in rs][:2], 'ghi_chu': note, 'cha': None, 'nut_nha': [k for k, v in NODE_FAC.items() if v in ma_list]}
def tier_of(r):
    if r['ma_goc'] in ('TL-01', 'TL-03'): return 'C0'
    if r['ma_goc'] in C1_ORDER: return 'C1'
    if r['nguon'] == 'TL': return 'C2'
    if r['ma_goc'] == 'FAC_01': return 'C2'
    if r['nguon'] in ('TGM', 'FAC'): return 'C3'
    return 'C4'
for ten, prim, merged, tier, cty, note in GROUPS:
    ml = [prim] + merged; used.update(ml); final.append(mk(ten, ml, tier, cty, note, primary=prim))
for r in reg.values():
    if r['ma_goc'] in used: continue
    ten = SINGLE_RENAME.get(r['ma_goc'], re.sub(r'\s*\(.*\)$', '', r['ten_goc'])); cty = COUNTRY_FORCE.get(r['ma_goc'], (r['quoc_gia'] or ['dai_chu'])[0]); final.append(mk(ten, [r['ma_goc']], tier_of(r), cty))
for ten, node, tier, cty, dom, note in FROM_NODE:
    d = mk(ten, ['TLN-01'], tier, cty, note, dom); d.update({'ten_cu': [], 'hop_nhat_tu': [], 'quan_so': None, 'nac_thu_lanh': None, 'thu_lanh': [], 'quoc_gia_phu': [], 'nut_nha': [node], 'nguon': 'tu_nut_ban_do', 'can_duyet': True}); final.append(d)
C0_EXTRA = [('Triều Đình Đại Dực (Lục Bộ & Cấm Quân)', 'dai_chu', 500000, 'Quân chủ tập quyền: Ngự Sử, Lục Bộ, 50 vạn cấm quân, Thần Cơ Doanh; nội cục Thái tử – Vương gia – hoạn quan. Huyền Ảnh Vệ là cơ quan mật vụ của triều đình.'), ('Hội Đồng Thành Bang Vân Thủy', 'nam_so', 300000, 'Cộng hòa thương hội, liên minh 12 thành bang; Hội Đồng Đại Thương Gia kiểm soát tài chính; 30 vạn thủy binh thiết hạm.'),
            ('Vương Đình Đại Hãn (Thiết Lân)', 'thiet_lan', 200000, 'Liên minh quân chủ bộ lạc bầu cử (Đại Hãn); Hội đồng Tù trưởng và Tế Ty Lang Đồ Đằng; 20 vạn kỵ binh Thiết Lân.'), ('Sa Hoàng Minh Chủ Phủ (Sa Đà)', 'sa_da', 150000, 'Liên minh 8 quốc gia ốc đảo do Sa Hoàng Minh Chủ điều phối; 15 vạn kỵ xạ lạc đà; tranh chấp nguồn nước.'),
            ('Viện Tăng Già Tuyết Sơn', 'tuyet_son', 80000, 'Thần quyền tự viện do Hoạt Phật lãnh đạo, Viện Tăng Già hiệp thương; 8 vạn tăng binh Kim Cương.'), ('Hội Tù Trưởng Vạn Diệp', 'bach_viet', 100000, 'Liên minh tù trưởng bộ tộc và Vu Sư Độc Môn; Đại Vu Sư và Độc Vương; 10 vạn dũng sĩ dạ hành, tượng binh.')]
for ten, cty, qs, note in C0_EXTRA:
    d = mk(ten, ['TL-01'], 'C0', cty, note, 'quan_phu'); d.update({'ten_cu': [], 'hop_nhat_tu': [], 'quan_so': qs, 'nac_thu_lanh': None, 'thu_lanh': [], 'quoc_gia_phu': [], 'nut_nha': [], 'nguon': 'tu_bang_quoc_gia'}); final.append(d)
order = {'C0': 0, 'C1': 1, 'C2': 2, 'C3': 3, 'C4': 4}; qorder = list(QG)
final.sort(key=lambda d: (order[d['tang']], qorder.index(d['quoc_gia']) if d['quoc_gia'] in qorder else 9, d['ten']))
cnt = collections.Counter()
for d in final: cnt[d['tang']] += 1; d['id'] = f"{d['tang']}-{cnt[d['tang']]:02d}"
byma = {}; byten = {}
for d in final:
    for m in d['hop_nhat_tu']: byma[m] = d
    byten[d['ten']] = d
for n_, d in [(k, byten[v[0]]) for k, v in []]: pass
for d in final:      # cha - con
    for m in d['hop_nhat_tu']:
        pa = PARENT_EXPLICIT.get(m)
        if pa and pa.startswith('NODE_'): pa = next((x['id'] for x in final if pa in x['nut_nha']), None); d['cha'] = pa
        elif pa and pa in byma and byma[pa] is not d: d['cha'] = byma[pa]['id']
    if d['cha'] is None and d['tang'] in ('C3', 'C4') and d['linh_vuc'] in PARENT_BY_DOMAIN and not any(PARENT_EXPLICIT.get(m, 0) is None for m in d['hop_nhat_tu']):
        pa = byma[PARENT_BY_DOMAIN[d['linh_vuc']]]['id']; d['cha'] = pa if pa != d['id'] else None
    if d['id'] == d.get('cha'): d['cha'] = None
for d in final:
    if d['tang'] == 'C2' and d['cha'] is None and d['linh_vuc'] in ('kiem_dao_phai', 'dao_mon', 'phat_mon') and d['quoc_gia'] in ('dai_chu', 'nam_so'):
        d['cha'] = byma['TCX-08']['id']      # danh môn chính phái -> Càn Khôn Đạo Minh (đề xuất)
PHE = {'quan_phu': 'trieu_dinh', 'dao_mon': 'chanh_phai', 'phat_mon': 'chanh_phai', 'kiem_dao_phai': 'chanh_phai', 'khat_cai_bang': 'chanh_phai', 'hai_tac_thuy_phi': 'hac_dao', 'tho_phi': 'hac_dao', 'ma_giao_sat_thu': 'hac_dao', 'sat_thu_mat_dao': 'hac_dao', 'doc_co_vu': 'bi_truyen', 'man_toc': 'bi_truyen', 'co_quan': 'bi_truyen', 'tu_hanh': 'chanh_phai', 'lang_nhan': 'hac_dao'}
PHE_TEN = {'trieu_dinh': 'Triều đình & thể chế', 'chanh_phai': 'Danh môn chánh phái', 'hac_dao': 'Hắc đạo & lục lâm', 'bi_truyen': 'Bí truyền & cổ phái', 'thuong_dich_vu': 'Thương - dịch vụ - nghề (không thuộc 4 khối gốc)'}
for d in final:
    d['phe'] = PHE.get(d['linh_vuc'], 'thuong_dich_vu'); d['phe_ten'] = PHE_TEN[d['phe']]
for d in final: d['cha_chua_duyet'] = False; d['trang_thai'] = 'da_duyet_2026-11-19'
for d in final: d['thanh_vien'] = [x['id'] for x in final if x['cha'] == d['id']]
for ten, mas, note in CLAN:
    for m in mas: byma[m]['gia_toc'] = ten
save('the_luc', final)
print('thực thể: 94 gốc ->', len(final), 'sau hợp nhất (+', len(FROM_NODE), 'thêm từ nút)', dict(cnt))
print('theo tầng x quốc gia:')
tab = collections.defaultdict(collections.Counter)
for d in final: tab[d['tang']][d['quoc_gia']] += 1
for t in sorted(tab): print(' ', t, dict(tab[t]))
# ---- đổi tên ----
RENAME = [
 ('Kha Trấn Ác', 'Cố Phá Sơn', 'nhan_vat', 'Tên nhân vật trong truyện Kim Dung (thủ lĩnh Khất Hành Bang ở bản gốc)'), ('Diệt Tuyệt Sư Thái', 'Tuyệt Trần Sư Thái', 'nhan_vat', 'Nhân vật Kim Dung'), ('Mộ Dung Phục', 'Yến Thanh Phong', 'nhan_vat', 'Nhân vật Kim Dung (thủ lĩnh Cô Lam Mộ Dung Thị)'), ('Mộ Dung Vô Cực', 'Yến Vô Cực', 'nhan_vat', 'Họ Mộ Dung: gia tộc Kim Dung (các chủ Thiên Nhĩ Các)'),
 ('Lục Vô Song', 'Lục Thanh Dương', 'nhan_vat', 'Tên nhân vật Kim Dung (Thần điêu hiệp lữ)'), ('Độc Cô Cổ Vương', 'Độc Lan Cổ Vương', 'nhan_vat', 'Họ "Độc Cô" gắn với Độc Cô Cầu Bại'), ('Liễu Sinh Chân Nhất', 'Tùng Sinh Chân Nhất', 'nhan_vat', 'Liễu Sinh = Yagyū, tên kiếm phái/kiếm sĩ có thật'),
 ('Đường Lão Thái Thái', 'Ám Vũ Lão Thái Thái', 'nhan_vat', 'Gắn với Đường Môn (Cổ Long / văn hóa đại chúng)'),
 ('Giáng Long Thập Bát Chưởng', 'Thập Bát Thủy Chưởng', 'chieu_thuc', 'Tuyệt kỹ Kim Dung'), ('Đả Cẩu Bổng', 'Khất Trượng Pháp', 'chieu_thuc', 'Tuyệt kỹ Kim Dung'), ('Cửu Dương', 'Cửu Viêm', 'chieu_thuc', 'Cửu Dương Thần Công / Chân Kinh (Kim Dung)'), ('Dịch Cân Kinh', 'Dịch Cốt Kinh', 'chieu_thuc', 'Gắn với Thiếu Lâm (truyền thuyết + Kim Dung)'),
 ('Cái Bang (Trung Dực)', 'Khất Hành Bang', 'mon_phai', 'Thương hiệu quen thuộc của Kim Dung'), ('Tùng Trung Đường Môn', 'Tùng Trung Ám Vũ Môn', 'mon_phai', 'Đường Môn: môn phái ám khí nổi tiếng trong tiểu thuyết'), ('Cô Lam Mộ Dung Thị', 'Cô Lam Yến Gia (gộp)', 'mon_phai', 'Mộ Dung: gia tộc Kim Dung'),
 ('Nga Mi Phái (Chi Nhánh) / Núi Nga Mi', 'Thanh Loan Phái / Thanh Loan Sơn', 'mon_phai', 'Môn phái + núi có thật, gắn chặt với truyện kiếm hiệp'), ('Nam Thiếu Lâm Phân Viện', 'Nam Viên Thiền Tự', 'mon_phai', 'Thiếu Lâm: môn phái có thật'), ('Thiếu Thất Sơn (Thiếu Lâm)', 'Thiền Sơn Tự', 'mon_phai', 'nt'),
 ('Võ Đang Chân Truyền Phái + Thái Cực Tung Sơn Tông', 'Huyền Cực Tông', 'mon_phai', 'Võ Đang: môn phái có thật; gộp 2 mục cùng dòng'), ('Tung Sơn Kiếm Phái', 'Hạo Nhạc Kiếm Phái', 'mon_phai', 'Ngũ Nhạc kiếm phái (Kim Dung)'), ('Thiên Lôn Hàn Mai Kiếm Tông + Côn Lân Kiếm Các', 'Hàn Mai Kiếm Tông', 'mon_phai', 'Thiên Lôn: phái kiếm hiệp quen thuộc; gộp 2 mục'),
 ('Liễu Sinh Kiếm Đạo Quán + Liễu Sinh Tân Âm Đạo Tràng', 'Tùng Sinh Kiếm Đạo Quán', 'mon_phai', 'Trùng lặp nút 36 và TGM-22'), ('Thánh Thành Luân Đôn', 'Thánh Thành Bạch Đài', 'dia_danh', 'Luân Đôn = London, lạc phong cách'), ('Kinh đô Đại Dực: Hạc Dương (TL-01) / Dực Kinh (nơi khác)', 'Dực Kinh (thống nhất); Hạc Dương là Đông Đô', 'dia_danh', 'Hai nguồn ghi hai kinh đô khác nhau'),
 ('Chấn Hải Tiêu Cục', 'Trấn Hải Bát Phương Tiêu Cục', 'chinh_ta', 'Sai chính tả trong TGM-22'), ('Kim Sa Đan Các / Kim Sa Đan Phường', 'Kim Sa Dược Vương Các (TGM-13)', 'chinh_ta', 'TGM-01 và TLN-12 nhắc tên khác tên mục chính'), ('Hắc Hổ Tiêu Cục (TLN-01)', 'Hắc Hổ Phái (TGM-05) hoặc tiêu cục riêng', 'tham_chieu_treo', 'Tên được nhắc nhưng không có mục khớp'),
]
save('doi_ten', [{'cu': a, 'moi': b, 'loai': c, 'ly_do': d} for a, b, c, d in RENAME])
KEEP = ['Đại Dực', 'Vân Thủy', 'Thiết Lân', 'Sa Đà', 'Tuyết Sơn', 'Vạn Diệp', 'Phù Hải', 'Dực Kinh', 'Vân Lăng', 'Hạc Dương', 'Huyền Ảnh Vệ', 'Ngân Hình Môn', 'Huyền Phủ', 'Hắc Thiên Ma Giáo', 'Thất Tinh', 'Bồng Lai']
# ---- tham chiếu treo ----
DANGLING = [('Hỏa Ma Tông', 'FAC_03, FAC_04, bảng quốc gia, nút 22', 'Tạo thế lực từ nút 22 (đã làm: C3-Hỏa Ma Tông)'), ('Mã Bang', 'TLN-02', 'Tạo thế lực địa phương hoặc bỏ'), ('Cổ Bà Bà / Diệp Lân Trại', 'TLN-19', 'Tạo 2 thế lực nhỏ hoặc thay bằng Vạn Độc Giáo / Cổ Thần Minh'), ('Đầm Lầy Bang', 'TLN-24', 'Có thể = TLN-25 Vong Mạng Độc Đầm Bang (chỉ khác tên)'),
            ('Hắc Thủy Đảo Tặc Đoàn', 'FAC_17', 'Có thể = nút 13 Hắc Thủy Thủy Phỉ Trại / Thủy Phỉ Hắc Đò Hội'), ('Cướp biển Cửu Long', 'FAC_18', 'Có thể = Thất Tinh Hải Minh (Cửu Long Hải Đạo Vương)'), ('Man Tộc Sói Băng', 'TLN-09', 'Có thể = Thiên Lang Minh / chi Lang tộc'), ('Hải Minh Phân Đà', 'TLN-21', '= Thất Tinh Hải Minh (tên gọi tắt)'),
            ('Vân Lăng Thương Hội / Thương hội Bồng Lai / Sa Lạc Thành Thương Đoàn', 'TLN-06, TLN-23, TLN-14', '= các phân đà của Cửu Châu Thương Minh hoặc thương hội địa phương'), ('Tuyết Sơn Tu Viện / Thánh Vực Tu Viện', 'TLN-15, TLN-16, TGM-16', '= Vạn Phật Tự (đã làm: C2-Vạn Phật Tự)'), ('Quan nha Lạc Nhạn / Vệ binh Sa Lạc Thành', 'TLN-01, TLN-13', 'Cơ quan thể chế (C0) của quốc gia, không phải thế lực')]
save('tham_chieu_treo', [{'ten_duoc_nhac': a, 'o_dau': b, 'de_xuat': c} for a, b, c in DANGLING])
# ---- markdown 02 + 03 ----
byid = {d['id']: d for d in final}
def fmt_n(x): return '' if x is None else (f'{x:,}'.replace(',', '.'))
L = ['# Thế lực: phân cấp, quan hệ, hợp nhất (sinh tự động bởi t131_world_build.py)', '', f'94 thực thể gốc trong 5 danh sách -> **{len(final)}** sau hợp nhất (gồm {len(FROM_NODE)} thế lực tạo từ nút bản đồ chưa có mục và {len(C0_EXTRA)} cơ quan thể chế bổ sung). Trạng thái: ĐÃ DUYỆT (2026-11-19) hợp nhất, đổi tên, cha–con; C0 đã bổ sung đủ 7 nước. Số liệu quân số / cảnh giới chỉ để tham khảo, cần test.', '']
for t in ('C0', 'C1', 'C2', 'C3', 'C4'):
    ds = [d for d in final if d['tang'] == t]; L += [f'## {t} — {TANG[t]} ({len(ds)})', '', '| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |', '|---|---|---|---|---|---|---|---|']
    for d in ds:
        pa = byid[d['cha']]['ten'] + ('?' if d['cha_chua_duyet'] else '') if d['cha'] else ''
        L.append(f"| {d['id']} | **{d['ten']}** | {d['quoc_gia_ten'].split(' ')[0] + ' ' + d['quoc_gia_ten'].split(' ')[1] if d['quoc_gia'] not in ('vung_dem',) else 'Vùng đệm'} | {d['linh_vuc']} | {fmt_n(d['quan_so']) or ((str(d['so_phan_da']) + ' phân đà') if d.get('so_phan_da') else '')} | {d['nac_thu_lanh'] or ''} | {pa} | {', '.join(d['hop_nhat_tu']) if d['hop_nhat_tu'] else 'từ nút bản đồ'} |")
    L.append('')
pt = collections.defaultdict(collections.Counter)
for d in final: pt[d['tang']][d['phe']] += 1
L += ['## Ma trận tầng × phe (phe gán theo lĩnh vực, cần duyệt)', '', '| Tầng | ' + ' | '.join(PHE_TEN.values()) + ' |', '|---|' + '---|' * len(PHE_TEN)]
for t in ('C0', 'C1', 'C2', 'C3', 'C4'): L.append(f'| {t} | ' + ' | '.join(str(pt[t][p]) for p in PHE_TEN) + ' |')
qt = collections.defaultdict(collections.Counter)
for d in final: qt[d['tang']][d['quoc_gia']] += 1
L += ['', '## Ma trận tầng × quốc gia', '', '| Tầng | ' + ' | '.join(QG[k].split(' ')[0] + ' ' + (QG[k].split(' ')[1] if k != 'vung_dem' else '') for k in QG) + ' |', '|---|' + '---|' * len(QG)]
for t in ('C0', 'C1', 'C2', 'C3', 'C4'): L.append(f'| {t} | ' + ' | '.join(str(qt[t][k]) for k in QG) + ' |')
L += ['', '## Quyết định hợp nhất (lý do)', '', *[f"- **{g[0]}** ← {', '.join([g[1]] + g[2])}: {g[5]}" for g in GROUPS], '', *[f"- **{c[0]}** (cùng gia tộc, không gộp): {c[2]}" for c in CLAN], '', '## Nút bản đồ gốc ↔ thế lực (đề xuất, cho bước phân bố bản đồ)', '', '| Nút | Thế lực nhà |', '|---|---|']
for nd, ma in NODE_FAC.items(): d = byma[ma]; L.append(f"| {nd} | {d['id']} {d['ten']} |")
for ten, node, *_ in FROM_NODE: L.append(f"| {node} | {byten[ten]['id']} {ten} (tạo mới) |")
L += ['', '## Tham chiếu treo (tên được nhắc nhưng không có mục)', '', '| Tên | Ở đâu | Đề xuất |', '|---|---|---|', *[f'| {a} | {b} | {c} |' for a, b, c in DANGLING]]
open(G + r'\02-the-luc-phan-cap.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
L3 = ['# Đổi tên (đề xuất, sinh tự động)', '', 'Tiêu chí: (1) tên nhân vật / chiêu thức lấy từ truyện đã có bản quyền; (2) tên môn phái có thật gắn chặt với kiếm hiệp; (3) tên lạc phong cách; (4) nhầm lẫn / sai chính tả. Địa danh lịch sử chung (' + ', '.join(KEEP) + ') GIỮ nguyên. Đây là rà theo hiểu biết của mình, chưa phải tư vấn pháp lý.', '', '| Loại | Tên cũ | Tên mới | Lý do |', '|---|---|---|---|', *[f'| {c} | {a} | {b} | {d} |' for a, b, c, d in RENAME]]
open(G + r'\03-doi-ten.md', 'w', encoding='utf-8').write('\n'.join(L3) + '\n')
