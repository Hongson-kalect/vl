# -*- coding: utf-8 -*-
"""t167: sinh the_gioi/43-muc-luc-co-duyen.md (mục lục kiểm tra mọi cơ duyên) từ co_duyen.json, co_duyen_the_luc_nho.json, co_duyen_the_luc_viet_tay.json. Chạy lại sau mỗi lần sửa t163/t165/t166."""
import json, os, collections
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
ld = lambda f: json.load(open(DL + '/' + f, encoding='utf-8'))
H0 = ld('ho_so_the_luc.json')['the_luc']; A = ld('co_duyen.json'); N = ld('co_duyen_the_luc_nho.json')['chuoi']; V = ld('co_duyen_the_luc_viet_tay.json')['chuoi']
L, K = A['lap_lai'], A['khong_lap_lai']
def nac(x): return '%d–%d' % tuple(x['nac'])
def khu(x):
    k = x.get('khu') or {}; p = []
    for a, b in (('quoc_gia', 'nước'), ('dia_tang', 'tầng'), ('loai_nut', 'nút'), ('moi_truong', 'môi trường'), ('vung_yeu_thu', 'vùng thú'), ('linh_vuc', 'lĩnh vực')):
        if k.get(a): p.append(b + ' ' + ','.join(k[a]))
    return '; '.join(p) or 'mọi nơi'
def hai(x):
    s = json.dumps(x, ensure_ascii=False); t = []
    for a, b in (('thuong_tich', 'thương tích'), ('mat_vat', 'mất vật'), ('phuc_kich', 'phục kích'), ('mat_an_than', 'mất ẩn thân')):
        if '"%s"' % a in s: t.append(b)
    return ', '.join(t) or '—'
R = ['# Mục lục cơ duyên (sinh bởi t167, 2026-11-20)', '', '> Để kiểm tra nhanh. **Mọi dữ liệu nằm ở `du_lieu/`**; chạy lại: `python tools/anh/t167_muc_luc_co_duyen.py`. Tài liệu thiết kế: `41-co-duyen.md`, `42-co-duyen-the-luc.md`, `40-he-thong-nhiem-vu.md`.', '',
     '> **Từ 2026-11-20, cơ duyên thế lực nhỏ được tạo lúc bắt đầu ván (t169) từ 35 mẫu tham số** (`co_duyen_mau_the_luc.json`). Hai bộ cũ `co_duyen_the_luc_nho.json` (236) và `co_duyen_the_luc_viet_tay.json` (28) chỉ còn để tham khảo / so sánh, KHÔNG dùng trực tiếp. Tên nhiệm vụ chỉ theo thế lực, không theo tên người.', '', '**Chế độ gán (chốt lai 2026-11-20):** `dieu_kien` (cơ duyên chung và 236 chuỗi mẫu tham số: chạy ở bất kỳ thế lực thoả điều kiện), `seed` (28 chuỗi viết tay: seed quyết định ván nào kích hoạt), `co_dinh` (dành cho chuyện trọng yếu sau này).', '', '| Bộ | File dữ liệu | Số lượng | Sinh bởi |', '|---|---|---|---|',
     '| Lặp lại | `co_duyen.json` (`lap_lai`) | %d | `t163`, `t163c` |' % len(L), '| Không lặp lại, không gắn thế lực | `co_duyen.json` (`khong_lap_lai`) | %d | `t163`, `t163b`, `t163c` |' % len(K),
     '| Gắn thế lực nhỏ (mẫu) | `co_duyen_the_luc_nho.json` | %d | `t165` |' % len(N), '| Gắn thế lực nhỏ (viết tay) | `co_duyen_the_luc_viet_tay.json` | %d | `t166` |' % len(V),
     '| **Mẫu tham số thế lực nhỏ (dùng khi tạo ván)** | `co_duyen_mau_the_luc.json` | 35 mẫu (7 mẫu gốc + 28 mẫu từ chuỗi viết tay) | `t168`, `t168b`; tạo ván: `t169`; kiểm tra: `t170` → `44-kiem-tra-gan-co-duyen.md` |', '| **Mẫu tham số cao tầng (thế lực C2, C1, C0)** | `co_duyen_mau_cao_tang.json` | 23 mẫu (12 thường, 8 đặc biệt, 3 đỉnh cao) | `t171`; tạo ván: `t169` (`bake_cao`) |', '| **Chuỗi viết tay theo thế lực (co_dinh)** | `co_duyen_viet_tay_the_luc.json` | %d (hiện chỉ Triều Đình Đại Dực C0-02) | `t172` |' % len(ld('co_duyen_viet_tay_the_luc.json')['chuoi']), '| **Sự kiện thế giới (xuyên nước, co_dinh)** | `co_duyen_the_gioi.json` | %d (Mệnh lệnh) | `t180` |' % len(ld('co_duyen_the_gioi.json')['chuoi']), '| NPC không nhân quả | `co_duyen.json` (`npc_khong_nhan_qua`), `npc_khong_nhan_qua_hinh.json` | %d | `t163`, `t164` |' % len(A['npc_khong_nhan_qua']), '',
     '**Tổng: %d cơ duyên (%d lặp lại, %d chuỗi).**' % (len(L) + len(K) + len(N) + len(V), len(L), len(K) + len(N) + len(V)), '', '## 1. Cơ duyên lặp lại (%d)' % len(L), '',
     '| Mã | Tên | Nấc | Khu | Thời điểm | Xác suất | Kiểu | Hại |', '|---|---|---|---|---|---|---|---|']
