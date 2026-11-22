# -*- coding: utf-8 -*-
"""t163c (exec trong t163): tai ương (cơ duyên có hại), chuỗi nhân văn (cảm xúc, cấp thấp), chuỗi giá trị quan (kẻ dẫn dắt phản diện, chọn phe),
hệ quả muộn (nhắc lại dấu ấn). Mọi NPC từ 18 tuổi trở lên; không có trẻ em. Không gắn thế lực thật."""

# ======================= A. TAI ƯƠNG (lặp lại, có hại thật) =======================
# phong_ngua: chỉ số giúp giảm / tránh (xem 41 §11)
def hai(ten, nac, k, xs, mo_ta, thuong, kich='vao_khu', dk=None, phong=None, canh=None, cd=5, npc=None):
    lap(ten, nac, k, xs, mo_ta, co_dinh(*thuong), kich, dk, npc, cd)
    if phong: L[-1]['phong_ngua'] = phong
    if canh: L[-1]['canh_bao'] = canh
hai('Kẻ lạ phục kích trên đường', [1, 8], khu(mt=['đường', 'rừng']), 0.025, 'Một vài bóng người chặn ngang đường, không nói một lời.', [pk('de'), tru('khi_huyet', 0.1)], 'duong_di', phong=['ne_tranh'])
hai('Rắn độc trong bụi cỏ', [1, 9], khu(mt=['rừng', 'đồng bằng', 'đầm']), 0.03, 'Bước chân bỗng đau nhói; một con rắn nhỏ trườn đi.', [tt('bi_thuong'), debuff('khi_huyet', 0.08, 3)], 'vao_khu', phong=['ne_tranh'])
hai('Đá lăn trên đèo', [2, 10], khu(mt=['núi', 'đèo']), 0.025, 'Tiếng ầm ầm từ trên cao đổ xuống, đá lăn chắn lối.', [tru('khi_huyet', 0.25), tt('bi_thuong')], 'duong_di', phong=['ne_tranh', 'toc_do'])
hai('Mưa đá bất ngờ', [1, 12], khu(mt=['núi', 'đồng bằng', 'thảo nguyên']), 0.03, 'Bầu trời tối sầm; mưa đá to bằng nắm tay đập xuống.', [tru('the_luc', 0.3), debuff('toc_do', 0.08, 2)], 'duong_di', phong=['phong_ngu'])
hai('Nước suối có độc', [3, 11], khu(mt=['rừng', 'núi', 'đầm']), 0.025, 'Nước trong veo nhưng bạn thấy bụng quặn thắt sau khi uống.', [debuff('noi_cong', 0.1, 3), tru('the_luc', 0.3)], 'vao_khu', phong=['thuc_hai'])
hai('Móc túi giữa chợ', [1, 9], khu(tang=['T2', 'T3', 'T1']), 0.04, 'Chỉ đến khi về chỗ nghỉ mới thấy túi nhẹ bẫng.', [mv('thap')], 'vao_khu', phong=['thuc_hai', 'ne_tranh'], cd=7)
hai('Thức ăn ôi', [1, 6], khu(tang=['T4', 'T3']), 0.03, 'Bữa cơm quán bên đường có mùi lạ, nhưng đã lỡ ăn.', [debuff('the_luc', 0.15, 2), tru('the_luc', 0.2)], 'vao_khu')
hai('Cơn sốt rừng', [2, 10], khu(mt=['rừng', 'đầm']), 0.025, 'Đêm xuống, người nóng lạnh thất thường; nằm vật trong chỗ trú.', [debuff('khi_huyet', 0.1, 4), debuff('toc_do', 0.1, 4), tru('the_luc', 0.4)], 'moi_ngay', phong=['khi_huyet'])
hai('Đầm lầy nuốt chân', [2, 9], khu(mt=['đầm']), 0.03, 'Chân sa xuống, bùn quấn tới đầu gối; vật gì đó trong túi tuột ra.', [tru('the_luc', 0.3), mv('thap')], 'duong_di', phong=['the_luc'])
hai('Bẫy thú bỏ lại', [1, 8], khu(mt=['rừng', 'núi']), 0.03, 'Một tiếng sập kim loại; hàm bẫy thú quặp lấy cổ chân.', [tt('bi_thuong')], 'duong_di', phong=['ne_tranh'])
hai('Gió độc từ hang', [5, 13], khu(mt=['hang', 'núi']), 0.02, 'Hơi gió thoảng qua có mùi lạ, đầu óc nặng trĩu.', [debuff('tam_luc', 0.15, 3), tru('tam_luc', 0.3)], 'vao_khu', phong=['thuc_hai'])
hai('Kẻ lừa bán hàng giả', [1, 8], khu(tang=['T3', 'T2']), 0.03, 'Món hàng "quý hiếm" mua ở sạp ven đường hóa ra chỉ là đá sơn.', [mv('thap')], 'vao_khu', phong=['thuc_hai'], cd=7)
hai('Lũ quét ven sông', [4, 12], khu(mt=['sông', 'đồng bằng', 'khe núi']), 0.015, 'Tiếng nước gầm từ xa; dòng lũ cuốn tới trước khi kịp chạy.', [tru('khi_huyet', 0.25), tru('the_luc', 0.3), mv('vua')], 'duong_di', phong=['toc_do'], canh='Trời nhiều mây đen, tiếng nước gầm từ xa.')
hai('Sét đánh trúng', [8, 15], khu(mt=['núi', 'đồng bằng']), 0.01, 'Tia sét đánh thẳng vào người, mọi thứ trắng xóa.', [tt('bi_thuong'), tru('khi_huyet', 0.3), debuff('tam_luc', 0.1, 2)], 'duong_di', canh='Gió nổi, mây tụ nhanh trên đầu.')
hai('Ong độc tấn công', [1, 8], khu(mt=['rừng']), 0.03, 'Một tổ ong vỡ; đàn ong đỏ rực lao ra.', [debuff('toc_do', 0.1, 2), tru('khi_huyet', 0.15)], 'vao_khu', phong=['ne_tranh'])
hai('Lạc đường mất một ngày', [1, 10], khu(mt=['rừng', 'núi', 'sa mạc']), 0.04, 'Quay đi quay lại vẫn trở về chỗ cũ; trời tối mà chẳng xa được bao.', [tru('the_luc', 0.3), debuff('toc_do', 0.05, 1)], 'duong_di', phong=['thuc_hai'])
hai('Dư âm cổ trận', [8, 14], khu(mt=['chiến trường', 'di tích']), 0.015, 'Gió mang theo tiếng binh khí cũ; đầu óc bỗng choáng.', [debuff('thuc_hai', 0.12, 3), tru('tam_luc', 0.3)], 'vao_khu', phong=['thuc_hai'])
hai('Tà khí cổ mộ', [8, 15], khu(mt=['hang', 'di tích', 'cổ mộ']), 0.012, 'Mùi mốc đặc quánh; hơi lạnh bám vào da thịt.', [tt('bi_thuong'), debuff('noi_cong', 0.12, 4)], 'vao_khu', phong=['thuc_hai'], canh='Hơi lạnh bám vào da thịt, đèn chập chờn.')
hai('Chướng khí đầm độc', [6, 14], khu(mt=['đầm', 'rừng']), 0.02, 'Sương xanh xám lan lên từ mặt đầm, hít vào thấy cay mũi.', [debuff('khi_huyet', 0.12, 3), debuff('tam_luc', 0.1, 3)], 'vao_khu', phong=['khi_huyet', 'thuc_hai'])
hai('Băng nứt dưới chân', [4, 13], khu(mt=['tuyết', 'sông băng', 'hồ']), 0.02, 'Tiếng rắc dưới chân; nước lạnh buốt tràn lên.', [tt('bi_thuong'), mv('thap'), tru('the_luc', 0.3)], 'duong_di', phong=['toc_do', 'ne_tranh'])
hai('Rượu pha mê dược', [3, 11], khu(tang=['T3', 'T2', 'T4']), 0.02, 'Bát rượu mời không rõ nguồn; mở mắt ra thì túi đã rỗng một ngăn.', [tru('noi_cong', 0.3), mv('vua')], 'vao_khu', phong=['thuc_hai'], cd=7)
hai('Kẻ báo thù nhận nhầm người', [4, 12], khu(), 0.015, 'Người lạ rút binh khí, nhất định bạn là kẻ đã hại người thân của hắn.', [pk('vua'), tru('khi_huyet', 0.1)], 'duong_di', phong=['thuc_hai'], canh='Ánh mắt người lạ đỏ ngầu, tay đã đặt lên chuôi.')
hai('Tập kích khi ẩn thân', [4, 15], khu(), 0.02, 'Chính trang phục che kín đã khiến bạn bị nghi; một bóng người vung kiếm từ phía sau.', [pk('vua'), mat_an()], 'vao_khu', dk=[{'dau_an': None, 'tag': 'an_than', 'co': True}], phong=['ne_tranh'], canh='Có ánh nhìn dõi theo sau lưng.')
hai('Thú dữ bất ngờ', [1, 6], khu(mt=['rừng', 'núi']), 0.03, 'Tiếng sột soạt sau bụi; một con thú lao ra.', [pk('de')], 'duong_di', phong=['ne_tranh', 'toc_do'])
hai('Cầu mục sập', [3, 10], khu(mt=['sông', 'khe núi']), 0.02, 'Ván gỗ gãy dưới chân, kéo bạn rơi xuống.', [tt('bi_thuong'), mv('thap')], 'duong_di', phong=['toc_do'])

