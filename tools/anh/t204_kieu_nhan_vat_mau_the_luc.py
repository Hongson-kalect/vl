"""t204: KIỂU NHÂN VẬT cho hình bản đồ/trận đánh + MÀU THẾ LỰC (doc 71).
 - gộp 69 role/259 chức vụ/25 lĩnh vực thành ~17 kiểu dáng (cùng cách mặc + cùng loại binh khí), quy tắc ánh xạ chức vụ -> kiểu, bộ hành động theo kiểu, số ảnh cần vẽ;
 - bảng màu cho từng trong 99 thế lực (main/accent/sash) từ kiểu thế lực t104 + dịch sắc theo nước + biến thể riêng, có kiểm tra va chạm màu trong cùng nước.
Ra: du_lieu/kieu_nhan_vat.json, du_lieu/mau_the_luc.json. Chạy lại được (seed 204)."""
import json, colorsys, random, collections, math

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))

# ---------------- 1. kiểu nhân vật ----------------
# (mã, tên, giới có, binh khí/đạo cụ, chiến đấu?, ghi chú)
KIEU = [
    ('dan_thuong', 'Dân thường / lao động', 'nam,nu', 'tay không / gậy', False, 'áo ngắn vải thô; gồm nông dân, hàng rong, người làm thuê'),
    ('van_nhan', 'Văn nhân / thầy thuốc / học giả', 'nam,nu', 'quạt / sách', False, 'áo dài tay rộng; thư sinh, y sư, dược sư, ngoại giao'),
    ('quan_lai', 'Quan lại / sai dịch', 'nam,nu', 'tay không / ấn', False, 'quan phục + mũ; huyện lệnh, thủ phụ, bổ đầu văn'),
    ('binh_si', 'Binh sĩ / võ quan', 'nam', 'thương / đao', True, 'giáp nhẹ; quân đội, cấm quân, bổ khoái, lính thuê'),
    ('kiem_khach', 'Kiếm khách / đệ tử kiếm phái', 'nam,nu', 'kiếm thẳng', True, 'áo võ gọn; hiệp khách, đệ tử, tiêu sư, lãng nhân'),
    ('dao_khach', 'Đao khách / chiến binh', 'nam,nu', 'đao / đại đao', True, 'áo võ nặng; thổ phỉ, bang chúng, chiến binh'),
    ('quyen_su', 'Quyền sư / võ tăng tay không', 'nam,nu', 'tay không', True, 'áo tập quyền; đệ tử quyền, võ sĩ'),
    ('dao_si', 'Đạo sĩ / đạo cô', 'nam,nu', 'phất trần / kiếm gỗ', True, 'đạo bào; đạo môn, tu hành'),
    ('tang_nhan', 'Tăng nhân / ni cô', 'nam,nu', 'thiền trượng / tràng hạt', True, 'cà sa; Phật môn'),
    ('doc_su', 'Độc sư / cổ sư / vu sư', 'nam,nu', 'bình độc / cổ trùng', True, 'áo dài tay rộng, trang sức vu; độc cổ vu'),
    ('thich_khach', 'Thích khách / mật thám', 'nam,nu', 'chủy thủ / ám khí', True, 'áo bó đen; sát thủ, ám nhẫn, tình báo'),
    ('thuong_gia', 'Thương gia / phú hộ / thế gia', 'nam,nu', 'tay không / bàn tính', False, 'áo gấm; thương hội, hào tộc, chủ quán'),
    ('tho_ren', 'Thợ rèn / nghệ nhân / cơ quan sư', 'nam,nu', 'búa / dụng cụ', False, 'tạp dề; lò rèn, cơ quan, dệt, ám khí'),
    ('khat_cai', 'Khất cái / người bần cùng', 'nam,nu', 'gậy / bát', True, 'áo vá; Cái Bang, lưu dân'),
    ('man_toc', 'Man tộc / du mục / thợ săn', 'nam,nu', 'đao cong / cung / gậy', True, 'áo da, đồ trang sức bộ tộc; Thiết Lân, Sa Đà, Bách Việt, ngự thú'),
    ('hai_dao', 'Thuỷ thủ / hải tặc', 'nam,nu', 'đao ngắn / mái chèo', True, 'áo cộc, khăn quấn; thuỷ phỉ, hải sản'),
    ('cung_nu', 'Cung nữ / ca nữ / thị nữ', 'nu', 'quạt / khay', False, 'váy dài; cung đình, lầu xanh, hầu gái'),
]
KIEU_MA = {k[0] for k in KIEU}
LV2K = {'quan_phu': 'quan_lai', 'kiem_dao_phai': 'kiem_khach', 'dao_mon': 'dao_si', 'phat_mon': 'tang_nhan', 'doc_co_vu': 'doc_su', 'ma_giao_sat_thu': 'thich_khach', 'ngu_thu': 'man_toc', 'tho_phi': 'dao_khach',
        'hai_tac_thuy_phi': 'hai_dao', 'thuong_tai_chinh': 'thuong_gia', 'tieu_cuc': 'kiem_khach', 'dan_duoc': 'van_nhan', 'co_quan': 'tho_ren', 'ren_binh_khi': 'tho_ren', 'tinh_bao': 'thich_khach',
        'man_toc': 'man_toc', 'khat_cai_bang': 'khat_cai', 'linh_danh_thue': 'binh_si', 'hao_toc_khai_mo': 'thuong_gia', 'sat_thu_mat_dao': 'thich_khach', 'det_may_am_khi': 'tho_ren',
        'van_tai_lac_da': 'man_toc', 'tu_hanh': 'dao_si', 'ngoc_trai_hai_san': 'hai_dao', 'lang_nhan': 'kiem_khach'}
