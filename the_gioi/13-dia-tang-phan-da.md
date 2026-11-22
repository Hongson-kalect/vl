# Địa tầng, thế lực nhiều tầng và phân đà (sinh bởi t143_place_tiers_branches.py)

> **Cập nhật 2026-11-21:** đã **bỏ lớp thôn ẩn sinh sẵn** (37 §4, 38; xoá `thon_an_uoc`/`thon_an_tong` khỏi dữ liệu). Chỗ nào dưới đây nói về thôn ẩn là bản cũ; chỉ còn chuỗi cơ duyên `KD-N11` sinh thôn khi gặp sự kiện.

> **Đề xuất, số liệu tham khảo.** Dữ liệu: `du_lieu/dia_tang.json`, `du_lieu/phan_da.json`. Không sửa `the_luc.json`; các đề xuất giảm cấp chờ bạn duyệt.

## 1. Mô hình bạn đưa ra, chuẩn hoá

| Địa tầng | Tên | Ví dụ | Nấc "chủ nút" điển hình | Tỉ lệ dân (tham khảo) |
|---|---|---|---|---|
| T1 | Trung tâm | kinh thành, thánh địa, đại tông môn | 14–18 | 10% |
| T2 | Thành | thành lớn, tông môn, đại gia tộc | 10–15 | 25% |
| T3 | Trấn | thị trấn, môn phái/gia tộc phụ thuộc tông môn | 6–11 | 30% |
| T4 | Thôn | làng, nhóm nhỏ, tiểu gia tộc | 2–7 | 35% |

- Thêm loại **KDB (khu đặc biệt)**: căn cứ ngầm, hắc thị, cấm địa, thành trì nguy hiểm: tập trung sức mạnh như "thành phố" nhưng không thuộc cấp dân cư thường (theo ý bạn: khu nguy hiểm đóng vai thành phố).
- Một thế lực **trải nhiều địa tầng** qua *phân đà*: sức mạnh mỗi phân đà tỉ lệ với địa tầng nơi đóng quân (trọng số T1 = 1,0, T2 = 0,7, T3 = 0,4, T4 = 0,15, KDB = 0,5) nhân *hệ số hợp địa* theo lĩnh vực (mục 3).

## 2. Chỉ tiêu số khu theo dân số (tháp cỡ) và hiện trạng

**Lý thuyết** (tháp dân số đầy đủ): T1 ≈ dân/8 triệu, T2 ≈ 0,32×dân, T3 ≈ 1×dân, T4 ≈ 4×dân. **Trong game** (theo bạn: quá nhiều khu nhỏ thì vô nghĩa): chỉ giữ khu CÓ TÊN: T3 ≈ 0,5×dân (tối thiểu 4), T4 ≈ 1,2×dân (tối thiểu 8); phần còn lại là *thôn ẩn* (xem mục 7). Các khu T3/T4 **không cần đặt tên tay**: sinh theo mẫu "địa phương" từ thế lực/phân đà có ảnh hưởng (như bạn nói: NPC khác sinh theo phạm vi ảnh hưởng).

| Nước | Dân (triệu) | Lý thuyết T1/T2/T3/T4 | Trong game T1/T2/T3/T4 | Hiện có T1 | T2 | KDB | T3 | T4 |
|---|---|---|---|---|---|---|---|---|
| Đại Dực | 25 | 3/8/25/100 | 3/8/12/30 | 3 | 6 | 3 | 0 | 0 |
| Vân Thủy | 18 | 2/6/18/72 | 2/6/9/22 | 2 | 5 | 1 | 0 | 0 |
| Thiết Lân | 5 | 1/3/8/30 | 1/3/4/8 | 1 | 3 | 1 | 0 | 0 |
| Sa Đà | 6 | 1/3/8/30 | 1/3/4/8 | 1 | 4 | 1 | 0 | 0 |
| Tuyết Sơn | 3 | 1/3/8/30 | 1/3/4/8 | 3 | 2 | 2 | 0 | 0 |
| Vạn Diệp | 4 | 1/3/8/30 | 1/3/4/8 | 2 | 2 | 1 | 0 | 0 |
| Đông Doanh | 3.5 | 1/3/8/30 | 1/3/4/8 | 2 | 2 | 0 | 0 | 0 |