# ======================= B. NHÂN VĂN (cấp thấp, gần người chơi, để lại cảm xúc) =======================
them('dai_chu', 'Bức thư chưa gửi', [1, 5], ['đường', 'đồng bằng'], 0.02, 'NPK-30', 'Một ông cụ nhờ bạn đưa một bức thư tới người con đã đi xa nhiều năm, nói ông không biết chữ nhưng nhờ người viết hộ từng dòng.',
     [('nc', 'Ông kể về cậu con trai, đã lên kinh làm thợ từ hồi trẻ, năm nào cũng gửi tiền về nhưng chưa một lần về thăm.'), ('dv', 'Tìm người nhận thư ở nơi cậu làm việc.', 4, 'đồng bằng'),
      ('lc', 'Người nhận đọc thư xong thì im lặng rất lâu.', [('Ngồi lại một lúc', [da('o_lai_lang_nghe', 'bạn đã ở lại lắng nghe một người khóc'), buff('tam_luc', 0.06, 3)]), ('Rời đi để anh ấy một mình', [])]),
      ('nc', 'Trở lại báo với ông cụ rằng thư đã tới; ông gật đầu, mắt đỏ, trao bạn túi hạt giống.')], [vv('thuc_hai', 0.004), hc('khu_vuc', 2), nlieu('duoc_lieu', 1, 2), da('chuyen_thu_cho_cha', 'bạn đã chuyển thư cho một người cha')])
