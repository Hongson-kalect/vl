# 199 — Đất riêng: cơ chế nối, chỗ sai của 198 (chờ duyệt)

> **Đã gộp vào `204` (2026-12-29).** Đọc `204`; file này chỉ để tra lại.

2026-12-28. Ba agent (đường võ, thế giới sống, người phá) đọc cơ chế và mã, đề xuất rồi phản biện chéo một vòng; Claude kiểm lại các điểm về mã ở §1. Chưa code, chưa chạy mô phỏng.

## 1. 198 sai ở đâu

| 198 viết | Thật ra | Bằng chứng |
|---|---|---|
| Lô trong trấn có «thuế đất (đang có)» | Thuế đất đã **bỏ** theo chốt 2026-12-17, chỉ xưởng và trọ đóng thuế kinh doanh | `the_gioi/132` dòng 143 |
| «Gác che kho» giảm trộm | Trộm đang có chỉ lấy bạc **mang trên người**, không đụng kho | `nha_h2.js` 371–381 |
| Trộm ×2,5 cho trại ngoài | Hệ số đó là cho người **ngủ ngoài đường** | `nha_h2.js` 372 |
| Lô 6×6 không đủ chỗ, phải chọn | Đủ: 29/36 ô cho cả sáu loại đã liệt kê. Claude tính sai | §3 của 198 |
| Nhiều phòng gác thì an toàn hơn | `NHA.chan` chỉ xét **một** hộ viện | `nha_h2.js` 356–361 |
| (không nói) | Trại trả bạc thẳng cho chủ mỗi vụ, không cần ai mua; giá có giảm khi nhiều nhà trồng cùng món, nhưng đếm theo **nhà**, không theo số ruộng → 8 ruộng một nhà không tự ép giá | `luong_thuc.js` 54, 83 |
| (không nói) | Giảm lãi do cạnh tranh chỉ tính cho xưởng và vườn → đan phòng, tiệm, trọ thêm bao nhiêu cũng được | `nha_h2.js` 105–112 |
| (không nói) | Gia sư, người hầu đã có; bỏ nhà sẽ đụng id `nha_rieng` viết cứng | `cach_tu.js` 30, `dot_pha.js` 413 |

Ước tính tĩnh của agent phá (chưa mô phỏng): trại hoàn vốn 5–12 tháng, xưởng 14–37 tháng, gác không bao giờ; người chơi chỉ đi làm thuê thì khoảng 150 tháng mới mua được lô thôn.

## 2. Lõi mới: **người biết chuyện thì chuyện ra ngoài**

Đất riêng cho người tu võ thứ không nơi nào khác có: **chỗ kín có người canh**. Giá phải trả: chỗ ấy có địa chỉ, và người canh biết chuyện của chủ.

Ví dụ một ván:
1. Bạn thuê một lô, trồng dược, thuê hai người. Hàng cất trong Kho, chờ giá.
2. Tháng 7 bán ế, bạn trả thiếu công. Người trồng cân nhắc (`CN`): tiền bán tin so với tình nghĩa và nguy cơ bị lộ.
3. Người đó bán tin «Kho đang đầy, chủ sắp bế quan». Tin đi theo `tin_lan.js`, sai lệch dần.
4. Kẻ nghe được cân nhắc của trong kho với sức hộ vệ. Chúng chỉ tới khi **đã nghe tin**, không tới theo xúc xắc.
5. Bạn thấy điềm trước (khách lạ hỏi thăm) và chọn: hoãn phá quan, bán tháo chịu giá rẻ, giữ hộ vệ ở nhà thay vì mang theo, hoặc **tung tin giả** để phục kích.

Một chuỗi này nối: công và trả công, `CN`, `tin_lan`, đột phá, truy sát, hộ viện, giá cả. Không cần viết kịch bản.

## 3. Cơ chế giữ lại

