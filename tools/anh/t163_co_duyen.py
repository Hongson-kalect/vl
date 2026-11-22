# -*- coding: utf-8 -*-
"""t163: sinh the_gioi/du_lieu/co_duyen.json (cơ duyên lặp lại + không lặp lại) và danh sách npc_khong_nhan_qua.
Chạy lại được, không ngẫu nhiên. Tham chiếu (nguyên liệu, công thức, thần công, thú cưỡi, nhẫn) được kiểm tra khi sinh."""
import json, os
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
NL = {x['ten']: x['id'] for x in json.load(open(DL + '/nguyen_lieu.json', encoding='utf-8'))['nguyen_lieu']}
CT = {x['id'] for x in json.load(open(DL + '/cong_thuc.json', encoding='utf-8'))['cong_thuc']}
TCONG = {x['id'] for x in json.load(open(DL + '/ky_nang_than_cong.json', encoding='utf-8'))['kinh_nang']}
TCUOI = {x['id'] for x in json.load(open(DL + '/thu_cuoi.json', encoding='utf-8'))['thu_cuoi']}
NHAN = {x['id'] for x in json.load(open(DL + '/nhan_tru_vat.json', encoding='utf-8'))['nhan_tru_vat']}
VUNG = {x['id'] for x in json.load(open(DL + '/vung_yeu_thu.json', encoding='utf-8'))['vung']}
def nl(t):
    assert t in NL, t; return NL[t]

# ---------- NPC không dính nhân quả (cần hình ảnh; tất cả người lớn 18+) ----------
NPC = [
    ('NPK-01', 'Lão ăn mày cười cợt', 'nam', 'gia', 'khat_cai', 'áo vá chằng chịt, bầu rượu, gậy tre'),
    ('NPK-02', 'Thầy thuốc dạo', 'nam', 'lon', 'y_su', 'hòm thuốc đeo vai, áo xanh nhạt'),
    ('NPK-03', 'Bà lão bán trà ven đường', 'nu', 'gia', 'dan_thuong', 'khăn quàng, ấm trà, quán nhỏ'),
    ('NPK-04', 'Kiếm khách lạ mặt', 'nam', 'lon', 'hiep_khach', 'áo bụi đường, kiếm cũ, nét mặt phong sương'),
    ('NPK-05', 'Đạo sĩ du phương', 'nam', 'gia', 'dao_si', 'đạo bào bạc màu, phất trần, bầu hồ lô'),
    ('NPK-06', 'Sư thầy khất thực', 'nam', 'gia', 'hoa_thuong', 'cà sa cũ, bình bát'),
    ('NPK-07', 'Ni sư trầm lặng', 'nu', 'gia', 'ni_co', 'áo nâu, chuỗi tràng hạt'),
    ('NPK-08', 'Thương nhân lạc đường', 'nam', 'lon', 'thuong_nhan', 'áo gấm lấm bùn, túi hàng, mệt mỏi'),
    ('NPK-09', 'Tiều phu trầm mặc', 'nam', 'lon', 'nong_dan', 'áo cộc, rìu, bó củi'),
    ('NPK-10', 'Lão ngư ông câu cá', 'nam', 'gia', 'ngu_dan', 'nón lá, cần câu, áo tơi'),
    ('NPK-11', 'Thiếu nữ hái thuốc', 'nu', 'lon', 'tho_san', 'gùi thuốc, áo ngắn gọn, khăn trùm tóc'),
    ('NPK-12', 'Thợ rèn già lập dị', 'nam', 'gia', 'tho_thu_cong', 'tạp dề da cháy xém, búa'),
    ('NPK-13', 'Ông lão chơi cờ', 'nam', 'gia', 'thu_sinh', 'áo nho sam, bàn cờ gỗ'),
    ('NPK-14', 'Thợ săn từng trải', 'nam', 'lon', 'tho_san', 'áo da thú, cung, dao găm'),
    ('NPK-15', 'Bóng người che mặt', 'nam', 'lon', 'sat_thu', 'áo choàng trùm kín (dùng ảnh ẩn thân)'),
    ('NPK-16', 'Lão thái bà thần bí', 'nu', 'gia', 'thay_boi', 'khăn đen, gậy đầu rồng, mắt lờ đục'),
    ('NPK-17', 'Quan thanh liêm mặc thường phục', 'nam', 'lon', 'quan_van', 'áo nho sam gọn, đai bạc nhẹ'),
    ('NPK-18', 'Võ sĩ bị thương', 'nam', 'lon', 'vo_si', 'băng vải trên tay, áo rách vết kiếm'),
    ('NPK-19', 'Cô gái mang đàn', 'nu', 'lon', 'nghe_nhan', 'đàn tranh bọc vải, áo mỏng'),
    ('NPK-20', 'Dân làng tị nạn dẫn đầu', 'nam', 'lon', 'luu_dan', 'áo vá, gánh đồ, dáng cảnh giác'),
    ('NPK-21', 'Họa sĩ lang thang', 'nam', 'lon', 'nghe_nhan', 'áo chàm lấm mực, ống tranh sau lưng'),
    ('NPK-22', 'Người tù vượt ngục', 'nam', 'lon', 'tu_nhan', 'áo tù rách, cổ tay hằn vết xích'),
    ('NPK-23', 'Cô nương mù bán rượu', 'nu', 'lon', 'chu_quan', 'khăn vấn tóc, băng vải che mắt, vò rượu'),
    ('NPK-24', 'Lái đò già', 'nam', 'gia', 'ngu_dan', 'nón rộng vành, sào tre'),
    ('NPK-25', 'Võ sư tàn phế', 'nam', 'gia', 'vo_si', 'chống nạng gỗ, tay áo trống một bên'),
    ('NPK-26', 'Học trò viễn hành', 'nam', 'lon', 'thu_sinh', 'bọc sách, giày cỏ, ống tre đựng bút'),
    ('NPK-27', 'Hiệp sĩ hào sảng', 'nam', 'lon', 'hiep_khach', 'áo xanh gọn, kiếm đẹp, nụ cười dễ gần'),
    ('NPK-28', 'Người mang tin bị truy đuổi', 'nam', 'lon', 'luu_dan', 'áo ướt, mắt hoảng, túi thư giấu trong áo'),
    ('NPK-29', 'Người mẹ già đợi con', 'nu', 'gia', 'dan_thuong', 'khăn nâu, ngồi ở cổng làng'),
    ('NPK-30', 'Nông phu cao tuổi', 'nam', 'gia', 'nong_dan', 'áo nâu vá, tay chai, bước chậm'),
    ('NPK-31', 'Thiếu phụ góa', 'nu', 'lon', 'dan_thuong', 'áo trắng giản dị, dải khăn tang'),
    ('NPK-33', 'Kẻ truy đuổi tự xưng chính nghĩa', 'nam', 'lon', 'bo_khoai', 'giáp nhẹ, lệnh bài, giọng chắc chắn'),
    ('NPK-34', 'Ẩn sĩ xem sao', 'nam', 'gia', 'ky_nhan', 'áo cũ, cuộn giấy sao, mắt như người thức nhiều đêm'),
]
NPCS = {x[0] for x in NPC}

