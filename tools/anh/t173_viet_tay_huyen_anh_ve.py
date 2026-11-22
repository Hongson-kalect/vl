# -*- coding: utf-8 -*-
"""t173: CHUỖI VIẾT TAY cho Huyền Ảnh Vệ & Ngân Hình Môn (C0-01): 6 chuỗi riêng, có nhánh rẽ thật, địa điểm riêng (Bắc / Nam Trấn Phủ Ty, Chiếu Ngục, Ngân Hình Môn Tổng Nha).
Dùng t172lib_viet_tay. Chức vụ, không tên người. Ghi vào the_gioi/du_lieu/co_duyen_viet_tay_the_luc.json (giữ chuỗi của thế lực khác)."""
import t172lib_viet_tay as lib
lib.TL = 'C0-01'
from t172lib_viet_tay import *
TL = 'C0-01'
CHAINS = lib.CHAINS
TRIEUDINH, KHB, CKDM2, TNL2, HNKP2 = 'C0-02', 'C2-03', 'C1-01', 'C1-03', 'C2-02'
def tach(phan): return {'loai': 'tach_the_luc', 'the_luc': TL, 'phan': phan}
def ke_vi2(ten, ghi=''): return ke_vi(ten, ghi)
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:Đô Đốc Trấn Quốc', 'chuc_vu_con_nguoi:Thần Bộ', 'chuc_vu_con_nguoi:Chỉ Huy Đồng Tri', 'chuc_vu_con_nguoi:Bắc Trấn Phủ Ty Trấn Phủ Sứ']
CHI, DOC, THB, BAC, NAM, TH, KB = 'Chỉ Huy Đồng Tri', 'Đô Đốc Trấn Quốc', 'Thần Bộ', 'Bắc Trấn Phủ Ty Trấn Phủ Sứ', 'Nam Trấn Phủ Ty Trấn Phủ Sứ', 'Thiên Hộ', 'Kim Bài Bộ Đầu'

