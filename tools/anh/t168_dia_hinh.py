"""t168: quy hoạch địa hình (sinh thái) cho bản đồ thế giới.
Đầu vào : the_gioi/du_lieu/ban_do.json (48 nút), vung_yeu_thu.json
Đầu ra  : the_gioi/du_lieu/dia_hinh.json, the_gioi/ban_do/dia_hinh_mask.png (nhãn màu),
          the_gioi/ban_do/dia_hinh_kiem_tra.png (mask + nút + vùng yêu thú)
Chạy lại được (seed cố định). Toạ độ 0-100 (3000 km), y=0 ở phía Bắc.
"""
import json, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import map_coordinates, gaussian_filter

ROOT = r'D:\Code\Game'
DL = os.path.join(ROOT, 'the_gioi', 'du_lieu')
OUT = os.path.join(ROOT, 'the_gioi', 'ban_do')
os.makedirs(OUT, exist_ok=True)
S = 2048            # px cho 100 đơn vị
K = S / 100.0

# id, tên, màu RGB (mask), mô tả
BIOME = [
    ('hai',        'Biển sâu',                  (15, 35, 100)),
    ('ven_bien',   'Biển nông / ven bờ',        (80, 190, 235)),
    ('dong_bang',  'Đồng bằng phì nhiêu',       (130, 210, 80)),
    ('thao_nguyen','Thảo nguyên',               (210, 215, 90)),
    ('rung',       'Rừng ôn đới / rừng thần mộc',(40, 120, 60)),
    ('rung_ram',   'Rừng rậm nhiệt đới (chướng khí)',(10, 90, 50)),
    ('nui',        'Núi / đồi đá',              (125, 105, 150)),
    ('nui_tuyet',  'Núi tuyết cao nguyên băng', (235, 240, 250)),
    ('bang_nguyen','Băng nguyên cực',           (205, 210, 215)),
    ('sa_mac',     'Sa mạc cát',                (250, 205, 60)),
    ('hoang_mac',  'Hoang mạc đá / cổ chiến trường',(150, 100, 50)),
    ('oc_dao',     'Ốc đảo',                    (60, 200, 150)),
    ('nui_lua',    'Núi lửa / đá nham',         (200, 50, 30)),
    ('dam_lay',    'Đầm lầy độc chướng',        (90, 100, 40)),
    ('ho',         'Hồ / thủy vực',             (30, 90, 240)),
    ('dao',        'Đảo (quần đảo Phù Hải)', (230, 180, 120)),
    ('san_ho',     'Đảo san hô / bãi nông',     (120, 235, 225)),
]
ID = {b[0]: i for i, b in enumerate(BIOME)}
COL = np.array([b[2] for b in BIOME], np.uint8)

def P(*pts): return [(x * K, y * K) for x, y in pts]

# --- hình dạng. Mỗi lớp vẽ chồng theo thứ tự (sau đè trước). -----------------------
# (biome, kiểu, tham số). 'poly' = đa giác; 'circ' = (cx,cy,r); 'ell' = (cx,cy,rx,ry); 'line' = (đường, bề rộng)
SHAPES = []
def poly(b, *pts): SHAPES.append((b, 'poly', P(*pts)))
def circ(b, cx, cy, r): SHAPES.append((b, 'ell', (cx * K, cy * K, r * K, r * K)))
def ell(b, cx, cy, rx, ry): SHAPES.append((b, 'ell', (cx * K, cy * K, rx * K, ry * K)))
def line(b, w, *pts): SHAPES.append((b, 'line', (P(*pts), w * K)))

# 0. nền biển sâu: cả bản đồ
poly('hai', (0, 0), (100, 0), (100, 100), (0, 100))

# 1. lục địa chính (biển ven bờ rộng hơn một chút rồi đất)
LAND = [(0, 0), (66, 2), (70, 12), (73, 22), (77, 32), (77, 44), (76, 56), (74, 61), (76, 66), (79, 70),
        (84, 68), (91, 70), (92, 78), (89, 86), (82, 91), (74, 95), (62, 97), (48, 96), (36, 97), (20, 97), (0, 96)]
