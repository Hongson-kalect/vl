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
- Đáp đất sau khi bay ngang: thân ngồi dậy bao nhiêu độ thì tay phải hạ bấy nhiêu cùng lúc. Thân nhanh hơn tay là mũi kiếm hất lên 30 độ rồi mới hạ (phi xoay đâm). Hai Sonnet trái ý nhau ở chỗ này, đo độ chếch mũi kiếm từng khung mới rõ ai đúng.
- Máy đo ra toàn số 0 thì thử lại bằng một đòn biết chắc có lỗi (bỏ `TRANH` của `kd_dam_giua`: 200 mm).

## Lô 2: thế thở, xoay liên hoàn, công pháp (2026-12-27)
- Xoay trên không: đặt hai bàn chân theo hướng THÂN lúc đó (bên phải thân = góc xoay trừ 90 độ), không theo hướng địch. Đặt theo địch thì giữa vòng hai cẳng bắt chéo; lỗi này nằm sẵn ở «Xoay lướt chém» lô 1. Đo khoảng cách hai trục cẳng chân từng khung: dưới khoảng 75 mm là xuyên nhau. Đòn cũ `kd_xoay` chưa đo.
- Xoay lùi: hông không được đi trước chân đang trụ, không thì người đổ. Chân nối gót thì hông mới qua.
- Tay không đang đổi hướng lòng bàn tay gần nửa vòng: trộn thẳng hai hướng có khung lật 60 độ. Mang lòng bàn tay đi dọc đúng đường cẳng tay đang đi (chia 12 đoạn nhỏ), phần lệch còn lại xoay dần quanh cẳng và nhớ chiều đã chọn. Đừng dùng phép xoay ngắn nhất từ hướng đầu tới hướng cuối: hai hướng gần đối nhau thì trục xoay đổi chiều giữa chừng, lật 91 độ.
- Tay quật duỗi gần thẳng: cẳng luôn trễ hơn bắp về cùng một phía. Cẳng vượt qua bắp là khuỷu đổi bên, bắp tay xoắn 57 độ.
- Giữ thế sau cú nện hoặc lúc gồng không được đứng im: cho nảy một nhịp rồi lún lại, hoặc dồn dần hai ba nhịp nhỏ.
- Gồng phải đọc được bằng dáng: hai nắm đấm rút về hông, ngực mở; chỉ nắm tay trước bụng thì không ai thấy.
- Chân sau khi đẩy chưởng: hông lao xa thì kéo bàn chân sau theo, không để nhón tít hoặc hổng đất.
- Máy quay bám theo người nên người soát không thấy lùi, tiến bao xa. Nói trước cho Sonnet biết.
- `doHet` trong `do_noi.js` đo thanh kiếm; ở đòn tay không kiếm đang ẩn nên số độ và số chạm đất đều sai (báo 45 độ mà tay không lật, và bỏ sót 147 độ lật thật). Đòn tay không thì dùng `doTay`.
- Tay đi từ hướng này sang hướng gần đối diện trong lúc cả hai đòn còn đang chạy: «đường ngắn nhất» đổi bên giữa chừng. Nhớ trục xoay khi góc quá 90 độ và đi tiếp bên đã chọn (`trucNho`); dưới 90 độ thì cập nhật trục liên tục, vì lúc hai hướng còn gần trùng nhau trục chưa có nghĩa.

## Lô 3: rút kiếm, công pháp, sinh hoạt (2026-12-27)
- Hai tay phải chạm nhau hoặc chạm chuôi, miệng, gối: đặt theo ĐIỂM (`toi`, `hai2` trong `goc_can.js`, tính từ giữa hai vai), đừng đoán góc bắp và cẳng.
- Rút, cất kiếm: đừng canh góc lưỡi từng khung. Cho lưỡi luôn đi qua miệng vỏ tới khi mũi ra khỏi, vỏ nghiêng theo lưỡi (`goc_vo.js`). Miệng vỏ suy từ chỗ tay nắm chuôi nên tay luôn khớp. Cất kiếm là rút kiếm phát ngược, chậm hơn 1,25 lần.
- Bản sao kiếm phải chép hướng SAU khi đã giải xong khung; chép trước là lưỡi trễ một khung, lệch khỏi miệng vỏ.
- Tay đang mở mà sắp nắm chuôi: xoay bàn tay dần trong 0,17 giây trước khi nắm, không thì lật 152 độ ngay khung nắm.
- Lòng bàn tay đổi từ ngửa hoặc úp sang đẩy ra trước: đi qua phía TRONG (ngón cái lên) như người thật. Đi vòng phía ngoài là quá 180 độ, cẳng tay lật 150 độ.
- Ngón tay phải dựng đứng (ấn, chưởng, phủ nắm đấm) thì mở kênh `Rc`, `Lc`; ngón tay không tự dựng theo cẳng tay.
- Rút kiếm bắt đầu tay không nhưng kết thúc ĐANG CẦM KIẾM: `laQuyen` phải biết, không thì bấm đi ngay sau đó là kiếm biến mất. Động tác nào đổi trạng thái cầm vũ khí đều phải đo nối sang đi, chạy, lùi.
- Thế tụ khí ở hông: xoay thân đủ rồi thì đặt hai tay trước mặt hông, đừng kéo ra sau lưng; tay khuất sau thân nhìn như cụt vai.
- Vác kiếm lên vai: đo khoảng hở lưỡi với vai (dưới 8 cm), hạ bằng cách ngả lưỡi nằm ngang hơn (`goc`), đừng hạ tay.
- Ngồi khoanh chân: hông thấp hơn cổ chân, bàn chân nằm nghiêng (`Rs`, `Ls`), gối mở ngang (`Ro`, `Lo` cùng `Rq`, `Lq`). Để bàn chân đặt phẳng thì người lơ lửng khoảng 10 cm; đo điểm thấp nhất của lưới đùi.

## Lô 4: trúng đòn theo hướng (2026-12-27)
- Phản ứng trúng đòn viết ở `goc_nga.js`, không ở `goc_can.js`: khung ở đó tự chạy được cả khi cầm kiếm lẫn tay không.
- Trúng đòn: thân bị đẩy đi trước, đầu ngả NGƯỢC lại 0,05 giây rồi mới văng theo, tay trễ sau cùng; chân bước đỡ chạm đất khoảng 0,2 giây.
- Kiếm ngang trước người chĩa sang trái: `ph` âm. `ph` dương là chĩa sang phải (dùng khi nằm).
- Mũi kiếm chúc xuống lúc đứng lắc lư dễ xuyên chân: cho cẳng tay và mũi kiếm chếch ra ngoài.
- Số đo «nối khi đang vung dở» của trúng đòn cao (tới 128 độ mỗi 0,01 giây) là sẵn có ở mọi `tr_*`, kể cả `tr_nhe`; so với `tr_nhe`, đừng so với đòn thường.
- «Tay ôm bụng, ôm sườn» đặt bằng góc thì cúi xuống là tay rời bụng: dùng kênh `om` (điểm đặt tính trong hệ ngực). Cả hai Sonnet đều bắt đúng lỗi này, số đo không thấy.
- Bị quét chân: chân trúng phải văng hẳn khỏi chân kia (hơn nửa sải), người chúi rồi quăng chân lên đỡ. Hai chân ở gần nhau thì nhìn ngang đọc thành ngồi xổm.
- Hất tung: ngửa người và ngửa đầu ngay khung đầu, tay chân trễ theo. Khom trước rồi bay lên đọc thành tự nhảy.
- Tay lật phắt 50 đến 60 độ khi nằm: cánh tay gần thẳng thì máy giải tự đổi sang hướng khuỷu mặc định. Chữa bằng kênh `cuc` quay đều trong nửa giây (đã chữa cả «Ngã ngửa»). «Văng ngã» còn một chỗ 46 độ lúc đã nằm yên.
- Bài đo xiên chỉ tính LƯỠI. Đốc kiếm (0,123 dưới chuôi) phải đo riêng: khoảng cách tới trục đùi dưới khoảng 80 mm là chạm. Chữa bằng một dòng trong `goc_tranh.js` (nhấc cẳng tay 12 đến 24 độ).
- Người soát nhìn ảnh có máy quay bám người nên hay báo «bước ngắn», và lưỡi chĩa về máy quay hay bị báo «cắm xuống sàn»: đo rồi mới sửa.