# ==================================================================================================
# 01  LỆNH TRÊN (thành viên, nấc 10-15): thanh lọc người nghe "mệnh lệnh"; bốn nhánh, hội tụ ở Chiếu Ngục
# ==================================================================================================
steps = [
 NC('A1', 'Chỉ Huy Đồng Tri gọi bạn vào phòng kín ở Ngân Hình Môn Tổng Nha, đặt xuống một danh sách: những người đã "nghe thấy mệnh lệnh". Lệnh thanh lọc mang một con dấu bạn chưa thấy bao giờ, không phải dấu của Đô Đốc Trấn Quốc. Ông chỉ nói: "Làm trước, hỏi sau."', CHI, 'A2', noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 NC('A2', 'Ở Chiếu Ngục, Bắc Trấn Phủ Ty Trấn Phủ Sứ đưa bạn xem sổ giam. Vài cái tên đã bị gạch, chữ mực còn ướt. Ông không nhìn vào mắt bạn.', BAC, 'A3', noi('Chiếu Ngục', 'NODE_01')),
 LC('A3', 'Mệnh lệnh trên tay bạn, nhưng con dấu khiến bạn bất an. Bạn làm gì?', [
     ('Thi hành đúng lệnh, bắt người trong danh sách', [da('thi_hanh_lenh_tren', '')], 'B1'),
     ('Điều tra nguồn gốc con dấu', [da('dieu_tra_con_dau', '')], 'C1'),
     ('Hỏi thẳng Đô Đốc Trấn Quốc', [da('hoi_thang_do_doc', '')], 'D1'),
     ('Báo riêng cho Thần Bộ của Ngân Hình Môn', [da('bao_than_bo', '')], 'E1')], BAC, noi('Chiếu Ngục', 'NODE_01')),
 # ---- B: thi hành ----
 DV('B1', 'Tới một thôn nhỏ ven Lạc Nhạn Trấn, nơi có tên đầu tiên trong danh sách.', ra_ngoai(5, 'đồng bằng'), 'B2'),
 CD('B2', 'Dân làng cầm cuốc chặn cửa nhà người bị bắt.', 'vua', 'npc_truy_sat', 'B3'),
 LC('B3', 'Người bị bắt là một lão nông già, chỉ "nghe tiếng ai đó gọi tên mình" trong giấc mơ. Bạn làm gì?', [
     ('Bắt lão về Chiếu Ngục theo lệnh', [da('bat_lao_nong_theo_lenh', 'bạn đã bắt một người chỉ vì nghe tiếng gọi trong mơ'), ch(8), qh(TRIEUDINH, 1, 0)], 'Z'),
     ('Làm ngơ, báo trên là không tìm thấy', [da('lam_ngo_danh_sach_thanh_loc', ''), qh(TL, 0, 1)], 'Z'),
     ('Đưa lão chạy khỏi vùng', [da('dua_lao_nong_tron', ''), qh(TL, 0, 3), pk('kho')], 'Z')], None, ra_ngoai(5, 'đồng bằng')),
 # ---- C: điều tra con dấu ----
 NC('C1', 'Nam Trấn Phủ Ty Trấn Phủ Sứ nghe xong, đóng cửa: "Con dấu này ta cũng chưa từng thấy trên giấy của triều đình. Nó hiện từ khi những tin về đại kiếp bắt đầu lan." Ông cho bạn một manh mối: nơi lệnh được chuyển tới.', NAM, 'C2', noi('Nam Trấn Phủ Ty', 'NODE_40')),
 DV('C2', 'Lần theo dấu người đưa lệnh tới một trạm nhỏ ngoài kinh.', ra_ngoai(6, 'đồng bằng'), 'C3'),
 CD('C3', 'Người giữ trạm không phải người thường; hắn ra tay để diệt khẩu.', 'rat_kho', 'npc_truy_sat', 'C4'),
 LC('C4', 'Trong người hắn có thư viết bằng thứ chữ lạ, và con dấu giống hệt. Bạn làm gì?', [
     ('Mang về cho Đô Đốc Trấn Quốc', [da('dua_bang_chung_cho_do_doc', ''), qh(TL, 2), tin('Con dấu không thuộc về triều đình')], 'Z'),
     ('Công bố cho giang hồ chính đạo', [da('cong_bo_con_dau_cho_giang_ho', ''), qh(CKDM, 3), qh(TL, 0, 3)], 'Z'),
     ('Giữ kín, tự điều tra tiếp', [da('giu_bang_chung_con_dau', ''), tin('Thư và con dấu lạ')], 'Z')]),
 # ---- D: hỏi Đô Đốc ----
 NC('D1', 'Đô Đốc Trấn Quốc tiếp bạn trong im lặng rất lâu: "Ta không ký lệnh này. Nhưng ta phải thi hành, vì nếu không thì cả Huyền Ảnh Vệ sẽ bị coi là phản." Ông nói như người đã mệt từ lâu.', DOC, 'D2', noi('Phòng Đô Đốc', 'NODE_03')),
 LC('D2', 'Đô Đốc hỏi bạn đứng ở đâu.', [
     ('Đứng cùng Đô Đốc, thi hành lệnh nhưng kín đáo giảm tay', [da('giam_tay_cung_do_doc', ''), qh(TL, 2)], 'Z'),
     ('Khuyên ông kháng lệnh, bạn ủng hộ', [da('khuyen_do_doc_khang_lenh', ''), qh(TL, 1), phe('phan_thien')], 'Z'),
     ('Nói rằng bạn chỉ làm việc theo pháp luật', [da('chi_lam_theo_phap_luat', '')], 'Z')], DOC, noi('Phòng Đô Đốc', 'NODE_03')),
 # ---- E: báo Thần Bộ ----
 NC('E1', 'Thần Bộ của Ngân Hình Môn đọc lệnh, nét mặt không đổi: "Ngân Hình Môn xưa nay làm theo luật, không theo con dấu." Ông muốn bạn làm một việc: tìm cho ra ai đang ra lệnh thật sự.', THB, 'C1', noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 # ---- Z: hội tụ ----
 NC('Z', 'Đêm ở Chiếu Ngục: tiếng xích, tiếng gió. Danh sách thanh lọc còn nguyên trên bàn, những gì bạn đã chọn đang bắt đầu có hậu quả.', None, 'Z1', noi('Chiếu Ngục', 'NODE_01')),
 CD('Z1', 'Có kẻ muốn cướp danh sách và các nhân chứng trong ngục.', 'rat_kho', 'npc_truy_sat', 'Z2', noi('Chiếu Ngục', 'NODE_01')),
 LC('Z2', 'Khi mọi việc tạm yên, Bắc Trấn Phủ Ty Trấn Phủ Sứ hỏi bạn: tiếp tục thanh lọc, đình chỉ, hay phá bỏ danh sách. Cả hai phía đều nhìn bạn.', [
     ('Tiếp tục thanh lọc theo lệnh trên', [da('tiep_tuc_thanh_loc', 'bạn đã tiếp tục thanh lọc dù biết lệnh không đến từ triều đình'), phe('theo_chi_thi'), ch(12), qh(TL, 3), qh(CKDM, 0, 3), qh(KHB, 0, 3)], 'END'),
     ('Đình chỉ, chờ Đô Đốc quyết', [da('dinh_chi_thanh_loc', ''), phe('trung_lap'), qh(TL, 1)], 'END'),
     ('Phá bỏ danh sách, thả người trong ngục', [da('pha_danh_sach_thanh_loc', 'bạn đã phá danh sách thanh lọc của Huyền Ảnh Vệ'), phe('phan_thien'), qh(TL, 0, 3), qh(CKDM, 3), qh(KHB, 2), ke_vi('Bắc Trấn Phủ Ty Trấn Phủ Sứ', 'bị phế')], 'END')], BAC, noi('Chiếu Ngục', 'NODE_01')),
 S('END', 'ket_thuc', 'Sáng hôm sau, một số cánh cửa Chiếu Ngục mở, một số đóng lại; và con dấu lạ vẫn chưa biến mất.', None),
]
chain('VT-C0-01-01', 'Lệnh trên của Huyền Ảnh Vệ & Ngân Hình Môn', 'chi_thanh_vien', [10, 15], 'chia_phe', 'Lệnh thanh lọc mang con dấu lạ tới tay bạn; không rõ ai là người ra lệnh thật.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Quyết định có thể phải trả bằng một mạng người.', 'Nối DK-10 (Huyền Ảnh Vệ thanh lọc) và doc 17 (Huyền Ảnh Vệ theo chỉ thị Tu Chân giới).', 0.02)

# ==================================================================================================
# 02  ÁN OAN NƠI CHIẾU NGỤC (thành viên cấp giữa, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Bắc Trấn Phủ Ty Trấn Phủ Sứ giao bạn một hồ sơ: một thương nhân bị buộc tội thông đồng với ngoại bang, án phải xong trong ba ngày.', BAC, 'A2', noi('Chiếu Ngục', 'NODE_01')),
 NC('A2', 'Đọc hồ sơ, bạn thấy bằng chứng chính là một lá thư mà nét bút không khớp với bất kỳ thư nào khác của thương nhân. Một Tiểu Kỳ cười gượng: "Cứ ký đi, trên đã ký rồi."', 'Tiểu Kỳ', 'A3', noi('Chiếu Ngục', 'NODE_01')),
 LC('A3', 'Bạn làm gì với hồ sơ?', [
     ('Thẩm vấn thương nhân trực tiếp', [da('tham_van_thuong_nhan', '')], 'B1'),
     ('Điều tra lá thư', [da('dieu_tra_la_thu_gia', '')], 'C1'),
     ('Ký án, giao xong việc', [da('ky_an_oan', 'bạn đã ký một bản án mà bạn nghi là oan'), ch(8)], 'END')], BAC),
 NC('B1', 'Thương nhân không kêu oan, chỉ hỏi một câu: "Nhà tôi còn ai không?" Ông kể ông chỉ mua tơ lụa từ nước ngoài, và chưa từng thư từ gì.', None, 'B2', noi('Phòng thẩm vấn Chiếu Ngục', 'NODE_01')),
 LC('B2', 'Cấp trên ngầm bảo bạn ép cung cho nhanh. Bạn làm gì?', [
     ('Ép cung, lấy lời nhận tội', [da('ep_cung_nguoi_vo_toi', 'bạn đã ép cung một người vô tội'), ch(10)], 'END'),
     ('Cho ông thời gian ba ngày để chứng minh', [da('cho_thoi_gian_chung_minh', ''), qh(TL, 0, 1)], 'C1'),
     ('Lén thả ông, đưa gia đình rời kinh', [da('lan_tha_nguoi_vo_toi', ''), qh(TL, 0, 3), pk('kho')], 'END')]),
 DV('C1', 'Lần theo người đã nộp lá thư tới một quán trà ngoài thành.', ra_ngoai(4, 'đồng bằng'), 'C2'),
 CD('C2', 'Kẻ làm giả thư có người bảo vệ.', 'vua', 'npc_truy_sat', 'C3'),
 LC('C3', 'Kẻ làm giả thư khai: có một Thiên Hộ nhờ làm để chiếm gia sản thương nhân. Bạn làm gì?', [
     ('Báo Bắc Trấn Phủ Ty Trấn Phủ Sứ', [da('bao_bang_chung_len_cap_tren', ''), qh(TL, 2), ch(8)], 'END'),
     ('Tự bắt Thiên Hộ ấy', [da('tu_bat_thien_ho_tham_nhung', ''), qh(TL, 1, 1), ke_vi('Thiên Hộ', 'bị bắt')], 'END'),
     ('Dùng bằng chứng mặc cả với Thiên Hộ', [da('tong_tien_thien_ho', 'bạn đã dùng bằng chứng để tống tiền'), bac(1.0), qh(TL, 0, 2)], 'END')]),
 S('END', 'ket_thuc', 'Hồ sơ đóng lại, theo cách này hay cách khác. Trong Chiếu Ngục, vài người nhìn bạn khác đi.', None),
]
chain('VT-C0-01-02', 'Án oan nơi Chiếu Ngục', 'chi_thanh_vien', [8, 12], 'dan_sinh', 'Một án thông địch phải xong trong ba ngày; bằng chứng quá thuận tiện để là thật.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.006)], '', 'Chuỗi cấp giữa cho thành viên (Thiên Hộ, Bách Hộ): giá trị quan đời thường trong pháp luật.', 0.03)

# ==================================================================================================
# 03  TRUY NÃ CỦA LỤC PHIẾN MÔN (bất kỳ, nấc 6-11): bắt / thả / giết (nối 37 E1)
# ==================================================================================================
steps = [
 NC('A1', 'Kim Bài Bộ Đầu dán lệnh truy nã ở cửa Ngân Hình Môn Tổng Nha: một tên trộm chuyên cướp kho lương, treo thưởng lớn. Ông nhìn bạn: "Nghe nói ngươi không tệ. Có muốn nhận không?"', KB, 'A2', noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 DV('A2', 'Biết tên trộm đang ở một làng nhỏ gần Lạc Nhạn Trấn (chỉ biết tới cấp làng, không rõ nhà nào).', ra_ngoai(6, 'đồng bằng'), 'A3'),
 NC('A3', 'Dân làng im lặng; một bà lão kéo tay bạn: "Cậu ấy lấy lương chia cho cả làng suốt mùa đói."', None, 'A4', ra_ngoai(6, 'đồng bằng')),
 CD('A4', 'Tên trộm cùng vài người trong làng chặn bạn lại.', 'vua', 'npc_truy_sat', 'A5'),
 LC('A5', 'Tên trộm gục xuống, nhìn bạn. Bạn làm gì?', [
     ('Bắt giữ, giao Ngân Hình Môn (thưởng đủ)', [da('bat_ten_trom_chia_luong', 'bạn đã bắt người trộm lương để chia cho dân đói'), bac(1.2), qh(TL, 2)], 'END'),
     ('Thả, báo là không tìm thấy', [da('tha_ten_trom_chia_luong', ''), qh(TL, 0, 1)], 'END'),
     ('Giết theo lệnh "bắt sống hoặc chết"', [da('giet_ten_trom_chia_luong', 'bạn đã giết người trộm lương'), bac(1.5), qh(TL, 2), sinh_sat('ten_trom')], 'END'),
     ('Bắt, nhưng đòi Ngân Hình Môn xử nhẹ', [da('bat_va_xin_xu_nhe', ''), qh(TL, 1), ch(4)], 'END')]),
 S('END', 'ket_thuc', 'Lệnh truy nã bị gỡ khỏi cửa Ngân Hình Môn Tổng Nha. Ở làng, người ta lặng lẽ nhìn theo bạn đi.', None),
]
chain('VT-C0-01-03', 'Lệnh truy nã của Ngân Hình Môn', 'bat_ky', [6, 11], 'truy_na', 'Ngân Hình Môn treo thưởng một tên trộm lương; sự thật không đơn giản như tờ lệnh.', BASE, steps, [qh(TL, 1), vv('tam_luc', 0.005)], '', 'Nối 37 §1 (treo thưởng, bắt giữ 2 ngày, giao nộp ở điểm nhận nhiệm vụ).', 0.04)

# ==================================================================================================
# 04  MẬT THÁM TRÁ HÌNH (người ngoài, nấc 12-15)
# ==================================================================================================
steps = [
 NC('A1', 'Một người lạ ở quán trà gặp bạn, tự giới thiệu là người của Nam Trấn Phủ Ty. Họ cần một người ngoài, không dính Huyền Ảnh Vệ, để làm tai mắt: "Trả công cao, và nếu cần, bảo vệ."', NAM, 'A2', ra_ngoai(4, 'đồng bằng')),
 NC('A2', 'Danh sách mục tiêu theo dõi: một trưởng lão Khất Hành Bang, một đệ tử Càn Khôn Đạo Minh, và một thương nhân lạ.', NAM, 'A3', noi('Nam Trấn Phủ Ty', 'NODE_40')),
 LC('A3', 'Bạn nhận việc này không?', [
     ('Nhận, theo dõi trung thực', [da('lam_mat_tham_trung_thuc', ''), qh(TL, 2), bac(1.5)], 'B1'),
     ('Nhận, nhưng báo sai để bảo vệ người bị theo dõi', [da('bao_sai_de_bao_ve', ''), qh(TL, 0, 1)], 'B1'),
     ('Nhận để báo trước cho người bị theo dõi', [da('bao_truoc_cho_muc_tieu', ''), qh(KHB, 3), qh(TL, 0, 3)], 'B1'),
     ('Từ chối', [da('tu_choi_lam_mat_tham', '')], 'END')]),
 DV('B1', 'Tới nơi đầu tiên của mục tiêu.', ra_ngoai(5, 'đồng bằng'), 'B2'),
 CD('B2', 'Một nhóm khác cũng theo dõi: tai mắt của một thế lực đối nghịch.', 'kho', 'npc_truy_sat', 'B3'),
 LC('B3', 'Qua theo dõi, bạn biết mục tiêu không phải kẻ xấu. Bạn nộp báo cáo thế nào?', [
     ('Báo cáo đúng sự thật', [da('bao_cao_dung_su_that', ''), qh(TL, 2)], 'END'),
     ('Bịa một lời báo cáo làm họ yên', [da('bia_bao_cao', ''), qh(TL, 1)], 'END'),
     ('Bán tin cho bên đối nghịch', [da('ban_tin_cho_doi_nghich', 'bạn đã bán tin của Huyền Ảnh Vệ cho kẻ khác'), bac(2.0), qh(TL, 0, 3)], 'END')]),
 S('END', 'ket_thuc', 'Mạng lưới của Nam Trấn Phủ Ty có thêm hoặc mất một con mắt: bạn.', None),
]
chain('VT-C0-01-04', 'Mật thám trá hình của Huyền Ảnh Vệ & Ngân Hình Môn', 'chi_ngoai', [12, 15], 'nho_va', 'Nam Trấn Phủ Ty cần một người ngoài làm tai mắt theo dõi người của giang hồ.', BASE, steps, [qh(TL, 1), tin('Một mối quan hệ ngầm của Huyền Ảnh Vệ')], 'Bị lộ có thể phải trả giá cả hai phía.', 'Chỉ dành người ngoài.', 0.03)

# ==================================================================================================
# 05  THẦN BỘ TÁCH MÔN (thành viên đỉnh cao, nấc 14-16): thế lực chia hai
# ==================================================================================================
steps = [
 NC('A1', 'Thần Bộ của Ngân Hình Môn mời bạn tới hậu viện lúc nửa đêm: "Ta không thể tiếp tục. Ngân Hình Môn là để giữ luật, không phải để thành chó săn của kẻ ngoài. Ta muốn tách Ngân Hình Môn ra."', THB, 'A2', noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 NC('A2', 'Sáng hôm sau, Đô Đốc Trấn Quốc gọi bạn: "Ai tách Ngân Hình Môn là phản. Ta cần người trấn áp trước khi chuyện lan."', DOC, 'A3', noi('Phòng Đô Đốc', 'NODE_03')),
 LC('A3', 'Cả hai đều nói bạn là người họ tin nhất. Bạn chọn thế nào?', [
     ('Giúp Thần Bộ tách Ngân Hình Môn', [phe('phan_thien'), da('giup_tach_ngan_hinh_mon', '')], 'B1'),
     ('Trấn áp theo lệnh Đô Đốc', [phe('theo_chi_thi'), da('tran_ap_ngan_hinh_mon', 'bạn đã trấn áp Ngân Hình Môn theo lệnh')], 'C1'),
     ('Làm trung gian, tìm đường giữ cả hai', [phe('trung_lap'), da('lam_trung_gian_ngan_hinh_mon', '')], 'D1')], None),
 DV('B1', 'Dẫn các Thần Bộ tới nơi an toàn ngoài kinh.', ra_ngoai(6, 'đồng bằng'), 'B2'),
 CD('B2', 'Huyền Ảnh Vệ truy đuổi những người theo Thần Bộ.', 'rat_kho', 'npc_truy_sat', 'Z'),
 DV('C1', 'Dẫn quân tới Ngân Hình Môn Tổng Nha.', noi('Ngân Hình Môn Tổng Nha', 'NODE_03'), 'C2'),
 CD('C2', 'Tứ Đại Thần Bộ chống cự.', 'rat_kho', 'npc_truy_sat', 'Z'),
 NC('D1', 'Bạn đề nghị cả hai gặp nhau trong một phiên họp kín. Thần Bộ đồng ý nếu Đô Đốc cam kết không còn dùng Ngân Hình Môn cho lệnh lạ; Đô Đốc đòi Thần Bộ công khai trung thành.', None, 'D2', noi('Phòng họp kín', 'NODE_03')),
 LC('D2', 'Hai bên không nhượng bộ. Bạn ép ai trước?', [
     ('Ép Đô Đốc cam kết', [da('ep_do_doc_cam_ket', ''), qh(TL, 0, 1)], 'Z'),
     ('Ép Thần Bộ công khai trung thành', [da('ep_than_bo_trung_thanh', ''), qh(TL, 0, 1)], 'Z'),
     ('Để họ tự giải quyết', [da('de_ho_tu_giai_quyet', '')], 'Z')], None),
 NC('Z', 'Sau đêm đó, bầu không khí ở Ngân Hình Môn Tổng Nha đã khác. Mọi người chờ bạn nói điều cuối cùng.', None, 'Z1', noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 LC('Z1', 'Kết cục của Ngân Hình Môn do bạn có một tiếng nói quyết định. Bạn làm gì?', [
     ('Tách Ngân Hình Môn thành một thế lực riêng', [tach('Ngân Hình Môn'), da('quyet_dinh_tach_ngan_hinh_mon', 'bạn đã quyết định chia đôi Huyền Ảnh Vệ & Ngân Hình Môn'), ke_vi('Thần Bộ', 'cầm đầu Ngân Hình Môn riêng'), qh(TL, 0, 2)], 'END'),
     ('Giữ nguyên, bắt Thần Bộ nhận tội', [da('giu_nguyen_bat_than_bo', ''), ke_vi('Thần Bộ', 'bị phế'), qh(TL, 2)], 'END'),
     ('Cho Thần Bộ ra đi, Ngân Hình Môn ở lại', [da('cho_than_bo_ra_di', ''), ke_vi('Thần Bộ', 'đổi người'), qh(TL, 1)], 'END')], DOC, noi('Ngân Hình Môn Tổng Nha', 'NODE_03')),
 S('END', 'ket_thuc', 'Hai chữ "Huyền Ảnh Vệ" và "Ngân Hình Môn" có thể còn đứng cạnh nhau trên cùng một tấm biển, hoặc đã mỗi nơi một ngả.', None),
]
chain('VT-C0-01-05', 'Thần Bộ tách môn khỏi Huyền Ảnh Vệ & Ngân Hình Môn', 'chi_thanh_vien', [14, 16], 'dinh_cao', 'Thần Bộ muốn tách Ngân Hình Môn; Đô Đốc muốn trấn áp; một người mạnh như bạn nắm tiếng nói quyết định.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.012), {'loai': 'hoc_cong_thuc', 'id': 'CT-R054'}],
      'Có thể làm một thế lực tan thành hai.', 'Đỉnh cao; loại thưởng mới tach_the_luc (thế lực chia hai, mô phỏng xử lý).', 0.012)

# ==================================================================================================
# 06  LÁ THƯ CỦA NGƯỜI LÍNH CẨM Y (bất kỳ, nấc 3-7, nhân văn)
# ==================================================================================================
steps = [
 NC('A1', 'Một Cẩm Y Lực Sĩ trẻ tuổi (người lớn) đứng ở góc phố, cứ ngó quanh: "Anh có thể giúp tôi chuyển một lá thư và ít bạc về cho mẹ tôi không? Tôi không về được, phải đi theo đoàn kiểm đinh."', 'Cẩm Y Lực Sĩ', 'A2', noi('Phố gần Ngân Hình Môn', 'NODE_03')),
 DV('A2', 'Đi tới làng nhỏ của mẹ anh ta.', ra_ngoai(5, 'đồng bằng'), 'A3'),
 NC('A3', 'Một bà lão ngồi trước cổng nhà, bàn tay run run khi nhận bạc. Bà hỏi: "Nó có ăn no không?" Rồi chợt bà nhìn lá thư: "Ông đọc giùm tôi, tôi không biết chữ."', None, 'A4', ra_ngoai(5, 'đồng bằng')),
 LC('A4', 'Trong thư, người lính viết thêm một dòng: đoàn kiểm đinh sắp tới làng này, mẹ nên cho người trong nhà đi khỏi vài ngày. Bạn đọc cho bà nghe thế nào?', [
     ('Đọc đúng hết, kể cả lời cảnh báo', [da('doc_ca_loi_canh_bao', ''), qh(TL, 0, 1)], 'A5'),
     ('Bỏ dòng cảnh báo, chỉ đọc phần thương nhớ', [da('bo_dong_canh_bao', ''), hoi('tam_luc', 0.3)], 'END'),
     ('Đọc đúng và giúp bà dắt nhà đi tránh', [da('giup_ca_lang_di_tranh', 'bạn đã giúp một làng tránh kiểm đinh'), qh(TL, 0, 2)], 'A5')]),
 NC('A5', 'Bà lão chắp tay cảm ơn. Bà gửi lại một túi bánh cho con trai: "Nói với nó, mẹ không giận."', None, 'END', ra_ngoai(5, 'đồng bằng')),
 S('END', 'ket_thuc', 'Lá thư đã tới nơi; không ai biết nó sẽ đổi gì cho mẹ con họ.', None),
]
chain('VT-C0-01-06', 'Lá thư của người lính Huyền Ảnh Vệ', 'bat_ky', [3, 7], 'nhan_van', 'Một người lính Cẩm Y nhờ một người lạ chuyển thư và bạc cho mẹ, kèm một dòng cảnh báo có thể gây rắc rối.', BASE, steps, [vv('tam_luc', 0.005), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp cho Huyền Ảnh Vệ (tránh tả kẻ xấu hoàn toàn).', 0.04)

lib.luu('C0-01')
