# -*- coding: utf-8 -*-
"""t164: bảng NPC không nhân quả theo CHỨC NĂNG (cơ sở, thế lực, cơ duyên) -> role / giới / tuổi trong thư viện chân dung ghép lớp hiện có.
Một chức năng dùng chung 1 bộ hình (nam + nữ) ở nhiều nơi. Kiểm DB (số trang phục có sẵn), nêu chỗ thiếu. Ghi the_gioi/du_lieu/npc_khong_nhan_qua_hinh.json."""
import json, os, collections, psycopg, t47_hair_db as DB
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
with psycopg.connect(DB.DSN) as c, c.cursor() as cur:
    cur.execute("select props->'tags'->>'role', props->'tags'->>'gioi', props->'tags'->>'tuoi', count(*) from details where face_location_type='outfit' group by 1,2,3")
    OUT = collections.defaultdict(int)
    for r, g, t, n in cur.fetchall(): OUT[(r, g, t)] = n
    cur.execute("select age_group, count(*) from faces group by 1"); FACES = dict(cur.fetchall())
TUOI = {'lon': 'truong_thanh', 'gia': 'lao'}
def co(role, g, tuoi): return OUT.get((role, g, TUOI[tuoi]), 0)

# (mã, chức năng, nơi dùng, [(role, giới, tuổi, ghi chú trang phục)])
F = [
 ('CN-01', 'Chủ Công Pháp Các', 'mọi Công Pháp Các (36 §2.1)', [('ky_nhan', 'nam', 'gia', ''), ('ky_nhan', 'nu', 'gia', '')]),
 ('CN-02', 'Chủ Dược Các / thầy thuốc y quán', 'Dược Các, y quán (36 §3.1)', [('y_su', 'nam', 'lon', ''), ('y_su', 'nu', 'lon', '')]),
 ('CN-03', 'Thợ rèn Tiệm Rèn', 'mọi Tiệm Rèn', [('tho_thu_cong', 'nam', 'lon', 'dùng style n01 (tạp dề da)'), ('tho_thu_cong', 'nu', 'lon', '')]),
 ('CN-04', 'Chủ Trân Bảo Các', 'mọi Trân Bảo Các (bán thú cưỡi, nhẫn, đồ ẩn thân)', [('thuong_nhan', 'nam', 'lon', ''), ('phu_ho', 'nu', 'lon', '')]),
 ('CN-05', 'Chủ Phường Thị / quầy hàng nhỏ', 'làng nhỏ, thế lực nhỏ', [('hang_rong', 'nam', 'lon', ''), ('hang_rong', 'nu', 'lon', '')]),
 ('CN-06', 'Chủ quán trọ / tiểu nhị', 'quán trọ mọi làng, trấn', [('tieu_nhi', 'nam', 'lon', ''), ('chu_quan', 'nu', 'lon', '')]),
 ('CN-07', 'Người ở điểm nhận nhiệm vụ: quan phủ', 'thế lực quan phủ', [('quan_lai', 'nam', 'lon', ''), ('quan_lai', 'nu', 'lon', '')]),
 ('CN-08', 'Người ở điểm nhận nhiệm vụ: kiếm / đạo / phật môn', 'sơn môn', [('do_de', 'nam', 'lon', ''), ('do_de', 'nu', 'lon', '')]),
 ('CN-09', 'Người ở điểm nhận nhiệm vụ: thương hội / tiêu cục', 'thương hội, tiêu cục', [('tieu_su', 'nam', 'lon', ''), ('thuong_nhan', 'nu', 'lon', '')]),
 ('CN-10', 'Người ở điểm nhận nhiệm vụ: giang hồ / ma giáo / thổ phỉ', 'thế lực hắc đạo', [('giao_do', 'nam', 'lon', ''), ('dau_muc', 'nu', 'lon', '')]),
 ('CN-11', 'Thầy truyền công (không nhân quả)', 'mọi nơi có thầy dạy (36 §2.3)', [('thay_do', 'nam', 'gia', ''), ('thay_do', 'nu', 'gia', '')]),
 ('CN-12', 'Lính gác nhà ngục / điểm giao nộp', 'điểm giao người (37 §1)', [('bo_khoai', 'nam', 'lon', ''), ('thi_ve', 'nam', 'lon', '')]),
 ('CN-13', 'Người giữ trận truyền tống', 'thế lực có truyền tống (38 §2)', [('dao_si', 'nam', 'gia', ''), ('dao_si', 'nu', 'gia', '')]),
]
TSN = [('NPK-01', 'khat_cai', 'nam', 'gia'), ('NPK-02', 'y_su', 'nam', 'lon'), ('NPK-03', 'dan_thuong', 'nu', 'gia'), ('NPK-04', 'hiep_khach', 'nam', 'lon'), ('NPK-05', 'dao_si', 'nam', 'gia'),
       ('NPK-06', 'hoa_thuong', 'nam', 'gia'), ('NPK-07', 'ni_co', 'nu', 'gia'), ('NPK-08', 'thuong_nhan', 'nam', 'lon'), ('NPK-09', 'nong_dan', 'nam', 'lon'), ('NPK-10', 'ngu_dan', 'nam', 'gia'),
       ('NPK-11', 'tho_san', 'nu', 'lon'), ('NPK-12', 'tho_thu_cong', 'nam', 'gia'), ('NPK-13', 'thu_sinh', 'nam', 'gia'), ('NPK-14', 'tho_san', 'nam', 'lon'), ('NPK-15', 'sat_thu', 'nam', 'lon'),
       ('NPK-16', 'thay_boi', 'nu', 'gia'), ('NPK-17', 'quan_van', 'nam', 'lon'), ('NPK-18', 'vo_si', 'nam', 'lon'), ('NPK-19', 'nghe_nhan', 'nu', 'lon'), ('NPK-20', 'luu_dan', 'nam', 'lon'),
       ('NPK-21', 'nghe_nhan', 'nam', 'lon'), ('NPK-22', 'tu_nhan', 'nam', 'lon'), ('NPK-23', 'chu_quan', 'nu', 'lon'), ('NPK-24', 'ngu_dan', 'nam', 'gia'), ('NPK-25', 'vo_si', 'nam', 'gia'),
       ('NPK-26', 'thu_sinh', 'nam', 'lon'), ('NPK-27', 'hiep_khach', 'nam', 'lon'), ('NPK-28', 'luu_dan', 'nam', 'lon'), ('NPK-29', 'dan_thuong', 'nu', 'gia'), ('NPK-30', 'nong_dan', 'nam', 'gia'),
       ('NPK-31', 'dan_thuong', 'nu', 'lon'), ('NPK-33', 'bo_khoai', 'nam', 'lon'), ('NPK-34', 'ky_nhan', 'nam', 'gia')]