| # | Cơ chế | Nối với | Người chơi chọn | Cỡ | Bước |
|---|---|---|---|---|---|
| 1 | **Bán tin**: người làm, khách trọ, người bị đuổi cân nhắc bán tin kho, lịch chủ | `tin_lan`, `CN` | Trả đủ công, thuê người thân tín, hay giấu lịch | vừa | K1 |
| 2 | **Trộm, cướp kho** theo tin nghe được (viết mới, vì chưa có) | `NHA.chan`, `truy_sat` | Cất ở nhà hay mang theo; bán ngay hay chờ giá | vừa | K1 |
| 3 | **Tháng vắng nhà**: bế quan, bí cảnh có tin trước, thương nặng, bị giam là lúc người ta ra tay | `dot_pha`, `bi_canh`, giam | Hộ vệ theo mình hay giữ nhà | nhỏ | K1 |
| 4 | **Tĩnh thất** (2×2): phá quan ở đó không rò tin, như nơi kín | `dot_pha.js` `noiKin` | Tốn ô và vốn đổi lấy bí mật | nhỏ | K1 |
| 5 | **Thu phải có người mua**: hàng vào Kho, tự chọn lúc bán, mỗi vùng cầu có hạn | `luong_thuc`, `kho`, giá vùng | Bán giờ rẻ hay giữ chờ giá mà rủi mất | **lớn** (đụng cân bằng cả thế giới) | trước K2 |
| 6 | **Đơn đặt có hạn** (đan cho người sắp phá quan, rèn cho môn phái) | `nho.js`, bảng nhiệm vụ | Nhận đơn lớn thì phải dồn người, lỡ hạn mất mối | vừa | K3 |
| 7 | **Che chở**: trả bảo kê cho thế lực, hoặc đứng tên dưới một nhà | thế lực, cống | Yên ổn đổi lấy phần lãi và một phe địch | vừa | K3 |
| 8 | **Người bị truy xin nương thân**: thợ giỏi, công rẻ, kéo kẻ thù tới | `tra_dua`, `truy_sat`, `nguoi_quen` | Che, giao, hay đuổi (giao thì không được thưởng, tránh thành nghề gom người) | vừa | K3 |
| 9 | **Thợ ra riêng, mang theo mối** | `nghe_phu`, quan hệ | Dạy nghề thì mạnh, dạy giỏi thì mất người | vừa | K3 |
| 10 | **Chủ nợ là người thật**: vay thợ, chủ buôn bằng một phần lô; quá hạn thì thành đồng chủ | quan hệ, `chuNha` | Lớn nhanh đổi lấy quyền làm chủ | vừa | K3 |
| 11 | **Dược điền nguyên liệu tu hành**: đến mùa hương toả, kẻ thèm thuốc tới | `vuon`, đột phá, đan | Trồng thứ quý là rước hoạ | nhỏ | K3 |

Giới hạn để người mới không bị đè: cướp chỉ nhắm kho **vượt ngưỡng**; luôn có điềm báo trước một tháng; **tối đa một chuyện mỗi tháng**.

## 4. Bỏ hoặc để sau, và vì sao

| Đề xuất | Lý do |
|---|---|
| Vay tiền trang mua lô | Mã chỉ cho vay 3 tháng thu, lãi 2%/tháng, quá hạn không siết đất (`tien_trang.js` 7, 11). Người đề xuất tự rút |
| Công trình hao mòn | Chỉ là phí, không sinh quyết định |
| Công trình theo từng thanh tu luyện | Gần trùng phòng tu trả phí |
| Người thất nghiệp thành giặc | Chuỗi quá dài, hiếm khi thấy |
| Phủ không chia được khi thừa kế; nhận đệ tử tại phủ | Để sau: vài năm mới có một quyết định |
| Luật «gác che kho» (198) | Thay bằng hộ viện: người thật, có tu vi, có lòng trung |

## 5. Đổi so với 198

- **Vào cửa:** thêm **thuê lô nộp tô** để có đất sớm; mua đứt là bước sau.
- **Lát đầu (K1):** một trấn, một lô 6×6 thuê được; Nhà ở, Kho, Vườn, Tĩnh thất; một người trồng và một hộ viện (dùng `h.lam`, `h.vien` đang có); hàng vào Kho tự bán; cơ chế 1–4.
- **Cổng kiểm K1:** chơi 12 tháng, đếm số tháng có quyết định đáng nghĩ.
- Số lô và trần người làm phải tính theo dân mỗi nút (bản `?dd=1` có khoảng 129 NPC, 198 đặt hơn 150 lô và phủ 30 người làm).
- Bỏ câu «thuế đất» và «×2,5 cho trại».

## 6. Chờ người dùng

1. **Thuế đất:** giữ chốt 2026-12-17 (không thuế đất) và chỉ thu tô với lô thuê *(đề nghị)*, hay đánh thuế lại cho lô đã mua?
2. **Thu phải có người mua (#5):** đúng nhưng đụng kinh tế cả thế giới. Làm trước K2 *(đề nghị)*, hay chỉ áp cho lô của người chơi?
3. **Lõi «bán tin» (§2):** có đúng thứ bạn muốn làm cho đất riêng đáng chơi không?

## 7. Giới hạn của vòng này

Số kinh tế là tính tĩnh từ mã, chưa chạy mô phỏng. Chưa chơi thử chuỗi nào. Số dân và hoàn vốn do agent đếm, Claude chưa đếm lại.
