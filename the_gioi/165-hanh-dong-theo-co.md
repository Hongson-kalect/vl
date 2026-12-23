# 165 — Hành động hiện theo cờ: nơi chốn sống theo tình hình (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp; 4 câu §8 lấy theo đề xuất, ghi ở `CAN-DUYET-LAI.md`; chưa code.** Thay khuôn hành động `159` §3.6 và làm lại phần đếm của `159` theo bản đồ 7a (bản thử `?dd=1`). Mọi số **tạm**.
> Người dùng 2026-12-21: «Về các hành động thì tạm thời không cần xem lại sau khi đổi vị trí à? Liệu các hành động nên xuất hiện do code cứng hay do các flags. Giả sử hiện trạng trọ quán hết chỗ trống, tình trạng thành hỗn loạn, người chơi có thể có lựa chọn khác với yên ổn hoặc flags địa lý bối cảnh chính trị,.... Kiểu từng địa điểm sẽ có nhiều loại hành động và dynamic khi có điều kiện thích hợp».

## 1. Đích
Hành động ở một nơi **không cố định**: cùng quán trọ, lúc yên thì thuê phòng, lúc hết chỗ thì ngủ chuồng ngựa hay ngủ nhờ, lúc thành loạn thì chủ quán đóng cửa và có người rủ đi hôi của. Hành động **hiện theo cờ** đọc từ thế giới; code cứng chỉ giữ nhóm lõi.

## 2. Xem lại sau 7a (bản thử)
- Bản thử có **313 nơi** trong 19 nơi có người (bản đầy đủ: 733), **43 loại nơi**. Đếm tĩnh như `159` §2: **141 nơi** không khớp hành động nào; chắc chắn trống: trận truyền tống 8, cổng 7, kho vật tư 7, nhà dân 5, sơn môn 4, điện chính 4, cửa vào ẩn 2, cổng gia tộc 1, đại sảnh 1 (**39 nơi**); văn phòng thế lực 74 / 74 và nơi đặc thù 28 / 70 cần đếm lại trong trình duyệt (đoạn lệnh ở `test_case/CAN-TEST-TU-DUET.md`, chạy với `?dd=1`).
- Đúng là phải xem lại: 7a thêm **địa hình** (sông, hồ, đầm, mỏ, suối nóng, thác, địa hoả: `162`), `163` thêm **bản sắc** và `164` thêm **chính sách**, mà hành động hiện nay không đọc những thứ này. Cờ (§3) là chỗ nối.

## 3. Thiết kế

### 3.1 Cờ
Cờ là tên ngắn, đúng / sai (hoặc kèm giá trị), **tính từ thế giới**, không ai đặt tay. Năm nguồn:

| Nguồn | Cờ (ví dụ) | Tính từ |
|---|---|---|
| Nút | `yen`, `bat_on`, `hon_loan` (an ninh > 65 / 25–45 / < 25); `giau`, `ngheo` (phồn thịnh); `thu_hoan` (`157`); `phi_hoanh` (cạnh kém an ninh, `163` §4); `doi_kem` (lương thực); `dich`; `chien_gan` (`154` giao tranh); `phien_cho`, `le_hoi` (`163` lịch) | `S.tgx.nut`, sự kiện, lịch |
| Chính sách (`164`) | `thue_nang`, `tri_an_nghiem`, `cua_gat`, `vo_cam`, `vo_tha`, `hang_cam:<món>`, `doc_quyen:<nhà>`, `chuyen_quyen`, `ghet:<bên>`, `than:<bên>` | thanh chỉ số qua khoảng có tên |
| Địa lý (7a) | `song`, `ho`, `dam`, `rung`, `nui`, `hoang_mac`, `mo`, `suoi_nong`, `han_dam`, `thac`, `dia_hoa` | nhãn nút, `n.dia_hinh` |
| Mùa | `xuan`, `ha`, `thu`, `dong`, `mua_vu`, `bao` / `tac` (W3a) | tháng |
| Sự kiện | `su_kien:<mã>` (đang ở pha nào: `bao_truoc`, `ghi_danh`, `dien_ra`, `sau`), `dai_hoi`, `bi_canh_mo`, `tranh_doat:<vật>`, `tang_le`, `thu_vuong_bi_ha` (`154`, `70`, `157`); kể cả sự kiện cũ 1.148 mẫu khi đang chạy ở nút | lịch `S.sktg`, khung `154`, sổ sự |
| Nơi | `het_cho` (quán: khách ≥ sức chứa), `can_hang` (kho / chợ trống món), `dong_cua` (chủ vắng, chết, bỏ chạy), `bi_chiem`, `co_tu` (nhà lao có người), `co_bang_thuong` | người ở nơi đó, kho, sổ sự |

Cờ **người** (của người chơi hoặc NPC đang xét) giữ 5 loại điều kiện biết của `159` §3.4 (biết nơi, quen người, thân phận, sự kiện / thời gian, manh mối) và thêm `truy_na`, `bi_thuong`, `tung_tung` (ít bạc), `co_danh`.

