# Tab 1 / Tab 2 của địa điểm + hành động: đối chiếu dữ liệu đã có với gợi ý ChatGPT — 2026-12-02

> **[GHI CHÉP + ĐÁNH GIÁ, chưa duyệt, chưa động code].** Nguồn đọc: `location-gpt.txt`, `wuxia_action_catalog_by_location.md`, `wuxia_location_actions_design.md` (thư mục Downloads) so với `the_gioi/57, 59–65, 67`, `du_lieu/{ban_do,khuon_dia_diem,dia_diem_khu,hanh_dong}.json`, `demo/demo.js` (`DD_ACT`), `demo/anh_nen/{trong,vat.json}`. Gắn với luồng mới `KE-HOACH-LUONG-MOI.md` bước 1, 3, 4.

## 0. Kết luận ngắn
1. **Phần lớn ý bạn đã có nền trong dữ liệu.** Hai tầng "nút lớn → đồ thị địa điểm con" (59), 44 loại địa điểm / 9 khuôn, quyền vào, hub (phố chính), cảnh nền từng loại (44 ảnh), vật tương tác (`vat.json`). Tab 1 / Tab 2 gần như là cách **hiển thị lại** dữ liệu này, không phải cơ chế mới. Phần mới thật là: **ô đất (slot) thế lực có trần**, **bản đồ hub ghép từ ô đất + icon**, **hành động chuyển thành dữ liệu**.
2. **ChatGPT đúng ở khung, lẫn ở cấp.** Nó xếp tửu lâu / y quán / tiệm rèn ngang với trấn, làng ("20 loại Node"). Trong dự án đó là **địa điểm con**. Lấy khung + danh sách ý, bỏ cách phân cấp. Số "124 Node / 5 quốc gia" của nó **không khớp** dự án (48 nút gốc, 187 khu, 7 nước).
3. **Điểm đáng lấy nhất:** (a) tách *điều kiện mở khóa* khỏi *điều kiện thực hiện* + 4 trạng thái hành động; (b) mẫu đặc tả hành động; (c) vài loại địa điểm còn thiếu (tửu lâu, đấu trường…); (d) hành động đưa ra file dữ liệu.
4. **Rủi ro lớn nhất:** `DD_ACT` đang viết cứng 13 hành động theo regex tên địa điểm. Nhân lên cho toàn Đại Dực sẽ không giữ nổi → bước 3 nên làm bảng hành động dạng dữ liệu (§5).

## 1. Hiện có (số đo từ `dia_diem_khu.json`)
| Khuôn | Số khu | TB địa điểm/khu | TB văn phòng thế lực/khu (max) | Địa điểm đặc thù (viết tay) |
|---|---|---|---|---|
| trung_tam (kinh đô…) | 7 | 33,0 | 11,7 (14) | 35 |
| thanh | 15 | 22,5 | 6,1 (9) | 21 |
| the_gia | 10 | 20,3 | 5,1 (9) | 57 |
| tong_mon | 12 | 24,8 | 4,3 (7) | 83 |
| can_cu / hac_thi / cam_dia | 3 / 2 / 5 | 18,7 / 11,0 / 15,4 | 6,3 / 2,5 / 6,6 | 18 / 6 / 17 |
| tran | 41 | 14,6 | 2,0 (2) | 41 |
| thon | 92 | 7,6 | 1,5 (2) | 0 |

