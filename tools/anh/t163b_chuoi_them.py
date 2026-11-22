# -*- coding: utf-8 -*-
"""t163b: 42 chuỗi cơ duyên KHÔNG lặp lại bổ sung (6 chuỗi mỗi nước), KHÔNG gắn thế lực thực trên bản đồ, KHÔNG đụng quan hệ thế lực.
Chạy qua exec trong t163_co_duyen.py (dùng chung các hàm helper)."""
CTALL = json.load(open(DL + '/cong_thuc.json', encoding='utf-8'))['cong_thuc']
CTN = {x['ten']: x['id'] for x in CTALL}
def hct(ten): assert ten in CTN, ten; return hoc_ct(CTN[ten])
def vk(binh_khi, dai):
    c = [x['id'] for x in CTALL if x['loai'] == 'vu_khi' and x['binh_khi'] == binh_khi and x['dai'] == dai]; assert c, (binh_khi, dai); return hoc_ct(c[0])
DAI = lambda n: 1 if n <= 4 else 2 if n <= 7 else 3 if n <= 11 else 4 if n <= 15 else 5

def build(steps, npc0):
    out, nhanh = [], []
    for i, st in enumerate(steps):
        sid = 'S%d' % (i + 1); nxt = ('S%d' % (i + 2)) if i + 1 < len(steps) else None; k = st[0]
        if k == 'nc': out.append(b(sid, 'noi_chuyen', st[1], nxt, st[2] if len(st) > 2 else npc0, thuong=st[3] if len(st) > 3 else None))
        elif k == 'dv': out.append(b(sid, 'den_vi_tri', st[1], nxt, None, vt(st[2], st[3] if len(st) > 3 else ''), thuong=st[4] if len(st) > 4 else None))
        elif k == 'cd': out.append(b(sid, 'chien_dau', st[1], nxt, None, yc={'thuc_the_nhiem_vu': st[3], 'do_kho': st[2]}, thuong=st[4] if len(st) > 4 else None))
        elif k == 'lc': out.append(b(sid, 'lua_chon', st[1], nxt, yc={'lua_chon': [{'nhan': n, 'thuong': t} for n, t in st[2]]}))
        elif k == 'lk': out.append(b(sid, 'lua_chon', st[1], nxt, yc={'lua_chon': [{'nhan': n, 'kiem_tra_khi_van': {'xac_suat_co_so': p, 'he_so_khi_van': 0.005}, 'neu_thang': w, 'neu_bai': l} for n, p, w, l in st[2]]}))
        elif k == 'nop':
            out.append(b(sid, 'nop_vat', st[1], nxt, st[2], yc={'vat_pham': nl(st[3]), 'so': st[4]}, thieu_vat_pham_nhanh='B%d' % (i + 1)))
            nhanh.append({'id': 'B%d' % (i + 1), 'khi': sid + '_thieu_vat_pham', 'ten': 'Đi lấy ' + st[3], 'mo_ta': 'Tìm hoặc mua đủ %s rồi quay lại.' % st[3],
                          'buoc': [b('B%da' % (i + 1), 'thu_thap', 'Có đủ %s trong túi.' % st[3], None, yc={'vat_pham': nl(st[3]), 'so': st[4]})], 'quay_ve': sid})
        elif k == 'cho': out.append(b(sid, 'cho', st[1], nxt, st[3] if len(st) > 3 else npc0, thoi_gian_ngay=st[2]))
        elif k == 'sk': out.append(b(sid, 'mo_khu', st[1], nxt, npc0, yc={'khu_do_su_kien': st[2] if len(st) > 2 else None}))
        else: raise ValueError(k)
    return out, nhanh

def them(qg, ten, nac, mt, xs, npc, mo_ta, steps, thuong, dk=None, tang=None, ghi=''):
    bu, nh = build(steps, npc)
    chain(ten, nac, khu(tang=tang, mt=mt, qg=[qg]), xs, dk, mo_ta, bu, thuong, nh, ghi='[không gắn thế lực] ' + ghi)

# ======================= ĐẠI DỰC (đồng bằng, kênh đào, trường thành, núi non, cổ thành) =======================
them('dai_chu', 'Tiếng sáo trên kênh đào', [1, 6], ['bờ sông', 'đồng bằng'], 0.02, 'NPK-24', 'Một lái đò già nói đêm nào cũng nghe tiếng sáo đứt quãng từ một chiếc thuyền không người.',
     [('nc', 'Lái đò kể chuyện chiếc thuyền ma trên kênh và nhờ bạn xem thử.'), ('dv', 'Đến bến nơi thuyền hay neo.', 3, 'bờ sông'),
      ('lk', 'Trên thuyền có cây sáo ngọc. Cầm lên?', [('Cầm cây sáo lên', 0.5, [buff('tam_luc', 0.08, 3)], [tru('tam_luc', 0.3)]), ('Đặt lại chỗ cũ', 0.0, [hc('khu_vuc', 1)], [])]),
      ('nc', 'Báo lại với lái đò; ông nói người chủ sáo là bạn cũ, đã đi từ nhiều năm.')], [vv('tam_luc', 0.006), nlieu('duoc_lieu', 1, 2), hc('khu_vuc', 2)])