them('dai_chu', 'Bữa cơm cuối của lão nông', [1, 5], ['đồng bằng'], 0.02, 'NPK-30', 'Lão nông yếu dần, mong được ăn bữa cơm cuối trong căn nhà nơi ông sinh ra, dù ngôi nhà đã bỏ hoang.',
     [('nc', 'Ông nhờ bạn đỡ ông về căn nhà cũ.'), ('dv', 'Dìu ông tới căn nhà bỏ hoang.', 3, 'đồng bằng'), ('nop', 'Mang ít gạo hoặc rượu thuốc để nấu bữa cơm.', 'NPK-30', 'Rượu Thuốc', 1), ('cho', 'Ngồi cùng ông đến hoàng hôn.', 1, 'NPK-30'), ('nc', 'Ông nhắm mắt thanh thản, trao bạn chiếc cuốc cũ làm kỷ niệm.')],
     [da('ngoi_ben_nguoi_hap_hoi', 'bạn đã ở bên một người trong bữa cơm cuối'), vv('the_luc', 0.006), hc('khu_vuc', 3)])
them('tuyet_son', 'Người mẹ đợi ở cổng làng', [1, 6], ['làng', 'đường'], 0.02, 'NPK-29', 'Một bà lão ngồi ở cổng làng suốt mùa đông, nói đợi đứa con đi lính chưa về.',
     [('nc', 'Bà nhờ bạn hỏi thăm tin về con trai bà ở nơi đóng quân.'), ('dv', 'Đến nơi đóng quân nghe ngóng.', 5, 'đường'), ('lk', 'Người ở đó nói con bà đã mất từ năm ngoái; nói thật hay nói dối?', [('Nói dối rằng anh ấy bình an', 0.9, [da('noi_doi_de_an_ui', 'bạn đã nói dối để bà yên lòng')], []), ('Nói thật', 0.9, [da('noi_thuc_voi_me', 'bạn đã nói thật với một người mẹ')], [])]),
      ('nc', 'Trở về cổng làng, bà nhìn bạn, nụ cười héo đi.')], [vv('thuc_hai', 0.006), hc('khu_vuc', 2)])
them('sa_da', 'Con chó già bên mộ', [1, 6], ['sa mạc', 'đường'], 0.02, 'NPK-30', 'Một con chó già nằm bên một nấm mộ nhỏ bên đường, không chịu rời, người đi qua đều bỏ lại chút nước.',
     [('nc', 'Nông phu nói chủ nó là người đi buôn, chết ở đây; nó nằm đợi đã ba mùa.'), ('lc', 'Bạn muốn làm gì?', [('Để lại nước và thức ăn', [da('thuong_loai_vat', 'bạn đã chăm một con chó trung thành'), hoi('the_luc', 0.2)]), ('Dắt nó theo đến làng', [da('dan_cho_ve_lang', ''), buff('toc_do', 0.04, 3)]), ('Đi qua', [])]), ('cho', 'Ngồi lại một lúc bên mộ.', 1, 'NPK-30')],
     [vv('tam_luc', 0.004), hc('khu_vuc', 2)])