Tổng chỉ tiêu: T1 10, T2 29, T3 83, T4 322. Hiện có 14 nút T1, 24 nút T2, 10 nút KDB (phân loại ở `dia_tang.json`, `phan_loai_nut_hien_co`: T1 = 7 kinh đô + 7 thánh địa/đại tông môn). **Thiếu hoàn toàn T3 và T4** (≈ 83 trấn và ≈ 322 thôn), và nhiều nước thừa T1/T2 so với tỉ lệ dân (đặc biệt Tuyết Sơn, Vạn Diệp, Đông Doanh).

## 3. Sức mạnh phân đà và hợp địa

Theo ý bạn: **phân đà ở nơi lớn luôn mạnh hơn phân đà ở nơi nhỏ** của cùng một thế lực (phân đà kinh thành mạnh hơn phân đà làng). Vì vậy sức mạnh chỉ theo địa tầng (trọng số T1 = 1,0 > T2 0,7 > T3 0,4 > T4 0,15) và mức ảnh hưởng; **hợp địa không còn nhân vào sức mạnh** (bản trước đã làm sát thủ ở trấn mạnh hơn ở kinh thành, trái ý bạn). Bảng dưới chỉ cho biết *nghề nào hay có chi đà ở địa tầng nào* khi phân bổ.

**Trần nấc cục bộ** theo địa tầng. Chủ khu (thế lực địa phương): T1 18, T2 15, T3 11, T4 7, KDB 15. **Đà chủ phân đà** (thấp hơn, để phân đà không áp đảo chủ khu): T1 18, T2 13, T3 9, T4 5, KDB 13. Nhờ vậy đắc tội một điểm liên lạc ở thôn chỉ gặp đà chủ nấc ≤ 5, dù tổ chức mẹ là C1.

| Lĩnh vực | T1 | T2 | T3 | T4 |
|---|---|---|---|---|
| kiem_dao_phai | 1.2 | 1.0 | 0.7 | 0.4 |
| dao_mon | 1.2 | 1.0 | 0.7 | 0.4 |
| phat_mon | 1.2 | 1.0 | 0.8 | 0.5 |
| ma_giao_sat_thu | 0.5 | 0.8 | 1.0 | 0.8 |
| sat_thu_mat_dao | 0.3 | 0.7 | 1.0 | 0.9 |
| hai_tac_thuy_phi | 0.3 | 0.8 | 1.0 | 0.9 |
| tho_phi | 0.1 | 0.3 | 0.8 | 1.0 |
| thuong_tai_chinh | 1.1 | 1.2 | 0.8 | 0.4 |
| tieu_cuc | 1.0 | 1.2 | 0.9 | 0.5 |
| dan_duoc | 1.0 | 1.0 | 0.8 | 0.6 |
| doc_co_vu | 0.4 | 0.6 | 0.9 | 1.1 |
| co_quan | 1.0 | 1.0 | 0.6 | 0.3 |
| ngu_thu | 0.4 | 0.6 | 0.9 | 1.1 |
| man_toc | 0.5 | 0.7 | 1.0 | 1.1 |
| tinh_bao | 1.2 | 1.0 | 0.8 | 0.5 |
| linh_danh_thue | 0.8 | 1.0 | 1.0 | 0.6 |
| khat_cai_bang | 1.0 | 1.0 | 1.1 | 1.2 |
| ren_binh_khi | 0.9 | 1.0 | 0.9 | 0.6 |
| hao_toc_khai_mo | 0.6 | 0.9 | 1.0 | 0.8 |
| quan_phu | 1.2 | 1.0 | 0.6 | 0.3 |