- Địa điểm con: 44 loại / 7 nhóm (dịch vụ, chính quyền, thế lực nội bộ, tu luyện, chế tác, di chuyển, hoang dã). Mỗi địa điểm có chức năng, NPC quầy, **quyền vào** (công khai / thù hận ≤ n / cảnh giới / thành viên / chức vụ / trả phí / quen biết), giờ đi từ hub.
- Khuôn có `xac_suat` (cốt lõi = 1, còn lại 0,5–0,9) → đã phân ra "chắc chắn có" và "có thể có".
- Địa điểm **ẩn / lộ**: 60 (lộ theo giai đoạn, ngoài bản đồ), `S.dd_lo` trong demo, "Mua tin" lộ nơi kín. Người chơi và NPC dùng chung luật độ quen (29 §5.7).
- Hành động tại địa điểm (65, `DD_ACT`): 13 loại — chữa thương, nghỉ, mua thuốc, mua tin, nghe giảng, tu luyện, đấu tập, làm việc vặt, nộp phạt, xin gia nhập, thuê lò, hái thuốc / săn, thám hiểm. Mỗi hành động chọn nơi bằng **regex trên id**. Ngoài ra `hanh_dong.json` có 15 hành động NPC (tag + công thức) — hệ khác, dành cho mô phỏng.
- Hình: 44 ảnh cảnh bên trong (`anh_nen/trong`), 1 ảnh `hub.webp` cho mọi phố chính, `vat.json` đặt vật bấm được theo loại cảnh (đã có trường `tab` cho cảnh có ≥ 2 nhóm hành động).

## 2. Ý của bạn ↔ hiện có
| Ý bạn | Hiện có | Nhận xét |
|---|---|---|
| Tab 1 = bản đồ cố định | Địa điểm khuôn `xac_suat = 1` + hub | Khớp. Tab 1 = cốt lõi của khuôn + ô thế lực |
| Ô trống cho thế lực (trấn ~4, thành ~6, tông môn / thế lực khác ~2) | `van_phong_the_luc` tối đa 8/khu; thực tế trấn 2,0, thành 6,1, tông môn 4,3, kinh đô 11,7 | Trần **mới**. Thành = 6 khớp trung bình; trấn 4 gấp đôi hiện có; tông môn 2 thấp hơn hiện có (max 7); kinh đô 14 vượt xa → cần quy tắc dư |
| Thay ảnh mở rộng bằng nền ô đất + icon | 1 ảnh `hub.webp` chung + 44 ảnh cảnh trong | Đổi **hub** thành ghép layout; 44 cảnh trong **giữ** (là nội cảnh khi bước vào) |
| Chi tiết đường / cây / đá để ghép layout | chưa có | Mới; làm ở lớp nền (§4) |
| Tab 2 = ngoại vi / optional / sự kiện / có điều kiện | `xac_suat < 1`, `bai_ngoai`, `vung_sau`, `di_tich`, địa điểm ẩn (60), khóa theo quyền vào | Khớp. Chỉ cần thêm thuộc tính `tab` |
| Hành động 2 loại, không chia tab | `DD_ACT` một danh sách phẳng; `vat.json` có `tab` | Khớp với 2 nhóm hiển thị (§5). Nên bỏ `tab` trong `vat.json` hoặc ép về 2 nhóm |

**Điểm lệch cần bạn xem:** lần trước bạn nói "5 cố định + 4 lô đất động". Lần này "trấn ~4, thành ~6, tông môn ~2" — mình hiểu là **số ô thế lực**, cộng thêm các ô cố định theo khuôn. Cần xác nhận (câu hỏi 1).

