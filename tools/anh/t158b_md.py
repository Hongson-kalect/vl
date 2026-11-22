# -*- coding: utf-8 -*-
"""t158b: sinh the_gioi/35-nguyen-lieu-cong-thuc.md từ nguyen_lieu.json + cong_thuc.json (chạy sau t158)."""
import json, os
from collections import Counter, defaultdict
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
NL = json.load(open(DL + '/nguyen_lieu.json', encoding='utf-8'))['nguyen_lieu']; CT = json.load(open(DL + '/cong_thuc.json', encoding='utf-8'))['cong_thuc']
T = {x['id']: x for x in NL}; MV = {'trang': 'Trắng', 'xanh': 'Xanh', 'tim': 'Tím', 'vang': 'Vàng', 'do': 'Đỏ'}
nm = lambda i: T[i]['ten']; mauvi = lambda x: '/'.join(MV[m] for m in x['mau_co_the_co'])
L = ['# Nguyên liệu và công thức (sinh bởi t158 / t158b, 2026-11-20)', '',
     '> **Dữ liệu THAM KHẢO, chưa duyệt.** Cơ chế ở `34-dot-pha-che-tac-pham-mau.md`. Dữ liệu đầy đủ: `du_lieu/nguyen_lieu.json` (%d nguyên liệu), `du_lieu/cong_thuc.json` (%d công thức). Chạy lại: `python tools/anh/t158_nguyen_lieu_cong_thuc.py` rồi `t158b_md.py`.' % (len(NL), len(CT)), '',
     '**Quy ước:** dải nấc 1 = nấc 1–4, 2 = 5–7, 3 = 8–11, 4 = 12–15, 5 = 16–18 (trùng bậc yêu thú 1–5). Màu và hiệu lực: Trắng 60% · Xanh 70% · Tím 80% · Vàng 90% · Đỏ 100%; vàng và đỏ có thêm công dụng bổ sung (cột cong_them_vang / cong_them_do trong JSON). Màu thành phẩm theo 34 §4.2. "Màu có thể có" của nguyên liệu theo độ hiếm: phổ thông Trắng–Tím, ít gặp Xanh–Vàng, hiếm Tím–Đỏ, kỳ trân Vàng–Đỏ.', '']
L += ['## 1. Nguyên liệu', '', '| Nhóm | Số | Nguồn chính |', '|---|---|---|']
cnt = Counter(x['nhom'] for x in NL)
NG = {'duoc_lieu': ('Dược liệu', 'thu hái theo môi trường; mua ở hiệu thuốc (dan_duoc) theo địa tầng'), 'tai_dia_bao': ('Thiên tài địa bảo', 'khu nguy hiểm, cấm địa, cơ duyên; một phần bán ở T2+ / KDB'),
      'khoang': ('Khoáng thạch + tinh thạch nguyên tố', 'mỏ, khu nguy hiểm; mua ở tiệm rèn / đạo môn'), 'phu_lieu': ('Đồ phụ vị thuốc', 'hiệu thuốc'), 'yeu_thu': ('Vật rớt yêu thú', 'đánh yêu thú ở vùng thú (vung_gap), không bán trực tiếp')}
for k, (t, n) in NG.items(): L.append(f'| {t} | {cnt[k]} | {n} |')
for k in ('duoc_lieu', 'tai_dia_bao', 'khoang', 'phu_lieu'):
    L += ['', f'### 1.{list(NG).index(k) + 1} {NG[k][0]}', '', '| Mã | Tên | Dải | Nguyên tố | Hiếm | Màu có thể có | Bán từ | Ghi chú |', '|---|---|---|---|---|---|---|---|']
    for x in [y for y in NL if y['nhom'] == k]:
        L.append(f"| {x['id']} | {x['ten']} | {x['dai']} | {x['nguyen_to']} | {x['do_hiem']} | {mauvi(x)} | {x['ban_tu_dia_tang'] or '—'} | {x.get('cong_dung', '')} |")
L += ['', '### 1.5 Vật rớt yêu thú', '', 'Mỗi thú có các bộ phận theo họ (xà: vảy / mật / huyết / nọc; hùng: bì / mật / cốt / chưởng; điêu: vũ / trảo / nhãn; báo hổ: bì / cốt / tâm / vuốt; giáp trùng: giáp / nọc / dịch; khác: bì / cốt / huyết) và **Hạch** cho thú bậc ≥ 3. Công dụng: mật, tâm, chưởng, dịch, nhãn → đan; huyết, nọc → đan phụ; bì, vũ → pháp bảo hộ; cốt, trảo, vuốt, vảy, giáp → lõi vũ khí / pháp bảo; hạch → pháp bảo và đan cao.', '',
      '| Thú (bậc) | Họ | Nguyên tố | Vùng gặp | Bộ phận | Màu |', '|---|---|---|---|---|---|']
by = defaultdict(list)
for x in NL:
    if x['nhom'] == 'yeu_thu': by[x['thu']].append(x)
for t, xs in by.items():
    L.append(f"| {t} ({xs[0]['dai']}) | {xs[0]['ho']} | {xs[0]['nguyen_to']} | {', '.join(xs[0]['vung_gap']) or '—'} | {', '.join(x['bo_phan'] for x in xs)} | {mauvi(xs[0])} |")