## Lô 5: quay, lộn, quật, đầu hàng (2026-12-27)
- Kênh `qg` trong `goc_nga.js` xoay cả người trừ chỗ đặt bàn chân. Quay người = `qg` + hai bước chân, đầu quay trước, hông theo sau.
- Lộn vòng: cằm thu sát ngực (đầu gập hơn ngực khoảng 50 độ), chân đáp TRƯỚC người rồi mới đứng lên. Bắt chân về thế thủ ngay khi còn ngồi thì chân chui dưới sàn, quần rách mảng.
- Lộn sang bên = xoay hông theo hướng lộn, lộn, đáp, rồi mới xoay về phía địch.
- Tay lật khi thân xoay 180 hoặc 360 độ: hướng lòng bàn tay phải xoay theo thân (`LAN`, hoặc đặt lại `Rl`, `Ll` ở từng khung trong `xo()`).
- Kiếm vào vỏ: khi vẽ bản sao trong vỏ thì phải giấu kiếm gốc trên tay. Cả hai Sonnet bắt được, số đo không thấy.
- Dâng kiếm hai tay: lưỡi phải nằm trên lòng bàn tay trái ngửa (kênh `nu`), kiếm ngang (`ph` -1, `pn` gần 0).
- Đứng nhìn, giơ kiếm mừng: giữ yên quá 0,3 giây là thành đứng hình. Cho đầu quét hai bên, tay vung hai nhịp.
- Chọn phía đặt máy quay theo ý động tác: ngoái đầu sang phải mà máy ở bên trái thì chỉ thấy gáy, người soát tưởng thiếu.
- Bài đo xiên báo 21 đến 28 ở «Quỳ dâng kiếm»: đó là bàn tay trái đỡ lưỡi, đúng ý.

## Lô 6: đao, biến từ đòn kiếm (2026-12-27)
- Vũ khí mới cùng kiểu cầm: lấy đòn đã duyệt làm gốc, chỉ đổi nhịp (lấy đà lâu hơn 1,22 lần, theo đà sâu) và dồn thân. Đòn nhảy chỉ kéo dài 1,05 lần, nhiều hơn là treo trên không.
- Đừng thêm thời gian ghì đứng: ghì quá 6 khung là đọc thành đứng hình. Nặng là do lấy đà chậm và người trĩu theo sau chém.
- Vũ khí một lưỡi: đo hướng lưỡi sắc so với hướng bay. Đòn hất lên thì sống đi trước, phải lật lưỡi lúc lấy đà (`lat`).
- Cầm hai tay: tay trái với không tới thì hở chuôi 6 đến 20 cm (nam nhiều hơn vì vai rộng). `goc_nv.js` nay tự co tay phải kéo chuôi vào tầm; đo khoảng cách lòng bàn tay trái tới trục chuôi, khoảng 3 cm là đúng. Lỗi này có từ lô 1 mà không bài đo nào thấy.
- Chuôi hạ về hông phải thì tay trái phải buông (`hai` ra trước lúc thu); giữ lâu là bắp tay trái cắt qua ngực. Nữ thấy rõ hơn nam.
- Giơ hai tay qua đầu phải đi giữa đỉnh đầu; giơ sau vai phải thì cẳng trái luồn sau gáy.
- Cẳng tay chạm ngực ở «chéo xuống», «đâm giữa» có sẵn từ đòn kiếm đã duyệt; so với đòn gốc trước khi sửa.

## Làm lại đao cho nặng (2026-12-27)
Người dùng: «Đao nên nặng hơn, do đó dồn lực và quán tính phải nặng hơn kiếm. Hiện tại gần như không khác kiếm». Đo lại thì đúng: bản đầu chỉ dài hơn kiếm 5%, cùng đỉnh tốc, cùng cung chém, cùng thế đứng.
- Đổi nhịp và dồn thân thêm vài độ KHÔNG làm vũ khí khác đi. Trước khi khoe xong phải đặt cạnh đòn gốc và đo: thời gian, cung chém, độ nghiêng thân.
- Cái làm mắt nhận ra vũ khí khác: thế thủ (khung đầu và cuối của mọi đòn), dáng lưỡi, thân ngả ngược hẳn trước nhát chém rồi bị kéo quá đà sau nhát chém.
- Nặng không phải là đứng yên. Lực gồm một nhịp nhanh và một nhịp chậm để người lún dần tới sát lúc chém, rồi trôi. Đo bằng số khung liền nhau mà hông, đầu, hai tay, mũi lưỡi đều dời dưới 14 mm: phải gần 0.
- Bảng góc ngang phải viết liền (quá -180 thì trừ tiếp); viết 180 sau -150 là lưỡi quay ngược một vòng, cẳng tay lật.
- Thêm lực gập thân thì tay phải gập ít hơn thân, và đo lại độ cao bàn tay so với sàn (đòn nện cả cây từng chìm dưới đất).
- Đổi nhịp thì mọi mốc trong `goc_tranh.js` lệch theo, phải đo lại.
- Bài đo va chạm (`QUET`) chỉ đo lưỡi, đốc và cẳng tay, KHÔNG thấy bắp tay chui vào ngực: phải soi ảnh gần lúc tay vắt chéo người, nhất là nữ. Trong `goc_tranh.js` chiều «cao» đổi dấu khi tay chĩa ra sau; thử cả số âm.

## Đòn riêng của vũ khí, dựng từ đầu (lô 7, 2026-12-27)
- Trước khi làm vũ khí mới: lọc đòn không hợp, dựng đòn riêng trước, đòn chung lấy sau. Đổi nhịp đòn kiếm thì người xem vẫn thấy là kiếm.
- Đặt tay bằng HƯỚNG (bắp, cẳng, lưỡi = [ngang, cao] độ) theo hướng người đang quay thì dựng nhanh, ít sai: 8 đòn đọc ra ý ngay lần đầu.
- Lưỡi vượt qua hướng cẳng tay (lúc nhát chém đi hết) thì phải cao hơn cẳng tay khoảng 15 độ. Ngang bằng hoặc thấp hơn thì cẳng tay lật 160 độ trong một khung.
- Cẳng tay nên cao hơn bắp tay từ 12 độ khi tay vươn thẳng, nếu không khuỷu lật bên.
- Lúc chém, lưỡi phải đi SAU cẳng tay thì cạnh sắc mới đi trước. Đo bằng `do_phu.js` (`luoi`).
- Chân trụ khi xoay: giữ MŨI chân đứng yên rồi suy ra cổ chân (`tru`), không giữ cổ chân.
- Bài đo để trong `thu_tran_3d/do_phu.js`, đừng để trong bộ nhớ trình duyệt: đóng là mất.
- Trong `goc_tranh.js` nhiều đòn nằm chung một dòng, xoá theo dòng là mất đòn khác.
- Lượt soát đầu chê «chỉ tay làm việc»: chuỗi nhiều nhát thì mỗi nhát phải kèm một bước và một lần xoay hông (số tám: phải, trái, phải).
- Động tác nhỏ như giật thử, giậm chân, bị đè khi đỡ phải làm quá lên: hông nhấc hẳn, chân nhấc hẳn, rồi mới đọc ra ở cỡ hình trong trận.
- Người soát chỉ thấy một góc máy nên hay báo nhầm «lưỡi xuyên đầu», «tay duỗi thẳng». Trước khi sửa: đo `QUET` ở 60 khung/giây và nhìn thêm một góc khác.