them('dai_chu', 'Mảnh trường thành sập', [4, 9], ['núi', 'vách đá'], 0.015, 'NPK-18', 'Một võ sĩ bị thương nói đoạn thành cổ vừa sập, lộ ra một hầm tối.',
     [('nc', 'Võ sĩ nhờ lấy giúp một chiếc hộp ông để quên dưới hầm.'), ('dv', 'Đến đoạn thành sập.', 4, 'núi'), ('cd', 'Dọn đám dơi và rắn trong hầm.', 'de', 'yeu_thu'),
      ('lc', 'Trong hầm có chiếc hộp và một bó nến cũ. Lấy gì?', [('Chiếc hộp', [nlieu('khoang', 2, 2)]), ('Bó nến cổ (soi đường ra)', [buff('toc_do', 0.06, 3)])]),
      ('nc', 'Trả hộp cho võ sĩ; ông cảm kích.')], [tchat('ren_duc', 1), nlieu('khoang', 2, 2), hc('khu_vuc', 2)])
them('dai_chu', 'Học trò viễn hành', [2, 8], ['đường', 'đồng bằng'], 0.02, 'NPK-26', 'Một học trò đi thi bị lạc bọc sách, nhờ bạn đưa tới trạm kế.',
     [('nc', 'Học trò kể đã mất ba ngày; có một chỗ trọ nơi ông còn nhớ.'), ('dv', 'Dẫn học trò tới điểm nghỉ ven đường.', 5, 'đồng bằng'),
      ('cd', 'Có kẻ trộm bám theo định cướp bọc sách.', 'de', 'npc_truy_sat'), ('nc', 'Học trò tặng một quyển sách chép tay làm quà.')],
     [vv('thuc_hai', 0.006), tchat('dan', 1), hc('khu_vuc', 2)])
them('dai_chu', 'Cổ tháp chuông đồng', [8, 13], ['đồi', 'núi'], 0.01, 'NPK-06', 'Một sư thầy khất thực kể có chuông đồng cổ treo trên tháp bỏ hoang, đêm nào cũng rung dù không gió.',
     [('nc', 'Sư thầy nhờ lên xem chuông có gì lạ.'), ('dv', 'Đến chân tháp.', 4, 'đồi'), ('lk', 'Chuông đồng rung theo nhịp thở. Gõ lại một tiếng?', [('Gõ một tiếng', 0.45, [buff('thuc_hai', 0.1, 5), hoi('tam_luc', 0.7)], [tru('tam_luc', 0.4), debuff('thuc_hai', 0.1, 4)]), ('Nghe và rời', 0.0, [], [])]),
      ('cho', 'Ở lại tháp một đêm để chuông lắng.', 1), ('nc', 'Sư thầy mừng, bảo chuông đã yên.')], [vv('thuc_hai', 0.01), nlieu('tai_dia_bao', 3, 1)])
them('dai_chu', 'Kẻ trộm mồ lạc lối', [10, 15], ['đồi', 'đồng bằng'], 0.008, 'NPK-22', 'Một người tù vượt ngục nói mình có bản đồ kho dưới đáy hồ cạn, xin bạn đi cùng.',
     [('nc', 'Hắn hứa chia nửa kho báu nếu bạn đi cùng.'), ('dv', 'Đến hồ cạn trong bản đồ.', 5, 'hồ'), ('lc', 'Dưới đáy có hai rương. Chia thế nào?', [('Chia đôi công bằng', [hc('khu_vuc', 1)]), ('Lấy rương lớn', [nlieu('tai_dia_bao', 4, 1)])]),
      ('cd', 'Người của hắn đuổi tới đòi người.', 'kho', 'npc_truy_sat')], [nlieu('tai_dia_bao', 4, 1), nlieu('khoang', 4, 2), vv('tan_cong', 0.01)])
them('dai_chu', 'Sao rơi trên đỉnh núi', [14, 18], ['núi', 'đỉnh núi'], 0.005, 'NPK-05', 'Một đạo sĩ du phương báo có sao rơi xuống đỉnh núi cao, đã hai đêm sáng rực.',
     [('nc', 'Đạo sĩ nói đây là thiên ngoại vẫn thiết, nhưng có hộ pháp khí vây quanh.'), ('dv', 'Leo lên đỉnh núi nơi sao rơi.', 6, 'núi'), ('cd', 'Đánh bại linh vật giữ vẫn thiết.', 'rat_kho', 'yeu_thu'),
      ('lk', 'Ép dung nạp luồng khí sao hay đem vẫn thiết đi?', [('Dung nạp luồng khí', 0.4, [vv('noi_cong', 0.02), vv('thuc_hai', 0.015)], [tru('noi_cong', 0.8), debuff('tan_cong', 0.15, 7)]), ('Mang vẫn thiết đi', 0.0, [nlieu_c('Thiên Ngoại Vẫn Thiết')], [])])], [hc('khu_vuc', 3)])

# ======================= VÂN THỦY (sông ngòi, thương cảng, rừng mưa, đầm, chợ đêm) =======================
them('nam_so', 'Chợ đêm bán bóng', [2, 8], ['đô thị', 'bờ sông'], 0.015, 'NPK-16', 'Chợ đêm có một bà lão bán thứ lạ: bóng người trong chai.',
     [('nc', 'Bà lão chào hàng, nói bóng ấy đổi được một lời ước.'), ('lk', 'Mua hay không mua bóng?', [('Mua một chai', 0.5, [buff('hoi_tam', 0.07, 5)], [debuff('tam_luc', 0.12, 4)]), ('Từ chối', 0.0, [], [])]),
      ('dv', 'Bà lão chỉ chỗ đổ chai: bến nước vắng.', 3, 'bờ sông'), ('nc', 'Bà lão cười, nói hết nợ.')], [vv('hoi_tam', 0.006), nlieu('duoc_lieu', 2, 2)])