Mặc định (lĩnh vực chưa khai báo): (0.8, 0.9, 0.9, 0.8).

## 4. Phân đà (sinh tự động cho 99 thế lực)

Từ `pham_vi.json`: mỗi nút mà thế lực có mức ảnh hưởng ≥ 2 là một phân đà. Hạng: **Tổng đàn/Bản doanh** (nút nhà), **Phân đà lớn** (T1), **Phân đà** (T2), **Cứ điểm** (KDB); sẽ có **Chi đà** (T3) và **Điểm liên lạc** (T4) khi có khu cấp thấp. Nấc đà chủ = nấc thủ lĩnh − (0 / 3 / 5 / 5 / 7 / 9). Số quân chia theo trọng số.

Tổng **333** phân đà. Số phân đà mỗi thế lực (ít / trung bình / nhiều):

| Tầng | Ít | Trung bình | Nhiều |
|---|---|---|---|
| C0 | 4 | 7 | 12 |
| C1 | 5 | 9 | 16 |
| C2 | 3 | 4 | 7 |
| C3 | 1 | 1 | 2 |
| C4 | 1 | 1 | 2 |

**Quan hệ giữa các phân đà:** cha = phân đà bậc cao hơn gần nhất trên bản đồ (theo số bước); cùng cha = anh em; các phân đà khác nước cùng thế lực nối qua tổng đàn. Quan hệ với thế lực khác tại một nút = luật mặc định × phân đà (phân đà lớn thì quan hệ nặng, chi đà nhỏ thì nhẹ).

**Lan thù (nhỏ hơn):** đắc tội một phân đà thì phân đà đó nhận 100% điểm; phần lan ra:

| Hướng | Hệ số |
|---|---|
| Lên phân đà cha (mỗi bước) | 0.5 |
| Xuống phân đà con | 0.7 |
| Phân đà anh em (cùng cha) | 0.2 |
| Phân đà khác nước, cùng thế lực | 0.05 |

Điểm thù của *cả thế lực* = max(điểm các phân đà) + 0,3 × tổng điểm còn lại (trần = 2× phân đà cao nhất). Đắc tội một chi đà nhỏ thì thế lực lớn gần như không biết (hệ số 0,5ⁿ ở các bước lên, bị cắt bởi giới hạn lan ở `11`); đắc tội tổng đàn thì lan xuống mọi phân đà (0,7 mỗi bước).

**Gia nhập (leo thang):** vào phân đà thấp dễ, vào phân đà lớn khó, nhưng người đã là thành viên được thăng điều dễ hơn.

| Hạng | Nấc tối thiểu | Điều kiện |
|---|---|---|
| Điểm liên lạc | 1 | quen biết 1 thành viên |
| Chi đà | 3 | thử thách nhỏ hoặc người giới thiệu |
| Cứ điểm | 4 | người giới thiệu cùng nghề |
| Phân đà | 5 | thành tích + giới thiệu |
| Phân đà lớn | 7 | thành tích lớn hoặc thư tiến cử của phân đà cấp dưới |
| Tổng đàn | 9 | thăng điều hoặc mời |

Thăng điều: đang là thành viên một phân đà: xin lên phân đà bậc trên chỉ cần 70% nấc yêu cầu và không cần giới thiệu nếu đủ thành tích; xin thẳng vào phân đà lớn mà không qua bậc dưới: phải đủ nấc và có thư tiến cử.

## 5. Đề xuất cho vấn đề "quá nhiều tổ chức lớn, thiếu hệ thống nhỏ"

### 5.1 Giảm cấp (đề xuất theo quy tắc; **chưa áp**)

Quy tắc: C1 phải hoạt động ≥ 3 nước; C2 phải có quân số ≥ 1000 hoặc thủ lĩnh nấc ≥ 16.