## Vũ khí cán hai tay (lô 8, 2026-12-28)
- Đặt bằng chỗ hai tay nắm rồi suy ra hướng cán, không đặt góc từng khớp: hai tay luôn trên cán, 10 động tác đọc ra ý ngay lần dựng đầu.
- Cán trượt qua tay trước là nét riêng của thương: chỉ cần cho hai tay chụm lại lúc đâm.
- Đâm hết thì khuỷu tay trước phải mở 125 đến 150 độ (đâm giữa: P z .96, G z .71). ĐO GÓC KHUỶU trên xương, đừng tin số khai: lần đầu mình đẩy z từ .68 lên .83 rồi tưởng xong, khuỷu thật vẫn chỉ 106 độ, hai Sonnet chê lại đúng chỗ đó.
- Tay sau quá tầm thì khuỷu khoá 174 độ và tay rời cán tới 13 cm (`canDo.hut`): kéo G về, giữ P.
- Đứng lên từ thế ngồi khi cán đang trên đầu: chỗ nắm tính từ hông, nên phải nâng P, G cùng nhịp đầu nhô lên, không thì cán cắt ngang mặt.
- Quay người cầm vật dài: giữ mũi chĩa về địch, người quay quanh cây. Để cây quay theo người thì mũi đi 90 m/s.
- Chạy cho ra dáng chạy: chân đang vung dùng góc đùi (`lw`, `ld`, `lg`: gối trước nhấc cao, gót sau đá lên mông), sải khoảng .8 chiều dài chân, tay trái vung NGƯỢC chân trái. Bản cũ tay trái vung cùng chân, sải .5 nên thành rón rén.
- Nhấc gót tại chỗ thì cổ chân phải tiến theo, nếu không mũi chân bị kéo lùi.
- Rút ngắn đoạn giữ thế sau nhát chém: khai `giu: [từ, tới, tỉ lệ]` trong `goc_dao_rieng.js`.
- `do_xien.html` có `QT([đòn])` in gọn đoạn xiên người; vũ khí cán bỏ qua cả hai cẳng tay, bàn tay.

## Côn (lô 9, 2026-12-28)
- Vật xoay nhiều vòng thì đặt bằng TÂM hai tay + GÓC cây (`goc_con.js`), không đặt từng tay: hai tay không dính vào nhau, xoay ba vòng vẫn liền.
- Tay với chéo qua người thì KHUỶU VÀ BẮP TAY lún vào ngực. Số đo cây côn không báo, một Sonnet nhìn ra. Đã có `tranhThan` trong `goc_nv.js`: tự xoay khuỷu ra ngoài thân (chỉ bật khi `ne: 2`). Đo vũ khí sạch chưa phải là người sạch: phải nhìn cả vai, bắp tay.
- Bản đầu bị chê 9/10 dù số đo gần sạch. Lý do chung: côn đi sát thân, biên độ nhỏ, người đứng im cho tay làm. Cách chữa: thân xoay theo từng nửa vòng (`ny`, `hy`), lấy đà NGƯỢC hướng đánh trước (thọc sau thì đẩy côn ra trước đã), mỗi đòn có một khung mà cây hiện gần hết chiều dài.
- Muốn đánh bằng đầu nào thì để đầu đó thò dài (`tr` lớn: đốc dài; `tr` nhỏ: đầu côn dài). Nhát đốc chỉ đọc ra khi đốc thò 1 m.
- Hất từ đất: đầu côn phải thật sự cách đất dưới 5 cm (CANDO cột `day`), 20 cm là mắt thấy thành «nâng lên».
- Gạt hai bên trái phải nhìn ngang không phân biệt được: đổi thành một bên cao, một bên thấp.
- Chống côn xuống đất: khai `tru: 1`, đốc tự chạm đất cho cả nam lẫn nữ.
- Tay phải không chỉ cây ngược ra sau được khi đã với chéo (lệch 40 độ, cây dựng đứng lên): để tay phải ở trước, chỉ tay trái với ra sau, hai tay cách xa (`kd` .68).
- Thêm kênh mới vào `goc_can_dai.js` phải nhớ đòn thương không có kênh đó: đo lại cả nhóm thương sau mỗi lần sửa chung.

## Đá (lô 10, 11, 2026-12-28)
- Máy khung thưa nội suy TỪNG KÊNH riêng: `rw`/`lw` (chân đang vung) phải ghim lại 1 ở mốc cuối trước khi hạ về 0, không thì chân tụt dần từ giữa đòn.
- Co gối trước rồi mới bật cẳng chân. Chân đá cao thì thân phải ngả ra sau; chân dựng gần 180 độ so với chân kia là đùi mọc xuyên bụng.
- Hướng lòng bàn tay (`l`) không được song song cẳng tay (`v`): gần song song là bàn tay lật 140 độ trong một khung. Lúc nằm sấp tính `l` từ `v` và hướng đầu, đừng đặt cố định «úp xuống».
- Lòng tay phải đặt cố định trong thế giới thì xoay người là lật: dùng `longR`, xoay theo `qg`.
- Giữ dáng trúng đòn mà đứng im hẳn thì cả hai Sonnet chê «như tượng» hoặc «như mệt»: thêm nẩy 2 đến 4 cm. Chọn đúng dáng để giữ: giữ lúc gối đang thúc, đừng giữ lúc đã gập người xong.
- Đòn đất hai vòng: vòng hai phải thấy chân ĐI theo cung; chân co rồi bỗng duỗi ra thì không ai đọc là quét.
- Bổ gót phải có nhịp chân giơ cao quá đầu rồi mới rơi. Lộn xong duỗi chân ngang là mất đòn.
- Nối đòn tay không với đòn kiếm: gọi `khung2` phải nói rõ có cầm kiếm không, để mặc định là hỏng (thiếu `song`).

## Kiếm xoay, thân pháp lộn (lô 12, 13, 2026-12-28)
- Quay người không thành nhát chém: tay phải dang NGANG (`ux` khoảng -.75, `vx` -.88) và lưỡi gần nằm ngang (v khoảng 10 đến 20). Để v 60 đến 100 thì mũi chúc xuống đất, nhìn như ngồi xoay cầm theo kiếm.
- Hết vòng quay phải có nhát chốt: vai và hông vặn từ `ny` -35 sang +50, kiếm từ phải sang trái, trong 0,1 giây. Không có thì hai Sonnet đều nói «không thấy chém».
- Mỗi đòn một dáng kết riêng. Cùng một dáng quỳ giữ kiếm thấp cho sáu đòn là nhìn như một đòn: đổi hướng kiếm, độ cao, thân thẳng hay rạp.
- Kiếm kéo ra sau người thì góc nhìn bên kia mất kiếm: nâng tay cao hơn lưng để lưỡi lộ ra trên thân.
- Khuỷu gập đổi chiều (dấu của u trừ v đổi) là bắp tay xoắn 130 độ. Tay phải: giữ u lớn hơn v suốt đòn; tay thẳng cũng phải lệch ít nhất 10 độ. `goc` không dưới 4.
- Lấy đà đâm: khuỷu kéo hẳn ra sau lưng (u khoảng 170, dang `ux` -.74 để cẳng tay không lún sườn). Chỉ để kiếm ở hông chĩa sẵn là «không có lực».
- Lăn lùi lấy từ lộn tới chạy ngược thời gian, góc trừ 360: chạm đất đúng luôn, chỉ cần co ngắn đoạn ngồi xuống đầu đòn.
- Treo lơ lửng quá nửa giây phải nhấp nhô 8 đến 15 cm và tay chuyển động; 4 cm thì nhìn như tượng.

