# 164 — Làng, trấn, thành là thế lực: chính sách, phe bên trong, đối nội đối ngoại (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp; 4 câu §8 lấy theo đề xuất (người dùng: «Cứ làm theo đề xuất»), ghi ở `CAN-DUYET-LAI.md`; chưa code.** Phạm vi **Đại Dực bản thử `?dd=1`** (19 nơi có người, `162`, `163`). Mọi số **tạm**.
> Người dùng 2026-12-21: «làm chi tiết các hành động thế lực (làng, trấn, thành cũng là thế lực) vì nó trực tiếp liên quan đến người chơi, ưu tiên để tự do theo chính sách của người đứng đầu và các thế lực liên quan bên trong, quan hệ đối nội ngoại».
> Nguồn: `146` §5–6, `147` (W0 quyền: cai quản / chi phối / hiện diện), `148` (W1 dân, an ninh, phồn thịnh, sổ thế lực), `149` (W2 thế lực tự cân nhắc qua `CN`), `152` (W3 phí đường), `155` §3.7 (dân theo nghề, di dân), `156` (nếp, mục tiêu, quan hệ, phụ thuộc), `158` (khu đặc thù), `159` §3.7 (luật nơi đây), `163` §3 (bản sắc 19 nơi); code `tl_quyet.js` (`TLQY`), `so_tl.js` (`STL`), `so_huu.js` (`SHU`), `tranh_chuc.js`, `nhiem_vu.js`.

## 1. Đích
Mỗi nơi có người là **một thế lực có người đứng đầu và chính sách riêng**. Người đứng đầu **tự chọn** chính sách theo tính cách, nếp của nơi đó và sức ép của các phe bên trong; chính sách quyết điều người chơi gặp ngay khi bước vào: phải nộp gì, được làm gì, ai được che chở, nơi này thân ai, ghét ai. Hai làng cạnh nhau có thể khác hẳn nhau, và khác đi theo năm tháng.

## 2. Hiện trạng
| Phần | Đang có | Thiếu |
|---|---|---|
| Ai quyền | W0: **cai quản** (triều đình Đại Dực), **chi phối** (thế lực mang tên nơi / có nút nhà), **hiện diện**. Bản thử: mỗi nơi giữ đúng **một thế lực địa phương** (Nhạn Đài Đảng, Cát Gia Trang, Y Quán Phan, Chu Thị Phong Bình, Lý Thị Kim Đài, Hạnh Lộ Thú Liệp Đội, Cúc Khẩu Bang, Hạc Tuyền Võ Quán…) | |
| Quyết định | W2: thế lực lớn cân nhắc 3 tháng / lần qua `CN` (thuế 3 mức, tuyển, thưởng, tuần tra, giữ người, mở cơ sở, giành điểm, bỏ cứ điểm, cắt chi, vay) | **Thế lực nhỏ (làng) chỉ hành động khi thiếu quỹ**: gần như đứng yên |
| Nơi chốn | W1: dân, an ninh, phồn thịnh, mức kiểm soát; luật nơi đây và bản sắc mới có ở dạng bảng (`159` §3.7, `163` §3) | Không có chính sách đổi được, không có phe bên trong, không có đối ngoại giữa các nơi |

## 3. Thiết kế

### 3.1 Ai đứng đầu
- **Thế lực nơi chốn** = thế lực chi phối của nơi đó (W0). Làng: thế lực địa phương (đảng làng, trang, gia tộc, hội). Trấn: trấn trưởng là người của thế lực địa phương hoặc quan phủ trấn. Thành: thành chủ hoặc quan phủ; kinh đô là triều đình.
- **Người đứng đầu** là NPC thật (bản thử có đủ NPC). Tính cách dùng khi quyết = **60 % nếp nơi đó + 40 % người đứng đầu** (`156` câu 1). Đổi người (chết, bị lật, tranh ghế `tranh_chuc`) là đổi một phần chính sách.
- **Cai quản** (triều đình) đứng trên: thu thuế, ra lệnh trưng người, phạt; nơi chốn có thể nộp đủ, nộp cầm chừng hoặc chống (§3.4).