VAI2K = {'tai_chinh': 'thuong_gia', 'y_duoc': 'van_nhan', 'ngoai_giao': 'van_nhan', 'che_tac': 'tho_ren', 'hau_can': 'dan_thuong', 'giao_hoc': None, 'nghi_le': None, 'chinh_tri': None,
         'chi_huy': None, 'chien_dau': None, 'chap_phap': None, 'tinh_bao': 'thich_khach'}
def kieu_cho(linh_vuc, vai, cv_ten, tang):
    import re
    if re.search(r'La Hán|Đạt Ma|Võ Sĩ|Quyền|Hộ Pháp|Kim Cương|Giáo Đầu|Võ Tăng|Đả Cẩu|Thập Nhị', cv_ten): return 'quyen_su'
    if vai in VAI2K and VAI2K[vai]: return VAI2K[vai]
    k = LV2K.get(linh_vuc, 'kiem_khach')
    if linh_vuc == 'quan_phu' and vai in ('chien_dau', 'chap_phap', 'chi_huy') and tang in ('C0',): return 'binh_si' if vai == 'chien_dau' else 'quan_lai'
    if vai == 'chap_phap' and k not in ('quan_lai', 'binh_si'): return k
    return k

# ---------------- 2. bộ hành động theo nhóm kiểu ----------------
DONG = {
    'ban_do': ['dung', 'di', 'noi_chuyen', 'lam_viec', 'ngoi_nghi'],                     # bản đồ/khung cảnh: tween + 2 pose
    'chien_dau_co_ban': ['dung', 'di', 'danh_nhe_1', 'danh_nhe_2', 'danh_nang_thi_trien', 'do', 'ne', 'trung_don', 'nga', 'thang'],
    'khong_chien_dau': ['dung', 'di', 'noi_chuyen', 'lam_viec', 'trung_don', 'nga'],
}
POSE_VE = {'dung': 1, 'di': 2, 'noi_chuyen': 1, 'lam_viec': 1, 'ngoi_nghi': 1, 'danh_nhe_1': 1, 'danh_nhe_2': 1, 'danh_nang_thi_trien': 1, 'do': 1, 'ne': 0, 'trung_don': 1, 'nga': 1, 'thang': 1}   # 'ne' làm bằng tween/trượt
so_hinh = 0; rows = []
for ma, ten, gioi, vk, cd, gc in KIEU:
    nhom = 'chien_dau_co_ban' if cd else 'khong_chien_dau'
    ngio = len(gioi.split(','))
    n = sum(POSE_VE[a] for a in DONG[nhom]) * ngio
    so_hinh += n; rows.append({'ma': ma, 'ten': ten, 'gioi': gioi.split(','), 'binh_khi': vk, 'chien_dau': cd, 'ghi_chu': gc, 'hanh_dong': DONG[nhom], 'so_hinh_can_ve': n})

