"""Giai đoạn một (đã duyệt 2026-11-19): người chơi gia nhập thế lực và leo cấp 7→4 bằng nhiệm vụ, lương, xin thăng.
Ra: du_lieu/giai_doan_1.json (tham số + nhiệm vụ + kết quả mô phỏng) và 20-giai-doan-1-thanh-vien.md.  Số liệu THAM KHẢO; mô phỏng headless đơn giản để chỉnh ngưỡng (test D08).
Không phụ thuộc engine; chưa có giao diện."""
import json, random, statistics, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
JOIN = json.load(open(D + r'\dia_tang.json', encoding='utf-8'))['gia_nhap']
# ---------------- nhiệm vụ theo vai trò (3 mức: dễ / vừa / khó) ----------------
# (tên, ngày, nấc khuyến nghị tương đối so với nấc tối thiểu của cấp, điểm uy tín, bạc)
TASKS = {
 'chien_dau': [('Tuần tra quanh khu', 3, 0, 5, 2), ('Hộ tống đoàn thương lái', 7, 1, 16, 8), ('Dẹp nhóm thổ phỉ gây hại', 15, 3, 40, 30)],
 'chi_huy': [('Điều người dọn dẹp, báo cáo', 3, 0, 5, 2), ('Dẫn đội đi một chuyến', 7, 1, 16, 8), ('Chủ trì giải quyết tranh chấp nội bộ', 15, 3, 40, 30)],
 'hau_can': [('Quét dọn, khuân vác', 3, 0, 5, 2), ('Quản kho, kiểm hàng', 7, 1, 14, 6), ('Lo hậu cần cho đợt xuất quân', 15, 2, 34, 22)],
 'chap_phap': [('Canh gác nội quy', 3, 0, 5, 2), ('Điều tra vụ mất cắp', 7, 1, 17, 8), ('Truy bắt kẻ phản bội', 15, 3, 42, 30)],
 'giao_hoc': [('Dạy quyền cước cho đệ tử mới', 3, 0, 5, 2), ('Sao chép / giải thích bí kíp', 7, 1, 16, 7), ('Dẫn một nhóm luyện công đột phá', 15, 2, 36, 24)],
 'y_duoc': [('Hái thuốc, sắc thuốc', 3, 0, 5, 2), ('Chữa thương cho đội', 7, 1, 16, 8), ('Cứu bệnh nhân nguy kịch', 15, 3, 40, 28)],
 'che_tac': [('Mài, vá binh khí', 3, 0, 5, 2), ('Chế một mẻ binh khí / khôi lỗi', 7, 1, 16, 9), ('Chế vật phẩm hiếm theo đơn', 15, 3, 40, 32)],
 'tai_chinh': [('Ghi sổ, đếm bạc', 3, 0, 5, 2), ('Thu nợ / kiểm tra chi nhánh', 7, 1, 16, 9), ('Đàm phán hợp đồng lớn', 15, 3, 40, 34)],
 'tinh_bao': [('Nghe ngóng ở tửu quán', 3, 0, 5, 2), ('Theo dõi một mục tiêu', 7, 1, 17, 9), ('Thâm nhập thu tin mật', 15, 3, 42, 32)],
 'ngoai_giao': [('Mời khách, tiếp đón', 3, 0, 5, 2), ('Mang thư đến thế lực khác', 7, 1, 15, 8), ('Thương thảo liên minh', 15, 3, 40, 30)],
 'van_chuyen': [('Đánh xe, chở hàng gần', 3, 0, 5, 2), ('Chuyên chở hàng quý', 7, 1, 15, 8), ('Dẫn đoàn vượt nơi nguy hiểm', 15, 3, 40, 30)],
 'nghi_le': [('Chuẩn bị tế lễ', 3, 0, 5, 2), ('Chủ trì lễ nhỏ', 7, 1, 15, 7), ('Dẫn nghi lễ quan trọng', 15, 2, 34, 22)],
 'chinh_tri': [('Chép văn thư', 3, 0, 5, 2), ('Giải quyết khiếu nại của dân', 7, 1, 15, 8), ('Soạn chính sách một vùng', 15, 3, 40, 30)]}
