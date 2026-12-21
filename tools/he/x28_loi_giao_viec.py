"""x28_loi_giao_viec.py — sinh bản giao việc lời thoại theo cụm (the_gioi/loi_thoai/Cxx-*.md) và danh sách khoá máy đọc
(the_gioi/loi_thoai/khoa.json) từ MỘT chỗ (CUM bên dưới), để bản giao việc và bộ kiểm (x28_kiem_loi.js) không lệch nhau.
Đặc tả: the_gioi/166. Sửa cụm / khoá ở đây rồi chạy lại: PYTHONIOENCODING=utf-8 python3 tools/he/x28_loi_giao_viec.py
Mọi khoá, số câu: TẠM."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'the_gioi', 'loi_thoai')

NGUOI_KE = 'Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách)'
NPC = 'Nhân vật (NPC) nói với người chơi; dùng `{toi}` / `{ban}`; giọng theo tính cách (00 §6)'

CUM = [
 dict(ma='C01', ten='nhac-nho', tieu='Nhắc nhở', ai=NGUOI_KE, o='dòng nhật ký, thông báo nhỏ khi một trạng thái của nhân vật hoặc thế giới vừa đổi',
  muc='Báo cho người chơi biết điều cần để ý, **không hiện số**, không giải thích cơ chế; gợi việc nên làm khi tự nhiên.',
  co=['thu_hoan', 'hon_loan', 'cua_gat', 'thue_nang', 'le_hoi', 'phien_cho'], toi_thieu=4,
  khoa=[('nhac.doi.nhe', 'bắt đầu đói'), ('nhac.doi.nang', 'đói lả, sức giảm'), ('nhac.het_luong_thuc', 'túi hết đồ ăn'),
        ('nhac.het_bac', 'hết tiền'), ('nhac.no_den_han', 'khoản nợ sắp tới hạn'), ('nhac.bi_thuong.nhe', 'bị thương nhẹ'),
        ('nhac.bi_thuong.nang', 'trọng thương'), ('nhac.tam_luc_can', 'tâm lực cạn, khó tu'), ('nhac.tinh_luc_can', 'mệt, hết sức đi lại trong tháng'),
        ('nhac.binh_canh', 'tu hành chạm bình cảnh'), ('nhac.ban_bo', 'vừa đạt bán bộ cảnh giới mới'), ('nhac.len_nac', 'vừa lên một nấc'),
        ('nhac.tin_moi', 'có tin mới nghe được'), ('nhac.thu_lan_toi', 'thú dữ tràn về gần {nut}'), ('nhac.phi_gan', 'có thổ phỉ quanh đây'),
        ('nhac.tac_duong', 'đường tới {nut_ke} đang tắc (bão, tuyết)'), ('nhac.bi_truy_na', 'bạn đang bị truy nã'), ('nhac.tui_day', 'túi đầy'),
        ('nhac.do_sap_hong', 'đồ ăn tươi sắp hỏng'), ('nhac.cao_thi_moi', '{nut} vừa dán cáo thị mới'), ('nhac.su_kien_sap_toi', '{su_kien} sắp diễn ra'),
        ('nhac.doi_mua', 'sang {mua}')],
  tot=['Bụng bắt đầu cồn cào.', 'Túi lương khô đã trống trơn.', 'Vết thương rỉ máu, nên tìm thầy thuốc.', 'Chân khí đi tới đây thì nghẽn lại, như gặp vách đá.',
       'Nghe đâu {thu} đã tràn về gần {nut}.', 'Đường sang {nut_ke} đang tắc vì bão.', 'Cổng {nut} vừa dán cáo thị mới.', 'Gió đã chuyển, trời sang {mua}.'],
  xau=['Thanh đói của bạn còn 20 %. (hiện số, nói cơ chế)', 'Bạn ơi bạn đói rồi đó nha! (giọng trẻ con, hiện đại)', 'Tâm lực < 10, hãy dùng đan. (số, lệnh)']),
 dict(ma='C02', ten='dap-hanh-dong-loi', tieu='Lời đáp hành động lõi', ai=NGUOI_KE, o='nhật ký sau khi người chơi làm xong một việc lõi (đi, nghỉ, mua bán, tu, đánh, săn, hái, làm thuê)',
  muc='Kể ngắn kết quả, có chút hình ảnh; kết quả xấu nói thẳng; không lặp lại tên nút bấm.',
  co=['yen', 'hon_loan', 'le_hoi', 'het_cho', 'song', 'mo', 'suoi_nong'], toi_thieu=4,
  khoa=[('hd.di.toi', 'tới nơi'), ('hd.di.gap_chuyen', 'đang đi thì gặp chuyện (dẫn sang sự kiện)'), ('hd.nghi.quan', 'nghỉ ở quán'),
        ('hd.nghi.ngoai_troi', 'ngủ ngoài trời'), ('hd.mua.thanh', 'mua được {mon}'), ('hd.mua.thieu_bac', 'không đủ tiền'), ('hd.mua.het_hang', 'chợ hết {mon}'),
        ('hd.ban.thanh', 'bán được {mon} giá {gia}'), ('hd.ban.ep_gia', 'bị ép giá'), ('hd.tu.tien', 'tu có tiến'), ('hd.tu.khong_tien', 'tu không tiến'),
        ('hd.tu.binh_canh', 'mài bình cảnh'), ('hd.chien.thang', 'thắng'), ('hd.chien.thua', 'thua'), ('hd.chien.chay', 'chạy thoát'),
        ('hd.san.duoc', 'săn được {thu}'), ('hd.san.trang_tay', 'săn về tay trắng'), ('hd.hai.duoc', 'hái / khai được {mon}'), ('hd.hai.trang_tay', 'hái không được gì'),
        ('hd.lam_thue.xong', 'làm thuê xong, nhận công'), ('hd.lam_thue.bi_quyt', 'bị quỵt công')],
  tot=['Bạn tới {nut} khi trời vừa sẩm tối.', 'Một đêm ngủ dưới gốc cây, sương ướt cả vai áo.', 'Bạn trả {gia}, cầm {mon} về.', 'Chủ sạp lắc đầu: {mon} đã hết từ sáng.',
       'Một đêm ngồi tĩnh, chân khí trôi êm hơn hôm qua.', 'Đối thủ gục xuống, bạn thở dốc đứng dậy.', 'Rạp người trong bụi cả ngày, bạn về tay trắng.', 'Xong việc, chủ nhà dúi cho bạn {gia}.'],
  xau=['Bạn đã thực hiện hành động Mua thành công. (máy móc)', 'Bạn nhận 35 bạc. (số)', 'Bạn chiến thắng vẻ vang rực rỡ huy hoàng! (sáo, dài)']),
 dict(ma='C03', ten='chao-hoi', tieu='Chào hỏi', ai=NPC, o='câu đầu tiên trong hộp thoại khi người chơi bắt chuyện',
  muc='Cho người chơi cảm thấy ngay thái độ và tính cách người kia. Viết **mục chung cho mỗi mức thái độ** trước (5 mức × 3 khoá), rồi mục riêng cho tag, thân phận.',
  co=['hon_loan', 'le_hoi', 'thu_hoan'], toi_thieu=5,
  khoa=[('chao.lan_dau', 'gặp lần đầu'), ('chao.gap_lai', 'gặp lại trong vài tháng'), ('chao.lau_ngay', 'lâu ngày mới gặp')],
  them='Phủ tối thiểu: mỗi khoá × mỗi mức thái độ (`td==…`) ít nhất 3 câu; mỗi trục tính cách ít nhất 2 mục riêng; các thân phận `tang_nhan`, `dao_si`, `quan_lai`, `thuong_nhan`, `ma_dao`, `khat_cai` ít nhất 1 mục riêng. Tổng khoảng 200 câu.',
  tot=['{Ban} đi đường xa tới đây à? Ngồi đi.', 'Lại là {ban}. Lần này cần gì?', 'Bần tăng đợi thí chủ đã lâu… à không, chỉ là trùng hợp.', 'Hừ. Đứng xa ra một chút.',
       '{Toi} nghe danh {ban} rồi. Rượu ở đây không ngon, nhưng uống được.', 'Lâu quá không gặp. {Toi} cứ tưởng {ban} bỏ mạng ngoài kia rồi.', 'Mua gì thì nói, không mua thì đừng che sạp.'],
  xau=['Xin chào bạn, tôi là người tham lam. (gọi tên tính cách, «bạn» thay cho {ban})', 'Chào huynh đệ! (tự gán giới người chơi)', 'Kính chào quý khách, chúc quý khách một ngày tốt lành. (hiện đại)']),
 dict(ma='C04', ten='tro-chuyen', tieu='Trò chuyện, tán gẫu', ai=NPC, o='khi người chơi chọn «Trò chuyện»; NPC nói một câu về chủ đề hợp với mình',
  muc='Cho người chơi thấy người này sống thế nào, nghĩ gì về nơi đó, có chuyện gì đang xảy ra; đôi khi hỏi ngược người chơi.',
  co=['yen', 'bat_on', 'hon_loan', 'thu_hoan', 'doi_kem', 'le_hoi', 'phien_cho', 'chien_gan', 'thue_nang', 'cua_gat', 'song', 'mo'], toi_thieu=5,
  khoa=[('tro_chuyen.thoi_tiet', 'mùa, trời'), ('tro_chuyen.cong_viec', 'việc làm theo `{nghe}` / thân phận'), ('tro_chuyen.noi_nay', 'nhận xét về {nut} theo tình hình (cờ)'),
        ('tro_chuyen.than_than', 'than thở (tiền, vợ con, võ công, chủ trên)'), ('tro_chuyen.hoi_ban', 'hỏi người chơi một câu'), ('tro_chuyen.khuyen', 'khuyên một câu theo tính cách'),
        ('tro_chuyen.ke_chuyen_cu', 'kể chuyện cũ, giang hồ xưa')],
  them='Khoá `tro_chuyen.noi_nay` phải có mục riêng cho các cờ trong danh sách. Tổng khoảng 200 câu.',
  tot=['Mùa này mưa dầm, đường lên núi trơn như mỡ.', 'Rèn kiếm cả đời, {toi} vẫn chưa rèn được thanh nào vừa ý.', 'Thuế má dạo này nặng quá, làm cả tháng chẳng còn mấy.',
       'Từ khi thú tràn về, chẳng ai dám ra bãi sau làng nữa.', '{Ban} từ đâu tới? Giọng nghe lạ tai.', 'Đi đường thì đi ban ngày. Ban đêm ngoài kia không phải chỗ của người.', 'Hồi {toi} còn trẻ, giang hồ chưa loạn như bây giờ.'],
  xau=['Thời tiết hôm nay có nhiệt độ 25 độ. (số, hiện đại)', 'Tôi là thợ rèn, nghề của tôi là rèn. (vô vị)', 'Theo cơ chế, thuế tăng làm phồn thịnh giảm. (nói cơ chế)']),
 dict(ma='C05', ten='dap-loi', tieu='Đáp lời yêu cầu', ai=NPC, o='khi người chơi nhờ, mặc cả, biếu quà, đe doạ; NPC đáp',
  muc='Đáp đúng kết quả (đồng ý / từ chối / ra giá…) mà vẫn đúng tính cách; câu từ chối nên có lý do khác nhau.',
  co=['hon_loan', 'doi_kem', 'thue_nang'], toi_thieu=4,
  khoa=[('dap.dong_y', 'nhận lời'), ('dap.tu_choi.khong_tin', 'từ chối vì chưa tin'), ('dap.tu_choi.ban', 'từ chối vì bận'), ('dap.tu_choi.so', 'từ chối vì sợ'),
        ('dap.tu_choi.doi_them', 'đòi thêm mới chịu'), ('dap.mac_ca.len', 'ra giá cao hơn'), ('dap.mac_ca.xuong', 'chịu bớt'), ('dap.mac_ca.dut', 'không bớt nữa'),
        ('dap.cam_on', 'cảm ơn'), ('dap.xin_loi', 'xin lỗi'), ('dap.qua.thich', 'nhận quà, thích'), ('dap.qua.khong_thich', 'nhận quà, không thích'),
        ('dap.qua.tu_choi', 'không nhận quà'), ('dap.de_doa.so', 'bị doạ, sợ'), ('dap.de_doa.khong_so', 'bị doạ, không sợ'), ('dap.cau_xin', 'NPC cầu xin')],
  them='Mỗi khoá có mục chung + ít nhất 3 mục riêng theo tính cách hợp nhất (ví dụ `dap.tu_choi.doi_them` cho `ta.tham`, `ta.co_hoi`). Tổng khoảng 200 câu.',
  tot=['Được, chuyện nhỏ. Mai {toi} làm.', 'Ta với {ban} chưa đến mức ấy.', 'Thêm {gia} nữa thì {toi} tính.', 'Giá đó là giá chót, không mua thì thôi.',
       'Thứ này… {toi} giữ, coi như nhớ ơn.', 'Doạ ai? Rút đao ra xem nào.', 'Xin {ban} tha cho, nhà {toi} còn mẹ già.'],
  xau=['Tôi từ chối vì độ thiện cảm chưa đủ 40. (số, cơ chế)', 'Không!!! (cụt, không lý do)', 'Ta là người nhút nhát nên ta sợ. (gọi tên tính cách)']),
 dict(ma='C06', ten='mo-ta-noi', tieu='Mô tả nơi (19 nơi bản thử Đại Dực)', ai=NGUOI_KE, o='thẻ nút khi người chơi tới hoặc mở bản đồ; đổi theo tình hình',
  muc='Cho mỗi nơi một **bản sắc** dễ nhớ (địa hình, nghề, đặc sản, chuyện đang âm ỉ), và cho thấy nơi đó đang yên hay đang loạn.',
  co=['yen', 'bat_on', 'hon_loan', 'le_hoi', 'phien_cho', 'thu_hoan', 'doi_kem'], toi_thieu=2,
  khoa=[(f'noi.{k}', v) for k, v in [
        ('duc_kinh', 'Dực Kinh: kinh đô ven sông Hoàng Thủy; quan lại, buôn bán; cửa có kiểm; các phe trong triều và tổ chức ngầm giành ảnh hưởng'),
        ('hac_duong', 'Hạc Dương Cổ Thành: thành cổ buôn dược (linh chi, nhân sâm), cạnh Hồ Hạc Dương, rừng sườn tây; bang thổ phỉ ăn chia trong thành'),
        ('lac_nhan', 'Lạc Nhạn Trấn: bến thuyền Nguyệt Giang; cá sông; bốn phe giành bến'),
        ('hac_tuyen', 'Hạc Tuyền Trấn: trấn trên đồi, suối nóng; thuốc ngâm; võ quán giữ trật tự; người man tộc qua lại'),
        ('phong_binh', 'Phong Bình Trấn: rìa cổ mộ hoang, suối Phong Bình; rượu thuốc, mật ong; hào tộc Chu Thị đặt giá'),
        ('kim_dai', 'Kim Đài Trấn: mỏ đồng của Lý Thị trên đồi; người ngoài không được vào mỏ'),
        ('cuc_khau', 'Cúc Khẩu Trấn: ngã sông Hà Bình Giang; đò, dược quý; bang thu tiền đò'),
        ('nhan_dai', 'Nhạn Đài Thôn: làng ven Hồ Nhạn Đài, cạnh Gò Nhạn Đài; đánh cá, săn gò; «đảng làng» thổ phỉ'),
        ('hanh_lo', 'Hạnh Lộ Trang: làng săn cạnh Đầm Hạnh Lộ; đội săn thú; mỏ bạc gần đầm'),
        ('thanh_ly', 'Thanh Lý Xóm: xóm quặng ven Hà Bình Giang, gần địa hoả; Cát Gia Trang giữ quặng'),
        ('nguyet_ly', 'Nguyệt Lý Thôn: làng trồng thuốc ven Nguyệt Giang, cạnh Bãi Lau; thú bãi lau hay phá ruộng'),
        ('ha_binh_lo_duc', 'Hà Bình Lò Đúc Thẩm Gia: lò đúc bên địa hoả, khói suốt ngày; cần quặng làng bên'),
        ('hao_nhac', 'Hạo Nhạc Kiếm Phái: kiếm phái trên núi Hạo Nhạc'), ('thien_son', 'Thiền Sơn Tự: chùa trên núi, có hàn đàm'),
        ('thach_hanh', 'Thạch Hành Sơn Mặc Lũy: lũy cơ quan trên núi đá, cạnh mỏ sắt'), ('tung_trung', 'Tùng Trung Sơn Môn: sơn môn trong bồn núi thông, có thác và mỏ đá'),
        ('vo_anh_cac', 'Vô Ảnh Các: hắc thị, hàng cấm và tin'), ('hac_phong_trai', 'Hắc Phong Trại: sào huyệt trong rừng, chỗ giấu kẻ truy nã'),
        ('khuyet_mon', 'Khuyết Môn Tử Vong Cốc: cấm địa trung lập cạnh cổ chiến trường; giao dịch ngầm giữa các nước')]],
  them='Mỗi nơi: 1 mục chung (khi rỗng, 2–3 câu biến thể) + 1 mục cho mỗi cờ hợp với nơi đó (ít nhất `co.hon_loan`, `co.le_hoi` hoặc `co.phien_cho`, `co.thu_hoan` nếu gần thú). Tổng khoảng 250 câu. Tên riêng trong bảng là tên trong game, dùng được.',
  tot=['Dực Kinh: tường thành xám chạy dọc sông Hoàng Thủy, thuyền chở lúa nối nhau vào bến.', 'Lò đúc Thẩm Gia đỏ lửa cả đêm, mùi sắt nung theo gió bay sang tận xóm bên.',
       '(cờ hỗn loạn) Cửa hàng ở Lạc Nhạn đóng im, bến vắng thuyền, chỉ còn mấy gã cầm gậy đi lại.', '(cờ phiên chợ) Phiên chợ Cúc Khẩu, đò chở hàng chen kín ngã sông.'],
  xau=['Đây là thành phố lớn với dân số 10.000 người. (số, hiện đại)', 'Nơi này đẹp và thú vị. (rỗng)', 'Hạc Tuyền là trấn có suối nóng giúp tăng 30 % tốc độ tu luyện. (cơ chế)']),
 dict(ma='C07', ten='dap-hanh-dong-theo-co', tieu='Lời đáp hành động theo cờ', ai=NGUOI_KE, o='nhật ký khi người chơi làm một nhánh hành động hiện theo tình hình (`165` §3.5)',
  muc='Kể kết quả đúng nhánh; nhánh «xấu» (hôi của, cướp ngục) giữ giọng khách quan, không khuyến khích.',
  co=['het_cho', 'hon_loan', 'thu_hoan', 'cua_gat', 'thue_nang', 'phien_cho', 'le_hoi', 'doi_kem', 'chien_gan', 'song', 'mo', 'suoi_nong', 'han_dam', 'thac', 'dam'], toi_thieu=3,
  khoa=[('hd.nghi_dem.chuong_ngua', 'ngủ chuồng ngựa'), ('hd.nghi_dem.tra_gap_doi', 'trả gấp đôi giành phòng'), ('hd.nghi_dem.ngu_nho', 'ngủ nhờ nhà dân'), ('hd.nghi_dem.ham_quan', 'trốn trong hầm quán'),
        ('hd.loan.hoi_cua', 'hôi của'), ('hd.loan.dep_loan', 'giúp dẹp loạn'), ('hd.loan.lanh_nan', 'lánh nạn'), ('hd.loan.bao_ke', 'bảo kê thương nhân'),
        ('hd.cho.dat_hang', 'đặt hàng trước'), ('hd.cho.buon_lau', 'buôn lậu ngoài cổng'), ('hd.cho.mua_chui', 'mua chui'), ('hd.cho.bay_sap', 'bày sạp bán'), ('hd.cho.phat_chan', 'phát chẩn'),
        ('hd.cong.xin_giay', 'xin giấy thông hành'), ('hd.cong.hoi_lo', 'hối lộ lính gác'), ('hd.cong.len_tuong', 'lẻn qua tường'), ('hd.cong.cai_trang', 'cải trang'),
        ('hd.thu.nhan_thuong', 'nhận thưởng tiễu thú'), ('hd.thu.dung_rao', 'dựng rào cùng dân'), ('hd.song.thue_do', 'thuê đò'), ('hd.song.danh_ca', 'đánh cá'), ('hd.song.dai_cat', 'đãi cát'),
        ('hd.dia.ngam_suoi', 'ngâm suối nóng'), ('hd.dia.ngoi_han_dam', 'ngồi hàn đàm'), ('hd.dia.nen_kinh_thac', 'nén kình dưới thác'), ('hd.mo.lam_phu', 'làm phu mỏ'), ('hd.mo.mua_quang', 'mua quặng tận mỏ'),
        ('hd.dam.hai_lau', 'hái lau, bắt ếch'), ('hd.chinh.dua_thu_hoa_giai', 'đưa thư hoà giải'), ('hd.chinh.kien_nghi', 'kiến nghị cùng dân'), ('hd.chien.tong_quan', 'tòng quân'),
        ('hd.lao.tham_tu', 'thăm tù'), ('hd.lao.chuoc_nguoi', 'chuộc người'), ('hd.lao.cuop_nguc', 'cướp ngục')],
  them='Mỗi khoá: câu kết quả tốt và câu kết quả xấu (ghi rõ trong `ghi_chu`: `tot` / `xau`), ít nhất 3 mỗi loại. Tổng khoảng 220 câu.',
  tot=['(tốt) Chuồng ngựa hôi, nhưng rơm khô và ấm; bạn ngủ một mạch tới sáng.', '(xấu) Sáng ra, túi tiền bên hông đã nhẹ đi.', '(tốt) Lính gác liếc quanh rồi đút bạc vào tay áo, đứng nghiêng sang một bên.',
       '(xấu) Lính gác cười khẩy, gọi thêm hai người tới.', '(tốt) Nước suối nóng thấm vào kinh mạch, người nhẹ hẳn.'],
  xau=['Bạn hôi của thành công, thật tuyệt! (khuyến khích việc xấu)', 'Bạn nhận +5 an ninh. (số, cơ chế)']),
 dict(ma='C08', ten='tin-don', tieu='Tin đồn', ai=NPC + '; người kể có thể phóng đại, nghi ngờ hoặc kể sai', o='khi trò chuyện, ở quán; tin có thể đã cũ',
  muc='Đưa tin về thế giới qua miệng người, đúng tính cách người kể (tham thì nhắc lợi, nhút nhát thì sợ, đa nghi thì «chưa chắc»).',
  co=['hon_loan', 'chien_gan', 'thu_hoan'], toi_thieu=4,
  khoa=[('tin.thu_tran', '{thu} tràn về {nut}'), ('tin.cuop_duong', 'cướp trên đường tới {nut_ke}'), ('tin.thu_linh_chet', '{nguoi} của {the_luc} chết'),
        ('tin.doi_thue', '{nut} tăng / giảm thuế'), ('tin.dai_hoi', '{su_kien} sắp mở'), ('tin.bi_canh', 'bí cảnh xuất hiện'), ('tin.gia_tang', 'giá {mon} tăng'),
        ('tin.gia_giam', 'giá {mon} giảm'), ('tin.mat_mua', 'mất mùa'), ('tin.chien', '{the_luc} sắp đánh nhau'), ('tin.ve_ban', 'kể lại việc người chơi đã làm (`{ten_ban}`)'),
        ('tin.thu_vuong', 'thú vương bị hạ / xuất hiện'), ('tin.cao_thi', 'cáo thị mới ở {nut}')],
  them='Mỗi khoá: mục chung + mục cho `ta.da_nghi` (kể kèm nghi ngờ), `ta.nhat_gan` (sợ), `ta.tham` hoặc `ta.co_hoi` (nhắc lợi), `ta.to_mo` (hỏi thêm). Tổng khoảng 150 câu.',
  tot=['Nghe nói {thu} đã xuống tới {nut}, cắn chết hai con trâu.', 'Người ta đồn thế, chứ {toi} chưa thấy tận mắt.', 'Giá {mon} lên rồi. Ai còn trong kho là phát tài.', 'Ai đó tên {ten_ban} mới hạ được con thú ở bãi sau. Có phải {ban} không?'],
  xau=['Sự kiện TH-01 đã được kích hoạt. (cơ chế)', 'Tin chính xác 100 %: … (số)']),
 dict(ma='C09', ten='cao-thi-tieng-dan', tieu='Cáo thị và tiếng dân về chính sách nơi chốn', ai='Cáo thị: giọng văn bản quan; tiếng dân: NPC nói', o='cổng, chợ, quán khi một thanh chính sách nơi đó đổi (`164`); tiếng dân khi trò chuyện',
  muc='Cho người chơi biết chính sách vừa đổi và dân nghĩ gì; cáo thị trang trọng, tiếng dân đời thường.',
  co=['thue_nang', 'cua_gat', 'hon_loan', 'doi_kem'], toi_thieu=3,
  khoa=[('cao_thi.thue.tang', 'tăng thuế'), ('cao_thi.thue.giam', 'giảm thuế'), ('cao_thi.cua.gat', 'siết cửa, cần giấy'), ('cao_thi.cua.mo', 'nới cửa'),
        ('cao_thi.vo.cam', 'cấm đánh nhau trong nơi'), ('cao_thi.vo.dai_dau', 'mở đài đấu có luật'), ('cao_thi.hang.cam', 'cấm buôn {mon}'), ('cao_thi.gioi_nghiem', 'giới nghiêm'),
        ('cao_thi.treo_thuong', 'treo thưởng diệt {thu} / bắt {nguoi}'), ('cao_thi.tuyen_nguoi', 'tuyển người'), ('cao_thi.cuu_doi', 'phát chẩn'),
        ('dan.than_phien.thue', 'dân kêu thuế'), ('dan.than_phien.cua', 'dân kêu cửa gắt'), ('dan.khen', 'dân khen người đứng đầu'), ('dan.kien_nghi', 'rủ nhau kiến nghị')],
  them='`cao_thi.*`: giọng cáo thị (mở đầu kiểu «Phụng lệnh…», «Nay…»), không `{toi}`/`{ban}`. `dan.*`: lời NPC. Tổng khoảng 120 câu.',
  tot=['Phụng lệnh trấn trưởng: kể từ đầu tháng, mỗi sạp nộp thêm {gia} tiền chợ.', 'Nay ban lệnh: người ngoài vào {nut} phải trình giấy thông hành.', 'Thuế thế này thì bán con mà nộp à?', 'Người đứng đầu năm nay được, có cháo phát mỗi sáng.'],
  xau=['Thanh thuế tăng từ 50 lên 60. (số, cơ chế)']),
 dict(ma='C10', ten='dan-truyen', tieu='Dẫn truyện', ai=NGUOI_KE, o='hộp thoại ngắn khi vào một nơi lần đầu, đầu tháng, đổi mùa, sự kiện bắt đầu',
  muc='Tạo không khí, nhịp; không đưa thông tin cơ chế; có thể gợi một việc nên để ý.',
  co=['yen', 'hon_loan', 'le_hoi', 'chien_gan', 'thu_hoan'], toi_thieu=3,
  khoa=[('truyen.vao_noi.thanh', 'lần đầu vào một thành'), ('truyen.vao_noi.tran', 'lần đầu vào một trấn'), ('truyen.vao_noi.thon', 'lần đầu vào một thôn'), ('truyen.vao_noi.son_mon', 'lần đầu tới một sơn môn'),
        ('truyen.vao_noi.hac_thi', 'lần đầu vào hắc thị / sào huyệt'), ('truyen.vao_noi.vung_thu', 'lần đầu vào vùng thú'), ('truyen.dau_thang', 'đầu tháng'),
        ('truyen.doi_mua.xuan', 'sang xuân'), ('truyen.doi_mua.ha', 'sang hạ'), ('truyen.doi_mua.thu', 'sang thu'), ('truyen.doi_mua.dong', 'sang đông'),
        ('truyen.su_kien.dai_hoi', 'đại hội mở'), ('truyen.su_kien.bi_canh', 'bí cảnh mở'), ('truyen.su_kien.giao_tranh', 'giao tranh nổ ra gần'), ('truyen.su_kien.thu_hoan', 'thú hoạn bắt đầu')],
  them='Tổng khoảng 100 câu. Có thể dài hơn lời nhân vật nhưng ≤ 2 câu.',
  tot=['Cổng thành mở ra, tiếng rao lẫn tiếng vó ngựa ùa tới.', 'Đường mòn tắt dần trong cỏ. Từ đây là đất của thú.', 'Gió bấc tràn về. Mùa đông năm nay đến sớm.', 'Trống trận dội từ phía bờ sông bên kia.'],
  xau=['Chào mừng bạn đến với Thành Trì! (hiện đại, tên loại nút)', 'Tháng 3 năm 1 bắt đầu. (số, máy móc)']),
]

def main():
    khoa = {c['ma']: {'toi_thieu': c['toi_thieu'], 'co': c['co'], 'khoa': [k for k, _ in c['khoa']]} for c in CUM}
    json.dump(khoa, open(os.path.join(OUT, 'khoa.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    tong = 0
    for c in CUM:
        p = os.path.join(OUT, f"{c['ma']}-{c['ten']}.md")
        L = [f"# {c['ma']} — {c['tieu']}", '',
             '> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.', '',
             '## Việc cần làm', f"Viết file `the_gioi/du_lieu/loi/vi/{c['ma']}.json` theo định dạng ở 00 §2, `\"cum\": \"{c['ma']}\"`.", '',
             f"- **Ai nói:** {c['ai']}.", f"- **Hiện ở đâu:** {c['o']}.", f"- **Mục đích:** {c['muc']}",
             f"- **Mỗi khoá tối thiểu:** {c['toi_thieu']} câu ở mục chung (`khi` rỗng).",
             f"- **Cờ dùng được trong `khi` (`co.<cờ>`):** {', '.join('`' + x + '`' for x in c['co'])}."]
        if c.get('them'): L.append(f"- **Thêm:** {c['them']}")
        L += ['', '## Khoá', '| Khoá | Khi nào dùng |', '|---|---|'] + [f'| `{k}` | {v} |' for k, v in c['khoa']]
        L += ['', '## Câu mẫu tốt', ''] + [f'- {x}' for x in c['tot']]
        L += ['', '## Câu mẫu xấu (đừng viết thế này)', ''] + [f'- {x}' for x in c['xau']]
        L += ['', '## Kiểm trước khi nộp', 'Danh sách ở 00 §9, rồi chạy:', '```', f"node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/{c['ma']}.json", '```', '']
        open(p, 'w', encoding='utf8').write('\n'.join(L)); tong += len(c['khoa'])
    print(len(CUM), 'cụm,', tong, 'khoá')

if __name__ == '__main__':
    main()