# ---------------- 3. phủ chức vụ -> kiểu ----------------
TL = {t['id']: t for t in ld('the_luc')}; CV = ld('chuc_vu_the_luc')['the_luc']
dem = collections.Counter(); khong = []
for tid, v in CV.items():
    t = TL.get(tid)
    if not t: continue
    for c in (v.get('chuc_vu') or []):
        k = kieu_cho(t['linh_vuc'], c['vai_tro'], c['ten'], t['tang'])
        if k not in KIEU_MA: khong.append((tid, c['ten'])); continue
        dem[k] += 1

# ---------------- 4. màu thế lực ----------------
from importlib import util
spec = util.spec_from_file_location('t104', r'D:\Code\Game\tools\anh\t104_faction_type.py'); src = open(r'D:\Code\Game\tools\anh\t104_faction_type.py', encoding='utf8').read()
ns = {}; start = src.index('TYPES = {'); end = src.index('}\n', src.index("'ban_cung'")) + 2; exec(src[start:end], ns); TYPES = ns['TYPES']
LV2TYPE = {'quan_phu': 'quan_phu', 'kiem_dao_phai': 'mon_phai', 'dao_mon': 'ton_giao', 'phat_mon': 'ton_giao', 'doc_co_vu': 'ta_phai', 'ma_giao_sat_thu': 'ta_phai', 'ngu_thu': 'ngoai_toc', 'tho_phi': 'luc_lam',
           'hai_tac_thuy_phi': 'luc_lam', 'thuong_tai_chinh': 'thuong_gia', 'tieu_cuc': 'tieu_cuc', 'dan_duoc': 'y_duoc', 'co_quan': 'nghe_thu_cong', 'ren_binh_khi': 'nghe_thu_cong', 'tinh_bao': 'ta_phai',
           'man_toc': 'ngoai_toc', 'khat_cai_bang': 'cai_bang', 'linh_danh_thue': 'quan_doi', 'hao_toc_khai_mo': 'thuong_gia', 'sat_thu_mat_dao': 'ta_phai', 'det_may_am_khi': 'nghe_thu_cong',
           'van_tai_lac_da': 'tieu_cuc', 'tu_hanh': 'an_si', 'ngoc_trai_hai_san': 'thuong_gia', 'lang_nhan': 'an_si'}
NUOC_DICH = {'dai_chu': 0.0, 'nam_so': 0.03, 'thiet_lan': -0.04, 'sa_da': 0.06, 'tuyet_son': 0.52, 'bach_viet': 0.28, 'dong_doanh': 0.50}   # dịch hue nhẹ theo nước (một phần, giữ kiểu thế lực đọc được)
rng = random.Random(204)
def h2c(h): return tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
def c2h(c): return '#%02x%02x%02x' % tuple(max(0, min(255, round(x * 255))) for x in c)
def tint(hexs, dh, ds, dv):
    h, s, v = colorsys.rgb_to_hsv(*h2c(hexs)); return c2h(colorsys.hsv_to_rgb((h + dh) % 1, max(0, min(1, s * ds)), max(0.08, min(1, v * dv))))
PH = ['rong', 'phuong', 'ho', 'kiem', 'lien', 'truc', 'mai', 'tram', 'lang', 'diều', 'thap', 'nguyet']   # phù hiệu (dấu nhỏ trên áo/khăn)
mau = {}
for tid, t in TL.items():
    typ = LV2TYPE.get(t['linh_vuc'], 'dan_gian'); pal = TYPES[typ][1]
    q = t.get('quoc_gia') or 'dai_chu'; dh = NUOC_DICH.get(q, 0) * 0.35 if typ not in ('ta_phai', 'ton_giao', 'ban_cung') else 0   # tà phái đen/đỏ và tôn giáo xám/vàng giữ nguyên
    seed = int(t['id'].replace('-', '').replace('C', '9')[-4:] or '0')
    r = random.Random(seed)
    ds, dv = r.uniform(0.9, 1.1), r.uniform(0.9, 1.1)
    m = {'main': tint(pal['main'], dh + r.uniform(-0.015, 0.015), ds, dv), 'accent': tint(pal['accent'], dh, ds, dv), 'sash': tint(pal['sash'], dh, ds, dv)}
    if t['tang'] in ('C0', 'C1'): m['accent'], m['sash'] = m['sash'], m['accent']   # thế lực lớn đảo vai trò phụ để khác biệt với chi nhánh nhỏ
    mau[tid] = {'ten': t['ten'], 'quoc_gia': q, 'kieu_the_luc': typ, 'palette': m, 'phu_hieu': PH[(seed + len(t['ten'])) % len(PH)]}