## 3. So với 3 file ChatGPT
### 3.1 Dùng được
| Gợi ý | Đánh giá | Cách dùng |
|---|---|---|
| Phân cấp Region → Node → Sub-scene → Object | Trùng hệ ta (nước → nút/khu → địa điểm con → NPC) | Giữ, không cần đổi |
| Fog 4 trạng thái Unknown/Rumored/Discovered/Visited, theo node | Trùng ý bạn | Bước 2. Địa điểm Tab 2 dùng cùng 4 trạng thái |
| `discovered` ≠ `unlocked` | **Tốt**. Ta đang gộp "đã lộ" (`dd_lo`) với "vào được" (quyền vào) | Tách rõ hai cờ trong dữ liệu địa điểm |
| Hành động 4 trạng thái Available / Locked / Hidden / Unavailable | **Tốt**; hiện demo chỉ ẩn hoặc hiện | UI: Available = bấm được; Locked = xám + nói thiếu gì; Hidden = không hiện; Unavailable = xám "vắng mặt / đóng cửa" |
| Tách `unlockConditions` (biết) và `executeConditions` (làm ngay) | **Tốt**, giải quyết "biết chỗ nhưng chưa làm được" | Mỗi hành động có 2 điều kiện (§5) |
| Mẫu đặc tả hành động (ID, nơi, nhóm, điều kiện, chi phí, kết quả, hậu quả, rủi ro, lặp lại, phản ứng NPC) | Tốt, gần giống `hanh_dong.json` NPC nhưng cho địa điểm | Lấy làm schema bảng hành động địa điểm |
| Biến thể theo quy mô / địa lý / kinh tế / an ninh / thế lực / đặc sản | Đã có một phần: khuôn (quy mô), `overlay` (cảng, ốc đảo), `ten_theo_nuoc`, `dia_tang` | Thêm overlay còn thiếu khi cần (mỏ, vô pháp). Trạng thái thế giới (chiến tranh, dịch) làm ở bước 5 |
| "Chỉ làm chiều sâu ở vài địa điểm mẫu rồi tái sử dụng" | Hợp quy tắc dự án | Bước 3 làm sâu 1 thôn + 1 trấn + 1 thành + 1 tông môn |
| Hành động phải có hậu quả, giới hạn lặp, không khai thác vô hạn | Hợp (65 đã "mỗi ngày một lần", trần 5%) | Thêm trường `lap` bắt buộc |

### 3.2 Không dùng / dùng khác
- **"20 loại Node"** gồm khách điếm, tửu lâu, y quán, tiệm rèn, chợ, quan phủ… → ở ta là **địa điểm con trong khuôn**, không phải nút bản đồ. Không đưa vào bước 1.
- **Làng Tab Cơ bản 8 địa điểm** (nhà trưởng thôn, khu đất trống, thầy lang, tiệm rèn, quán, khu dân cư, cổng, ruộng): ta cố ý để thôn ít (core 3: quán trọ, nhà trưởng thôn, bãi ngoài; 62 §4.3 "tránh quá nhiều điểm nhỏ"). Giữ ít; y quán / tiệm rèn thôn chỉ khi `xac_suat` trúng.
- **Nhà riêng NPC A, NPC B** làm địa điểm riêng: nhiều, ít giá trị. Gợi ý trả lời "câu chốt 3" của ChatGPT: dùng **một mẫu "nhà dân" có chủ sở hữu**, chỉ lộ khi có việc.
- **Sự kiện đặt trong danh sách địa điểm** ("Sự kiện bão / Cướp biển…") → để ở hệ sự kiện (bước 8), không phải địa điểm.
- **Hành động xã hội** (thuyết phục, đe dọa, hối lộ, khiêu khích, nghe lén, theo dõi…) đang thuộc hệ NPC / quan hệ (80, 82), không phải hành động của địa điểm. Không nhân bản vào bảng địa điểm.

### 3.3 Loại địa điểm ChatGPT có mà ta chưa có / chưa rõ
| Loại | Đề xuất | Lý do |
|---|---|---|
| **Tửu lâu / trà lâu** | ✅ thêm: trấn 0,6, thành 0,9, kinh đô 1 | Hiện `quan_tro` gộp ăn nghỉ; thiếu chỗ nghe tin / mời NPC. Dùng được cơ chế "Mua tin" + hảo cảm có sẵn, không cơ chế mới |
| **Đấu trường / lôi đài** | ✅ thêm (thành, kinh đô; một số tông môn đã có `luan_kiem`) | Gắn "Đấu tập / thách đấu" (đã có `ddTranThu`) + danh vọng |
| **Chợ đen nhỏ** | ✅ như địa điểm **ẩn** trong thành / kinh đô, lộ bằng "Mua tin" | Hiện chỉ 2 khu `hac_thi`. Dùng cơ chế ẩn / lộ có sẵn |
| Thương hội / tiêu cục / võ quán / bang phái / quan phủ | Không thêm loại; xử ở **bước 4** (cảnh con theo lĩnh vực thế lực, 62 §2, 64) | Đã là văn phòng / chi nhánh thế lực |
| **Sòng bạc** | ⏸ §6 "Để sau" | Cần cơ chế cược + nợ mới |
| **Nhà riêng người chơi / thuê nhà / mua đất** | ⏸ §6 | Cơ chế mới (ô đất trống có thể mua là ý hay — gắn với ô trống bạn nêu, nhưng chưa có trong thiết kế) |
| Học viện, doanh trại, nông trại, miếu chùa, nghĩa địa | Đã có tương đương (`cong_phap_cac`/`tang_kinh_cac`, doanh C0, `duoc_vien`, `mieu_hoang`/Phật môn, di tích) | Không thêm |
| Trạm dịch, bến đò | Có `ben_tau`, cạnh bản đồ | Không thêm |
| Trại tị nạn, thôn chài, đảo nhỏ, khu ổ cướp, khu du mục | Đã có `can_cu`, `cang`, `cam_dia` tương đương | Không thêm; chỉ thêm khi bản đồ cần |

