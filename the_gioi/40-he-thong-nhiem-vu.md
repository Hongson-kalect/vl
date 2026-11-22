# Hệ thống nhiệm vụ thường xuyên (E3 phần 1) — 2026-11-20

> Thiết kế theo yêu cầu: sáu loại nhiệm vụ treo ở mọi thế lực. **[CHỐT]** = lời người dùng; **[ĐỀ XUẤT]** = tôi đặt, chưa duyệt. Số tham khảo, bot test chỉnh. Phần nhiệm vụ thế giới / cơ duyên làm sau (doc 41). Nguyên tắc: ít cơ chế, dùng lại thứ đã có (37 treo thưởng và bắt giữ, 36 thương tích, 34 túi / ô, 33 bộ chọn hành động, `gia_tam.json`).

## 0. Khung chung — [ĐỀ XUẤT]
**Hai loại thực thể trong nhiệm vụ**
- **Thực thể thật:** NPC / yêu thú có sẵn trong mô phỏng; có nhân quả (giết người thì bị cừu hận, quan hệ đổi, chết thật).
- **Thực thể nhiệm vụ:** NPC / yêu thú **tạo mới khi nhận nhiệm vụ**, **xoá khi hoàn thành hoặc hết hạn**; **không nhân quả, không tương tác ngoài nhiệm vụ**, không quan hệ, không cừu hận, không đời sống.

**Bảng nhiệm vụ:** mỗi thế lực có một bảng ở **điểm nhận nhiệm vụ** (37 §1: nơi giao người). Người nhận và người trả ở đây. Mọi thế lực luôn treo **loại 1–5**, cộng thêm loại 6 theo vai trò của thế lực.

**Dữ liệu một nhiệm vụ:** `loai`, `nguoi_ra` (NPC thật / hệ thống / thế lực), `noi_treo` (thế lực + khu), `do_kho` (dễ / vừa / khó / rất khó), `thoi_han` (ngày), `thuong` (bạc, cống hiến, hảo cảm, vật), `trang_thai`, `nguoi_nhan` (người chơi hoặc NPC).

**Trạng thái:** treo → đã nhận → đang làm → xong / thất bại / hết hạn. Hết hạn mà chưa ai nhận thì gỡ khỏi bảng (thế lực tạo cái mới). Nhận rồi hết hạn: coi là thất bại, mất một chút hảo cảm với người ra.

**Độ khó và cảnh giới đối thủ** [CHỐT: theo độ khó và ngưỡng sức mạnh của vùng]: `nấc kẻ địch = ngưỡng_vùng + {dễ −1, vừa 0, khó +1, rất khó +2}`, kẹp trong dải 1–18. `ngưỡng_vùng` = nấc cao nhất bình thường của khu (từ `nguong_nguy_hiem.json` / địa tầng). Số lượng và tầm kẻ địch tăng theo độ khó.

**Phần thưởng cơ sở:** `thưởng bạc = BASE[dải của nấc kẻ địch] × hệ số độ khó` (BASE ở `du_lieu/gia_tam.json`; hệ số: dễ 0,1 / vừa 0,2 / khó 0,4 / rất khó 0,8). Cộng điểm cống hiến cho thế lực treo và một chút hảo cảm với người ra.

**Người chơi và NPC cùng một luật:** NPC cũng nhận và làm nhiệm vụ như một lựa chọn trong bộ chọn hành động (33 §2); tag, tính cách quyết định có nhận không.

**Trần số lượng treo:** mỗi thế lực chỉ treo số nhiệm vụ tối đa theo tầng (C0 nhiều … C4 ít), làm mới mỗi ngày (test).

## 1. Thanh trừng yêu thú — [CHỐT]
- Chọn nhiệm vụ thì **một vùng yêu thú xuất hiện** trên bản đồ gần khu treo.
- **Cảnh giới yêu thú theo độ khó nhiệm vụ và ngưỡng sức mạnh của vùng** (công thức ở §0). Chủng loại lấy từ bảng thú theo vùng (`hung_thu.json`, `vung_yeu_thu.json`) khớp dải nấc.
- Hoàn thành khi **dọn hết đàn** trong vùng nhiệm vụ. Vùng nhiệm vụ biến mất khi xong hoặc hết hạn.
- Yêu thú là **thực thể nhiệm vụ** nhưng **có rớt vật liệu như yêu thú thật** [CHỐT 2026-11-20], theo bảng rớt (34 §3); nhiệm vụ cũng là nguồn nguyên liệu. Áp cho cả loại 3B.