them('nam_so', 'Người lái buôn bị bỏ rơi', [4, 9], ['rừng', 'sông'], 0.015, 'NPK-08', 'Một lái buôn bị đồng bọn bỏ lại giữa rừng mưa, hàng hóa còn nguyên dưới gốc cây.',
     [('nc', 'Ông nhờ đưa hàng về tới trạm gần nhất, hứa chia hai phần.'), ('dv', 'Đi tới chỗ hàng cất.', 4, 'rừng'), ('cd', 'Đàn thú rừng đánh hơi hàng.', 'vua', 'yeu_thu'), ('nc', 'Giao hàng, nhận thù lao.')],
     [nlieu('duoc_lieu', 2, 3), hc('khu_vuc', 2), hct('Cao Bổ Huyết')])
them('nam_so', 'Cổ thuyền giữa đầm', [7, 12], ['đầm', 'hồ'], 0.01, 'NPK-24', 'Giữa đầm sương mù có một cổ thuyền bị rêu phủ, lái đò từ chối đưa tới.',
     [('nc', 'Ông lão kể thuyền ấy đã chìm ba lần mà vẫn nổi lại.'), ('dv', 'Đến bờ đầm có cổ thuyền.', 4, 'đầm'), ('cd', 'Thủy thú giữ thuyền.', 'vua', 'yeu_thu'), ('lc', 'Trong khoang có nhiều thứ, lấy một.', [('Hộp nhỏ khóa kín', [nlieu('tai_dia_bao', 3, 1)]), ('Một chiếc nhẫn cũ', [nhan('NH-3')])])],
     [nlieu('khoang', 3, 2), vv('phong_ngu', 0.01)])
them('nam_so', 'Rừng mưa nuốt tiếng', [9, 14], ['rừng', 'rừng mưa'], 0.008, 'NPK-11', 'Thiếu nữ hái thuốc nói trong rừng có khoảng đất lạ: tiếng vang bị nuốt hết.',
     [('nc', 'Cô nhờ tìm giúp loài hoa chỉ nở nơi lặng tiếng.'), ('dv', 'Tìm khoảng rừng lặng.', 5, 'rừng'), ('lk', 'Hoa nở dưới ánh trăng nhưng rễ độc. Hái bằng tay hay công lực?', [('Bằng tay', 0.45, [nlieu('duoc_lieu', 4, 2)], [tru('khi_huyet', 0.3), debuff('toc_do', 0.1, 4)]), ('Bằng công lực', 0.7, [nlieu('duoc_lieu', 4, 2)], [tru('noi_cong', 0.4)])]), ('nc', 'Đưa hoa cho cô.')],
     [hct('Hành Mạch Tán'), tchat('dan', 2), nlieu('duoc_lieu', 4, 1)])
them('nam_so', 'Bến sông không tên', [12, 16], ['sông', 'bờ sông'], 0.006, 'NPK-24', 'Lái đò già nhắc rằng đến nửa đêm có một bến không xuất hiện trên bản đồ, chỉ ai mang đúng thứ mới thấy.',
     [('nc', 'Ông nói phải mang Linh Tuyền Thủy làm vé qua bến.'), ('nop', 'Đưa Linh Tuyền Thủy cho ông.', 'NPK-24', 'Linh Tuyền Thủy', 1), ('cho', 'Chờ đến nửa đêm.', 1), ('dv', 'Bến hiện ra, đến bến.', 3, 'bờ sông'), ('lc', 'Bên kia có hai cửa.', [('Cửa gỗ', [vv('toc_do', 0.015)]), ('Cửa đá', [vv('phong_ngu', 0.015)])])],
     [nlieu('tai_dia_bao', 4, 1), thu_cuoi('TCU-07')], ghi='Thưởng Xích Vân Câu (thú cưỡi dải 4)')
them('nam_so', 'Cây cầu mười hai nhịp', [15, 18], ['sông', 'núi'], 0.004, 'NPK-13', 'Một ông lão chơi cờ thách bạn đi qua cây cầu mười hai nhịp, mỗi nhịp có một câu đố.',
     [('nc', 'Ông giải thích luật; sai ba lần thì rớt xuống vực.'), ('dv', 'Đến đầu cầu.', 5, 'núi'), ('lk', 'Chín nhịp đầu: đi theo trực giác.', [('Đi nhanh', 0.5, [], [tru('khi_huyet', 0.3)]), ('Đi chậm', 0.7, [], [tru('the_luc', 0.4)])]), ('lk', 'Ba nhịp cuối: ván cờ sinh tử.', [('Đánh hết sức', 0.4, [vv('thuc_hai', 0.02)], [tru('tam_luc', 0.7), debuff('thuc_hai', 0.15, 7)])])],
     [nhan('NH-5'), nlieu('tai_dia_bao', 5, 1)])