### 3.1b Hành động theo sự kiện và hành động ẩn vẫn còn (sửa 2026-12-21)
> Người dùng hỏi: «hành động theo sự kiện, hành động ẩn khi đáp ứng vẫn tồn tại chứ?» Có. Mô hình cờ **gộp** cả hai, không bỏ:
- **Hành động theo sự kiện:** là hành động có `hien` chứa cờ nguồn **Sự kiện** (bảng trên): ghi danh đại hội chỉ hiện khi `su_kien:DH-03 == ghi_danh`; vào bí cảnh khi `bi_canh_mo`; tranh xác thú vương khi `thu_vuong_bi_ha`. Hết sự kiện thì cờ tắt, hành động tự biến mất. Hành động do 1.148 sự kiện cũ mở (bước sự kiện) vẫn chạy như hiện nay trong hộp thoại sự kiện.
- **Hành động ẩn:** là hành động có `hien` chứa cờ **người** thuộc 5 loại điều kiện biết của `159` §3.4: `biet_noi:<nơi>` (sổ biết nơi `158`), `quen:<người|vai>` (độ quen / hảo cảm với người phụ trách), `than_phan:<thế lực>:<cấp>`, cờ sự kiện / mùa, `manh_moi:<mã>`. Bốn trạng thái của `85` giữ nguyên: chưa biết → **Ẩn** (không hiện); biết mà `lam` chưa đủ → **Khoá** kèm lý do; đủ → **Có**; nơi đóng / người vắng → **Tạm đóng**. Nghe đồn một phần → «nghe nói ở đây có thể…».
- NPC dùng đúng các cờ này (biết nơi suy theo luật `158` câu 1).
- **Một sổ biết** (`167` §2 lệch 8): cờ người đọc `BIET` (thêm loại «nơi», «hành động»), không lưu sổ riêng.

### 3.2 Bản ghi hành động
Mở rộng `159` §3.6 (`hanh_dong_dia_diem.json`, xuất qua `x03`):
```
{ id, ten, noi: [loại nơi],
  hien: "het_cho && !hon_loan",     // biểu thức cờ: khi nào hiện (mở)
  lam:  "bac >= 1/4 gia_phong",      // khi nào bấm được (không đủ thì hiện Khoá + lý do)
  nhom_viec, chi, kq, npc,           // như 159 §3.6
  nhanh: [ { khi: "cua_gat", ten: "…", kq: … } ],   // biến thể theo cờ, cùng một ý định
  uu: 1–5 }                          // độ ưu tiên khi nhiều hành động cùng hiện
```
- **Một ý định, nhiều nhánh:** «nghỉ qua đêm» là một bản ghi; nhánh theo cờ: thuê phòng (thường), ngủ chuồng ngựa / trả gấp đôi / ngủ nhờ (`het_cho`), trốn trong hầm quán (`hon_loan`). Không nhân bản hành động.
- **Biểu thức cờ** chỉ gồm `&&`, `||`, `!`, so sánh số đơn giản: viết được trong JSON, kiểm tự động được (cờ lạ thì báo lỗi lúc xuất).
- **Code cứng chỉ còn nhóm lõi:** đi, nghỉ / tĩnh toạ cơ bản, mua bán cơ bản, chiến, xem. Mọi hành động khác là dữ liệu.

### 3.3 Hiện cho người chơi
Ở mỗi nơi: nhóm lõi luôn có; hành động theo cờ xếp theo `uu` và độ hợp, hiện **tối đa 8**, phần còn lại sau nút «Việc khác». Hành động mới mở vì cờ vừa bật được đánh dấu (để người chơi thấy nơi này vừa đổi).

### 3.4 NPC cùng luật
`CHON` lấy đúng danh sách hành động hiện với NPC đó (cùng cờ nút, cờ nơi, cờ người), mỗi hành động mang tag `CHON` hoặc lối giải bằng công thức (`159` §3.5). Thành loạn thì NPC tham đi hôi của, NPC chính trực đi dẹp, dân bỏ chạy.

