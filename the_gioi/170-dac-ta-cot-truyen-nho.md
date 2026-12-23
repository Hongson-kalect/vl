# 170 — Đặc tả bước 8: cốt truyện nhỏ trên thế giới tự hành (2026-12-21)

> **Trạng thái: bản nháp; câu §8 lấy theo đề xuất (người dùng «làm theo đề xuất», ghi `CAN-DUYET-LAI.md`), chờ xem lại. Chưa code, chưa viết lời.** Mọi số **tạm**. Phạm vi: Đại Dực, bản thử `?dd=1`.
> Nguồn đã chốt (tra `tong_hop_thiet_ke/B` §8 theo `167` T11): `41` (cơ duyên: hai loại, **chỉ người chơi gặp**, cấu trúc chuỗi, nhánh quay về), `55` §1–4 (loại trừ thưởng, từ chối, **mô phỏng không kích hoạt sự kiện mới, không tự chọn thay người chơi**, tag ẩn `ky_uc`), `70` §1–2 (sự kiện chỉ thêm lựa chọn, vòng đời, 24 hành động chung), `112` (Thiên Cơ: tuyến riêng người chơi, **tách khỏi thế giới**), `154` §9 câu 1 (sự kiện cũ thành móc đọc trạng thái), `154` §9 câu 3 (trần 3–5 chuyện đáng kể mỗi năm gần người chơi), `153` §1 C.

## 1. Đích
Thế giới tự hành sinh ra **chuyện có đầu có cuối, có người thật**: một hôn ước đổ vỡ, một đệ tử bỏ môn mang sách, hai làng tranh giếng. Chuyện xảy ra **dù người chơi có mặt hay không**; người chơi gặp thì chen vào được, không gặp thì về sau nghe kể và thấy dấu vết. Viết **khuôn** (vai, nhịp, nhánh, hậu quả) một lần, thế giới tự đổ người thật vào.

## 2. Hiện trạng
- **Bản thử có 219 sự kiện** (đo từ `data.js` + `dai_duc.js`): 82 địa phương, 70 việc theo thế lực (nội bộ, nhờ vả, biến cố… phần lớn 1–4 bước, trung bình 3,8 bước), 21 thường, 20 vùng yêu thú, 13 đặc biệt, 11 không lặp (chuỗi viết tay Triều Đình Đại Dực `46`), 2 đỉnh cao. Đều là **việc giao cho người chơi**, người giao chỉ là một chức vụ, không phải NPC cụ thể.
- **Tuyến riêng người chơi** đã có và giữ nguyên: cơ duyên (`41`, chỉ người chơi), Thiên Cơ (`112`, `dan_dat.js`, tách khỏi thế giới), thôn Thanh Hà (`113`, `120`, `121`, lát cắt riêng `demo/thon`).
- **Chưa có:** chuyện mà **NPC cũng đi**, có vai là người thật, hậu quả ghi vào thế giới.

## 3. Thiết kế

### 3.1 Hai dòng chuyện
| Dòng | Ai đi | Hậu quả | Có gì |
|---|---|---|---|
| **Chuyện của thế giới** (mới, ở đây) | NPC và người chơi | ghi vào `S.tgx` và các sổ có sẵn | khuôn §3.3 |
| **Chuyện của người chơi** (giữ) | chỉ người chơi | như đã chốt ở `41`, `112` | cơ duyên, Thiên Cơ, Thanh Hà, chuỗi viết tay C0 |

Hai dòng không trộn: chuyện của người chơi không bị NPC «làm mất»; chuyện của thế giới không chờ người chơi.

### 3.2 Một chuyện là một sự kiện trong khung `154`
Chuyện của thế giới là **mẫu sự kiện loại «chuyện»** trong `su_kien_tg.js`, chung lịch `S.sktg`, chung vòng đời (mầm → công bố → các nhịp → kết → hậu quả). Không có engine riêng.
- **Mầm** từ trạng thái thật: đồng hồ áp lực `154` §3.2, cờ `165` (`hon_loan`, `chien_gan`…), sổ nợ, gia phả (`gia_dinh.js`), bí tịch (K3), thú hoạn (`157`).
- **Ngân sách riêng (tạm):** tối đa 2 chuyện đang mở trong vòng 2 cạnh quanh người chơi, 8–12 chuyện mỗi năm cả Đại Dực; phần lớn kết thúc mà người chơi không thấy. Không tính vào trần 3–5 chuyện đáng kể của `154` (chuyện nhỏ hơn và gần đời thường).