## Đao, thương, côn học từ Shadow Fight (lô 14 đến 16, 2026-12-28)
- Bổ hai tay: giữ hai tay tới lúc chạm rồi mới buông; buông sớm nhìn như một tay ném đao.
- Tay tì sống đao: tay phải phải co, đao gần ngực. Tay phải duỗi hết là tay trái với không tới, lòng bàn tay trôi về chuôi. Đo khoảng cách khớp giữa bàn tay tới trục lưỡi: 5 đến 9 cm là chạm.
- Bắp và cẳng gần song song thì khuỷu lật: tách hai hướng ít nhất 10 độ.
- «Gánh» là đao nằm sau vai phải, một tay. Giơ hai tay quá đầu thì đọc ra lấy đà bổ tiếp.
- Thương, côn đổi bên: đưa tâm cây RA TRƯỚC (kz .6 đến .75) rồi mới xoay góc; xoay tại chỗ sát bụng thì đốc quét xuyên người.
- Côn quét sát đất: đổi góc ngang `ka`, giữ `ke` khoảng -12. Đổi `ke` qua 270 thì cây cắm thẳng xuống đất.
- Rời tay: lúc bắt thì cầm giữa cây (`GIUA`) để tâm cây trùng giữa hai tay; cho hai tay vươn tới trước 0,1 giây, `roi` về 0 trong 0,05 giây.
- Gán đòn mới vào bảng TRƯỚC vòng đặt loại vũ khí, không thì đòn cầm nhầm kiếm mà không báo lỗi.
- Đứng im sau đòn quá 0,35 giây là cả hai người soát đều chê; ép đoạn giữ còn khoảng 0,3.
- Côn nhảy cóc trong một khung: tay phải nắm xuôi, không cầm được cây chúc ngược ra sau. Đổi đường: đưa đầu côn vòng qua TRÊN đầu, hoặc nắm gần giữa cây (tr .6 đến .7) khi cây đi qua phương đứng. Đo bằng quãng đầu côn đi mỗi 1/120 giây: quá 60 cm là nhảy.
- Cắm cây làm trụ: bật `roi` ngay lúc cắm (tay vẫn bám) thì gốc cây đứng yên tuyệt đối; để cây theo tay thì gốc trượt 40 cm.
- Quét chân: `rw 1, rd 17, rg 2`, hông .38. `rd` 70 là chân gần thẳng đứng, nhìn như ngồi xổm xoay.
- `oy` tính cao hơn đất khoảng 0,1 (mốc là cổ chân): cây nằm đất đặt oy -.09, dựng đứng đặt .85.
- Chờ đón cây mà bước: chân nào bước phải có khung chạm đất rồi chân kia mới nhấc, không thì người lướt trên không.

## Vũ khí đôi, chùy, kiếm Nhật, phi đao (lô 17 đến 20, 2026-12-28)

- **Chọn đòn:** người dùng gạt các đòn tung vũ khí lên bắt lại, đá vũ khí nằm đất, đánh ra sau lưng: «gần như không áp dụng vào game». Trước khi dựng hỏi một câu: đòn này có trúng người đứng trước mặt không? Không thì bỏ, trừ dáng chờ và động tác kết trận.
- **Không nhờ agent soát nữa** (người dùng chốt: tốn, không ổn hơn). Làm cả loạt, đo bằng máy (`QUET`, `LAT`, `GOI`, `do_noi.js`), tự xem ảnh ghép 20 khung một đòn, người dùng xem sau.
- **Gối đổ ngang khi hạ thấp** (đao 1, 5, 9 của lô 14): hướng gối gần song song với trục chân thì gối chọn bừa một phía. Đòn mới đặt cờ `thang` (khungKenh): gối theo mũi chân, gót nhấc quá 60 độ thì xoay trên ức bàn chân.
- **Cẳng tay lật một khung khi thu về:** lưỡi đi thẳng hàng với cẳng tay thì hướng xoay cổ tay đảo dấu. Cho lưỡi vòng qua một mốc giữa, cách cẳng tay ít nhất 25 độ, rồi mới về thế thủ. Khuỷu duỗi hẳn cũng vậy: dáng cuối để cẳng tay hơi gập về phía thế thủ.
- **Kênh thiếu mốc giữ:** kênh chỉ có mốc ở giây 0 và giây 2 thì nó trôi dần suốt quãng giữa (tay bị kéo về vỏ lúc đang vẩy máu). Kênh bật tắt phải có mốc «vẫn bằng 0» ngay trước lúc bật.
- **Chùy:** cầm vác trên vai, giơ quá đầu, nện chạm đất trong 0,10 giây, tay phải trượt từ gần đầu chùy về sát tay trái lúc nện. Cán để ra ngoài gối khi quỳ, không là cẳng tay xuyên đùi.
- **Song kiếm:** hai lưỡi đi cùng chiều hoặc thay nhau, đừng đối xứng gương suốt; dáng cuối một tay trước, một tay sau mới dài.
- **Quạt:** xoè lúc quét và che, gập lúc điểm (kênh `xr`, `xl`). Xoè đúng lúc trúng thì mắt thấy quạt «nổ» ra.
- **Kiếm Nhật:** thủ thế là kiếm còn trong vỏ. Tay phải bám chuôi, tay trái giữ miệng vỏ bằng cách giải lại cánh tay mỗi khung (`goc_vo_nhat.js`, lệch dưới 2 cm). Rút thì vỏ lùi ra sau 30%, kiếm ra trước 70%.
- **Ném:** đo chỗ bàn tay lúc buông rồi cho món ném bay từ đúng chỗ đó (`nem` trong `goc_nhat_am.js`). Một chân trụ, chân kia văng ngang ra sau thì cú ném có lực.
- `do_xien.html` báo «xiên» khoảng 100 mm khi kiếm còn trong vỏ: đó là lưỡi nằm trong nắm tay trái, không phải lỗi.
- Đặt tên đòn mới phải `grep` tiền tố trước: `kn_` đã dùng cho nhóm kiếm né, đè nhau là mất đòn cũ mà không báo lỗi.

## Vật, quật hai người (lô 21, 2026-12-28)

- Máy ở `goc_vat.js`: hai người cùng một mốc giờ, `vq_*` đánh, `vb_*` bị. Diễn người bị trước (đặt về gốc rồi mới xoay cả người lại), xong mới cho tay người đánh bám vào xương người kia (`dienCap`).
- **Xuyên thân khi quật qua đầu, qua lưng:** hông người bị phải vòng ra ngoài thân người đánh và rơi xa hẳn, đầu người bị cũng ở phía sau đầu người đánh. Bản đầu cho rơi gần nên người bị chui qua bụng người đánh. Tính hông rồi trừ thêm 0,6 chiều dài chân cho đầu.
- Buông tay khi hông người bị đi quá tầm tay (đo khoảng cách bàn tay tới chỗ bám); giữ lâu hơn thì tay duỗi hụt.
- Lòng bàn tay tay không: tay đưa trước thì úp vào trong, tay dang ngang thì úp xuống và ra trước. Dùng một hướng cố định thì cẳng tay lật khi hai hướng trùng nhau.
- Lăn lui = chạy ngược khung của lộn tới (góc trừ 360), không phải dựng lại. Đã đo tốc độ bàn chân ngang với lộn tới.
- Đứng dậy, né, lùi là thao tác của người chơi: dựng động tác xong thì gắn vào thao tác, đừng gắn sẵn vào đòn của đối thủ (người dùng nhắc 2026-12-28).