# bờ nông bên ngoài đất
SHALLOW = [(0, 0), (70, 0), (75, 10), (79, 21), (83, 31), (83, 44), (82, 56), (80, 61), (82, 63), (86, 65),
           (95, 67), (97, 78), (95, 88), (88, 94), (78, 99), (62, 100), (0, 100)]
poly('ven_bien', *SHALLOW)
poly('dong_bang', *LAND)

# 2. THIẾT LÂN (Bắc): thảo nguyên rộng
poly('thao_nguyen', (27, 4), (66, 3), (70, 12), (72, 22), (68, 30), (44, 31), (30, 28), (27, 18))
poly('nui', (47, 10), (62, 6), (66, 14), (58, 18), (50, 18))            # dãy Thiết Lĩnh (+ Thiết Mộc Gia Bảo)
poly('nui', (33, 14), (40, 12), (42, 19), (36, 21), (32, 18))           # Hắc Nham
ell('nui', 50.0, 6.0, 3.5, 3.0)                                         # Tuyệt Đỉnh Vân Tiêu (cực cảnh)
poly('hoang_mac', (26, 21), (31, 20), (31, 28), (27, 27))              # biên với Tuyết Sơn: đất đá lạnh

# 3. TUYẾT SƠN (Tây Bắc): cao nguyên băng
poly('bang_nguyen', (0, 0), (30, 0), (30, 10), (22, 12), (14, 10), (0, 12))   # cực Bắc
poly('nui_tuyet', (-2, 10), (27, 10), (28, 22), (26, 34), (24, 42), (8, 43), (-2, 44))
poly('nui', (14, 20), (24, 18), (26, 30), (17, 33))                    # Băng Phách / Vạn Phật: núi đá quanh thánh địa
circ('bang_nguyen', 11, 11, 4)                                          # Băng Phong Cổ Huyệt
circ('bang_nguyen', 24, 12, 4)                                          # VY-07 Động Băng Vĩnh Cửu
circ('bang_nguyen', 3, 16, 4)                                           # Cực Bắc Hàn Nguyên (NODE_47)
circ('nui_tuyet', 12, 30, 4)                                            # Đỉnh Vạn Tuyết

# 4. SA ĐÀ (Tây): sa mạc
poly('sa_mac', (-2, 42), (30, 40), (42, 44), (40, 62), (32, 68), (10, 68), (-2, 68))
circ('hoang_mac', 13, 41, 5)                                            # Tử Vực Bão Cát Vàng (VY-03)
circ('oc_dao', 35, 45, 3.2)                                             # Sa Lạc Thành Ốc Đảo
circ('oc_dao', 22.6, 56.5, 1.8)                                         # Kim Sa
circ('oc_dao', 10.5, 58, 1.4)                                           # Hắc Thị bão cát
circ('oc_dao', 33.8, 56.0, 1.4)                                         # Hắc Thạch dịch trạm
poly('nui_lua', (11, 46), (17, 44), (21, 49), (19, 54), (13, 53))       # Hỏa Diệm Sơn: núi lửa Hỏa Ma Tông
circ('nui_lua', 30, 64, 4.5)                                            # miệng núi lửa (VY-11)
circ('nui_lua', 38, 66, 3.0)                                            # hẻm núi nham hỏa (VY-12 đề xuất)
line('nui_lua', 1.6, (21, 52), (26, 58), (30, 62))                      # mạch dung nham nối hai núi lửa
circ('hoang_mac', 24.5, 44, 2.2)                                        # Tây Cương Hỏa Diệm Lũy

# 5. ĐẠI DỰC (Trung Thổ)
poly('nui', (40, 33), (44, 33), (47, 44), (42, 55), (39.5, 55), (39, 48))  # Thạch Hành Sơn ranh Sa Đà
poly('hoang_mac', (36, 28), (53, 28), (54, 36), (46, 37), (38, 36))      # Khuyết Môn: chiến trường, ải
poly('nui', (50, 33), (58, 31), (60, 37), (55, 41), (51, 40))            # Hạo Nhạc
poly('nui', (50, 24), (56, 24), (58, 31), (52, 30))                      # Thiền Sơn
poly('nui', (53, 20), (63, 22), (64, 28), (58, 28))                      # Hoàng Long (cổ mộ phong ma)
poly('rung', (54, 30), (68, 28), (66, 35), (58, 38))                     # Thần Mộc & Hắc Lĩnh
poly('nui', (44, 66), (54, 66), (55, 72), (45, 73))                      # Tùng Trung (bồn địa núi)
poly('hoang_mac', (52, 53), (62, 55), (62, 61), (54, 61))                # Cổ mộ u ám / hang động biên cương (VY-10)

