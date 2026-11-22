# Thế lực động (băng cướp, nhóm thổ phỉ do NPC tự lập) — bản khai báo

Trạng thái: **đã trả lời 5 điểm cần quyết (2026-11-19), chưa code, chờ bản demo**. Phần bổ sung (sự kiện, tên, thăng cấp, soán ngôi, đồng đội): `10-su-kien-ca-co-va-ten.md`. Mọi con số là **tham khảo, cần test**. Tham số máy đọc: `du_lieu/the_luc_dong.json`.

## 0. Quyết định của người chơi (2026-11-19)
1. Gọi là **tầng 5 (C5)**; thế lực loại này thường **yếu hơn** các tầng cao.
2. Trần số lượng (mục 4) **có thể hợp, cần bản demo** để kiểm chứng.
3. Cho phép băng động **lớn lên** (C5→C4…); tương tự cho thế lực tầng cao hơn **nếu làm được**: điều kiện thăng/hạ ở `10-…`, mục 3.
4. **Người chơi lập được băng**, và có thể **soán ngôi thế lực đang có** nếu đủ khả năng; thành viên băng **theo người chơi nếu có hảo cảm, không thì rời đi**: quy tắc ở `10-…`, mục 4.
5. **Đã soạn** danh sách sự kiện cái cớ (24) và bộ sinh tên: `10-…`, mục 1–2.

## 1. Vị trí trong thế giới
- **Tầng C5 ("thế lực động")**, tách khỏi 99 thế lực cố định (C0–C4). Thế lực cố định là thế giới có tên và quan hệ lâu dài; thế lực động là phát sinh, ngắn hạn.
- Dùng lại: bộ chức vụ C4 theo lĩnh vực (`tho_phi`, `hai_tac_thuy_phi`, `lang_nhan`, `sat_thu_mat_dao`, `linh_danh_thue`, `tieu_cuc`…, xem `08-chuc-vu.md`), phạm vi ảnh hưởng theo nút (`pham_vi.json`), luật quan hệ mặc định (`quan_he.json`).
- **Không** có ngoại lệ quan hệ riêng với từng thế lực cố định: quan hệ tính theo luật mặc định + 3 hằng số bên dưới (§5). Như vậy không phình dữ liệu.

## 2. Điều kiện sinh ra (đủ cả bốn)
1. **Động cơ** (ít nhất một): nghèo/đói kéo dài; bị truy nã hoặc mất chỗ dựa (thế lực giải thể, thủ lĩnh chết); mối thù chưa trả; bị thế lực lớn chèn ép.
2. **Chỗ đứng**: một nút (hoặc cạnh) có *điểm hở*, tính từ dữ liệu có sẵn:
   - ít thế lực mạnh (C0–C2) ở mức 3 tại nút và nút kề;
   - nhiều đường đi qua (bậc nút ≥ 3) hoặc gần vùng yêu thú / cấm địa vô chủ (`vung_yeu_thu.json`);
   - quân phủ yếu hoặc đang có chiến sự (Khuyết Môn, hải lộ Đông, Con Đường Tơ Lụa).
3. **Người theo**: tối thiểu 3 NPC cùng cảnh ngộ gặp nhau tại chỗ (đồng sự, cùng quê, cùng thù). Thủ lĩnh phải có tính cách nhóm "cầm đầu" hoặc nhóm "liều lĩnh".
4. **Cái cớ (sự kiện)**: mỗi lần sinh phải đi qua một sự kiện (storylet) như *"Mất mùa"*, *"Thuế nặng"*, *"Môn phái bị diệt"*, *"Bị oan án"*, *"Tù binh trốn thoát"*. Không sinh ngẫu nhiên thuần tuý.

Ứng viên "điểm hở" hiện tại (tính từ phạm vi mức 3; **tham khảo**, do một số nút chưa có thế lực nhà thật nên chưa chắc đúng): Hắc Phong Trại, Tùng Trung Sơn Môn, Lĩnh Nam Phù Dung Cảng, Cực Bắc Hàn Nguyên, Sa Mạc Bão Cát Hắc Thị, Bích Ba Đảo, Thiền Sơn Tự, Lang Đồ Đằng Thần Điện. Nên rà tay trước khi dùng.

## 3. Loại thế lực động và bộ chức vụ
| Loại | Dùng bộ chức vụ | Vùng thường gặp | Cái cớ thường gặp |
|---|---|---|---|
| Thổ phỉ trên núi | `tho_phi` | núi, rừng, đường bộ hẻo lánh | mất mùa, thuế nặng, lính đào ngũ |
| Thủy tặc | `hai_tac_thuy_phi` | sông, hồ, hải lộ | cạnh tranh bến, thuyền bị chèn ép |
| Sát thủ lục lâm | `sat_thu_mat_dao` | vùng không quan phủ | thù riêng, bị truy nã |
| Lính đánh thuê tự lập | `linh_danh_thue` | quanh chiến sự, biên ải | chiến sự kết thúc, mất hợp đồng |
| Lãng nhân / băng đường phố | `lang_nhan` (nhỏ) | thị trấn, cảng | nghèo, lưu lạc |
| Tàn dư môn phái | bộ theo lĩnh vực cũ (cắt còn size 1) | quanh nơi môn phái cũ | môn phái bị diệt |