## Chất võ hiệp nằm ở quãng, độ cao và nhịp (2026-12-28)

- Dáng từ người thật giữ nguyên được; cái làm trận «thường dân» là người chỉ nhích vài chục phân, trúng đòn chỉ giật. Thêm lướt 17 m/s, nhảy gần 3 m, đánh bay 4 đến 7 m là đổi hẳn chất mà không cần động tác mới.
- Đòn nhanh hơn thì đỡ phải cắt ngang được lúc thu đòn, không thì không ai kịp đỡ.
- Sửa bằng script: đừng chèn `//` vào giữa dòng còn lệnh phía sau (đã làm hai người đứng yên cả trận, cú pháp vẫn đúng nên `node --check` không báo). Đổi máy trận xong phải đếm số lần trúng của cả hai loại vũ khí.

## Dải khí lớn quanh người: học từ mẫu Hydro Blink (2026-12-29)

Nguồn: bản mẫu miễn phí của BluSky Studio (itch.io, được dùng thương mại, không bán lại). Chỉ đọc cách làm, không đưa file của họ vào repo. Chưa dựng chiêu nào từ đây.

- **Là một tấm lưới cong dựng sẵn, không phải hạt.** Lưới 8.381 đỉnh, 16.128 tam giác, chạy theo cung chém; mỗi đỉnh nhớ vị trí lưỡi kiếm, hướng lưỡi và khung nó «sinh ra», nên dải mọc dần theo lưỡi kiếm.
- **Vẽ ba lớp chồng cùng một lưới:** lớp màng mờ bẻ cong nền phía sau; lớp nét tối mảnh; lớp mép sáng và sợi. Nét tối cạnh mép sáng làm dải nổi khối mà không cần chói.
- **Dải rời khỏi lưỡi rồi sống tiếp:** khoảng 5 khung đầu bung từ lưỡi kiếm ra vòng cung chuẩn, sau đó phồng nhẹ và gợn chậm.
- **Tan bằng cách rách,** không phải mờ đều: khoảng 78 điểm thủng loang dần cộng nhiễu ăn mòn mép, bắt đầu từ khoảng nửa đời.
- **Nhịp ở 60 khung/giây:** cả chiêu 98 khung (1,6 s). Dải hiện từ khung 3, sáng nhất ở đầu, giảm sáng từ khoảng khung 37.
- **Phần nặng:** nhiễu tính lại nhiều tầng cho từng điểm ảnh, nhân ba lớp, thêm đọc lại ảnh nền. Bản cho điện thoại: đọc nhiễu từ một ảnh dựng sẵn, gộp còn một hoặc hai lớp, bỏ bẻ cong nền (đây là suy từ mã, chưa đo).
- **Áp vào trận:** đã có mốc lưỡi kiếm 1/120 s trong `goc_hieu_ung.js`, dựng lưới từ chính các mốc đó, không cần lưới làm sẵn; vệt mảnh hiện nay giữ cho đòn thường, dải lớn dành cho chiêu.

### Lúc dựng thật (2026-12-29)
- Tâm dải đi theo người lướt thì dải bị kéo thẳng thành vệt; đặt tâm khoảng giữa hai người (.42 người đánh, .58 địch) thì dải cuộn quanh chỗ chạm.
- Mặt phẳng chém phải nghiêng về phía máy quay, nằm ngang thật thì chỉ thấy một nét mảnh.
- Kẹp dải khỏi mặt đất bằng `max` thì gãy góc, dùng đường cong mềm.
- Vệt mảnh cũ vẽ cùng dải lớn thì thành mảng xanh cụt đầu: đang ra chiêu thì tắt vệt mảnh.
- Lỗi cũ của máy trận: trong 0,1 giây khựng hình, cú văng còn nằm trong hàng chờ, lệnh né hay đỡ của người trúng xoá mất nó. Nay `choNga` chặn mọi lệnh cho tới khi cú văng bắt đầu.

## Cự kiếm: một vật lớn thay cho cả đàn (2026-12-30, đàn kiếm «Mưa kiếm» bị chê xấu và rườm rà)
- Một hình chính + ba lớp (quầng, vệt rơi, vòng báo) dễ đọc hơn 72 thanh bay. Hai mặt vát tô hẳn hai độ sáng, thêm gờ, rãnh, mép trắng thì mới hết vẻ hộp nhựa.
- Kiếm đứng thẳng tuyệt đối: chỉ xoay quanh trục đứng cho bản lưỡi quay về máy quay (màn dọc máy quay xoay chéo, không xoay theo thì chỉ thấy cạnh).
- Cắt hiện/tan bằng mép lăn tăn trong shader: lúc «thấy trọn» phải đẩy mép ra ngoài hẳn vật, không thì mũi và đốc bị gặm.
- Lộn né 0,21 giây sau khi bấm mới rời đất: muốn né được sau lúc chốt chỗ thì từ chốt tới chạm phải cỡ 0,5 giây (nhấc kiếm lấy đà rồi mới rơi).
- Đồng hồ hiệu ứng chạy theo lát của máy trận (`nap`) để lúc khựng hình kiếm cũng khựng.
- Ghi video trong khung ẩn: `toBlob` bị bóp còn 1 khung/giây, dùng `toDataURL`.

## Chưởng: một luồng bay (2026-12-30)
- Luồng nhìn từ cạnh hay chéo sau lưng: một miếng vuông duy nhất, trục ngang là hướng bay chiếu lên mặt máy quay, hình đầu to đuôi thuôn tính trong shader theo mét. Không cần nhiều lớp hạt.
- Hiệu ứng trúng có sẵn (`HU.trung`) đã đủ vòng và tia; thêm vòng riêng cho chiêu là rối ngay, chỉ thêm một chớp trắng.
- Tay ôm khí ở hông bên kia thân bị che khi nhìn cạnh: khối khí vẽ đè (`depthTest: false`).


## Hạ thế thủ cho cả kho, làm lại quét và xoay (2026-12-30)
- Thế thủ mẫu: hông cao khoảng 0,8 chiều dài chân, hai chân cách nhau 0,75 đến 0,8, cả hai gối gập. Bản đứng thẳng làm mọi đòn trông hiền dù đòn đúng.
- Đổi thế thủ thì đổi ở một chỗ: `DUNG` (`goc_nga.js`), `THU` (`goc_can.js`), `thuQuyen` (`goc_quyen.js`), `haThu` (`goc_2d.js`). Khung viết theo hông cũ phải hạ theo bằng `haY`, không thì trúng đòn là bật người lên. Hai chân dời một khoảng cố định suốt đòn thì chân trụ không trượt.
- Đứng thở, chào, vận khí, uống đan phải đứng thẳng: để ngoài `haY`.
- Đứng chờ trong trận lấy khung cuối của `do_` (đỡ), không phải động tác `thu`; đổi thế thủ phải xem cả trong trận.
- Quét: co người về chân sau, rồi bước dài hơn một lần chiều dài chân, vai đổ 45 độ theo kiếm, giữ thấp rồi mới rút chân sau. Xoay: thụp, co một gối quay gọn trên chân trụ, người vươn thẳng lúc quay, đáp rộng và thấp lúc chém.
- Nhát vung bị khựng ở giữa: chia mốc lưỡi kiếm đều khoảng 50 độ mỗi 0,035 giây.
- So với mẫu phải đo cả quãng tiến, và quay video so sánh bằng máy quay đứng yên. Máy quay bám theo người làm đòn tiến 1 m trông như xoay tại chỗ.
- Quãng tiến là một phần của lực: đòn xoay, lao phải có bước thật trong động tác (`kd_xoay` 1,65 m). Trận chỉ bù phần còn thiếu cho vừa tầm (`nhipDon`, `CF.voi`); giao hết cho trận thì chân trụ trượt.