# ---------- helpers ----------
def hoi(cs, p): return {'loai': 'hoi', 'chi_so': cs, 'ti_le': p}
def thuong_the(ng): return {'loai': 'giam_thuong_the', 'ngay': ng}
def vv(cs, p): return {'loai': 'tang_vinh_vien', 'chi_so': cs, 'ti_le': p}
def buff(cs, p, ng): return {'loai': 'buff', 'chi_so': cs, 'ti_le': p, 'ngay': ng}
def debuff(cs, p, ng): return {'loai': 'debuff', 'chi_so': cs, 'ti_le': -p, 'ngay': ng}
def tru(cs, p): return {'loai': 'tru', 'chi_so': cs, 'ti_le': p}          # chỉ trừ chỉ số hồi phục dễ (khi_huyet / noi_cong / the_luc / tam_luc), không chết
def nlieu(nhom, dai, so=1): return {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': dai, 'so': so}     # random trong nhóm + dải
def nlieu_c(ten, so=1): return {'loai': 'nguyen_lieu_cu_the', 'id': nl(ten), 'so': so}
def vat(i, so=1): return {'loai': 'vat_pham', 'id': i, 'so': so}
def hc(c, d=1): return {'loai': 'hao_cam', 'doi_tuong': c, 'diem': d}
def tchat(nghe, d): return {'loai': 'tu_chat', 'nghe': nghe, 'diem': d}
def bac(he): return {'loai': 'bac_theo_dai', 'he_so': he}
def tin(x): return {'loai': 'tiet_lo_tin', 'noi_dung': x}
def hoc_ct(i): assert i in CT, i; return {'loai': 'hoc_cong_thuc', 'id': i}
def than_cong(i): assert i in TCONG, i; return {'loai': 'hoc_than_cong', 'id': i}
def thu_cuoi(i): assert i in TCUOI, i; return {'loai': 'thu_cuoi', 'id': i}
def nhan(i): assert i in NHAN, i; return {'loai': 'nhan_tru_vat', 'id': i}
def tt(bac): return {'loai': 'thuong_tich', 'bac': bac}          # 'bi_thuong' | 'trong_thuong' (36 §3.1), không đại thương, không chết
def mv(muc): return {'loai': 'mat_vat', 'muc': muc}              # mất 1 vật ngẫu nhiên trong túi: 'thap' | 'vua' | 'cao'
def pk(kho): return {'loai': 'phuc_kich', 'do_kho': kho}         # vào trận bắt buộc với thực thể nhiệm vụ
def mat_an(): return {'loai': 'mat_an_than'}
def da(ma, mo=''): return {'loai': 'dau_an', 'ma': ma, 'mo_ta': mo}   # dấu ấn đạo đức / lựa chọn, để sự kiện sau nhắc lại (41 §11)
def tag(t, ng=None): return {'loai': 'tag', 'tag': t, 'ngay': ng}

KH = {'vao_khu': 'khi vào khu', 'moi_ngay': 'mỗi ngày ở trong khu', 'sau_tran': 'sau một trận', 'duong_di': 'khi đang đi đường giữa hai nơi', 'dang_bi_thuong': 'đang có thương thế'}
# khu: dia_tang T1-T4/KDB; loai_nut (Thành Trì / Sơn Môn Võ Phái / Căn Cứ Ngầm & Vùng Hoang Dã / Lãnh Địa Thế Gia); moi_truong; vung_yeu_thu; linh_vuc (loại thế lực z)
def khu(tang=None, nut=None, mt=None, vung=None, lv=None, qg=None):
    return {k: v for k, v in dict(dia_tang=tang, loai_nut=nut, moi_truong=mt, vung_yeu_thu=vung, linh_vuc=lv, quoc_gia=qg).items() if v}
HOANG = ['Căn Cứ Ngầm & Vùng Hoang Dã']; THANH = ['Thành Trì']; SON = ['Sơn Môn Võ Phái']; GIA = ['Lãnh Địa Thế Gia']
def cs(cs_, so, v, dv='ti_le'): return {'chi_so': cs_, 'so_sanh': so, 'gia_tri': v, 'don_vi': dv}   # chỉ số hiện tại / tối đa

L = []   # cơ duyên lặp lại
def lap(ten, nac, k, xs, mo_ta, ket_qua, kich='vao_khu', dk=None, npc=None, cd=3):
    assert npc is None or npc in NPCS, npc
    L.append({'id': 'KD-L%03d' % (len(L) + 1), 'loai': 'lap_lai', 'ten': ten, 'nac': nac, 'khu': k, 'xac_suat': xs, 'kich_hoat': kich, 'dieu_kien_chi_so': dk or [], 'mo_ta': mo_ta, 'npc': npc, 'cooldown_ngay': cd, 'ket_qua': ket_qua})
def co_dinh(*t): return {'kieu': 'co_dinh', 'thuong': list(t)}
def chon(*lc): return {'kieu': 'lua_chon', 'lua_chon': list(lc)}
def lcn(nhan_, p, thang, bai=None, kv=0.004, mo='' ): return {'nhan': nhan_, 'mo_ta': mo, 'xac_suat_co_so': p, 'he_so_khi_van': kv, 'neu_thang': thang, 'neu_bai': bai or []}
def an(nhan_, thuong=None, mo=''): return {'nhan': nhan_, 'mo_ta': mo, 'an_toan': True, 'thuong': thuong or []}

# --- A. Hồi phục / giúp đỡ khi yếu ---
lap('Thần thú đi qua', [5, 18], khu(vung=['*'], mt=['chiến trường', 'rừng', 'núi']), 0.04, 'Một con thần thú sáng như ngọc lướt qua, hơi thở của nó khiến vết thương khép lại.', co_dinh(hoi('khi_huyet', 0.6), thuong_the(1)), 'sau_tran', [cs('khi_huyet', '<', 0.3)])
lap('Suối linh trong rừng', [1, 11], khu(mt=['rừng', 'núi']), 0.06, 'Tiếng nước róc rách dẫn bạn tới một con suối trong vắt, uống vào thấy nhẹ cả người.', co_dinh(hoi('khi_huyet', 0.4), hoi('noi_cong', 0.4)), 'vao_khu', [cs('khi_huyet', '<', 0.5)])
lap('Lão thợ săn băng bó', [1, 6], khu(tang=['T4', 'T3'], mt=['rừng', 'núi']), 0.08, 'Một thợ săn già đi ngang, nhìn vết thương của bạn rồi lặng lẽ băng bó.', co_dinh(hoi('khi_huyet', 0.5)), 'vao_khu', [cs('khi_huyet', '<', 0.4)], 'NPK-14')
lap('Nước thanh tâm của sư lão', [3, 14], khu(lv=['phat_mon']), 0.06, 'Một vị sư già mời bạn bát nước trong, nói rằng nước này rửa được mỏi mệt của tâm.', co_dinh(hoi('tam_luc', 0.6)), 'vao_khu', [cs('tam_luc', '<', 0.3)], 'NPK-06')
lap('Đạo đồng đưa đan hạ', [3, 14], khu(lv=['dao_mon']), 0.06, 'Một đạo đồng chạy tới, nhét vào tay bạn một viên đan nhỏ vì trông bạn kiệt sức.', co_dinh(hoi('noi_cong', 0.5)), 'vao_khu', [cs('noi_cong', '<', 0.2)])
lap('Mưa xuân thấm đất', [1, 18], khu(mt=['rừng', 'núi', 'đồng bằng', 'bờ sông']), 0.05, 'Cơn mưa nhẹ kéo đến, hơi mát làm cơ thể tỉnh táo trở lại.', co_dinh(hoi('the_luc', 0.6)), 'moi_ngay', [cs('the_luc', '<', 0.3)])
lap('Bà bán trà mời nghỉ chân', [1, 7], khu(tang=['T4', 'T3']), 0.1, 'Một bà lão ngồi bên quán trà nhỏ vẫy gọi, không lấy tiền.', co_dinh(hoi('the_luc', 0.5), hc('khu_vuc', 1)), 'vao_khu', [cs('the_luc', '<', 0.5)], 'NPK-03')
lap('Cây thuốc dại ven đường', [1, 8], khu(mt=['đồng bằng', 'rừng', 'núi']), 0.07, 'Một cây lá xanh nhỏ mọc bên đường, bạn nhận ra nó chữa được vết thương cũ.', co_dinh(thuong_the(1)), 'duong_di', [cs('co_thuong_the', '==', 1, 'co')])
lap('Chim ưng dẫn đường tới hang trú', [4, 12], khu(mt=['núi', 'đồi']), 0.04, 'Một con ưng cứ bay vòng quanh rồi đáp trước một cái hang kín gió; nghỉ ở đó, thương thế dịu hẳn.', co_dinh(thuong_the(2), hoi('khi_huyet', 0.3)), 'dang_bi_thuong', [cs('co_thuong_the', '==', 1, 'co')])
lap('Thương nhân tặng thuốc cầm máu', [1, 6], khu(), 0.08, 'Một đoàn thương nhân nhìn bạn bị thương, đưa cho bạn vài gói thuốc cầm máu.', co_dinh(vat('IT-001', 2)), 'duong_di', [cs('khi_huyet', '<', 0.5)], 'NPK-08')
lap('Thầy thuốc dạo chẩn mạch', [1, 11], khu(tang=['T3', 'T4']), 0.05, 'Một thầy thuốc dạo nắm cổ tay bạn xem mạch, châm hai kim rồi bỏ đi, không đòi tiền.', co_dinh(thuong_the(1), hoi('khi_huyet', 0.3)), 'vao_khu', [cs('co_thuong_the', '==', 1, 'co')], 'NPK-02')
lap('Mới thoát chết, được người cứu', [1, 18], khu(), 0.12, 'Khi gục xuống sau trận đánh, có người lạ kéo bạn vào chỗ khuất và để lại một chiếc bình thuốc.', co_dinh(thuong_the(3), hoi('khi_huyet', 0.5)), 'sau_tran', [cs('co_dai_thuong', '==', 1, 'co')], cd=14)

# --- B. Buff ngắn hạn ---
lap('Gió thuận', [1, 18], khu(), 0.06, 'Gió đổi chiều thổi sau lưng, bước chân bỗng nhẹ.', co_dinh(buff('toc_do', 0.05, 1)), 'duong_di')
lap('Ráng chiều linh khí', [5, 11], khu(mt=['núi', 'đỉnh núi']), 0.04, 'Ráng chiều nhuộm đỉnh núi, linh khí như đọng lại thành giọt trong không khí.', co_dinh(buff('noi_cong', 0.08, 2)))
lap('Vết kiếm trên đá', [3, 12], khu(nut=SON), 0.04, 'Trên vách đá có một vết kiếm cũ; nhìn lâu, bạn thấy mình hiểu thêm một chút về chiêu cuối.', co_dinh(buff('hoi_tam', 0.06, 3)))
lap('Hạc bay qua, tâm tĩnh', [1, 18], khu(mt=['hồ', 'núi', 'rừng', 'bờ sông']), 0.05, 'Một đàn hạc bay qua mặt hồ, tâm bạn bỗng tĩnh lặng.', co_dinh(buff('thuc_hai', 0.05, 2)))
lap('Thác nước rửa tâm', [2, 11], khu(mt=['núi', 'rừng']), 0.04, 'Bạn đứng dưới thác nước một lúc, nghe nước đập vào đá mà thấy lòng nhẹ.', co_dinh(buff('phong_ngu', 0.06, 2)))
lap('Tiếng đàn từ xa', [1, 18], khu(), 0.04, 'Từ xa vọng lại tiếng đàn, bạn dừng chân nghe hết một khúc.', co_dinh(buff('tam_luc', 0.06, 2)), 'vao_khu', None, 'NPK-19')
lap('Lửa trại, thịt nướng chia nhau', [1, 8], khu(mt=['rừng', 'núi', 'đường']), 0.07, 'Người lạ bên đống lửa gọi bạn lại ăn chung, không hỏi tên.', co_dinh(buff('khi_huyet', 0.05, 1), hoi('the_luc', 0.3)), 'duong_di', None, 'NPK-14')
lap('Sương mù linh đảo', [4, 13], khu(mt=['biển', 'đảo', 'sông']), 0.04, 'Sương mù giăng lên, bạn nghe thấy cả tiếng hơi thở của chính mình; bước đi nhẹ như không.', co_dinh(buff('ne_tranh', 0.08, 2)))
lap('Sau thắng trận huyết nhiệt', [1, 18], khu(), 0.1, 'Máu còn nóng sau chiến thắng, tay chân như vừa thức dậy.', co_dinh(buff('tan_cong', 0.05, 1)), 'sau_tran', [cs('thang_tran_manh_hon', '==', 1, 'co')], cd=2)
lap('Trăng tròn linh khí thịnh', [3, 15], khu(mt=['núi', 'rừng', 'hồ']), 0.05, 'Đêm trăng tròn, linh khí dày hơn thường lệ; thiền một canh giờ cũng đủ.', co_dinh(buff('noi_cong', 0.06, 2), hoi('noi_cong', 0.3)), 'moi_ngay')
lap('Sét đánh gần', [5, 14], khu(mt=['núi', 'đồng bằng']), 0.02, 'Một tia sét đánh xuống cách vài bước, tóc dựng lên; da thịt ran ran.', co_dinh(buff('toc_do', 0.08, 1), debuff('phong_ngu', 0.05, 1)))

# --- C. Tăng vĩnh viễn nhỏ (có trần tổng, xem doc 41 §4) ---
lap('Khoáng thạch lộ thiên', [1, 6], khu(tang=['T4'], nut=HOANG), 0.02, 'Một mảnh khoáng đen nằm lộ trên đất; cầm nó tập quyền một buổi, tay chắc hơn.', co_dinh(vv('tan_cong', 0.003)), 'moi_ngay', None, None, 10)
lap('Đá chạm sấm sét', [8, 15], khu(mt=['núi', 'vực'], nut=HOANG), 0.015, 'Một phiến đá cháy sạm vì sét cổ, hơi lạnh chạy dọc cánh tay khi bạn chạm vào.', co_dinh(vv('noi_cong', 0.004)), 'moi_ngay', None, None, 10)
lap('Ngộ ra khi nhìn thác', [4, 14], khu(mt=['núi']), 0.015, 'Nhìn dòng nước đổ, bạn bỗng nghĩ ra cách dùng thần đúng chỗ hơn.', co_dinh(vv('thuc_hai', 0.004)), 'moi_ngay', None, None, 10)
lap('Rèn thể bên suối băng', [3, 12], khu(mt=['tuyết', 'núi']), 0.02, 'Nước suối lạnh buốt; ngâm mình một lúc, da thịt săn lại.', co_dinh(vv('phong_ngu', 0.004), debuff('toc_do', 0.05, 1)), 'moi_ngay', None, None, 10)
lap('Theo bước hươu rừng', [1, 7], khu(mt=['rừng']), 0.025, 'Bạn đuổi theo một con hươu qua khe rừng và học được cách đặt chân.', co_dinh(vv('toc_do', 0.004)), 'moi_ngay', None, None, 10)
lap('Mắt ưng bổ nhào', [2, 9], khu(mt=['núi', 'vách đá']), 0.025, 'Con ưng lao xuống bắt mồi; bạn nhìn theo, thấy rõ từng chuyển động nhỏ.', co_dinh(vv('chinh_xac', 0.004)), 'moi_ngay', None, None, 10)
lap('Đứng trụ giữa bão cát', [3, 12], khu(mt=['sa mạc']), 0.02, 'Bão cát ập tới, bạn hạ trụ chờ nó qua; sau cơn bão, đôi chân vững hơn.', co_dinh(vv('the_luc', 0.005), tru('the_luc', 0.2)), 'moi_ngay', None, None, 10)
lap('Sao băng', [1, 18], khu(), 0.01, 'Một vệt sao băng sáng rực xẹt qua bầu trời đêm, bạn đứng nhìn tới khi nó tắt.', co_dinh(vv('khi_huyet', 0.003)), 'moi_ngay', None, None, 20)

# --- D. Kì ngộ lựa chọn (khí vận): thắng thưởng, bại trừ chỉ số dễ hồi hoặc debuff có hạn ---
lap('Rương cổ bên đường', [1, 12], khu(), 0.04, 'Một chiếc rương cũ nằm trơ trọi giữa lối đi, ổ khóa đã gỉ.', chon(
    lcn('Mở ra', 0.5, [nlieu('khoang', 2, 1)], [tru('khi_huyet', 0.2), debuff('ne_tranh', 0.1, 2)], mo='có thể có bẫy'), an('Bỏ qua')), 'duong_di')
lap('Hồ nước kỳ lạ', [4, 14], khu(mt=['hồ', 'núi']), 0.03, 'Mặt hồ phản chiếu ánh sáng bảy màu, hơi nước lạnh mà dịu.', chon(
    lcn('Uống thử', 0.5, [hoi('noi_cong', 0.8), buff('tam_luc', 0.06, 2)], [tru('the_luc', 0.3), debuff('toc_do', 0.08, 2)]),
    an('Rửa mặt', [hoi('the_luc', 0.2)])))
lap('Quả đỏ lạ', [1, 9], khu(mt=['rừng', 'núi']), 0.04, 'Trên cành là chùm quả đỏ bóng mà bạn chưa từng thấy.', chon(
    lcn('Ăn thử', 0.5, [buff('khi_huyet', 0.1, 3)], [debuff('tam_luc', 0.1, 2), tru('khi_huyet', 0.1)]), an('Hái mang về', [bac(0.01)])))
lap('Ông lão đánh cờ thách đấu', [2, 13], khu(tang=['T3', 'T2']), 0.03, 'Ông lão giữa quán trà chỉ bàn cờ: "Ván nào cũng được, thắng thì có quà."', chon(
    lcn('Đánh một ván', 0.4, [nlieu('duoc_lieu', 2, 1), vv('thuc_hai', 0.003)], [tru('tam_luc', 0.3)], kv=0.005), an('Cười xòa bỏ đi')), 'vao_khu', None, 'NPK-13')
lap('Tượng đá lạ', [3, 12], khu(mt=['rừng', 'núi', 'hang']), 0.03, 'Một pho tượng đá không rõ thần nào, rêu phủ nửa mặt.', chon(
    lcn('Quỳ lạy', 0.55, [buff('hoi_tam', 0.06, 3)], [debuff('chinh_xac', 0.08, 2)]), lcn('Đập vỡ xem bên trong', 0.35, [nlieu('khoang', 3, 1)], [tru('khi_huyet', 0.2), debuff('phong_ngu', 0.08, 2)]), an('Đi qua')))
lap('Hang tối', [3, 12], khu(mt=['hang', 'núi']), 0.04, 'Cửa hang sâu hoắm, gió lạnh từ trong thổi ra có mùi đất ẩm lẫn mùi gì đó lạ.', chon(
    lcn('Vào thăm dò', 0.5, [nlieu('khoang', 2, 2)], [tru('khi_huyet', 0.25), tru('the_luc', 0.2)]), an('Đứng ngoài')))
lap('Cầu gỗ mục', [1, 8], khu(mt=['sông', 'khe núi']), 0.04, 'Chiếc cầu gỗ mục lung lay giữa hai bờ.', chon(
    lcn('Đi qua', 0.6, [nlieu('duoc_lieu', 1, 2)], [tru('khi_huyet', 0.15), tru('the_luc', 0.15)], mo='bờ bên kia có thứ lạ'), an('Đi vòng')), 'duong_di')
lap('Chim nói tiếng người', [1, 9], khu(mt=['rừng', 'làng']), 0.03, 'Một con chim lông sặc sỡ cứ nhảy theo và gọi tên bạn.', chon(
    lcn('Lắng nghe', 0.5, [buff('hoi_tam', 0.05, 2), tin('Một địa điểm đáng đi gần đây')], [debuff('chinh_xac', 0.06, 2)]), an('Phớt lờ')))
lap('Lá bùa dán trên cây', [2, 11], khu(mt=['rừng', 'hang', 'núi']), 0.03, 'Một mảnh giấy đỏ dán trên thân cây cổ thụ, nét mực đã mờ.', chon(
    lcn('Gỡ xuống', 0.4, [nlieu('tai_dia_bao', 3, 1)], [debuff('tam_luc', 0.15, 3), tru('tam_luc', 0.3)]), an('Để nguyên')))
lap('Tảng băng trôi có vật lạ', [4, 12], khu(mt=['tuyết', 'sông băng']), 0.02, 'Trong tảng băng trôi có bóng thứ gì đó xanh thẫm.', chon(
    lcn('Đập băng lấy', 0.45, [nlieu('khoang', 3, 1), buff('phong_ngu', 0.05, 2)], [tru('khi_huyet', 0.2), tru('the_luc', 0.3)]), an('Nhìn thôi')))
lap('Giếng cổ nghi ngút hắc khí', [5, 14], khu(lv=['ma_giao_sat_thu'], nut=HOANG), 0.02, 'Miệng giếng nghi ngút khói đen; dưới đáy có ánh gì đó lập lòe.', chon(
    lcn('Thả người xuống', 0.4, [nlieu('tai_dia_bao', 4, 1)], [tru('khi_huyet', 0.3), debuff('tam_luc', 0.15, 3)], kv=0.005), an('Đậy nắp, đi')))
lap('Bóng người ném thử', [4, 14], khu(mt=['đường', 'rừng']), 0.03, 'Từ bóng cây, một người ném về phía bạn một vật dài, rồi biến mất.', chon(
    lcn('Đón lấy', 0.5, [buff('tan_cong', 0.08, 2)], [debuff('phong_ngu', 0.08, 2)]), an('Né sang bên')), 'duong_di', None, 'NPK-15')
lap('Cổ thụ ngàn năm treo quả', [5, 15], khu(mt=['rừng', 'núi']), 0.02, 'Cây cổ thụ cao ngất, trên ngọn treo vài quả vàng nhạt tỏa mùi thơm.', chon(
    lcn('Leo hái', 0.45, [nlieu('duoc_lieu', 4, 1), hoi('noi_cong', 0.5)], [tru('khi_huyet', 0.2), tru('the_luc', 0.3)]), an('Ngắm rồi đi')))

# --- E. NPC thoáng qua (không nhân quả) ---
lap('Kiếm khách lạ chỉ điểm một chiêu', [2, 14], khu(), 0.03, 'Một kiếm khách đi ngang nhìn bạn luyện, buột miệng chỉ cho một chỗ sai rồi đi.', co_dinh(buff('tan_cong', 0.08, 3)), 'vao_khu', None, 'NPK-04')
lap('Ăn mày xin cơm', [1, 9], khu(tang=['T3', 'T2', 'T4']), 0.06, 'Một lão ăn mày chìa bát ra, ánh mắt không giống người đói.', chon(
    lcn('Cho một bữa', 0.35, [vv('thuc_hai', 0.004), hc('khu_vuc', 1)], [], mo='hóa ra là cao nhân'), an('Đưa ít tiền lẻ', [hc('khu_vuc', 1)]), an('Làm lơ')), 'vao_khu', None, 'NPK-01')
lap('Đạo sĩ bói quẻ', [2, 14], khu(tang=['T3', 'T4']), 0.04, 'Đạo sĩ giữa chợ vẫy bạn: "Xem một quẻ không?"', chon(
    lcn('Gieo một quẻ', 0.5, [buff('hoi_tam', 0.06, 3)], [debuff('thuc_hai', 0.06, 2)]), an('Từ chối')), 'vao_khu', None, 'NPK-05')
lap('Thương nhân lạc đường', [1, 8], khu(), 0.05, 'Một thương nhân hỏi đường, dáng vẻ vội vã.', chon(
    an('Chỉ đường', [bac(0.02), hc('khu_vuc', 1)]), lcn('Dẫn tới tận nơi', 0.6, [nlieu('duoc_lieu', 2, 1), bac(0.04)], [tru('the_luc', 0.2)])), 'duong_di', None, 'NPK-08')
lap('Câu cá cùng ngư ông', [1, 12], khu(mt=['hồ', 'sông', 'biển']), 0.04, 'Một ông lão ngồi câu, vỗ vỗ chỗ trống bên cạnh.', co_dinh(buff('tam_luc', 0.06, 2), hoi('tam_luc', 0.3)), 'vao_khu', None, 'NPK-10')
lap('Tiều phu hỏi đường', [1, 5], khu(mt=['rừng']), 0.05, 'Người đốn củi hỏi bạn đường ra chợ, rồi tặng bạn bó củi khô.', co_dinh(hc('khu_vuc', 1), hoi('the_luc', 0.2)), 'duong_di', None, 'NPK-09')
lap('Thợ rèn già dạy mẹo', [3, 12], khu(tang=['T3', 'T2', 'T4']), 0.03, 'Ông thợ rèn nhìn bạn cầm búa vụng về, bật cười rồi chỉnh tay cho bạn.', co_dinh(tchat('ren_duc', 1)), 'vao_khu', None, 'NPK-12', 20)
lap('Đan sư du phương cho nếm mẫu', [3, 12], khu(tang=['T3', 'T2'], lv=['dan_duoc']), 0.03, 'Một đan sư du phương mời bạn thử mùi một mẻ đan thất bại để học chỗ sai.', co_dinh(tchat('dan', 1)), 'vao_khu', None, 'NPK-02', 20)
lap('Thiếu nữ hái thuốc chỉ chỗ', [1, 8], khu(mt=['rừng', 'núi']), 0.05, 'Cô gái hái thuốc chỉ cho bạn một bãi thảo dược ít người biết.', co_dinh(nlieu('duoc_lieu', 1, 2)), 'vao_khu', None, 'NPK-11')
lap('Võ sĩ bị thương nhờ giúp', [3, 12], khu(), 0.03, 'Một võ sĩ ngồi bên đường, ôm cánh tay nhuốm máu.', chon(
    an('Băng giúp (tốn thể lực)', [tru('the_luc', 0.15), hc('khu_vuc', 1), buff('toc_do', 0.04, 2)]), an('Cho thuốc', [vat('IT-001', 1), hc('khu_vuc', 1)]), an('Đi qua')), 'duong_di', None, 'NPK-18')
lap('Bà lão bán rau đưa quả', [1, 6], khu(tang=['T4', 'T3']), 0.05, 'Bà lão dúi vào tay bạn mấy quả mơ chín: "Ăn cho khỏe."', co_dinh(hoi('the_luc', 0.3), hc('khu_vuc', 1)), 'vao_khu', None, 'NPK-03')

# --- F. Theo loại thế lực z ---
lap('Kẻ lạ nhét vật trong chợ', [3, 14], khu(lv=['ma_giao_sat_thu']), 0.03, 'Một người lướt qua, nhét vào tay bạn một vật nhỏ.', chon(
    lcn('Giữ lại xem', 0.4, [nlieu('khoang', 3, 1)], [debuff('tam_luc', 0.1, 2)]), an('Vứt đi')), 'vao_khu', None, 'NPK-15')
lap('Nghe kinh buổi tối', [1, 14], khu(lv=['phat_mon']), 0.05, 'Tiếng tụng kinh buổi tối vọng ra từ chùa; bạn dừng lại nghe.', co_dinh(buff('thuc_hai', 0.05, 2)))
lap('Xem đạo sĩ luyện kiếm buổi sớm', [3, 14], khu(lv=['dao_mon', 'kiem_dao_phai']), 0.04, 'Buổi sớm có người luyện kiếm trên sân; bạn đứng ngoài nhìn một lúc.', co_dinh(buff('chinh_xac', 0.06, 2)))
lap('Dược sư mời thử thuốc', [5, 14], khu(lv=['dan_duoc']), 0.03, 'Một dược sư trẻ giới thiệu mẻ thuốc mới, cần người thử.', chon(
    lcn('Uống thử', 0.55, [buff('noi_cong', 0.12, 3), hoi('noi_cong', 0.5)], [debuff('noi_cong', 0.1, 3), tru('khi_huyet', 0.15)]), an('Từ chối')))
lap('Bổ đầu nghi ngờ nhầm', [1, 10], khu(lv=['quan_phu'], tang=['T3', 'T2']), 0.03, 'Một bổ đầu chặn bạn lại hỏi han vì trông bạn hơi khả nghi.', chon(
    an('Giải thích điềm tĩnh', [hc('khu_vuc', 1)]), lcn('Nói khéo cho qua', 0.5, [hc('khu_vuc', 2)], [debuff('tam_luc', 0.05, 1)])))
lap('Đi nhờ thuyền hải tặc', [3, 11], khu(lv=['hai_tac_thuy_phi'], mt=['sông', 'biển']), 0.03, 'Một thuyền buồm rách cắm cờ lạ thả neo, người lái thuyền vẫy bạn lên.', co_dinh(buff('toc_do', 0.06, 2), hoi('the_luc', 0.4)), 'duong_di')
lap('Tiêu cục chia rượu', [2, 11], khu(lv=['tieu_cuc']), 0.04, 'Đoàn tiêu sư dừng nghỉ, một người rót cho bạn bát rượu đầy.', co_dinh(buff('khi_huyet', 0.06, 1), hoi('the_luc', 0.4)), 'duong_di')
lap('Cái bang kể tin vặt', [1, 10], khu(lv=['khat_cai_bang']), 0.05, 'Mấy tên ăn mày ngồi bệt kể tin tức cho bạn nghe, đổi bằng nửa chiếc bánh.', co_dinh(tin('Một tin đồn về nhân vật hoặc nơi gần đây')), 'vao_khu', None, 'NPK-01')
lap('Thổ phỉ chặn đường', [1, 10], khu(lv=['tho_phi']), 0.04, 'Vài người cầm gậy chắn ngang đường.', chon(
    lcn('Quát lui', 0.45, [buff('tan_cong', 0.05, 1)], [tru('khi_huyet', 0.2)], kv=0.005), an('Đi vòng')), 'duong_di')
lap('Cơ quan tự phát', [4, 13], khu(lv=['co_quan']), 0.03, 'Dưới chân có tiếng lách cách, một mũi tên gỗ sắp bắn tới.', chon(
    lcn('Lách người', 0.5, [vv('ne_tranh', 0.004)], [tru('khi_huyet', 0.2)]), an('Lùi lại', [])))
lap('Thú nhỏ theo bước chân', [2, 9], khu(lv=['ngu_thu']), 0.04, 'Một con thú nhỏ lẽo đẽo theo bạn hết chặng đường, rồi quay về rừng.', co_dinh(buff('toc_do', 0.05, 2)))
lap('Cổ trùng đậu vai', [4, 13], khu(lv=['doc_co_vu']), 0.03, 'Một con cổ trùng bé xíu đậu lên vai bạn, cánh lấp lánh.', chon(
    lcn('Để yên', 0.5, [buff('thuc_hai', 0.05, 3)], [debuff('khi_huyet', 0.06, 2), tru('khi_huyet', 0.1)]), an('Phủi đi')))
lap('Lò rèn bỏ lửa', [3, 12], khu(lv=['ren_binh_khi']), 0.03, 'Lò rèn không người, than còn hồng; một mẻ sắt thô nằm bên đe.', co_dinh(tchat('ren_duc', 1)), 'vao_khu', None, 'NPK-12', 20)

# --- G. Nghịch cảnh sau thua ---
lap('Bị bỏ lại giữa đường', [1, 12], khu(), 0.1, 'Bạn thua trận, nằm lại bên đường; ai đó đi qua nhìn rồi chỉ đưa cho bạn một bình nước.', co_dinh(hoi('the_luc', 0.4)), 'sau_tran', [cs('thua_tran', '==', 1, 'co')], cd=5)
lap('Cơn bão cát che mắt', [3, 12], khu(mt=['sa mạc']), 0.04, 'Bão cát cuốn lên, bạn phải nằm rạp xuống chờ; qua cơn bão, người rã rời nhưng vẫn nguyên vẹn.', chon(
    lcn('Tìm chỗ trú', 0.55, [hoi('the_luc', 0.3)], [tru('the_luc', 0.3), debuff('chinh_xac', 0.05, 1)]), an('Nằm yên tại chỗ', [tru('the_luc', 0.1)])), 'duong_di')

# ---------- cơ duyên KHÔNG lặp lại ----------
N = []
def chain(ten, nac, k, xs, dk, mo_ta, buoc, thuong, nhanh=None, kich='vao_khu', ghi=''):
    N.append({'id': 'KD-N%02d' % (len(N) + 1), 'loai': 'khong_lap_lai', 'ten': ten, 'nac': nac, 'khu': k, 'xac_suat': xs, 'kich_hoat': kich, 'dieu_kien_chi_so': dk or [], 'mo_ta': mo_ta,
              'buoc': buoc, 'nhanh': nhanh or [], 'thuong_hoan_thanh': thuong, 'ghi_chu': ghi})
def vt(r=3, mt=''): return {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': r, 'tranh': 'cong_trinh_co_san', 'moi_truong': mt or None, 'bien_mat_khi': 'xong_buoc'}
def b(i, loai, mo, tiep, npc=None, vi=None, yc=None, thuong=None, **kw):
    assert npc is None or npc in NPCS, npc
    d = {'id': i, 'loai': loai, 'mo_ta': mo, 'npc': npc, 'vi_tri': vi, 'yeu_cau': yc, 'thuong_buoc': thuong or [], 'tiep': tiep}; d.update(kw); return d

chain('Lão ăn mày và bình rượu', [2, 7], khu(tang=['T3', 'T4']), 0.02, None,
      'Một lão ăn mày ngồi bên quán, bảo mình sắp chết khát, chỉ cần một ngụm rượu thuốc là đủ.',
      [b('S1', 'noi_chuyen', 'Nghe lão ăn mày kể: có thứ lão từng giấu, đổi lấy một bình rượu thuốc.', 'S2', 'NPK-01'),
       b('S2', 'nop_vat', 'Đưa Rượu Thuốc cho lão.', 'S3', 'NPK-01', yc={'vat_pham': nl('Rượu Thuốc'), 'so': 1}, thieu_vat_pham_nhanh='B1'),
       b('S3', 'den_vi_tri', 'Lão chỉ một gốc cây ngoài làng, dặn đào lên.', 'S4', None, vt(2, 'rừng')),
       b('S4', 'noi_chuyen', 'Dưới gốc cây là một cuộn quyền phổ rách; lão ăn mày đã đứng đó chờ, cười bí hiểm rồi biến mất.', None, 'NPK-01', thuong=[vv('tan_cong', 0.01)])],
      [vv('tan_cong', 0.01), nlieu('duoc_lieu', 2, 3), hc('khu_vuc', 3)],
      [{'id': 'B1', 'khi': 'S2_thieu_vat_pham', 'ten': 'Đi lấy rượu thuốc', 'mo_ta': 'Mua hoặc tìm Rượu Thuốc rồi quay lại.', 'buoc': [b('B1a', 'thu_thap', 'Có Rượu Thuốc trong túi (mua ở hiệu thuốc).', None, yc={'vat_pham': nl('Rượu Thuốc'), 'so': 1})], 'quay_ve': 'S2'}])

chain('Thầy thuốc trọng thương trong rừng', [4, 10], khu(tang=['T3', 'T4'], mt=['rừng', 'núi']), 0.015, [cs('khi_huyet', '>', 0.5)],
      'Bạn gặp một thầy thuốc già bị thương, nằm gục bên gùi thuốc.',
      [b('S1', 'noi_chuyen', 'Ông thều thào: cần một nắm Hoàng Tinh Thảo để cầm máu, mọc ở sườn núi gần đây.', 'S2', 'NPK-02'),
       b('S2', 'den_vi_tri', 'Tìm bãi thảo dược trên sườn núi.', 'S3', None, vt(3, 'núi')),
       b('S3', 'chien_dau', 'Một con thú dữ cũng nhắm tới bãi thuốc.', 'S4', None, yc={'thuc_the_nhiem_vu': 'yeu_thu', 'bac': 'theo_vung', 'so': 1}),
       b('S4', 'noi_chuyen', 'Mang thuốc về cho ông; ông tỉnh lại và nhận ra bạn đã cứu mạng mình.', None, 'NPK-02')],
      [hoc_ct('CT-D009'), tchat('dan', 3), hc('khu_vuc', 3)], None, ghi='Thưởng công thức Tục Đoạn Tán')

chain('Di cốt kiếm khách', [8, 14], khu(nut=SON, lv=['kiem_dao_phai', 'dao_mon']), 0.01, None,
      'Gần một sơn môn, bạn nghe người ta đồn có một kiếm khách chết trong khe núi, kiếm vẫn cắm nguyên.',
      [b('S1', 'den_vi_tri', 'Đến khe núi nơi tương truyền có di cốt.', 'S2', None, vt(5, 'núi')),
       b('S2', 'lua_chon', 'Trước di cốt có một thanh kiếm cắm xuống đá.', 'S3', yc={'lua_chon': [
           {'nhan': 'Chôn cất tử tế rồi mới động tay', 'thuong': [hc('khu_vuc', 2), buff('hoi_tam', 0.08, 5)]},
           {'nhan': 'Rút kiếm ngay', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.45, 'he_so_khi_van': 0.005}, 'neu_thang': [], 'neu_bai': [debuff('phong_ngu', 0.1, 5), tru('khi_huyet', 0.3)]}]}),
       b('S3', 'noi_chuyen', 'Hồn kiếm khách để lại một đoạn kiếm ý trước khi tan.', None)],
      [vv('hoi_tam', 0.01), nlieu('khoang', 4, 2)], None, ghi='Thưởng chọn: kiếm ý (buff dài) và khoáng')

chain('Linh thú mẹ bị thương', [10, 17], khu(vung=['VY-04', 'VY-09', 'VY-13', 'VY-20']), 0.008, None,
      'Giữa vùng núi hiểm, một linh thú to lớn nằm dưới đáy khe, quanh nó quấn bóng đen yêu khí.',
      [b('S1', 'den_vi_tri', 'Đi theo vết máu tới nơi linh thú nằm.', 'S2', None, vt(4, 'núi')),
       b('S2', 'chien_dau', 'Dọn đám yêu thú đang vây quanh nó.', 'S3', yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': 'kho'}),
       b('S3', 'lua_chon', 'Linh thú nhìn bạn: dùng nội công truyền cho nó hay để nó nằm yên?', 'S4', yc={'lua_chon': [
           {'nhan': 'Truyền nội công', 'thuong': [tru('noi_cong', 0.6)]}, {'nhan': 'Để nó nghỉ', 'thuong': []}]}),
       b('S4', 'cho', 'Chờ ba ngày; linh thú hồi sức, rồi cúi đầu tạ bạn.', None, thuong=[])],
      [thu_cuoi('TCU-08'), hc('khu_vuc', 2)], None, ghi='Thưởng Thúy Vũ Linh Hạc (thú cưỡi dải 4, sự kiện)')

chain('Cổ mộ tiền nhân', [8, 13], khu(tang=['T2', 'T1'], nut=THANH), 0.01, None,
      'Ngoại ô một thành lớn, mưa làm lộ ra một lối đá cũ. Người địa phương bảo đó là cổ mộ.',
      [b('S1', 'den_vi_tri', 'Tìm cửa mộ ngoài ngoại ô.', 'S2', None, vt(3, 'đồi')),
       b('S2', 'lua_chon', 'Cửa mộ có ba phiến đá khắc nhật, nguyệt, tinh. Chạm phiến nào?', 'S3', yc={'lua_chon': [
           {'nhan': 'Phiến nhật', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.5, 'he_so_khi_van': 0.005}, 'neu_thang': [], 'neu_bai': [tru('khi_huyet', 0.25)]},
           {'nhan': 'Phiến nguyệt', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.5, 'he_so_khi_van': 0.005}, 'neu_thang': [], 'neu_bai': [tru('tam_luc', 0.4)]},
           {'nhan': 'Phiến tinh', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.5, 'he_so_khi_van': 0.005}, 'neu_thang': [], 'neu_bai': [tru('the_luc', 0.4)]}]}),
       b('S3', 'chien_dau', 'Hộ mộ khôi lỗi bật dậy.', 'S4', None, yc={'thuc_the_nhiem_vu': 'khoi_loi', 'do_kho': 'vua'}),
       b('S4', 'lua_chon', 'Trong quan tài có hai vật: một nhẫn cũ và một thanh kiếm. Lấy một.', None, yc={'lua_chon': [
           {'nhan': 'Nhẫn cũ', 'thuong': [nhan('NH-3')]}, {'nhan': 'Kiếm cổ', 'thuong': [nlieu('khoang', 3, 3)]}]})],
      [nlieu('khoang', 3, 2)], [])