### 3.3 Khuôn chuyện
Một khuôn khai:
- **Vai** (2–4): điều kiện đổ người (thân phận, tính cách, quan hệ với vai khác, nơi ở, nấc). Ví dụ vai «kẻ bỏ môn»: đệ tử cấp 5–6, tính tham hoặc ham võ, đang bất mãn với thế lực.
- **Nhịp** (3–6): mỗi nhịp là một tình huống có danh sách **hành động cho từng vai** (dùng 24 hành động chung của `70` §2 và hành động theo cờ `165`), thời lượng, mức lộ tin.
- **Nhánh:** ở mỗi nhịp, vai là NPC chọn qua `CN` (lợi / hại theo tính cách); vai là người chơi thì **dừng hỏi** (`55` §3); người chơi chen vào như **vai phụ** (giúp một bên, báo tin, hoà giải, đứng ngoài).
- **Hậu quả** chỉ ghi vào các sổ đã có: quan hệ, sổ nợ, gia phả (cưới, đứt, con), danh vọng, chức (`tranh_chuc`), bạc / kho, tin (`tin_lan`), tag ẩn `ky_uc` (`55` §4), cờ tạm (`165`), khu sự kiện (`158`).
- **Dấu vết:** mỗi kết cục để lại ít nhất một thứ người chơi tìm thấy về sau: một tin đồn (cụm lời C08), một người đổi thân phận, một nơi đổi (nhà bỏ trống, mộ mới), một món nợ.

### 3.4 Đổ người
- Chỉ NPC có tên đang sống, ở Đại Dực; **mỗi NPC ở tối đa một chuyện của thế giới cùng lúc**; người chơi tối đa 2.
- NPC được chọn vào vai vẫn **tự cân nhắc có nhận không** (vd người được gả có thể bỏ trốn ngay từ nhịp đầu: đó là một nhánh, không phải lỗi).
- Vai chết hoặc biến mất giữa chừng: nhịp kế chuyển sang nhánh «vắng mặt» do khuôn khai; khuôn nào cũng phải có nhánh này.
- **Mô phỏng không gieo chuyện mới** (`55` §3): bản sao «radio tương lai» chỉ chạy tiếp chuyện đang mở.

### 3.5 Mười hai khuôn đầu cho Đại Dực (tóm tắt, lời viết sau)
| # | Khuôn | Mầm | Vai | Kết cục chính | Cần nền |
|---|---|---|---|---|---|
| 1 | Người lạ đến làng | kẻ bị truy nã hoặc lánh nạn tới nút (sự kiện cũ `nguoi_la`) | người lạ, lý trưởng, kẻ truy | được chứa, bị nộp, lộ là ẩn thế | có |
| 2 | Thú dữ ăn người | thú hoạn `157` | thợ săn, gia đình nạn nhân, người đứng đầu | tiễu được, bỏ làng, treo thưởng | `157` Y3 |
| 3 | Hai làng tranh giếng / ruộng | cạnh kề, mất mùa | hai lý trưởng, người hoà giải | luận võ, kiện quan, đánh nhau, chia | `164` |
| 4 | Mất mùa và lý trưởng | đồng hồ đói, phe bất mãn | lý trưởng, người cầm đầu dân | giảm thuế, kiến nghị, bỏ làng | `164` P4, `155` R2 |
| 5 | Hôn ước hai nhà | hai thế gia thân, con tuổi hợp | hai gia chủ, đôi trẻ, kẻ chen | thành thông gia, bỏ trốn, cướp dâu | `gia_dinh.js` |
| 6 | Đệ tử bỏ môn mang sách | đệ tử bất mãn, sách bản môn (K3) | kẻ bỏ môn, sư phụ, người truy | bị bắt về, bán sách, lập băng (`09`) | K3, `168` |
| 7 | Món nợ tiền trang | NPC vay quá hạn | con nợ, chủ nợ, người bảo lãnh | trả, bỏ trốn, siết nhà | `quy_gia_dinh.js`, `nha_cua.js` |
| 8 | Con trả thù cha | gia phả + sổ nợ người | người con, kẻ thù, người can | trả thù, tha, chết cả hai | `gia_dinh.js`, `tra_dua` |
| 9 | Dịch ở trấn | BD-01 | thầy thuốc, người đứng đầu, buôn dược | tìm được dược, phong toả, dân chạy | `154` E3, `155` |
| 10 | Anh tài hội võ làng | DH-04 có người thắng nấc thấp | anh tài, người tuyển của tông môn, đối thủ | vào tông môn, bị ganh, ở lại làng | `154` E2 |
| 11 | Đoàn hàng mất tích | cướp đường | chủ hàng, tiêu đầu, kẻ cướp | đòi lại, thuê truy, phá sản | W3b |
| 12 | Truyền thừa cao nhân (CD-03) | người hợp tâm tính, nơi ẩn | cao nhân, người được thử, kẻ dòm ngó | nhận truyền thừa, bị thử thua, bị cướp | `16` §3 |

### 3.6 Sự kiện cũ (219) làm gì
- Theo `154` §9 câu 1: **giữ**, chỉ rút khi trạng thái nơi đó hợp, hậu quả ghi vào `S.tgx`.
- Thêm: việc theo thế lực (`noi_bo`, `nho_va`, `bien_co`…) được **gắn người giao thật** (NPC đang giữ chức vụ đó, thay vì chỉ tên chức), để chuyện của thế giới về sau nhắc lại được (người đó nhớ bạn đã giúp).
- Một số sự kiện cũ là **nhịp sẵn có** của khuôn §3.5 (vd `tranh_ruong` → khuôn 3, `nguoi_la` → khuôn 1, `thu_hoang` → khuôn 2): khuôn dùng lại bước và lời của chúng thay vì viết mới.
- 11 chuỗi viết tay Triều Đình Đại Dực (`46`) giữ là chuyện của người chơi; điều kiện mở đọc `S.tgx` (vd «thuế lương nặng» chỉ mở khi thanh thuế của triều đình cao thật).

