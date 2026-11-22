# -*- coding: utf-8 -*-
"""t158: sinh nguyên liệu (tự nhiên + yêu thú) và công thức đan / phù / vũ khí / pháp bảo.
Đầu vào: the_gioi/du_lieu/hung_thu.json, vung_yeu_thu.json, vat_pham_tien_trinh.json, ky_nang_khung.json
Đầu ra: du_lieu/nguyen_lieu.json, du_lieu/cong_thuc.json, the_gioi/35-nguyen-lieu-cong-thuc.md
Chạy lại được, không ngẫu nhiên. Mọi số là THAM KHẢO (34)."""
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); W = os.path.normpath(D + '/../../the_gioi'); DL = W + '/du_lieu'
J = lambda f: json.load(open(f'{DL}/{f}', encoding='utf-8'))
HT, VY, VP, KH = J('hung_thu.json'), J('vung_yeu_thu.json')['vung'], J('vat_pham_tien_trinh.json'), J('ky_nang_khung.json')
EL = list(KH['nguyen_to'])
MAUS = ['trang', 'xanh', 'tim', 'vang', 'do']; MAU_PCT = dict(zip(MAUS, [60, 70, 80, 90, 100])); MAU_VI = dict(zip(MAUS, ['Trắng', 'Xanh', 'Tím', 'Vàng', 'Đỏ']))
BAND = {1: (1, 4), 2: (5, 7), 3: (8, 11), 4: (12, 15), 5: (16, 18)}      # nấc theo dải; bậc yêu thú 1-5 khớp dải 1-5
MAU_THEO_HIEM = {'pho_thong': ['trang', 'xanh', 'tim'], 'it_gap': ['xanh', 'tim', 'vang'], 'hiem': ['tim', 'vang', 'do'], 'ky_tran': ['vang', 'do']}
TANG = [('T4', 5, ['pho_thong']), ('T3', 8, ['pho_thong', 'it_gap']), ('T2', 11, ['pho_thong', 'it_gap', 'hiem']), ('T1', 15, ['pho_thong', 'it_gap', 'hiem']), ('KDB', 19, ['pho_thong', 'it_gap', 'hiem', 'ky_tran'])]
NL = []; IDX = {}


def add(nhom, ten, band, nt, hiem, moi_truong=None, dung=None, ban=None, **kw):
    pre = {'duoc_lieu': 'D', 'tai_dia_bao': 'T', 'khoang': 'K', 'phu_lieu': 'P', 'yeu_thu': 'Y'}[nhom]
    i = f"NL-{pre}{sum(1 for x in NL if x['nhom'] == nhom) + 1:03d}"
    nac_tu, nac_den = BAND[band]
    # nơi bán sớm nhất theo địa tầng (nấc + độ hiếm); yêu thú không bán trực tiếp
    tang = None
    if ban:
        for t, nmax, ok in TANG:
            if nac_tu <= nmax and hiem in ok: tang = t; break
    r = dict(id=i, ten=ten, nhom=nhom, dai=band, nac_tu=nac_tu, nac_den=nac_den, nguyen_to=nt, do_hiem=hiem, mau_co_the_co=MAU_THEO_HIEM[hiem],
             moi_truong=moi_truong or [], dung_cho=dung or [], noi_ban=ban or [], ban_tu_dia_tang=tang, **kw)
    NL.append(r); IDX[ten] = r; return r