chain('Bản đồ kho báu của thương nhân', [5, 12], khu(), 0.012, None,
      'Một thương nhân hoảng hốt bán cho bạn nửa tấm bản đồ, nói nửa kia nằm trong tay kẻ khác.',
      [b('S1', 'noi_chuyen', 'Thương nhân muốn đổi nửa bản đồ lấy một món đáng giá.', 'S2', 'NPK-08'),
       b('S2', 'den_vi_tri', 'Dò theo nửa bản đồ, tới điểm đánh dấu thứ nhất.', 'S3', None, vt(4, 'đồi')),
       b('S3', 'lua_chon', 'Nơi đây có một người khác cũng cầm nửa bản đồ kia.', 'S4', yc={'lua_chon': [
           {'nhan': 'Chia đôi kho báu', 'thuong': [hc('khu_vuc', 1)]}, {'nhan': 'Cướp nửa bản đồ', 'ket_qua': 'vao_tran_nhiem_vu'}]}),
       b('S4', 'den_vi_tri', 'Đào kho báu ở điểm cuối.', None, None, vt(3, 'rừng'))],
      [nlieu('tai_dia_bao', 4, 1), bac(1.0)], None, ghi='Nhánh cướp: vào trận với thực thể nhiệm vụ (không nhân quả)')