# ======================= THIẾT LÂN (thảo nguyên, núi sắt, du mục, chiến trường cũ) =======================
them('thiet_lan', 'Đàn ngựa lạc', [1, 7], ['thảo nguyên'], 0.02, 'NPK-14', 'Một thợ săn kể có đàn ngựa hoang bị lạc khỏi bầy sau một trận mưa đá.',
     [('nc', 'Ông nhờ dẫn đàn ngựa về lại bãi cỏ gần nước.'), ('dv', 'Đến chỗ đàn ngựa đang kẹt.', 4, 'thảo nguyên'), ('cd', 'Sói rình đàn ngựa.', 'de', 'yeu_thu'), ('nc', 'Ông tặng bạn một túi da thú làm quà.')],
     [nlieu('duoc_lieu', 1, 2), hc('khu_vuc', 2), buff('toc_do', 0.05, 5)])
them('thiet_lan', 'Mỏ sắt có tiếng khóc', [5, 10], ['núi', 'mỏ'], 0.012, 'NPK-12', 'Thợ rèn già nói ở mỏ sắt cũ có tiếng khóc rỉ ra mỗi khi đêm xuống.',
     [('nc', 'Ông nhờ tìm nguyên nhân và lấy giúp một cục sắt hiếm.'), ('dv', 'Đến miệng mỏ cũ.', 4, 'núi'), ('cd', 'Dọn đám quái hầm.', 'vua', 'yeu_thu'), ('lk', 'Cục sắt hiếm nằm cạnh bộ hài cốt. Cầm đi?', [('Cầm sắt và chôn cất hài cốt', 0.7, [tchat('ren_duc', 2), nlieu('khoang', 3, 2)], [tru('khi_huyet', 0.15)]), ('Chỉ cầm sắt', 0.4, [nlieu('khoang', 3, 3)], [debuff('tam_luc', 0.12, 4), tru('tam_luc', 0.3)])])],
     [tchat('ren_duc', 2), vk('kiem', 3)])
them('thiet_lan', 'Tù trưởng bị rắn cắn', [7, 12], ['thảo nguyên', 'sa mạc'], 0.01, 'NPK-02', 'Người du mục cầu cứu: tù trưởng bị một loài rắn lạ cắn, thầy thuốc dạo nói phải có mật rắn đúng loại.',
     [('nc', 'Thầy thuốc dặn phải có mật Hắc Thủy U Mãng hoặc thứ tương đương.'), ('dv', 'Tìm ổ rắn ngoài thảo nguyên.', 5, 'thảo nguyên'), ('cd', 'Đánh bại đàn rắn.', 'kho', 'yeu_thu'), ('nc', 'Thầy thuốc nấu thuốc cứu người.')],
     [hct('Thiên Hồi Đan'), hc('khu_vuc', 3), tchat('dan', 2)])
them('thiet_lan', 'Chiến trường không thi thể', [10, 15], ['chiến trường', 'thảo nguyên'], 0.008, 'NPK-25', 'Võ sư tàn phế kể chiến trường cũ nơi ông đã thua: không một thi thể nào còn.',
     [('nc', 'Ông muốn tìm lại thanh đao cũ của mình ở đó.'), ('dv', 'Đến chiến trường cũ.', 5, 'thảo nguyên'), ('cd', 'Hồn binh đứng dậy.', 'kho', 'yeu_thu'), ('lc', 'Thanh đao cũ nằm giữa đống khôi giáp.', [('Mang đao về', [hc('khu_vuc', 2), vv('tan_cong', 0.01)]), ('Giữ đao làm của', [vk('dao', 4)])])],
     [nlieu('khoang', 4, 2), vv('chinh_xac', 0.008)])
them('thiet_lan', 'Gió bão đưa tin', [12, 17], ['thảo nguyên', 'núi'], 0.005, 'NPK-04', 'Kiếm khách lạ mặt nói bão cát đang đi qua đúng đường ông cần, xin bạn giúp thông đường.',
     [('nc', 'Ông nhờ bạn dò đường trước một ngày.'), ('dv', 'Đi dò đường tới điểm đánh dấu.', 6, 'thảo nguyên'), ('cd', 'Đẩy lui đàn thú theo gió bão.', 'kho', 'yeu_thu'), ('lk', 'Bão đổ ập tới: nằm xuống hay chạy?', [('Nằm xuống', 0.6, [vv('phong_ngu', 0.012)], [tru('khi_huyet', 0.3)]), ('Chạy tiếp', 0.4, [vv('toc_do', 0.015)], [tru('the_luc', 0.6)])])],
     [vk('thuong', 4), hc('khu_vuc', 3)])
them('thiet_lan', 'Mạch thép dưới đáy sông băng', [15, 18], ['tuyết', 'sông băng'], 0.004, 'NPK-12', 'Thợ rèn già mơ thấy mạch thép nằm dưới sông băng, nói đời ông chỉ chờ nó.',
     [('nc', 'Ông trao bạn mảnh sắt dò kim loại.'), ('dv', 'Dò mạch thép trên sông băng.', 6, 'sông băng'), ('cd', 'Thủy quái dưới băng.', 'rat_kho', 'yeu_thu'), ('nc', 'Mang mạch thép về cho ông.')],
     [tchat('ren_duc', 4), nlieu_c('Thiên Ngoại Vẫn Thiết'), hct('Phản Chấn Kính (Cao)')])