# ---- 1. Dược liệu: (tên, dải, nguyên tố, môi trường, hiếm, công dụng) ----
DUOC = [
 ('Ngải Cứu', 1, 'moc', ['dong_co'], 'pho_thong', 'ngâm tắm, rèn da'), ('Xuyên Khung', 1, 'moc', ['vuon_duoc'], 'pho_thong', 'hoạt huyết'),
 ('Hồng Hoa', 1, 'moc', ['vuon_duoc'], 'pho_thong', 'hoạt huyết'), ('Đương Quy', 1, 'moc', ['vuon_duoc'], 'pho_thong', 'bổ huyết'),
 ('Hoàng Kỳ', 1, 'tho', ['nui_cao'], 'pho_thong', 'bổ khí cơ bản'), ('Tục Đoạn', 1, 'tho', ['nui_cao'], 'pho_thong', 'liền xương'),
 ('Cốt Toái Bổ', 1, 'moc', ['rung'], 'pho_thong', 'rèn xương'), ('Huyết Kiệt', 1, 'hoa', ['rung'], 'it_gap', 'cầm máu, liền xương'),
 ('Gừng Núi', 1, 'hoa', ['rung'], 'pho_thong', 'ấm người, đồ phụ'),
 ('Nhân Sâm Non', 2, 'moc', ['nui_cao'], 'pho_thong', 'dẫn khí'), ('Phục Linh', 2, 'tho', ['rung'], 'pho_thong', 'an thần, dẫn khí'),
 ('Cam Thảo', 2, 'tho', ['dong_co'], 'pho_thong', 'điều hoà vị thuốc'), ('Đảng Sâm', 2, 'moc', ['nui_cao'], 'pho_thong', 'bổ khí'),
 ('Bạch Truật', 2, 'tho', ['rung'], 'pho_thong', 'bổ khí kiện tỳ'), ('Linh Chi Rừng', 2, 'moc', ['rung'], 'it_gap', 'bổ khí, nâng nội công'),
 ('Hoàng Tinh', 2, 'tho', ['nui_cao'], 'pho_thong', 'tăng tiến độ tụ khí'), ('Liên Tử Hồ', 2, 'thuy', ['ho'], 'pho_thong', 'an thần, hồi nhẹ'),
 ('Nhân Sâm 10 Năm', 3, 'moc', ['nui_cao'], 'it_gap', 'bổ khí huyết mạnh'), ('Đào Nhân', 3, 'moc', ['vuon_duoc'], 'pho_thong', 'thông mạch'),
 ('Hà Thủ Ô Đỏ', 3, 'am', ['rung'], 'it_gap', 'thông xung - đới'), ('Băng Tâm Thảo', 3, 'bang', ['tuyet_son'], 'it_gap', 'hàn dược, nguyên liệu băng'),
 ('Hỏa Tâm Thảo', 3, 'hoa', ['nui_lua'], 'it_gap', 'dương dược, nguyên liệu hỏa'), ('Lôi Kích Mộc Nhĩ', 3, 'loi', ['dinh_nui'], 'it_gap', 'nguyên liệu lôi, mọc trên cây bị sét'),
 ('Hắc Liên Tử', 3, 'am', ['dam_lay'], 'hiem', 'nguyên liệu ám, giải độc'), ('Địa Hoàng Phong', 3, 'phong', ['dong_trong'], 'it_gap', 'nguyên liệu phong'),
 ('Nhân Sâm 50 Năm', 4, 'moc', ['nui_cao'], 'hiem', 'đại bổ, đan đại hoàn'), ('Thiên Sơn Tuyết Liên', 4, 'bang', ['tuyet_son'], 'hiem', 'hộ mạch, nguyên liệu băng cao'),
 ('Huyết Bồ Đề', 4, 'hoa', ['vach_nui'], 'hiem', 'tăng công lực nhẹ, nguyên liệu hỏa cao'), ('Cửu Diệp Linh Chi', 4, 'moc', ['rung_sau'], 'hiem', 'hộ mạch, bổ khí cao'),
 ('Phong Linh Thảo', 4, 'phong', ['dinh_nui'], 'hiem', 'nguyên liệu phong cao'), ('Tử Tâm Thảo', 4, 'quang', ['chua_mieu'], 'hiem', 'nguyên liệu quang, an thần'),
 ('Tử Linh Chi Ngàn Năm', 5, 'moc', ['cam_dia'], 'ky_tran', 'dưỡng thần, giữ thanh tỉnh'), ('Hắc Liên Ngàn Năm', 5, 'am', ['dam_lay_sau'], 'ky_tran', 'dưỡng thần, khai ngộ'),
 ('Ngộ Đạo Trà Diệp', 5, 'quang', ['dinh_cao'], 'ky_tran', 'cảm ngộ'), ('Nhân Sâm Vương Ngàn Năm', 5, 'moc', ['cam_dia'], 'ky_tran', 'đại bổ cực cao'),
]
for t, b, n, m, h, d in DUOC: add('duoc_lieu', t, b, n, h, m, ['dan'], ['dan_duoc'], cong_dung=d)