### 3.2 Chính sách: 6 trục, mỗi trục 3 mức
| Trục | Mức (thấp → cao) | Người chơi gặp |
|---|---|---|
| Thuế, phí | nhẹ · vừa · nặng (có sẵn W2) | giá chợ, phí cổng, phí đò, thuế bán hàng |
| Cửa | mở · kiểm · đóng (người lạ, người có thù, kẻ truy nã) | qua cổng (`159` §3.2): vào thẳng / bị hỏi giấy, khám / bị chặn |
| Võ | cấm đánh trong nơi · đấu có luật (đài, võ quán) · mặc kệ | đánh nhau trong nơi bị phạt / được / không ai can |
| Hàng | tự do · cấm một thứ (độc, binh khí, rượu…) · độc quyền một nhà | bán được gì, mua ở đâu, giá đặc sản |
| Bảo hộ | dựa cai quản · thuê ngoài (tiêu cục, võ quán, Thú Liệp Đội) · dân binh tự vệ | ai đi tiễu thú / phỉ, có việc thuê, thưởng treo |
| Đối ngoại | (xem §3.4) thân · trung · xa với từng bên | thái độ với người của bên kia, đơn hàng, hộ tống |

- **Đổi chính sách** là hành động `CN` của người đứng đầu, **mỗi 6 tháng** một lần (và khi có chuyện lớn: thú hoạn, phỉ, thủ lĩnh mới), mỗi lần đổi **một trục**. Lợi / hại dùng yếu tố có sẵn (tiền, an ninh, đoàn kết, mục tiêu `156`) cộng **hài lòng các phe** (§3.3). Không có chính sách «đúng»: người tham thì thuế nặng, người cẩn trọng thì cửa kiểm, người tự cao thì mặc kệ võ.
- **Ban đầu** lấy từ nếp và bảng `163` §3 (ví dụ Dực Kinh: cửa kiểm, võ cấm, hàng cấm binh khí lộ; Kim Đài: hàng độc quyền mỏ của Lý Thị; Cúc Khẩu: phí đò nặng do Cúc Khẩu Bang).

### 3.3 Phe bên trong (đối nội)
- Mỗi nơi có **2–4 phe tính bằng số**, không thành NPC riêng: (a) **dân theo nghề chính** (`155` §3.7: thợ mỏ, dân chài, nông, thợ thuốc…); (b) **các thế lực có mặt khác** (thương minh, tiêu cục, bang, sơn môn có văn phòng); (c) **người có tên** của nơi đó (phú hộ, bô lão: NPC thật, theo hảo cảm với người đứng đầu).
- Mỗi phe có **hài lòng 0–100**, đổi theo chính sách (dân ghét thuế nặng và cửa đóng; thương nhân ghét cấm hàng, thích độc quyền nếu là nhà được độc quyền; bang thích mặc kệ võ…) và theo chuyện (thú hoạn, cướp, mất mùa).
- **Phe bất mãn sinh áp lực, không phải cổng:** thành yếu tố hại trong `CN` của người đứng đầu. Bất mãn kéo dài sinh sự kiện qua khung `154`: **kiến nghị**, **đình công / bỏ làng** (di dân `155`), **ủng hộ người khác tranh ghế** (`tranh_chuc`), **mời thế lực ngoài vào** (đổi chi phối: bản rút gọn trước, đầy đủ ở W5).
- Người đứng đầu chuyên quyền có thể mặc kệ phe; hậu quả tự nổi lên, không có luật cấm.

### 3.4 Đối ngoại
- **Với nơi kề** (láng giềng trên đồ thị): điểm quan hệ = `TLQ` của hai thế lực nơi chốn + **tranh chấp chung** (cùng sông, cùng mỏ, cùng bãi săn, `163` §3) + **giao thương** (đặc sản bên này là thứ bên kia thiếu, `163` §3). Hành động: giao hảo (cam kết không chặn hàng, giảm phí cho nhau), đổi hàng định kỳ, **cùng tuần tra** cạnh chung (an ninh cạnh `159` §3.8), tranh chấp (kiện lên cai quản, hoặc xô xát nhỏ CT-02 của `154`), cấm vận (đóng cửa với người bên kia).
- **Với thế lực lớn** (sơn môn, thương minh, tiêu cục, thế gia): nương tựa → **phụ thuộc có cống nạp** (`156` §3.7); thuê bảo hộ; nhường độc quyền đổi lấy tiền.
- **Với cai quản:** nộp đủ / nộp cầm chừng (giấu dân) / xin giảm / chống lệnh; triều đình cân nhắc phạt, cử quan, thay người đứng đầu (`CN` của triều đình). Kinh đô là chính cai quản.
- Ví dụ sẵn có trong bản thử: Thanh Lý (quặng) – Hà Bình Lò Đúc (cần quặng) giao thương hoặc bị ép giá; Cúc Khẩu Bang thu tiền đò của cả Hà Bình Giang; Lạc Nhạn có bốn bên giành bến.