# ======================= SA ĐÀ (sa mạc, ốc đảo, thành cát, đền cổ) =======================
them('sa_da', 'Ốc đảo biến mất', [2, 8], ['sa mạc'], 0.015, 'NPK-08', 'Một thương nhân nói ốc đảo ông luôn ghé nay không còn, nước đã cạn trong một đêm.',
     [('nc', 'Ông nhờ tìm nguồn nước khác để đoàn không chết khát.'), ('dv', 'Tìm nguồn nước mới.', 5, 'sa mạc'), ('cd', 'Thú sa mạc chiếm nguồn nước.', 'vua', 'yeu_thu'), ('nc', 'Đoàn thương nhân dựng lại điểm nghỉ; ông tặng quà.')],
     [nlieu('duoc_lieu', 2, 2), hc('khu_vuc', 2), buff('the_luc', 0.1, 5)])
them('sa_da', 'Thành cát nửa đêm', [6, 11], ['sa mạc'], 0.01, 'NPK-16', 'Lão thái bà kể nửa đêm có thành bằng cát hiện ra giữa sa mạc rồi tan lúc rạng đông.',
     [('nc', 'Bà dặn mang theo một cây nến và đừng hỏi tên ai trong thành.'), ('cho', 'Chờ đến nửa đêm.', 1), ('dv', 'Đi vào thành cát.', 4, 'sa mạc'), ('lk', 'Một người trong thành hỏi tên bạn.', [('Trả lời thật', 0.35, [], [tru('khi_huyet', 0.3), debuff('tam_luc', 0.15, 4)]), ('Im lặng', 0.7, [nlieu('tai_dia_bao', 3, 1)], [tru('tam_luc', 0.3)])])],
     [vv('hoi_tam', 0.008), nlieu('khoang', 3, 2)])
them('sa_da', 'Hầm nước cổ', [9, 14], ['sa mạc', 'hang'], 0.008, 'NPK-24', 'Lái đò già (đã chuyển nghề dẫn đường sa mạc) nói có hầm nước cổ nằm sâu dưới cồn cát.',
     [('nc', 'Ông nhờ đi cùng xuống hầm để lấy nước cứu đoàn.'), ('dv', 'Tìm miệng hầm trên cồn cát.', 5, 'sa mạc'), ('cd', 'Quái đá canh hầm.', 'kho', 'khoi_loi'), ('lc', 'Trong hầm có nước và một hộp đá.', [('Nước linh tuyền', [nlieu_c('Linh Tuyền Thủy', 2)]), ('Hộp đá', [nlieu('khoang', 4, 2)])])],
     [hc('khu_vuc', 3), vv('the_luc', 0.01)])
them('sa_da', 'Lạc đà hóa đá', [11, 15], ['sa mạc'], 0.007, 'NPK-04', 'Kiếm khách lạ mặt chỉ cho bạn một bãi đá hình lạc đà, nói đêm khuya chúng sẽ đi.',
     [('nc', 'Ông tin có thứ giấu dưới mỗi con lạc đà đá.'), ('dv', 'Đến bãi lạc đà đá.', 4, 'sa mạc'), ('lk', 'Lật con thứ nhất, thứ hai hay thứ ba?', [('Lật con thứ nhất', 0.5, [nlieu('khoang', 4, 2)], [tru('khi_huyet', 0.3)]), ('Lật con thứ hai', 0.5, [vv('phong_ngu', 0.012)], [debuff('toc_do', 0.1, 4)]), ('Lật con thứ ba', 0.5, [nlieu('tai_dia_bao', 4, 1)], [tru('tam_luc', 0.4)])]), ('cho', 'Chờ đến sáng.', 1)],
     [nlieu('khoang', 4, 2), hct('Tụ Linh Bình (Trung)')])
them('sa_da', 'Kim tự tháp không đáy', [13, 17], ['sa mạc', 'di tích'], 0.005, 'NPK-26', 'Học trò viễn hành bảo đã tìm ra lối vào một kim tự tháp cổ.',
     [('nc', 'Anh xin bạn đi cùng; sợ một mình sẽ không ra được.'), ('dv', 'Đến cửa kim tự tháp.', 6, 'sa mạc'), ('cd', 'Hộ pháp xác ướp.', 'rat_kho', 'khoi_loi'), ('lk', 'Phòng cuối có ba tượng thần. Quỳ trước tượng nào?', [('Tượng mặt trời', 0.45, [vv('noi_cong', 0.02)], [tru('noi_cong', 0.8)]), ('Tượng mặt trăng', 0.45, [vv('thuc_hai', 0.02)], [tru('tam_luc', 0.8)]), ('Tượng cát', 0.45, [vv('khi_huyet', 0.015)], [tru('khi_huyet', 0.4)])])],
     [nlieu('tai_dia_bao', 5, 1), thu_cuoi('TCU-10')], ghi='Thưởng Thiên Ưng (thú cưỡi dải 5)')
them('sa_da', 'Cơn lốc hồn', [16, 18], ['sa mạc'], 0.003, 'NPK-16', 'Lão thái bà nói cơn lốc cát nào cũng giữ một hồn người; vài năm một lần, có kẻ mang một hồn về.',
     [('nc', 'Bà cho bạn một chuỗi tràng hạt cũ.'), ('dv', 'Tìm cơn lốc ở điểm nó thường dừng.', 6, 'sa mạc'), ('lk', 'Bước vào cơn lốc, đối diện hồn người cát.', [('Đối thoại', 0.5, [vv('thuc_hai', 0.025)], [tru('tam_luc', 0.9), debuff('thuc_hai', 0.2, 7)]), ('Đánh tan', 0.35, [vv('tan_cong', 0.02)], [tru('khi_huyet', 0.6)])]), ('nc', 'Trả tràng hạt cho bà.')],
     [nlieu('tai_dia_bao', 5, 1), nhan('NH-5')])