## 4. Layout Tab 1: ô đất + icon
**Mô hình đề xuất** (cần bạn duyệt):
- Mỗi **khuôn × kiểu địa hình** có một **bản nền** (đường, cây, đá, nước) kèm danh sách **tọa độ ô đất** (JSON). Nền vẽ một lần cho mỗi bộ, không vẽ cho từng khu.
- **Ô cố định** (theo khuôn, `xac_suat = 1`) có vị trí quy định. **Ô thế lực** là các ô còn lại, đánh số, điền theo độ ưu tiên thế lực (có thể bỏ trống → hiện "đất trống").
- Icon địa điểm dùng bộ **44 loại** đã có hình (`anh_nen/nut`, `anh_nen/trong`); lớp trang trí (cây, đá) sinh theo hạt khu để mỗi nơi hơi khác nhau mà vẫn tái dùng nền.
- Khi bước vào một địa điểm thì mở **cảnh trong** (44 ảnh + `vat.json`) như hiện nay. Hub chỉ thay bằng bản đồ ghép.

**Đánh giá trần ô thế lực** (so với số đo §1):
- Thành 6: khớp.
- Trấn 4: dư (hiện 2,0, max 2) → ô thừa hiện "đất trống"; chỗ này mở được ý "thế lực sau này xây thêm" nhưng chưa có trong thiết kế.
- Tông môn 2: thấp hơn hiện có (TB 4,3, max 7; Hạo Nhạc 32 địa điểm vì có Huyền Cực Tông). Nên: ô tông môn cho **thế lực chủ + 1**, phần dư vào **Tab 2** (đây cũng trả lời 64 §4.2 "Hạo Nhạc quá đông").
- Kinh đô (`trung_tam`) 11,7 / max 14 (C0 có văn phòng khắp nơi, 59 §5.1): bạn chưa nói trần. Gợi ý ô thế lực 8, phần dư vào Tab 2.
- **Quy tắc dư:** thế lực không có ô → vào Tab 2 mục "Văn phòng thế lực", không mất. Thế lực nào có ô: ưu tiên thế lực chủ khu, rồi theo cấp C (C0 → C4) hoặc độ mạnh tại khu (cần chốt, câu hỏi 3).

**Rủi ro thẩm mỹ:** icon đặt trên ô đất dễ phẳng. Giảm bằng: icon có bóng + cấp công trình theo cấp cơ sở (`cap_co_so_toi_da` 1–3 đã có), ô trống có hình riêng. Nền đã có pipeline tạo ảnh (ComfyUI + trang chọn ảnh t232) nên chi phí chấp nhận được; nên thử **một khuôn (trấn) trước** để thấy chất lượng rồi mới nhân.

## 5. Hành động tại địa điểm
**2 nhóm hiển thị** (theo ý bạn, không tab):
- **Cơ bản** — luôn có tại loại địa điểm đó (chữa thương ở y quán, nghỉ ở quán trọ…).
- **Có điều kiện** — gộp "có điều kiện / thời gian / sự kiện / bí mật" của ChatGPT. Phân biệt bằng thuộc tính `nguon_mo` (điều kiện | thời gian | sự kiện | bí mật), không bằng nhóm riêng.

