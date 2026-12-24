"""t257: bước 7a (the_gioi/161, 162) — vẽ thêm chi tiết địa hình ĐẠI DỰC lên mặt nạ thế giới của t168,
gán nhãn địa hình cho các nút bản thử ?dd=1, ghi các điểm địa hình (suối nóng, hàn đàm, thác, mỏ, địa hoả).

Chạy SAU t168 (t168 vẽ lại cả thế giới thì phải chạy lại t257). Tất định (không ngẫu nhiên ngoài hạt cố định).
Đầu vào : the_gioi/ban_do/dia_hinh_id_t168.png (bản sao mặt nạ t168, giữ nguyên để chạy lại được; t168 vẽ lại thì chép đè file này), the_gioi/du_lieu/dia_hinh.json (bảng sinh thái),
          demo/data.js (toạ độ nút), demo/dd/dai_duc.js (danh sách nút bản thử, vùng săn, bảng dời chỗ CF.doi)
Đầu ra  : the_gioi/ban_do/dia_hinh_id.png, dia_hinh_mask.png (ghi đè: đã thêm chi tiết Đại Dực),
          the_gioi/ban_do/dia_hinh_dai_duc_7a.png (ảnh duyệt ≤ 1024 px),
          the_gioi/du_lieu/dia_hinh_dai_duc.json (điểm địa hình + nhãn từng nút),
          demo/dd/dia_hinh_dd.js (window.DD_DIA_HINH cho dd/dai_duc.js)
Mọi hình, tên, vị trí: TẠM, chờ người làm game duyệt bằng ảnh (CAN-DUYET-LAI.md).
"""
import json, os, re, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
BD = os.path.join(ROOT, 'the_gioi', 'ban_do')
DL = os.path.join(ROOT, 'the_gioi', 'du_lieu')
S = 2048; K = S / 100.0
KM = 30.0  # km mỗi đơn vị toạ độ

BIOME = [b['id'] for b in json.load(open(os.path.join(DL, 'dia_hinh.json'), encoding='utf8'))['sinh_thai']]
COL = np.array([b['mau'] for b in json.load(open(os.path.join(DL, 'dia_hinh.json'), encoding='utf8'))['sinh_thai']], np.uint8)
ID = {b: i for i, b in enumerate(BIOME)}