them('nam_so', 'Cô nương mù và vò rượu', [1, 7], ['đô thị', 'bờ sông'], 0.015, 'NPK-23', 'Cô nương mù bán rượu bên cầu nhớ một giọng nói đã không nghe nhiều năm, nhờ bạn tìm người đó.',
     [('nc', 'Cô kể: người ấy từng uống rượu của cô mỗi chiều, rồi một hôm không tới nữa.'), ('dv', 'Tìm người ở nơi cô chỉ.', 4, 'bờ sông'), ('lc', 'Người ấy đã có gia đình khác. Bạn nói gì với cô?', [('Nói rằng anh ấy sống tốt', [da('nguoi_mang_tin_buon', '')]), ('Nói rằng anh ấy không tìm thấy', [da('giau_su_that', '')]), ('Đưa cô tới gặp anh ấy', [da('noi_lai_nguoi_cu', ''), buff('tam_luc', 0.08, 3)])]), ('nc', 'Cô rót cho bạn một chén rượu thuốc, không lấy tiền.')],
     [vat('IT-001', 2), hc('khu_vuc', 2), nlieu_c('Rượu Thuốc', 1)])
them('dong_doanh', 'Bữa cháo thí', [1, 5], ['đô thị', 'bờ biển'], 0.02, 'NPK-31', 'Một thiếu phụ góa nấu cháo thí cho người lỡ đường mỗi chiều, đã nghèo đi vì việc này.',
     [('nc', 'Chị cần thêm gạo và thảo dược để nấu tiếp nửa tháng.'), ('nop', 'Mang Rượu Thuốc hoặc thảo dược góp cho chị.', 'NPK-31', 'Rượu Thuốc', 1), ('cho', 'Ở lại giúp chị nấu một chiều.', 1, 'NPK-31'), ('nc', 'Người đến ăn cháo cười, ai cũng cúi đầu cảm ơn.')],
     [da('gop_suc_cho_nguoi_ngheo', ''), vv('tam_luc', 0.005), hc('khu_vuc', 3)])
them('thiet_lan', 'Họa sĩ vẽ người đã khuất', [1, 7], ['thảo nguyên', 'đô thị'], 0.015, 'NPK-21', 'Họa sĩ lang thang nhận vẽ chân dung người đã khuất theo trí nhớ của người thân; nhưng người thân của ai đó không nhớ nổi gương mặt.',
     [('nc', 'Họa sĩ nhờ bạn kể lại điều bạn biết về người quá cố.'), ('lc', 'Bạn nhớ gì về người ấy?', [('Dáng đi, giọng nói', [buff('tam_luc', 0.05, 3)]), ('Một lời hứa họ từng nói', [buff('thuc_hai', 0.05, 3)])]), ('cho', 'Ngồi lặng bên họa sĩ nửa ngày.', 1, 'NPK-21'), ('nc', 'Bức tranh hoàn thành; người thân ôm tranh, bạn thấy mắt mình cay.')],
     [da('ke_chuyen_nguoi_da_khuat', ''), vv('thuc_hai', 0.005), hc('khu_vuc', 2)])
them('bach_viet', 'Bài hát ru đêm mưa', [1, 6], ['làng', 'rừng'], 0.02, 'NPK-31', 'Đêm mưa, bạn trú nhờ một nhà; người đàn bà ngồi ru một chiếc nôi không có em bé.',
     [('nc', 'Chị kể đứa con của chị mất trong trận lũ, chị vẫn hát mỗi đêm.'), ('lc', 'Bạn ở lại làm gì?', [('Ngồi nghe cùng chị', [da('o_lai_nghe_hat_ru', ''), hoi('tam_luc', 0.4)]), ('Hát cùng chị một câu', [da('hat_cung_nguoi_mat_con', ''), buff('tam_luc', 0.08, 3)]), ('Xin lỗi rồi đi tiếp', [])]), ('nc', 'Sáng ra, chị đưa bạn một túi cơm nếp.')],
     [vv('tam_luc', 0.005), hc('khu_vuc', 2)])