| Mã | Thế lực | Từ | Xuống | Lý do |
|---|---|---|---|---|
| C1-10 | Thất Tinh Hải Minh | C1 | C2 | chỉ hoạt động ở 2 nước (C1 cần ≥ 3 nước) |

Lưu ý: nhiều C1 chưa có quân số (7/12 trống) nên quy tắc quân số chưa dùng được cho C1;. Ba mục nâng C2 trước đó (Linh Nhĩ, Vạn Độc Giáo, Tùng Sinh) có quân số nhỏ (240–350) nhưng thủ lĩnh đã chỉnh lên nấc 16 (Đại Tông Sư theo bảng quốc gia, t145) nên đạt tiêu chí "tinh hoa" và không còn trong danh sách giảm cấp.

### 5.2 Tạo thế lực mới theo mô hình

- Không viết tay từng thế lực nhỏ. Sinh **địa phương** theo mẫu: mỗi khu T3/T4 có 1 *chủ khu* (một phân đà hoặc gia tộc/nhóm nhỏ độc lập) + 0–3 thế lực nhỏ. Cần khoảng ≈ 83 khu T3 và ≈ 322 khu T4 theo chỉ tiêu (có thể giảm nếu người chơi không đi hết).
- **Tiểu gia tộc / nhóm nhỏ độc lập** (tầng 5 trong mô hình thế lực động) là chủ khu T4 mặc định khi không có phân đà nào chiếm.
- **Môn phái/gia tộc phụ thuộc** (T3) là con của tông môn/đại gia tộc ở T2/T1: dùng quan hệ cha–con có sẵn.

### 5.3 Phân đà có quan hệ với nhau

Đã nêu ở mục 4: cha–con, anh em, lan thù theo hệ số, thăng điều khi gia nhập.

### 5.4 Đề xuất thêm

1. **Một chủ khu duy nhất mỗi khu** (1 chủ + tối đa 3–6 thế lực nhỏ) để khu nhỏ không đông đúc như khu lớn; tỉ lệ ảnh hưởng của chủ khu cho biết "sức mạnh địa phương".
2. **Bảo hộ / triều cống:** môn phái phụ thuộc nộp cống cho tông môn, đổi lại được bảo hộ; mất bảo hộ thì bị thế lực khác nuốt (nguồn sự kiện).
3. **Lên bậc thang địa tầng:** nhiệm vụ "từ thôn lên trấn lên thành" dẫn dắt người chơi theo nấc (liên quan nhóm test D, mục 12).
4. **Quân số tập trung ở phân đà:** thủ lĩnh tổ chức lớn không cần quân số khổng lồ trong bản ghi; quân số thực ở phân đà (đã chia ở `phan_da.json`).
5. **Kinh thành có luật riêng:** quan phủ mạnh làm giảm hợp địa của sát thủ/thổ phỉ ở T1 (đã có trong bảng hợp địa); gây sự ở T1 lan thù mạnh hơn (hệ số lan lên cho C0).
6. **Tên và biểu tượng phân đà:** "Thiên Ngoại Lâu – Phân đà Lạc Dương" — tự sinh từ tên thế lực + tên khu.

## 6. Việc cần quyết

1. Duyệt chỉ tiêu số khu (mục 2) và phân loại 14 nút T1 (mục 2).
2. Bảng hợp địa (mục 3): đúng ý chưa, hay cần đổi chiều ở nghề nào.
3. Duyệt hoặc chỉnh danh sách giảm cấp (mục 5.1) và tiêu chí tầng (có tính "tinh hoa" không).
4. Có tạo khu T3/T4 ngay (sinh tự động) hay chỉ làm một vài khu mẫu để test trước (khuyến nghị: một nước, ví dụ Đại Dực: ~10 T3 và ~40 T4).

## 7. Số lượng theo sức mạnh và diện tích (hiện trạng) và vì sao giảm trong game