# ---- 2. Thiên tài địa bảo ----
TDB = [
 ('Vân Mẫu Phiến', 3, 'phong', ['dinh_nui'], 'it_gap', ['phap_bao'], 'mảnh đá mây, nền phong và pháp bảo'),
 ('Linh Tuyền Thủy', 4, 'thuy', ['hang_dong'], 'hiem', ['dan'], 'nước suối linh, nền đan cao'),
 ('Địa Tâm Nhũ', 4, 'tho', ['hang_dong'], 'hiem', ['dan'], 'nhũ đá sâu lòng đất, hộ mạch'),
 ('Hỏa Tinh Chi', 4, 'hoa', ['nui_lua'], 'hiem', ['dan', 'phap_bao'], 'tinh chất lửa núi'),
 ('Hàn Đàm Tinh', 4, 'bang', ['ho_bang'], 'hiem', ['dan', 'phap_bao'], 'tinh chất đầm lạnh'),
 ('Huyền Băng Tủy', 5, 'bang', ['cuc_bac'], 'ky_tran', ['phap_bao', 'ren'], 'tủy băng vạn năm'),
 ('Thái Dương Tinh Hoa', 5, 'quang', ['dinh_cao'], 'ky_tran', ['phap_bao', 'dan'], 'tinh hoa ánh dương'),
 ('Thái Âm Tinh Hoa', 5, 'am', ['hang_toi'], 'ky_tran', ['phap_bao', 'dan'], 'tinh hoa bóng tối'),
 ('Mộc Linh Tâm', 5, 'moc', ['cam_dia'], 'ky_tran', ['phap_bao', 'dan'], 'lõi gỗ linh ngàn năm'),
 ('Ngọc Tủy', 5, 'tho', ['cam_dia'], 'ky_tran', ['dan', 'phap_bao'], 'dưỡng thần, giữ thanh tỉnh'),
 ('Thiên Ngoại Vẫn Thiết', 5, 'vo', ['sa_mac', 'cam_dia'], 'ky_tran', ['ren', 'phap_bao'], 'sắt từ trời rơi'),
 ('Lôi Tinh Thạch Cổ', 4, 'loi', ['dinh_nui'], 'hiem', ['phap_bao', 'ren'], 'đá nơi sét đánh nhiều đời'),
]
for t, b, n, m, h, d, cd in TDB: add('tai_dia_bao', t, b, n, h, m, d, ['thuong_tai_chinh'] if h != 'ky_tran' else [], cong_dung=cd)

# ---- 3. Khoáng thạch + tinh thạch nguyên tố ----
KHOANG = [('Sắt Thô', 1, 'pho_thong'), ('Đồng Thau', 1, 'pho_thong'), ('Đá Mài', 1, 'pho_thong'), ('Thép Tinh', 2, 'pho_thong'), ('Bạc Ròng', 2, 'pho_thong'),
          ('Thanh Đồng Cổ', 2, 'it_gap'), ('Huyền Thiết', 3, 'it_gap'), ('Ô Kim', 3, 'it_gap'), ('Tinh Cương', 3, 'it_gap'),
          ('Mặc Thiết', 4, 'hiem'), ('Xích Tinh Kim', 4, 'hiem'), ('Thanh Cương Cổ', 4, 'hiem'), ('Kim Cang Tinh', 5, 'ky_tran'), ('Hỗn Nguyên Tinh Kim', 5, 'ky_tran')]
