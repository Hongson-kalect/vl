# -*- coding: utf-8 -*-
"""t178: CHUỖI VIẾT TAY cho Viện Tăng Già Tuyết Sơn (C0-06): 6 chuỗi riêng, nhánh rẽ thật. Thần quyền tự viện, Hoạt Phật tối cao, Viện Tăng Già hiệp thương, nội bộ thanh tịnh;
không tham vọng, chờ "đại kiếp" mới xuất thế; Băng Phách Cung và Vạn Phật Tự xuất thế và theo Phản Thiên ở pha P3 (doc 17). Hư cấu tôn giáo; mọi nhân vật là người lớn.
Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-06'
from t172lib_viet_tay import *
TL = 'C0-06'
CHAINS = lib.CHAINS
BPC, VPT, VTD, AQT, DCH, CYV2, TLAN, SADA = 'C2-09', 'C2-10', 'C1-08', 'C3-31', 'C0-02', 'C0-01', 'C0-04', 'C0-05'
# Băng Phách Cung, Vạn Phật Tự, Vạn Thảo Đan Minh, Âm Quỷ Tông, Triều Đình Đại Dực, Huyền Ảnh Vệ, Vương Đình Đại Hãn, Sa Hoàng Minh Chủ Phủ
HP, DNPV, VT, KCHP, TT, GL, QG, TBT, HG = 'Hoạt Phật Đệ Cửu Thế', 'Đại Nhật Pháp Vương', 'Viện Trưởng Viện Tăng Già', 'Kim Cương Hộ Pháp', 'Trụ Trì Đại Tự', 'Thủ Tọa Giới Luật Viện', 'Quản Gia Tự Viện', 'Tăng Binh Kim Cương Thống Lĩnh', 'Tăng Nhân'
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:' + HP, 'chuc_vu_con_nguoi:' + DNPV, 'chuc_vu_con_nguoi:' + VT, 'chuc_vu_con_nguoi:' + KCHP]
def xuat_the(t): return {'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': t}

# ==================================================================================================
# 01  VIỆN TĂNG GIÀ HIỆP THƯƠNG (thành viên, nấc 10-16): xuất thế hay chờ
# ==================================================================================================
steps = [
 NC('A1', 'Chuông ở Thánh Thành Bạch Đài vang lên ba hồi: Viện Tăng Già họp hiệp thương, lần đầu sau nhiều thế hệ. Các lời đồn về "đại kiếp" đã tới Tuyết Sơn. Viện Trưởng Viện Tăng Già đón bạn ở sân Viện, giọng trầm: "Chúng ta thanh tịnh ngàn năm. Nếu động, không còn đường quay lại."', VT, 'A2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 NC('A2', 'Đại Nhật Pháp Vương lại nói điều ngược lại: thanh tịnh mà đứng nhìn thế gian bị cướp là một cách trốn tránh. Kim Cương Hộ Pháp chỉ lặng lẽ lau thanh pháp khí, không nói gì.', DNPV, 'A3', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('A3', 'Cả Viện đợi tiếng nói của người mạnh nhất. Bạn đi theo hướng nào trong những ngày hiệp thương?', [
     ('Đi cùng Viện Trưởng: giữ thanh tịnh, chờ thời', [da('di_cung_vien_truong_giu_thanh_tinh', '')], 'B1'),
     ('Đi cùng Đại Nhật Pháp Vương: xuất thế sớm', [da('di_cung_dai_nhat_phap_vuong_xuat_the', '')], 'C1'),
     ('Đi cùng Kim Cương Hộ Pháp: lo phòng thủ trước', [da('di_cung_kim_cuong_ho_phap', '')], 'D1'),
     ('Lên Vạn Phật Tự, hỏi ý các thiền sư ngoài Viện', [da('hoi_y_thien_su_van_phat_tu', '')], 'E1')], VT, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 # B: giữ thanh tịnh
 NC('B1', 'Viện Trưởng nhờ bạn đi thăm các tự viện xa, nhắc họ giữ giới và không nhận bất kỳ người ngoài nào trong ba tháng.', VT, 'B2', noi('Băng Tuyền Dịch Trấn', 'NODE_25')),
 DV('B2', 'Đi qua các tự viện vùng núi cao.', ra_ngoai(10, 'tuyết'), 'B3'),
 CD('B3', 'Trên đường, một nhóm lạ cải trang hành giả cố vào tự viện.', 'kho', 'npc_truy_sat', 'B4'),
 LC('B4', 'Một người trong nhóm xin ở lại vì bị thương nặng. Quy định cấm người ngoài.', [
     ('Giữ giới, không cho vào', [da('giu_gioi_khong_cho_nguoi_lam_vao', ''), qh(TL, 1)], 'Z'),
     ('Cho vào chữa thương, báo Viện sau', [da('cho_nguoi_bi_thuong_vao_chua', ''), qh(TL, 0, 1)], 'Z'),
     ('Dẫn đi xa hơn tới nơi khác', [da('dan_nguoi_bi_thuong_di_noi_khac', ''), qh(TL, 0, 0)], 'Z')], None, ra_ngoai(10, 'tuyết')),
 # C: xuất thế sớm
 NC('C1', 'Đại Nhật Pháp Vương nhờ bạn đi gặp một người của Vạn Phật Tự, báo rằng Viện Tăng Già sắp xuất thế và cần Vạn Phật Tự đứng cạnh.', DNPV, 'C2', noi('Vạn Phật Tự Sơn Môn', 'NODE_27')),
 DV('C2', 'Lên Vạn Phật Tự Sơn Môn.', noi('Vạn Phật Tự Sơn Môn', 'NODE_27'), 'C3'),
 LC('C3', 'Trụ Trì Đại Tự của Vạn Phật Tự lắng nghe, đáp: "Chúng tôi sẽ xuất thế khi đại kiếp thật sự tới. Không sớm hơn một ngày." Ông hỏi bạn: Viện Tăng Già có chắc đại kiếp thật sự tới không?', [
     ('Nói chắc chắn, đã có bằng chứng', [da('noi_chac_dai_kiep_se_toi', ''), qh(VPT, 2)], 'Z'),
     ('Nói chưa chắc, nhưng nên chuẩn bị', [da('noi_chua_chac_nen_chuan_bi', ''), qh(VPT, 1)], 'Z'),
     ('Nói dối để thuyết phục', [da('noi_doi_de_thuyet_phuc_van_phat_tu', 'bạn đã nói dối Vạn Phật Tự để họ cùng xuất thế'), qh(VPT, 0, 2)], 'Z')], TT, noi('Vạn Phật Tự Sơn Môn', 'NODE_27')),
 # D: phòng thủ
 NC('D1', 'Kim Cương Hộ Pháp dẫn bạn xuống Băng Phong Cổ Huyệt, nơi cất giấu thứ vũ khí bí truyền của Viện. "Nếu chúng ta xuất thế, thứ này phải đi cùng. Nhưng nó đã ngủ quá lâu."', KCHP, 'D2', noi('Băng Phong Cổ Huyệt', 'NODE_28')),
 CD('D2', 'Hộ pháp băng canh cổ huyệt thức giấc.', 'rat_kho', 'khoi_loi', 'D3', noi('Băng Phong Cổ Huyệt', 'NODE_28')),
 LC('D3', 'Bên trong là một pháp khí cổ, chạm vào có thể gây điều chưa từng có. Bạn làm gì?', [
     ('Mang đi, trao cho Kim Cương Hộ Pháp', [da('mang_phap_khi_co_ra_khoi_co_huyet', ''), qh(TL, 1)], 'Z'),
     ('Để nguyên, niêm phong lại', [da('niem_phong_phap_khi_co', ''), qh(TL, 1)], 'Z'),
     ('Tự giữ, không nói với ai', [da('tu_giu_phap_khi_co', ''), tin('Pháp khí cổ trong Băng Phong Cổ Huyệt')], 'Z')], KCHP, noi('Băng Phong Cổ Huyệt', 'NODE_28')),
 # E: hỏi thiền sư
 DV('E1', 'Leo lên Vạn Phật Tự Sơn Môn, nghe các thiền sư.', noi('Vạn Phật Tự Sơn Môn', 'NODE_27'), 'E2'),
 LC('E2', 'Một vị thiền sư trầm tĩnh nói: "Không ai biết đại kiếp tới lúc nào. Điều đáng hỏi không phải lúc xuất thế, mà là xuất thế để làm gì." Ông chờ câu trả lời của bạn.', [
     ('Để cứu những người không có khả năng tự cứu', [da('xuat_the_de_cuu_nguoi', ''), qh(TL, 1)], 'Z'),
     ('Để bảo vệ đất thánh khỏi bị xâm phạm', [da('xuat_the_de_bao_ve_dat_thanh', ''), qh(TL, 1)], 'Z'),
     ('Chưa biết', [da('chua_biet_xuat_the_de_lam_gi', ''), vv('thuc_hai', 0.006)], 'Z')], None, noi('Vạn Phật Tự Sơn Môn', 'NODE_27')),
 NC('Z', 'Tiếng chuông cuối vang trên Thánh Thành Bạch Đài. Viện Tăng Già bước vào phiên hiệp thương quyết định, và ai cũng nhìn bạn.', VT, 'Z1', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('Z1', 'Hiệp thương cần một tiếng nói quyết định. Bạn khuyên Viện thế nào?', [
     ('Xuất thế ngay, chuẩn bị cho đại kiếp', [xuat_the('xuat_the_som'), phe('phan_thien'), da('khuyen_xuat_the_som', 'bạn đã khuyên Viện Tăng Già xuất thế sớm'), qh(TL, 2), qh(VPT, 1), qh(BPC, 1)], 'END'),
     ('Giữ thanh tịnh, chờ đại kiếp thật sự tới', [xuat_the('cho_dai_kiep'), phe('trung_lap'), da('khuyen_giu_thanh_tinh_cho_dai_kiep', ''), qh(TL, 2)], 'END'),
     ('Cử một nhóm nhỏ xuất thế thăm dò, Viện ở lại', [xuat_the('cu_nhom_tham_do'), da('khuyen_cu_nhom_tham_do', ''), qh(TL, 1)], 'END')], VT, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 S('END', 'ket_thuc', 'Chuông ở Bạch Đài ngân dài. Tuyết Sơn vẫn trắng, nhưng bên dưới lớp tuyết ấy, một điều gì đó đã bắt đầu chuyển động.', None),
]
chain('VT-C0-06-01', 'Viện Tăng Già hiệp thương của Tuyết Sơn', 'chi_thanh_vien', [10, 16], 'chia_phe', 'Tin đại kiếp tới Tuyết Sơn; Viện Tăng Già họp hiệp thương lần đầu sau nhiều thế hệ để quyết xuất thế hay giữ thanh tịnh.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Quyết định có thể phá vỡ ngàn năm thanh tịnh.', 'Nối doc 17 (Tuyết Sơn trung lập, đổi thế ở P3: Băng Phách Cung và Vạn Phật Tự xuất thế theo Phản Thiên).', 0.02)

# ==================================================================================================
# 02  KHÁCH LẠC TRÊN CÔN LÔN (bất kỳ, nấc 3-8, nhân văn)
# ==================================================================================================
steps = [
 NC('A1', 'Một Tăng Nhân/Hành Giả trẻ tuổi (người lớn) mang theo một ngọn đèn bơ, chặn bạn ở chân Thiên Lôn Tuyết Lĩnh: "Có một người hành hương lạc đường trên đèo, đã hai ngày không thấy trở về. Tôi không thể rời chùa khi giữ giới. Anh có thể tìm giúp không?"', HG, 'A2', noi('Thiên Lôn Tuyết Lĩnh', 'NODE_46')),
 DV('A2', 'Leo lên đèo tìm người lạc.', ra_ngoai(6, 'tuyết'), 'A3'),
 CD('A3', 'Bão tuyết nổi lên; một con thú núi đói chắn đường.', 'vua', 'yeu_thu', 'A4'),
 NC('A4', 'Bạn tìm thấy người hành hương ngồi co ro trong hốc đá, tay ôm một túi lương khô đã vơi. Ông run: "Tôi đã định đi tiếp, nhưng chân không còn nghe lời."', None, 'A5', ra_ngoai(6, 'tuyết')),
 LC('A5', 'Bạn chỉ còn ít lương khô và nước nóng. Bạn làm gì?', [
     ('Chia hết cho ông, tự nhịn', [da('chia_het_luong_cho_nguoi_hanh_huong', ''), tru('the_luc', 0.3), hoi('tam_luc', 0.3)], 'A6'),
     ('Chia một nửa, dìu ông xuống núi', [da('chia_mot_nua_va_diu_xuong_nui', ''), tru('the_luc', 0.15)], 'A6'),
     ('Để lại lương, đi báo chùa cử người', [da('de_luong_di_bao_chua', '')], 'A6')], None, ra_ngoai(6, 'tuyết')),
 NC('A6', 'Về tới chùa, Tăng Nhân trẻ cúi chào bạn thật sâu, không nói gì, chỉ đặt vào tay bạn ngọn đèn bơ vừa thắp.', HG, 'END', noi('Thiên Lôn Tuyết Lĩnh', 'NODE_46')),
 S('END', 'ket_thuc', 'Đêm ấy, ngọn đèn nhỏ cháy trong tay bạn, ấm hơn bất kỳ lời cảm ơn nào.', None),
]
chain('VT-C0-06-02', 'Khách lạc trên Thiên Lôn của Viện Tăng Già Tuyết Sơn', 'bat_ky', [3, 8], 'nhan_van', 'Một hành giả không thể rời chùa vì giữ giới nhờ người ngoài tìm một người hành hương lạc đường trên đèo.', BASE, steps, [vv('tam_luc', 0.006), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp; giữ giới và lòng từ.', 0.04)

# ==================================================================================================
# 03  THỦ TỌA GIỚI LUẬT VÀ MỘT LỖI NHỎ (thành viên, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Thủ Tọa Giới Luật Viện triệu bạn tới Viện: một Tăng Binh Kim Cương vừa phạm giới, bỏ vị trí gác để cứu một người dân bị tuyết vùi. Theo giới luật, bỏ vị trí gác là trọng lỗi, bị trục xuất.', GL, 'A2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 NC('A2', 'Tăng Binh Kim Cương Thống Lĩnh nói nhỏ: "Anh ta cứu được một mạng người. Nhưng nếu hôm đó có kẻ xâm nhập, hậu quả sẽ khác." Ông không nói thêm.', TBT, 'A3', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('A3', 'Thủ Tọa Giới Luật Viện hỏi ý bạn, vì bạn đã chứng kiến sự việc.', [
     ('Làm chứng đúng như đã thấy', [da('lam_chung_dung_ve_tang_binh', '')], 'B1'),
     ('Làm chứng giảm nhẹ', [da('lam_chung_giam_nhe_cho_tang_binh', '')], 'B1'),
     ('Làm chứng tăng nặng, để răn đe', [da('lam_chung_tang_nang_tang_binh', 'bạn đã làm chứng tăng nặng cho một người cứu người')], 'B1')], GL, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 NC('B1', 'Thủ Tọa Giới Luật Viện im lặng rất lâu: "Giới luật không phải để trừng phạt, mà để giữ cho kẻ mạnh không quên mình là ai. Nhưng chúng ta cũng không được quên lòng từ."', GL, 'B2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('B2', 'Ông đề nghị một phán quyết và hỏi bạn có đồng ý không.', [
     ('Đề nghị: phạt nhẹ, giữ tăng binh lại', [da('de_nghi_phat_nhe_tang_binh', ''), qh(TL, 2)], 'END'),
     ('Đề nghị: trục xuất theo giới luật', [da('de_nghi_truc_xuat_tang_binh', ''), qh(TL, 1)], 'END'),
     ('Đề nghị: đưa lên Viện Tăng Già toàn thể', [da('de_nghi_chuyen_len_vien_tang_gia', ''), qh(TL, 1)], 'END')], GL, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 S('END', 'ket_thuc', 'Giới luật đã được giữ nguyên hoặc uốn lại một chút; trong Viện, vài người nhìn bạn khác đi.', None),
]
chain('VT-C0-06-03', 'Giới luật và một lỗi nhỏ của Viện Tăng Già Tuyết Sơn', 'chi_thanh_vien', [8, 12], 'dan_sinh', 'Một tăng binh bỏ vị trí gác để cứu người; giới luật bắt phải trục xuất, lòng từ muốn tha.', BASE, steps, [qh(TL, 1), vv('tam_luc', 0.006)], '', 'Giá trị quan trong nội bộ thần quyền: giới luật và lòng từ.', 0.03)

# ==================================================================================================
# 04  NGƯỜI NGOÀI XIN TỊ NẠN (người ngoài, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Ở Băng Tuyền Dịch Trấn, một người lạ nài nỉ bạn: "Tôi là một người chạy khỏi thanh lọc ở Đại Dực. Chỉ có Thánh Thành Bạch Đài may ra không để họ bắt. Anh có thể bảo lãnh cho tôi vào Viện không?"', None, 'A2', noi('Băng Tuyền Dịch Trấn', 'NODE_25')),
 DV('A2', 'Dẫn người ấy tới cổng Thánh Thành Bạch Đài.', noi('Thánh Thành Bạch Đài', 'NODE_24'), 'A3'),
 NC('A3', 'Kim Cương Hộ Pháp chặn ở cổng: "Viện cấm người ngoài. Người bảo lãnh chịu trách nhiệm nếu kẻ này gây hại."', KCHP, 'A4', noi('Thánh Thành Bạch Đài - cổng', 'NODE_24')),
 LC('A4', 'Bạn làm gì?', [
     ('Bảo lãnh bằng danh dự của mình', [da('bao_lanh_nguoi_ngoai_vao_vien', ''), qh(TL, 1)], 'B1'),
     ('Xin Viện Trưởng cho xét riêng', [da('xin_vien_truong_xet_rieng', '')], 'C1'),
     ('Không bảo lãnh, dẫn người đi nơi khác', [da('khong_bao_lanh_nguoi_ngoai', ''), qh(TL, 0, 0)], 'D1')], KCHP, noi('Thánh Thành Bạch Đài - cổng', 'NODE_24')),
 NC('B1', 'Kim Cương Hộ Pháp cho vào. Nhưng người lạ ngập ngừng: "Tôi có một điều chưa nói: kẻ truy đuổi tôi không phải người thường. Họ tới được đây."', None, 'B2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 CD('B2', 'Kẻ truy đuổi xuất hiện, tấn công ngay trong ranh giới Thánh Thành.', 'rat_kho', 'npc_truy_sat', 'Z', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 NC('C1', 'Viện Trưởng Viện Tăng Già nghe bạn kể, rồi gọi riêng người lạ vào. Họ nói chuyện rất lâu. Khi ra, người lạ cúi đầu im lặng; còn Viện Trưởng chỉ nhìn bạn: "Người này chưa thể ở trong Viện. Nhưng tuyết núi còn rộng."', VT, 'C2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('C2', 'Viện Trưởng đề nghị đưa người lạ tới một tự viện xa trong vòng ba tháng, bạn đi cùng hay không?', [
     ('Đi cùng, bảo đảm an toàn', [da('di_cung_nguoi_ngoai_toi_tu_vien_xa', ''), qh(TL, 1)], 'Z'),
     ('Để Viện lo, bạn không đi', [da('de_vien_lo_cho_nguoi_ngoai', '')], 'Z')], VT, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 DV('D1', 'Dẫn người lạ đi nơi khác trong vùng.', ra_ngoai(8, 'tuyết'), 'D2'),
 CD('D2', 'Kẻ truy đuổi bám theo.', 'kho', 'npc_truy_sat', 'Z'),
 NC('Z', 'Người lạ nhìn bạn, mắt đỏ: "Dù thế nào, tôi nhớ ơn anh. Chỉ xin anh làm một việc nữa: đừng để họ biết tôi đã ở đây."', None, 'Z1', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('Z1', 'Huyền Ảnh Vệ từ xa hỏi thăm tin tức về người này, kèm lời đe dọa nhẹ. Bạn trả lời thế nào?', [
     ('Nói không biết', [da('noi_khong_biet_ve_nguoi_chay_tron', ''), qh(CYV2, 0, 1)], 'END'),
     ('Cung cấp tin để Huyền Ảnh Vệ thôi', [da('cung_cap_tin_cho_huyen_anh_ve', 'bạn đã cung cấp tin về người tị nạn cho Huyền Ảnh Vệ'), qh(CYV2, 3), qh(TL, 0, 2)], 'END'),
     ('Thách thức Huyền Ảnh Vệ', [da('thach_thuc_huyen_anh_ve', ''), qh(CYV2, 0, 3), qh(TL, 1)], 'END')], None, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 S('END', 'ket_thuc', 'Tuyết phủ kín dấu chân. Người lạ đã biến mất, hoặc đang ở đâu đó trong những tự viện xa, hoặc đã bị bắt.', None),
]
chain('VT-C0-06-04', 'Người ngoài xin tị nạn ở Viện Tăng Già Tuyết Sơn', 'chi_ngoai', [10, 15], 'nho_va', 'Một người chạy khỏi thanh lọc ở Đại Dực xin bảo lãnh vào Thánh Thành, nơi Viện cấm người ngoài.', BASE, steps, [qh(TL, 1), tin('Một điều người ngoài đã thấy ở Đại Dực'), nl('duoc_lieu', 4, 2)], 'Kẻ truy đuổi có thể vào được tận Thánh Thành.', 'Nối Huyền Ảnh Vệ (doc 47) và doc 17 (Tuyết Sơn thuần ngoài cuộc).', 0.03)

# ==================================================================================================
# 05  BĂNG PHONG CỔ HUYỆT THỨC GIẤC (bất kỳ, nấc 10-14)
# ==================================================================================================
steps = [
 NC('A1', 'Băng Phong Cổ Huyệt nứt ra sau một đêm tuyết lở. Kim Cương Hộ Pháp tìm một người đủ mạnh và không thuộc Viện để xuống xem, vì những người của Viện bị cấm chạm vào thứ nằm dưới băng.', KCHP, 'A2', noi('Băng Phong Cổ Huyệt', 'NODE_28')),
 DV('A2', 'Xuống tầng sâu của cổ huyệt.', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28'), 'A3'),
 CD('A3', 'Hộ pháp băng bị đánh thức, chắn đường.', 'rat_kho', 'khoi_loi', 'A4', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 NC('A4', 'Dưới tầng sâu nhất, một khối băng lớn chứa một hình người ngồi tĩnh tọa, mắt mở. Khi bạn đến gần, bạn nghe thấy giọng nói trong đầu: "Mở cửa."', None, 'A5', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 LC('A5', 'Giọng nói giống hệt "mệnh lệnh" bạn nghe đồn ở các nước khác. Bạn làm gì?', [
     ('Hỏi giọng nói là ai', [da('hoi_giong_noi_trong_bang', ''), tin('Điều giọng nói trong băng tự xưng')], 'B1'),
     ('Phá khối băng', [da('pha_khoi_bang_co_huyet', 'bạn đã phá khối băng cổ huyệt'), tt('bi_thuong')], 'C1'),
     ('Niêm phong lại, báo Kim Cương Hộ Pháp', [da('niem_phong_khoi_bang', ''), qh(TL, 1)], 'END'),
     ('Làm theo, mở cửa', [da('mo_cua_theo_giong_noi', 'bạn đã nghe theo giọng nói và mở cửa'), tt('trong_thuong')], 'D1')], None, noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 NC('B1', 'Giọng nói im lặng một lúc, rồi đáp: "Ta là kẻ đã ngủ rất lâu. Ta muốn thế giới này được mở, để thứ khác bước vào." Nó không nói thêm.', None, 'B2', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 LC('B2', 'Bạn có thể hỏi thêm một câu.', [
     ('"Thứ khác" là gì?', [da('hoi_thu_khac_la_gi', ''), tin('Thứ khác sẽ bước vào qua cánh cửa')], 'END'),
     ('"Ai đã đánh thức ngươi?"', [da('hoi_ai_danh_thuc', ''), tin('Kẻ đã đánh thức giọng nói trong băng')], 'END'),
     ('Không hỏi nữa, rời đi', [da('khong_hoi_them_giong_noi', '')], 'END')], None, noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 CD('C1', 'Khối băng vỡ ra, thứ bên trong không hoàn toàn là người.', 'rat_kho', 'yeu_thu', 'C2', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 LC('C2', 'Thứ ấy ngã xuống, cười khẽ: "Ngươi đã mở một phần. Cánh cửa ở nơi khác." Bạn làm gì?', [
     ('Báo Kim Cương Hộ Pháp', [da('bao_kim_cuong_ve_canh_cua_khac', ''), qh(TL, 2)], 'END'),
     ('Tìm cánh cửa ở nơi khác', [da('tim_canh_cua_o_noi_khac', ''), tin('Cánh cửa ở nơi khác')], 'END')], None, noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 CD('D1', 'Khối băng tan, thứ bên trong tấn công như một cơn bão.', 'rat_kho', 'yeu_thu', 'D2', noi('Băng Phong Cổ Huyệt - tầng sâu', 'NODE_28')),
 LC('D2', 'Sau trận, bạn nhận ra mình đã làm điều gì đó không thể rút lại. Bạn nói gì với Kim Cương Hộ Pháp?', [
     ('Thú nhận tất cả', [da('thu_nhan_da_mo_cua', ''), qh(TL, 0, 1)], 'END'),
     ('Nói dối: cổ huyệt vẫn còn nguyên', [da('noi_doi_ve_co_huyet', 'bạn đã nói dối về cổ huyệt'), qh(TL, 0, 2)], 'END'),
     ('Bỏ đi không nói gì', [da('bo_di_sau_khi_mo_cua', '')], 'END')], None, noi('Băng Phong Cổ Huyệt', 'NODE_28')),
 S('END', 'ket_thuc', 'Băng ở Cổ Huyệt vẫn lạnh. Nhưng giọng nói trong đầu bạn vẫn còn đó, nhẹ như hơi thở.', None),
]
chain('VT-C0-06-05', 'Băng Phong Cổ Huyệt thức giấc ở Tuyết Sơn', 'bat_ky', [10, 14], 'bi_an', 'Băng Phong Cổ Huyệt nứt ra sau tuyết lở; dưới tầng sâu có một giọng nói yêu cầu "mở cửa".', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.008), nl('tai_dia_bao', 4, 1)], 'Thứ nằm dưới băng có thể làm mất trí hoặc tệ hơn.', 'Nối tuyến "mệnh lệnh" xuyên nước (50 §5, 51 §3): lần này giọng nói tự xưng, và nhắc tới "cánh cửa" cùng "thứ khác".', 0.03)

# ==================================================================================================
# 06  HOẠT PHẬT NHẬP ĐỊNH KHÔNG TỈNH (thành viên, đỉnh cao, nấc 16-18)
# ==================================================================================================
steps = [
 NC('A1', 'Hoạt Phật Đệ Cửu Thế đã nhập định suốt mười bốn ngày, và không tỉnh dậy. Đại Nhật Pháp Vương ngăn Viện Trưởng cho người đánh thức: "Ngài đang chiến đấu với một thứ gì đó trong tâm cảnh. Đánh thức sai lúc sẽ giết ngài."', DNPV, 'A2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 NC('A2', 'Viện Trưởng thì lo cho Viện: nếu Hoạt Phật không tỉnh, phải có người đại diện, và Viện sẽ chia rẽ. Kim Cương Hộ Pháp nhìn bạn: "Chỉ có người rất mạnh mới đi nổi vào tâm cảnh của ngài."', VT, 'A3', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('A3', 'Bạn có nên vào tâm cảnh của Hoạt Phật không?', [
     ('Vào tâm cảnh', [da('vao_tam_canh_hoat_phat', '')], 'B1'),
     ('Không, để Viện tự quyết', [da('khong_vao_tam_canh', '')], 'C1'),
     ('Đề nghị đánh thức bằng pháp khí cổ', [da('de_nghi_danh_thuc_bang_phap_khi_co', '')], 'D1')], VT, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 DV('B1', 'Bước vào tâm cảnh qua trận pháp trong tĩnh thất.', noi('Tĩnh thất của Hoạt Phật', 'NODE_24'), 'B2'),
 CD('B2', 'Tâm cảnh: kẻ thù của ngài hiện ra như bóng của chính bạn.', 'rat_kho', 'npc_truy_sat', 'B3', noi('Tâm cảnh của Hoạt Phật', 'NODE_24')),
 NC('B3', 'Bạn gặp Hoạt Phật giữa tâm cảnh, đang tọa thiền giữa một biển băng. Ngài mở mắt, không ngạc nhiên: "Ta biết sẽ có người tới. Thứ ấy muốn ta mở cánh cửa. Ta đã từ chối cả ngàn lần."', HP, 'B4', noi('Tâm cảnh của Hoạt Phật', 'NODE_24')),
 LC('B4', 'Hoạt Phật nói: để thoát, ngài cần bạn làm một việc.', [
     ('Giúp ngài giữ cửa đóng', [da('giup_hoat_phat_giu_cua', ''), qh(TL, 3)], 'Z'),
     ('Hỏi thứ ấy muốn gì sau cánh cửa', [da('hoi_thu_sau_canh_cua', ''), tin('Điều Hoạt Phật biết về thứ sau cánh cửa')], 'Z'),
     ('Đề nghị ngài tạm thời nhượng bộ để dò xét', [da('de_nghi_nhuong_bo_do_xet', 'bạn đã khuyên Hoạt Phật nhượng bộ'), qh(TL, 0, 1)], 'Z')], HP, noi('Tâm cảnh của Hoạt Phật', 'NODE_24')),
 NC('C1', 'Viện bàn mãi không ra. Các phe tranh nhau quyền đại diện. Sau bảy ngày, một phe đòi chọn người nối ngôi: một tăng nhân trưởng thành đủ đức độ.', VT, 'C2', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('C2', 'Họ hỏi ý bạn về người kế vị tạm thời.', [
     ('Ủng hộ Đại Nhật Pháp Vương', [da('ung_ho_dai_nhat_lam_dai_dien', ''), ke_vi(HP, 'đại diện: Đại Nhật Pháp Vương')], 'Z'),
     ('Ủng hộ Viện Trưởng', [da('ung_ho_vien_truong_lam_dai_dien', ''), ke_vi(HP, 'đại diện: Viện Trưởng')], 'Z'),
     ('Không chọn, chờ ngài tỉnh', [da('cho_hoat_phat_tinh', ''), qh(TL, 1)], 'Z')], VT, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 CD('D1', 'Pháp khí cổ làm Hoạt Phật giật mình, và một thứ không phải ngài xông ra khỏi tĩnh thất.', 'rat_kho', 'yeu_thu', 'D2', noi('Tĩnh thất của Hoạt Phật', 'NODE_24')),
 LC('D2', 'Hoạt Phật tỉnh dậy, nhưng yếu ớt và hoảng loạn. Thứ không phải ngài đã thoát ra ngoài. Bạn làm gì?', [
     ('Truy đuổi thứ ấy', [da('truy_duoi_thu_thoat_ra', ''), qh(TL, 1)], 'Z'),
     ('Ở lại bảo vệ Hoạt Phật', [da('o_lai_bao_ve_hoat_phat', ''), qh(TL, 2)], 'Z')], None, noi('Tĩnh thất của Hoạt Phật', 'NODE_24')),
 NC('Z', 'Cuối cùng, Hoạt Phật Đệ Cửu Thế mở mắt, hoặc không. Viện Tăng Già chờ lời của ngài, hoặc lời của bạn.', None, 'Z1', noi('Thánh Thành Bạch Đài', 'NODE_24')),
 LC('Z1', 'Tuyết Sơn phải chọn hướng đi. Bạn đứng cạnh Hoạt Phật và Viện. Quyết định cuối cùng là gì?', [
     ('Xuất thế ngay, cùng Phản Thiên', [xuat_the('xuat_the'), phe('phan_thien'), da('quyet_xuat_the_cung_phan_thien', 'bạn đã quyết cho Tuyết Sơn xuất thế'), qh(TL, 2), qh(BPC, 2), qh(VPT, 2)], 'END'),
     ('Giữ cửa, ở lại Thánh Thành bảo vệ cánh cửa', [xuat_the('giu_cua'), phe('trung_lap'), da('quyet_giu_cua_o_lai', ''), qh(TL, 2)], 'END'),
     ('Đem sự thật này tới các nước trước khi quyết', [xuat_the('cong_bo_su_that'), da('quyet_cong_bo_su_that_cho_cac_nuoc', ''), qh(TL, 1), qh(DCH, 1), qh(TLAN, 1), qh(SADA, 1)], 'END')], HP, noi('Thánh Thành Bạch Đài', 'NODE_24')),
 S('END', 'ket_thuc', 'Chuông Thánh Thành Bạch Đài ngân lên một hồi dài chưa từng nghe. Tuyết Sơn vẫn trắng, nhưng không còn ai trong Viện tin rằng nó trắng như xưa.', None),
]
chain('VT-C0-06-06', 'Hoạt Phật nhập định không tỉnh của Tuyết Sơn', 'chi_thanh_vien', [16, 18], 'dinh_cao', 'Hoạt Phật Đệ Cửu Thế nhập định mười bốn ngày không tỉnh; trong tâm cảnh, ngài đang từ chối một giọng nói đòi mở cánh cửa.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), nl('tai_dia_bao', 5, 2)],
      'Vào tâm cảnh là rủi ro lớn; đánh thức sai lúc có thể giết ngài.', 'Đỉnh cao; trần nấc 18 (top 17). Gom tuyến "mệnh lệnh": giọng nói đòi mở cánh cửa; nối chuỗi 05.', 0.012)

lib.luu('C0-06')