# thay thế khi thiếu trang phục (cùng chức năng nhìn gần)
ALT = {('tho_thu_cong', 'nam', 'gia'): ('tho_thu_cong', 'nam', 'lon'), ('thu_sinh', 'nam', 'gia'): ('thay_do', 'nam', 'gia'), ('vo_si', 'nam', 'gia'): ('ky_nhan', 'nam', 'gia')}
fun = []
for ma, ten, noi, hs in F:
    items = [dict(role=r, gioi=g, tuoi=t, ghi_chu=gc, so_trang_phuc_co_san=co(r, g, t)) for r, g, t, gc in hs]
    fun.append(dict(ma=ma, chuc_nang=ten, dung_o=noi, hinh=items, thieu=[i for i in items if i['so_trang_phuc_co_san'] == 0]))
tsn = []
for ma, r, g, t in TSN:
    n = co(r, g, t); alt = None
    if n == 0 and (r, g, t) in ALT:
        a = ALT[(r, g, t)]; alt = dict(role=a[0], gioi=a[1], tuoi=a[2], so_trang_phuc_co_san=co(*a))
    tsn.append(dict(ma=ma, role=r, gioi=g, tuoi=t, so_trang_phuc_co_san=n, thay_the=alt))
out = {'trang_thai': 'de_xuat_2026-11-20', 'ghi_chu': 'NPC không nhân quả chưa có ảnh riêng; dùng chân dung ghép lớp (mặt + tóc + trang phục theo role). Một chức năng dùng chung một bộ (nam + nữ) ở nhiều nơi. Số trang phục = số ảnh trong DB, mọi ảnh đang pending (chưa duyệt bằng mắt). Mặt: mọi nhóm tuổi đều draft, riêng thanh_nien_tre đã approved.',
       'mat_hien_co': FACES, 'chuc_nang_co_so': fun, 'npc_co_duyen': tsn}
json.dump(out, open(DL + '/npc_khong_nhan_qua_hinh.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('chức năng', len(fun), '| thiếu trang phục:', [(f['ma'], [(i['role'], i['gioi'], i['tuoi']) for i in f['thieu']]) for f in fun if f['thieu']])
print('NPC cơ duyên thiếu:', [(x['ma'], x['role'], x['gioi'], x['tuoi'], 'thế=' + str(x['thay_the'] and x['thay_the']['role'])) for x in tsn if x['so_trang_phuc_co_san'] == 0], '| faces', FACES)