for t, b, h in KHOANG: add('khoang', t, b, 'vo', h, ['mo', 'nui_da'], ['ren'], ['tho_ren'], cong_dung='kim loại rèn binh khí / pháp bảo')
ELN = {'hoa': 'Hỏa', 'thuy': 'Thủy', 'loi': 'Lôi', 'am': 'Ám', 'quang': 'Quang', 'phong': 'Phong', 'bang': 'Băng', 'tho': 'Thổ', 'moc': 'Mộc'}
ELMT = {'hoa': ['nui_lua'], 'thuy': ['song_ho'], 'loi': ['dinh_nui'], 'am': ['hang_dong'], 'quang': ['chua_mieu'], 'phong': ['dinh_nui'], 'bang': ['tuyet_son'], 'tho': ['mo'], 'moc': ['rung_sau']}
for e, tn in ELN.items():
    add('khoang', f'{tn} Tinh Thạch', 3, e, 'it_gap', ELMT[e], ['ren', 'phap_bao'], ['tho_ren', 'dao_mon'], cong_dung=f'đá nguyên tố {tn}: rèn vũ khí, pháp bảo nguyên tố')
    add('khoang', f'{tn} Tinh Phách', 5, e, 'ky_tran', ELMT[e], ['ren', 'phap_bao'], [], cong_dung=f'tinh phách nguyên tố {tn}: bản cao')

# ---- 4. Phụ liệu (giấy, mực, đồ phụ) ----
PHU = [('Rượu Thuốc', 1, 'pho_thong', 'phu'), ('Mật Ong Rừng', 1, 'pho_thong', 'phu')]
for t, b, h, k in PHU: add('phu_lieu', t, b, 'vo', h, [], ['dan'], ['dan_duoc'], loai_phu=k, cong_dung={'giay': 'giấy vẽ phù', 'muc': 'mực vẽ phù', 'phu': 'đồ phụ vị thuốc'}[k])

# ---- 5. Vật rớt yêu thú ----
THU_NT = {'Xích': 'hoa', 'Viêm': 'hoa', 'Băng': 'bang', 'Hàn': 'bang', 'Kim': 'quang', 'Huyết': 'am', 'U Ảnh': 'am', 'Thiết': 'vo', 'Hắc': 'tho', 'Bạch': 'phong', 'Cự Thể': 'thuy', 'Thương': 'phong', 'Cửu': 'tho'}
def thu_nt(ten):
    for k, v in THU_NT.items():
        if ten.startswith(k): return v
    return 'vo'
PARTS = {'xa': [('Vảy', ['ren', 'phap_bao']), ('Mật', ['dan']), ('Huyết', []), ('Nọc', [])],
         'hung': [('Bì', ['phap_bao']), ('Mật', ['dan']), ('Cốt', ['ren']), ('Chưởng', ['dan'])],
         'dieu': [('Vũ', ['ren']), ('Trảo', ['ren']), ('Nhãn', ['dan'])],
         'bao_ho': [('Bì', ['phap_bao']), ('Cốt', ['ren']), ('Tâm', ['dan']), ('Vuốt', ['ren'])],
         'giap_trung': [('Giáp', ['ren', 'phap_bao']), ('Nọc', []), ('Dịch', ['dan'])],
         'khac': [('Bì', ['phap_bao']), ('Cốt', ['ren']), ('Huyết', [])]}
MAU_BAC = {1: ['trang', 'xanh', 'tim'], 2: ['xanh', 'tim'], 3: ['xanh', 'tim', 'vang'], 4: ['tim', 'vang', 'do'], 5: ['vang', 'do']}
VUNG_CUA = {}
for z in VY:
    for t in z['loai_thu']: VUNG_CUA.setdefault(t, []).append(z['id'])