# 6. VẠN DIỆP (Tây Nam)
poly('rung_ram', (-2, 68), (48, 71), (50, 90), (44, 97), (18, 97), (-2, 97))
poly('nui', (5, 76), (20, 74), (25, 82), (28, 96), (14, 96), (4, 90))    # Thập Vạn Đại Sơn
circ('nui', 18, 91, 5)                                                    # Vạn Kiếp Tuyệt Bích Hạp Cốc
ell('rung', 22, 84, 5, 4)                                                 # Linh Nhĩ: rừng thần mộc
circ('dam_lay', 40, 88, 4)                                                # Đầm Vạn Độc nội cảnh
circ('dam_lay', 33, 90, 2.4)                                              # nước độc quanh Vạn Độc Giáo
# đầm lầy lớn vùng đệm Vân Thủy – Vạn Diệp (CĐ-02 + NODE_33)
ell('dam_lay', 50.5, 83, 7, 6.5)
poly('dam_lay', (45, 80), (55, 76), (58, 86), (50, 92), (44, 90))

# 7. VÂN THỦY (Đông Nam): sông hồ, đồng bằng châu thổ
poly('dong_bang', (52, 62), (74, 61), (76, 66), (79, 70), (84, 68), (91, 70), (92, 78), (89, 86), (82, 91), (74, 95), (62, 97), (50, 92), (52, 78))
ell('ho', 57.5, 79.5, 4.5, 3.2)                                            # Thủy Hương Phong Cầu (làng nước)
ell('ho', 85.5, 73.5, 4.5, 3.2)                                            # Bích Hồ (Cô Lam)
ell('ho', 65, 69, 2.2, 1.4)
poly('nui', (68, 86), (80, 84), (84, 90), (74, 94), (66, 92))              # núi Lĩnh Nam / Vạn Bảo (đề xuất VY-22)
poly('rung', (66, 87), (76, 86), (80, 92), (72, 95), (64, 94))             # rừng Lĩnh Nam
line('ho', 1.3, (50, 48), (58, 51), (68, 52), (76, 51))                    # Hoàng Thủy (sông lớn Đại Dực)
line('ho', 1.3, (54, 68), (60, 67.5), (65, 66.5), (74, 66))                  # Trường Vân Giang
line('ho', 1.0, (52, 82), (62, 77), (69, 73.5), (80, 73))                  # Hắc Thủy (đầm lầy -> Bích Hồ)

# 8. PHÙ HẢI (Đông): quần đảo trên biển
ISLES = {  # tên: (cx, cy, rx, ry)
    'tung_sinh': (78.5, 29.2, 4.5, 3.2), 'cuu_long': (86, 38, 3, 2.5),
    'hai_du_san_ho': (92.1, 41.5, 3.5, 3), 'bong_lai': (85, 50, 6, 4.5), 'hac_pham': (89.8, 58.6, 3.8, 2.8),
    'u_minh': (94, 24, 3.2, 2.8), 'bich_ba': (79, 66.6, 2.5, 2.0),
}
for n, (cx, cy, rx, ry) in ISLES.items():
    ell('san_ho', cx, cy, rx + 2.2, ry + 2.0)  # bãi nông viền đảo
    ell('dao', cx, cy, rx, ry)
for (cx, cy, r) in [(82, 22, 1.2), (88, 30, 1.4), (96, 33, 1.5), (90, 47, 1.3), (82, 57, 1.2),
                    (95, 52, 1.6), (93, 63, 1.4), (84, 44, 1.0), (97, 45, 1.2), (80, 36, 1.1)]:
    ell('san_ho', cx, cy, r + 1.0, r + 1.0); circ('dao', cx, cy, r)
