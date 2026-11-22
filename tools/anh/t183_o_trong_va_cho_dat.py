"""t183: (1) ô trống xác định trong từng khu; (2) ô hợp lệ trên bản đồ lớn để sinh khu mới khi sự kiện đạt giai đoạn;
(3) kiểm tra khả thi + 3 sự kiện mẫu. Doc 60. Số liệu đề xuất, chờ duyệt.
Ra: dia_diem_khu.json (thêm o_trong), dia_diem_su_kien_mau.json, in thống kê sức chứa."""
import json, math, random, hashlib, collections
import numpy as np
from PIL import Image

DL = r'D:\Code\Game\the_gioi\du_lieu'
OUT = r'D:\Code\Game\the_gioi\ban_do'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))

# ---------- 1. ô trống trong khu ----------
SO_O = {'thon': 1, 'tran': 2, 'thanh': 3, 'trung_tam': 4, 'tong_mon': 3, 'the_gia': 2, 'can_cu': 2, 'hac_thi': 1, 'cam_dia': 2}
GIO_O = {'thon': 0.4, 'tran': 0.5, 'thanh': 0.75, 'trung_tam': 1.0, 'tong_mon': 1.5, 'the_gia': 0.75, 'can_cu': 0.5, 'hac_thi': 0.5, 'cam_dia': 2.0}
dk = ld('dia_diem_khu')
for x in dk['khu']:
    x['o_trong'] = [{'id': f"{x['khu']}:o{i + 1}", 'gio_tu_hub': GIO_O[x['khuon']]} for i in range(SO_O[x['khuon']])]