## 2. Bắt / giết kẻ địch — [CHỐT]
- **Khi nhận nhiệm vụ, người nhận biết vị trí của mục tiêu tại thời điểm nhận.** Chỉ biết **cấp địa danh**: làng A, trấn B, thành C. **Không biết chi tiết** (không biết khu, nhà, hướng).
- [ĐỀ XUẤT] Mục tiêu là **NPC thật** (nên có nhân quả): kẻ có cừu hận cao với thế lực treo (37 §1, treo thưởng bắt người của chính quyền) hoặc kẻ thù của thế lực. Mục tiêu vẫn sống đời mô phỏng nên **có thể đã đi chỗ khác** khi người nhận tới; người nhận phải tìm. Có thể chọn **bắt** (đánh bại và giữ, 37 §1, thưởng cao hơn, mục tiêu trọng thương) hoặc **giết** (thưởng thấp hơn, gây cừu hận với thế lực / người thân của mục tiêu).
- Mục tiêu chết bởi người khác hoặc bị bắt trước thì nhiệm vụ **hết hạn**, không thưởng [CHỐT 2026-11-20].
- **Cho nhận nhiệm vụ không giới hạn cảnh giới** [CHỐT, "coi như cơ duyên"]: mục tiêu có thể mạnh hơn nhiều; người chơi tự chịu rủi ro. [Cách hiểu của tôi, cần xác nhận.]
- **Thù hận ngay khi nhận nhiệm vụ** [CHỐT 2026-11-20]: nhận nhiệm vụ bắt / giết loại này thì **mục tiêu tăng một lượng LỚN thù hận với người nhận**, và **đồng đội có hảo cảm với mục tiêu tăng nhẹ thù hận**. **Nếu giết** thì thù hận **tăng mạnh** (quy tắc chung ở §10).

## 3. Cứu đồng đội — [CHỐT hai kiểu]
**Kiểu A, thật:** một NPC thật nhờ cứu **đồng đội thật** (đang bị truy sát, bị bắt, bị thương, kẹt ở khu nguy hiểm).
- Người ra nhiệm vụ là NPC thật, có thể trả **bạc và hảo cảm**; **có thể ẩn danh** (tên không hiện trên bảng).
- Người cần cứu là **NPC thật**; nếu hết hạn mà chưa ai tới thì mô phỏng quyết số phận (có thể chết, 33 §3).
- **Người chơi cũng đăng yêu cầu loại này** ở thế lực khi **đủ danh tiếng và đủ hảo cảm** với thế lực [ĐỀ XUẤT: danh tiếng ≥ ngưỡng thấp, hảo cảm ≥ 0; ký quỹ bạc bằng phần thưởng]. NPC trong vùng xem xét nhận hay không.

**Kiểu B, hệ thống:** một **dòng nhiệm vụ ghi sẵn** do hệ thống **tự tạo** để có việc làm.
- Kẻ địch là **yêu thú** hoặc **NPC truy sát**; cả hai đều là **thực thể nhiệm vụ** (tạo mới khi nhận, xoá khi xong, không nhân quả, không tương tác). Người cần cứu cũng là thực thể nhiệm vụ.
- Không tính chuyện chết thật, không cừu hận; phần thưởng cố định theo §0.

## 4. Kiếm nguyên liệu — [CHỐT]
- Nhiệm vụ **nói rõ cần nguyên liệu gì, bao nhiêu**.
- **Nhận trước, gom sau** [CHỐT 2026-11-20]: nhận nhiệm vụ rồi đi gom nguyên liệu; khi đủ thì nộp ở điểm nhận nhiệm vụ (đổi nguyên liệu trong túi lấy phần thưởng). Có hạn nộp.
- **Giao diện:** bấm vào vật phẩm yêu cầu trong nhiệm vụ để biết **số lượng đang có trong túi**.
- Thưởng ≈ giá thị trường của nguyên liệu × 1,2 (`gia_tam.json`) + cống hiến + một chút hảo cảm. Người ra có thể là NPC thật (thợ rèn, đan sư, nhu cầu mô phỏng) hoặc thế lực.
- Với NPC làm nhiệm vụ này: lấy từ túi NPC, chuyển cho người ra (rất nhẹ cho mô phỏng).