for x in L: R.append('| %s | %s | %s | %s | %s | %g%% | %s | %s |' % (x['id'], x['ten'], nac(x), khu(x), x['kich_hoat'], x['xac_suat'] * 100, x['ket_qua']['kieu'], hai(x)))
R += ['', '## 2. Chuỗi không lặp lại, không gắn thế lực (%d)' % len(K), '', '| Mã | Tên | Nấc | Khu | Bước | Nhánh | Hại | Dấu ấn |', '|---|---|---|---|---|---|---|---|']
for x in K: R.append('| %s | %s | %s | %s | %d | %d | %s | %s |' % (x['id'], x['ten'], nac(x), khu(x), len(x['buoc']), len(x['nhanh']), hai(x), 'có' if 'dau_an' in json.dumps(x) else '—'))
R += ['', '## 3. Chuỗi gắn thế lực nhỏ, viết tay (%d)' % len(V), '', '| Mã | Tên | Kiểu | Thế lực | Loại | Nấc | Gán |', '|---|---|---|---|---|---|---|']
for x in V: R.append('| %s | %s | %s | %s%s | %s | %s | %s %g%% |' % (x['id'], x['ten'], x['kieu_de_xuat'], x['the_luc'] + ' ' + x['ten_the_luc'], (' ↔ ' + x['the_luc_phu']) if x.get('the_luc_phu') else '', x['thanh_vien'], nac(x), x['che_do_gan'], x['xac_suat_kich_hoat_van'] * 100))
R += ['', '## 4. Chuỗi gắn thế lực nhỏ, mẫu theo lĩnh vực (%d, 4 chuỗi mỗi thế lực)' % len(N), '', '| Thế lực | Tầng | Nước | Thành viên | Ngoài | Bất kỳ | Vượt vùng (kiểu) | Nấc vượt |', '|---|---|---|---|---|---|---|---|']
by = collections.defaultdict(list)
for x in N: by[x['the_luc']].append(x)
for k, xs in by.items():
    g = {c['thanh_vien'] + c['suc_manh_so_voi_vung']: c for c in xs}
    v = [c for c in xs if c['suc_manh_so_voi_vung'] == 'vuot_vung']
    tv = [c['id'] for c in xs if c['thanh_vien'] == 'chi_thanh_vien' and c['suc_manh_so_voi_vung'] == 'trong_vung']
    ng = [c['id'] for c in xs if c['thanh_vien'] == 'chi_ngoai' and c['suc_manh_so_voi_vung'] == 'trong_vung']
    bk = [c['id'] for c in xs if c['thanh_vien'] == 'bat_ky' and c['suc_manh_so_voi_vung'] == 'trong_vung']
    R.append('| %s %s | %s | %s | %s | %s | %s | %s | %s |' % (k, xs[0]['ten_the_luc'], xs[0]['tang'], xs[0]['quoc_gia'], ','.join(tv), ','.join(ng), ','.join(bk), ','.join('%s (%s)' % (c['id'], c['kieu_vuot']) for c in v) or '—', ','.join(nac(c) for c in v) or '—'))
VT = ld('co_duyen_viet_tay_the_luc.json')['chuoi']
R += ['', '## 4b. Chuỗi viết tay theo thế lực, co_dinh (%d)' % len(VT), '', '| Mã | Tên | Thế lực | Loại | Nấc | Bước | Lựa chọn |', '|---|---|---|---|---|---|---|']
for x in VT: R.append('| %s | %s | %s %s | %s | %s | %d | %d |' % (x['id'], x['ten'], x['the_luc'], H0[x['the_luc']]['ten'], x['thanh_vien'], nac(x), len(x['buoc']), sum(len(b['yeu_cau']['lua_chon']) for b in x['buoc'] if b['yeu_cau'] and 'lua_chon' in b['yeu_cau'])))
R += ['', '## 5. Mã dấu ấn đang dùng', '', ', '.join(sorted({t['ma'] for x in K + V for b in x['buoc'] for o in ((b.get('yeu_cau') or {}).get('lua_chon') or []) for t in o.get('thuong', []) if t.get('loai') == 'dau_an'} | {t['ma'] for x in K for t in x['thuong_hoan_thanh'] if t.get('loai') == 'dau_an'})), '']
open(os.path.normpath(D + '/../../the_gioi/43-muc-luc-co-duyen.md'), 'w', encoding='utf-8').write('\n'.join(R) + '\n')
print('ok', len(R), 'dòng')