### 3.5 Danh mục mẫu (đợt đầu, tạm)
| Nơi / cờ | Hành động hoặc nhánh |
|---|---|
| Quán trọ `het_cho` | ngủ chuồng ngựa (rẻ, dễ mất đồ) · trả gấp đôi giành phòng · ngủ nhờ nhà dân (quen người) |
| Quán trọ `le_hoi` / `phien_cho` | nghe kể chuyện hội · giá phòng tăng · gặp người lạ đi hội |
| Mọi nơi `hon_loan` | hôi của · giúp dẹp loạn (thưởng của chủ nơi) · lánh sang nút kề · bảo kê thương nhân |
| Chợ `can_hang` / `thue_nang` / `hang_cam:x` | đặt hàng trước · buôn lậu ngoài cổng · mua chui (chợ đen kín 1, `158`) |
| Chợ `phien_cho` | bày sạp bán · mua của thương nhân phương xa |
| Chợ `doi_kem` | phát chẩn · bán lương giá cao |
| Cổng `cua_gat` / người `truy_na` | xin giấy thông hành · hối lộ lính gác · lẻn qua tường (luật lẻn W3a) · cải trang |
| Nút `thu_hoan` | nhận thưởng tiễu · dựng rào cùng dân · bán thuốc trị vết cào |
| Nút `song` | thuê đò · đánh cá · đãi cát (cùng nghề nơi đó `163`) |
| Nút `suoi_nong` / `han_dam` / `thac` | ngâm suối · ngồi hàn đàm · nén kình dưới thác (`160`) |
| Nút `mo` | làm phu mỏ · mua quặng tận mỏ · dò mạch mới (thân phận / quen người) |
| Nút `dam` | hái lau, bắt ếch · theo dấu thú đầm (`157`) |
| Chính trị `ghet:<bên>` | đưa thư hoà giải · chở hàng vượt cấm vận |
| Chính trị `chuyen_quyen` / phe bất mãn | kiến nghị cùng dân · ủng hộ người tranh ghế (`164` §3.3) |
| Nút `chien_gan` | tòng quân · buôn lương cho quân · đưa dân chạy nạn |
| Nhà lao `co_tu` | thăm tù, nộp đồ · chuộc người · cướp ngục |
| Cổng, nhà dân, trận truyền tống (nơi trống §2) | qua cổng (`159` §3.2) · thăm / ngủ nhờ · dùng trận (phí, quyền theo chủ) |

### 3.6 Chi phí
Cờ nút và cờ chính sách tính **mỗi tháng** một lần cho 19 nơi, giữ trong bộ nhớ; cờ nơi tính khi có người ở nơi đó; cờ người tính lúc mở bảng hoặc lúc NPC chọn. Biểu thức cờ dịch một lần lúc nạp. Nhẹ.

## 4. Chia đợt (thay D0–D4 của `159` ở phần khuôn; mã C0–C3, đổi từ F theo `167` §2 để khỏi trùng `156`)
| Đợt | Nội dung | Đạt khi |
|---|---|---|
| C0 | `159` D0 trên bản thử (đếm chính xác, bỏ 29 hành động giả) + bộ tính cờ (nút, chính sách, địa lý, mùa) + bộ dịch biểu thức | Bảng cờ của 19 nơi đúng với tình hình; không còn nút «chưa có tác dụng» |
| C1 | Chuyển hành động sẵn có sang khuôn dữ liệu (trừ nhóm lõi); lấp 39 nơi trống | Không nơi nào trống; bot không lỗi |
| C2 ✅ 2026-12-23 (`demo/he/tinh_hinh.js`; NPC chọn qua `CN` thay `CHON`) | Danh mục §3.5 cho nút, quán, chợ, cổng, địa lý; NPC dùng qua `CHON` | Cùng một nơi, yên và loạn cho ra danh sách khác nhau, cho cả NPC |
| C3 | Cờ chính trị và chính sách (`164`), nhà lao, chiến gần | Đổi thanh chính sách thì danh sách hành động đổi theo. **Xong 2026-12-23** (`demo/he/lao_cs.js`) trừ: hàng cấm, `ghet`, `chuyen_quyen` (chờ `164` P3), tranh ghế (`164` P4), chiến gần (bước 3.2) |

## 5. Đo
- Số hành động hiện trung bình mỗi nơi theo tình hình (yên / bất ổn / loạn); số nơi trống (mục tiêu 0).
- Phần hành động đổi thế giới có bản NPC (100 %); số lượt NPC dùng hành động theo cờ mỗi năm.
- Bot `?dd=1&bot=7` không lỗi; thời gian một tháng mô phỏng tăng dưới 5 %.

## 6. Rủi ro
- Danh sách nhảy liên tục làm người chơi khó quen: nhóm lõi đứng yên, hành động theo cờ có đánh dấu «mới», tối đa 8.
- Biểu thức cờ viết sai thì hành động chết lặng lẽ: kiểm khi xuất (`x03`), cờ lạ là lỗi.

## 7. Code dự kiến
`demo/he/co.js` (mới): bộ tính cờ nút / chính sách / địa lý / mùa mỗi tháng, cờ nơi khi cần, cờ người khi xét; bộ dịch biểu thức. `hanh_dong_dia_diem.json` + `x03` theo khuôn §3.2; `DD_ACT` đọc dữ liệu (thay `hd_dia_diem.js`). `CHON` đọc cùng danh sách.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Hành động theo cờ dữ liệu;** code cứng chỉ cho nhóm lõi (đi, nghỉ / tĩnh toạ cơ bản, mua bán cơ bản, chiến, xem).
2. **Một ý định, nhiều nhánh** theo cờ trong một bản ghi, không nhân bản hành động.
3. **Tối đa 8** hành động theo cờ hiện mỗi nơi, còn lại sau «Việc khác»; hành động vừa mở có dấu «mới».
4. **Cờ nút / chính sách tính mỗi tháng;** cờ nơi và cờ người tính khi cần.