# ---------- hình thêm cho Đại Dực (vẽ chồng lên mặt nạ cũ; thứ tự: sau đè trước) ----------
# Sửa chỗ lệch nút (161 §3) trước, rồi sông hồ đầm rừng đồi.
SHAPES = [
    # sửa: nút có nhãn có chủ ý (núi / rừng) nhưng nằm lệch do méo bờ ở t168
    ('nui', 'ell', (53.5, 38.6, 1.7, 1.4)),        # Hạo Nhạc Kiếm Phái trên núi Hạo Nhạc
    ('nui', 'ell', (53.6, 27.4, 1.6, 1.3)),        # Thiền Sơn Tự trên núi Thiền Sơn
    ('rung', 'ell', (56.0, 34.4, 2.6, 2.0)),       # lõi Rừng Thần Mộc (VY-14) là rừng
    ('dong_bang', 'ell', (55.6, 62.6, 1.6, 1.2)),  # Phong Bình Trấn ở mép đồng bằng, ngoài cổ mộ
    # rừng
    ('rung', 'ell', (50.2, 67.8, 2.6, 1.8)),       # Rừng Giang Cốc (vùng săn VY-DD1)
    ('rung', 'ell', (42.2, 55.2, 1.6, 2.6)),       # rừng sườn tây Hạc Dương
    ('rung', 'ell', (47.2, 70.6, 2.0, 1.2)),       # rừng thông Tùng Trung
    ('rung', 'ell', (63.0, 41.0, 1.4, 1.8)),       # rừng ven thượng nguồn Nguyệt Giang
    # đồi
    ('nui', 'ell', (55.2, 43.2, 1.1, 0.9)),        # Gò Nhạn Đài (vùng săn VY-DD4)
    ('nui', 'ell', (46.6, 39.6, 1.3, 1.1)),        # đồi Hạc Tuyền (chân Thạch Hành)
    ('nui', 'ell', (68.2, 57.4, 1.0, 0.8)),        # đồi mỏ Kim Đài
    # đầm, bãi lau
    ('dam_lay', 'ell', (40.2, 45.4, 2.2, 1.6)),    # Đầm Hạnh Lộ (vùng săn VY-DD3)
    ('dam_lay', 'ell', (66.0, 52.2, 1.7, 1.1)),    # Bãi Lau Nguyệt Lý (vùng săn VY-DD2)
    # hồ
    ('ho', 'ell', (52.6, 46.6, 1.0, 0.7)),         # Hồ Nhạn Đài
    ('ho', 'ell', (44.0, 59.0, 1.3, 0.8)),         # Hồ Hạc Dương
    # sông (bề rộng đơn vị toạ độ): thượng nguồn Hoàng Thủy + 3 nhánh
    ('ho', 'line', (0.7, [(43.8, 45.6), (46.4, 47.4), (48.8, 49.2), (50.6, 49.8), (53.4, 49.6)])),               # thượng nguồn Hoàng Thủy (từ Thạch Hành)
    ('ho', 'line', (0.6, [(49.4, 67.8), (51.4, 64.4), (52.0, 60.6), (51.4, 57.2), (52.4, 52.6), (53.4, 49.6)])),  # Hà Bình Giang (Tùng Trung → Hoàng Thủy)
    ('ho', 'line', (0.6, [(63.4, 34.6), (63.8, 38.6), (62.4, 43.6), (64.4, 47.4), (66.4, 48.6), (67.6, 50.6), (68.0, 52.0)])),  # Nguyệt Giang (Hắc Lĩnh → Hoàng Thủy)
    ('ho', 'line', (0.5, [(57.4, 59.8), (56.2, 62.4), (55.0, 65.4), (54.4, 67.9)])),                # suối Phong Bình (→ Trường Vân Giang)
]

# điểm địa hình (không vẽ thành vùng): loại, tên, x, y, hành (cho 160)
DIEM = [
    ('suoi_nong', 'Suối nóng Hạc Tuyền', 46.4, 39.9, 'hoa'),
    ('han_dam', 'Hàn đàm Thiền Sơn', 54.4, 26.8, 'thuy'),
    ('thac', 'Thác Tùng Trung', 49.6, 68.4, 'thuy'),
    ('thac', 'Thác Hắc Lĩnh', 63.3, 35.2, 'moc'),
    ('mo', 'Mỏ đồng Kim Đài', 67.9, 57.0, 'kim'),
    ('mo', 'Mỏ sắt Thạch Hành', 44.2, 44.4, 'kim'),
    ('mo', 'Mỏ đá Tùng Trung', 48.4, 70.4, 'tho'),
    ('dia_hoa', 'Địa hoả Hà Bình', 52.8, 62.7, 'hoa'),
    ('linh_moc', 'Cổ thụ Thần Mộc', 56.3, 34.2, 'moc'),
    ('linh_tho', 'Vách đá Thạch Hành', 42.6, 41.0, 'tho'),
]
TEN_DIEM = {'suoi_nong': 'suối nóng', 'han_dam': 'hàn đàm', 'thac': 'thác', 'mo': 'mỏ', 'dia_hoa': 'địa hoả',
            'linh_moc': 'linh địa Mộc', 'linh_tho': 'linh địa Thổ'}
