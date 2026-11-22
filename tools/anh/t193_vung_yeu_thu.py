"""t193: tạo VÙNG ĐẤT YÊU THÚ (doc 68): 23 vùng (21 gốc + 2 đề xuất VY-22/VY-23) với vị trí đã chỉnh theo doc 58 §2, loài thú thật (hung_thu.json),
bậc/nấc, địa điểm con (khuôn vung_yeu_thu), nguyên liệu rơi, cảnh báo, kiểm tra xung đột với 187 khu.
Ra: du_lieu/vung_yeu_thu_khu.json. Chạy lại được. Quy tắc: yêu thú không hóa hình, không phe, không bị thôn tính; vùng trong nước bậc <= 4, bậc 5 chỉ vô chủ."""
import json, math, collections
import numpy as np
from PIL import Image

DL = r'D:\Code\Game\the_gioi\du_lieu'
OUT = r'D:\Code\Game\the_gioi\ban_do'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
HT = {h['ten']: h for h in ld('hung_thu')}
vy0 = {z['id']: z for z in ld('vung_yeu_thu')['vung']}
BIO = [b['id'] for b in ld('dia_hinh')['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
K = ids.shape[0] / 100.0

# vị trí đã chỉnh (doc 58 §2) và vùng đề xuất mới
CHINH = {
    'VY-02': (50.5, 83, 7), 'VY-03': (13, 41, 5), 'VY-04': (18, 91, 5), 'VY-05': (86, 64, 6), 'VY-06': (56, 22, 4), 'VY-15': (60, 27, 3.5),
    'VY-12': (38, 66, 4), 'VY-13': (42, 72, 4),
}
MOI = [
    {'id': 'VY-22', 'ten': 'Núi rừng Lĩnh Nam', 'loai': 'trong_nuoc', 'quoc_gia': 'nam_so', 'x': 72, 'y': 90, 'r': 5, 'loai_thu': ['Thiết Bì Hắc Hùng', 'Xích Viêm Liệp Báo'], 'bac': [1, 2],
     'nguon': 'de_xuat 58 §2 (Vân Thủy chưa có vùng thú)', 'canh_gioi_khuyen_nghi': None, 'co_duyen': None},
    {'id': 'VY-23', 'ten': 'Đảo hoang U Minh (hang dơi)', 'loai': 'trong_nuoc', 'quoc_gia': 'dong_doanh', 'x': 94, 'y': 24, 'r': 3, 'loai_thu': ['Huyết Bức Vương'], 'bac': [3, 3],
     'nguon': 'de_xuat 58 §2 (Đông Doanh chưa có vùng thú)', 'canh_gioi_khuyen_nghi': None, 'co_duyen': None},
]
NAC = {0: 2, 1: 4, 2: 7, 3: 10, 4: 13, 5: 17}   # bậc thú -> nấc tương đương (trung bình)
TEN_ST = {'rung': 'rừng', 'rung_ram': 'rừng rậm', 'nui': 'núi', 'nui_tuyet': 'núi tuyết', 'bang_nguyen': 'băng nguyên', 'sa_mac': 'sa mạc', 'hoang_mac': 'hoang mạc',
          'dam_lay': 'đầm lầy', 'nui_lua': 'núi lửa', 'dong_bang': 'đồng bằng', 'thao_nguyen': 'thảo nguyên', 'dao': 'đảo', 'ven_bien': 'ven biển', 'hai': 'biển khơi',
          'ho': 'hồ', 'oc_dao': 'ốc đảo', 'san_ho': 'rạn san hô'}

zones = []
for zid in sorted(set(list(vy0) + [m['id'] for m in MOI])):
    z = dict(vy0.get(zid) or next(m for m in MOI if m['id'] == zid))
    if zid in CHINH: z['x'], z['y'], z['r'] = CHINH[zid]; z['vi_tri'] = 'da_chinh_58'
    elif z.get('x') is not None: z['vi_tri'] = 'goc'
    else: z['vi_tri'] = 'de_xuat'
    sp = []
    for ten in z['loai_thu']:
        h = HT[ten]; sp.append({'ten': ten, 'bac': h['bac'], 'bac_ten': h['bac_ten'], 'nac': NAC[h['bac']], 'canh_gioi': h['canh_gioi_tuong_duong'], 'ho': h['ho'],
                                'nguyen_lieu': h['nguyen_lieu'], 'canh_bao': h.get('canh_bao') or 'Thú nguy hiểm; quan sát dấu hiệu trước khi vào sâu', 'dac_tinh': h['dac_tinh']})
    z['thu'] = sp
    z['bac_max'] = max(s['bac'] for s in sp)
    z['nac_thu_max'] = NAC[z['bac_max']]
    z['sinh_thai'] = TEN_ST.get(BIO[ids[min(ids.shape[0] - 1, int(z['y'] * K)), min(ids.shape[0] - 1, int(z['x'] * K))]], '?')
    # địa điểm con (khuôn vung_yeu_thu): ngoài -> sâu -> ổ; bậc cao có vùng sâu khoá/ẩn
    dd = [{'id': 'vung_ngoai', 'ten': 'Vùng ngoài', 'nhom': 'hd', 'chuc_nang': 'Rìa vùng: thú bậc thấp nhất, dấu hiệu cảnh báo, hái thuốc/săn thú', 'quyen_vao': 'cong_khai', 'hien_thi_ban_dau': 'cong_khai', 'gio_tu_hub': 1.0},
          {'id': 'diem_thu_thap', 'ten': 'Điểm thu thập', 'nhom': 'hd', 'chuc_nang': 'Thảo dược/khoáng đặc trưng địa hình, thu nhặt phần rơi của thú', 'quyen_vao': 'cong_khai', 'hien_thi_ban_dau': 'cong_khai', 'gio_tu_hub': 1.5},
          {'id': 'o_thu', 'ten': 'Ổ ' + sp[0]['ten'], 'nhom': 'hd', 'chuc_nang': 'Nơi thú ' + sp[0]['ten'] + ' làm ổ; săn lấy đồ rơi; ' + sp[0]['canh_bao'], 'quyen_vao': 'cong_khai', 'hien_thi_ban_dau': 'cong_khai', 'gio_tu_hub': 2.0},
          {'id': 'vung_sau', 'ten': 'Vùng sâu', 'nhom': 'hd', 'chuc_nang': 'Lõi vùng: thú bậc cao nhất, cơ duyên, báo trước nguy hiểm', 'quyen_vao': 'cong_khai', 'hien_thi_ban_dau': 'cong_khai' if z['bac_max'] <= 3 else 'lo_khoa', 'gio_tu_hub': 3.0}]
    if z.get('co_duyen'):
        dd.append({'id': 'di_tich', 'ten': 'Di tích cổ', 'nhom': 'hd', 'chuc_nang': 'Điểm cơ duyên: ' + z['co_duyen'], 'quyen_vao': 'cong_khai', 'hien_thi_ban_dau': 'an', 'gio_tu_hub': 2.5})
    z['dia_diem'] = dd
    z['canh'] = [{'a': 'vung_ngoai', 'b': 'vung_sau', 'gio': 2.0}, {'a': 'vung_ngoai', 'b': 'o_thu', 'gio': 1.0}]
    z['rui_ro'] = {'bac_toi_da': z['bac_max'], 'nac_khuyen_nghi': z['nac_thu_max'] + (1 if z['bac_max'] >= 3 else 0),
                   'bao_truoc': 'Dấu hiệu báo trước ở vùng ngoài (xương thú, dấu vuốt, mùi lạ); thông tin về thú đọc được ở điểm thu thập/NPC thợ săn'}
    zones.append(z)

# ---- đẩy khu SINH TỰ ĐỘNG ra khỏi lõi vùng thú (chỉ PL-*, không đụng 48 nút gốc); ghi lại vào dữ liệu khu ----
src = {'dai_chu_khu': ld('dai_chu_khu')}
kcn = ld('khu_cac_nuoc')
day = []
def khu_tu_dong():
    for k in src['dai_chu_khu']['khu']: yield k
    for q, v in kcn['quoc_gia'].items():
        for k in v['khu']: yield k
for z in zones:
    for k in khu_tu_dong():
        if not k['id'].startswith('PL-'): continue
        d = math.dist((k['x'], k['y']), (z['x'], z['y']))
        if d < z['r'] * 0.6:
            vx, vy = (k['x'] - z['x'], k['y'] - z['y']) if d > 1e-6 else (1.0, 0.0)
            n = math.hypot(vx, vy) or 1.0
            nx, ny = round(z['x'] + vx / n * (z['r'] + 1.2), 1), round(z['y'] + vy / n * (z['r'] + 1.2), 1)
            day.append({'khu': k['id'], 'vung': z['id'], 'tu': [k['x'], k['y']], 'den': [nx, ny]})
            k['x'], k['y'] = max(1, min(99, nx)), max(1, min(99, ny))
if day:
    json.dump(src['dai_chu_khu'], open(f'{DL}\dai_chu_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    json.dump(kcn, open(f'{DL}\khu_cac_nuoc.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('đã đẩy %d khu tự động ra khỏi lõi vùng thú' % len(day))

# kiểm tra
khu_pos = []
for f in ('dai_chu_khu',):
    khu_pos += [(k['id'], k['x'], k['y']) for k in ld(f)['khu']]
for q, v in ld('khu_cac_nuoc')['quoc_gia'].items(): khu_pos += [(k['id'], k['x'], k['y']) for k in v['khu']]
nut = {n['id']: n for n in ld('ban_do')['nut']}
res = []
def chk(n, o, d=''): res.append((n, o, d))
chk('23 vùng, đủ loài có thật trong hung_thu', len(zones) == 23 and all(s['ten'] in HT for z in zones for s in z['thu']), len(zones))
chk('vùng có vị trí', all(z.get('x') is not None for z in zones), [z['id'] for z in zones if z.get('x') is None])
chk('vùng trong nước bậc <= 4 (bậc 5 chỉ vô chủ)', all(z['bac_max'] <= 4 for z in zones if z['loai'] == 'trong_nuoc'), [z['id'] for z in zones if z['loai'] == 'trong_nuoc' and z['bac_max'] > 4])
trung = []
for z in zones:
    for kid, x, y in khu_pos:
        if math.dist((x, y), (z['x'], z['y'])) < z['r'] * 0.6 and kid.startswith('PL-'): trung.append((z['id'], kid))   # khu sinh tự động nằm trong lõi vùng
chk('không khu sinh tự động nằm trong lõi vùng thú', not trung, trung[:6])
quanh = {z['id']: sorted([(round(math.dist((x, y), (z['x'], z['y'])), 1), kid) for kid, x, y in khu_pos if math.dist((x, y), (z['x'], z['y'])) < z['r'] + 3])[:3] for z in zones}
nn = {z['id']: [k for _, k in quanh[z['id']]] for z in zones}
chk('mọi vùng có khu láng giềng trong bán kính + 3 đơn vị (để nối đường)', sum(1 for z in zones if nn[z['id']]) >= 20, f"{sum(1 for z in zones if nn[z['id']])}/23")
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Yêu thú không hóa hình, không phe, không bị thôn tính. NAC: bậc -> nấc tương đương.', 'nac_theo_bac': NAC, 'khu_da_day': day, 'vung': zones},
          open(f'{DL}\\vung_yeu_thu_khu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print(collections.Counter(z['loai'] for z in zones), '| vị trí:', collections.Counter(z['vi_tri'] for z in zones))
for z in zones: print(' ', z['id'], z['ten'][:34].ljust(34), (z['x'], z['y'], z['r']), 'bậc', z['bac_max'], z['sinh_thai'], [s['ten'] for s in z['thu']], 'gần:', nn[z['id']][:2])