## 5. Cùng thảo phạt (hai bên NPC / người chơi) — [CHỐT]
- **Người ra là NPC** đăng yêu cầu **cùng đi thảo phạt** một mục tiêu (người hoặc yêu thú).
- **Nhận xong thì lập đội đôi** (hai người) và **sinh khu vực nhiệm vụ lên bản đồ**; mục tiêu là thực thể nhiệm vụ (yêu thú) hoặc NPC thật / thực thể nhiệm vụ (người), tuỳ cách tạo.
- **Người chơi đăng yêu cầu này**: **NPC trong vùng xem xét nhận hoặc không** (theo tính cách, hảo cảm với người chơi, cảnh giới đủ, thù lao).
- **Sau khi đánh xong, nếu có bảo vật**, hai bên **chọn: chia đôi hoặc cướp**.
  - Cả hai chia đôi → mỗi bên một nửa.
  - Một bên cướp → bên kia **ứng chiến hoặc đưa thưởng**.
  - Cả hai cùng chiến → **hai bên vào trận** (thường 1 trên 1; bên nào có đồng đội thì vào theo 33 §5).
- [ĐỀ XUẤT] Quyết định của NPC theo tính cách (tham, trọng nghĩa), hảo cảm với đối phương, chênh lệch sức mạnh (kẻ yếu hơn ít khi cướp). Chia đôi tăng hảo cảm; cướp thành công gây cừu hận.
- Đây là loại duy nhất có khả năng phản bội giữa hai người nhận; bảo vật chỉ sinh khi mục tiêu đủ mạnh (độ khó từ vừa trở lên).
- **Bảo vật lấy từ cả hai nguồn** [CHỐT 2026-11-20]: **bảng rớt chung** (vật rớt yêu thú, nguyên liệu, đan, vũ khí, theo dải) và **bảng riêng của nhiệm vụ này** (vật hiếm chỉ có ở thảo phạt: pháp bảo, nguyên liệu kỳ trân, sách công pháp theo dải). Bảng riêng làm khi có số.

## 6. Nhiệm vụ theo vai trò thế lực — [CHỐT hướng, ĐỀ XUẤT chi tiết]
Mỗi thế lực treo thêm loại này theo **vai trò chức vụ** có trong thế lực (`vai_tro` trong `chuc_vu_the_luc.json`). **Bản đầu 4 loại** (làm trước để chơi thử):

| Vai trò thế lực | Nhiệm vụ | Cách chạy (tóm tắt) |
|---|---|---|
| `chap_phap` (bổ đầu, chấp pháp) | **Đi tuần** | tuần một khu trong N ngày; gặp biến cố ngẫu nhiên (trộm, ẩu đả, yêu thú lạc) như sự kiện nhỏ; thưởng theo số việc xong |
| `van_chuyen` (thương hội, tiêu cục) | **Vận tiêu** | hộ tống hàng từ nơi A tới nơi B theo hạn; có thể bị phục kích (thú / NPC nhiệm vụ); thưởng theo giá trị hàng và quãng đường |
| `che_tac` (thợ, đan sư, tiệm rèn) | **Đặt hàng chế tác** | giao đúng món (đan, vũ khí, pháp bảo) theo màu / dải yêu cầu trước hạn (nối 34 §2) |
| `tinh_bao` | **Thám tin / giao tin** | đến một địa danh lấy tin hoặc đưa thư; có thể gặp chặn đường |

Các vai trò còn lại (`y_duoc`: chữa người, hái thuốc; `giao_hoc`: dạy; `tai_chinh`: thu thuế, kiểm kho; `ngoai_giao`; `nghi_le`) để sau, cùng khung §0. Thế lực không có vai trò nào thuộc bản đầu thì chỉ treo loại 1–5.

**Thêm [CHỐT 2026-11-20]:**
- **Nhiệm vụ đặc thù theo thế lực:** vài thế lực có nhiệm vụ riêng (ví dụ phái Thiền Sơn Tự có việc cho Thập Nhị La Hán; Triều Đình Đại Chu cho Tứ Bổ Đầu). Khai báo theo thế lực (trường `nhiem_vu_dac_thu`), danh sách chọn sau.
- **Nhiệm vụ đặc thù theo chức vụ:** **nếu người chơi đảm nhận một chức vụ** trong thế lực (chưởng quản, bổ đầu, đường chủ…) thì có thêm nhiệm vụ riêng của chức vụ đó (xử vụ án, duyệt đơn, kiểm kho, phái đệ tử…). Cùng khung: trường `nhiem_vu_chuc_vu` trên chức vụ (`chuc_vu_the_luc.json`, nối `quyen_han` ở 39 §6).

## 7. Nối vào phần còn lại
- **Treo thưởng bắt người** (37 §1) là trường hợp của loại 2; mục tiêu bị bắt giữ 2 ngày, giao ở điểm nhận nhiệm vụ.
- **Hảo cảm** thưởng là hảo cảm với **người ra** (NPC) hoặc với **khu vực / thế lực** (37 §1).
- **Thương tích** (36 §3.1) áp như mọi trận.
- **NPC làm nhiệm vụ** là một lựa chọn trong 33 §2; NPC với thực thể nhiệm vụ tính nhanh theo sức mạnh, không chạy trận thật (33 §5).

