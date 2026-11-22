"""KẾ HOẠCH TRANG PHỤC THEO ROLE x TUỔI x GIỚI (2026-11-19). Sinh:
  outfit_lib/pose_lib.json        thư viện pose (id, nhãn, prompt EN)
  outfit_lib/ke-hoach-trang-phuc.json   danh sách ô cần vẽ (role, tuoi, gioi, pose, ten file)
  outfit_lib/KE-HOACH-TRANG-PHUC.md     bảng xem + tổng
Nhóm tuổi: tre (trẻ nhỏ, kể cả thiếu niên ~6-15), lon (trưởng thành), gia (người già). Giới: nam, nu.
Mỗi ô (role, tuoi, gioi) có 0-3 ảnh = 0-3 pose khác nhau cùng một bộ áo. 0 ảnh = dùng lại ảnh trưởng thành cùng giới (đầu/tóc/tỉ lệ làm ra tuổi).
Cú pháp spec: 'ma_role': ('Nhãn', giới 'b'|'n'|'m', {'lon': [pose...], 'tre': [...], 'gia': [...]})"""
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/outfit_lib'
POSE = {   # từ ngoài vào: id -> (nhãn, prompt tiếng Anh); chỉ thấy từ cổ tới đầu gối nên đạo cụ phải nằm trong tay / ngang hông
 'tb': ('tay_buong', 'Tay buông', 'both arms hanging relaxed at the sides, hands open'),
 'sl': ('tay_sau_lung', 'Tay chắp sau lưng', 'both hands clasped behind the back, only the shoulders and the upper arms are visible'),
 'ct': ('chap_tay', 'Chắp tay trước bụng / lễ', 'both hands clasped together in front of the stomach in a polite greeting'),
 'kt': ('khoanh_tay', 'Khoanh tay', 'arms crossed over the chest'),
 'ce': ('chong_eo', 'Chống eo', 'both hands resting on the hips'),
 'cq': ('cam_quan', 'Cầm quạt', 'one hand holding a closed folding fan in front of the chest, the other hand relaxed'),
 'ok': ('om_kiem', 'Ôm kiếm', 'arms folded across the chest holding a sheathed sword against the body'),
 'ck': ('cam_kiem', 'Cầm kiếm bên hông', 'one hand gripping the scabbard of a sword at the hip, the other hand relaxed'),
 'gy': ('chong_gay', 'Chống gậy', 'both hands resting on top of a wooden walking staff held upright in front'),
 'bk': ('bung_khay', 'Bưng khay', 'both hands holding a wooden tray with a teapot and cups in front of the waist'),
 'cs': ('cam_sach', 'Cầm sách/bút', 'one hand holding a book or scroll against the chest, the other hand holding a brush'),
 'cg': ('cam_giao', 'Cầm giáo/côn dựng', 'one hand holding a long spear or pole planted upright beside the body, the other hand on the belt'),
 'vd': ('vac_do', 'Vác đồ', 'one hand holding a bundle or tool resting over the shoulder, the other hand hanging'),
 'cb': ('cam_binh', 'Cầm bình/thuốc', 'one hand holding a small medicine bottle or a gourd at the waist, the other hand relaxed'),
 'ga': ('giau_tay_ao', 'Giấu tay trong ống tay áo', 'both hands hidden inside the wide sleeves held together in front of the belly'),
 'bq': ('bao_quyen', 'Bão quyền (võ lễ)', 'martial arts salute: right fist covered by the left palm in front of the chest'),
 'vu': ('cam_vukhi', 'Hai tay giữ vũ khí', 'both hands gripping a weapon (halberd or sabre) planted in front of the body'),
}
SPEC = {
 'an_si': ('Ẩn sĩ', 'b', {'lon': ['sl'], 'gia': ['gy', 'sl']}),
 'bang_chu': ('Bang chủ', 'b', {'lon': ['kt', 'ok']}),
 'bang_chung': ('Bang chúng', 'b', {'lon': ['kt', 'ce']}),
 'binh_linh': ('Binh lính', 'm', {'lon': ['cg', 'kt']}),
 'bo_khoai': ('Bổ khoái', 'm', {'lon': ['ck', 'kt']}),
 'bo_toc': ('Bộ tộc', 'b', {'lon': ['kt', 'ct']}),
 'buon_lau': ('Buôn lậu', 'b', {'lon': ['kt', 'sl']}),
 'huyen_anh_ve': ('Cẩm y vệ', 'm', {'lon': ['ck', 'kt']}),
 'ca_nu': ('Ca nữ', 'n', {'lon': ['cq', 'bk']}),
 'chien_binh': ('Chiến binh', 'b', {'lon': ['kt', 'vu']}),
 'chu_quan': ('Chủ quán', 'n', {'lon': ['ce', 'bk']}),
 'cung_nu': ('Cung nữ', 'n', {'lon': ['ct', 'bk']}),
 'dan_nu': ('Dân nữ', 'n', {'lon': ['tb', 'ct', 'ce'], 'tre': ['tb'], 'gia': ['sl']}),
 'dan_thuong': ('Dân thường', 'b', {'lon': ['tb', 'sl', 'kt'], 'tre': ['tb', 'sl'], 'gia': ['sl', 'gy']}),
 'dao_dong': ('Đạo đồng', 'b', {'tre': ['ct', 'tb']}),
 'dao_si': ('Đạo sĩ', 'b', {'lon': ['ga', 'cb'], 'gia': ['gy']}),
 'dau_bep': ('Đầu bếp', 'b', {'lon': ['ce', 'kt']}),
 'dau_muc': ('Đầu mục', 'b', {'lon': ['kt', 'ok']}),
 'doc_nu': ('Độc nữ', 'n', {'lon': ['cb', 'ga']}),
 'doc_su': ('Độc sư', 'm', {'lon': ['cb']}),
 'do_de': ('Đồ đệ', 'b', {'lon': ['bq', 'ce', 'tb'], 'tre': ['bq', 'tb']}),
 'du_muc': ('Du mục', 'b', {'lon': ['kt', 'sl']}),
 'giao_do': ('Giáo đồ', 'b', {'lon': ['ct', 'kt']}),
 'hang_rong': ('Hàng rong', 'b', {'lon': ['vd', 'tb'], 'tre': ['vd'], 'gia': ['vd']}),
 'hiep_khach': ('Hiệp khách', 'b', {'lon': ['ck', 'ok', 'kt']}),
 'hoang_toc': ('Hoàng tộc', 'b', {'lon': ['ga', 'ct'], 'tre': ['ct', 'tb']}),
 'hoa_thuong': ('Hoà thượng', 'm', {'lon': ['ct'], 'gia': ['ct']}),
 'hoc_do': ('Học đồ', 'b', {'tre': ['sl', 'tb']}),
 'hoc_tro': ('Học trò', 'b', {'tre': ['cs', 'tb']}),
 'hoc_viec': ('Học việc', 'b', {'tre': ['tb', 'ct']}),
 'hoi_he': ('Hội hè', 'b', {'lon': ['ct', 'cq'], 'tre': ['tb']}),
 'ho_phap': ('Hộ pháp', 'm', {'lon': ['kt', 'vu']}),
 'khat_cai': ('Khất cái', 'b', {'lon': ['gy', 'ce', 'sl'], 'tre': ['tb', 'ct'], 'gia': ['gy', 'ct']}),
 'ky_nhan': ('Kỳ nhân', 'b', {'lon': ['sl'], 'gia': ['gy', 'cb']}),
 'le_cuoi': ('Lễ cưới', 'b', {'lon': ['ct', 'ga']}),
 'le_tang': ('Lễ tang', 'b', {'lon': ['ct', 'tb'], 'tre': ['tb'], 'gia': ['gy']}),
 'linh': ('Lính', 'm', {'lon': ['cg', 'kt']}),
 'luu_dan': ('Lưu dân', 'b', {'lon': ['tb', 'sl'], 'tre': ['tb'], 'gia': ['gy']}),
 'mi_nu': ('Mị nữ', 'n', {'lon': ['cq', 'ce']}),
 'nghe_nhan': ('Nghệ nhân', 'b', {'lon': ['cq', 'ct']}),
 'ngoai_toc': ('Ngoại tộc', 'b', {'lon': ['kt', 'ce']}),
 'ngu_dan': ('Ngư dân', 'b', {'lon': ['vd', 'kt'], 'gia': ['vd']}),
 'nguoi_benh': ('Người bệnh', 'b', {'lon': ['tb'], 'tre': ['tb'], 'gia': ['gy']}),
 'nha_dich': ('Nha dịch', 'm', {'lon': ['ck', 'cg']}),
 'nha_hoan': ('Nha hoàn', 'n', {'lon': ['bk', 'ct'], 'tre': ['bk']}),
 'ni_co': ('Ni cô', 'n', {'lon': ['ct', 'tb'], 'tre': ['ct'], 'gia': ['ct']}),
 'nong_dan': ('Nông dân', 'b', {'lon': ['vd', 'tb'], 'gia': ['vd']}),
 'phi_tan': ('Phi tần', 'n', {'lon': ['ga', 'cq']}),
 'phu': ('Phu', 'm', {'lon': ['vd', 'kt']}),
 'phu_ho': ('Phú hộ phu nhân', 'n', {'lon': ['ga', 'ct'], 'gia': ['gy']}),
 'quan_lai': ('Quan lại', 'm', {'lon': ['ga', 'cs'], 'gia': ['ga']}),
 'quan_van': ('Quan văn', 'm', {'lon': ['cs', 'ga'], 'gia': ['ga']}),
 'quan_vo': ('Quan võ', 'm', {'lon': ['vu', 'kt']}),
 'quy_toc': ('Quý tộc', 'b', {'lon': ['cq', 'ga', 'ct'], 'tre': ['ct', 'tb'], 'gia': ['ga']}),
 'sat_thu': ('Sát thủ', 'b', {'lon': ['ck', 'kt']}),
 'son_tac': ('Sơn tặc', 'b', {'lon': ['kt', 'vu']}),
 'tay_sai': ('Tay sai', 'm', {'lon': ['kt', 'ce']}),
 'te_le': ('Tế lễ', 'b', {'lon': ['ct', 'ga'], 'gia': ['ct']}),
 'thai_giam': ('Thái giám', 'm', {'lon': ['ga', 'bk']}),
 'thay_boi': ('Thầy bói', 'b', {'lon': ['ct'], 'gia': ['ct']}),
 'thay_do': ('Thầy đồ', 'b', {'lon': ['cs'], 'gia': ['cs', 'sl']}),
 'thay_lang': ('Thầy lang', 'b', {'lon': ['cb'], 'gia': ['cb']}),
 'thieu_hiep': ('Thiếu hiệp', 'b', {'tre': ['ck', 'bq']}),
 'thi_ve': ('Thị vệ', 'm', {'lon': ['cg', 'kt']}),
 'tho_gom': ('Thợ gốm/dệt', 'b', {'lon': ['tb', 'ce']}),
 'tho_may': ('Thợ may', 'b', {'lon': ['ce', 'tb']}),
 'tho_moc': ('Thợ mộc', 'b', {'lon': ['vd', 'ce']}),
 'tho_phi': ('Thổ phỉ', 'b', {'lon': ['ck', 'kt']}),
 'tho_san': ('Thợ săn', 'b', {'lon': ['vd', 'ck']}),
 'tho_thu_cong': ('Thợ thủ công', 'b', {'lon': ['ce', 'kt', 'tb'], 'tre': ['tb']}),
 'thu_lai': ('Thư lại', 'b', {'lon': ['cs', 'ga']}),
 'thuong_nhan': ('Thương nhân', 'b', {'lon': ['cq', 'ga', 'sl'], 'gia': ['sl']}),
 'thu_sinh': ('Thư sinh', 'b', {'lon': ['cs', 'sl']}),
 'thuy_tac': ('Thuỷ tặc', 'b', {'lon': ['kt', 'ce']}),
 'thuy_thu': ('Thuỷ thủ', 'm', {'lon': ['vd', 'kt']}),
 'tieu_dong': ('Tiểu đồng', 'b', {'tre': ['tb', 'ct']}),
 'tieu_nhi': ('Tiểu nhị', 'b', {'lon': ['bk', 'ct']}),
 'tieu_su': ('Tiêu sư', 'b', {'lon': ['ck', 'bq']}),
 'tieu_tang': ('Tiểu tăng', 'm', {'tre': ['ct', 'tb']}),
 'tieu_thu': ('Tiểu thư', 'n', {'lon': ['cq', 'ct'], 'tre': ['ct', 'tb']}),
 'tru_cot': ('Trụ cột (già)', 'b', {'lon': ['kt'], 'gia': ['gy', 'sl']}),
 'tu_nhan': ('Tù nhân', 'b', {'lon': ['tb'], 'gia': ['gy']}),
 'tuong_quan': ('Tướng quân', 'm', {'lon': ['vu', 'kt']}),
 'vo_nhan': ('Võ nhân', 'b', {'lon': ['bq', 'kt']}),
 'vo_si': ('Võ sĩ', 'b', {'lon': ['bq', 'ok', 'kt']}),
 'vo_tang': ('Võ tăng', 'm', {'lon': ['ct', 'bq']}),
 'vu_nu': ('Vũ nữ', 'n', {'lon': ['cq', 'ce']}),
 'vuong_gia': ('Vương gia/phi', 'b', {'lon': ['ga', 'ct']}),
 'yeu_nu': ('Yêu nữ', 'n', {'lon': ['ce', 'cq']}),
 'y_su': ('Y sư', 'b', {'lon': ['cb', 'ga'], 'gia': ['cb']}),
}
# GỘP ROLE (2026-11-19, nhóm A+B của ROLE-TRUNG-LAP.md): cũ -> mới; ô tuổi/pose của role cũ hợp vào role mới (tối đa 3 pose/ô), giới = hợp hai bên
MERGE = {'dao_dong': 'dao_si', 'tieu_tang': 'hoa_thuong', 'vo_tang': 'hoa_thuong', 'tieu_dong': 'nha_hoan', 'thieu_hiep': 'hiep_khach', 'tru_cot': 'dan_thuong', 'hoc_do': 'hoc_viec', 'hoc_tro': 'thu_sinh',
         'tieu_thu': 'quy_toc', 'dan_nu': 'dan_thuong', 'doc_nu': 'doc_su', 'thay_lang': 'y_su',
         'mi_nu': 'yeu_nu', 'linh': 'binh_linh', 'nha_dich': 'bo_khoai', 'thu_lai': 'quan_lai', 'vo_nhan': 'vo_si', 'tho_phi': 'son_tac', 'an_si': 'ky_nhan', 'tho_gom': 'tho_thu_cong', 'vuong_gia': 'hoang_toc'}