ell('nui', 94, 24, 1.8, 1.5)                                                # U Minh đảo: núi đen
ell('nui', 78.5, 29.2, 2.0, 1.4)                                            # Tùng Sinh: kiếm đạo sơn
ell('nui_lua', 87.5, 48.2, 1.4, 1.1)                                            # Bồng Lai: đảo có đỉnh lửa (đề xuất)
ell('rung', 79, 66.6, 1.4, 1.1)

# --- raster hoá ------------------------------------------------------------------
def raster():
    lab = Image.new('L', (S, S), 0)
    d = ImageDraw.Draw(lab)
    for b, kind, a in SHAPES:
        v = ID[b]
        if kind == 'poly': d.polygon(a, fill=v)
        elif kind == 'ell':
            cx, cy, rx, ry = a; d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=v)
        elif kind == 'line':
            pts, w = a; d.line(pts, fill=v, width=int(w), joint='curve')
            for (x, y) in pts:
                d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=v)
    return np.array(lab)

def warp(lab, seed=7):
    """Làm bờ cong tự nhiên: dịch toạ độ theo nhiễu đa tần."""
    rng = np.random.default_rng(seed)
    def noise(scale, amp):
        n = rng.standard_normal((S // scale + 3, S // scale + 3))
        n = gaussian_filter(n, 1.0)
        yy, xx = np.mgrid[0:S, 0:S] / scale
        return map_coordinates(n, [yy, xx], order=3, mode='reflect') * amp
    dx = noise(300, 120) + noise(110, 55) + noise(45, 22) + noise(18, 7)
    dy = noise(300, 120) + noise(110, 55) + noise(45, 22) + noise(18, 7)
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    w = map_coordinates(lab, [yy + dy, xx + dx], order=0, mode='nearest')
    # làm mượt mép: argmax của one-hot đã làm mờ
    best = np.full(w.shape, -1.0, np.float32); out = w.copy()
    for v in np.unique(w):
        g = gaussian_filter((w == v).astype(np.float32), 14)
        m = g > best; best[m] = g[m]; out[m] = v
    return out

def main():
    lab = warp(raster())
    Image.fromarray(COL[lab]).save(os.path.join(OUT, 'dia_hinh_mask.png'))
    Image.fromarray(lab.astype(np.uint8), 'L').save(os.path.join(OUT, 'dia_hinh_id.png'))

    bd = json.load(open(os.path.join(DL, 'ban_do.json'), encoding='utf8'))
    vy = json.load(open(os.path.join(DL, 'vung_yeu_thu.json'), encoding='utf8'))
    zones = vy.get('vung') or vy.get('vung_yeu_thu') or vy
    # kiểm tra: nút nằm trong sinh thái nào
    rows = []
    for n in bd['nut']:
        px, py = int(n['x'] * K), int(n['y'] * K)
        px, py = min(S - 1, px), min(S - 1, py)
        rows.append({'id': n['id'], 'ten': n['ten'], 'quoc_gia': n['quoc_gia'], 'loai': n['loai'],
                     'x': n['x'], 'y': n['y'], 'sinh_thai': BIOME[lab[py, px]][0]})
    # ảnh kiểm tra
    img = Image.fromarray(COL[lab]).convert('RGB'); d = ImageDraw.Draw(img)
    try: f = ImageFont.truetype('arial.ttf', 22)
    except Exception: f = ImageFont.load_default()
    for r in rows:
        x, y = r['x'] * K, r['y'] * K
        d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=(255, 255, 255), outline=(0, 0, 0), width=3)
        d.text((x + 9, y - 10), r['id'][-2:], fill=(0, 0, 0), font=f, stroke_width=3, stroke_fill=(255, 255, 255))
    img.resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, 'dia_hinh_kiem_tra.png'))
    out = {'trang_thai': 'DE XUAT chua duyet', 'ti_le': '100 don vi = 3000 km, y=0 la phia Bac',
           'sinh_thai': [{'id': b[0], 'ten': b[1], 'mau': list(b[2])} for b in BIOME], 'nut': rows}
    json.dump(out, open(os.path.join(DL, 'dia_hinh.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    for r in rows: print(r['id'], r['ten'][:28].ljust(28), r['quoc_gia'].ljust(10), r['sinh_thai'])

if __name__ == '__main__':
    main()