chain('Đạo sĩ luận đạo', [6, 13], khu(lv=['dao_mon']), 0.01, None,
      'Một đạo sĩ già ngồi dưới cây, mời bạn đối đáp ba câu.',
      [b('S1', 'noi_chuyen', 'Câu hỏi thứ nhất về tâm tĩnh.', 'S2', 'NPK-05'),
       b('S2', 'lua_chon', 'Câu hỏi thứ hai: sức mạnh hay thanh tịnh?', 'S3', yc={'lua_chon': [
           {'nhan': 'Sức mạnh', 'thuong': [buff('tan_cong', 0.1, 3)]}, {'nhan': 'Thanh tịnh', 'thuong': [buff('thuc_hai', 0.1, 3)]}]}, npc='NPK-05'),
       b('S3', 'lua_chon', 'Câu hỏi thứ ba, kiểm tra khí vận.', None, yc={'lua_chon': [
           {'nhan': 'Trả lời bằng lòng mình', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.5, 'he_so_khi_van': 0.005}, 'neu_thang': [vv('thuc_hai', 0.015)], 'neu_bai': [debuff('thuc_hai', 0.1, 5)]}]}, npc='NPK-05')],
      [vv('thuc_hai', 0.01), than_cong('TC-10')], None, ghi='Thần công TC-10 Thái Hư Quan Thiên Kinh: thưởng hiếm; thực tế mức độ phụ thuộc yêu cầu tư chất (28)')