## 8. Năm câu mở — đã chốt 2026-11-20
1. Thực thể nhiệm vụ có rớt vật liệu: **Có**.
2. Mục tiêu loại 2 đã chết thì hết hạn; **cho nhận như cơ duyên**; nhận nhiệm vụ này tăng lớn thù hận (§2, §10).
3. Loại 4: **nhận trước, gom sau**, bấm vào vật phẩm xem số lượng đang có.
4. Bảo vật loại 5: **cả bảng chung và bảng riêng**.
5. Loại 6: **cả hai**: nhiệm vụ đặc thù theo thế lực và theo chức vụ (người chơi đảm nhận chức vụ thì có).

## 10. Quy tắc giết người: thù hận, hảo cảm, ẩn thân — [CHỐT 2026-11-20] + [ĐỀ XUẤT số]
Áp cho **mọi vụ giết** (nhiệm vụ loại 2 và ngoài nhiệm vụ).

**Thù hận và hảo cảm: KHÔNG giới hạn theo khu vực** [CHỐT]. Tính bằng **hảo cảm / thù hận hiện có với nạn nhân** và **lan truyền tin tức** (11), tức là NPC ở xa vẫn đổi thái độ, chỉ chậm hơn theo tốc độ tin lan.
- **Thù hận:** mỗi NPC **có hảo cảm với người bị giết** thì thù hận với kẻ giết tăng; **hảo cảm càng mạnh thì tăng càng nhiều** (tỉ lệ với hảo cảm).
- **Hảo cảm (ngược lại):** mỗi NPC **là kẻ thù của người bị giết** thì hảo cảm với kẻ giết tăng, tỉ lệ với mức thù hận của họ với nạn nhân, nhưng **tăng ít hơn thù hận khá nhiều** [ĐỀ XUẤT: ≈ 25% mức thù hận cùng cường độ].
- Độ mạnh tới từng NPC giảm theo **độ lan truyền** (khoảng cách, tin tức, người chứng kiến); nơi không tin tức tới thì chưa đổi.

**Ẩn thân (39 §5)** [CHỐT]: giết khi đang ẩn thân thì **không để lại thù hận và hảo cảm** (người ngoài không biết là ai), và **rất dễ gây chú ý mạnh**. Phần "chỉ tính trong khu vực" thuộc **trường hợp ẩn thân**:
- **NPC trong khu vực** có thể **đứng ra chiến đấu cùng** (chống kẻ ẩn thân), **cả trước và sau khi giết**, một người hoặc **cả nhóm**, tuỳ **tính cách NPC trong khu** (nghĩa hiệp, hung hăng, nhát gan…) và cảnh giới.
- **NPC đứng ra trước khi giết:** **không biết thực lực** của kẻ ẩn thân (có thể đánh giá sai). **NPC đứng ra sau khi giết:** **đã biết thực lực** vừa thể hiện (cân nhắc, kẻ yếu hơn ít dám đứng ra).
- **Đánh bại hết người đứng ra, hoặc chạy ra khỏi vùng đó** thì xong; **dù quay lại, cũng không sinh thù hận** [CHỐT]. Vùng = khu vực nơi vụ giết xảy ra (xác định theo nút bản đồ / khu).
- Khi giết ẩn thân, phần thưởng quan hệ (thù hận / hảo cảm) **không sinh**; hậu quả duy nhất là vây công trong vùng.

## 9. Việc kĩ thuật sau khi duyệt
- Khung dữ liệu `nhiem_vu` (mẫu + thực thể) và tạo / xoá thực thể nhiệm vụ.
- Bảng nhiệm vụ mỗi thế lực; công thức độ khó / thưởng; trần số treo theo tầng.
- Nối `gia_tam.json`, `hung_thu.json`, `vung_yeu_thu.json`.
- Quy tắc giết người §10 vào engine quan hệ (hảo cảm / thù hận, lan truyền theo 11) và sự kiện NPC đứng ra chiến đấu khi giết ẩn thân (trước / sau khi giết, biết hay không biết thực lực).
- Trường `nhiem_vu_dac_thu` (thế lực), `nhiem_vu_chuc_vu` (chức vụ); bảng rớt riêng của loại 5.
- Sau đó mới viết nhiệm vụ thế giới và cơ duyên (doc 41).
