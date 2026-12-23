// Cảnh nội bộ thế lực (luồng mới bước 4; the_gioi/84, 62 §2, 64 §2, 3 file ChatGPT). Sinh:
//   the_gioi/du_lieu/the_luc_noi_canh.json  (nguồn đọc được)   demo/data_noi_canh.js (window.NOI_CANH)   the_gioi/89-canh-noi-bo-the-luc.md (bảng)
// Chạy: node tools/he/x05_noi_canh_the_luc.js     (sửa bảng MAU / LV dưới đây rồi chạy lại; thoát mã 1 nếu có lỗi kiểm)
// Mỗi nơi: [id, tên, chức năng, quyền vào, [hành động]]; hành động "Tên|nhóm|ref": nhóm co_ban | dieu_kien; ref = khoá DD_ACT có sẵn (đứng ở nơi đó trong cảnh thì làm được, demo/ui/noi_canh.js), bỏ trống = bấm chưa có tác dụng.
// Quyền: cong_khai | thanh_vien | chuc_vu (cấp chức vụ) | quen (thành viên hoặc người quen). Bổ sung có hien = 'an' sẽ ẩn cho đến khi có cơ chế lộ.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const J = f => JSON.parse(fs.readFileSync(path.join(DL, f), 'utf8'));

const MAU = {
  tong_mon: { ten: 'Tông môn / Môn phái', co_ban: [
    ['dai_dien', 'Đại điện / Tri khách', 'Tiếp khách, nhận người nhập môn, quy củ và cấp bậc', 'cong_khai', ['Xin gia nhập|dieu_kien|gia_nhap', 'Hỏi quy củ và cấp bậc|co_ban']],
    ['nhiem_vu', 'Nhiệm vụ đường', 'Nhận / nộp nhiệm vụ, đổi thưởng cống hiến', 'thanh_vien', ['Việc trong môn|co_ban|tlc', 'Đổi vật phẩm bằng cống hiến|dieu_kien']],
    ['luyen_vo', 'Khu luyện võ', 'Luyện võ và đấu tập với đồng môn', 'thanh_vien', ['Luyện võ|co_ban|tap', 'Đứng tấn|co_ban|cs_dung_tan', 'Đánh bao cát, mộc nhân|co_ban|cs_bao_cat', 'Mai hoa thung|co_ban|cs_mai_hoa', 'Đấu tập đồng môn|co_ban|dau']],
    ['tang_kinh', 'Tàng kinh các (khu công khai)', 'Đọc kinh thư công khai', 'cong_khai', ['Đọc kinh thư công khai|co_ban|hoc', 'Xem bí tịch (mua / đổi cống hiến)|co_ban|cpc', 'Đổi công pháp bằng cống hiến|dieu_kien', 'Xin xem tầng sâu|dieu_kien']],
    ['duoc_phong', 'Dược phòng / Y đường', 'Chữa thương, mua thuốc', 'cong_khai', ['Chữa thương|co_ban|chua', 'Mua thuốc|co_ban|mua', 'Ngâm thuốc luyện thể|co_ban|cs_ngam']],
    ['khu_de_tu', 'Khu đệ tử ngoại môn', 'Nhà của đệ tử: nghỉ, học và tham ngộ công pháp, ký gửi đồ', 'thanh_vien', ['Gặp đồng môn|co_ban', 'Nghỉ ngơi (sang tháng)|co_ban|nghi', 'Học công pháp|co_ban|hoc', 'Tham ngộ công pháp|co_ban|hoc', 'Ký gửi đồ|co_ban']]],
    bo_sung: [
      ['noi_mon', 'Nội môn', 'Khu dành cho đệ tử nội môn', 'chuc_vu', ['Vào nội môn|dieu_kien']], ['chan_truyen', 'Chân truyền viện', 'Nơi ở và học của chân truyền', 'chuc_vu', ['Xin chỉ điểm|dieu_kien']],
      ['truong_lao', 'Trưởng lão viện', 'Gặp trưởng lão', 'chuc_vu', ['Xin gặp trưởng lão|dieu_kien']], ['to_su', 'Tổ sư đường', 'Thờ phụng tổ sư', 'chuc_vu', ['Bái tổ sư|dieu_kien']],
      ['gioi_luat', 'Giới luật đường', 'Xử phạt, nộp phạt', 'thanh_vien', ['Nộp phạt xin giảm thù hận|dieu_kien|phat']], ['luyen_dan', 'Luyện đan phòng', 'Luyện đan thuê lò', 'thanh_vien', ['Thuê lò luyện đan|co_ban|lo']],
      ['luyen_khi', 'Luyện khí đường', 'Rèn đúc', 'thanh_vien', ['Thuê lò rèn|co_ban|lo']], ['tran_phap', 'Trận pháp đường', 'Học trận pháp', 'thanh_vien', ['Học trận pháp|dieu_kien']],
      ['hau_son', 'Hậu sơn', 'Khu tu luyện hẻo lánh', 'chuc_vu', ['Tu luyện|co_ban|luyen', 'Quán tưởng cảnh vật|co_ban|cs_quan_tuong', 'Chạy núi đường dài|co_ban|cs_chay_nui']], ['dong_phu', 'Động phủ cá nhân', 'Chỗ ở riêng của người có chức vụ', 'chuc_vu', ['Nghỉ ngơi|co_ban|nghi']],
      ['cam_dia', 'Cấm địa', 'Khu cấm, nhiều nguy hiểm', 'chuc_vu', ['Thám hiểm|dieu_kien'], 'an'], ['bi_canh', 'Bí cảnh truyền thừa', 'Mở theo cơ duyên', 'chuc_vu', ['Vào bí cảnh|dieu_kien'], 'an']] },
  the_gia: { ten: 'Thế gia / Hào tộc / Bộ tộc', co_ban: [
    ['chinh_duong', 'Chính đường', 'Gặp gia chủ và trưởng bối, việc lớn của gia tộc', 'cong_khai', ['Thăm hỏi trưởng bối|co_ban', 'Xin gia nhập|dieu_kien|gia_nhap']],
    ['khu_o', 'Khu nhà ở', 'Gặp người nhà, sinh hoạt gia tộc', 'thanh_vien', ['Gặp thành viên gia tộc|co_ban']],
    ['vo_truong', 'Võ trường', 'Luyện võ, đấu tập', 'thanh_vien', ['Luyện võ|co_ban|tap', 'Đứng tấn|co_ban|cs_dung_tan', 'Đánh bao cát, mộc nhân|co_ban|cs_bao_cat', 'Mai hoa thung|co_ban|cs_mai_hoa', 'Đấu tập|co_ban|dau']],
    ['phong_khach', 'Phòng khách', 'Tiếp khách, nghỉ chân', 'cong_khai', ['Nghe tin|co_ban|tin', 'Nghỉ ngơi|co_ban|nghi']],
    ['nha_kho', 'Nhà kho', 'Cất / lấy vật tư gia tộc', 'thanh_vien', ['Quản lý tài sản được giao|dieu_kien']],
    ['tu_duong', 'Từ đường', 'Thờ tổ tiên, lễ tế', 'thanh_vien', ['Thắp hương, tưởng niệm|co_ban']]],
    bo_sung: [
      ['noi_vien', 'Nội viện', 'Khu riêng của gia chủ', 'chuc_vu', ['Xin gặp gia chủ|dieu_kien']], ['khue_phong', 'Khuê phòng / Nhà riêng nhân vật', 'Chỗ ở riêng', 'quen', ['Hẹn gặp riêng|dieu_kien']],
      ['thu_phong', 'Thư phòng gia chủ', 'Giấy tờ, sổ sách', 'chuc_vu', ['Đọc sổ sách|dieu_kien']], ['kho_bi_mat', 'Kho bí mật', 'Tài sản giấu kín', 'chuc_vu', ['Tìm vật giấu|dieu_kien'], 'an'],
      ['tang_thu', 'Tàng thư', 'Sách gia truyền', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc', 'Đọc sách gia truyền|dieu_kien|hoc']], ['duoc_vien', 'Dược viên', 'Vườn thuốc', 'thanh_vien', ['Hái thuốc|co_ban|ngoai']],
      ['mo_to', 'Mộ tổ', 'Nơi an nghỉ tổ tiên', 'thanh_vien', ['Tế bái|co_ban']], ['dia_lao', 'Địa lao', 'Nhà giam của gia tộc', 'chuc_vu', ['Thẩm vấn|dieu_kien'], 'an'],
      ['mat_dao', 'Mật đạo', 'Lối đi bí mật', 'chuc_vu', ['Dùng mật đạo|dieu_kien'], 'an'], ['dien_trang', 'Điền trang', 'Đất đai, tá điền', 'thanh_vien', ['Xem sản nghiệp|co_ban']],
      ['nghi_su_kin', 'Phòng nghị sự kín', 'Họp kín của gia tộc', 'chuc_vu', ['Dự nghị sự|dieu_kien'], 'an'], ['thong_gia', 'Nhà thông gia', 'Gia tộc kết thân', 'quen', ['Đến thăm|dieu_kien']]] },
  thuong_hoi: { ten: 'Thương hội / Tiền trang', co_ban: [
    ['dai_sanh', 'Đại sảnh giao dịch', 'Mua bán, hỏi giá và nguồn cung', 'cong_khai', ['Mua đồ cơ bản|co_ban|mua', 'Bán đồ chế tác|co_ban|ban_sp']],
    ['quay_hang', 'Quầy hàng / Khu trưng bày', 'Xem hàng, so sánh giá', 'cong_khai', ['Mua dược liệu|co_ban|mua_duoc', 'Mua khoáng liệu|co_ban|mua_khoang', 'Bán nguyên liệu trong túi|co_ban|ban_nl']],
    ['tiep_khach', 'Phòng tiếp khách', 'Hỏi nguồn hàng, đặt hàng, đăng ký đối tác', 'cong_khai', ['Đặt hàng|co_ban', 'Đăng ký làm đối tác|dieu_kien']],
    ['kho_hang', 'Kho hàng', 'Hàng hoá của hội', 'thanh_vien', ['Gửi / lấy hàng|dieu_kien']],
    ['van_chuyen', 'Quầy nhiệm vụ vận chuyển', 'Nhận giao hàng giữa các nút', 'cong_khai', ['Bảng nhiệm vụ (áp tiêu, hộ vệ)|co_ban|nv_bang']],
    ['quan_ly', 'Khu quản lý / Sổ sách', 'Xin quyền đại lý, quản lý chi nhánh', 'chuc_vu', ['Việc trong môn|dieu_kien|tlc', 'Xin quyền đại lý|dieu_kien']]],
    bo_sung: [
      ['tang_thu', 'Tàng thư của hội', 'Sách võ dành cho người trong hội', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc']], ['dau_gia', 'Phòng đấu giá', 'Đấu giá hàng hiếm', 'cong_khai', ['Đấu giá|dieu_kien']], ['giao_dich_kin', 'Phòng giao dịch kín', 'Giao dịch riêng tư', 'quen', ['Giao dịch kín|dieu_kien']],
      ['giam_dinh', 'Phòng giám định', 'Thẩm định vật phẩm', 'cong_khai', ['Thẩm định vật phẩm|dieu_kien']], ['hop_dong', 'Phòng thương lượng hợp đồng', 'Ký kết hợp đồng', 'quen', ['Thương lượng hợp đồng|dieu_kien']],
      ['doi_tien', 'Khu đổi tiền / Tín phiếu', 'Đổi tiền, gửi bạc', 'cong_khai', ['Đổi tiền, tín phiếu|co_ban']], ['ben_hang', 'Bến hàng / Bãi xe', 'Hàng đang chờ chạy', 'thanh_vien', ['Xem tuyến hàng|co_ban']],
      ['trung_chuyen', 'Trạm trung chuyển', 'Điểm chuyển hàng', 'thanh_vien', ['Nhận hàng chặng|dieu_kien']], ['dau_tu', 'Phòng đầu tư', 'Góp vốn', 'quen', ['Đầu tư|dieu_kien']],
      ['kho_bi_mat', 'Kho bí mật', 'Hàng không sổ sách', 'chuc_vu', ['Kiểm kho kín|dieu_kien'], 'an'], ['tinh_bao_tm', 'Phòng tình báo thương mại', 'Mua bán tin giá cả', 'quen', ['Mua tin giá cả|dieu_kien|tin']],
      ['diem_hen', 'Điểm hẹn thương đội', 'Gặp thương đội', 'cong_khai', ['Hẹn thương đội|co_ban']]] },
  tieu_cuc: { ten: 'Tiêu cục', co_ban: [
    ['dai_sanh', 'Đại sảnh tiêu cục', 'Xem nhiệm vụ áp tiêu, đăng ký tiêu sư', 'cong_khai', ['Bảng nhiệm vụ (áp tiêu, hộ vệ)|co_ban|nv_bang', 'Xin gia nhập|dieu_kien|gia_nhap']],
    ['san_luyen', 'Sân luyện võ', 'Luyện võ cùng tiêu sư', 'thanh_vien', ['Luyện võ|co_ban|tap', 'Đứng tấn|co_ban|cs_dung_tan', 'Đánh bao cát, mộc nhân|co_ban|cs_bao_cat', 'Mai hoa thung|co_ban|cs_mai_hoa', 'Đấu tập|co_ban|dau']],
    ['tiep_nhan', 'Khu tiếp nhận tiêu vụ', 'Thuê hộ vệ, gửi hàng', 'cong_khai', ['Thuê hộ vệ, dẫn đường|co_ban', 'Nhận áp tiêu|dieu_kien']],
    ['kho_hang', 'Kho hàng', 'Hàng đang chờ áp tải', 'thanh_vien', ['Gửi / lấy hàng|dieu_kien']],
    ['nghi_tieu_su', 'Khu nghỉ tiêu sư', 'Nghỉ ngơi, nghe tin tuyến đường', 'thanh_vien', ['Nghe tin tuyến đường|co_ban|tin', 'Nghỉ ngơi|co_ban|nghi']],
    ['chuong_ngua', 'Chuồng ngựa / Bãi xe', 'Ngựa, xe áp tiêu', 'cong_khai', ['Thuê ngựa|co_ban']]],
    bo_sung: [
      ['tang_thu', 'Tàng thư tiêu cục', 'Sách võ dành cho tiêu sư', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc']], ['tong_tieu_dau', 'Phòng tổng tiêu đầu', 'Gặp tiêu đầu', 'chuc_vu', ['Xin gặp tổng tiêu đầu|dieu_kien']], ['kho_dac_biet', 'Kho hàng đặc biệt', 'Hàng quý', 'chuc_vu', ['Nhận hàng đặc biệt|dieu_kien']],
      ['bao_duong', 'Khu bảo dưỡng xe, ngựa', 'Chuẩn bị chuyến', 'thanh_vien', ['Bảo dưỡng|co_ban']], ['lien_lac', 'Trạm liên lạc', 'Tin từ các tuyến', 'thanh_vien', ['Nhận tin tuyến|co_ban|tin']],
      ['chi_nhanh', 'Chi nhánh / Điểm áp tiêu', 'Điểm dừng trên tuyến', 'thanh_vien', ['Xem tuyến đi qua|co_ban']], ['doi_hinh', 'Bãi tập đội hình', 'Luyện hợp kích', 'thanh_vien', ['Luyện đội hình|co_ban']],
      ['ho_so', 'Phòng lưu hồ sơ tiêu vụ', 'Hồ sơ các chuyến', 'chuc_vu', ['Tra hồ sơ|dieu_kien']], ['diem_hen', 'Điểm hẹn khách thuê hộ tống', 'Gặp khách', 'cong_khai', ['Gặp khách thuê|co_ban']],
      ['hang_bi_cuop', 'Nơi hàng bị cướp', 'Điều tra vụ cướp', 'quen', ['Điều tra vụ cướp|dieu_kien'], 'an'], ['tram_nghi', 'Trạm nghỉ trên tuyến', 'Nghỉ chân', 'cong_khai', ['Nghỉ chân|co_ban|nghi']]] },
  vo_quan: { ten: 'Võ quán / Hội quán', co_ban: [
    ['san_chinh', 'Sân chính', 'Luyện thể lực, tập chung', 'cong_khai', ['Luyện võ|co_ban|tap', 'Đứng tấn|co_ban|cs_dung_tan', 'Đánh bao cát, mộc nhân|co_ban|cs_bao_cat', 'Mai hoa thung|co_ban|cs_mai_hoa', 'Đấu tập / thách đấu|co_ban|dau']],
    ['quyen_cuoc', 'Khu luyện quyền cước', 'Luyện quyền, chưởng, cước', 'cong_khai', ['Luyện quyền cước|co_ban|cs_bao_cat']],
    ['binh_khi', 'Khu binh khí', 'Luyện kiếm, đao, thương, côn', 'cong_khai', ['Luyện binh khí|co_ban|tap']],
    ['moc_nhan', 'Khu mộc nhân / Bia tập', 'Đánh mộc nhân', 'cong_khai', ['Đánh mộc nhân|co_ban|cs_bao_cat']],
    ['vo_duong', 'Võ đường', 'Tham ngộ công pháp, hỏi võ sư', 'cong_khai', ['Nghe giảng|co_ban|hoc', 'Xin võ sư chỉ điểm|dieu_kien']],
    ['bang_thanh_tich', 'Bảng nhiệm vụ / Thành tích', 'Nhiệm vụ và xếp hạng', 'cong_khai', ['Bảng nhiệm vụ|co_ban|nv_bang', 'Xem bảng xếp hạng|co_ban']]],
    bo_sung: [
      ['phong_luyen', 'Phòng luyện riêng', 'Luyện riêng, hiệu quả hơn', 'cong_khai', ['Thuê phòng luyện riêng|dieu_kien']], ['tang_thu', 'Tàng thư / Phòng bí kíp', 'Bí kíp của quán', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc', 'Đọc bí kíp|dieu_kien|hoc']],
      ['noi_vien', 'Nội viện', 'Khu của võ sư', 'chuc_vu', ['Vào nội viện|dieu_kien']], ['loi_dai', 'Lôi đài', 'Tỉ võ', 'cong_khai', ['Khiêu chiến chủ võ quán|dieu_kien', 'Đăng ký tỉ võ|dieu_kien']],
      ['kho_binh_khi', 'Kho binh khí', 'Kho vũ khí', 'thanh_vien', ['Lấy binh khí|dieu_kien']], ['phong_cam', 'Phòng cấm', 'Nơi cất bí kíp thất truyền', 'chuc_vu', ['Vào phòng cấm|dieu_kien'], 'an'],
      ['o_vo_su', 'Nhà ở võ sư', 'Nhà riêng võ sư', 'quen', ['Đến thăm võ sư|dieu_kien']], ['o_de_tu', 'Nhà ở đệ tử', 'Chỗ ở đệ tử', 'thanh_vien', ['Nghỉ ngơi|co_ban|nghi']],
      ['luyen_dac_biet', 'Khu luyện đặc biệt', 'Luyện cường độ cao', 'thanh_vien', ['Luyện cường độ cao|dieu_kien']], ['san_sau', 'Sân sau', 'Chỗ vắng', 'cong_khai', ['Nghe ngóng|co_ban|ngong']],
      ['duong_thoat', 'Đường thoát bí mật', 'Lối thoát', 'quen', ['Dùng đường thoát|dieu_kien'], 'an']] },
  quan_phu: { ten: 'Quan phủ / Nha môn', co_ban: [
    ['cong_duong', 'Công đường', 'Việc quan, luật lệ, phiên xử', 'cong_khai', ['Hỏi luật lệ địa phương|co_ban', 'Nộp phạt xin giảm thù hận|dieu_kien|phat']],
    ['tiep_dan', 'Quầy tiếp dân', 'Báo án, xin giấy phép', 'cong_khai', ['Báo án, tố giác|dieu_kien', 'Xin giấy phép|dieu_kien']],
    ['cao_thi', 'Bảng cáo thị / Truy nã', 'Xem cáo thị, nhận nhiệm vụ công khai', 'cong_khai', ['Bảng nhiệm vụ / truy nã|co_ban|nv_bang']],
    ['van_thu', 'Khu văn thư', 'Đăng ký cư trú, kinh doanh', 'cong_khai', ['Đăng ký cư trú / kinh doanh|dieu_kien']],
    ['tram_gac', 'Trạm gác', 'Lính gác, kiểm tra', 'cong_khai', ['Nghe tin an ninh|co_ban|tin']]],
    bo_sung: [
      ['nha_lao', 'Nhà lao', 'Giam giữ', 'chuc_vu', ['Thăm tù, nộp đồ|dieu_kien']], ['tham_van', 'Phòng thẩm vấn', 'Lấy lời khai', 'chuc_vu', ['Thẩm vấn|dieu_kien']],
      ['kho_vat_chung', 'Kho vật chứng', 'Vật chứng các vụ án', 'chuc_vu', ['Xem vật chứng|dieu_kien'], 'an'], ['quan_chu_su', 'Phòng quan chủ sự', 'Gặp quan', 'chuc_vu', ['Xin gặp quan|dieu_kien']],
      ['ho_so', 'Phòng hồ sơ', 'Hồ sơ vụ án', 'chuc_vu', ['Tra hồ sơ|dieu_kien']], ['tang_thu', 'Võ khố', 'Sách võ dành cho người trong nha môn', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc']], ['binh_linh', 'Khu binh lính', 'Lính tuần', 'thanh_vien', ['Việc trong môn|dieu_kien|tlc']],
      ['tuan_tra', 'Trại tuần tra', 'Đội tuần tra', 'thanh_vien', ['Đi tuần|dieu_kien']], ['mat_bao', 'Phòng mật báo', 'Tin mật', 'chuc_vu', ['Nhận mật báo|dieu_kien'], 'an'],
      ['phu_cao', 'Phủ quan cấp cao', 'Quan lớn', 'chuc_vu', ['Xin gặp quan lớn|dieu_kien']]] },
  bang_phai: { ten: 'Bang phái / Hội ngầm / Thuỷ phỉ', co_ban: [
    ['cua_vao', 'Cửa vào / Cứ điểm', 'Kiểm người ra vào', 'cong_khai', ['Hỏi tình hình địa bàn|co_ban|ngong', 'Xin gia nhập|dieu_kien|gia_nhap']],
    ['dai_sanh', 'Đại sảnh', 'Gặp thành viên', 'thanh_vien', ['Gặp thành viên|co_ban', 'Việc trong môn|dieu_kien|tlc']],
    ['san_tap', 'Sân tập', 'Luyện võ', 'thanh_vien', ['Luyện võ|co_ban|tap', 'Đứng tấn|co_ban|cs_dung_tan', 'Đánh bao cát, mộc nhân|co_ban|cs_bao_cat', 'Mai hoa thung|co_ban|cs_mai_hoa', 'Đấu tập|co_ban|dau']],
    ['khu_thanh_vien', 'Khu thành viên', 'Chỗ nghỉ của thành viên', 'thanh_vien', ['Nghỉ ngơi|co_ban|nghi']],
    ['giao_nhiem_vu', 'Quầy giao nhiệm vụ', 'Nhận việc phổ thông', 'thanh_vien', ['Nhận việc|co_ban|viec']],
    ['kho_vat_tu', 'Kho vật tư', 'Vật tư của bang', 'thanh_vien', ['Đóng góp / nhận tài nguyên|dieu_kien']]],
    bo_sung: [
      ['tang_thu', 'Chỗ cất sách', 'Sách võ của bang', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc']], ['dia_ban', 'Địa bàn kiểm soát', 'Khu vực bang quản', 'thanh_vien', ['Xem địa bàn|co_ban']], ['cho_den', 'Chợ đen', 'Hàng cấm', 'quen', ['Vào chợ đen nhỏ|dieu_kien'], 'an'],
      ['tra_hoi', 'Phòng tra hỏi', 'Tra hỏi tù nhân', 'chuc_vu', ['Tra hỏi|dieu_kien'], 'an'], ['nha_giam', 'Nhà giam', 'Giam người', 'chuc_vu', ['Thăm người bị giam|dieu_kien'], 'an'],
      ['mat_that', 'Mật thất thủ lĩnh', 'Nơi thủ lĩnh bàn việc kín', 'chuc_vu', ['Xin gặp thủ lĩnh|dieu_kien'], 'an'], ['thu_phi', 'Điểm thu phí / Bảo kê', 'Thu phí vùng bang', 'thanh_vien', ['Thu phí|dieu_kien']],
      ['hang_lau', 'Đường vận chuyển hàng lậu', 'Tuyến hàng cấm', 'quen', ['Đi hàng lậu|dieu_kien'], 'an'], ['cu_diem_phu', 'Cứ điểm phụ', 'Điểm phụ', 'thanh_vien', ['Đến cứ điểm phụ|co_ban']],
      ['ham_tru_an', 'Hầm trú ẩn', 'Chỗ trốn', 'quen', ['Ẩn náu|dieu_kien'], 'an'], ['diem_hen_kin', 'Điểm hẹn bí mật', 'Gặp kín', 'quen', ['Hẹn gặp kín|dieu_kien'], 'an']] },
  xuong: { ten: 'Xưởng / Môn nghề (dược, rèn, dệt)', co_ban: [
    ['tiep_khach', 'Quầy tiếp khách', 'Mua bán, đặt hàng', 'cong_khai', ['Mua đồ cơ bản|co_ban|mua', 'Bán đồ chế tác|co_ban|ban_sp']],
    ['xuong_chinh', 'Xưởng chính (lò / bàn)', 'Chế tác thuê lò', 'cong_khai', ['Chế tác|co_ban|lo', 'Thuê lò chế thuốc cầm máu|co_ban|lo']],
    ['kho_nguyen_lieu', 'Kho nguyên liệu', 'Nguyên liệu của xưởng', 'thanh_vien', ['Mua dược liệu|co_ban|mua_duoc', 'Mua khoáng liệu|co_ban|mua_khoang']],
    ['sua_chua', 'Khu sửa chữa / Kê thử', 'Thử, sửa sản phẩm', 'cong_khai', ['Thẩm định vật phẩm|dieu_kien']],
    ['hoc_nghe', 'Phòng học nghề', 'Mua công thức dải thấp, học nghề', 'cong_khai', ['Mua công thức|co_ban|ct_mua', 'Nghe giảng|co_ban|hoc']]],
    bo_sung: [
      ['tang_thu', 'Tàng thư xưởng', 'Sách võ dành cho người trong môn', 'thanh_vien', ['Xem bí tịch bản môn (đổi cống hiến)|dieu_kien|cpc']], ['phong_rieng', 'Phòng chế riêng', 'Chế tác riêng, kín', 'chuc_vu', ['Chế tác riêng|dieu_kien']], ['tho_ca', 'Nhà thợ cả', 'Gặp bậc thầy', 'quen', ['Nhờ bậc thầy chế tạo|dieu_kien']],
      ['cong_thuc_that_truyen', 'Phòng công thức thất truyền', 'Phục hồi công thức cổ', 'chuc_vu', ['Phục hồi công thức|dieu_kien'], 'an'], ['don_hang', 'Quầy đơn hàng đặc biệt', 'Đơn hàng quý', 'cong_khai', ['Nhận đơn đặc biệt|dieu_kien']],
      ['vung_nguyen_lieu', 'Vùng nguyên liệu liên kết', 'Nơi thu nguyên liệu', 'thanh_vien', ['Thu nguyên liệu|co_ban|ngoai']]] },
};
// lĩnh vực thế lực -> mẫu (kiem_dao_phai tầng C3 / C4 -> vo_quan, còn lại tong_mon)
const LV = {
  quan_phu: 'quan_phu', co_quan: 'xuong' /* chốt 2026-12-21, the_gioi/151 §10: khôi lỗi / cơ quan là chế tác, không phải nha môn */, thuong_tai_chinh: 'thuong_hoi', van_tai_lac_da: 'thuong_hoi', ngoc_trai_hai_san: 'thuong_hoi', tieu_cuc: 'tieu_cuc',
  kiem_dao_phai: 'tong_mon', dao_mon: 'tong_mon', phat_mon: 'tong_mon', doc_co_vu: 'tong_mon', ngu_thu: 'tong_mon', tu_hanh: 'tong_mon',
  hao_toc_khai_mo: 'the_gia', man_toc: 'the_gia', dan_duoc: 'xuong', ren_binh_khi: 'xuong', det_may_am_khi: 'xuong',
  tho_phi: 'bang_phai', hai_tac_thuy_phi: 'bang_phai', ma_giao_sat_thu: 'bang_phai', sat_thu_mat_dao: 'bang_phai', tinh_bao: 'bang_phai', khat_cai_bang: 'bang_phai', linh_danh_thue: 'tieu_cuc' /* chốt 2026-12-21, 151 §10: bán sức mạnh có hợp đồng */, lang_nhan: 'bang_phai',
};
const VO_QUAN_TANG = ['C3', 'C4'];

const loi = [], hd = J('hanh_dong_dia_diem.json'), ref = new Set(['gia_nhap', 'tlc', 'viec', 'nv_bang', 'chua', 'mua', 'hoc', 'dau', 'luyen', 'tin', 'ban_sp', 'lo', 'ct_mua', 'phat', 'ngoai', 'nghi', 'tham_hiem', 'tap', 'cpc', 'ngong', 'mua_duoc', 'mua_khoang', 'ban_nl', 'cs_bao_cat', 'cs_dung_tan', 'cs_mai_hoa', 'cs_ngam', 'cs_quan_tuong', 'cs_chay_nui']);
const NQ = ['cong_khai', 'thanh_vien', 'chuc_vu', 'quen'], out = { mau: {}, linh_vuc: LV, vo_quan_tang: VO_QUAN_TANG };
const tach = s => { const [ten, nhom, r] = s.split('|'); if (!['co_ban', 'dieu_kien'].includes(nhom)) loi.push('nhóm hành động lạ: ' + s); if (r && !ref.has(r)) loi.push('ref lạ: ' + s); const o = { ten, nhom }; if (r) o.ref = r; return o; };
const mo = (id, a, tab) => { const [i, ten, cn, q, h, hien] = a; if (!NQ.includes(q)) loi.push(`${id}/${i}: quyền lạ ${q}`); if (!h || !h.length) loi.push(`${id}/${i}: thiếu hành động`); return { id: i, ten, chuc_nang: cn, quyen_vao: q, hien: hien || 'cong_khai', tab, hanh_dong: (h || []).map(tach) }; };
for (const [id, m] of Object.entries(MAU)) {
  const ids = new Set(), co = m.co_ban.map(a => mo(id, a, 1)), bs = m.bo_sung.map(a => mo(id, a, 2));
  [...co, ...bs].forEach(x => { if (ids.has(x.id)) loi.push(`${id}: trùng id ${x.id}`); ids.add(x.id); });
  if (co.length < 5 || co.length > 6) loi.push(`${id}: co_ban ${co.length} (cần 5–6)`);
  out.mau[id] = { ten: m.ten, co_ban: co, bo_sung: bs };
}
// kiểm ánh xạ: mọi thế lực (99 gốc) và mọi lĩnh vực phải có mẫu
const TL = J('the_luc.json'), lvAll = new Set(TL.map(t => t.linh_vuc));
for (const l of lvAll) if (!LV[l]) loi.push('lĩnh vực chưa gán mẫu: ' + l);
for (const [l, m] of Object.entries(LV)) if (!MAU[m]) loi.push(`lĩnh vực ${l} -> mẫu không có: ${m}`);
const dem = {}; TL.forEach(t => { const m = (t.linh_vuc === 'kiem_dao_phai' && VO_QUAN_TANG.includes(t.tang)) ? 'vo_quan' : LV[t.linh_vuc]; dem[m] = (dem[m] || 0) + 1; });
fs.writeFileSync(path.join(DL, 'the_luc_noi_canh.json'), JSON.stringify(out, null, 1) + '\n');
// game chỉ nhận việc có tác dụng (có ref); nơi không còn việc nào thì không hiện. Bản đủ ở du_lieu/the_luc_noi_canh.json (bước 1.1, the_gioi/171: không để nút chết)
const that = { mau: {}, linh_vuc: LV, vo_quan_tang: VO_QUAN_TANG }, dn = { noi: 0, hd: 0, boNoi: 0, boHd: 0 };
for (const [id, m] of Object.entries(out.mau)) { const loc = ds => ds.map(x => Object.assign({}, x, { hanh_dong: x.hanh_dong.filter(a => { dn[a.ref ? 'hd' : 'boHd']++; return a.ref; }) })).filter(x => { dn[x.hanh_dong.length ? 'noi' : 'boNoi']++; return x.hanh_dong.length; }); that.mau[id] = { ten: m.ten, co_ban: loc(m.co_ban), bo_sung: loc(m.bo_sung) }; }
console.log('vào game', JSON.stringify(dn));
fs.writeFileSync(path.join(ROOT, 'demo', 'data_noi_canh.js'), '/* SINH TỰ ĐỘNG bởi tools/he/x05_noi_canh_the_luc.js (du_lieu/the_luc_noi_canh.json) */\nwindow.NOI_CANH = ' + JSON.stringify(that) + ';\n');
const L = ['# Cảnh nội bộ thế lực (luồng mới bước 4) — 2026-12-02', '', '> **[SINH TỰ ĐỘNG bởi `tools/he/x05_noi_canh_the_luc.js`; chưa duyệt]** Nguồn: 3 file ChatGPT (địa điểm bên trong Tông môn, Gia tộc, Thương hội, Tiêu cục, Bang phái, Võ quán, Quan phủ, Y quán, Tiệm rèn) + the_gioi/62 §2, 64 §2. Dữ liệu: `du_lieu/the_luc_noi_canh.json` (đọc), `demo/data_noi_canh.js` (demo). Mỗi mẫu: 5–6 nơi **Tab ngang** + danh sách bổ sung; hành động có `ref` = khoá DD_ACT có sẵn (chạy thật khi thoả), còn lại **bấm chưa có tác dụng**.', '',
  `Thế lực gốc (99) theo mẫu: ${Object.entries(dem).map(([k, v]) => k + ' ' + v).join(', ')}.`, ''];
for (const [id, m] of Object.entries(out.mau)) {
  L.push(`## ${m.ten} (\`${id}\`) — lĩnh vực: ${Object.entries(LV).filter(([, v]) => v === id).map(([k]) => '`' + k + '`').join(', ')}${id === 'tong_mon' ? ' (kiem_dao_phai C0–C2)' : ''}${id === 'vo_quan' ? ' (kiem_dao_phai C3–C4)' : ''}`, '',
    '| Tab | id | Tên | Quyền | Hành động |', '|---|---|---|---|---|');
  [...m.co_ban, ...m.bo_sung].forEach(x => L.push(`| ${x.tab === 1 ? 'ngang' : 'bổ sung'} | \`${x.id}\` | ${x.ten}${x.hien === 'an' ? ' *(ẩn)*' : ''} | ${x.quyen_vao} | ${x.hanh_dong.map(a => a.ten + ' [' + (a.nhom === 'co_ban' ? 'cb' : 'đk') + (a.ref ? ', ' + a.ref : '') + ']').join('; ')} |`));
  L.push('');
}
L.push('## Ghi chú', '- `kiem_dao_phai` tầng C3 / C4 (võ quán địa phương) dùng mẫu `vo_quan`; C0–C2 dùng `tong_mon`. `xuong` là mẫu thêm (dược / rèn / dệt) vì chiếm nhiều văn phòng địa phương.', '- Quyền: `chuc_vu` cần cấp chức vụ (cấp 5 trở lên, `TLC.coChuc`); `quen` = thành viên hoặc có người quen ở đó; độ quen theo 29 §5.7 chưa gắn.', '- Nơi `ẩn` chưa hiện trong demo (chờ cơ chế lộ).', '- Khu tông môn / thế gia (khuôn riêng) đã có địa điểm con thật ở Tab 1 / Tab 2 (bước 1, 3); mẫu này dùng cho **văn phòng / chi nhánh** ở trấn, thành và nơi khác.');
fs.writeFileSync(path.join(ROOT, 'the_gioi', '89-canh-noi-bo-the-luc.md'), L.join('\n') + '\n');
console.log('mẫu', Object.keys(out.mau).length, 'nơi', Object.values(out.mau).reduce((s, m) => s + m.co_ban.length + m.bo_sung.length, 0), JSON.stringify(dem));
console.log('LỖI', loi.length); loi.forEach(x => console.log(' -', x));
process.exit(loi.length ? 1 : 0);
