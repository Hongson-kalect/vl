# Kinh nghiệm dựng động tác nhân vật 3D (2026-12-25)

Rút từ góp ý của người dùng và các lỗi đã gặp. Số là số đo thật trên nhân vật này.

## 1. Đòn có lực
- **Lấy đà phải co khuỷu, vung ra mới thẳng dần, chạm thì thẳng.** Tay thẳng từ đầu là đòn không có lực. Khuỷu lúc lấy đà: quét ngang 45–85°, chém chéo và hất khoảng 40°.
- Lực đi từ dưới lên: nén chân, ghì một nhịp, rồi hông, ngực, vai, khuỷu, cổ tay, kiếm nối đuôi nhau. Các khớp chạy cùng lúc thì trông cứng.
- Đoạn bung phải nhanh: tay 30–37 m/s, dưới 25 là chậm. Lấy đà quá lâu cũng bị chê (Chém chéo xuống).
- Quét ngang vung hết khoảng 270°, dừng ngay trước mặt thì giống đâm. Điểm lấy đà theo đòn: quét cao từ hông trở xuống, quét sát đất không quá thấp.
- Tay không cầm kiếm đừng vung mạnh (bị nhắc hai lần). Đấm đá thì cả hai tay nắm chặt.
- Đòn lùi thì giật về ngay, vừa giơ vừa lùi. Đòn lao tới: đạp chân trước, chân kia tiếp đất cùng nhát chém.
- Đá: co gối trước rồi mới bật ra.

## 2. Tay, vai
- **Bắp tay xoắn như vắt khăn:** xem hướng khuỷu trước, đừng vá da. Trong `tay3`, góc ngang cẳng tay lớn hơn bắp tay là khuỷu gập ngược, bắp bị lật khoảng 160°. Giữ cẳng ≤ bắp. Khuỷu gần thẳng (dưới 25°) thì hướng gập dễ lật, càng nên co lại. Mức nên giữ: xoắn dưới 90°.
- Hai mốc hướng gần đối nhau thì kiếm giật: thêm một mốc vòng sang bên.
- Vai phải nhấc và đưa theo tay (tới 32°); độ xoắn trải dọc bắp tay bằng xương phụ, không dồn vào khớp vai.
- Cầm kiếm: khép từng đốt ngón tới khi chạm chuôi, đừng dùng một dáng nắm cố định.
- Xoay người: đầu lệch ngực tối đa 82°, quá thì cổ vặn.

## 3. Chân, đi chạy
- **Chân khựng, rung: đo dữ liệu gốc trước.** Bản quay người thật có cổ chân nhảy cóc khi bàn chân nhấc quá dốc. Cách nắn trong `goc_di.js`: tính lại từ mũi chân, giữ yên đoạn chạm đất, thay đoạn đưa chân bằng đường cong trơn.
- **Gối giật dù cổ chân êm:** chân với gần hết tầm nên gối khoá thẳng đột ngột. Hạ hông một chút cho gối còn chùng.
- Làm mượt đều cả đoạn thì chân trụ trôi. Phải tách đoạn trụ và đoạn đưa.
- Thước đo: độ giật (mm mỗi khung²). Đi 145 → 12, chạy 349 → 64 ở cổ chân.

## 4. Ngã, dậy
- Ngã xong nằm hẳn, không tự về thế đứng; trên trang xem có nút «Phát lại».
- Đòn dậy bắt đầu từ thế nằm, không chèn khung đứng nghiêm.
- Bật dậy: bay ngang, áp lưng xuống đất rồi bật; không nhún đệm.

## 5. Kiếm xiên người
- Động tác 2D chỉ có một mặt phẳng, sang 3D là kiếm dễ xuyên ngực, đùi. Sửa tay hay đổi nhịp đòn nào thì đo lại đòn đó **và các chuỗi nối có nó**: miếng né trong `goc_tranh.js` ghi theo giây nên sẽ lệch.