# ======================= TUYẾT SƠN (tuyết, băng, hang, đèo cao) =======================
them('tuyet_son', 'Đèo gió thét', [3, 9], ['tuyết', 'núi'], 0.015, 'NPK-14', 'Thợ săn nói có một đoàn người kẹt giữa đèo, tuyết lấp mất lối.',
     [('nc', 'Ông nhờ bạn đem lửa và lương khô tới.'), ('nop', 'Đưa Rượu Thuốc làm ấm cho đoàn.', 'NPK-14', 'Rượu Thuốc', 1), ('dv', 'Leo đèo tìm đoàn người.', 5, 'tuyết'), ('cd', 'Sói tuyết rình đoàn người.', 'vua', 'yeu_thu')],
     [hc('khu_vuc', 3), nlieu('duoc_lieu', 3, 2)])
them('tuyet_son', 'Hang băng tiếng đàn', [6, 12], ['hang', 'tuyết'], 0.01, 'NPK-19', 'Cô gái mang đàn nói trong hang băng có tiếng đàn tự gảy, làm đông mọi tiếng bước chân.',
     [('nc', 'Cô xin bạn đi cùng nghe tiếng đàn đó.'), ('dv', 'Đến hang băng.', 4, 'hang'), ('lk', 'Tiếng đàn gọi: đáp lại hay lặng im?', [('Đáp bằng đàn của cô', 0.6, [buff('tam_luc', 0.1, 5), vv('tam_luc', 0.008)], [tru('tam_luc', 0.4)]), ('Im lặng', 0.7, [], [tru('the_luc', 0.3)])]), ('cd', 'Quái băng bị đánh thức.', 'vua', 'yeu_thu')],
     [vv('hoi_tam', 0.008), nlieu('khoang', 3, 2)])
them('tuyet_son', 'Hồ băng nứt', [9, 14], ['tuyết', 'hồ'], 0.008, 'NPK-10', 'Lão ngư ông nói mặt hồ băng vừa nứt, thấy dưới đáy có ánh vàng.',
     [('nc', 'Ông nhờ bạn xuống thử vì ông già không xuống nổi.'), ('dv', 'Đến hồ băng.', 4, 'hồ'), ('lk', 'Lặn xuống lấy vật sáng.', [('Lặn bằng nội công', 0.55, [nlieu_c('Huyền Băng Tủy')], [tru('noi_cong', 0.5), tru('the_luc', 0.4)]), ('Lặn bằng thể lực', 0.45, [nlieu('tai_dia_bao', 4, 1)], [tru('the_luc', 0.7)])]), ('nc', 'Mang vật lên cho ông xem.')],
     [vv('phong_ngu', 0.01), nlieu('khoang', 4, 2)])
them('tuyet_son', 'Sư lão bị bão giữ', [11, 16], ['tuyết', 'núi'], 0.006, 'NPK-06', 'Một vị sư già bị bão giữ lại trên đỉnh cao, xin ai đó đem tin xuống núi.',
     [('nc', 'Sư lão trao một bức thư cho bạn.'), ('dv', 'Đưa thư tới điểm được chỉ.', 6, 'tuyết'), ('cd', 'Quái tuyết chặn đường.', 'kho', 'yeu_thu'), ('nc', 'Người nhận thư mang lương lên cứu sư lão; bạn nhận phần thưởng.')],
     [vv('thuc_hai', 0.012), hc('khu_vuc', 3), nlieu('tai_dia_bao', 4, 1)])
them('tuyet_son', 'Giếng trời đóng băng', [13, 17], ['tuyết', 'hang'], 0.004, 'NPK-16', 'Lão thái bà nói có giếng trời bị đóng băng ngàn năm, tan vào ngày bạn tới.',
     [('nc', 'Bà đưa cho một cây gậy nhỏ.'), ('dv', 'Đến giếng trời.', 6, 'hang'), ('cd', 'Hộ giếng linh thú.', 'rat_kho', 'yeu_thu'), ('lc', 'Uống nước giếng hay lấy bình mang đi?', [('Uống ngay', [hoi('noi_cong', 1.0), vv('noi_cong', 0.015)]), ('Mang đi', [nlieu('tai_dia_bao', 5, 1)])])],
     [vv('thuc_hai', 0.015), thu_cuoi('TCU-09')], ghi='Thưởng Kim Lân Kỳ Lân Câu (thú cưỡi dải 5)')
them('tuyet_son', 'Người đi tìm bình minh', [16, 18], ['tuyết', 'đỉnh núi'], 0.003, 'NPK-26', 'Học trò viễn hành nói muốn tìm nơi mặt trời mọc đầu tiên ở đỉnh núi.',
     [('nc', 'Anh xin bạn đi cùng vì đường rất khó.'), ('dv', 'Leo tới đỉnh.', 7, 'đỉnh núi'), ('cd', 'Hộ pháp tuyết.', 'rat_kho', 'yeu_thu'), ('cho', 'Chờ bình minh trên đỉnh.', 1), ('lk', 'Đối mặt ánh sáng đầu tiên.', [('Nhìn thẳng', 0.5, [vv('thuc_hai', 0.025), vv('hoi_tam', 0.015)], [tru('tam_luc', 0.8)]), ('Quay lưng', 0.8, [vv('thuc_hai', 0.01)], [])])],
     [nlieu('tai_dia_bao', 5, 1), tchat('dan', 3)])