**Diện tích** là ước lượng từ bố cục nút tạm (toạ độ và tỉ lệ km là giả định), chỉ để so sánh tương đối. **Đại Dực đang là nơi thử hệ thống phân cấp trước**, nên hiện chỉ Đại Dực có lớp thấp; chênh lệch số khu so với các nước khác là tạm thời cho đến khi nhân ra.

| Nước | Dân (triệu) | Diện tích (nghìn km², ước) | Mật độ (người/km²) | Thế lực cố định C0/C1/C2/C3/C4 | Tổng | Thế lực / 1.000 đơn vị² |
|---|---|---|---|---|---|---|
| Đại Dực | 25 | 1505 | 17 | 2/2/4/12/5 | 25 | 15.0 |
| Vân Thủy | 18 | 1316 | 14 | 1/2/3/5/4 | 15 | 10.3 |
| Thiết Lân | 5 | 892 | 6 | 1/1/2/3/3 | 10 | 10.1 |
| Sa Đà | 6 | 987 | 6 | 1/2/3/4/3 | 13 | 11.9 |
| Tuyết Sơn | 3 | 1076 | 3 | 1/1/2/5/3 | 12 | 10.0 |
| Vạn Diệp | 4 | 1113 | 4 | 1/1/3/1/4 | 10 | 8.1 |
| Đông Doanh | 3.5 | 1022 | 3 | 1/2/3/3/3 | 12 | 10.6 |

**Hình dạng tháp hiện tại** (C4 : C3 : C2 : C1 : C0 = 25 : 33 : 20 : 11 : 8): gần như phẳng, nhiều thế lực lớn hơn nhỏ. Tháp thật phải kiểu 100 : 30 : 10 : 3 : 1.

**Chi phí của việc đủ tháp lý thuyết:** riêng Đại Dực 25 trấn + 100 thôn ≈ 125 chủ khu, mỗi chủ khu có 3–9 NPC cố ý tạo ⇒ ≈ 700 NPC chỉ cho phần nhỏ của một nước, trong khi một ván chơi 1–2 năm game chỉ ghé khoảng vài chục khu. Phần lớn sẽ không bao giờ được thấy: vô nghĩa với người chơi và tốn công kiểm tra.

**Nguyên tắc giảm:** *một khu có tên chỉ tồn tại nếu có ít nhất một thứ riêng* (dịch vụ, nhiệm vụ, nhân vật đáng nhớ, tài nguyên, quan hệ thế lực). Khu không có thứ riêng thì không đặt tên; nó là **thôn ẩn**: một con số gắn vào trấn mẹ (số thôn, dân số); khi người chơi đến thì sinh nội dung theo mẫu và lưu lại. Như vậy vẫn giữ tháp dân số trong mô phỏng mà không phải viết từng khu.

| Nước | T3 có tên (lý thuyết → trong game) | T4 có tên (lý thuyết → trong game) | Thôn ẩn ước |
|---|---|---|---|
| Đại Dực | 25 → 12 | 100 → 30 | 70 |
| Vân Thủy | 18 → 9 | 72 → 22 | 50 |
| Thiết Lân | 8 → 4 | 30 → 8 | 22 |
| Sa Đà | 8 → 4 | 30 → 8 | 22 |
| Tuyết Sơn | 8 → 4 | 30 → 8 | 22 |
| Vạn Diệp | 8 → 4 | 30 → 8 | 22 |
| Đông Doanh | 8 → 4 | 30 → 8 | 22 |

Tổng khu có tên trong game: T1 10, T2 29, T3 41, T4 92 (lý thuyết: T3 83, T4 322). Ước ≈ 522 NPC cố ý tạo cho chủ khu T3/T4 toàn thế giới (thay vì ≈ 1464).

Còn cần test: đủ khu để người chơi nấc 1–5 có lựa chọn nhưng không bị loãng (test B10, D01).
