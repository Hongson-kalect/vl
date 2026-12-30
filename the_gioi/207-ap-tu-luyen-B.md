# 207 — Áp phương án B (the_gioi/206) vào game: chốt, chỗ không chắc, kiểm

Người dùng giao 2026-12-30: «áp đặc tả bản B vào game, áp đến hết hệ thống tu luyện hiện tại, chạy theo đề xuất và tự duyệt, ghi lại chốt / không chắc / test / kết quả». Thêm: **chiến đấu không tăng bán bộ**.
Bản A cuối cùng: commit `2f5101ea` (muốn so thì `git checkout` bản đó).

## 1. Chốt (Claude tự duyệt, sửa được)

| # | Chốt | Lý do |
|---|---|---|
| C1 | Mỗi **dải** một bộ thanh dùng chung cho cả dải; số nấc bên trong chỉ còn là con số nội bộ suy từ sức (NPC, yêu thú, công pháp, giá đang đọc) | ít phải viết lại, không nhảy bậc trong dải |
| C2 | Sức = sức đầu dải + (sức đầu dải sau − sức đầu dải) × q; q = 0,6 × thanh + 0,2 × bán bộ; đột phá cho phần còn lại | đúng công thức người dùng |
| C3 | Mỗi thanh nghiêng về vài chỉ số (giữa dải khác nhau, đầy hết thì như nhau) | thanh phải khác nhau |
| C4 | Nút «Đột phá» dùng lại bài phá quan cũ (bế quan một tháng, mini game, có thể hỏng) | đã có, cho đột phá một cái giá |
| C5 | Thanh bán bộ mở khi mọi thanh đầy **và** đã có tâm pháp đòi hỏi; chỉ «Tu luyện» (và vật) đẩy được; quá 50 % gọi là bán bộ | người dùng: học tâm pháp rồi mới bán bộ; đánh nhau không tăng |
| C6 | Giữ tên thanh đang có (Da thịt · Gân cốt · Khí lực…) | bảng vật, lưu, bộ kiểm khoá theo tên |
| C7 | Thông Mạch còn một bộ ba thanh (Mạch → Đoán cốt → Nhâm Đốc), **tuần tự** | đề xuất 206 |
| C8 | Mỗi thanh có cách tu riêng; luận võ, săn đẩy mọi thanh thường; không tràn sang thanh khác | 206 |
| C9 | «Tu luyện» (vận công) chỉ đẩy thanh nội công và thanh bán bộ, không đẩy thanh luyện thân | mỗi thanh một kiểu |
| C10 | Mọi đường cộng thẳng chỉ số bỏ; các việc đó chuyển thành cách đẩy một thanh | 206 B.3b |
| C11 | Đầy một thanh mở một đặc tính nhỏ (+3 %), giữ mãi | 206 B.3, số tạm |
| C12 | NPC cùng khuôn: thanh theo dải, sức theo cùng công thức | cùng luật |
| C13 | Bản lưu cũ: quy nấc và thanh đang có sang % thanh cho ra sức gần bằng | không mất tiến độ |
| C14 | Tốc độ một lượt tu giữ nguyên (chưa chỉnh số) | «đang bàn cơ chế thì chưa chỉnh số»; một dải người chơi nhanh hơn bản A khoảng hai lần |

## 2. Chỗ không chắc (cần người dùng xem)

Thêm lúc làm (cũng là chốt tạm):

| # | Chốt | |
|---|---|---|
| C15 | Đánh nhau ngoài luận võ, săn (bị cướp, tranh đoạt) đẩy các thanh thường một lượt hệ số 0,6 | |
| C16 | Vật quá dải, thịt yêu thú (trước cộng thẳng chỉ số) nay đẩy thanh | vật quá dải 3 % chia đều; thịt đẩy thanh nghiêng về chỉ số đó |
| C17 | Phàm Phu một thanh, đầy là sang, không có bán bộ, đột phá | |
| C18 | Đại Viên Mãn +10 % cũ bỏ cho người chơi (NPC đường cũ giữ) | sức đã đúng 0,6 + 0,2 + 0,2 |
| C19 | Việc «luyện thân» không có cách tu ở dải đang đứng thì ẩn | đỡ bấm mất công mà không được gì |

Cần người dùng quyết hoặc để ý:

1. **Ngoại Luyện không dùng được nút «Tu luyện»** (ba thanh đều luyện thân). Đúng theo C9 nhưng nút bạn vừa yêu cầu sẽ trống ở đoạn đầu ván; bảng ghi việc cần làm. Nếu muốn nút đẩy được chậm thì sửa `CF.vanCong`.
2. **Công pháp «yêu cầu rõ ràng»** (vd đã đả thông Nhâm Đốc): dữ liệu chưa có điều kiện nào như vậy nên **chưa thêm**; hiện đòi thuần chỉ số (đã có từ trước). Một số tầng có thể đạt bằng chỉ số ở dải thấp hơn dải ghi trong dữ liệu.
3. **Nguồn tu vi ngoài** (đan, kỳ ngộ, hút công) vẫn đổ lần lượt vào mọi thanh đang mở, kể cả thanh luyện thân và bán bộ.
4. **NPC** dùng cùng thanh theo dải và cùng công thức sức, nhưng cân nhắc cách tu chỉ tới nấc 7 như cũ; trên đó tu vi chia vào thanh, không phải làm đúng việc.
5. Rèn đồ, làm việc phụ trước cộng chút chỉ số, nay **không cộng gì**.
6. **Tốc độ chưa cân** (C14). Ước lượng Nội Tức: tĩnh toạ 100 tinh lực được 18,8 % một thanh; cách tu ×1–1,5 được khoảng 31–47 %. Ba thanh ≈ 9 tháng, bán bộ ≈ 5 tháng, đột phá 1 tháng, tổng ≈ 15 tháng. Chưa đo bằng chơi thật.
7. Đặc tính đầy thanh +3 % và tỉ lệ nghiêng chỉ số (thanh chính ×3) là số tạm.

8. **Đột phá trong mô phỏng**: bản sao tự đột phá (có gieo may rủi), nên thưởng mô phỏng có thể là «cảnh giới» và nhận thì **lên thẳng dải sau**. Luật cũ phá quan qua mô phỏng chỉ cho trải nghiệm. Kho hấp thụ «cảnh giới» cũng nâng nấc mà không cần luyện thanh.
9. **Mô phỏng ở nơi không có việc luyện** (Ngoại Luyện): có thể cả tháng không tiến; thanh bán bộ thì bản sao chỉ vận công.
10. **Nhân vật mới** vẫn yếu hơn người cùng nấc (8/10, lệch theo xuất thân), bù dần trong dải đầu ván, qua dải thì hết. Trước đây bù bằng luyện chỉ số.

## 3. Kiểm và kết quả

- Bộ kiểm nhanh (`node tools/test/kiem_duet.js`) lượt đầu sau khi áp: 175 / 205. Các lỗi thật tìm ra và đã sửa:
  - đặt nấc từ ngoài mà chưa đắp thanh thì sức tụt về đầu dải;
  - thân pháp, chính xác hụt khoảng 4 % (nội suy sai thang), chỉ số hiện lệch sức;
  - nhân vật mới mất phần yếu ban đầu rồi lại bị lệch xuất thân vĩnh viễn;
  - đi phu, rèn, vật quá dải, thịt yêu thú không còn tác dụng gì;
  - bán bộ mở ra làm mất lượt đã vượt ngưỡng;
  - bản sao mô phỏng không bao giờ đột phá, không vận công bán bộ, có nơi đứng yên;
  - đột phá «Viên» không cho phần thưởng thêm.
- Ca kiểm đổi theo luật mới: tu_hanh (viết lại phần luật), dot13, dot50, dot63, dot64, dot69, dot611, chandung, dot14 (cách dựng người đủ mạnh).
- Thế giới 2 làng × 24 tháng (`do_nhieu_lang.js`): không lỗi JS, tất định, lưu nạp đúng, khoảng 1 giây một tháng.
- Đổi bản lưu cũ thử tay: nấc 3, 4 (bán bộ), 9, 19 giữ đúng nấc, sức gần bằng.
- Chưa làm: người bấm thử; đo nhịp chơi dài.

## 4. Thêm sau khi người dùng duyệt (2026-12-30)

- Giữ +3 %, **NPC hưởng cùng luật**: mọi thanh của các dải đã qua + thanh đang đầy ở dải này; suy ra từ nấc và tiến độ, không lưu. Trong trận cộng đúng chỉ số; khi so sức bằng một con số thì dùng đúng trọng số `ATG.CF.w`.
- Ca kiểm `dot50`, nhóm đấu thú: dung sai 12 → 14 điểm (chưa có đặc tính đã lệch 11).