# sinh thái → nhãn môi trường của nút (từ vựng đang dùng trong data.js)
NHAN = {'dong_bang': 'đồng bằng', 'thao_nguyen': 'thảo nguyên', 'rung': 'rừng', 'rung_ram': 'rừng', 'nui': 'núi',
        'nui_tuyet': 'tuyết', 'bang_nguyen': 'băng', 'sa_mac': 'sa mạc', 'hoang_mac': 'hoang mạc', 'oc_dao': 'ốc đảo',
        'nui_lua': 'núi lửa', 'dam_lay': 'đầm lầy', 'ho': 'hồ', 'dao': 'đảo', 'san_ho': 'bờ biển', 'ven_bien': 'bờ biển', 'hai': 'bờ biển'}

def jitter(pts, seed, amp):
    """chia nhỏ cạnh và lệch đều theo hạt: mép tự nhiên, tất định"""
    rng = np.random.default_rng(seed); out = []
    for i in range(len(pts) - 1):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        for t in np.linspace(0, 1, 6, endpoint=False):
            out.append((x0 + (x1 - x0) * t + rng.normal(0, amp), y0 + (y1 - y0) * t + rng.normal(0, amp)))
    out.append(pts[-1]); return out

def ell_pts(cx, cy, rx, ry, seed):
    rng = np.random.default_rng(seed); n = 28
    r = 1 + np.convolve(rng.normal(0, 0.09, n + 4), np.ones(5) / 5, 'valid')[:n]
    return [(cx + rx * r[i] * math.cos(2 * math.pi * i / n), cy + ry * r[i] * math.sin(2 * math.pi * i / n)) for i in range(n)]

def ve(lab):
    im = Image.fromarray(lab); d = ImageDraw.Draw(im)
    for i, (b, kind, a) in enumerate(SHAPES):
        v = ID[b]
        if kind == 'ell':
            d.polygon([(x * K, y * K) for x, y in ell_pts(*a, seed=257 + i)], fill=v)
        else:
            w, pts = a; pts = jitter(pts, 257 + i, 0.12); px = [(x * K, y * K) for x, y in pts]; ww = max(2, int(w * K))
            d.line(px, fill=v, width=ww, joint='curve')
            for x, y in px: d.ellipse([x - ww / 2, y - ww / 2, x + ww / 2, y + ww / 2], fill=v)
    return np.array(im)

def dseg(p, a, b):
    ax, ay = a; bx, by = b; px, py = p; dx, dy = bx - ax, by - ay
    t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); return math.hypot(px - ax - t * dx, py - ay - t * dy)

# hệ sông: hai nút cùng hệ mới có đường thuỷ giữa chúng (duong.js)
HE_SONG = {'Hoàng Thủy': 'hoang_thuy', 'Hà Bình Giang': 'hoang_thuy', 'Nguyệt Giang': 'hoang_thuy', 'suối Phong Bình': 'truong_van', 'Trường Vân Giang': 'truong_van'}
HO = [('Hồ Nhạn Đài', 52.6, 46.6, 1.0), ('Hồ Hạc Dương', 44.0, 59.0, 1.3)]
SONG = [('Hoàng Thủy', [(43.8, 45.6), (46.4, 47.4), (48.8, 49.2), (50.6, 49.8), (53.4, 49.6), (58, 51), (68, 52), (76, 51)]),
        ('Hà Bình Giang', SHAPES[16][2][1]), ('Nguyệt Giang', SHAPES[17][2][1]), ('suối Phong Bình', SHAPES[18][2][1]),
        ('Trường Vân Giang', [(54, 68), (60, 67.5), (65, 66.5), (74, 66)])]

def doc_nut():
    js = r"""const fs=require('fs');const D=(new Function(fs.readFileSync('demo/data.js','utf8')+';return DATA;'))();
const src=fs.readFileSync('demo/dd/dai_duc.js','utf8');const giu=eval('({'+src.match(/giu: \{([\s\S]*?)\n    \},/)[1]+'\n})');
const vs=[...src.matchAll(/\{ id: '(VY-DD\d)', ten: '([^']+)', x: ([\d.]+), y: ([\d.]+)/g)].map(m=>({id:m[1],ten:m[2],x:+m[3],y:+m[4],loai:'Vùng yêu thú',moi_truong:['rừng','đồng bằng']}));
const g=Object.fromEntries(D.ban_do.nut.map(n=>[n.id,n]));const doi=eval('({'+src.match(/\n    doi: \{([\s\S]*?)\n    \},/)[1]+'\n})');
console.log(JSON.stringify(Object.keys(giu).map(i=>({id:i,ten:g[i].ten,loai:g[i].loai,x:g[i].x,y:g[i].y,moi_truong:g[i].moi_truong||[]})).concat(vs).map(n=>doi[n.id]?Object.assign(n,{x:doi[n.id][0],y:doi[n.id][1]}):n)));"""
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT).decode('utf8'))

