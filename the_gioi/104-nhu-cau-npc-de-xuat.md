# NPC có "nhu cầu" → sinh tag → chọn việc theo tinh lực (ĐỀ XUẤT 2026-12-03, chưa code)

Mục tiêu: NPC dùng cùng hệ tinh lực tháng với người chơi (the_gioi/91 §8 câu 7), việc chọn dựa trên nhu cầu thật chứ không chỉ trọng số tính cách; hành vi giải thích được, không "ngáo".

## 1. Mô hình
- Đầu tháng mỗi NPC tính **mức cấp thiết u ∈ [0,1]** cho từng nhu cầu (rẻ: ~10 phép tính / NPC).
- Mỗi nhu cầu có ngưỡng; vượt ngưỡng thì **sinh tag trạng thái** với trọng số `w = wGoc × u` (cơ chế `NHQ.wThem` / tag `bi_thuong` đã có), hành động thoả nhu cầu được mở.
- **Kế hoạch tháng**: chọn việc theo trọng số đến khi hết tinh lực (mỗi việc có `gio` như bảng người chơi). Kế hoạch là dải thời gian 0→1; người chơi đã tiêu bao nhiêu phần tinh lực thì NPC đang ở đoạn tương ứng (vị trí, việc đang làm).
- **Nhu cầu cứng (ưu tiên tuyệt đối)** làm trước, phần còn lại chia theo trọng số.

## 2. Bảng nhu cầu đề xuất
| # | Nhu cầu | Kích khi (u) | Tag sinh | Hành động thoả | Bỏ mặc thì |
|---|---|---|---|---|---|
| 1 | Chữa thương | `bt>0`; u theo bậc thương | `bi_thuong` (có) | trị thương (y quán / thầy lang / thuốc); không có nơi → đi tới nút có | bệnh, mất tu vi, chết sau n tháng |
| 2 | Sinh kế | `bac < 3 tháng sinh hoạt`; u = 1 − bac / ngưỡng | `ngheo` | làm việc, buôn, nhận nhiệm vụ bảng; tính `tham` / `gian` thì cướp (sinh án, truy nã) | đói → mất sức, bán đồ, rời nút, thành sơn tặc |
| 3 | Yếu thế | nấc < mong muốn (chức vụ / `cau_dao`) hoặc có kẻ thù mạnh hơn | `yeu` | tu luyện, luyện võ, học công pháp | bị bắt nạt, mất vị trí |
| 4 | Công pháp trống | số công pháp < mức theo nấc / thức hải còn chỗ | `thieu_cong_phap` | học (thế lực → thầy → mua) | tiến độ chậm |
| 5 | Sắp đột phá | tu vi đầy | `chuan_bi_dot_pha` | mua / xin đan, tìm nơi yên, rồi thử | kẹt bình cảnh |
| 6 | An toàn | thù hận với người mạnh cùng nút / đang bị truy | `lanh_nan` | rời nút, nhờ thế lực, thuê hộ vệ | bị giết / bắt |
| 7 | Địa vị | thành viên thiếu uy tín để thăng cấp; chức trách | `cong_hien` (+ `chuc_trach` có) | nhiệm vụ thế lực, tuần tra | không thăng |
| 8 | Xã hội | ít quan hệ / có người quý / có thù | `gan_ket`, `bao_thu` | giao du, kết nghĩa, tỉ thí, hãm hại (G9.3) | cô lập |
| 9 | Tuổi thọ | tuổi / thọ > 0,8 | `tim_truong_sinh`, `truyen_thua` | tìm đan, nhận đệ tử, truyền công, kế vị | già chết không người nối |
| 10 | Tò mò / cơ hội | tính `to_mo` / `co_hoi` và đủ mạnh | `tham_do` | tham hiểm, bí cảnh, hỏi tin | — |

Mọi ngưỡng / `wGoc` là số tạm ở `NHQ.CF`, chỉnh bằng đo.

