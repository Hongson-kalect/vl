# W0 — Quyền ở nơi chốn và khung trạng thái thế giới (đặc tả, 2026-12-20)

> Bước đầu của `146` (§5.2, §11). **Duyệt và code xong 2026-12-20** (`demo/he/so_huu.js`). Không thêm cơ chế chơi: chỉ dựng nền cho W1.

## 1. Số đo trên dữ liệu hiện có (`demo/data.js`)

- `chu_nut` ghi tên chủ, **mọi tên đều khớp một thế lực**, nhưng luật chơi không đọc.
- Trấn 41/41 và thôn 92/92: đúng **một** chủ, là thế lực nhỏ địa phương. 139 thế lực nhỏ này mỗi cái chỉ ở một nút, **độc lập** (không có dữ liệu thế lực mẹ; `146` §3 ghi "chưa nối mẹ con" là hiểu sai).
- Quan phủ có mặt: trung tâm 14/14, thành 29/30, trấn 11/41, thôn 5/92.
- 18 nút trung tâm / thành / khu đặc biệt có từ 2 chủ không phải quan phủ.
- Danh sách `the_luc` của nút có mã lặp ở 139 nút.
- Cổng chặn (`cong_chan.js`) đoán chủ bằng cách so tên nút với tên thế lực.
- Bản thử `?dd=1` (`dd/dai_duc.js`) sửa `the_luc` của nút **lúc chạy** (gộp, bỏ nút).

## 2. Luật suy quyền

Tính **lúc chạy**, sau mọi bước sửa bản đồ (nên đúng cả `?dd=1`), không sinh lại `data.js`.

| Lớp | Cách suy |
|---|---|
| Hành chính | triều đình của nước sở tại (dùng bảng `TRIEU` sẵn có). Vùng yêu thú, vùng đệm, khu đặc biệt: **không có** |
| Chi phối | chủ trong `chu_nut` không phải quan phủ. Một: là nó. Nhiều: thế lực mà nút mang tên; không có thì thế lực có **nút nhà** tại đây; nhiều nút nhà thì tầng cao hơn, rồi quân số lớn hơn. Không ai có nút nhà: **không ai chi phối** (chợ chung, 9 nút) |
| Cổng chặn | chủ cổng = chi phối; không ai thì nơi mang tên → nha sở của cơ quan quan phủ → triều đình → cách đoán cũ (khu đặc biệt) |
| Hiện diện | `the_luc` đã bỏ lặp, trừ hai lớp trên |

Thôn xa không có nha môn vẫn thuộc triều đình trên danh nghĩa; thực quyền thấp là việc của mức kiểm soát.

## 3. Khung trạng thái

Mọi thứ mới nằm trong một khối `S.tgx`, để bản chụp mô phỏng và lưu ván tự mang theo:

```
S.tgx = { v: 1,
  chi: {},      // nút → thế lực chi phối, chỉ ghi khi đã đổi so với suy ban đầu
  tl: {},       // sổ thế lực        (W1)
  nut: {},      // dân, an ninh, phồn thịnh, thuế (W1)
  tin: {},      // điều mỗi thế lực tin là đúng   (W2)
  thoa: [] }    // thoả thuận        (W3)
```

Ván cũ không có `S.tgx` thì tạo rỗng.

## 4. Việc code

1. `tools/he/x01_xuat_data_he.js`: xuất thêm nút nhà, quân số, tầng của từng thế lực (`DATA_HE.tl_goc`).
2. File mới `demo/he/so_huu.js` (`?sh=0` tắt): `SHU.hc(nút)`, `SHU.chi(nút)`, `SHU.hien(nút)`, `SHU.doiChi(nút, thế lực)`; bỏ mã lặp trong `the_luc`; dựng `S.tgx`.
3. `cong_chan.js`: hỏi `SHU` thay cho đoán theo tên. Nha môn vẫn theo quan phủ.
4. Hộp thông tin nút trên bản đồ (`ui/ban_do_moi.js`, `ui/ngan_keo.js`; bảng cũ `drawHere` bị giao diện mới tắt): hiện chi phối, cai quản, số thế lực khác.

Chưa đổi: 7 chỗ khác đang đọc `the_luc` (võ kĩ bán theo nút, sự kiện theo lĩnh vực…). Chúng chỉ cần "ai có mặt" nên giữ.

## 5. Lệch so với `146`

**Mức kiểm soát chuyển sang W1.** Nó tính từ lực đặt tại nút, mà nhân lực chỉ có khi đã có sổ thế lực. Làm ở W0 sẽ phải viết công thức tạm rồi bỏ.

## 6. Đạt khi

- Mọi nút trả đúng ba lớp, không lặp mã; trấn và thôn 133/133 có đúng một thế lực chi phối.
- `?dd=1` chạy, không còn chủ trỏ vào nút đã bỏ.
- Chụp / khôi phục và lưu / nạp giữ nguyên `S.tgx` sau khi `doiChi`.
- Bot 60 ngày không lỗi JS; kiểm tất định nhiều làng đạt.
- Cổng chặn: liệt kê các nút đổi chủ cổng so với trước, xem hợp lý.

Lưu ý: bỏ mã lặp có thể làm diễn biến cùng một hạt khác trước (NPC đầu ván chia thế lực theo thứ tự trong danh sách).