### 3.7 Lời
- Khuôn (vai, nhịp, nhánh, hậu quả) là **dữ liệu ta viết**; **lời** của từng nhịp giao AI viết như `166`, thêm **cụm C11** với khoá `chuyen.<khuôn>.<nhịp>.<vai>` (lời người kể) và `chuyen.<khuôn>.<kết>.don` (tin đồn sau khi xong). Bản giao việc C11 sinh từ dữ liệu khuôn bằng `x28` khi khuôn chốt (`167` T6).
- Lời dùng biến tên người thật (`{ten_vai}`) và xưng hô tự động (`166` §3.3), không viết tên cứng.

### 3.8 Người chơi thấy gì
- **Gặp tại chỗ:** chuyện đang mở ở nơi mình đứng hiện như hành động theo cờ (`165`): «Nghe chuyện nhà họ Lý», «Ra mặt hoà giải».
- **Nghe kể:** chuyện ở xa và chuyện đã xong tới qua tin đồn, có trễ, có sai (L14).
- **Sổ tay** (`169` §3.5): mục «Chuyện đã nghe», ghi người, nơi, kết cục theo điều đã biết.

## 4. Chia đợt
Mã **TN** (truyện nhỏ). Sau `154` E1 và W5 / W6 theo `167` §4.

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| TN1 | Loại sự kiện «chuyện» trong khung `154`; đổ người; nhánh «vắng mặt»; dấu vết; khuôn 1–3 (chỉ cần nền đã có) | 5 năm: mỗi khuôn chạy ít nhất một lần; không NPC nào ở hai chuyện cùng lúc; mỗi kết cục để lại dấu vết |
| TN2 | Khuôn 4–8 (cần `164`, gia phả, K3, sổ nợ); gắn người giao thật cho việc theo thế lực | Có chuyện người chơi không gặp mà về sau nghe kể đúng kết cục |
| TN3 | Khuôn 9–12 (cần `154` E2–E3, W3b, CD-03) | Có truyền thừa trao cho NPC hoặc người chơi theo tâm tính |
| TN4 | Cụm lời C11 sinh từ khuôn, giao AI viết, bộ kiểm | Mỗi nhịp có lời; bộ kiểm 0 lỗi |

## 5. Đo (bản thử)
- Số chuyện mỗi năm, phần người chơi có mặt, độ dài trung vị (tháng), tỉ lệ từng kết cục mỗi khuôn (không kết cục nào chiếm quá 70 %).
- Số NPC khác nhau từng có vai trong 10 năm (chuyện không xoay quanh vài người).
- Người chơi bot đi khắp Đại Dực 2 năm: số chuyện gặp tại chỗ, số nghe kể.

## 6. Rủi ro
- **Chuyện vô lý vì đổ người sai:** điều kiện vai chặt; NPC tự từ chối vai là lối thoát tự nhiên.
- **Lặp nhàm:** 12 khuôn chạy 8–12 lần mỗi năm sẽ lặp; nhánh theo tính cách và người thật làm khác nhau, và thêm khuôn dần.
- **Lời khối lượng lớn:** giao AI theo C11, giữ khuôn ít nhịp.

## 7. Code dự kiến
- Dữ liệu khuôn: `the_gioi/du_lieu/chuyen_khuon.json` (mới), xuất qua `x01` vào `data_he.js`.
- `su_kien_tg.js` (`154`): thêm loại «chuyện», đổ người, nhánh vắng mặt; hành động vai qua `CHON` / `CN` như mọi sự kiện.
- Tin đồn sau kết cục qua `tin_lan.js`; sổ tay qua `169` §3.5.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Hai dòng:** chuyện của thế giới (NPC đi, ghi vào thế giới, mới) tách với chuyện của người chơi (cơ duyên, Thiên Cơ, Thanh Hà, chuỗi C0: giữ như đã chốt).
2. **Cơ chế:** chuyện là loại sự kiện trong khung `154`; khuôn = vai + nhịp + nhánh + hậu quả; NPC chọn qua `CN`, người chơi được dừng hỏi; mỗi kết cục có dấu vết.
3. **Ngân sách:** 2 chuyện mở gần người chơi, 8–12 mỗi năm cả Đại Dực; ngoài trần 3–5 của `154`.
4. **Mười hai khuôn đầu** như §3.5; khuôn 12 dùng ẩn thế cao nhân của `16` §3 (đang chỉ dùng ở chế độ cốt truyện) làm người truyền thừa ở chế độ thường.
5. **Sự kiện cũ:** giữ; việc theo thế lực gắn người giao thật; một số làm nhịp sẵn có của khuôn.
6. **Lời:** ta viết khuôn, AI viết lời qua cụm C11 sinh từ khuôn.