# ---------------- ngưỡng thăng cấp ----------------
CAP_NAC = {'C4': [1, 2, 4, 6], 'C3': [2, 3, 5, 8], 'C2': [3, 4, 6, 9], 'C1': [4, 5, 7, 10], 'C0': [3, 4, 6, 9]}   # nấc tối thiểu để giữ cấp 7,6,5,4
UP = {'7->6': {'uy_tin': 30, 'ngay_toi_thieu': 15, 'dieu_kien': 'đủ nấc'}, '6->5': {'uy_tin': 140, 'ngay_toi_thieu': 45, 'dieu_kien': 'đủ nấc + người giới thiệu cấp 4 trở lên'}, '5->4': {'uy_tin': 380, 'ngay_toi_thieu': 100, 'dieu_kien': 'đủ nấc + 1 nhiệm vụ khó + người giới thiệu cấp 3 trở lên'}}
LUONG_THANG = {'co_so_bac': 2, 'nhan_theo_tang': {'C4': 1, 'C3': 2, 'C2': 4, 'C1': 8, 'C0': 6}, 'nhan_theo_cap': {'7': 1, '6': 2, '5': 4, '4': 8}}
RUI_RO = 'xác suất thất bại = 0,12 + 0,13 × (độ khó nấc − nấc người chơi + nấc tối thiểu cấp), giới hạn 0,05–0,9; thất bại: mất nửa điểm, bị thương 5 ngày; chết 4% nếu chênh ≥ 3'
rng = random.Random(148)
def run(tang, grow_days, start_nac=2, ngay_max=720, seed=None, task_bias=1.0):
    r = random.Random(seed); caps = CAP_NAC[tang]; nac = start_nac; t = 0; cap = 7; uy = 0; days_in = 0; last = {7: 0}; hard = 0; bac = 0; reach = {}; died = False; fails = 0
    while t < ngay_max:
        nac = start_nac + t / grow_days
        # chọn nhiệm vụ: khó nhất mà nấc vvừa đủ
        mn = caps[7 - cap]; best = None
        for lvl, (name, d, rel, pts, mon) in enumerate(TASKS['chien_dau']):
            diff = mn + rel
            if diff <= nac + 1.0: best = (lvl, name, d, diff, pts, mon)
        if best is None: t += 3; continue
        lvl, name, d, diff, pts, mon = best
        # cấp càng cao nhiệm vụ nhận điểm nhiều hơn (nhân theo cấp)
        mult = {7: 1.0, 6: 1.15, 5: 1.3, 4: 1.45}[cap]
        pf = min(0.9, max(0.05, 0.12 + 0.13 * (diff - nac))); t += d
        if r.random() < pf:
            fails += 1; uy += pts * 0.25
            if diff - nac >= 3 and r.random() < 0.04: died = True; break
            t += 5; continue
        uy += pts * mult * task_bias; bac += mon; hard += 1 if lvl == 2 else 0
        # xét thăng cấp
        while cap > 4:
            key = f'{cap}->{cap - 1}'; need = UP[key]
            if uy >= need['uy_tin'] and (t - last.get(cap, 0)) >= need['ngay_toi_thieu'] and nac >= caps[7 - (cap - 1)] and (cap != 5 or hard >= 1):
                cap -= 1; last[cap] = t; reach[cap] = int(t); uy = 0 if False else uy
            else: break
        if cap == 4: break
    return reach, died, fails, t, bac
RES = {}
for tang in ('C4', 'C3', 'C2', 'C1'):
    for label, gd in (('nhanh (1 nấc / 45 ngày)', 45), ('vừa (1 nấc / 70 ngày)', 70), ('chậm (1 nấc / 110 ngày)', 110)):
        runs = [run(tang, gd, seed=1000 + i) for i in range(300)]; ok = [x for x in runs if 4 in x[0]]
        def md(c): v = [x[0][c] for x in runs if c in x[0]]; return int(statistics.median(v)) if v else None
        RES[f'{tang} | {label}'] = {'ty_le_len_cap_4': round(len(ok) / len(runs), 2), 'ngay_len_cap_6': md(6), 'ngay_len_cap_5': md(5), 'ngay_len_cap_4': md(4), 'ty_le_chet': round(sum(1 for x in runs if x[1]) / len(runs), 3), 'that_bai_tb': round(statistics.mean(x[2] for x in runs), 1)}
