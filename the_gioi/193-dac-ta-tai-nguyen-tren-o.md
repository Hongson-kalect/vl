# 193 — Tài nguyên nằm trên ô: mọc, bị ăn, bị hái (đặc tả, 2026-12-28, CHỜ DUYỆT, chưa code)

## 0. Ý người làm game (2026-12-28)
- Nơi chốn chiếm trọn khổ đất; tài nguyên chỉ ở ngoài (đã làm, `OBD.vung`).
- Không hái trong nơi nữa. Vật nằm trên ô tới khi bị hái; đủ n mới hiện dấu trên bản đồ.
- Mỗi ô có **trần và mức tăng riêng**; yêu thú ăn làm giảm theo cường độ, để không ô nào cũng đầy.
- NPC hái được. Hái tốn tâm lực đi tới **và** tâm lực thu hoạch.

## 1. Hiện trạng (đo 2026-12-28, ?dd=1)
- 59 điểm tài nguyên trong lưới: 35 vùng dược, 16 mỏ, 4 địa bảo, 4 bãi thú. 46 loại vật (cả game 229). Chưa có icon.
- Không tích vật. Mỗi điểm có 1–5 lượt mỗi tháng (tổng 126), NPC và người chơi dùng chung (`TNKT`); 201 NPC dùng khoảng 35 lượt mỗi tháng.
- NPC hái tính tại nơi đang đứng, không ra ô.
- Hái được ở địa điểm trong nơi (`ngoai`, `tn_tim_khoang`, `tn_leo_nui`, `khai_mo`).
- Vị trí điểm bị dồn về sát nơi: lệch toạ độ gốc trung bình ~5 ô.
- Thảo dược lẻ (`hai_le.js`) lấy món từ danh sách chung cả Đại Dực, không theo vùng.

## 2. Thiết kế

### 2.1 Bãi
Mỗi điểm tài nguyên là một **bãi** trên một ô ngoài khổ đất. Món của bãi = món của điểm (`TN.diem.nl`, đã phân bổ theo vùng, `97`). Bỏ thảo dược lẻ.

Mỗi bãi có (số tạm, đặt trong `CF`):

| Tham số | Lấy từ | Tạm |
|---|---|---|
| mức tăng `r` (vật / tháng) | cường độ điểm `q` (0,43–2,38, trung bình 1,09), mùa (`thu_thap.js` đã có) | `r = q × mùa` |
| trần `T` | `q` | `max(3, round(6q))` |
| ngưỡng hiện `n` | chung | 3 |
| hệ số bị ăn `k` | theo nhóm vật | xem 2.2 |

### 2.2 Một công thức mỗi tháng
`tồn = min(T, (tồn + r) × (1 − k × c))` với `c` = cường độ yêu thú ở nút chủ (`YTO.muc`, đo được 0–1,04, trung bình 0,57).

Dùng **ăn theo tỉ lệ**, không trừ số cố định: trừ cố định thì bãi hoặc đầy trần hoặc về 0; theo tỉ lệ thì mỗi bãi có một mức cân bằng riêng và không chết hẳn (khớp «vùng không cạn», `97`).

| Nhóm | Bị ăn | Lý do |
|---|---|---|
| dược liệu | `k = 0,25` | thú ăn cỏ, giẫm phá |
| tài địa bảo | `k = 0,1` | hiếm, thú canh nhiều hơn ăn |
| khoáng | không | thú không ăn đá; giữ trữ lượng hữu hạn sẵn có (`moCon`) |
| vật yêu thú | không | đến từ đàn thú (`157`), săn đàn vơi thì ít |

### 2.3 Hái
- Chỉ hái khi đứng ở ô. Tốn hai khoản: đi (giờ đường thật) và thu hoạch (tạm 2 giờ mỗi lượt).
- Bỏ luật «giờ đi trừ vào công» (`173`).
- Một lượt lấy tối đa 2 vật (+1 theo nghề / công cụ sau này), trừ vào tồn.
- Lượt / tháng của `TNKT` bỏ: tồn kho tự giới hạn.
- Bỏ `ngoai`, `tn_tim_khoang`, `tn_leo_nui`, `khai_mo` ở địa điểm trong nơi khi có bản đồ ô. Săn thú giữ ở vùng yêu thú.

### 2.4 NPC
NPC không đi từng ô. Khi cần hái, **tự cân nhắc** trong các bãi quanh nút (qua `CN`): lợi = `lay_duoc` theo tồn kho và giá, hại = `viec_nguy` theo `c`, cộng công đi (yếu tố đường xa: tra `CN.yt` trước khi thêm mới). Chọn xong thì trừ tồn, trả công theo tháng như hiện nay.

