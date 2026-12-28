# 194 — Tham khảo: Quỷ Cốc Bát Hoang (cuối game) và Thái Ngô Hội Quyển (The Scroll of Taiwu)

Ngày 2026-12-28. Nguồn: tua xem từng đoạn 6 video YouTube (không xem trọn) + 20 ảnh menu Quỷ Cốc người dùng gửi trước đó. Ảnh chụp ở `tham_khao_ui/<phần>/` (**chỉ để tham khảo tại máy, không commit, không đưa vào game**). `qc_` = Quỷ Cốc, `tw_` = Taiwu.

Video: QC `fNPWaFbPfrw` (cuối sự), `eQpaS9SynDs` (mẹo cuối game, 61 phút); TW `X4TFt16lerM` (nhà, tiền), `QYilzo58jII` (trận), `xyvxFb-WTdU` (tu luyện), `G_y8fCruXFw` (tập 1).

## 1. Nhận xét chung

| | Hay | Dở |
|---|---|---|
| **Quỷ Cốc** | Khung cuộn tranh thống nhất mọi màn; cột nút tròn dọc để đổi tab; nơi chốn là **cảnh vẽ**, bấm nhà để vào; hàng chân dung người đang ở đó luôn trên đầu; đột phá / nghịch thiên là **màn riêng có lễ nghi**; bản đồ lớn lọc theo loại + truyền tống | Chữ rất nhỏ, chỉ số dồn một bảng; dòng hiệu ứng dài toàn chữ màu khó đọc; bản đồ lớn đặc chấm; cuối game lặp (tháp ải, cày đạo điểm), trận ngập hiệu ứng không thấy đòn |
| **Taiwu** | Ô bản đồ tự nói được (tranh khác theo địa hình, mùa); **tooltip ô** ghi tài nguyên còn/trần; thanh tài nguyên trên cùng có ±/tháng; việc lớn thành **thẻ nhắc góc phải**; làng là **lưới ô đặt công trình**, mỗi công trình chung một khuôn màn (tranh trái, tab phải, người làm là thẻ); trận có bộ phận, vết thương, độc, tạm dừng | Quá tải: hàng chục biểu tượng không chữ; tooltip chồng tooltip; khuôn màn quản lý giống bảng tính; người mới khó biết bấm đâu |

Về "rush": cuối game cả hai dồn vào **chuẩn bị** (chọn công pháp, đồ, đan, mệnh cách) hơn là thao tác. Người chơi Quỷ Cốc đi nhanh nhờ truyền tống và biết trước cần thứ gì ở đâu.

## 2. Chia phần để áp (theo thứ tự đề nghị)

| # | Phần | Ảnh | Lấy gì | Ta đang có | Cỡ |
|---|---|---|---|---|---|
| U1 | **Tooltip ô bản đồ** | `1_ban_do/tw_o_tai_nguyen`, `tw_ban_do_tooltip` | rê / giữ ô: tên đất, tài nguyên còn/trần, thú, ai ở đó, tâm lực đi | có tồn (`BAI`), nguy, đường đi; chưa gom thành một thẻ | nhỏ |
| U2 | **Hành trang có icon + so sánh** | `5_tui_do/qc_hanh_trang`, `qc_so_sanh_bi_tich` | lưới ô icon viền theo phẩm, tab lọc; rê hiện thẻ, đặt cạnh món đang dùng | danh sách chữ; icon đang vẽ (t320) | vừa |
| U3 | **Thẻ nhắc việc** | `1_ban_do/tw_ban_do_mua_dong` (góc phải) | 2–3 thẻ: đột phá được, việc thuê tới hạn, hẹn; bấm là tới | rải trong Nhật ký | nhỏ |
| U4 | **Màn công pháp** | `4_cong_phap/qc_bang_ky_nang`, `tw_vo_hoc_loadout`, `qc_tu_luyen_ky_nang` | ô gắn theo loại quanh nhân vật, kho bên phải, chi tiết một thẻ; thanh lĩnh hội theo tầng | **đã có** (menu Công pháp): ô quanh người (võ kĩ ở giữa, công pháp / tâm pháp quanh), kho 4 tab, thức hải; còn thiếu so với mẫu: thẻ chi tiết + thanh lĩnh hội theo tầng (chưa soát lúc bấm vào môn) | vừa |
| U5 | **Đột phá có lễ nghi** | `7_dot_pha_thu_thach/qc_nghich_thien_cai_menh` | màn tối, nhân vật toạ thiền, chọn thẻ thưởng | **đã làm 2026-12-28** (`ui/dot_pha_man.js`, kiểu nền tối, hai lúc: phá quan và thăng cảnh) | vừa |
| U6 (bước 1/4 ✅) | **Khuôn chung cho công trình người chơi / NPC** | `2_noi_xay_dung/tw_van_hanh_cong_trinh`, `tw_xay_cong_trinh` | tranh công trình trái; tab (thông tin / vận hành); người làm là thẻ có ô trống "+" | quán tự dựng dùng danh sách | vừa |
| U7 | **Hộp sự kiện có tranh** | `8_su_kien/tw_hop_su_kien` | tranh ngang + lời + lựa chọn đánh số | khung thoại, chưa tranh | vừa (cần vẽ tranh) |
| U8 | **Trận: vết thương theo bộ phận** | `6_tran/tw_tran_vet_thuong`, `tw_tran_bo_phan` | **cơ chế mới** → không làm ở bước UI; ghi để bàn | — | lớn |

Không lấy: bảng chỉ số dồn chữ nhỏ; dàn biểu tượng không nhãn; tháp ải cày lặp; trận ngập hiệu ứng.

Ý thuộc cơ chế, chờ bàn (không tự thêm): mục tiêu theo dõi "cần món X ở đâu" (QC "đang truy tung"), mốc truyền tống, ±tài nguyên mỗi tháng ở thanh trên.