RELABEL = {'hoa_thuong': 'Tăng nhân', 'nha_hoan': 'Tôi tớ / nha hoàn', 'quan_lai': 'Quan lại / thư lại', 'y_su': 'Y sư / thầy lang', 'doc_su': 'Độc sư / độc nữ', 'dan_thuong': 'Dân thường', 'yeu_nu': 'Yêu nữ / mị nữ',
           'binh_linh': 'Binh lính', 'bo_khoai': 'Bổ khoái / nha dịch', 'vo_si': 'Võ sĩ / võ nhân', 'son_tac': 'Sơn tặc / thổ phỉ', 'ky_nhan': 'Kỳ nhân / ẩn sĩ', 'tho_thu_cong': 'Thợ thủ công / gốm / dệt',
           'hoang_toc': 'Hoàng tộc / vương gia', 'dao_si': 'Đạo sĩ / đạo đồng', 'hiep_khach': 'Hiệp khách / thiếu hiệp', 'hoc_viec': 'Học việc / học đồ', 'thu_sinh': 'Thư sinh / học trò', 'quy_toc': 'Quý tộc / tiểu thư'}
def _merge():
    for old, new in MERGE.items():
        lab, g, ages = SPEC.pop(old); tl, tg, ta = SPEC[new]
        for a, pl in ages.items():
            ta[a] = (ta.get(a, []) + [p for p in pl if p not in ta.get(a, [])])[:3]
        if g != tg: tg = 'b'
        SPEC[new] = (tl, tg, ta)
    for k, v in RELABEL.items(): SPEC[k] = (v, SPEC[k][1], SPEC[k][2])