for th in HT:
    b = th['bac']; nt = thu_nt(th['ten'])
    parts = PARTS[th['ho']] + ([('Hạch', ['phap_bao', 'dan'])] if b >= 3 else [])
    for pn, dung in parts:
        hiem = 'pho_thong' if b == 1 else 'it_gap' if b == 2 else 'hiem' if (b <= 4 and pn != 'Hạch') or (b == 3 and pn == 'Hạch') else 'hiem' if pn != 'Hạch' else 'ky_tran'
        if b == 5: hiem = 'ky_tran' if pn == 'Hạch' else 'hiem'
        if b == 4 and pn == 'Hạch': hiem = 'ky_tran'
        r = add('yeu_thu', f"{pn} {th['ten']}", b, nt, hiem, [], dung, [], thu=th['ten'], bo_phan=pn, vung_gap=VUNG_CUA.get(th['ten'], []), ho=th['ho'])
        r['mau_co_the_co'] = MAU_BAC[b] if pn != 'Hạch' else MAU_BAC[min(5, b + 1)] if b < 5 else ['vang', 'do']
        r['co_hoi_roi_pct_tham_khao'] = {'Hạch': 8}.get(pn, 25)
N = lambda t: IDX[t]['id']
def Y(thu, bp): return IDX[f'{bp} {thu}']['id']

# ---- Công thức ----
CT = []
COSO = {1: 1, 2: 1, 3: 2, 4: 2, 5: 3}                         # cấp cơ sở (lò / bàn / đe) 1 phàm, 2 linh, 3 bảo
TC_MIN = {1: 10, 2: 25, 3: 45, 4: 65, 5: 85}                  # tư chất nghề tối thiểu (điểm 0-100)
TGIO = {1: 2, 2: 4, 3: 8, 4: 16, 5: 24}
BONUS = {'dan_hp': ('thêm hồi HP từ từ 3 nhịp', 'hồi vượt thành khiên mỏng'), 'phap_bao': ('cooldown riêng −10%', 'cooldown riêng −20%'),
         'vu_khi': ('xuyên giáp nhẹ', 'hút máu nhẹ'), 'ho_than': ('giữ lại thêm HP', 'hồi thêm một ít HP sau khi cứu'), 'dan_khac': ('hiệu lực phụ nhỏ', 'hiệu lực phụ vừa')}