dk['ghi_chu_o_trong'] = 'Ô trống xác định: nối hub, chưa có tên/chức năng; sự kiện đạt giai đoạn thì điền vào (doc 60). Số ô theo khuôn.'
json.dump(dk, open(f'{DL}\\dia_diem_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
tong_o = sum(len(x['o_trong']) for x in dk['khu'])

# ---------- 2. ô hợp lệ trên bản đồ lớn ----------
BIO = [b['id'] for b in ld('dia_hinh')['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
S = ids.shape[0]
K = S / 100.0
bi = lambda *n: [BIO.index(a) for a in n]
# kiểu khu mới -> sinh thái cho phép
SINH_THAI = {
    'bi_canh_hang': bi('nui', 'rung', 'rung_ram', 'hoang_mac', 'bang_nguyen', 'nui_tuyet', 'dam_lay', 'sa_mac'),
    'di_tich':      bi('hoang_mac', 'sa_mac', 'nui', 'rung', 'thao_nguyen', 'dong_bang'),
    'can_cu_moi':   bi('dong_bang', 'thao_nguyen', 'rung', 'hoang_mac', 'nui'),
    'thon_moi':     bi('dong_bang', 'thao_nguyen'),
    'dao_hoang':    bi('dao'),
}
D_KHU = 3.0   # đơn vị (~90 km): cách mọi khu/công trình hiện có
D_MOI = 3.0   # cách các khu mới do sự kiện sinh
khu_pos = []
for f, key in (('dai_duc_khu', None),):
    khu_pos += [(k['x'], k['y']) for k in ld(f)['khu']]
nuoc_pos = {}
for q, v in ld('khu_cac_nuoc')['quoc_gia'].items():
    for k in v['khu']:
        khu_pos.append((k['x'], k['y']))
khu_pos = list(dict.fromkeys(khu_pos))
nut = {n['id']: n for n in ld('ban_do')['nut']}
pos_q = [(n['x'], n['y'], n['quoc_gia']) for n in nut.values()]


def quoc_gia_gan(x, y):
    return min(pos_q, key=lambda p: (p[0] - x) ** 2 + (p[1] - y) ** 2)[2]


def o_hop_le(kieu, occupied=()):
    """Danh sách ô (x, y) lưới 1 đơn vị hợp lệ cho kiểu khu mới, tránh công trình hiện có và khu mới đã sinh."""
    ok = []
    for gy in range(1, 100):
        for gx in range(1, 100):
            if ids[int(gy * K), int(gx * K)] not in SINH_THAI[kieu]: continue
            if any((gx - a) ** 2 + (gy - b) ** 2 < D_KHU ** 2 for a, b in khu_pos): continue
            if any((gx - a) ** 2 + (gy - b) ** 2 < D_MOI ** 2 for a, b in occupied): continue
            ok.append((gx, gy))
    return ok


def chon_o_ban_do(seed, su_kien_id, kieu, occupied=(), quoc_gia=None):
    """Chọn xác định theo seed ván + mã sự kiện, tại thời điểm trigger (trạng thái occupied lúc đó)."""
    cands = o_hop_le(kieu, occupied)
    if quoc_gia: cands = [c for c in cands if quoc_gia_gan(*c) == quoc_gia] or cands
    if not cands: return None
    h = lambda c: hashlib.sha256(f'{seed}|{su_kien_id}|{c}'.encode()).hexdigest()
    return min(cands, key=h)


print('Sức chứa ô hợp lệ trên bản đồ lớn (lưới 1 đơn vị, cách công trình >= %.0f):' % D_KHU)
cap = {}
for kd in SINH_THAI:
    c = o_hop_le(kd)
    per = collections.Counter(quoc_gia_gan(*p) for p in c)
    cap[kd] = {'tong': len(c), 'theo_nuoc': dict(per)}
    print(f'  {kd}: {len(c)}  {dict(per)}')
print('Ô trống trong khu:', tong_o, 'trên', len(dk['khu']), 'khu')

# ---------- 3. kiểm tra khả thi ----------
N_TRONG_KHU, N_BAN_DO = 30, 12   # đề xuất: số sự kiện sinh điểm trong khu / ngoài bản đồ lớn, cố định lúc tạo ván
res = []
rng = random.Random(183)
# gán sự kiện vào khu theo khuôn thích hợp, tới khi hết ô
free = {x['khu']: len(x['o_trong']) for x in dk['khu']}
pool = [x['khu'] for x in dk['khu'] for _ in x['o_trong']]
rng.shuffle(pool)
res.append(('đủ ô cho %d sự kiện trong khu' % N_TRONG_KHU, len(pool) >= N_TRONG_KHU, f'{len(pool)} ô'))
occ = []
placed = 0
for i in range(N_BAN_DO):
    kd = ['bi_canh_hang', 'di_tich', 'can_cu_moi', 'bi_canh_hang', 'dao_hoang', 'thon_moi'][i % 6]
    p = chon_o_ban_do(183, f'SK-DEMO-{i}', kd, occ)
    if p: occ.append(p); placed += 1
res.append(('đặt được %d khu mới trên bản đồ lớn' % N_BAN_DO, placed == N_BAN_DO, f'{placed}/{N_BAN_DO}'))
res.append(('khu mới không trùng nhau', all(math.dist(a, b) >= D_MOI for i, a in enumerate(occ) for b in occ[i + 1:])))
res.append(('chọn xác định (cùng seed → cùng ô)', chon_o_ban_do(183, 'SK-DEMO-0', 'bi_canh_hang') == chon_o_ban_do(183, 'SK-DEMO-0', 'bi_canh_hang')))
res.append(('trạng thái khác → có thể đổi ô, vẫn hợp lệ', chon_o_ban_do(183, 'SK-DEMO-0', 'bi_canh_hang', occ) is not None))
for n, o, *d in res: print('PASS' if o else 'FAIL', n, d[0] if d else '')

# ---------- 4. ba sự kiện mẫu ----------
MAU = [
    {'id': 'DD-MAU-01', 'ten': 'Mật thất dưới tàng kinh', 'loai_sinh': 'trong_khu', 'gan_vao': {'kieu': 'khu', 'khuon': 'tong_mon'},
     'o': 'o_trong', 'giai_doan_tao': 2, 'hien_thi': ['an', 'lo_khoa', 'chon_duoc'], 'mo_boi': 'tag hoặc tin đồn (giai đoạn 2 lộ, giai đoạn 3 chọn được)',
     'sinh_dia_diem': {'id': 'mat_that_tang_kinh', 'nhom': 'hd', 'quyen_vao': 'chuc_vu|quen'}},
    {'id': 'DD-MAU-02', 'ten': 'Bí cảnh sau thác', 'loai_sinh': 'ban_do_lon', 'kieu_khu': 'bi_canh_hang', 'quoc_gia': None, 'giai_doan_tao': 3,
     'hien_thi': ['an', 'chon_duoc'], 'mo_boi': 'cửa vào ẩn gắn vào một khu có thật gần vị trí sinh',
     'sinh_dia_diem': {'id': 'bi_canh_sau_thac', 'khuon': 'cam_dia'}},
    {'id': 'DD-MAU-03', 'ten': 'Cố đô ngoài đại lục', 'loai_sinh': 'ngoai_ban_do', 'giai_doan_tao': 4, 'hien_thi': ['an', 'lo_khoa', 'chon_duoc'],
     'mo_boi': 'cửa vào là địa điểm ẩn trong một khu thật; không có toạ độ trên bản đồ lớn; đồ thị nhỏ riêng',
     'sinh_dia_diem': {'id': 'co_do_ngoai_dai_luc', 'khuon': 'the_gia'}},
]
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Mẫu để thử; số sự kiện sinh khu cố định lúc tạo ván; khu chỉ được khởi tạo khi đạt giai đoạn.',
           'n_su_kien_trong_khu': N_TRONG_KHU, 'n_su_kien_ban_do_lon': N_BAN_DO, 'd_khu': D_KHU, 'd_moi': D_MOI,
           'sinh_thai_cho_phep': {k: [BIO[i] for i in v] for k, v in SINH_THAI.items()}, 'suc_chua': cap, 'mau': MAU},
          open(f'{DL}\\dia_diem_su_kien_mau.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
