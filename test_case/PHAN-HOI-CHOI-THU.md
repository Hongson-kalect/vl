# Đối chiếu phản hồi chơi thử (`user-test-feedback.txt`, 2026-11-29) với bản 2026-12-23

Đợt 0.6. Kiểm trên bản thử `?dd=1`. Ý ghi «đo» là đã chạy thật; «đọc» là chỉ xem code hoặc ca kiểm có sẵn.
✅ đã xong · 🔧 vừa sửa ở 0.6 · ◐ xong một phần · ⬜ chưa có, đã gắn bước · 🎨 để lúc làm giao diện

## Mô phỏng
| Ý | Nay | Bước |
|---|---|---|
| Hiện dần, tự chạy sau mỗi n giây | ✅ màn «Đang nghe», có «Nhanh hơn / Bỏ qua» (bấm thử) | — |
| Chọn xong lại chạy từ ngày 1 | 🔧 phần tính vẫn đi tiếp đúng, nhưng màn «Đang nghe» phát lại từ đầu; nay chỉ phát đoạn sau (`dot06`) | — |
| Nhân vật tự chọn theo tag | ✅ công tắc «Khi gặp lựa chọn: Dừng hỏi tôi / Tự quyết theo tính cách» trong ngăn Mô phỏng; mặc định dừng hỏi | đã sửa 0.8 (`dot08`) |
| Hết bạc thì đi làm trước, rồi mới tu | ✅ còn dưới 2 tháng tiền ăn thì tự cân nhắc cách kiếm bạc (việc thuê, việc ở bảng, hái, săn, bán đồ dư; `kiembac`), đủ rồi quay lại hướng đã chọn; hướng riêng tên «Kiếm bạc» | đã sửa 0.8 (`dot08`) |
| Bình cảnh thì đi làm yêu cầu đột phá, hoặc thành một hướng riêng | ✅ cả hai: kẹt thì tự luyện hoá vật hoặc mài; bài phá quan đòi tâm pháp thì tự mua, lĩnh hội, luyện; có thêm hướng «Dồn sức phá cảnh». Chỉ làm được ở nơi đang đứng (mô phỏng chưa tự đi nơi khác) | đã sửa 0.8 (`dot08`) |
| Chỉ chi tiết đoạn đầu, sau giãn ra | ✅ ghi theo tháng, việc lặp gộp dòng (đo) | — |
| Dài quá, tăng tỉ lệ chết | ✅ đo 4 lượt nấc 2 cùng một làng: đều chết ở tháng thứ 3; bấm thử ở trình duyệt: tháng thứ 4 | — |
| Vì sao chậm | ✅ đúng là do mọi NPC cùng sống; nay 0,6–1 giây một lượt (đo) | — |

## Hành động, thời gian
| Ý | Nay | Bước |
|---|---|---|
| Tháng + tâm lực, áp cả NPC; việc nhỏ không tốn | ✅ `the_gioi/91` | — |
| Giờ con giáp khó hiểu | ✅ không còn hiện giờ trong ngày; hành động ghi «4 giờ» | — |
| Hiện tâm lực, thể lực trên bản đồ | ✅ thanh trên cùng có tinh lực và khí huyết; thể lực đã bỏ | — |
| Trò chuyện vô hạn để cày hảo cảm | 🔧 trước: 8 lần liền, lần nào cũng +1,3. Nay giảm dần theo từng người trong tháng: 1,3 → 0,8 → 0,5 … → 0, sang tháng đặt lại (`91` đã chốt) | — |
| Cách mấy ngày mà vẫn «chán»; bỏ thưởng khi làm nhiều | ✅ giảm dần trong tháng, sang tháng về đủ (đo: 20, 17, 14, 11 → tháng sau 20) | — |
| Làm việc: hảo cảm +1 là của ai | 🔧 ghi rõ tên thế lực | — |
| Tâm lực quá cao, không hạn chế gì | ✅ việc vặt ~22 điểm một lần, hết sau vài việc (đo) | — |
| Lĩnh hội: chọn công pháp, chọn thời gian | ✅ chọn công pháp chú tâm ở thẻ Kĩ năng; thời gian bỏ vì đã tính theo tháng (đọc) | — |