## 4. Giới hạn cứng (để không phình)
| Tham số | Giá trị đề xuất | Ghi chú |
|---|---|---|
| Trần mỗi nút | 1 (2 ở nút "điểm hở" nặng) | hết chỗ thì băng cũ phải biến mất mới sinh băng mới |
| Trần mỗi nước | 5–8 | theo diện tích/độ phức tạp |
| Trần toàn thế giới | 25–40 | cắt cứng, đo tải thật rồi chỉnh |
| Quy mô lúc sinh | 3–8 người | cấp 1–5 là NPC có tên; cấp 6–7 sinh theo ảnh hưởng |
| Quy mô tối đa | 40 người (nhiều hơn → nâng C4 cố định hoặc bị diệt) | |
| Nấc thủ lĩnh | ≤ nấc trần theo khu (§6) | không để băng mới mạnh hơn khu |
| Quan hệ lưu | tối đa K (như NPC: có hạn, xoá theo điểm) | không lưu 99 quan hệ |

## 5. Quan hệ của thế lực động (3 hằng số + luật mặc định)
- Với **quan phủ/C0 nước đó**: thù nhẹ, tăng theo số vụ cướp (−1 → −3).
- Với **thế lực thương mại và tiêu cục** nằm ở nút kề: bị cướp → thù (−2), đồng thời nảy sinh hợp đồng treo thưởng/thuê người.
- Với **thế lực hắc đạo cùng quốc gia**: trung lập đến hợp (0 → +1): chiêu mộ, "nộp lễ".
- Còn lại: dùng luật mặc định của `quan_he.json` (khác nước ⇒ ít liên quan).

## 6. Vòng đời
1. **Sinh** (đủ 4 điều kiện, §2) → 2. **Tồn tại** (cướp, thu phí, sống ngầm) → 3. **Kết cục** (xác suất theo sức mạnh và áp lực):
   - **Lớn lên** (thắng liên tục, đủ quân số) → xin nâng thành C4 cố định, có thể có tên mới và mục trong danh sách;
   - **Bị diệt** (quan phủ, thương hội thuê người, môn phái chính đạo, người chơi);
   - **Tan rã** (thủ lĩnh chết, nội bộ chia rẽ, hết tiền);
   - **Quy phục** (nhập vào thế lực lớn: thành chi nhánh, hương chủ…).
- Nấc trần theo khu: dùng phạm vi nấc của nút (`bien_do_vo_luc`) làm trần nấc thủ lĩnh; nút chưa có biên độ lấy theo nước lân cận.
- Tuổi thọ tham khảo: 1–5 "năm trong game", dài nhất nếu đang ở khu hẻo lánh.

## 7. Phản ứng của thế giới (nguồn sự kiện tự nhiên)
| Thế lực cố định | Phản ứng |
|---|---|
| Quan phủ / C0 của nước | treo thưởng, cử đội dẹp, tuần tra tăng ở nút kề |
| Thương hội, tiêu cục | tăng giá thuê hộ tống, treo thưởng, thuê đánh thuê |
| Môn phái chính đạo | nhận nhiệm vụ diệt phỉ khi băng gây hại dân |
| Hắc đạo | chiêu mộ, thu phí bảo kê, hoặc diệt nếu cạnh tranh |
| Người chơi | nhiệm vụ diệt / chiêu hàng / gia nhập / thương lượng đường đi |

## 8. Người chơi cũng lập được (đã chốt có; chi tiết ở `10-…` mục 4)
Dùng cùng khung: người chơi đủ điều kiện (đã có 3 NPC theo, đã có chỗ đứng) tạo băng nhỏ. Cần quyết trước:
- khi nào người chơi chuyển từ "một mình" sang "có thế lực";
- người chơi chịu hậu quả giống băng NPC (truy nã, bị diệt), hay có luật riêng;
- giao diện: chỉ cần khung chức vụ C4 + nhiệm vụ giao cho đồng đội, không cần hệ quản lý lớn.

## 9. Việc cần quyết khi duyệt (đã trả lời, xem mục 0)
1. ~~Tên tầng~~ → C5.
2. Trần số lượng (§4): chờ demo.
3. ~~Thăng cấp~~ → có (mở cả tầng cao hơn nếu làm được).
4. ~~Người chơi lập băng~~ → có, kèm soán ngôi và đồng đội theo hảo cảm.
5. ~~Sự kiện cái cớ, bộ sinh tên~~ → đã soạn.
6. **Còn lại:** bản demo; lọc tay bộ tên; viết lời văn từng sự kiện.

## 10. Chưa làm
- Không có code, không có dữ liệu băng cụ thể.
- Chưa đo tải mô phỏng với 25–40 thế lực động.