**Dữ liệu thay cho regex** (`the_gioi/du_lieu/hanh_dong_dia_diem.json` → xuất ra `demo/data_dd_act.js` như cách `data_he.js`):
`id, ten, loai_dia_diem[] (hoặc tag), nhom (co_ban|dieu_kien), nguon_mo, mo_khoa[] (biết), thuc_hien[] (làm ngay), chi_phi {bac,gio,the_luc,noi_luc}, ket_qua, hau_qua, rui_ro, lap (ngay|chu_ky|mot_lan|khong_gioi_han), phan_ung_npc`.
Điều kiện là mảng AND, phần OR thêm khi thật cần (không làm DSL lớn trước).

**Đối chiếu 13 hành động hiện có với catalog ChatGPT:**
- *Đã có, chỉ chuyển sang dữ liệu:* chữa thương, nghỉ, mua, mua tin, nghe giảng, tu luyện, đấu tập, làm việc vặt, nộp phạt, xin gia nhập, thuê lò, hái / săn, thám hiểm.
- *Rẻ, dùng cơ chế sẵn có (nên thêm vào bước 3):* ăn uống / uống trà (hảo cảm, tin phiếm — tửu lâu), bán nguyên liệu (thương hội, phường thị), nhận / nộp nhiệm vụ (đã có `nhiem_vu.js`, chỉ nối vào địa điểm), thăm tù + nộp tiền (nhà lao ↔ treo thưởng 37), tố cáo / xem truy nã (nha môn ↔ truy nã sẵn), khiêu chiến chủ quán (võ quán, theo danh vọng), thẩm định / sửa trang bị (tiệm rèn ↔ `che_tac.js`).
- *Cần cơ chế mới → ghi §6, không làm bây giờ:* đột nhập / nghe lén / theo dõi (ẩn thân), đấu giá (thường + ngầm), đặt cược, đầu tư / đại lý, thuê nhà / mua đất, thuê thuyền riêng / hàng lậu, hộ tống thật (tiêu cục chạy tuyến — bước 7), vượt ngục, giải cứu, gửi đồ ký kho.
- *Bỏ:* mọi hành động chỉ "tăng số", "quan sát", "hỏi đường" — gộp vào hành động có sẵn hoặc vào mô tả địa điểm (ChatGPT cũng cảnh báo tránh mỗi tương tác nhỏ thành một nút, §10).

## 6. Gắn vào luồng mới
| Bước | Việc rút ra từ ghi chép này |
|---|---|
| **1 World Map & Node** | Schema địa điểm thêm: `tab` (1 hoặc 2), `o` (số ô nếu Tab 1), `khuon`, `bien_the_dia_hinh`, cờ `da_lo` / `vao_duoc` tách riêng. Bước 1 chỉ cần dữ liệu, chưa vẽ |
| **2 Fog** | Địa điểm Tab 2 dùng cùng 4 trạng thái fog |
| **3 Location UI** | Bản đồ hub ghép (§4) + Tab 2 danh sách + hành động 2 nhóm + bảng hành động dữ liệu (§5) + 3 loại địa điểm thêm (tửu lâu, đấu trường, chợ đen ẩn) |
| **4 Faction scenes** | Quy tắc ô thế lực + dư vào Tab 2 (§4); lĩnh vực thế lực quyết hành động nội cảnh |
| **5–8** | Trạng thái thế giới đóng cửa / mở địa điểm; hành động cần ẩn thân / đấu giá / hộ tống thật |