chain('Quan thanh liêm bị vu oan', [4, 11], khu(lv=['quan_phu'], tang=['T2', 'T3']), 0.01, None,
      'Một vị quan mặc thường phục đứng lặng trước phủ nha, bảo rằng mình bị người hại.',
      [b('S1', 'noi_chuyen', 'Quan nhờ tìm bằng chứng từ ba người trong thành.', 'S2', 'NPK-17'),
       b('S2', 'den_vi_tri', 'Tìm người làm chứng ở một nơi ngoài thành.', 'S3', None, vt(3, 'đồng bằng')),
       b('S3', 'chien_dau', 'Có kẻ muốn diệt khẩu người làm chứng.', 'S4', None, yc={'thuc_the_nhiem_vu': 'npc_truy_sat', 'do_kho': 'vua'}),
       b('S4', 'noi_chuyen', 'Đưa bằng chứng về; quan được rửa oan.', None, 'NPK-17')],
      [hc('quan_phu', 5), bac(1.5), vat('IT-001', 3)], None)

chain('Tàng kinh các ba câu hỏi', [3, 10], khu(lv=['phat_mon']), 0.01, None,
      'Một ni sư trông coi gác kinh hỏi bạn: nếu muốn xem, phải trả lời được ba câu.',
      [b('S1', 'noi_chuyen', 'Câu hỏi thứ nhất.', 'S2', 'NPK-07'),
       b('S2', 'lua_chon', 'Câu hỏi thứ hai: một tâm tưởng.', 'S3', 'NPK-07', yc={'lua_chon': [
           {'nhan': 'Từ bi', 'thuong': [hoi('tam_luc', 0.6)]}, {'nhan': 'Dứt khoát', 'thuong': [buff('hoi_tam', 0.06, 3)]}]}),
       b('S3', 'lua_chon', 'Câu thứ ba cần khí vận.', None, 'NPK-07', yc={'lua_chon': [
           {'nhan': 'Im lặng', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.55, 'he_so_khi_van': 0.004}, 'neu_thang': [vv('thuc_hai', 0.01)], 'neu_bai': [tru('tam_luc', 0.3)]}]})],
      [vv('thuc_hai', 0.008), nlieu('duoc_lieu', 3, 2)], None)