_merge()

AGE = {'tre': 'Trẻ nhỏ', 'lon': 'Trưởng thành', 'gia': 'Người già'}
def cells():
    out = []
    for role, (lab, g, ages) in SPEC.items():
        gs = ['nam', 'nu'] if g == 'b' else ['nu'] if g == 'n' else ['nam']
        for age in ('lon', 'gia'):  # KHONG ve tre em ('tre'): da loai khoi game 2026-11-20
            for gi in gs:
                for pid in ages.get(age, [])[:3]:
                    out.append({'role': role, 'age': age, 'gender': gi, 'pose': POSE[pid][0], 'file': f'{role}__{age}__{gi}__{POSE[pid][0]}'})
    return out
def main():
    import psycopg, t47_hair_db as DB
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("select code from registry where kind='role'"); allr = {r[0] for r in cur.fetchall()}
    miss = sorted(allr - set(SPEC)); extra = sorted(set(SPEC) - allr)
    C = cells(); json.dump({k: {'id': k, 'nhan': v[0], 'prompt_en': v[2]} for k, v in ((v[0], v) for v in POSE.values())} and {v[0]: {'nhan': v[1], 'prompt_en': v[2]} for v in POSE.values()}, open(OUT + '/pose_lib.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(C, open(OUT + '/ke-hoach-trang-phuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    tot = {}
    for c in C: tot[(c['age'], c['gender'])] = tot.get((c['age'], c['gender']), 0) + 1
    L = ['# Kế hoạch trang phục theo role x tuổi x giới (2026-11-19)', '', f'**Tổng {len(C)} ảnh** cho {len(SPEC)} role (thiếu role trong registry: {miss or "không"}; thừa: {extra or "không"}).', '',
         '| Tuổi | Nữ | Nam |', '|---|---|---|'] + [f"| {AGE[a]} | {tot.get((a, 'nu'), 0)} | {tot.get((a, 'nam'), 0)} |" for a in ('tre', 'lon', 'gia')]
    L += ['', 'Quy ước: mỗi ô (role, tuổi, giới) có 0-3 ảnh = 0-3 pose cùng một bộ áo; 0 = dùng lại ảnh trưởng thành cùng giới. Nhóm "trẻ nhỏ" gồm cả thiếu niên (~6-15 tuổi).', '', '| Role | Giới | Trưởng thành | Trẻ nhỏ | Người già | Ảnh |', '|---|---|---|---|---|---|']
    for role, (lab, g, ages) in SPEC.items():
        f = lambda a: ', '.join(POSE[p][1] for p in ages.get(a, [])[:3]) or '— (dùng lại)' if a != 'tre' else (', '.join(POSE[p][1] for p in ages.get(a, [])[:3]) or '—')
        n = sum(1 for c in C if c['role'] == role); L.append(f"| {lab} (`{role}`) | {'Nam+Nữ' if g == 'b' else 'Nữ' if g == 'n' else 'Nam'} | {f('lon')} | {f('tre')} | {f('gia')} | {n} |")
    L += ['', '## Thư viện pose', '', '| Mã | Pose | Prompt |', '|---|---|---|'] + [f'| `{v[0]}` | {v[1]} | {v[2]} |' for v in POSE.values()]
    open(OUT + '/KE-HOACH-TRANG-PHUC.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print(len(C), 'ảnh; thiếu', miss, 'thừa', extra); print(tot)
if __name__ == '__main__': main()