## 7. Cần bạn chốt (đặt số tạm vào `CF` ghi "tạm" nếu chưa trả lời)
1. **Ô thế lực:** "trấn ~4, thành ~6, tông môn ~2" là số ô **chỉ cho thế lực**, cộng thêm các ô cố định theo khuôn? Hay là tổng ô trên Tab 1? Kinh đô và thế gia bao nhiêu (đề xuất 8 và 3)?
2. **Số ô cố định** mỗi khuôn: lấy theo `xac_suat = 1` hiện có (thôn 3, trấn ~6 gồm cổng + bãi ngoài), hay đúng 5 như bạn nói trước? Cổng và bãi ngoài có tính là ô không (đề xuất: cổng = lối ra, bãi ngoài → Tab 2)?
3. **Thế lực nào được ô** khi nhiều hơn số ô (chủ khu → cấp C → độ mạnh tại khu)?
4. **Ô trống có ý nghĩa gameplay** (người chơi / thế lực xây thêm) hay chỉ trang trí? Nếu có → ghi §6 "Để sau".
5. Duyệt 3 loại địa điểm thêm (tửu lâu, đấu trường, chợ đen ẩn) và danh sách hành động "rẻ" ở §5.
6. Bản hub ghép: thử một khuôn (đề xuất **trấn**) trước.

## 8. Ghi vào §6 "Để sau" (ý mới, chưa có trong thiết kế)
Sòng bạc + nợ; đột nhập / nghe lén / theo dõi; đấu giá; đặt cược; đầu tư / đại lý thương hội; thuê nhà / mua đất ô trống; thuê thuyền riêng / hàng lậu; vượt ngục / giải cứu; gửi đồ ký kho; nhà riêng NPC có định danh riêng; phòng khách điếm hạng sang đổi chất lượng nghỉ (đã có ý trong 65 nhưng chưa làm).

---
# 9. Người dùng chốt 2026-12-02 + bảng khuôn đề xuất (chờ duyệt)

## 9.1 Đã chốt (trả lời §7 câu 1–2)
1. Số ô thế lực (trấn 4, thành 6, tông môn 2) là **ô riêng cho thế lực, cộng thêm ô cố định** → tổng ô Tab 1 = cố định + ô thế lực. Áp dụng luôn đề xuất: **kinh đô 8, thế gia 3**.
2. **Lối ra (cổng) không phải ô**; **bãi ngoài / vùng hái săn sang Tab 2** (đề xuất §7 câu 2 được nhận).
3. **Mỗi loại nút có số ô cố định khác nhau**, tham khảo 3 file ChatGPT; bổ sung nhiều địa điểm bên trong. Không còn "5 cố định" chung.
4. **Làng phải đủ chỗ cho người chơi luyện võ ở bãi đất** (core 3 là quá ít).
Còn mở: §7 câu 3 (thế lực nào được ô khi dư), câu 4 (ô trống có gameplay không), câu 5 (3 loại địa điểm thêm), câu 6 (thử hub ghép ở khuôn trấn).

## 9.2 Phát hiện khi tra bãi luyện võ ở làng
- Hành động "Luyện võ, học hỏi" của người chơi đã có (`sinh_hoat.js` `hoc_vo`; `hanh_dong.json`): cần **kĩ năng chú tâm** + `coAct('tap')` (bãi tập) hoặc thầy giảng. Chú tâm xin bí kíp ở nhà trưởng thôn / võ quán.
- Demo **đã chèn tạm** `bai_tap` "Bãi tập võ — sân đất trống của làng" vào khuôn thôn lúc chạy (`sinh_hoat.js:37`), nhưng **dữ liệu khuôn (`khuon_dia_diem.json`) chưa có**, và loại gốc `bai_tap` có `quyen_vao: thanh_vien` (đúng với tông môn, sai với làng).
- → Đề xuất: thêm loại **`bai_dat` "Bãi đất luyện võ"**, `quyen_vao: cong_khai`, NPC quầy: người dạy võ làng (nếu có) hoặc không; nằm Tab 1 của thôn / trấn, thay bản chèn tạm. `bai_tap` (thành viên) giữ cho tông môn / thế gia / căn cứ. Hành động nối `tap`/`dau`. Không cần cơ chế mới.

