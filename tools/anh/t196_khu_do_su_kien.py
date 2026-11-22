"""t196: chuyển "thôn ẩn" sang cách mới (doc 60/68): khu do sự kiện sinh là CHỖ DỰ TRỮ tạo từ đầu ván, chỉ khởi tạo khi sự kiện đạt giai đoạn.
- Sửa chuỗi KD-N11: bước S4 'sinh_khu' -> 'mo_khu' (yêu cầu khu_do_su_kien = KS-KD-N11); cập nhật ghi chú. (Nguồn t163 cũng đã sửa.)
- Sinh du_lieu/khu_do_su_kien.json: danh sách khu dự trữ + quy tắc chọn ô + danh sách ô hợp lệ cho vùng Đại Dực (demo).
Chạy lại được."""
import json, math, random, sys
import numpy as np
from PIL import Image

DL = r'D:\Code\Game\the_gioi\du_lieu'
OUT = r'D:\Code\Game\the_gioi\ban_do'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))

# ---- 1. sửa chuỗi KD-N11 ----
cd = ld('co_duyen')
n = 0
for e in cd['khong_lap_lai']:
    if e['id'] == 'KD-N11':
        for b in e['buoc']:
            if b['loai'] in ('sinh_khu', 'mo_khu'):
                b['loai'] = 'mo_khu'
                b['mo_ta'] = 'Dân tị nạn dựng làng ở đây: một khu mới (làng) hiện ra trên bản đồ. Khu đã được dự trữ từ đầu ván; sự kiện chỉ mở nó (60).'
                b['yeu_cau'] = {'khu_do_su_kien': 'KS-KD-N11'}
                n += 1
        e['ghi_chu'] = 'Khu do sự kiện sinh: chỗ dự trữ KS-KD-N11 (khu_do_su_kien.json) chọn vị trí lúc tạo ván, ẩn đến bước S4; dân làng là NPC thật sinh theo 33 §3.'
        e['ten'] = 'Làng tị nạn trong núi'
if n:
    json.dump(cd, open(f'{DL}\\co_duyen.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

# ---- 2. ô hợp lệ trong vùng Đại Dực (demo) cho 'thon_moi' ----
BIO = [b['id'] for b in ld('dia_hinh')['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
K = ids.shape[0] / 100.0
cho_phep = [BIO.index(a) for a in ('dong_bang', 'thao_nguyen', 'rung')]   # làng tị nạn trong núi/rừng: đồng bằng ven núi, thảo nguyên, rừng
khu = [(k['x'], k['y']) for k in ld('dai_chu_khu')['khu']]
for q, v in ld('khu_cac_nuoc')['quoc_gia'].items(): khu += [(k['x'], k['y']) for k in v['khu']]
khu += [(n['x'], n['y']) for n in ld('ban_do')['nut']]
vy = [(z['x'], z['y'], z['r']) for z in ld('vung_yeu_thu_khu')['vung']]
D_KHU, D_MOI = 3.0, 3.0
ok = []
for gy in range(20, 72):
    for gx in range(40, 70):   # vùng Đại Dực của demo
        if ids[int(gy * K), int(gx * K)] not in cho_phep: continue
        if any(math.dist((gx, gy), p) < D_KHU for p in khu): continue
        if any(math.dist((gx, gy), (x, y)) < r + 1 for x, y, r in vy): continue   # không đè vùng thú
        ok.append([gx, gy])
reg = [{
    'id': 'KS-KD-N11', 'su_kien': 'KD-N11', 'buoc': 'S4', 'kieu_khu': 'thon_moi', 'dia_tang': 'T4', 'ten': 'Làng tị nạn', 'quoc_gia': 'dai_chu',
    'hien_thi_ban_dau': 'an', 'khuon': 'thon', 'dan': 'NPC thật (4 người, 33 §3)', 'quy_tac_vi_tri': {'chon_luc': 'tao_van', 'sinh_thai': ['dong_bang', 'thao_nguyen', 'rung'],
                                                                                                          'cach_cong_trinh': D_KHU, 'cach_khu_moi': D_MOI, 'khong_de_vung_thu': True},
    'o_hop_le_dai_chu': ok,
}]
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Khu do sự kiện sinh: dự trữ từ đầu ván (số lượng cố định), vị trí chọn lúc tạo ván theo seed trong o_hop_le, ẩn đến khi sự kiện đạt bước mở_khu.', 'khu': reg},
          open(f'{DL}\\khu_do_su_kien.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('KD-N11 đã đổi sang mo_khu:', n, '| ô hợp lệ cho làng mới trong vùng Đại Dực:', len(ok))
