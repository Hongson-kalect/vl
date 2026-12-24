# Bàn giao 2026-12-24

Đọc file này trước. Phiên trước: `KE-HOACH-HOM-NAY-2026-12-23.md` (câu đã chốt nằm ở đó). Kế hoạch chung: `KE-HOACH-CODE-EA.md`.

## Đã xong
| Bước | Nội dung | Mã chính | Ca |
|---|---|---|---|
| 6.5 P2 | Ô pháp bảo, đeo / tháo, bảng so sánh | `phap_bao.js` | `dot65b` |
| 6.9 | NPC có cải mệnh, pháp bảo, cứu gục | `cai_menh_npc.js`, `phap_bao_npc.js` | `dot69` |
| 6.10 | Nguồn pháp bảo cho người chơi | `nguon_phap_bao.js` | `dot610` |
| 6.11 | Sáu trò nhỏ, Luôn tự vận, trò ở luyện hoá và lĩnh ngộ (hình tạm) | `tro_nho.js`, `he/tro/`, `ui/tro/` | `dot611`, `b`, `c`, `d` |

Đợt 6 xong phần chức năng.

## Cần bạn chơi thử
- Sáu trò nhỏ, nhất là trên điện thoại thật và độ khó: `test_case/tu_hanh.md`, mục «Bước 6.11».
- Tiệm, kho, thuê thợ, đấu giá pháp bảo; cải mệnh và đồ đeo trên thẻ NPC: `test_case/che_tac.md`, mục «Bước 6.10», «Bước 6.9».
- Các mục còn lại của phiên trước vẫn chờ.

## Câu hỏi chờ chốt
- Luật «Biếu bạc» (`183` §4): đề xuất chưa làm ở bản EA.
- NPC hiếm khi mua pháp bảo ở tiệm: hạ giá, hay để pháp bảo là đồ của thế lực? Đề xuất: để tới lúc cân số.
- Các dòng ⬜ trong `the_gioi/CAN-DUYET-LAI.md`.

## So Opus 5.6 mức thấp và trung bình (một lần thử, bước 6.10)
Cùng đề, cùng bộ chấm: cả hai 30/30. Thấp: 274 nghìn token, 10 phút. Trung bình: 348 nghìn token, 17,5 phút, tự mở trình duyệt, xử lý thêm tình huống món bí cảnh đang đeo khi bị kẹt. Đã dùng bản trung bình. Mới một lần thử, chưa kết luận chắc.

## Để sau
- **Giao diện** (người dùng 2026-12-24: «rất xấu»). Xem lại thấy chủ yếu do làm chưa tốt, không phải do phong cách: 20 cỡ chữ, 128 mã màu, 208 chỗ đặt kiểu riêng trong mã; biểu tượng emoji lẫn nét vẽ; nhật ký chữ mờ đè lên cảnh; điện thoại ngang: số khí huyết đè tinh lực, nút «Hành động ở đây» đè hàng nút. Cách làm đề nghị: một màn mẫu, chốt cỡ chữ, màu, khung, biểu tượng, rồi áp cho các màn còn lại.
- Thủ lĩnh mới làm đổi mục tiêu thế lực (`154` E1); đo «đứng đầu võ lâm» (cần đại hội, `154` E2).
- Mục «Băng của mình» trong sổ tay (chờ `169` M1).
- `x11` chạy chính văng lỗi; `x12`, `x29` chưa tính 52 công thức pháp bảo.
- Màn điện thoại ngang (812×375): thanh trên bị chồng chữ, số khí huyết đè lên tinh lực; để cùng đợt giao diện.
- Chân dung ba xuất thân đang chung một gương mặt.
- Có sẵn từ trước: né bị động của công pháp không có tác dụng (né gốc bằng 0); lên nấc bằng tu thường không làm người quanh chú ý.
- Mối nguy ở bản đồ đầy đủ: tội đày, dược đồng chưa có (`chinh_sach.js` chỉ chạy ở Đại Dực).
- Đo cân bằng bạc ba xuất thân và mốc nấc 3–4 ở tháng 10 bằng kịch bản có tu luyện; lần đo này không luyện nên chưa kết luận được.
- 6.10: công thức lớp «sự kiện» và học từ thầy; săn trùm rớt pháp bảo; pháp bảo trong bảng tìm vật.
- 6.9: mô phỏng tự quyết đang lấy thẻ đầu; `DSAN.danh` tính cả hệ số Bất khuất lẫn lần cứu; thẻ nghề và mị lực chưa có tác dụng với NPC; di vật thầy sang trò, tà đạo cướp món chưa có ca riêng.
- 6.11: «Nối điểm màu» chơi bừa cao nhất 56 điểm, sát mốc 60: xem lúc cân số.

## Bước kế
7.1 đã xong. Đợt 4: 4.1 đã xong (ghi chép `tools/test/ghi_41.md`); 4.2 đã xong (`tools/test/ghi_42.md`, có chỗ móc `DIO.moc` cho 4.3–4.5); 4.3 đã xong (`tools/test/ghi_43.md`); 4.4 đã xong (`tools/test/ghi_44.md`); 5.0 đã xong (`ghi_50.md`); đang làm **4.4b** (agent, `ghi_44b.md`) (tốc độ, địa hình nguy hiểm, `173` §4.9), **4.4c** (hái lẻ, việc cho điểm 7a), **4.4d** (yêu thú trên ô), 4.5 → 4.6; sau đó đợt 5, phần còn lại của đợt 7. Hạn mức từ 90 % chỉ chạy một việc một lúc.