## Đấm, chỏ, chưởng dựng theo mẫu (2026-12-30)
- 6 đòn đấm lấy từ người thật trông nhẹ vì hông không hạ, chân không đạp; thay bằng khung đặt tay trong `goc_dam.js` (ghi đè bản cũ cùng tên).
- Công thức: lấy đà hông thấp 0,6 và lùi, chân trước nhấc bước, chạm lúc chân vừa đặt; hông tới 0,45, chân sau duỗi, gót nhấc 45 đến 50 độ, ngực cúi 30 đến 48 độ và xoay 110 đến 130 độ từ lúc lấy đà tới lúc chạm.
- Bàn chân bước phải tới đúng chỗ trước khi chạm đất 25 ms và nhấc đủ cao, không thì quệt đất.
- `moi: 1` = độ cao hông viết thẳng theo thế thủ mới, không qua `haY`.

### Đọc sai mẫu ở nhóm đấm (2026-12-30, người dùng chỉ ra)
- Xem mẫu cỡ nhỏ, 6 hình/giây nên đoán sai tay và biến đòn VUNG thành đấm thẳng. Phải phóng to, lấy khoảng 25 hình/giây, ghi ra trước khi dựng: tay nào, đường tay (thẳng, vung ngang, vung thấp, quét cả vòng), chân nào bước, ngực hay lưng quay về máy.
- Mẫu tay không đứng chân trái trước, tay PHẢI là tay sau (tay lực). Kho mình viết ngược, nên khung tay không được SOI GƯƠNG khi đặt lên xương: `r.guong` -> `soiGuong` trong `goc_nv.js`. Trong file vẫn viết chân phải trước, tay đánh là `L*`; người xem thấy tay phải.
- Đòn vật lật cả hai người trong `dienCap`. Vệt đá trong `goc_hieu_ung.js` cũng đổi chân. Rút, cất kiếm không lật.
- Tấn ngựa: mở gối hai bên bằng `Rq/Ro`, `Lq/Lo` (hằng `NGUA`), không thì ra dáng quỳ.

### 16 đòn kiếm đơn dựng lại (2026-12-30)
- Tay tấn công mặc định là tay PHẢI, trừ khi mẫu thấy rõ tay trái (người dùng chốt).
- Khung ở `goc_kiem_c.js` (kênh như `goc_nga.js`), thay bản 2D cùng tên. Đao vẫn dùng bản 2D cũ, cất dưới tên `_kd_...`.
- Tấn rất thấp: cúi bằng ngực (`np` 58 đến 74), giữ hông `hp` dưới 20; hông cúi 40 độ thì gối trước bị đẩy xuống đất thành quỳ.
- Kiếm trôi ra sau người: đưa cẳng tay `v` 150 đến 165, `goc` khoảng -18. Bẻ `goc` tới -50 thì cổ tay bị chặn, lưỡi chúc xuống đất.
- `haY` hạ `y`: muốn đứng vươn hết phải ghi `y` khoảng 1,02 đến 1,03 và kéo hai chân lại gần.
- Đòn mới cần nối được từ bên trái: `ben()` chỉ xét đòn có `NGA[id].kiem`.
- **Lô này bị chê «không liên quan mẫu».** Chỉ so khung chạm nên tưởng đạt. Phải xếp mẫu và bản dựng cạnh nhau ở ít nhất 8 mốc (cả lấy đà lẫn đà cuối), so hướng kiếm, hướng ngực, độ cao hông từng mốc rồi mới ghi đạt. Không gán mẫu «gần giống» cho đòn không có mẫu.
- **Mẫu là gốc, tên đặt sau.** Clip ghi tên thật ở góc phải: KIEM01 `one_handed_sword_slash`, KIEM05 `one_handed_sword_low_slash`, KIEM07 `one_handed_sword_upper_slash`, KIEM06 `one_handed_sword_spinning_slash`, DAO07 `two_hand_upper_slash`, NHAT11 `katana_slash`, NHAT12 `katana_double_slash`, NHAT13 `katana_heavy_slash`, NHAT14 `katana_super_slash` (không phải đâm), NHAT17 `katana_upper_slash`, DOAN01 `daggers_slash` (không phải đâm), DOAN12 `knives_heavy_slash`. Kiếm một tay thì học nhóm `one_handed_sword_*`, đừng lấy katana hai tay hay dao găm.
- **Ép dáng bằng máy** thay cho nhìn rồi đoán góc: `ep_mau/DOC.md`. Chém xả chéo là đòn đầu tiên làm theo cách này.

- (2026-12-30) Đọc mẫu ra hình nộm khớp cầu trước, trùng rồi mới áp vào nhân vật; đo trên bản phát lại vì máy phát tự cộng độ trễ. Xem `ep_mau/nom/DOC.md`.

## Sổ lỗi khi dựng theo mẫu: đọc TRƯỚC khi làm đòn mới (2026-12-30)
Gom từ các vòng sửa đòn chém xả chéo. Lỗi → vì sao → cách tránh.

**Đọc mẫu**
- Dựng xong không giống mẫu chút nào → lấy tên đòn có sẵn rồi tìm clip gần giống để gán → xem mẫu trước, dựng theo mẫu, đặt tên sau cùng.
- Tự báo đạt mà người dùng thấy sai → chỉ so một khung chạm, ảnh nhỏ → so ít nhất 8 mốc, từ lấy đà tới hết đà cuối.
- Nhầm tay đánh → mẫu lật hướng → tay đánh là tay phải, trừ khi mẫu thấy rõ tay trái.
- Người lùn, chân quá thấp → đo sai vị trí hông và tỉ lệ người mẫu → kiểm hông, gối, bàn chân chồng lên ảnh trước khi đọc tay.
- Ngực và tay không cầm kiếm sai phía → ảnh phẳng không cho biết trước hay sau → ghi rõ ngực quay về đâu, tay phụ trước hay sau hông, ở từng mốc.

**Hình nộm và ép dáng**
- Tay gập kiểu người thật không làm được → không chặn góc khớp → chặn đủ: gập khuỷu, bẻ cổ tay VÀ xoắn cẳng tay (-95 đến 115 độ).
- Kiếm chém vào chân mình → máy phát tự cộng độ trễ và bước né → bật `thuc`, `kt`; đo kiếm cách chân trên bản phát lại, giữ trên 0,17 m.
- Khớp bật trong một khung → bài toán có hai đáp án, máy nhảy từ đáp án này sang đáp án kia → phạt xương quay hơn 22 độ mỗi khung; khuỷu gập ít nhất 30 độ, trừ lúc chạm.
- Giật lúc thu về → ép từng khung cả đoạn thu → tay phụ và thân chỉ đặt mốc đầu, mốc cuối; cho đoạn thu dài hơn mẫu một chút.