chain('Thợ rèn lão và mẻ thép đặc biệt', [5, 12], khu(tang=['T2', 'T3'], lv=['ren_binh_khi']), 0.01, None,
      'Một thợ rèn già bảo mình đã gần xong mẻ thép đời mình, chỉ thiếu một thứ.',
      [b('S1', 'noi_chuyen', 'Ông cần Thép Tinh và một mảnh khoáng hiếm.', 'S2', 'NPK-12'),
       b('S2', 'nop_vat', 'Đưa Thép Tinh và khoáng cho ông.', 'S3', 'NPK-12', yc={'vat_pham': nl('Thép Tinh'), 'so': 2}, thieu_vat_pham_nhanh='B1'),
       b('S3', 'cho', 'Chờ ông rèn ba ngày.', 'S4', 'NPK-12'),
       b('S4', 'noi_chuyen', 'Ông trao lại kết quả và dạy bạn cách giữ lửa.', None, 'NPK-12', thuong=[tchat('ren_duc', 4)])],
      [tchat('ren_duc', 3), hoc_ct('CT-R001')],
      [{'id': 'B1', 'khi': 'S2_thieu_vat_pham', 'ten': 'Đi tìm khoáng', 'mo_ta': 'Thu thập đủ khoáng rồi quay lại.', 'buoc': [b('B1a', 'thu_thap', 'Có đủ khoáng.', None, yc={'vat_pham': nl('Sắt Thô'), 'so': 2})], 'quay_ve': 'S2'}])