def tab(rows, cols): return ['| ' + ' | '.join(cols) + ' |', '|' + '---|' * len(cols)] + rows
rec = lambda r: ', '.join([nm(r['nguyen_lieu_chinh']) + ' (chính)'] + [nm(i) for i in r['nguyen_lieu_phu']])
L += ['', '## 2. Luyện đan', '', 'Cơ sở: lò đan cấp 1 phàm (dải 1–2), 2 linh (3–4), 3 bảo (5). Tư chất đan tối thiểu theo dải: 10 / 25 / 45 / 65 / 85. Thời gian: 2 / 4 / 8 / 16 / 24 giờ game. **Đan trong trận chỉ có đan hồi HP** (34); đan tiến trình dùng ngoài trận. Chưa có đan cho nấc 12 trở lên ngoài đan hồi HP (32: nấc 13–18 dùng cảm ngộ, kỳ trân, không đan); đan thuốc chữa đã bỏ (chữa ở y quán).', '', '### 2.1 Đan hồi HP (ô ngoại vật)', '']
L += tab([f"| {r['id']} | {r['ten']} | {r['dai']} | {rec(r)} | {r['tham_khao_pct_hp']}% HP | {r['so_vien_moi_me']} |" for r in CT if r['loai'] == 'dan_hoi_hp'], ['Mã', 'Tên', 'Dải', 'Nguyên liệu', 'Hồi', 'Viên / mẻ'])
L += ['', '### 2.2 Đan tiến trình (từ 32)', '']
L += tab([f"| {r['id']} | {r['ten']} ({r['thay_cho']}) | {r['loai']} | {r['nac_dung'][0]}–{r['nac_dung'][1]} | {rec(r)} |" for r in CT if r.get('thay_cho')], ['Mã', 'Tên', 'Loại', 'Nấc dùng', 'Nguyên liệu'])
L += ['', '## 3. Rèn đúc', '', 'Lò rèn + đe cấp 1 (dải 1–2), 2 (3–4), 3 (5). Một nghề, một tư chất rèn đúc cho vũ khí và pháp bảo.', '', '### 3.1 Vũ khí (7 loại binh khí × 5 dải)', '']
L += tab([f"| {r['id']} | {r['ten']} | {r['binh_khi']} | {r['dai']} | {rec(r)} |" for r in CT if r['loai'] == 'vu_khi'], ['Mã', 'Tên', 'Loại', 'Dải', 'Nguyên liệu'])
L += ['', '### 3.2 Pháp bảo ô ngoại vật (6 hiệu ứng × dải 2–5)', '', 'Cooldown riêng, tối đa 1 trong 4 ô (đề xuất, 34 §2.4).', '']
L += tab([f"| {r['id']} | {r['ten']} | {r['hieu_ung']} | {r['dai']} | {rec(r)} | {r['tieu_hao']} |" for r in CT if r['loai'] == 'phap_bao'], ['Mã', 'Tên', 'Hiệu ứng', 'Dải', 'Nguyên liệu', 'Tiêu hao'])
L += ['', '### 3.3 Pháp bảo hộ thân (ô riêng)', '', 'Tự kích hoạt trước đòn gây tử vong, không tốn gì, 1 lần mỗi trận, giới hạn tổng số lần dùng (thấp).', '']
L += tab([f"| {r['id']} | {r['ten']} | {r['dai']} | {rec(r)} | giữ {r['tham_khao_giu_hp_pct']}% HP | {r['so_lan_dung_toi_da']} lần |" for r in CT if r['loai'] == 'phap_bao_ho_than'], ['Mã', 'Tên', 'Dải', 'Nguyên liệu', 'Hiệu quả', 'Số lần dùng tối đa'])
dung = {m for r in CT for m in [r['nguyen_lieu_chinh']] + r['nguyen_lieu_phu']}
un = [x for x in NL if x['id'] not in dung]
L += ['', '## 4. Kiểm tra và lỗ hổng', '', '- Tham chiếu nguyên liệu trong công thức: không lỗi.', f'- **{len(un)} / {len(NL)} nguyên liệu chưa được công thức nào dùng** (chủ yếu bộ phận thú phụ, thảo dược nguyên tố, tinh hoa kỳ trân): dự trữ cho công thức biến thể, hàng bán, cơ duyên.',
      '- Đan tiến trình phủ nấc 2–11 (từ 32). Nấc 12–18 không có đan tiến trình chế được; theo 32 là thuốc chữa (đã bỏ), cảm ngộ (mua), kỳ trân (cơ duyên).', '- Chưa có: giá bán, tỉ lệ rớt chi tiết (chỉ 25% và 8% cho hạch, tham khảo), tỉ lệ thành công khi chế, nguyên liệu thay thế trong công thức, nơi học / thế lực giữ công thức hiếm.', '- Pháp bảo ô ngoại vật và hộ thân chưa có số (chỉ mô tả hiệu ứng).']
open(os.path.normpath(D + '/../../the_gioi/35-nguyen-lieu-cong-thuc.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print('ok', len(L), 'dòng')