### 2.5 Hiện trên bản đồ
Tồn ≥ n và ô đã thấy: hiện icon món chính. Dưới n: không hiện (đứng tại ô vẫn thấy «còn lác đác»). Icon vẽ sau khi chốt cơ chế (46 cái).

### 2.6 Hiệu năng, lưu
Tối đa vài trăm bãi, cập nhật một lần mỗi tháng; lưu `S.bai[id] = tồn`. Không quét ô.

## 3. Mô phỏng thử
35 bãi dược thật, `q` và `c` đo trong ván, 60 tháng, sức hái mỗi bãi = số đo hiện tại (trung bình 0,66 lượt / tháng, 2 vật mỗi lượt), NPC **không đổi bãi**.

| Cách | Bãi hiện dấu | Gần đầy | Cạn (<0,5) | Tồn bãi yên (14) | Vừa (15) | Nguy (6) |
|---|---|---|---|---|---|---|
| Không bị ăn | 18 | 19 | 15 | 4,3 | 2,7 | 5,3 |
| Trừ cố định | 10 | 10 | 24 | 4,2 | 1,3 | 1,1 |
| Tỉ lệ k=0,15 | 16 | 14 | 18 | 4,3 | 2,4 | 2,4 |
| **Tỉ lệ k=0,25** | **10** | **10** | **18** | **4,3** | **1,8** | **1,3** |
| Tỉ lệ k=0,4 | 7 | 6 | 18 | 4,3 | 0,9 | 0,6 |

## 4. Xét tính hợp lý

**Ổn**
- Ăn theo tỉ lệ đạt mục đích: bãi hiện dấu từ 18 xuống 10 trong 35, khác nhau theo vùng.
- Rẻ, tính đúng theo tháng, khớp «vùng không cạn».
- Săn bớt thú thì dược mọc lại: săn và hái nối với nhau mà không cần thêm luật.

**Chưa ổn**
1. **Hai lực ngược nhau.** NPC né chỗ nguy thì chỗ nguy tích nhiều, thú ăn thì chỗ nguy ít đi. Với `k = 0,25`, chỗ nguy còn 1,3 so với 4,3 ở chỗ yên: đi ngược lẽ «đất dữ mới có đồ tốt». Đề xuất: thú **chỉ ăn dược bậc 1–2**; dược bậc cao và địa bảo không bị ăn (hoặc được canh). Vùng dữ vốn đã có dải bậc cao (`DN`), nên nguy = ít đồ thường, có đồ quý.
2. **18 bãi cạn là do hái dồn**, không phải do thú (không bị ăn vẫn 15 bãi cạn). Mô phỏng giữ NPC ở bãi cũ; phải cho NPC chọn theo tồn (2.4) thì mới tản ra. Cần đo lại sau khi làm.
3. **Cầu chỉ được đáp ứng ~46 %** so với số lượt NPC đang dùng. Vì NPC sống bằng bán dược (`viec.js`, `kiem_bac.js`), đổi `r` sẽ đổi thu nhập và kinh tế tu luyện (`150`). Phải đo thu nhập NPC trước / sau; nếu hụt thì tăng `r`, không hạ `k`.
4. **Đường xa.** Đi từ nơi ra bãi trung bình 2,1 giờ; đi và về cộng 2 giờ hái là hơn 6 giờ một lượt. Người mới sẽ thấy đắt; bù lại mỗi bãi đầy cho nhiều vật hơn.
5. **Vị trí** vẫn bị dồn quanh nơi. Muốn đúng toạ độ gốc thì bãi có thể cách nơi hàng chục ô, NPC gần như không tới được. Đề xuất giữ sát nơi (vị trí trên ô là «lối ra bãi»).

## 5. Cần chốt
1. Thú ăn cả dược bậc cao không? (đề xuất: không)
2. Giữ bãi sát nơi, hay đặt đúng toạ độ gốc? (đề xuất: sát nơi)
3. Mỏ giữ trữ lượng hữu hạn như cũ, không theo công thức mọc? (đề xuất: giữ)

## 6. Thứ tự làm (khi duyệt)
1. Bãi + tồn + công thức tháng; đo lại bảng §3 trong game.
2. Hái tại ô, bỏ hái trong nơi.
3. NPC chọn bãi qua `CN`; đo thu nhập NPC 24 tháng trước / sau.
4. Icon và ngưỡng hiện.