## 6. Quy trình một lượt sửa
1. Đọc kho ghi chú trên trang (`db_list` `nhan_xet`), không chỉ tin nhắn.
2. Đo ra số trước khi sửa, tìm gốc lỗi.
3. Sửa cả nhóm đòn cùng lỗi, không chỉ đòn bị nêu; đòn đã Đạt thì sửa nhẹ.
4. Xem bảng khung + ảnh gần (`do_dong_tac.html`), cả nam và nữ; đo lại.
5. Quét kiếm xiên (`do_xien.html`, khoảng 1 phút cho tất cả).
6. Chạy cả 64 động tác trên trang thật, không lỗi.
7. Quay video + GIF, cập nhật trang, tài liệu, commit.

Người dùng nhìn chuyển động ra lỗi mà ảnh tĩnh không lộ (rung, khựng), nên hai thứ đó phải **đo**, đừng chỉ xem ảnh. Ghi "đã kiểm" sau khi thử thật.

## 6b. Nhờ một AI khác soát (2026-12-27)
- Người soát chỉ xem ảnh tĩnh. Giỏi thấy: dáng giống phòng thủ, tay xuyên tóc, lấy đà sai, đứng im lâu, nắm đấm chưa tới đất. Không thấy: trượt chân, giật, tốc độ. Mấy thứ đó phải đo.
- Máy quay chạy theo người làm người soát tưởng đòn «không tiến tới» (gối bay thật ra tiến 0,89 m, lướt đấm 0,67 m). Lỗi về quãng đường phải kiểm bằng số.
- Đừng sửa thẳng theo báo cáo: kiểm từng lỗi trước. Soát hai lượt có ích, lượt hai bắt được chỗ sửa chưa tới (chỏ hất).
- Lấy đà mà tay chìa thẳng ra trước hoặc giơ thẳng lên trời là lỗi hay gặp nhất khi đặt tay bằng mốc. Khuỷu phải gập, nắm đấm sau tai hoặc cạnh sườn.
- Chưởng, đấm thẳng: khuỷu đi sát sườn. Để máy nội suy thẳng từ sau ra trước thì khuỷu loe ngang.

- Bản gửi người dùng phải là bản ĐÃ được soát. Lần đầu sửa thêm sau lượt soát cuối rồi gửi luôn, người dùng thấy lỗi ngay ở 3 đòn.
- Ảnh cách xa nhau không lộ tay lật. Cho người soát xem các khung liền nhau (1/60 giây), và đo góc xoay mỗi khung của bắp, cẳng, bàn tay (`LAT` trong `do_dong_tac.html`, trên 60 độ trong 1/120 giây là phải xem).
- Tay gần thẳng thì hướng khuỷu không xác định, bắp tay lật tới 178 độ trong một khung. `goc_can.js` nướng sẵn hướng khuỷu và lòng bàn tay (`muot`). Khuỷu gập tối đa khoảng 145 độ; đấm xuống thì cẳng tay phải chếch lên hơn bắp, không gập ngược.
- Chỏ bổ: cẳng tay phải ở yên trong một mặt phẳng đứng, khuỷu hạ thẳng xuống. Nghe người soát kéo nắm đấm ngang về ngực cho «ra dáng chỏ» thì khuỷu bị xoay vòng, người dùng chê, bảo bản đầu còn hơn.
- Người soát AI chấm từng ảnh theo ý «đọc ra đòn gì», không thấy khớp chuyển động có thuận không. Sửa theo họ mà đường tay phức tạp hơn bản đầu thì nghi ngờ trước; luôn so lại với bản đầu, không chỉ với bản liền trước.
- Số `LAT` 42 độ mỗi 1/120 giây ở bắp tay vẫn là lỗi nhìn thấy được. Đòn thuận tay chỉ khoảng 10 đến 25.