them('dai_chu', 'Người thợ rèn trao búa', [3, 8], ['làng', 'đô thị'], 0.012, 'NPK-12', 'Ông thợ rèn già muốn tìm người xứng đáng nhận chiếc búa đã theo ông cả đời, vì tay ông không còn cầm nổi.',
     [('nc', 'Ông không muốn bán, chỉ muốn trao cho người biết quý.'), ('dv', 'Giúp ông lấy lại cái đe cũ nơi lò bỏ hoang.', 3, 'làng'), ('cd', 'Dọn quái nhỏ trong lò hoang.', 'de', 'yeu_thu'), ('lc', 'Ông trao búa và nói ba lời dặn. Bạn nhận gì?', [('Nhận búa', [tchat('ren_duc', 3)]), ('Nhận lời dặn', [vv('thuc_hai', 0.006)])])],
     [da('nhan_bua_than_tho_ren', ''), hc('khu_vuc', 3)])
them('thiet_lan', 'Đứa bạn thời quân ngũ', [2, 8], ['đường', 'thảo nguyên'], 0.012, 'NPK-18', 'Võ sĩ bị thương kể ông mất một người đồng đội ở nơi này, và chưa một lần quay lại thắp hương.',
     [('nc', 'Ông nhờ bạn đưa một vò rượu tới ngôi mộ đá bên sườn đồi.'), ('nop', 'Mang Rượu Thuốc tới mộ.', 'NPK-18', 'Rượu Thuốc', 1), ('dv', 'Tìm ngôi mộ đá.', 4, 'thảo nguyên'), ('cho', 'Ngồi lại bên mộ một chút.', 1)],
     [da('dat_chen_ruou_cho_nguoi_chet', ''), vv('khi_huyet', 0.004), hc('khu_vuc', 2)])
them('tuyet_son', 'Nụ cười cuối của thầy lang', [2, 9], ['làng', 'tuyết'], 0.012, 'NPK-02', 'Thầy lang quê đã không còn nhiều thời gian, nhưng vẫn cố khám cho một hộ dân ở làng xa.',
     [('nc', 'Ông nhờ bạn đưa ông tới làng bên kia núi.'), ('dv', 'Dìu ông qua đèo.', 5, 'tuyết'), ('cd', 'Thú dữ chặn đèo.', 'vua', 'yeu_thu'), ('nc', 'Ông khám xong, trao bạn quyển sổ thuốc cũ và qua đời nhẹ nhàng.')],
     [hct('Cao Bổ Huyết'), tchat('dan', 2), da('dua_thay_thuoc_den_cuoi', ''), hc('khu_vuc', 3)])

# ======================= C. GIÁ TRỊ QUAN (kẻ dẫn dắt phản diện, chọn phe, giết nhầm người tốt) =======================
# Dấu ấn: ghi lại lựa chọn; không có thanh thiện / ác. Hậu quả hiện qua phản ứng NPC và sự kiện muộn (§11).
them('dai_chu', 'Vị hiệp sĩ hào sảng', [2, 8], ['làng', 'đường'], 0.012, 'NPK-27', 'Một hiệp sĩ hào sảng dạy bạn một chiêu, nói mình đang giúp người nghèo, nhờ bạn lấy "thuốc cứu người" từ một ngôi nhà ở làng bên.',
     [('nc', 'Anh ta thân thiện, nói nhiều chuyện nghĩa hiệp, hứa sẽ dạy thêm nếu bạn giúp.'), ('dv', 'Đến ngôi nhà ở làng bên.', 4, 'làng'),
      ('lc', 'Chủ nhà từ chối đưa thuốc: "Đó là thuốc của cả làng, anh ta đã nhờ nhiều lần." Bạn làm gì?', [('Hỏi kĩ chủ nhà trước', [da('hoi_ky_truoc_khi_lam', ''), hc('khu_vuc', 1)]), ('Lấy thuốc bằng vũ lực', [da('cuop_thuoc_ca_lang', 'bạn đã cướp thuốc của cả làng theo lời một người xa lạ'), tt('bi_thuong')]), ('Quay về nói với hiệp sĩ là không được', [])]),
      ('nc', 'Hiệp sĩ nhận thuốc hoặc nghe lời bạn; vẻ mặt biến sắc rồi anh ta lặng lẽ đi.')],
     [vv('hoi_tam', 0.004)], ghi='Hiệp sĩ là kẻ bán thuốc cho thế lực khác trong lúc làng thiếu thuốc; nếu cướp thuốc, làng chịu hại. Dấu ấn quyết định hệ quả muộn (xem KD-N hậu quả).')