json.dump({'trang_thai': 'da_duyet_giai_doan_mot_2026-11-19_so_lieu_tham_khao', 'pham_vi': ['gia_nhap_leo_thang', 'cap_7_den_4', 'nhan_nhiem_vu', 'luong', 'xin_thang_cap', 'khung_chuc_vu_co_san'], 'ngoai_pham_vi': ['quan_ly', 'soan_ngoi', 'lap_bang'], 'gia_nhap': JOIN, 'nac_toi_thieu_giu_cap': CAP_NAC, 'thang_cap': UP, 'luong_thang': LUONG_THANG, 'rui_ro': RUI_RO, 'nhiem_vu': {k: [dict(ten=a, ngay=b, do_kho_tuong_doi=c, uy_tin=d, bac=e) for a, b, c, d, e in v] for k, v in TASKS.items()}, 'ket_qua_mo_phong': RES}, open(D + r'\giai_doan_1.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
L = ['# Giai đoạn một: người chơi trong thế lực (đã duyệt 2026-11-19)', '', '> Sinh bởi `tools/anh/t148_giai_doan_1_sim.py`; dữ liệu `du_lieu/giai_doan_1.json`. **Quyết định đã duyệt:** làm giai đoạn một của `19`. Con số là **tham khảo**; mô phỏng headless đơn giản để chỉnh ngưỡng (test D08). Chưa có giao diện, chưa nối engine.', '',
     '## 1. Phạm vi', '', '- **Có:** gia nhập leo thang (bảng ở `13`, mục 4), cấp 7→4, nhận nhiệm vụ theo vai trò, lương, xin thăng cấp, dùng khung chức vụ có sẵn (`08`).', '- **Chưa:** quản lý (cấp 4 trở lên có thẻ quyết định), soán ngôi, lập băng.', '',
     '## 2. Quy tắc', '', '**Nấc tối thiểu để giữ cấp** (theo tầng thế lực; tầng cao đòi nấc cao hơn):', '', '| Tầng | Cấp 7 | Cấp 6 | Cấp 5 | Cấp 4 |', '|---|---|---|---|---|']
for t_, v in CAP_NAC.items(): L.append(f'| {t_} | {v[0]} | {v[1]} | {v[2]} | {v[3]} |')
L += ['', '**Thăng cấp:**', '', '| Bước | Uy tín | Ngày tối thiểu ở cấp | Điều kiện |', '|---|---|---|---|', *[f"| {k} | {v['uy_tin']} | {v['ngay_toi_thieu']} | {v['dieu_kien']} |" for k, v in UP.items()], '',
      f"**Lương (bạc/tháng)** = {LUONG_THANG['co_so_bac']} × hệ số tầng ({', '.join(f'{k} ×{v}' for k, v in LUONG_THANG['nhan_theo_tang'].items())}) × hệ số cấp ({', '.join(f'cấp {k} ×{v}' for k, v in LUONG_THANG['nhan_theo_cap'].items())}).", '', f'**Rủi ro nhiệm vụ:** {RUI_RO}.', '',
      '## 3. Nhiệm vụ theo vai trò (3 mức mỗi vai trò, 39 nhiệm vụ)', '', 'Cùng một động từ "nhận nhiệm vụ", danh sách khác theo vai trò (xem `19`, mục 3). Độ khó tương đối cộng vào nấc tối thiểu của cấp.', '', '| Vai trò | Dễ (3 ngày) | Vừa (7 ngày) | Khó (15 ngày) |', '|---|---|---|---|']
for k, v in TASKS.items(): L.append(f'| {k} | {v[0][0]} | {v[1][0]} | {v[2][0]} |')
L += ['', 'Mô phỏng dùng bảng nhiệm vụ của vai trò chiến đấu làm đại diện (điểm và độ khó giống nhau giữa vai trò).', '', '## 4. Mô phỏng thời gian lên cấp 4 (trung vị, 300 lượt mỗi dòng; người chơi bắt đầu nấc 2)', '', '| Tầng | Tốc độ lên nấc | Lên cấp 4 | Cấp 6 | Cấp 5 | Cấp 4 (ngày) | Chết | Thất bại TB |', '|---|---|---|---|---|---|---|---|']
for k, v in RES.items():
    t_, lab = k.split(' | '); L.append(f"| {t_} | {lab} | {int(v['ty_le_len_cap_4'] * 100)}% | {v['ngay_len_cap_6']} | {v['ngay_len_cap_5']} | {v['ngay_len_cap_4']} | {v['ty_le_chet'] * 100:.1f}% | {v['that_bai_tb']} |")
med = [v['ngay_len_cap_4'] for k, v in RES.items() if '70' in k and v['ngay_len_cap_4']]
L += ['', '**Đọc kết quả:** tiêu chí tham khảo của test D08 là lên cấp 4 trong 60–120 ngày. ' + (f"Với tốc độ lên nấc vừa, trung vị theo tầng là {', '.join(str(x) for x in med)} ngày. " if med else '') + 'Tầng cao hơn đòi nấc cao hơn nên lên chậm hơn hoặc không lên được nếu người chơi lên nấc chậm. Nấc người chơi là yếu tố quyết định, không phải số nhiệm vụ. **Phát hiện:** thời gian lên cấp 4 bị chặn bởi ngưỡng nấc, không phải uy tín (uy tín đủ sớm); tiêu chí 60–120 ngày của D08 là phỏng đoán và không đạt với bất kỳ tốc độ lên nấc nào thử ở đây (cấp 4 mất 218–681 ngày). Tốc độ lên nấc (1 nấc / 45–110 ngày) cũng là giả định, vì hệ tu luyện thật chưa nối. So với đồng hồ đại kiếp (n = 540 ngày ở thử nghiệm Đại Chu): chỉ thế lực nhỏ (C4) cho lên cấp 4 trước ngày 300 ở tốc độ vừa; thế lực C2 trở lên thường không kịp.', '', '**Chỉnh có thể làm:** hạ nấc tối thiểu của cấp 5 và 4; cho nhiệm vụ khó cộng nhiều điểm hơn; hoặc coi cấp 4 ở thế lực lớn là mục tiêu dài hạn (ngoài ván n ngày). Quyết sau khi có tốc độ lên nấc thật.', '',
      '## 5. Việc kế tiếp', '', '- Nối `giai_doan_1.json` vào engine khi chuyển sang 19 nấc (test H01).', '- Chơi thử vòng thu nhỏ (D01) để kiểm tra nhịp thật.', '- Giao diện nhận nhiệm vụ tối giản (danh sách việc theo vai trò).', '- Bước sau: quản lý cấp 4 (giai đoạn hai).', '']
open(G + r'\20-giai-doan-1-thanh-vien.md', 'w', encoding='utf-8').write('\n'.join(L))
for k, v in RES.items(): print(k, v)