## Nơi chốn, kinh tế
| Ý | Nay | Bước |
|---|---|---|
| Y quán hồi máu; tĩnh toạ hồi máu | ✅ y quán chữa thương; mỗi tháng hồi khoảng 30 %, đang thương thì một nửa (đo 50 → 165 / 484) | — |
| Thuê khách điếm để tu, khỏi về làng | ✅ tu được ở mọi nơi; trấn trở lên thuê «tĩnh thất» ×1,3 (đo ở Lạc Nhạn Trấn) | — |
| Làng không có người rơm | ✅ nấc đầu nay cần vác đá, luyện tập, làm việc thuê, làng đều có; mộc nhân ở võ quán trấn | — |
| Mua công pháp rồi mà không thấy để tu | ✅ học xong hiện ở thẻ Kĩ năng; cuốn đầu tự đặt làm chú tâm (đọc) | — |
| Nơi gửi bạc | ✅ tiền trang (`dot04`) | — |
| Lò rèn bán vũ khí | ✅ tiệm rèn có «Mua binh khí», dải 1–2 màu trắng (`dot12`) | 2.1 (giá, dải cao hơn) |

## Quan hệ, tin tức, sự kiện
| Ý | Nay | Bước |
|---|---|---|
| Việc vặt lặp lại («rắn cắn», «tiều phu hỏi đường») không nên thành tiếng đồn, sinh hảo cảm | 🔧 trước: 7 người quanh đó «biết bạn» ngay. Nay không ghi vào tiếng đồn, không hiện dòng hảo cảm | — |
| Hết bạc vẫn bị đòi nhiều hơn số có, đưa hết vẫn bị đánh | 🔧 nhãn ghi đúng số sẽ trả. «Xin lỗi, bồi thường» trước đây hiện cả khi thiếu bạc và bấm vào là bị đánh; nay chỉ hiện khi đủ | — |
| Thẻ Quan hệ không có điều đã biết (cảnh giới, công pháp) | ✅ sửa 2026-12-23 (3.10). Trước đó: chỉ có tên, chức, nơi, thái độ (bấm thử). Hộp thoại có thêm tính cách, độ quen | 3.10 (sổ tay đọc từ sổ biết) |
| Tin tức loãng, lan man | ⬜ thẻ Tin vẫn liệt kê phẳng, không lọc | 3.10 lọc theo người / nơi / thế lực; lời ở 5.3 |
| Nhân vật chủ chốt không thể chết, tối đa đại thương 30 ngày | ◐ NPC không giết được người đứng đầu và quan chức; chưa có mức «đại thương 30 ngày», chưa kiểm khi người chơi ra tay | 3.7, hỏi lại lúc làm |
| Game tiến độ chậm, chán | ⬜ không phải một lỗi riêng; đợt 1 và 3 xử lý phần «ít việc, nơi nào cũng giống nhau». Chơi thử lại cuối Có 1 | cuối Có 1 |

## Để lúc làm giao diện
| Ý | Nay |
|---|---|
| Màn chiến đấu | ◐ có màn trận diễn lại; bản 3D còn thử riêng |
| UI/UX tệ, tham khảo «school game» | 🎨 chốt: chức năng trước. Khi đó chỉ học cách bố trí của thể loại mô phỏng xã hội |
| Danh sách hành động, nhân vật bên phải; hiện hết hành động trong khu | 🎨 nay là nút «Hành động ở đây» và hình người đứng trong cảnh |
| Nền chỉ vẽ tường, cây, ô đất rồi gắn icon địa điểm; tạm phủ lớp tối | 🎨 |
| Nhân vật xấu, da đầu và thân lệch màu; một màu da chung; NPC chủ chốt vẽ nguyên hình | 🎨 làm cùng đợt chân dung |

## Phát hiện thêm
- **«Hảo cảm khu vực +N» không cộng gì cả.** `demo.js` chỉ in dòng chữ, dữ liệu có 1.267 thưởng loại này. ✅ Người dùng chốt cộng thật (2026-12-23): mọi người đang ở nơi đó +N, chỉ tới mức thân thiện (10, tạm), ẩn thân thì không ai hay.
- Chữ «tâm lực» và «tinh lực» dùng lẫn cho cùng một thứ. Thống nhất lúc làm lời (1.8).
- Trình duyệt giữ `index.html` cũ sẽ báo `KLU is not defined` khi vào game (thiếu `kho_luu.js`): Ctrl+F5 là hết. Chỉ gặp ở máy chủ thử.