def ct(nghe, ten, loai, band, chinh, phu_, tac_dung, nhom_bonus, **kw):
    i = f"CT-{nghe[0].upper()}{sum(1 for x in CT if x['nghe'] == nghe) + 1:03d}"
    for m in [chinh] + phu_: assert m, (ten)
    CT.append(dict(id=i, ten=ten, nghe=nghe, loai=loai, dai=band, nac_tu=BAND[band][0], nguyen_lieu_chinh=chinh, nguyen_lieu_phu=phu_, co_so_cap=COSO[band],
                   tu_chat_nghe_toi_thieu=TC_MIN[band], thoi_gian_gio=TGIO[band] if nghe != 'phu' else max(1, TGIO[band] // 4), tac_dung_base=tac_dung,
                   cong_them_vang=BONUS[nhom_bonus][0], cong_them_do=BONUS[nhom_bonus][1], **kw)); return CT[-1]

# 1) Đan: hồi HP (vào ô ngoại vật) + đan tiến trình (từ 32)
HP = [(1, 'Tiểu Hồi Huyết Đan', 'Đương Quy', ['Hồng Hoa'], 12), (2, 'Hồi Huyết Đan', 'Nhân Sâm Non', ['Huyết Kiệt'], 20),
      (3, 'Đại Hồi Huyết Đan', 'Nhân Sâm 10 Năm', [Y('Thiết Bì Hắc Hùng', 'Mật')], 28), (4, 'Thiên Hồi Đan', 'Nhân Sâm 50 Năm', [Y('Xích Lân Cự Mãng', 'Mật')], 36),
      (5, 'Sinh Cơ Hoàn Đan', 'Tử Linh Chi Ngàn Năm', [Y('Kim Sí Điêu Hoàng', 'Hạch')], 45)]
for b, t, c, p, pct in HP:
    ct('dan', t, 'dan_hoi_hp', b, N(c), [x if x.startswith('NL-') else N(x) for x in p], f'hồi {pct}% HP tối đa (×%màu); chỉ dùng được trong ô ngoại vật, tự dùng khi HP tụt', 'dan_hp', vao_o_ngoai_vat=True, so_vien_moi_me=[8, 6, 5, 4, 3][b - 1], tham_khao_pct_hp=pct)
IT = {x['id']: x for x in VP['vat_pham']}
TIENTRINH = [  # (mã IT, chính, phụ)
 ('IT-002', 'Ngải Cứu', ['Xuyên Khung', 'Hồng Hoa', 'Rượu Thuốc']), ('IT-003', 'Đương Quy', ['Hoàng Kỳ', Y('Thiết Bì Hắc Hùng', 'Cốt')]),
 ('IT-004', 'Cốt Toái Bổ', ['Tục Đoạn', 'Huyết Kiệt']), ('IT-005', 'Tục Đoạn', ['Cốt Toái Bổ', 'Huyết Kiệt']),
 ('IT-006', 'Nhân Sâm Non', ['Phục Linh', 'Cam Thảo']), ('IT-008', 'Hoàng Tinh', ['Phục Linh', 'Mật Ong Rừng']),
 ('IT-009', 'Đảng Sâm', ['Bạch Truật', 'Linh Chi Rừng']), ('IT-010', 'Nhân Sâm 10 Năm', ['Đào Nhân', 'Hồng Hoa']),
 ('IT-011', 'Hà Thủ Ô Đỏ', ['Linh Chi Rừng', Y('Băng Tinh Mãng Xà', 'Mật')]), ('IT-012', 'Nhân Sâm 50 Năm', ['Thiên Sơn Tuyết Liên', Y('Thiết Bì Hắc Hùng', 'Mật')]),
 ('IT-013', 'Linh Tuyền Thủy', ['Nhân Sâm 50 Năm', 'Địa Tâm Nhũ']), ('IT-014', 'Cửu Diệp Linh Chi', ['Địa Tâm Nhũ', Y('Xích Lân Cự Mãng', 'Mật')])]
for code, c, p in TIENTRINH:
    it = IT[code]; b = next(k for k, (lo, hi) in BAND.items() if lo <= it['nac_tu'] <= hi or k == 5)
    for k, (lo, hi) in BAND.items():
        if lo <= it['nac_tu'] <= hi: b = k; break
    ct('dan', it['ten'], it['loai'], b, N(c), [x if x.startswith('NL-') else N(x) for x in p], it['tac_dung'], 'dan_khac', thay_cho=code, nac_dung=[it['nac_tu'], it['nac_den']], vao_o_ngoai_vat=False, so_vien_moi_me=3)

# 2) Phù: hộ thể (dải 1-5), giải khống/tăng tốc (dải 2-5)
PHU_TEN = {2: 'Sơ', 3: 'Trung', 4: 'Cao', 5: 'Chân'}
# [2026-11-20] XOÁ TOÀN BỘ cơ chế phù (không phù công kích / hộ thể / tăng tốc / giải khống / dịch chuyển, không giấy, mực).

# 3) Vũ khí: 7 loại x 5 dải
VK = {'quyen': ('Quyền Thủ', ['Sắt Thô', 'Thép Tinh', 'Huyền Thiết', 'Mặc Thiết', 'Kim Cang Tinh']), 'con': ('Côn', ['Sắt Thô', 'Thép Tinh', 'Ô Kim', 'Thanh Cương Cổ', 'Kim Cang Tinh']),
      'kiem': ('Kiếm', ['Sắt Thô', 'Thép Tinh', 'Tinh Cương', 'Mặc Thiết', 'Hỗn Nguyên Tinh Kim']), 'dao': ('Đao', ['Sắt Thô', 'Thép Tinh', 'Huyền Thiết', 'Xích Tinh Kim', 'Hỗn Nguyên Tinh Kim']),
      'thuong': ('Thương', ['Sắt Thô', 'Thép Tinh', 'Tinh Cương', 'Thanh Cương Cổ', 'Kim Cang Tinh']), 'cung': ('Cung', ['Đồng Thau', 'Thanh Đồng Cổ', 'Ô Kim', 'Mặc Thiết', 'Kim Cang Tinh']),
      'am_khi': ('Phi Tiêu', ['Đồng Thau', 'Bạc Ròng', 'Tinh Cương', 'Xích Tinh Kim', 'Hỗn Nguyên Tinh Kim'])}
ADJ = {1: 'Thiết', 2: 'Tinh Cương', 3: 'Huyền Thiết', 4: 'Mặc Thiết', 5: 'Kim Cang'}
LOI_PART = {'quyen': 'Cốt', 'con': 'Cốt', 'kiem': 'Trảo', 'dao': 'Trảo', 'thuong': 'Cốt', 'cung': 'Vũ', 'am_khi': 'Vũ'}
def thu_lõi(b, bp):
    c = [x for x in NL if x['nhom'] == 'yeu_thu' and x['dai'] == b and x['bo_phan'] == bp] or [x for x in NL if x['nhom'] == 'yeu_thu' and x['dai'] == b and 'ren' in x['dung_cho']]
    return c
for k, (noun, ores) in VK.items():
    for b in range(1, 6):
        phu_ = [N('Đá Mài')] if b <= 2 else []
        if b >= 2:
            c = thu_lõi(b, LOI_PART[k]); phu_.append(c[(list(VK).index(k)) % len(c)]['id'])
        if b >= 3: phu_.append(N({3: 'Vân Mẫu Phiến', 4: 'Lôi Tinh Thạch Cổ', 5: 'Thiên Ngoại Vẫn Thiết'}[b]))
        ct('ren', f'{ADJ[b]} {noun}', 'vu_khi', b, N(ores[b - 1]), phu_, f'sát thương theo nấc {BAND[b][0]} (×%màu); chiếm ô trang bị vũ khí', 'vu_khi', binh_khi=k, nac_toi_thieu_dung=BAND[b][0])

# 4) Pháp bảo: 6 hiệu ứng x dải 2-5 (ô ngoại vật) + hộ thân (5 dải)
PB = [('Hộ Thể Chung', 'hap_thu', 'hấp thụ một lượng sát thương lớn (×%màu), tự dùng khi HP thấp và bị dồn', 'noi_cong', False, 'tho', 'Địa Tâm Nhũ'),
      ('Phản Chấn Kính', 'phan_don', 'phản một phần sát thương nhận trong vài nhịp', 'noi_cong', False, 'quang', 'Tử Tâm Thảo'),
      ('Trấn Hồn Linh', 'tran_ap', 'làm địch mất nhịp / choáng một lần', 'tam_luc', True, 'am', 'Thái Âm Tinh Hoa'),
      ('Thúc Phong Phiến', 'tang_toc', 'tăng tốc độ toàn đội trong vài nhịp', 'tam_luc', False, 'phong', 'Vân Mẫu Phiến'),
      ('Thiên Lôi Châu', 'sat_thuong', 'một đòn nguyên tố lôi cực mạnh, 1 lần mỗi trận', 'noi_cong_va_tam_luc', True, 'loi', 'Lôi Tinh Thạch Cổ'),
      ('Tụ Linh Bình', 'hoi_diem', 'hồi nội công / tâm lực lớn một lần', 'khong_tinh', False, 'thuy', 'Linh Tuyền Thủy')]
PB_BAND_ITEM = {2: 'Linh Chi Rừng', 3: 'Vân Mẫu Phiến', 4: 'Hỏa Tinh Chi', 5: 'Mộc Linh Tâm'}
for ten, hieu, td, cost, tc, nt, dac in PB:
    for b in (2, 3, 4, 5):
        lo = thu_lõi(b, 'Hạch') or thu_lõi(b, 'Bì')
        chinh = N({2: 'Thanh Đồng Cổ', 3: 'Ô Kim', 4: 'Xích Tinh Kim', 5: 'Kim Cang Tinh'}[b])
        phu_ = [lo[(PB.index((ten, hieu, td, cost, tc, nt, dac))) % len(lo)]['id']]
        phu_.append(N(dac) if IDX[dac]['dai'] <= b else N(PB_BAND_ITEM[b]))
        ct('ren', f'{ten} ({PHU_TEN[b]})', 'phap_bao', b, chinh, phu_, td + ' [pháp bảo ô ngoại vật]', 'phap_bao', hieu_ung=hieu, tieu_hao=cost, tan_cong=tc, nguyen_to=nt, cooldown_rieng=True, vao_o_ngoai_vat=True)
HT_SO_LAN = {1: 1, 2: 1, 3: 2, 4: 2, 5: 3}; HT_HP = {1: 3, 2: 5, 3: 8, 4: 12, 5: 15}
HT_TEN = {1: 'Bùa Hộ Mệnh Gỗ', 2: 'Hộ Mệnh Bội Đồng', 3: 'Hộ Mệnh Ngọc Bội', 4: 'Hộ Mệnh Linh Phù Châu', 5: 'Hộ Mệnh Thần Châu'}
HT_CHINH = {1: 'Đồng Thau', 2: 'Thanh Đồng Cổ', 3: 'Ô Kim', 4: 'Xích Tinh Kim', 5: 'Kim Cang Tinh'}
for b in range(1, 6):
    lo = thu_lõi(b, 'Hạch') or [x for x in NL if x['nhom'] == 'yeu_thu' and x['dai'] == b and 'phap_bao' in x['dung_cho']]
    phu_ = [lo[0]['id']] + ([N('Ngọc Tủy')] if b == 5 else [N('Địa Tâm Nhũ')] if b == 4 else [])
    ct('ren', HT_TEN[b], 'phap_bao_ho_than', b, N(HT_CHINH[b]), phu_, f'ô hộ thân riêng: trước đòn gây tử vong tự kích hoạt, giữ lại {HT_HP[b]}% HP tối đa (×%màu); không tốn gì', 'ho_than',
       vao_o_ngoai_vat=False, o_rieng='ho_than', moi_tran_toi_da=1, so_lan_dung_toi_da=HT_SO_LAN[b], tham_khao_giu_hp_pct=HT_HP[b])

# ---- Kiểm tra ----
loi = []
ids = {x['id'] for x in NL}
for r in CT:
    for m in [r['nguyen_lieu_chinh']] + r['nguyen_lieu_phu']:
        if m not in ids: loi.append((r['id'], 'thiếu NL', m))
dung = {m for r in CT for m in [r['nguyen_lieu_chinh']] + r['nguyen_lieu_phu']}
khong_dung = [x['ten'] for x in NL if x['id'] not in dung]
nac_dp = sorted({r['nac_dung'][0] for r in CT if r.get('thay_cho')} )
json.dump({'trang_thai': 'duyet_2026-11-20', 'ghi_chu': 'THAM KHẢO. Màu: trang 60%, xanh 70%, tim 80%, vang 90%, do 100%. Dải nấc: 1:1-4, 2:5-7, 3:8-11, 4:12-15, 5:16-18.',
           'mau': {m: {'ten': MAU_VI[m], 'phat_huy_pct': MAU_PCT[m]} for m in MAUS}, 'dai_nac': BAND, 'nguyen_lieu': NL}, open(DL + '/nguyen_lieu.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'duyet_2026-11-20', 'ghi_chu': 'Công thức = base; màu quyết định lúc chế (34 §4.2). Hiệu lực = base × %màu; vàng/đỏ có thêm công dụng bổ sung.',
           'cong_thuc': CT}, open(DL + '/cong_thuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
print('nguyên liệu', len(NL), dict(Counter(x['nhom'] for x in NL))); print('công thức', len(CT), dict(Counter((x['nghe'], x['loai']) for x in CT)))
print('lỗi tham chiếu', loi); print('nguyên liệu chưa dùng', len(khong_dung), khong_dung[:40]); print('nấc đan tiến trình', nac_dp)
print('thú không có vung', [t['ten'] for t in HT if t['ten'] not in VUNG_CUA])