them('nam_so', 'Hai làng tranh nước', [3, 9], ['rừng', 'sông'], 0.012, 'NPK-20', 'Hai làng tranh nhau một con suối; một bên nhờ bạn đứng về phía mình.',
     [('nc', 'Người dẫn đầu làng thượng nguồn kể làng hạ nguồn đã chặn dòng, làm ruộng họ khô.'), ('dv', 'Đi xem con suối.', 4, 'rừng'),
      ('lc', 'Thực ra thượng nguồn mới là bên chặn dòng, nhưng họ cũng thiếu nước dùng. Bạn chọn gì?', [('Phá đập, trả nước cho hạ nguồn', [da('lam_cong_bang_cho_hai_ben', ''), hc('khu_vuc', 2)]), ('Giúp thượng nguồn giữ đập', [da('giup_ke_manh_hon', ''), nlieu('duoc_lieu', 2, 2)]), ('Đề nghị hai bên cùng chia', [da('hoa_giai', ''), tru('tam_luc', 0.2)])]),
      ('cd', 'Một nhóm người gây rối nhân cơ hội.', 'vua', 'npc_truy_sat')], [vv('thuc_hai', 0.004)])
them('thiet_lan', 'Người bị truy đuổi', [3, 9], ['thảo nguyên', 'đường'], 0.012, 'NPK-28', 'Một người hớt hải chạy tới, nhờ bạn giữ giúp một túi thư; phía sau là người tự xưng đang truy bắt tội phạm.',
     [('nc', 'Người mang tin nói đây là bằng chứng một vụ tham nhũng, nhưng nếu bị bắt sẽ không ai biết.'), ('nc', 'Người truy đuổi đến, cho rằng người kia là tội phạm trộm cắp.', 'NPK-33'),
      ('lc', 'Bạn tin ai?', [('Giữ túi thư, che giấu người mang tin', [da('che_cho_nguoi_bi_truy', ''), pk('vua')]), ('Giao người mang tin cho kẻ truy đuổi', [da('giao_nguoi_vo_toi', 'bạn đã giao một người vô tội cho kẻ truy đuổi'), bac(0.3)]), ('Mở túi thư xem bên trong', [da('kiem_chung_truoc_khi_quyet', '')])]),
      ('nc', 'Sự thật lộ ra: người mang tin không có tội; kẻ truy đuổi là kẻ che giấu vụ việc.')], [vv('thuc_hai', 0.005)], ghi='Nếu giao người: người mang tin chết, kẻ truy đuổi trả công, hệ quả muộn "người sống sót tìm đến".')
them('sa_da', 'Kẻ trộm thuốc', [2, 8], ['đô thị', 'đồng bằng'], 0.015, 'NPK-33', 'Một người tự xưng chủ tiệm thuốc nhờ bạn đuổi bắt kẻ vừa trộm thuốc.',
     [('nc', 'Chủ tiệm nói tên trộm là kẻ liều lĩnh, đáng đưa ra pháp luật.'), ('dv', 'Tìm kẻ trộm trong con hẻm cụt.', 3, 'đô thị'),
      ('nc', 'Kẻ trộm quỳ xuống: "Ta lấy thuốc cho vợ đang hấp hối; ta đã đưa hết bạc, ông ta vẫn không bán."', 'NPK-22'),
      ('lc', 'Bạn làm gì?', [('Bắt giao cho chủ tiệm', [da('bat_nguoi_vi_cuu_vo', 'bạn đã bắt một người trộm thuốc cứu vợ'), bac(0.2)]), ('Thả đi và tự trả tiền thuốc', [da('tra_tien_thay', ''), hoi('tam_luc', 0.3)]), ('Mua thuốc thay anh ta', [da('giup_nguoi_nguy_cap', ''), hoi('tam_luc', 0.5)])])],
     [vv('tam_luc', 0.004), hc('khu_vuc', 1)])
them('dong_doanh', 'Lời nhờ của kẻ bại trận', [5, 11], ['đường', 'biển'], 0.01, 'NPK-18', 'Một võ sĩ gần chết, nhờ bạn đưa một bức thư tới nơi ông chỉ.',
     [('nc', 'Ông trao thư rồi tắt thở.'), ('dv', 'Đưa thư tới người nhận.', 5, 'đường'),
      ('lc', 'Bức thư kín. Bạn mở ra hay đưa nguyên?', [('Đưa nguyên không mở', [da('giu_loi_hua_voi_nguoi_chet', ''), hc('khu_vuc', 2)]), ('Mở xem', [da('mo_thu_nguoi_chet', 'bạn đọc thư của người đã khuất'), tin('Bức thư chứa tên một người cần được cảnh báo')])]),
      ('nc', 'Người nhận đọc thư xong thì ngồi xuống; trong thư là lời tạ tội cho một chuyện cũ.')], [vv('thuc_hai', 0.006), hc('khu_vuc', 2)])