## 3. Chống "ngáo" (quy tắc)
1. **Khả thi trước**: chỉ mở hành động nếu làm được (có y quán / đủ bạc / có công pháp để học / nơi thích hợp). Không khả thi → **đi tới nơi có**, không chọn ngẫu nhiên.
2. **Di chuyển có đích**: `di_lai` chọn nút đích theo nhu cầu (y quán, chợ, thầy, tông), xong thì về nơi làm; không đi hàng xóm ngẫu nhiên.
3. **Gắn vị trí theo thân phận**: trưởng thôn, lính, thầy lang, tiểu nhị ít rời nơi làm (`neo` — hệ số ở lại) ; chỉ rời khi nhu cầu cứng.
4. **Không lặp vô nghĩa**: bộ nhớ 3 tháng; tu luyện khi tu vi đã đầy bị chặn; chữa thương khi không bị thương không có; việc không có kết quả bị giảm trọng số.
5. **Nhu cầu cứng trước**: thương nặng → trị; đói → kiếm bạc; không tu luyện khi bị thương (có).
6. **Giữ nơi trọng yếu**: không bỏ chức vụ then chốt (trưởng thôn, người gác) trừ khi bị thay / chết / lệnh sự kiện.
7. **Kiểm bằng số** (harness `tools/he/`): % thương không chữa > 2 tháng, % bạc = 0 kéo dài, đói chết, đứng yên > 6 tháng, một việc chiếm > 60% kế hoạch, chữa thương không có y quán.

## 4. Hiệu năng (đo từ B0.5)
- Bản ngày: ~90 nghìn lượt chọn / tháng (561 NPC thật). Bản tháng hiện tại: ~4,5 nghìn. Thêm tính nhu cầu: ~6 nghìn phép / tháng — không đáng kể.
- Kế hoạch tháng lưu `[ [việc, nút, từ, đến] … ]` mỗi NPC (≤ 10 đoạn). Hỏi vị trí tại thời điểm t (theo tinh lực người chơi đã tiêu) = O(10), chỉ khi người chơi nhìn nút đó.

## 5. Sự kiện và NPC (người dùng đang cân nhắc)
- NPC không tự chạy sự kiện; **sự kiện sinh vai** khi cần (cướp cơ duyên, truy đuổi: chọn NPC thật gần đó theo tag làm đối thủ; hậu quả lưu lại).
- Bí cảnh, đại tỉ: NPC tham gia theo danh sách (nấc, thế lực, tag), không mô phỏng từng người.
- Bỏ `CD.thu` mỗi việc → thay bằng một cú tăng nấc nhỏ theo xác suất mỗi tháng (giữ bước nhảy).

## 6. Việc kế (nếu duyệt)
1. Tag `ngheo`, `yeu`, `thieu_cong_phap`, `chuan_bi_dot_pha`, `lanh_nan` vào `hanh_dong.json` / `data_he.js` (x01).
2. `NHQ.nhuCau(p)` tính u; nối `wThem` / `dsThem`.
3. Kế hoạch tháng theo tinh lực thay `hdThang` cố định; vị trí theo đồng hồ tinh lực.
4. Harness chống ngáo (§3.7).

## 7. 2026-12-03 — thử nghiệm sinh vai (`demo/he/sinh_vai.js`, số tạm trong `SV.CF`)
- Đã làm: **cướp cơ duyên** — cơ duyên không lặp lại bắt đầu → 30% (+25% nếu thưởng quý) sinh đối thủ NPC thật ở nút hiện tại / kề, chọn theo tính cách; hoàn tất thì chặn đường: ra tay / chia bạc / bỏ chạy; hậu quả ghi vào NPC + tin thế giới.
- Truy đuổi / truy sát: đã chọn NPC thật sẵn (`he/truy_sat.js`).
- Chưa làm: bỏ `CD.thu` mỗi việc, bí cảnh / đại tỉ theo danh sách.