def main():
    lab = np.array(Image.open(os.path.join(BD, 'dia_hinh_id_t168.png')))
    lab = ve(lab)
    Image.fromarray(lab.astype(np.uint8), 'L').save(os.path.join(BD, 'dia_hinh_id.png'))
    Image.fromarray(COL[lab]).save(os.path.join(BD, 'dia_hinh_mask.png'))

    nut = doc_nut(); ra = []
    for n in nut:
        X, Y = min(S - 1, int(n['x'] * K)), min(S - 1, int(n['y'] * K))
        tai = BIOME[lab[Y, X]]
        quanh = {}
        R = int(1.0 * K)  # 30 km
        for dx in range(-R, R + 1, 6):
            for dy in range(-R, R + 1, 6):
                if dx * dx + dy * dy > R * R: continue
                b = BIOME[lab[min(S - 1, max(0, Y + dy)), min(S - 1, max(0, X + dx))]]; quanh[b] = quanh.get(b, 0) + 1
        tong = sum(quanh.values()); quanh = {k: round(v / tong, 2) for k, v in sorted(quanh.items(), key=lambda x: -x[1]) if v / tong >= 0.08}
        song = sorted((round(min(dseg((n['x'], n['y']), l[i], l[i + 1]) for i in range(len(l) - 1)) * KM), t) for t, l in SONG)[0]
        diem = [{'loai': d[0], 'ten': d[1], 'km': round(math.hypot(d[2] - n['x'], d[3] - n['y']) * KM), 'hanh': d[4]}
                for d in DIEM if math.hypot(d[2] - n['x'], d[3] - n['y']) * KM <= 60]
        them = []
        for b in [tai] + ([] if n['loai'] == 'Vùng yêu thú' else list(quanh)):
            t = NHAN.get(b)
            if t and t not in n['moi_truong'] and t not in them and b != 'ho': them.append(t)
        if song[0] <= 30: them.append('sông')
        if any(math.hypot(cx - n['x'], cy - n['y']) - r <= 1.0 for _, cx, cy, r in HO): them.append('hồ')
        if any(d['loai'] == 'mo' for d in diem if d['km'] <= 40): them.append('mỏ')
        them = [t for t in dict.fromkeys(them) if t not in n['moi_truong']]
        ra.append({'id': n['id'], 'ten': n['ten'], 'loai': n['loai'], 'tai': tai, 'quanh_30km': quanh,
                   'song_gan': {'ten': song[1], 'km': song[0]}, 'diem_60km': diem, 'moi_truong_cu': n['moi_truong'], 'them': them})
    out = {'trang_thai': 'TAM, cho duyet (the_gioi/162, CAN-DUYET-LAI)', 'nguon': 't257_dia_hinh_dai_duc.py',
           'diem': [{'loai': d[0], 'ten': d[1], 'x': d[2], 'y': d[3], 'hanh': d[4]} for d in DIEM],
           'song': [{'ten': t, 'diem': l} for t, l in SONG], 'nut': ra}
    json.dump(out, open(os.path.join(DL, 'dia_hinh_dai_duc.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1)
    with open(os.path.join(ROOT, 'demo', 'dd', 'dia_hinh_dd.js'), 'w', encoding='utf8', newline='\n') as f:
        f.write('/* Sinh bởi tools/anh/t257_dia_hinh_dai_duc.py — đừng sửa tay. Bước 7a (the_gioi/162): nhãn môi trường thêm cho nút bản thử ?dd=1 + điểm địa hình. Mọi thứ TẠM. */\n')
        f.write('window.DD_DIA_HINH = ' + json.dumps({'them': {r['id']: r['them'] for r in ra if r['them']},
                                                       'diem': {r['id']: r['diem_60km'] for r in ra if r['diem_60km']},
                                                       'song': {r['id']: r['song_gan']['ten'] for r in ra if r['song_gan']['km'] <= 30},
                                                       'he': HE_SONG,
                                                       'cho': [{'loai': d[0], 'ten': d[1], 'x': d[2], 'y': d[3]} for d in DIEM]},   # chỗ đứng của điểm địa hình (4.4, he/o_chua.js)
                                                      ensure_ascii=False) + ';\n')

    # ảnh duyệt: vùng Đại Dực, nút + điểm + sông
    x0, y0, x1, y1 = 34, 18, 76, 74
    img = Image.fromarray(COL[lab]).convert('RGB').crop((int(x0 * K), int(y0 * K), int(x1 * K), int(y1 * K)))
    sc = 1024 / max(img.size); img = img.resize((int(img.size[0] * sc), int(img.size[1] * sc)), Image.LANCZOS)
    d = ImageDraw.Draw(img)
    fp = [p for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'C:/Windows/Fonts/arial.ttf'] if os.path.exists(p)]
    f = ImageFont.truetype(fp[0], 15) if fp else ImageFont.load_default(); f2 = ImageFont.truetype(fp[0], 12) if fp else f
    P = lambda x, y: ((x - x0) * K * sc, (y - y0) * K * sc)
    for t, l in SONG:
        x, y = P(*l[len(l) // 2]); d.text((x + 4, y + 2), t, fill=(20, 40, 140), font=f2, stroke_width=2, stroke_fill=(255, 255, 255))
    for dm in DIEM:
        x, y = P(dm[2], dm[3]); d.polygon([(x, y - 7), (x + 6, y + 5), (x - 6, y + 5)], fill=(230, 60, 20), outline=(0, 0, 0))
        d.text((x + 7, y - 6), dm[1], fill=(120, 20, 0), font=f2, stroke_width=2, stroke_fill=(255, 255, 255))
    hop = []   # tránh chữ đè nhau: dời xuống tới khi không chồng
    for n in nut:
        x, y = P(n['x'], n['y']); r = 6 if n['loai'] != 'Vùng yêu thú' else 5
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255) if n['loai'] != 'Vùng yêu thú' else (200, 0, 0), outline=(0, 0, 0), width=2)
        t = n['ten'].split(' (')[0][:24]; w = d.textlength(t, font=f); ty = y - 8
        while any(not (x + 8 + w < a0 or x + 8 > a1 or ty + 16 < b0 or ty > b1) for a0, b0, a1, b1 in hop): ty += 15
        hop.append((x + 8, ty, x + 8 + w, ty + 16))
        if ty != y - 8: d.line([(x, y), (x + 8, ty + 8)], fill=(0, 0, 0))
        d.text((x + 8, ty), t, fill=(0, 0, 0), font=f, stroke_width=3, stroke_fill=(255, 255, 255))
    d.text((8, 8), 't257 · bước 7a · Đại Dực (bản thử ?dd=1) · TẠM, chờ duyệt', fill=(0, 0, 0), font=f, stroke_width=3, stroke_fill=(255, 255, 255))
    img.save(os.path.join(BD, 'dia_hinh_dai_duc_7a.png'))
    for r in ra: print(r['id'][:13].ljust(14), r['ten'][:24].ljust(25), r['tai'].ljust(11), ','.join(r['them']), '|', r['song_gan']['ten'], r['song_gan']['km'], '|', '; '.join(f"{x['ten']} {x['km']}km" for x in r['diem_60km']))

if __name__ == '__main__':
    main()
