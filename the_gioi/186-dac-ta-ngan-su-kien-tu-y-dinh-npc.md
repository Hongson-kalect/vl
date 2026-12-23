# 186 — Sự kiện do ý định của NPC (bản ngắn, ghi để làm sau) (2026-12-23)

> **Trạng thái:** bản ngắn theo ý người dùng 2026-12-23, **chưa code, chưa chi tiết**. Trước khi code phải viết bản chi tiết (số, chữ, ca kiểm) và chốt các câu ở §7.
> Nguồn: `154` (khung sự kiện), `70` §2 (24 hành động dùng chung), `10` §4 (năm cách soán ngôi), `37` §3 (kế vị, thách đấu), `157` Y3 (tiễu thú), `158` (độ kín, sổ biết).

## 1. Ý chính
Người dùng: sự kiện do chính NPC gây ra thú vị hơn sự kiện bốc thăm. NPC định giành chức mà thân với người chơi thì tìm tới nhờ; NPC thấy bí cảnh thì rủ; hai NPC hẹn quyết chiến thì có người mở cược; quan thanh liêm thì tổ chức diệt yêu thú.

Khung `154` hiện có hai nguồn: **lịch** và **áp lực** của nơi chốn, thế lực. Bản này thêm nguồn thứ ba: **ý định** của một NPC. Đây **không** phải 1.148 sự kiện viết sẵn: nó sinh từ người thật, việc thật, và vẫn chạy tới cùng khi người chơi không tham gia.

## 2. Vòng đời chung
**Nảy ý → chuẩn bị (vài tháng) → tìm người giúp → ra tay → hậu quả.**

- **Nảy ý:** từ chí hướng, tính cách, quan hệ, hoàn cảnh đang có. Không bốc thăm riêng.
- **Mỗi tháng tự cân nhắc lại** qua `CN`: làm tiếp, đổi cách, hoãn hoặc bỏ. Lực yếu đi, người giúp rút, bị lộ thì có thể bỏ.
- **Tìm người giúp:** chọn trong người quen theo độ thân, lực, có kín miệng không. Người chơi là một ứng viên như mọi NPC khác, không được ưu ái và không bị bỏ qua.
- **Lộ tin:** việc kín thì chỉ người được kể mới biết; càng nhiều người biết càng dễ lộ. Việc công khai thì tin lan như thường.
- **Người chơi:** nhận giúp, từ chối, mách bên kia, hoặc đứng ngoài trục lợi. Mỗi lựa chọn có hậu quả lên quan hệ và thế giới.

## 3. Bốn loại đầu tiên
| Loại | Ai nảy ý | Diễn biến | Người chơi làm được gì |
|---|---|---|---|
| **A. Giành chức** | Người muốn lên chức, đủ gần ghế | Gom người ủng hộ, uy tín, bạc → cách ra tay theo khuôn thế lực (`10` §4) → lên ghế, thua, hoặc bị trị tội | Giúp lấy phiếu, góp bạc, hạ đối thủ, dò tin; mách người đang ngồi ghế; tự ra tranh nếu đủ chức |
| **B. Hẹn quyết chiến** | Hai người có thù hoặc ganh đua, đều có tiếng | Hẹn nơi và tháng → tin lan → người kéo tới xem, có người mở cược → đánh → danh vọng, thù hận đổi | Xem, đặt cược, giúp một bên chuẩn bị, hoà giải, phá đám |
| **C. Rủ đi nơi mới thấy** | Người tìm ra bí cảnh, ổ đầu đàn, linh dược | Cân nhắc giữ kín, rủ người thân, bán tin, hay báo thế lực | Đi cùng, mua tin, giữ lời hoặc lộ ra |
| **D. Chủ nơi ra quân tiễu thú** | Người đứng đầu coi trọng dân, trị an, còn quỹ | Gọi người → đi quét ổ quanh nơi đó trước khi thành thú hoạn → chia thưởng | Ghi danh, nhận thưởng theo con hạ được, bán thuốc |

**Thú triều** không thuộc nguồn này: vẫn theo áp lực (`157` Y3), bản lớn chỉ ở cốt truyện.

## 4. Đã có, dùng lại
| Cần | Đã có |
|---|---|
| Vòng đời, pha, tin, hồi chờ | `su_kien_tg.js` (`SKT`, chỗ mở cho mẫu ở tệp khác) |
| Mục tiêu của NPC | `chi_huong.js`, `tinh_cach.js` |
| Tranh chức: uy tín, thách đấu, mua chuộc, hãm hại | `tranh_chuc.js`; chọn người ủng hộ lúc ghế trống (BD-02) |
| NPC tìm tới người chơi, xếp hàng lời mời | `tim_den.js`, `hen.js`, `nho_toi.js`, `hen_nc.js` |
| Thách đấu giữa NPC | `xa_hoi.js` (hiện đánh ngay trong tháng, chưa hẹn trước) |
| Đoàn đi bí cảnh, săn đầu ổ, chủ nơi tiễu thú | `doan.js`, `dau_o.js`, `thu_hoan.js` |

**Phải làm mới:** kế hoạch nhiều tháng của một NPC, lời nhờ giúp kế hoạch, mách lẻo và lộ kế hoạch, hẹn đấu trước, đặt cược.

## 5. Luật giữ
- NPC và người chơi dùng chung luật; mọi quyết định đi qua `CN`, tra yếu tố có sẵn trước khi thêm mới.
- Người chơi vắng mặt thì chuyện vẫn chạy và có kết cục.
- Có trần số kế hoạch đang chạy và hồi chờ mỗi người, để người chơi không bị nhờ dồn dập.
- Cược: tiền thật chuyển từ người thua sang người thắng, không sinh thêm bạc. NPC cũng đặt, theo ước lượng lực của họ (có thể sai). Bán độ để sau.
- Chức chỉ đổi qua `tranh_chuc.js`, không có đường đổi chức thứ hai.
- Tất định theo hạt; trạng thái nằm trong `S.sktg.lich` như sự kiện khác.

## 6. Thứ tự làm và điều kiện
| Bước | Nội dung | Cần trước | Đạt khi |
|---|---|---|---|
| YD1 | Nguồn «ý định» trong khung; loại **B** hẹn quyết chiến, đặt cược | `154` khung (đã có) | NPC tự hẹn, tin tới kịp, tổng bạc trước và sau cược bằng nhau |
| YD2 | Loại **A** giành chức, nhờ người chơi, mách và lộ | 3.7 (người đứng đầu), 3.9 (sổ biết) | Có kế hoạch thành, có kế hoạch bỏ dở, có kế hoạch bị lộ; người chơi được nhờ khi đủ thân |
| YD3 | Loại **C** và **D** | 3.6 (thế lực cân nhắc theo mục tiêu), 3.9 | Nơi mới thấy có lúc được giữ kín; chủ nơi tốt ít bị thú hoạn hơn |

B làm trước vì ít phụ thuộc nhất và cho thấy ngay cảm giác «thế giới có chuyện».

## 7. Câu để chốt khi viết bản chi tiết
1. Giành chức thất bại thì chịu gì: mất chức, bị đuổi, bị phế, hay có thể chết?
2. Quyết chiến có được chết không, hay chỉ khi hai bên đã thù sâu? (`70`: tỉ thí ở đại hội không giết.)
3. Người chơi giúp giành chức thì được gì: chức, bạc, bí kíp, hay một món nợ ân tình đòi sau?
4. Đặt cược có trần không, và có làm ở mọi nơi hay chỉ nơi có chợ, sòng?
5. Phần nào vào EA?