# ======================= VẠN DIỆP (rừng nhiệt đới, đầm độc, thôn tộc, cổ vật) =======================
them('bach_viet', 'Con trăn khóc', [1, 6], ['rừng', 'đầm'], 0.02, 'NPK-11', 'Thiếu nữ hái thuốc kể có con trăn lớn nằm khóc trước hang mỗi tối.',
     [('nc', 'Cô sợ nhưng muốn biết vì sao nó khóc.'), ('dv', 'Đến cửa hang.', 3, 'rừng'), ('lc', 'Con trăn bị kẹt chân. Giúp hay bỏ đi?', [('Gỡ bẫy giúp nó', [hc('khu_vuc', 2), buff('tam_luc', 0.06, 3)]), ('Bỏ đi', [])]), ('nc', 'Cô cảm ơn, tặng cho bạn thảo dược.')],
     [nlieu('duoc_lieu', 1, 3), vv('toc_do', 0.005)])
them('bach_viet', 'Làng nghe tiếng trống', [4, 9], ['rừng'], 0.012, 'NPK-20', 'Dân tị nạn từ một làng nghe tiếng trống lạ từ rừng sâu mỗi đêm; họ không dám về.',
     [('nc', 'Họ nhờ bạn đi xem tiếng trống từ đâu.'), ('dv', 'Tìm nơi phát ra tiếng trống.', 4, 'rừng'), ('cd', 'Quái rừng gõ trống bằng xương.', 'vua', 'yeu_thu'), ('nc', 'Dân làng về lại, tạ ơn.')],
     [hc('khu_vuc', 3), nlieu('duoc_lieu', 2, 3), tchat('dan', 1)])
them('bach_viet', 'Cổ vật dưới bùn', [8, 12], ['đầm', 'rừng'], 0.01, 'NPK-12', 'Thợ rèn già nhận ra một mảnh kim loại lạ từ bùn đầm, nhờ bạn đào tiếp.',
     [('nc', 'Ông cho rằng đó là lõi một món pháp bảo cổ.'), ('dv', 'Đến bãi đầm nơi tìm ra mảnh kim loại.', 4, 'đầm'), ('cd', 'Thủy quái nuốt bùn.', 'vua', 'yeu_thu'), ('nc', 'Mang lõi về cho ông; ông dạy bạn cách mài.')],
     [hct('Tụ Linh Bình (Trung)'), tchat('ren_duc', 2)])
them('bach_viet', 'Hoa nở một đêm', [10, 15], ['rừng'], 0.008, 'NPK-11', 'Thiếu nữ hái thuốc kể loài hoa chỉ nở một đêm mỗi mười năm, đêm đó là đêm nay.',
     [('nc', 'Cô xin bạn bảo vệ cô khi hái hoa.'), ('dv', 'Đến thung lũng hoa nở.', 5, 'rừng'), ('cd', 'Đàn thú bị mùi hoa thu hút.', 'kho', 'yeu_thu'), ('lc', 'Chia hoa với cô thế nào?', [('Chia đôi', [hc('khu_vuc', 2), nlieu('duoc_lieu', 4, 2)]), ('Lấy phần lớn', [nlieu('duoc_lieu', 5, 2)])])],
     [vv('khi_huyet', 0.01), hct('Cửu Chuyển Hộ Mạch Đan')])
them('bach_viet', 'Giọng nói trong sương', [13, 17], ['rừng', 'núi'], 0.005, 'NPK-16', 'Lão thái bà kể có giọng nói trong sương gọi người đi lạc rồi dẫn họ về lại đúng đường.',
     [('nc', 'Bà nói giọng ấy sẽ hỏi một câu.'), ('dv', 'Đến thung lũng sương.', 6, 'rừng'), ('lk', 'Giọng nói hỏi bạn muốn quên điều gì.', [('Quên một người', 0.5, [vv('thuc_hai', 0.02)], [tru('tam_luc', 0.8), debuff('thuc_hai', 0.15, 7)]), ('Không muốn quên gì', 0.7, [vv('hoi_tam', 0.012)], [])]), ('cho', 'Sương tan sau một đêm.', 1)],
     [nlieu('tai_dia_bao', 4, 1), than_cong('TC-12')], ghi='Thần công Hàn Uyên Tuyệt Thế Kiếm (hiếm; kiểm tra tư chất khi học)')
them('bach_viet', 'Cây cổ thụ biết nói', [15, 18], ['rừng'], 0.003, 'NPK-09', 'Tiều phu nói cây cổ thụ giữa rừng thở, ông không dám đốn.',
     [('nc', 'Ông xin bạn nói chuyện với cây thay ông.'), ('dv', 'Đến gốc cổ thụ.', 6, 'rừng'), ('lk', 'Cây hỏi bạn có chịu mang một hạt giống đi không.', [('Nhận hạt', 0.5, [nlieu_c('Mộc Linh Tâm')], [tru('khi_huyet', 0.4), debuff('toc_do', 0.1, 5)]), ('Từ chối', 0.9, [vv('thuc_hai', 0.008)], [])]), ('nc', 'Kể lại với tiều phu.')],
     [vv('khi_huyet', 0.02), nlieu('tai_dia_bao', 5, 1)])