**Kiểm trước khi gửi**
- Đo thấy êm mà mắt thấy giật → chỉ đo vị trí khớp → đo cả góc quay từng xương mỗi khung (`kt6.sh`), nam và nữ; quá 35 độ mỗi khung thì xem lại.
- Người dùng nói giật mà sửa nhầm chỗ → đoán đoạn → dò cả đòn, hai tay, rồi mới sửa.
- Sửa chỗ này hỏng chỗ kia → giữ bản trước, so các số đo cũ và mới rồi mới ghi đè.
- (Quét sát đất) Bản cũ quét ngược chiều mẫu vì không đọc phía nào của thân che tay. Tay bị ống chân, lưng che nghĩa là đang ở phía xa người xem.
- **CỔNG BẮT BUỘC trước khi gửi một đòn (2026-12-30).** Lần này đã ghi sổ «xoắn cẳng tay» mà vẫn gửi bản xoắn: máy báo sát giới hạn vẫn cho qua, và chỉ xem ảnh nhỏ. Từ nay: (1) `ep_mau/bo/kiem.sh` cả nam lẫn nữ, các dòng XOAN, HANG phải «dat», chỗ nào vượt thì phải nói rõ; (2) `ep_mau/bo/xem.sh` rồi MỞ XEM ảnh phóng to tay phải, tay trái, hông; (3) xem cả ảnh góc trận: hết xoắn mà dáng xấu (khuỷu giơ cạnh mặt) vẫn là hỏng.
- (Quét sát đất) Tay xoắn, khuỷu lật: thường do đoán sai CHIỀU SÂU của khuỷu và bàn tay. Mẫu nhìn ngang chỉ cho hai chiều; khi ngực xoay 70 độ thì vai trái đã sang bên kia, khuỷu phải sang theo. Dùng `ep_mau/bo/dotay.py` dò chỗ đúng tầm khớp, giữ nguyên vị trí trên hình.
- (Quét sát đất) Eo hông kéo lệch có hai nguyên nhân: dáng vượt tầm khớp (đùi gập quá 120, duỗi sau quá 30, eo vặn quá 46 độ; nay `ep1.js` chặn) và da cạp quần gắn theo xương đùi (nay `goc_khop.js` gắn về xương chậu, sửa cho mọi động tác).
- Bài kiểm không đo được khung nào vẫn in «dat»: phải báo lỗi khi số khung bằng 0.
- (Quét sát đất) Thấy đầu khuỷu tròn, không thấy cẳng tay: cẳng tay đang chạy vào chiều sâu (ngang trước ngực), không phải chĩa lên. Bàn tay ở gần cùng chỗ với khuỷu trên hình, sâu hơn khoảng 0,3 chân. Khi thu về, cho độ sâu giảm dần qua 4 đến 5 mốc, nếu không cẳng tay lật; đừng dùng `bo` cho đoạn khuỷu đổi mặt gập.
- **DÂY LƯNG: xoắn khớp đọc bằng số, không cần nhìn ảnh (2026-12-30).** Phép đo cũ suy độ xoắn từ VỊ TRÍ vai, khuỷu, cổ tay nên mù khi tay duỗi, mù với cẳng tay phụ, đùi, cổ chân. `goc_day.js` đọc hướng lăn thật của từng xương so với xương cha; đã nằm trong `kiem.sh`. Thử ngược trên bản cũ người dùng chê: báo đỏ gần hết các khớp; trên bản đã qua cổng cũ: vẫn lòi cẳng tay trái 106 độ, đùi sau 74 độ. Phép đo mới phải thử trên bản hỏng đã biết trước khi tin.
- Lòng bàn tay trái đặt theo hướng cố định của thế giới, người xoay đi thì cẳng tay bị vặn theo: `goc_nv.js` nay chặn trong tầm cẳng tay người (-70 tới 85 độ).
- Mũi chân sau xoay ra 70 độ thì đùi vặn 74 độ. Xoạc chân thì mũi chân sau xoay khoảng 45 độ là vừa.
- (Hất lên trời, 2026-12-31) Tay chỉ thẳng lên trời thì số xoắn vai lật dấu (83 sang -102) dù xương không vặn: hướng gốc của phép đo đối diện hướng tay. Gặp số nhảy lớn ở đúng khung đó thì xem tốc độ quay mỗi khung và ảnh phóng to trước khi sửa.
- (Hất lên trời) Tay phụ từ trước mặt vung qua đầu ra sau: ép từng khung hay kẹt, giật 78 độ một khung. Giữ mốc đầu, giữa, cuối rồi cho nối mượt theo góc khớp thì hết.
- (Hất lên trời, bản 2) **Đọc sai hướng vặn thân.** Hình bóng nhìn ngang không cho biết người vặn tiếp hay vặn ngược. Kiểm ba thứ trước khi ép: (a) chiều quay của ngực qua các khung có liền nhau không, đang quay nhanh một chiều thì không tự đảo; (b) mặt và mũi chân quay về đâu; (c) tay nào che thân. Phải phóng to trọn người, không cắt mất nửa kia.
- (Hất lên trời) `lamMuot` cho tay đang vòng qua đầu sẽ đi đường ngắn nhất, thành gạt ngang ngực. Làm mượt xong phải so độ cao mũi kiếm với bản gốc.
- (Bàn nắn) Chỗ sửa của người dùng: trình duyệt nào biết trình duyệt đó, nên phải có file chung; nhưng chỉ ghi khi họ bấm Lưu và giữ bản trước. Đừng đổi `goc` của đòn khi họ đang nắn, bản nắn tính theo `goc`.
- (Xoay chém) Trước khi dựng gửi dáng que cạnh ảnh mẫu, có hàng nhìn từ trên với mũi tên hướng ngực: hướng vặn thân sai lộ ra ngay.
- (Xoay chém) **Góc quay cả người để ở `qg`; `ny`, `hy`, `dw` là góc so với `qg`.** Đưa góc tuyệt đối vào `dw` thì đầu ngoái ngang suốt nửa sau, vòng quay bị tính hai lần ở khung cuối. `la`, `ra` vẫn là góc tuyệt đối.
- (Xoay chém) Tay phụ trong lúc xoay phải ghi theo hệ của NGỰC, không theo thế giới: ghi theo thế giới thì tay đi sát cổ, cẳng quay 70 độ một khung. Khuỷu nâng dần, không nhảy từ thấp lên cao giữa hai mốc.
- (Xoay chém) Tay đang duỗi thẳng rồi co lại: bộ ép chọn nhầm chiều gập khuỷu. Hai dáng hai đầu đẹp thì cho đi thẳng theo khớp (`go_ghi.cjs` tham số `noi`, nhóm `R`).
- (Xoay chém) Đo khoảng cách tay trái tới lưỡi kiếm ở CẢ nữ: nam 9 cm mà nữ chỉ 3 cm.
- (Xoay chém) `duiR` báo 140 độ khi chân dạng ngang là phép đo lật (đùi thật quay dưới 15 độ một khung); phải xem ảnh hông rồi mới kết luận, đừng ép góc bàn chân theo số này.
- (Bổ quét) Dựng lần đầu đã khớp cả mười dáng vì dáng que được duyệt trước và bảng số ghi đủ dáng giữa hai mốc ở đoạn kiếm đổi hướng nhanh (mỗi 0,03 giây một dòng). Khuỷu phải ghi gợi ý riêng khi tay kiếm lên ngang mặt.
- (Bổ quét) Đoạn nối `noi` phải bắt đầu đúng ở một mốc có sẵn. Bắt đầu lệch một khung thì hai mốc sát nhau, một mốc không có phần gỡ xoắn, bắp tay vọt quá tầm.
- (Bổ quét) Ảnh mẫu cho bàn nắn: tỉ lệ px phải tính lại theo độ rộng lưới (dài chân = 77,1 × .4/cw × ô/217).
- (Bàn nắn, 2026-12-31) Kẹt dù còn tầm, bốn cớ: (1) thân quay `qg` thì kênh tay ghi theo thân, tính trục xoắn theo thế giới phải đổi hệ bằng `veThan`; (2) `vongDat` giữ mũi kiếm khỏi mặt đất nuốt phần xoắn cẳng tay, `giuBan` đổi `goc` ít nhất để thoát; (3) khuỷu dưới khoảng 10 độ thì IK tự chọn hướng khuỷu, `gapNhe` gập tối thiểu 11 độ; (4) khớp khác kịch tầm hoặc đang ghim, `lyDoKet` báo ra màn hình. Kiểm: quét `N.xoan` tới hai đầu tầm ở mọi mốc, gồm đòn có `qg` khác 0, không chỉ thử ở thế thủ.
- (Bàn nắn, 2026-12-31) Ba cách xoay mỗi đoạn khai ở `KIEU` (goc_nan.js), đặt bằng `N.be`, đo bằng `N.khop(o)`. Góc đọc từ kênh thì phải đo thêm hướng xương thật có quay đủ không. Kênh mới: `br`, `bl` gập cổ tay về lòng bàn tay, `tl` nghiêng cổ tay trái. Kiếm nắm trong tay nên xoay quanh lưỡi là gập cổ tay, còn xoắn cẳng tay làm kiếm vung.
- (Bàn nắn) Chiều quay của đĩa bốn màu so với dấu của góc khác nhau theo từng đoạn (`chieuXoan`): thêm đoạn mới thì thử kéo thật xem núm có chạy theo chuột không.
## Bàn nắn: nhịp, camera, xoay nối tiếp (2026-12-31)
- Nhịp để riêng khỏi dáng: `sua[0].p = [{i, v, l, r, loai}]`, `heSoNhip` nhân parabol lên tốc độ sẵn có của từng đoạn. Đừng chỉnh dáng để sửa nhịp.
- `nap` phải chép sâu mảng mốc. Dùng chung đối tượng với bản đã lưu thì đổi nhịp mà nút Lưu không sáng.
- Đĩa xoay che điểm: giữ Ctrl thì bắt điểm trước, bắt đĩa sau.
- Xoay nối tiếp: dò chiều bằng cách thử vài độ rồi so hướng đĩa, giữ chiều đó suốt lần kéo. Không nối tiếp gối và bàn chân khi chân ghim, vì IK chân giật tới 30 cm.
- `dui` nhảy trên 100° trong một khung ở bản nữ mà số khung vẫn mượt là phép đo lật; xem ảnh trước khi sửa.
- (Bổ rạp, 2026-12-31) Tay kiếm giơ lên đầu mà duỗi thẳng (khuỷu gập dưới 15°) thì hướng khuỷu không xác định, bắp tay lật tới 177° một khung. Tụ lực phải co khuỷu 80 đến 110°, bung ra mới duỗi. Giới hạn tầm với theo thời gian (`TAM_` trong bảng số), đừng vá bằng nối thẳng.
- (Bổ rạp) Tay buông thẳng xuống lúc xoay người cũng lật như vậy; giữ khuỷu co ít nhất 30°.
- (Bổ rạp) `hgmax` mặc định 55 chặn đòn quay trọn vòng: hông kẹt ở 100° trong khi ngực, mặt đi tiếp 360°, nhân vật quay lưng về địch. Đòn quay phải đặt `hgmax` lớn hơn góc cuối.
- (Bổ rạp) Hông không hạ được, báo góc háng 140°: phép đo gập háng nhảy cóc khi đùi cao hơn hông. Đã sửa cho đo liền mạch ở `goc_day.js`, `ep1.js`, `gochong.js`. Trước khi đổi dáng, tính xem góc đó có thật không.
- (Bổ rạp) `PHAN=tk` chỉ ép tay kiếm, `PHAN=tp` là tay trái. Sửa tay trái mà chạy `tk` thì số ra y hệt lần trước: thấy trùng số là chưa chạy đúng phần.
- (Bổ rạp) Đặt trọng số vào một khung nằm giữa đoạn «nối thẳng» sẽ cắt đôi đoạn đó.
- (Bàn nắn, 2026-12-31) Kéo mũi kiếm phải bẻ cổ tay trước: giải với bàn tay đứng yên (goc, xr, br), đích đưa về mặt cầu quanh cổ tay; chỉ khi cổ tay kịch tầm mới cho cánh tay theo. Để máy tự chia thì nó chọn cánh tay vì cánh tay «mềm» hơn. Kiểm bằng `ep_mau/bo/thu_co_tay.js`.
- (2026-12-31) Que đúng mà nhân vật xấu: lỗi ở bước dò kênh, không phải ở que. Luôn đo lệch hướng xương giữa que và nhân vật (`ep_mau/bo/so_que.js`) và chồng que lên ảnh trước khi gửi; giữa quá 10 độ là ghép hỏng.
- (2026-12-31) Độ xoắn tay phải tính từ giải phẫu: mặt phẳng gập khuỷu quyết định xoắn bắp tay, cẳng tay chỉ sấp ngửa trong tầm. Đừng lấy góc của bộ xương khác rồi bẻ theo hướng que. Kiểm cả khuỷu của QUE ở khung giữa mốc, không chỉ ở mốc.
- (2026-12-31) Giới hạn góc không bắt được khung hỏng nằm giữa mốc (khuỷu 133 độ vẫn trong tầm 140). Phải soát thêm độ đổi mỗi khung và cú vọt ra rồi quay lại: `ep_mau/bo/soat_delta.py`, chạy trên que trước khi ghép.
- (2026-12-31) Tay nối bằng góc khớp giữa các mốc, chân nối bằng vị trí bàn chân. Nối vị trí bàn tay thì khuỷu vọt khi tay lướt sát vai.
- (2026-12-31) Gối chùng là do hông đặt thấp ở mốc: chân đạp phải duỗi (gập khoảng 25), chạm đất gập 35 đến 45 rồi mới nhún. Số đo đổi mượt không bắt được lỗi này, phải xem góc gối ở lúc đạp và lúc chạm.
- (2026-12-31) Đòn hai tay: đừng nối riêng tay trái, cho nó bám chuôi theo tay phải từng khung. Hai tay để sau hông thì cẳng tay trái chui qua bụng; đưa tay ra trước bụng.
- (2026-12-31) Danh sách học SF mô tả KIEM14 sai một nhát; xem mẫu dày rồi mới ghi bảng mốc.
- (2026-12-31) Kiếm phải giữ nguyên góc trong lòng bàn tay khi ghép theo góc khớp: bộ cũ tự nghiêng kiếm (`xoayKiem`) làm lưỡi lệch tới 26 độ mà thước đo góc không thấy, vì thước chỉ tính trên lý thuyết. Đo trên nhân vật thật.
- (2026-12-31) Sấp ngửa cẳng tay chia đều cho xương cẳng và cổ tay; dồn hết vào xương cẳng thì da khuỷu bị thắt.
- (2026-12-31) Tay trái ở đúng chỗ chuôi chưa phải là nắm chuôi: phải đo cả trục nắm (bản trước lệch khoảng 100 độ).
- (2026-12-31) Dáng que tự kẹp cổ tay làm đổi hướng kiếm so với mẫu; hướng gốc nằm ở `mg` trong nom.json.
- **Đọc nhầm vòng xoay thành hai nhát (KIEM08, 2026-12-31).** Thấy kiếm chĩa ra sau thì tưởng là một nhát chém ra sau rồi quay về. Thật ra người xoay trọn 360 độ để dồn lực. Cách tránh: đọc lần lượt lưng, mặt sau, ngực, mặt trước; xem chân nào làm trụ, chân nào quét; xem tay nào không cầm gì để biết người mẫu chém tay nào.