## 9.3 Loại địa điểm thêm (vào 44 loại; tổng nhóm thêm ~9)
| id đề xuất | Tên | Nhóm | Ghi chú |
|---|---|---|---|
| `bai_dat` | Bãi đất luyện võ (công khai) | tu | §9.2 |
| `tuu_lau` | Tửu lâu / trà lâu | dv | nghe tin, giao du, mời ăn |
| `dau_truong` | Đấu trường / lôi đài | tu | thách đấu + danh vọng |
| `cho_den_an` | Chợ đen nhỏ (ẩn) | dv | lộ bằng "Mua tin"; `hac_thi` giữ cho khu riêng |
| `mieu` | Miếu / đền | dv | tĩnh tâm, tin, cơ duyên; Tab 2 |
| `nha_dan` | Nhà dân có chủ | dv | một mẫu dùng chung cho "nhà riêng NPC", lộ khi có việc; Tab 2 |
| `nghia_dia` | Nghĩa địa / mộ địa | hd | Tab 2, cơ duyên |
| `ruong_vuon` | Ruộng / vườn thuốc | ct | Tab 2 (thôn nông nghiệp; nối hái thuốc) |
| `ben_nuoc` | Bến nước / bờ sông | dc | Tab 2, theo địa hình (ven sông) |
"Khu dân cư" (ChatGPT cho mọi nút) **không là địa điểm**: là nền trang trí, NPC thường gặp ở phố chính.

## 9.4 Bảng khuôn đề xuất: ô Tab 1 (cố định + ô thế lực) và gợi ý Tab 2
Ô cố định = địa điểm xác suất 1 (theo vùng / khuôn), có vị trí trên nền. Số ô tổng là để nền vẽ vừa (≈ 6–15); ngoài số này chuyển sang Tab 2.
| Khuôn | Ô cố định (Tab 1) | Ô thế lực | Tổng | Tab 2 (gợi ý, đa số `xac_suat < 1` hoặc ẩn / sự kiện) |
|---|---|---|---|---|
| **thon** (92) | nhà trưởng thôn, quán trọ, **bãi đất luyện võ**, nhà thuốc (thầy lang), sạp chợ | 1 (tạm) | 6 | bãi ngoài (hái / săn), tiệm rèn nhỏ, mỏ nhỏ, ruộng / vườn thuốc, bến nước, miếu hoang, hang, nhà ẩn sĩ, nhà phú hộ, điểm thu thập, ổ thú |
| **tran** (41) | nha môn (+bảng nhiệm vụ), phường thị, quán trọ, tửu lâu, y quán, tiệm rèn, võ quán nhỏ / bãi luyện | 4 | 11 | nhà lao (.6), điểm nhiệm vụ riêng, tiệm cầm đồ / đồ cổ / sách, kho, chợ đêm, chợ đen ẩn, nhà võ sư / thương nhân, miếu, sân luyện ngoại trấn, đường hầm, bãi ngoài |
| **thanh** (15) | khu hành chính (nha môn), khu chợ, khách điếm lớn, tửu lâu, y quán lớn, tiệm rèn / thủ công, võ quán, điểm nhiệm vụ, dược các, công pháp các | 6 | 16 | nhà lao, Trân Bảo Các, xưởng chế tác, đấu trường, chợ đen ẩn, đấu giá ngầm, thư viện, nhà thế gia, khu ổ chuột, nghĩa địa, bến cảng (nếu ven nước, có thể lên Tab 1) |
| **trung_tam** (7) | như thành + Trân Bảo Các, xưởng chế tác, nhà lao | 8 | ~20 | hoàng cung / phủ vương (đặc thù ◐), Chiếu Ngục, đấu trường, đấu giá, mật đạo, khu nhà giàu, học viện, đại hội võ lâm, lễ hội |
| **tong_mon** (12) | sơn môn, đại điện (điện chính), diễn võ trường, nơi tu luyện, tàng kinh các, y đường, nhiệm vụ đường, khu đệ tử, nhà ăn | 2 | 11 | kho vật tư, xưởng, hậu sơn, nội môn, chân truyền viện, trưởng lão viện, tổ sư đường, luyện đan / luyện khí / trận pháp, giới luật đường, cấm địa, động phủ, địa điểm đặc thù (83 đã có), văn phòng thế lực khác (dư) |
| **the_gia** (10) | cổng, chính đường (đại sảnh), võ đường, khu nhà ở, phòng khách (quán trọ), kho, từ đường | 3 | 10 | dược viên, xưởng, thư phòng gia chủ, nội viện, tàng thư, mộ tổ, địa lao, mật đạo, điền trang, phòng nghị sự kín, nhà thông gia |
| **can_cu** (3) | sảnh chính, bãi tập, kho vật tư, khu thành viên | 2 | 6 | nhà lao, hầm trú, đường hàng lậu, cứ điểm phụ, quán |
| **hac_thi** (2) | quầy hắc thị, quán trọ, cửa vào ẩn | 2 | 5 | sảnh, kho, nhà lao, phòng giám định |
| **cam_dia** (5) | vùng ngoài, bãi nghỉ, lối vào | 0 | 3 | vùng sâu, di tích, ổ thú, điểm thu thập, hang, thác, điểm phục kích (hầu hết Tab 2 / ẩn) |
Cảng / ốc đảo (overlay): thêm `ben_tau` / `gieng_nuoc` vào Tab 1 như hiện nay.