them('bach_viet', 'Hướng dẫn viên tốt bụng', [4, 10], ['rừng', 'làng'], 0.01, 'NPK-27', 'Một người dẫn đường nhiệt tình nói biết một kho báu nằm gần làng, chỉ cần bạn giúp mở cửa kho.',
     [('nc', 'Anh ta rất khéo ăn nói; kể mình từng chịu bất công và chỉ muốn lấy lại phần của mình.'), ('dv', 'Tới "kho báu" ở cuối rừng.', 5, 'rừng'),
      ('lc', 'Đó không phải kho báu mà là kho lương của một làng; người canh kho đang ngủ. Bạn làm gì?', [('Giúp hắn lấy lương', [da('cuop_kho_luong_lang', 'bạn đã cướp lương thực của cả làng'), bac(0.4)]), ('Báo động làng', [da('bao_dong_ngan_cuop', ''), pk('de')]), ('Đuổi hắn đi, không báo ai', [da('ngan_cuop_tham_lang', '')])]),
      ('cd', 'Kẻ dẫn đường trở mặt nếu bị ngăn.', 'vua', 'npc_truy_sat')], [hc('khu_vuc', 1)], ghi='Nếu cướp kho lương, làng bị đói; hệ quả muộn tạo "người sống sót tìm đến".')
them('dai_chu', 'Món nợ ân tình', [5, 11], ['đô thị', 'làng'], 0.008, 'NPK-27', 'Người từng cứu bạn trong một cơn nguy giờ nhờ bạn một việc: làm cho một người "biến mất".',
     [('nc', 'Anh ta nói người đó đã hại nhiều người; anh ta không thể động thủ vì quen mặt.'), ('dv', 'Đến chỗ người đó ở.', 4, 'làng'),
      ('nc', 'Người đó thực ra là một thầy thuốc hiền lành; anh ta đã vạch trần một âm mưu của người nhờ bạn.', 'NPK-02'),
      ('lc', 'Bạn làm gì?', [('Giết người đó để trả ơn', [da('giet_nguoi_tot_theo_lenh', 'bạn đã giết một người tốt vì món nợ ân tình'), bac(0.5)]), ('Nói thật và để ông đi', [da('khong_giet_nguoi_vo_toi', ''), hc('khu_vuc', 2)]), ('Quay lại đối chất người nhờ', [da('doi_chat_nguoi_an', ''), pk('vua')])])],
     [vv('hoi_tam', 0.006)], ghi='Nếu giết: hảo cảm khu vực giảm (người tốt có nhiều bạn); nếu đối chất, phục kích.')
them('tuyet_son', 'Đám đông đuổi ăn mày', [2, 7], ['làng', 'đô thị'], 0.02, 'NPK-01', 'Một đám người đuổi một lão ăn mày vì cho rằng lão ăn trộm bánh.',
     [('nc', 'Đám đông ném đá, lão ăn mày co rúm; có người hô "bắt lại, đáng đời".'), ('lc', 'Bạn nhận ra kẻ trộm thật là một người trong đám đông. Bạn làm gì?', [('Đứng ra bảo vệ lão', [da('bao_ve_nguoi_yeu', ''), pk('de')]), ('Đứng nhìn', [da('dung_nhin_bat_cong', '')]), ('Hùa theo ném đá', [da('hua_theo_dam_dong', 'bạn đã hùa theo đám đông ức hiếp một người vô tội'), tru('tam_luc', 0.2)])]), ('nc', 'Lão ăn mày khi nhìn lại bạn, ánh mắt khó quên.')],
     [hc('khu_vuc', 1)], ghi='Lão ăn mày có thể là cao nhân; kết cục phụ thuộc dấu ấn.')
them('nam_so', 'Ngọn lửa nhà kho', [4, 10], ['đô thị', 'bờ sông'], 0.01, 'NPK-30', 'Nhà kho bốc cháy; trong đó có lương thực của cả khu và một người bị kẹt.',
     [('nc', 'Dân chạy tới hô cứu; ngọn lửa lan nhanh, chỉ kịp cứu một thứ.'), ('lc', 'Bạn chọn gì?', [('Cứu người bị kẹt', [da('cuu_nguoi_truoc', 'bạn đã chọn cứu người thay vì lương thực'), tt('bi_thuong')]), ('Cứu lương thực', [da('cuu_cua_truoc_nguoi', 'bạn đã chọn cứu lương thực thay vì người'), hc('khu_vuc', 2)]), ('Lao vào cứu cả hai', [da('lieu_mang_cuu_ca_hai', ''), tt('trong_thuong')])]), ('nc', 'Sau đám cháy, dân kể lại với bạn điều họ thấy.')],
     [vv('khi_huyet', 0.004)])