# va chạm: hai thế lực cùng nước mà màu chính + phụ quá gần nhau
def dist(a, b):
    ca, cb = h2c(a), h2c(b); return math.sqrt(sum((x - y) ** 2 for x, y in zip(ca, cb)))
va = []
byq = collections.defaultdict(list)
for tid, m in mau.items(): byq[m['quoc_gia']].append(tid)
for q, ids in byq.items():
    for i, a in enumerate(ids):
        for b in ids[i + 1:]:
            if dist(mau[a]['palette']['main'], mau[b]['palette']['main']) < 0.08 and dist(mau[a]['palette']['accent'], mau[b]['palette']['accent']) < 0.08 and mau[a]['phu_hieu'] == mau[b]['phu_hieu']: va.append((a, b))
# giảm va chạm: đổi phù hiệu
for a, b in va: mau[b]['phu_hieu'] = PH[(PH.index(mau[b]['phu_hieu']) + 5) % len(PH)]
va2 = [(a, b) for a, b in va if mau[a]['phu_hieu'] == mau[b]['phu_hieu'] and dist(mau[a]['palette']['main'], mau[b]['palette']['main']) < 0.08 and dist(mau[a]['palette']['accent'], mau[b]['palette']['accent']) < 0.08]
cung = collections.Counter(m['palette']['main'] for m in mau.values())

json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Kiểu dáng gộp từ role/chức vụ/lĩnh vực; mỗi kiểu 1-2 giới; số hình cần vẽ = pose cần vẽ x giới (né = tween). Màu khoá: xanh lam-lục (áo chính), cam (viền/đai); runtime đổi theo palette thế lực.',
           'kieu': rows, 'tong_hinh_can_ve': so_hinh, 'quy_tac_anh_xa': {'linh_vuc': LV2K, 'vai_tro_uu_tien': {k: v for k, v in VAI2K.items() if v}}, 'phu_chuc_vu': dict(dem)},
          open(f'{DL}\\kieu_nhan_vat.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'palette main/accent/sash cho 99 thế lực (kiểu thế lực t104 + dịch sắc theo nước + biến thể); phu_hieu = dấu nhỏ gắn lên áo/khăn', 'the_luc': mau},
          open(f'{DL}\\mau_the_luc.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
res = []
def chk(n, o, d=''): res.append((n, o, d))
chk('mọi chức vụ ánh xạ được vào một kiểu (không thiếu)', not khong, khong[:5])
CHI_NPC_PHI_NHAN_QUA = {'cung_nu'}   # dùng cho NPC không nhân quả (ca nữ, cung nữ, thị nữ), không có trong bảng chức vụ thế lực
chk('mọi kiểu đều có chức vụ dùng tới (trừ kiểu chỉ cho NPC không nhân quả)', all(k[0] in dem or k[0] in CHI_NPC_PHI_NHAN_QUA for k in KIEU), [k[0] for k in KIEU if k[0] not in dem and k[0] not in CHI_NPC_PHI_NHAN_QUA])
chk('99 thế lực đều có bảng màu', len(mau) == 99, len(mau))
chk('không còn cặp thế lực cùng nước giống hệt về màu và phù hiệu', not va2, va2[:4])
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('kiểu:', len(KIEU), '| tổng hình cần vẽ:', so_hinh, '| chiến đấu:', sum(1 for k in KIEU if k[4]), '| chức vụ theo kiểu:', dict(dem.most_common()))
print('số cặp va chạm trước khi đổi phù hiệu:', len(va), '| màu chính trùng nhau nhiều nhất:', cung.most_common(3))