**Đối chiếu số đo §1:** thôn hiện core 3 → 5 (+1 ô thế lực); trấn core 6 (có cổng, bãi ngoài) → 7 cố định (bỏ hai thứ đó, thêm tửu lâu + y quán / tiệm rèn lên 1); thành 11 cố định hiện có (có cổng, bãi ngoài, nhà lao) → 10 cố định; số ô tổng ≤ 20 để nền không quá tải (ChatGPT cũng hỏi "có giới hạn số địa điểm cơ bản không" — đề xuất giới hạn cứng **20 ô Tab 1**).

## 9.5 Hệ quả cho dữ liệu / việc kế
- `khuon_dia_diem.json` + `t182` cần bản mới: thêm `tab`, `o`, `bai_dat`, loại mới §9.3; **không chạy lại t182 nguyên trạng** (sinh lại `dia_diem_khu.json` có thể đè 83 địa điểm đặc thù đã viết tay → viết script nâng cấp riêng, đọc / ghi thêm, giữ bậc 1/2/C2).
- Số cố định `xac_suat = 1` của trấn thay đổi (y quán .9→1, tiệm rèn .8→1, bỏ cổng / bãi ngoài khỏi core) → 41 trấn × cần sinh lại phần thêm; vị trí địa điểm mới do script.
- Đề xuất làm bước 1 (World Map & Node) **chỉ dữ liệu**: script nâng cấp + bảng khuôn §9.4 + kiểm tự động (mỗi khu có `tab` hợp lệ, tổng Tab 1 ≤ 20, thôn có `bai_dat`, thế lực dư vào Tab 2, bậc 1/2/C2 không mất).

## 10. Người dùng chốt 2026-12-03 (câu 3–4)
3. **Thế lực nào được ô khi nhiều hơn số ô:** chủ khu trước, rồi theo cấp; thế lực còn dư vào Tab 2 (mục "Văn phòng thế lực").
4. **Ô trống / slot thế lực:** khi một thế lực bị thế lực khác chiếm (phụ thuộc), nếu thế lực phụ thuộc có phân đà tồn tại trong thế lực chủ thì phân đà đó bổ sung vào slot. Người chơi tạo thế lực (chưa biết đã làm chưa — cần kiểm) cũng có thể chiếm slot ở khu vực thiếu. → ghi §6 "Để sau": cơ chế phân đà / phụ thuộc, người chơi lập thế lực.
5–6. Đã làm trong t253 / t252 (tửu lâu, đấu trường, chợ đen ẩn, bãi đất; hub ghép); người dùng xin trình bày lại — xem trả lời trong phiên.