## 7. Mẹo kỹ thuật
- Trình duyệt giữ bản cũ: `fetch(f, {cache:'reload'})` mọi file vừa sửa rồi mới `location.reload()`, ở lệnh riêng.
- Lệnh trong trình duyệt quá khoảng 45 giây thì hết giờ: chạy nền, ghi kết quả vào `window`, đọc sau.
- Dừng vòng vẽ (`THU.dung = true`) rồi chụp thì khung trống, không phải lỗi.
- `goc_quyen.js` xuống dòng kiểu CRLF, các `goc_*.js` khác LF: script Python thay chuỗi phải mở với `newline=''`.
- Quay: chạy nền `python tools/thu/ghi_video.py <thư mục khung MỚI> <ra.mp4> 720:960 30`, rồi `QUAY([...])` trong `do_dong_tac.html`. Script xoá mọi file trong thư mục khung. Đợi script báo xong rồi mới làm GIF; file mp4 có mặt sớm hơn lúc ghi xong. GIF rộng 270, 10 khung/giây là khoảng 9 MB cho một phút.
- ffmpeg bản này dùng `-fps_mode vfr`, không có `-vsync`.
- Trang claude.ai: nói "cập nhật", trang riêng tư; không đổi quyền xem.

## 8. Chọn nguồn
- Hình người tự nặn, tự tô đều bị chê; bản Tripo nguyên màu được dùng.
- Động tác tự dựng từ số không trông cứng. Dùng người thật hoặc gói CC0 làm gốc, rồi chỉnh theo 12 nguyên tắc hoạt hình. Người thật tập nhẹ thì vẫn phải tăng lực, tăng tốc.

## Nối đòn, đòn từ trái (2026-12-27)
- Nối dài hay ngắn là do đòn sau lấy đà ở bên nào, không phải do thiếu động tác nối. Làm thêm bản lấy đà bên kia rồi để máy chọn.
- Lưỡi kiếm đi xuyên đúng trục cẳng tay thì bàn tay lật trong một khung. Khi vung, cho lưỡi vòng phía trên cẳng tay 20 đến 30 độ.
- Cuối cú vung ngược về bên phải, cẳng tay luôn ở phía trong bắp tay chừng 10 độ; duỗi quá là bắp tay vặn.
- Lúc trộn vào đòn từ trái: giữ đòn sau ở thế lấy đà (`san`) và ghìm đòn trước, nếu không mũi kiếm nảy lên giữa hai đòn.
- Hai Sonnet cùng báo một chỗ thì gần như chắc là lỗi thật; chỗ chỉ một người ngờ thì đo rồi mới sửa.

## Lô 1: đòn hai tay, đòn bay (2026-12-27)
- Cầm hai tay: kiếm phải ở giữa thân. Tay phải lệch phải thì cẳng tay trái đi ngang mặt. Cẳng tay quá đỉnh đầu (cao > 90) thì góc ngang đổi dấu: muốn vào giữa phải đặt dương.
- Góc trong `tay3` tính theo thế giới, không theo ngực. Vai đã vặn sang trái mà bắp tay vẫn chỉ ra trước thì tay chìa ra trước bụng; rút về hông trái cần bắp ngang khoảng -50, cẳng -110.
- Nhảy: treo trên không mà tay chân đứng yên là hai người soát đều chê. Cho tay đi tiếp, co chân trước, rồi duỗi ra đáp.
- Nối đòn: hai lưỡi gần ngược hướng thì quay đường ngắn nhất đổi phía giữa chừng (75 độ một khung). Đổi bên dần qua phía trên, trải cả đoạn nối; lưỡi không gập quá vuông góc với cẳng tay.
- Ảnh chéo dễ đánh lừa độ cao: hai Sonnet chê quét chưa sát đất, đo ra mũi cách đất 5 đến 18 cm. Đo trước khi sửa thêm.
- Máy đo ra toàn số 0 thì thử lại bằng một đòn biết chắc có lỗi (bỏ `TRANH` của `kd_dam_giua`: 200 mm).