chain('Làng tị nạn trong núi', [3, 9], khu(mt=['núi', 'rừng'], nut=HOANG), 0.008, None,
      'Một nhóm dân tị nạn chạy loạn gặp bạn giữa đường, xin dẫn họ tới nơi an toàn.',
      [b('S1', 'noi_chuyen', 'Người dẫn đầu nói họ đang chạy khỏi nạn binh đao, xin đường.', 'S2', 'NPK-20'),
       b('S2', 'den_vi_tri', 'Dẫn họ qua một khe núi để tới nơi vắng.', 'S3', None, vt(5, 'núi')),
       b('S3', 'chien_dau', 'Có kẻ truy đuổi theo họ.', 'S4', None, yc={'thuc_the_nhiem_vu': 'npc_truy_sat', 'do_kho': 'vua'}),
       b('S4', 'mo_khu', 'Dân tị nạn dựng làng ở đây: một khu mới (làng) hiện ra trên bản đồ. Khu đã được dự trữ từ đầu ván; sự kiện chỉ mở nó (60).', None, 'NPK-20', yc={'khu_do_su_kien': 'KS-KD-N11'})],
      [hc('khu_vuc', 5), nlieu('duoc_lieu', 2, 3), bac(0.8)], None, ghi='Khu do sự kiện sinh: chỗ dự trữ KS-KD-N11 (khu_do_su_kien.json) chọn vị trí lúc tạo ván, ẩn đến bước S4; dân làng là NPC thật sinh theo 33 §3')