### 3.5 Người chơi
- **Gặp:** cổng, giá, luật võ, việc làm thuê, bảng nhiệm vụ của nơi đó (tiễu thú, hộ tống, đòi nợ làng bên, gác cạnh chung: nối `nhiem_vu.js`), thái độ với người lạ / người có danh / người của bên bị ghét.
- **Tác động:** làm việc cho một phe (hài lòng phe đó lên), vận động hoặc hối lộ người đứng đầu (`cg_hoi_lo`), ủng hộ người tranh ghế, nhận làm khách khanh bảo hộ, làm cầu nối giao hảo hai nơi. Về sau (W6): làm người đứng đầu một nơi.
- **Thấy:** thẻ «Nơi này»: người đứng đầu, chính sách **theo điều đã biết** (nghe đồn trước, tới rồi mới chắc), phe nào đang bất mãn (khi quen người), cáo thị khi đổi chính sách.

### 3.6 NPC cùng luật
NPC chịu đúng chính sách đó: kẻ truy nã tránh nơi cửa kiểm, thương nhân về nơi hàng tự do / thuế nhẹ, dân bỏ nơi thuế nặng mà an ninh thấp (`155`), võ giả hiếu chiến tìm nơi mặc kệ võ. Đây là cách chính sách «trả lời» người đứng đầu qua dân số và thu.

### 3.7 Chi phí mô phỏng
19 nơi × 1 lần cân nhắc / 6 tháng + 2–4 số hài lòng mỗi nơi: rất nhẹ.

## 4. Chia đợt
| Đợt | Nội dung | Đạt khi |
|---|---|---|
| P1 | Dữ liệu: chính sách ban đầu 19 nơi (từ nếp + `163` §3), phe bên trong (nghề + thế lực có mặt + người có tên) | Mỗi nơi có 6 trục và 2–4 phe; không hai làng kề nhau giống hệt |
| P2 | Code: thế lực nơi chốn cân nhắc 6 tháng / lần; trục thuế, cửa, võ; hài lòng phe; thẻ «Nơi này» | 10 năm: có nơi đổi chính sách, có phe bất mãn; người chơi thấy cổng / giá / luật khác nhau giữa các nơi |
| P3 | Trục hàng, bảo hộ; đối ngoại láng giềng và cai quản; phụ thuộc có cống (`156` §3.7) | Có cặp nơi giao hảo, có cặp tranh chấp; có nơi nộp cầm chừng bị phạt |
| P4 | Sự kiện từ bất mãn qua `154`: kiến nghị, bỏ làng, tranh ghế, mời thế lực ngoài | Có người đứng đầu bị thay sau bất mãn kéo dài; không nơi nào sụp chỉ vì một lần đổi |

## 5. Đo (bản thử, 30 năm)
- Số lần đổi chính sách mỗi nơi; phân bố mức mỗi trục (không dồn hết về một kiểu).
- Số sự kiện bất mãn; số lần thay người đứng đầu; dân di theo chính sách.
- Chênh giá / thuế / luật giữa các nơi người chơi gặp trong một năm.

## 6. Rủi ro
- Chính sách đổi quá dày làm người chơi rối: một trục / lần, 6 tháng / lần, báo bằng cáo thị.
- Nơi bị bỏ mặc chuyên quyền rồi sụp dây chuyền: giữ trần sự kiện `154`, không đổi chủ thật trước W5.

## 7. Code dự kiến
`tl_quyet.js`: hành động `tl_cs_<trục>` đăng ký qua `CN` (yếu tố mới «hài lòng phe» đăng ký một lần trong `cn_danh_muc.js`); sổ `S.tgx.tl[k].cs` (6 trục) và `S.tgx.nut[id].phe` (hài lòng); cổng / giá / luật đọc chính sách (`cong_chan.js`, `gia_vat.js`, `duong.js`); thẻ «Nơi này» trong UI nút.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Làng cân nhắc định kỳ:** thế lực nơi chốn ở Đại Dực cân nhắc 6 tháng / lần (trước đây chỉ khi thiếu quỹ).
2. **Chính sách:** 6 trục × 3 mức như §3.2.
3. **Phe bên trong:** 2–4 phe tính bằng số mỗi nơi, không thành NPC riêng (trừ người có tên vốn là NPC).
4. **Người chơi làm người đứng đầu:** để W6.