# ======================= ĐÔNG DOANH (đảo, biển, bờ đá, thuyền) =======================
them('dong_doanh', 'Con sóng mang chai', [1, 6], ['biển', 'bờ biển'], 0.02, 'NPK-10', 'Lão ngư ông nhặt một chiếc chai trôi dạt có mẩu giấy ghi một tọa độ.',
     [('nc', 'Ông nhờ tìm chủ chai.'), ('dv', 'Đến bờ đá theo tọa độ.', 3, 'bờ biển'), ('cd', 'Cua đá canh bờ.', 'de', 'yeu_thu'), ('nc', 'Báo lại; ông đoán chủ chai đã mất, tặng bạn một chút hải sản.')],
     [nlieu('duoc_lieu', 1, 2), hc('khu_vuc', 2)])
them('dong_doanh', 'Thuyền ma trong sương', [5, 10], ['biển', 'đảo'], 0.012, 'NPK-24', 'Lái đò già kể có thuyền ma trôi trong sương, hạ neo tại chân đảo nhỏ.',
     [('nc', 'Ông sợ nhưng nhờ bạn kiểm tra xem còn người sống không.'), ('dv', 'Đến chân đảo.', 4, 'đảo'), ('cd', 'Thủy quái bám thuyền.', 'vua', 'yeu_thu'), ('lc', 'Trên thuyền có thư và một chiếc rương.', [('Mang thư về cho người nhà', [hc('khu_vuc', 3)]), ('Mở rương', [nlieu('khoang', 2, 2)])])],
     [nlieu('duoc_lieu', 2, 2), buff('toc_do', 0.06, 5)])
them('dong_doanh', 'Đảo thở', [8, 13], ['đảo', 'biển'], 0.01, 'NPK-10', 'Ngư ông nói có hòn đảo thở theo nhịp thủy triều, người lạ bước lên là biến mất.',
     [('nc', 'Ông muốn có người thử đi một vòng.'), ('dv', 'Đến đảo.', 5, 'đảo'), ('lk', 'Bước lên đảo đúng lúc triều xuống.', [('Đi nhanh', 0.5, [nlieu('tai_dia_bao', 3, 1)], [tru('khi_huyet', 0.3), tru('the_luc', 0.3)]), ('Đi chậm quan sát', 0.65, [nlieu('khoang', 3, 2)], [tru('the_luc', 0.3)])]), ('nc', 'Kể lại với ông.')],
     [vv('toc_do', 0.008), hct('Trấn Hồn Linh (Trung)')])
them('dong_doanh', 'Tiếng ca dưới sóng', [11, 16], ['biển', 'bờ biển'], 0.007, 'NPK-19', 'Cô gái mang đàn nghe tiếng ca dưới sóng mỗi đêm trăng, muốn biết là ai.',
     [('nc', 'Cô xin bạn đi cùng nghe và bảo vệ cô.'), ('dv', 'Đến bờ đá.', 5, 'bờ biển'), ('cd', 'Thủy quái ca dụ người xuống nước.', 'kho', 'yeu_thu'), ('lk', 'Hồn sóng xin một khúc đàn.', [('Đàn một khúc cùng cô', 0.6, [buff('tam_luc', 0.12, 5), vv('tam_luc', 0.01)], [tru('tam_luc', 0.5)])])],
     [hc('khu_vuc', 3), nlieu('tai_dia_bao', 4, 1)])
them('dong_doanh', 'Hải đồ của kẻ đắm tàu', [13, 17], ['biển', 'đảo'], 0.005, 'NPK-22', 'Người tù vượt ngục kể mình từng sống sót sau vụ đắm tàu, giấu một bản hải đồ.',
     [('nc', 'Hắn xin bạn đưa hắn tới đảo cũ.'), ('dv', 'Đến đảo trong hải đồ.', 6, 'đảo'), ('cd', 'Đàn hải thú canh kho.', 'rat_kho', 'yeu_thu'), ('lc', 'Chia kho báu thế nào?', [('Chia đôi', [hc('khu_vuc', 3), nlieu('tai_dia_bao', 4, 1)]), ('Giữ phần lớn', [nlieu('tai_dia_bao', 5, 1)])])],
     [nhan('NH-4'), vv('chinh_xac', 0.012)])
them('dong_doanh', 'Sóng thần và con cá khổng lồ', [16, 18], ['biển'], 0.003, 'NPK-10', 'Ngư ông nói mỗi sóng thần đều mang theo một con cá lớn từ vực sâu lên mặt.',
     [('nc', 'Ông trao lưới cổ và xin bạn chờ con cá.'), ('dv', 'Đi ra điểm sóng vỡ.', 6, 'biển'), ('cd', 'Cá khổng lồ nổi lên.', 'rat_kho', 'yeu_thu'), ('lk', 'Kéo lưới hay đánh thẳng?', [('Kéo lưới', 0.5, [nlieu('tai_dia_bao', 5, 2), vv('the_luc', 0.02)], [tru('the_luc', 0.8), tru('khi_huyet', 0.4)]), ('Đánh thẳng', 0.4, [nlieu('tai_dia_bao', 5, 1)], [tru('khi_huyet', 0.7)])])],
     [vv('khi_huyet', 0.02), nlieu('khoang', 5, 2)])