chain('Thần công vô chủ: ba phép thử', [10, 17], khu(vung=['VY-04', 'VY-08', 'VY-09', 'VY-13']), 0.004, [cs('khi_huyet', '>', 0.7)],
      'Giữa vùng hiểm, một vách đá hiện chữ cổ: ba thử thách, thắng cả ba mới được lấy truyền thừa.',
      [b('S1', 'den_vi_tri', 'Đến vách đá cổ.', 'S2', None, vt(5, 'núi')),
       b('S2', 'chien_dau', 'Phép thử thứ nhất: đánh bại hộ pháp đá.', 'S3', None, yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': 'rat_kho'}),
       b('S3', 'lua_chon', 'Phép thử thứ hai: chịu đựng ba canh giờ nội thương trên đồ trận.', 'S4', yc={'lua_chon': [
           {'nhan': 'Chịu đựng', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.45, 'he_so_khi_van': 0.005}, 'neu_thang': [], 'neu_bai': [tru('noi_cong', 0.7), tru('khi_huyet', 0.4), debuff('tan_cong', 0.1, 7)]}]}),
       b('S4', 'lua_chon', 'Phép thử thứ ba: tâm ma. Ngươi muốn gì nhất?', None, yc={'lua_chon': [
           {'nhan': 'Sức mạnh', 'thuong': [than_cong('TC-14')]}, {'nhan': 'Bình tĩnh', 'thuong': [than_cong('TC-10')]}]})],
      [vv('thuc_hai', 0.02)], None, ghi='Thần công vô chủ (E3 nhu cầu gốc); chọn một trong hai truyền thừa. Khoá công pháp theo yêu cầu tư chất vẫn áp dụng.')

chain('Hồ ly thương nhân', [6, 14], khu(tang=['T2', 'T1']), 0.006, None,
      'Một thương nhân lạ chuyên bán đồ hiếm, ánh mắt như đã biết hết về bạn.',
      [b('S1', 'noi_chuyen', 'Hắn chào hàng ba món; hứa đổi mỗi món lấy một việc nhỏ.', 'S2', 'NPK-08'),
       b('S2', 'den_vi_tri', 'Mang một bức thư tới điểm hắn chỉ.', 'S3', None, vt(5, 'đường')),
       b('S3', 'noi_chuyen', 'Người nhận thư là một bóng người che mặt; họ đưa lại một hộp nhỏ.', 'S4', 'NPK-15'),
       b('S4', 'lua_chon', 'Mở hộp hay mang về đưa thương nhân?', None, yc={'lua_chon': [
           {'nhan': 'Mang về đưa', 'thuong': [nhan('NH-2')]}, {'nhan': 'Mở ra xem', 'kiem_tra_khi_van': {'xac_suat_co_so': 0.4, 'he_so_khi_van': 0.005}, 'neu_thang': [nlieu('tai_dia_bao', 4, 1)], 'neu_bai': [tru('khi_huyet', 0.3), debuff('tam_luc', 0.15, 5)]}]})],
      [bac(1.2)], None, ghi='Phần thưởng nhẫn trữ vật dải 2 (NH-2)')

chain('Chiếc rương gửi một đêm', [5, 13], khu(lv=['quan_phu'], tang=['T1']), 0.003, None,
      'Một người cưỡi ngựa cấp tốc dừng lại, xin bạn giữ dùm một chiếc rương trong một đêm.',
      [b('S1', 'noi_chuyen', 'Người lạ để rương lại, hứa quay lại sáng mai.', 'S2', 'NPK-04'),
       b('S2', 'cho', 'Một đêm trôi qua; có kẻ rình quanh chỗ trọ.', 'S3'),
       b('S3', 'chien_dau', 'Kẻ lạ cố cướp chiếc rương.', 'S4', None, yc={'thuc_the_nhiem_vu': 'npc_truy_sat', 'do_kho': 'kho'}),
       b('S4', 'noi_chuyen', 'Người cưỡi ngựa quay lại, ngạc nhiên vì rương còn nguyên.', None, 'NPK-04')],
      [thu_cuoi('TCU-05'), hc('quan_phu', 3)], None, ghi='Thưởng Thanh Phong Mã (thú cưỡi dải 3, qua sự kiện)')

exec(open(D + '/t163b_chuoi_them.py', encoding='utf-8').read())   # chuỗi bổ sung không gắn thế lực
exec(open(D + '/t163c_nhan_van.py', encoding='utf-8').read())     # tai ương, nhân văn, giá trị quan, hệ quả muộn

# ---- hậu xử lý: hại tăng theo cảnh giới / thưởng; chọn sai có chỉ số hỗ trợ; cảnh báo ----
HIEM = ('thu_cuoi', 'nhan_tru_vat', 'hoc_than_cong')
def _nang(opt, hi, hiem):
    bai = opt.get('neu_bai')
    if bai is None: return
    if hi >= 8 and not any(t['loai'] == 'mat_vat' for t in bai): bai.append(mv('thap' if hi < 15 else 'vua'))
    if hi >= 12 and not any(t['loai'] == 'thuong_tich' for t in bai): bai.append(tt('bi_thuong' if hi < 15 else 'trong_thuong'))
    if hiem and not any(t['loai'] == 'thuong_tich' for t in bai): bai.append(tt('bi_thuong'))
    if 'xac_suat_co_so' in opt or 'kiem_tra_khi_van' in opt: opt.setdefault('ho_tro', [{'chi_so': 'thuc_hai', 'he_so': 0.003}])
for x in L:
    if x['ket_qua']['kieu'] == 'lua_chon':
        for o in x['ket_qua']['lua_chon']:
            if 'neu_bai' in o: _nang(o, x['nac'][1], False)
for x in N:
    hiem = any(t['loai'] in HIEM for t in x['thuong_hoan_thanh']) or any(t['loai'] in HIEM for bb in x['buoc'] for o in ((bb.get('yeu_cau') or {}).get('lua_chon', [])) for t in o.get('thuong', []))
    for bb in x['buoc']:
        for o in ((bb.get('yeu_cau') or {}).get('lua_chon', [])):
            if 'kiem_tra_khi_van' in o:
                o2 = {'neu_bai': o['neu_bai'], 'kiem_tra_khi_van': o['kiem_tra_khi_van']}; _nang(o2, x['nac'][1], hiem); o['ho_tro'] = o2.get('ho_tro')
    if x['nac'][1] >= 12 or hiem: x['canh_bao'] = 'Nơi này khiến bạn lạnh gáy: sai một bước có thể phải trả giá nặng.'

for x in L + N: x['che_do_gan'] = 'dieu_kien'   # chốt lai 2026-11-20: cơ duyên chung chỉ cần thoả điều kiện, không gán nơi cố định

# ---------- kiểm ----------
assert len({x['id'] for x in L + N}) == len(L + N)
for x in L: assert not (x['xac_suat'] <= 0 or x['xac_suat'] > 0.15), x['id']
out = {'trang_thai': 'de_xuat_2026-11-20_chua_duyet', 'ghi_chu': 'Cơ duyên: lặp lại (KD-L) và không lặp lại (KD-N). Số tham khảo, bot test chỉnh. Kết quả lặp lại: hồi, buff, tăng vĩnh viễn nhỏ (có trần, doc 41), kì ngộ lựa chọn theo khí vận. Chuỗi: buoc + nhanh, vị trí sinh ngẫu nhiên gần, không trùng công trình có sẵn, biến mất khi xong bước.',
       'kich_hoat': KH, 'npc_khong_nhan_qua': [dict(id=a, ten=t, gioi=g, tuoi=tu, vai=v, trang_phuc=tp) for a, t, g, tu, v, tp in NPC],
       'lap_lai': L, 'khong_lap_lai': N}
json.dump(out, open(DL + '/co_duyen.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok: lặp lại', len(L), '| không lặp lại', len(N), '| npc không nhân quả', len(NPC))