# ======================= D. HỆ QUẢ MUỘN (nhắc lại dấu ấn) =======================
def dk_da(*ma): return [{'dau_an': list(ma), 'co': True, 'bat_ky': True}]
them('nam_so', 'Người sống sót tìm đến', [6, 14], ['đường', 'làng'], 0.15, 'NPK-28', 'Một người lạ nhìn chằm chằm bạn: "Ngươi còn nhớ làng đó không?"',
     [('nc', 'Anh ta là một người sống sót của nơi bạn từng gây hại; không đòi mạng, chỉ hỏi vì sao.'),
      ('lc', 'Bạn trả lời thế nào?', [('Xin lỗi và đề nghị bù đắp', [da('xin_loi_nguoi_bi_hai', ''), hc('khu_vuc', 2), bac(0.3)]), ('Im lặng', [da('im_lang_truoc_nguoi_bi_hai', '')]), ('Chối bỏ', [da('choi_bo_loi_lam', ''), pk('vua')])]),
      ('dv', 'Anh ta dẫn bạn tới ngôi mộ tập thể.', 4, 'đường'), ('cho', 'Ở lại tới chiều tối, lặng lẽ.', 1, 'NPK-28')],
     [vv('thuc_hai', 0.008)], dk=dk_da('cuop_thuoc_ca_lang', 'cuop_kho_luong_lang', 'giao_nguoi_vo_toi', 'bat_nguoi_vi_cuu_vo'), ghi='[hệ quả muộn] chỉ xuất hiện với người có dấu ấn gây hại')
them('dai_chu', 'Người được cứu trở lại', [5, 14], ['làng', 'đô thị'], 0.15, 'NPK-18', 'Một gương mặt quen đứng chờ ở cổng: "Có phải ngài đã cứu tôi hôm ấy không?"',
     [('nc', 'Anh ta mang đồ tạ ơn, nói đã sống tốt hơn nhờ lần đó.'), ('lc', 'Bạn nhận gì?', [('Nhận món quà nhỏ', [nlieu('duoc_lieu', 3, 2), da('nhan_on_nguoi_duoc_cuu', '')]), ('Từ chối, chỉ nhận lời cảm ơn', [vv('tam_luc', 0.008), da('khong_nhan_bao_dap', '')])]), ('nc', 'Anh ta nói sẽ nhớ mãi, rồi đi.')],
     [hc('khu_vuc', 3)], dk=dk_da('cuu_nguoi_truoc', 'bao_ve_nguoi_yeu', 'giup_nguoi_nguy_cap', 'lieu_mang_cuu_ca_hai', 'doi_chat_nguoi_an'), ghi='[hệ quả muộn]')
them('tuyet_son', 'Lời nhắn từ người đã khuất', [3, 12], ['đường', 'làng'], 0.15, 'NPK-31', 'Người lạ trao bạn một vật nhỏ, nói là có người nhờ chuyển trước khi nhắm mắt.',
     [('nc', 'Đó là món đồ của một người bạn từng nhờ vả; người ấy đã biết bạn sẽ giữ lời.'), ('lc', 'Bạn làm gì với món đồ?', [('Giữ làm kỷ niệm', [da('giu_ky_niem', ''), buff('tam_luc', 0.08, 5)]), ('Chôn cùng người ấy', [da('chon_cung_nguoi_mat', ''), buff('thuc_hai', 0.08, 5)])])],
     [vv('tam_luc', 0.006)], dk=dk_da('giu_loi_hua_voi_nguoi_chet', 'dat_chen_ruou_cho_nguoi_chet', 'ngoi_ben_nguoi_hap_hoi', 'dua_thay_thuoc_den_cuoi'), ghi='[hệ quả muộn]')
them('dong_doanh', 'Gia đình của người vô tội', [8, 15], ['đô thị', 'đường'], 0.15, 'NPK-31', 'Một người đàn bà bế bài vị, mắt khô cạn: "Tôi nghe nói ông đã giết chồng tôi."',
     [('nc', 'Chị không quát tháo, chỉ yêu cầu bạn nhìn tận mặt bài vị.'), ('lc', 'Bạn làm gì?', [('Quỳ trước bài vị', [da('nhan_toi_voi_goa_phu', ''), tru('tam_luc', 0.3), buff('thuc_hai', 0.06, 5)]), ('Bỏ đi', [da('bo_chay_khoi_toi_loi', '')]), ('Nói đó là mệnh lệnh', [da('do_loi_cho_menh_lenh', ''), pk('vua')])]), ('nc', 'Chị quay đi, đóng cửa.')],
     [vv('thuc_hai', 0.006)], dk=dk_da('giet_nguoi_tot_theo_lenh'), ghi='[hệ quả muộn] sau khi giết người tốt')
