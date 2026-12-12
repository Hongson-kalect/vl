# Tính cách bằng chỉ số + xu hướng ẩn — nghiên cứu và so với hệ tag (ĐỀ XUẤT 2026-12-11, chưa code)

> Ý người dùng: thay tag tính cách bằng danh sách chỉ số (chăm chỉ, bao dung…); chọn hành động theo điểm hiện tại của chỉ số + lợi ích của hành động; mỗi người có tốc độ tăng / giảm riêng; làm xong thì giảm điểm hiện tại (xu hướng, ẩn) theo kết quả và điểm đang có.
> Nền so sánh: the_gioi/75, 76, 104; `demo/he/chon.js`, `tinh_cach.js`, `nhu_cau.js`, `npc_hq.js`. Số trong tài liệu là số minh hoạ, chưa phải số chốt.

## 0. Kết luận ngắn
- Hệ hiện tại **đã có sẵn khung hai lớp**: trọng số tag `w` (cố định) + áp lực ẩn `x` (tăng dần, làm thì giảm). Đề xuất là **nâng cấp** khung đó, không phải làm lại từ đầu.
- Cái thật sự mới: (1) thang mức độ có hai cực thay cho "có / không có tag"; (2) tốc độ hồi và tiêu riêng từng người; (3) **kết quả hành động phản hồi vào xu hướng**; (4) **lợi ích** là một số hạng tường minh.
- (3) và (4) đáng làm dù có đổi sang chỉ số hay không.
- Khuyến nghị: làm theo hướng đề xuất, dạng **~14 trục hai cực + 5 dấu ấn giữ làm tag**, có lớp chuyển đổi để code cũ vẫn đọc được tag.

## 1. Hệ hiện tại
- **Hồ sơ:** 32 tag tính cách. Mỗi người 1–3 tag chính (1 / 0,75 / 0,6) + 2–5 tag phụ (0,12–0,4); 9 cặp loại trừ.
- **Tag không phải tính cách nhưng chung một túi:** nhu cầu nền (sinh_ke, nghi_ngoi, ren_than, giao_te, chuc_trach), nhu cầu tháng (ngheo, yeu, thieu_cong_phap, tho_gia, gan_ket), trạng thái (bi_thuong).
- **Chọn việc:** `điểm = [Σ c×w×(1+x)] (hệ số dương) × Π(1+c×w) (hệ số âm) × bối_cảnh + nhiễu`, lấy việc cao nhất.
- **Áp lực:** mọi tag +0,3 mỗi lượt chọn (trần 10), việc được chọn thì áp lực tag liên quan còn 40–70%.
- **Vá ngoài công thức:** nhân hệ số khi bị thương / nghèo, giảm việc đã lặp tháng trước, ngưỡng "rảnh thì đi tu", người có thân phận ít đi xa.

Hạn chế:
1. **Kết quả không ảnh hưởng gì.** `NHQ.ap` không trả kết quả; thắng hay thua, lời hay lỗ, tính nết và ý muốn như nhau.
2. **Không có "lợi ích".** Lợi ích đang ẩn trong tag nhu cầu và các hệ số vá.
3. **8/32 tag không đẩy hành động nào** trong `hanh_dong.json`: ta_ac, tan_bao, nong_nay, ai_ky, hay_ghet, cuong_tin, giu_mon, thuong_de_tu (chúng chỉ tác động quan hệ / phản ứng).
4. **Mức độ thô:** chủ yếu là có / không; tốc độ tích áp lực giống nhau cho mọi người.
5. **Áp lực tăng theo lượt chọn, không theo giờ:** từ khi có kế hoạch tháng (việc 2–8 giờ), việc dài và việc ngắn hồi áp lực như nhau.

## 2. Cơ chế đề xuất, viết cụ thể

### 2.1 Dữ liệu mỗi người
| Ký hiệu | Là gì | Hiển thị |
|---|---|---|
| `L[t]` ∈ −100..+100 | mức nền của trục t (tính cách thật) | lộ dần theo độ quen, bằng chữ ("rất chăm", "hơi nhát") |
| `x[t]` ∈ −100..+100 | xu hướng hiện tại (đang muốn tới đâu) | ẩn |
| `g` | tốc độ hồi `x` về `L` | ẩn |
| `k` | tốc độ tiêu khi được thoả | ẩn |
| `E[a]` ∈ 0..1 | kỳ vọng thành công rút từ kinh nghiệm | ẩn |

`g`, `k`: lưu một cặp cho mỗi người, lệch nhẹ theo từng trục suy từ băm id (cách `NHQ.tcNpc` đang làm). Không nên cho 14×3 số tự do: sức kéo thực tế xấp xỉ `L × g / k`, ba số chồng lên nhau, đo và chỉnh rất khó.

### 2.2 Một vòng
1. **Hồi** (theo giờ tinh lực `h`, không theo lượt): `x += (L − x) × (1 − (1−g)^h)`. Tự có trần là `L`, không cần trần riêng.
2. **Tính(a)** = `Σ c[a,t] × x[t] / Σ |c[a,t]|`, với `c` ∈ −1..1 (giữ nguyên bảng công thức, đổi tên khoá). Trục hai cực nên hệ số âm không cần phép nhân phạt riêng.
3. **Lợi(a)** = `Σ u[n] × v[a,n] × E[a] − rủi_ro(a) × độ_sợ`.
   - `u[n]` = mức cấp thiết đã có ở `NKH.nhuCau` (ngheo, yeu, thieu_cong_phap, tho_gia, gan_ket, bị thương).
   - `độ_sợ` giảm theo trục can đảm. Người tham coi trọng tiền hơn: trọng số `v` của tiền nhân theo trục tham.
4. **Điểm** = `Tính + α × Lợi`, chỉ xét việc khả thi; nhu cầu cứng (thương nặng, đói) vẫn ưu tiên trước (104 §3).
5. **Chọn ngẫu nhiên có trọng số** `điểm^3` (RNG theo hạt), **không** lấy cao nhất (lý do ở §4).
6. **Tiêu**, chỉ với trục cùng chiều (`c × x > 0`): `x[t] −= k × |c| × q × x[t]`, `q` theo kết quả (§2.3).
7. **Học:** `E[a] = 0,7×E[a] + 0,3×(thành ? 1 : 0)`; việc không làm thì `E` trôi dần về 1.

Tỉ lệ với `x` hiện tại ở bước 6 đáp ứng ý "giảm dựa vào chỉ số hiện tại": đang rất muốn thì giảm nhiều, đang nguội thì giảm ít, không bao giờ vượt qua 0.

### 2.3 Kết quả → `q`
| Kết quả | `q` | Ý nghĩa |
|---|---|---|
| Thành | 1 | thoả mãn, nguội đi |
| Được ít | 0,5 | còn thèm |
| Hỏng, trục "lì" (hiếu thắng, cầu đạo, chăm) | 0,2 | chưa cam, muốn làm lại |
| Hỏng, trục "chùn" (can đảm, hợp quần, cả tin) | 1,3 | mất hứng |

Ví dụ: chăm `L`=80, `x`=63, `k`=0,6, làm việc (`c`=1): thành → `x`=25; hỏng (trục lì) → `x`=55.

### 2.4 Bộ trục (gom từ 32 tag)
| # | Trục (+ ↔ −) | Tag cũ gom vào |
|---|---|---|
| 1 | Chăm chỉ ↔ Phóng túng | can_cu, phong_tung |
| 2 | Can đảm ↔ Nhát gan | dung_cam, nhat_gan |
| 3 | Nhẫn nại ↔ Nóng nảy | nhan_nai, nong_nay |
| 4 | Bao dung ↔ Thù dai | hay_ghet (cực "bao dung" là mới) |
| 5 | Nhân từ ↔ Tàn bạo | nhan_tu, tan_bao |
| 6 | Chính trực ↔ Gian tà | chinh_truc, ta_ac, am_hiem |
| 7 | Trọng nghĩa ↔ Cơ hội | trong_nghia, trung_thanh, co_hoi |
| 8 | Hợp quần ↔ Cô độc | co_doc (+ mặt giao du của hao_phong) |
| 9 | Hào phóng ↔ Tham lam | hao_phong, tham |
| 10 | Hiếu thắng ↔ Điềm đạm | hieu_thang |
| 11 | Cầu đạo ↔ Hờ hững | cau_dao, tham_vo |
| 12 | Hiếu kỳ ↔ An phận | to_mo |
| 13 | Kiêu ngạo ↔ Khiêm nhường | ai_ky, khinh_nguoi, hu_vinh, mo_cuong |
| 14 | Đa nghi ↔ Cả tin | da_nghi |

**Giữ làm tag (dấu ấn có đối tượng, không phải mức độ):** cuong_tin, giu_mon, thuong_de_tu, thuong_gia_dinh, tinh_mat.

Chỗ gom có mất nét: tham_vo (thèm bí kíp) khác cau_dao (khổ tu); ai_ky, khinh_nguoi, hu_vinh khác nhau (75 §4 đã tách). Muốn giữ thì thêm trục hoặc để làm dấu ấn.

## 3. So sánh
| Tiêu chí | Hiện tại (tag) | Đề xuất (chỉ số + xu hướng) |
|---|---|---|
| Mức độ | tag chính / phụ | liên tục, hai cực |
| Mâu thuẫn trong một người | phải khai 9 cặp loại trừ | tự không thể (một trục một giá trị) |
| Phản ứng với kết quả | không | có |
| Lợi ích | ẩn trong tag nhu cầu + hệ số vá | số hạng riêng, giải thích được |
| Khác biệt giữa hai người | trọng số tag | mức nền + tốc độ hồi / tiêu + kinh nghiệm |
| Nét hiếm, đặc biệt | tốt: thêm tag là có | kém: người nào cũng có đủ 14 số, dễ "ai cũng na ná"; cần dấu ấn |
| Thêm nội dung | thêm tag / thêm dòng công thức | thêm việc dễ; thêm trục là sửa mọi hồ sơ |
| Người chơi hiểu | nhãn rõ | cần đổi số ra chữ, chỉ nêu 2–4 trục nổi nhất |
| Gỡ lỗi, cân bằng | ít biến | nhiều biến, bắt buộc có harness đo |
| Chi phí tính | thấp | vẫn thấp (561 NPC × ~12 việc / tháng) |
| Chi phí chuyển | 0 | khoảng 24 file đang đọc `tinh` / `tag_w` |

## 4. Thử nhanh
Script tạm: 500 NPC cho hệ hiện tại (chạy `chon.js`, `tinh_cach.js` thật, chỉ 9 việc, không bối cảnh / nhu cầu tháng); bản đề xuất rút gọn 6 trục × 7 việc, thang 0–100, chưa có số hạng lợi ích. Chỉ dùng để xem **dạng** hành vi, không để lấy số.

- Hệ hiện tại: trọng số cầu đạo 0 → 0,3 → 0,6 → 1 cho tỉ lệ tu luyện 8 → 26 → 50 → 69%. Mức độ vốn đã điều khiển được tần suất.
- Đề xuất + **lấy điểm cao nhất**: cầu đạo ≤ 40 → tu luyện 0% (trục yếu không bao giờ thắng). Hồi chậm thì một việc lặp trung bình 10 lần liền.
- Đề xuất + **chọn ngẫu nhiên có trọng số**: 0 / 3 / 7 / 12 / 16 / 20% theo mức 0 → 100, chuỗi lặp còn 1,2–2,3.
- Việc hỏng 80% mà chỉ cho hỏng "giảm ít": tỉ lệ chọn việc đó **tăng** (17 → 23%) — NPC lao đầu vào chỗ thua. Thêm kỳ vọng `E[a]` thì còn 11%. → Phản hồi theo kết quả **phải đi kèm** học từ thất bại.

## 5. Chỗ vướng khi đưa vào demo
1. **Kế hoạch tháng lập trước, kết quả có sau** (`NKH.lap` chọn cả tháng, `ap` mới tung kết quả). Khi lập: tiêu kỳ vọng trên bản sao `x`; khi đoạn kết thúc: tiêu thật theo `q`.
2. **Phần lớn việc chưa có thành / bại** (tu luyện, làm việc luôn được). Phải định nghĩa kết quả cho từng việc (được so với kỳ vọng, bệnh, bị chặn…) và cho `NHQ.ap` trả về.
3. **Code đọc tag** (quan hệ `hop_khac` 65 cặp, bể hảo cảm, biết / đoán tính cách, chú ý, truy sát…): sinh `p.tag_w`, `p.tinh` từ trục (vượt ngưỡng thì coi là có tag). Chuyển dần, không phải sửa một lượt.
4. **Mô phỏng / người chơi:** `x`, `E` nằm trong bản chụp thế giới; người chơi chỉ dùng trong mô phỏng, "hướng" vẫn kéo bằng hệ số mạnh.

## 6. Thứ tự làm nếu duyệt
1. Trên hệ cũ: `NHQ.ap` trả kết quả → tiêu áp lực theo `q`, thêm `E[a]`, hồi theo giờ. Đo.
2. Tách số hạng lợi ích khỏi tag nhu cầu, bỏ dần hệ số vá.
3. Đổi hồ sơ sang trục + lớp sinh tag tương thích + chọn ngẫu nhiên có trọng số.
4. Harness: tần suất theo mức nền, chuỗi lặp, việc không bao giờ làm, tỉ lệ cố làm việc hỏng, đo NPC 365 ngày (nấc, bạc) so trước / sau.

## 7. Cần bạn chốt
1. **Mức nền `L` có đổi theo trải nghiệm không** (thua nhiều thành nhát)? "Tăng, giảm điểm chỉ số riêng" đang được hiểu là tốc độ của xu hướng `x`. Đề xuất: `L` chỉ đổi qua biến cố lớn.
2. **Trục hai cực** (đề xuất) hay mỗi chỉ số một thang 0–100 riêng?
3. **Giữ 5 dấu ấn dạng tag** (đề xuất) hay đổi hết sang chỉ số?
4. **Thất bại:** phản ứng theo từng trục như §2.3 (đề xuất) hay một luật chung?

## 8. Hướng nhiều lớp: chỉ số chung + tag + quan hệ + tác động ngược (2026-12-11, đang bàn)
Mọi NPC có **cùng bộ trục** (khác giá trị). Tag và quan hệ **không thay chỉ số** mà biến đổi nó theo hoàn cảnh; kết quả quay lại đổi chính người đó.

### 8.1 Cái gì nằm ở lớp nào (mỗi thứ chỉ một chỗ, tránh tính hai lần)
| Câu hỏi | Lớp | Ví dụ |
|---|---|---|
| Ai cũng có, chỉ khác mức? | chỉ số | chăm, can đảm, tham |
| Chỉ một số người, hoặc chỉ khi có điều kiện, hoặc mắc phải sau biến cố? | tag | ghen người hơn mình, thương đệ tử, từng bị phản bội |
| Nói về một người cụ thể? | quan hệ | hảo cảm `a`, thù `h`, độ quen `f`, thầy trò |

Sửa lại §2.4: ai_ky, khinh_nguoi, mo_cuong vốn là phản ứng **có điều kiện** (hơn / kém mình) → làm tag, cùng hu_vinh; bỏ được trục 13. Còn khoảng 13 trục + 9 tag (cuong_tin, giu_mon, thuong_de_tu, thuong_gia_dinh, tinh_mat, ai_ky, khinh_nguoi, mo_cuong, hu_vinh) và tag mắc phải.

### 8.2 Công thức
Tag và quan hệ chỉ được làm 5 việc, khai bằng dữ liệu (`khi` → `hiệu ứng`):
1. **cộng** vào chỉ số hiệu dụng; 2. **nhân** điểm một hành động; 3. đổi `g`, `k`, `q` (hồi, tiêu, phản ứng khi hỏng); 4. **mở / cấm** hành động; 5. đổi tốc độ tăng giảm quan hệ.

```
y[t]   = kẹp( x[t] + Σ cộng(tag, quan hệ với B), −100, 100 )
điểm   = ( Tính(a, y) + α × Lợi(a, B) ) × kẹp( Π nhân, sàn, trần )
```
Cộng trước, nhân sau; tổng nhân có trần; "cấm" là luật cứng (không đánh sư phụ trừ khi đã phản môn).

### 8.3 Gộp việc hằng ngày và tương tác
Hiện là hai hệ: `CHON` (việc một mình) và `XH.xet` (chuỗi if: ngưỡng thù/hảo + tổng tag ≥ 0,45 + xác suất; xét trộm → mưu → thách → hãm…, trúng cái nào dừng ở đó nên việc xếp trước được ưu tiên). Gộp: tương tác cũng là hành động có công thức, thêm đối tượng B. Ngưỡng quan hệ giữ làm điều kiện khả thi; phải có lựa chọn "không làm gì" để tần suất gây chuyện không nổ.

Các mẫu này đã có rải rác, mỗi chỗ một kiểu: `beTag` (tag nhân sức chứa hảo / thù), `ai_ky` (chỉ khi người kia hơn nấc), `chuyenTam` (tag cộng trừ), `boiNpc` (hoàn cảnh nhân điểm), đạo tâm (hành vi đổi ngược bản thân).

### 8.4 Tác động ngược lên bản thân — ba tốc độ
| Lớp đổi | Do | Tốc độ | Hãm |
|---|---|---|---|
| `x`, `E` | từng kết quả | nhanh | tự hồi về `L` |
| tag mắc phải | trải nghiệm lặp hoặc một biến cố nặng | vừa | có điều kiện mất / phai, trần số tag |
| `L` | biến cố lớn | rất chậm | chỉ trôi trong biên quanh giá trị bẩm sinh `L0`; đẩy cùng chiều càng xa càng yếu |

Rủi ro chính là **vòng tự khuếch đại**: bị hại → đa nghi → ít giúp → bị ghét → đa nghi hơn; sau vài năm cả thế giới dồn về cực đoan. Chống: biên quanh `L0`, mỗi vòng phải có lối ra (được cứu, hoà giải, thời gian), và đo phân bố tính cách sau nhiều năm game. Mỗi lần đổi tag / `L` ghi lý do — vừa gỡ lỗi, vừa thành chuyện người chơi nghe được.

## 9. Base + kéo về base (ý người dùng 2026-12-11)
Mỗi người một **base** `b` cho mỗi trục (cố định). Giá trị hiện tại lệch khỏi base thì bị kéo về, càng lệch kéo càng mạnh; biên độ tăng giảm scale theo base. Thay cho việc base trôi ở §8.4.

### 9.1 Công thức
- Lệch `d = x − b`. Tốc độ kéo: `g × |d| × (1 + λ|d|/100)`. Dạng đóng, đúng với mọi bước thời gian (kể cả gộp tháng), không bao giờ vọt qua base:
  `|d(h)| = |d0|·u / (1 + (λ/100)·|d0|·(1−u))`, với `u = e^(−g·h)`.
- Mỗi cú đẩy `δ` (làm xong việc, biến cố): `δ' = δ × (1 + s × dấu(δ) × b/100)`, `0 ≤ s < 1`. Đẩy thuận bản tính thì ăn mạnh, nghịch bản tính thì yếu; base 0 thì đối xứng; base âm tự đúng chiều. Tiêu sau hành động cũng là một cú đẩy nên cùng luật.

### 9.2 Được gì
- Vòng tự khuếch đại (§8.4) tự có chặn: lực kéo tăng theo bình phương độ lệch, đẩy dồn gấp đôi không làm lệch gấp đôi. Không cần biên cứng. **(SAI — đo ở §12: biến cố lặp thường xuyên vẫn đẩy tới cực; cần luật chai dần.)**
- Chỉ cần lưu độ lệch khác 0; người yên ổn không tốn gì.

### 9.3 Chú ý
1. **Biến cố càng nặng lại nguội càng nhanh lúc đầu.** Lệch 80, λ=2: thời gian còn một nửa chỉ bằng khoảng 1/2 so với kéo thường. Đúng với "chán / hăng nhất thời", sai với "bị phản bội".
   → Đề xuất tách hai phần lệch: `x = b + n + v`. `n` (ham muốn: làm thì tụt) hồi theo ngày; `v` (vết: do biến cố) hồi theo tháng / năm, cùng công thức, `g` nhỏ.
2. **Người khác nhìn và quan hệ đọc `b + v`, không đọc `n`** — người chăm vừa làm xong không bị coi là lười. Chọn hành động đọc đủ `b + n + v`.
3. **Scale theo base cộng dồn với base:** trục mạnh vừa hồi về chỗ cao vừa bị tiêu ít. Thử (bản rút gọn, §4), tỉ lệ tu luyện / tỉ lệ làm lại ngay, base cầu đạo 20 → 100:

| Biến thể | 20 | 60 | 100 |
|---|---|---|---|
| kéo tuyến tính | 3 / 1% | 12 / 3% | 19 / 6% |
| kéo mạnh khi lệch xa (λ=2) | 3 / 1% | 14 / 4% | 26 / 12% |
| scale tiêu s=0,5 | 3 / 1% | 14 / 6% | 26 / 17% |
| scale tiêu s=0,9 | 4 / 2% | 16 / 9% | 40 / 36% |
| λ=2 + s=0,5 | 4 / 2% | 16 / 8% | 32 / 23% |

Vẫn đơn điệu, nhưng `s` lớn làm người cực đoan lặp một việc. `s` để vừa phải.

## 10. Trạng thái bàn (2026-12-11) — đọc mục này trước, các mục trên là quá trình

### 10.1 Đã chốt (người dùng)
- Mọi NPC chung một bộ chỉ số; giữ thêm tag và quan hệ để tương tác, biến đổi hành vi.
- Mỗi người một base `b`; lệch càng xa kéo về càng mạnh; biên độ tăng giảm scale theo base.
- Phần lệch **tách hai**: `x = kẹp(b + n + v, −100, 100)`.

| | `n` — ham muốn | `v` — vết |
|---|---|---|
| Do | làm xong một việc | biến cố: phản bội, thua đau, được cứu, mất người thân |
| Hồi về 0 | theo số việc đã làm (§12) | theo tháng / năm |
| Công thức hồi, scale theo base | §9.1 | §9.1, `g` nhỏ hơn |
| Chọn hành động đọc | có | có |
| Quan hệ, người khác nhìn đọc | không | có |

Luật chạy:
- Sau hành động: `δ = −k × |c| × q × x` (chỉ trục `c × x > 0`), scale theo base, cộng vào `n`.
- Kết quả nặng (bị thương nặng, mất của lớn) cộng thêm một cú vào `v`. Việc thường không đụng `v`.
- Chỉ lưu `n`, `v` khác 0.
- Vòng thù (bị hại → thù → hại) giữ vì đúng thực tế, nhưng **không ai bị trải nghiệm ghim ở cực** (§14).

- 13 trục hai cực (§11).
- Không ai bị trải nghiệm ghim ở cực: luật dư địa theo trần (§14); không dùng "chai dần".
- Vết có biên so với base (§15); chính–tà tính từ cả bản tính lẫn phe (§16); điểm chính–tà thế lực đã duyệt (the_gioi/119).

- Hành động: **một danh mục chung** cho người chơi và NPC (§17, §18).

### 10.2 Đề xuất, chưa chốt
1. Công thức hành động theo trục và bảng biến cố (§11.2–11.3).
2. Tag giữ lại + tag mắc phải; tag / quan hệ chỉ làm vài loại hiệu ứng (§8.2, §15.3).
3. Biên theo từng trục / chiều và công thức hệ chính–tà (§15.1–15.2, §16).
4. Sợ hãi trừ điểm việc rủi ro; hậu quả làm phanh (§13).
5. Phản ứng khi hỏng `q` + kỳ vọng `E[a]` (§2.3).
6. Số hạng lợi ích (§2.2 bước 3) — chưa bàn kĩ; chọn bằng softmax (§12).
7. Gộp `XH.xet` vào bộ chọn chung (§8.3).
8. Mọi con số để sau khi chốt cơ chế.

## 11. Luật tăng giảm (nháp 2026-12-11). Bộ 13 trục hai cực: ĐÃ DUYỆT
Trục: Chăm/Phóng túng · Can đảm/Nhát · Nhẫn nại/Nóng nảy · Bao dung/Thù dai · Nhân từ/Tàn bạo · Chính trực/Gian tà · Trọng nghĩa/Cơ hội · Hợp quần/Cô độc · Hào phóng/Tham · Hiếu thắng/Điềm đạm · Cầu đạo/Hờ hững · Hiếu kỳ/An phận · Đa nghi/Cả tin.

### 11.1 Tiêu sau hành động (vào `n`)
Trừ **đúng các trục có trong công thức hành động**, với:
- chỉ trục đang cùng chiều với hành động (đang nghiêng ngược thì giữ nguyên);
- lượng tỉ lệ với giá trị hiện tại, không trừ số cố định (số cố định có thể đẩy sang cực kia): `lượng = k × hệ số × q × |x|`, kéo về phía 0;
- `q` theo kết quả (§2.3), việc dài tiêu nhiều hơn.

Ví dụ (k=0,5, thành, chưa scale theo base): làm việc (Chăm ++, Tham +, Nhẫn +, Trọng nghĩa +) với Chăm 70, Tham 40, Nhẫn 10, Cơ hội 20 → Chăm 35, Tham 30, Nhẫn 7,5, Cơ hội giữ 20.

Không cần luật "tăng sau hành động": phần tụt tự hồi về base.

### 11.2 Công thức hành động theo trục (đổi từ `hanh_dong.json` và `xa_hoi.js`; ++ = 1, + = 0,5)
| Hành động | ++ | + |
|---|---|---|
| Làm việc | Chăm | Tham, Trọng nghĩa, Nhẫn |
| Tu luyện | Cầu đạo | Nhẫn, Chăm, Hiếu thắng, Cô độc |
| Luyện võ | Hiếu thắng | Cầu đạo, Can đảm, Chăm |
| Tham ngộ | Cầu đạo | Hiếu kỳ, Nhẫn, Chăm |
| Đi chợ | Tham | Hợp quần, Cơ hội, Phóng túng, Cả tin |
| Tuần tra | Trọng nghĩa | Chính trực, Can đảm, Chăm |
| Nghỉ | | Phóng túng, Nhát, Cô độc, Hờ hững |
| Giao du | Hợp quần | Hào phóng, Trọng nghĩa, Nhân từ, Cả tin |
| Đi xa | Hiếu kỳ | Phóng túng, Cơ hội, Can đảm |
| Thám hiểm / bí cảnh | Can đảm | Hiếu thắng, Hiếu kỳ, Tham, Cầu đạo |
| Tranh đoạt | Tham | Gian tà, Hiếu thắng, Can đảm, Cơ hội, Tàn bạo |
| Chữa thương | | (chỉ do nhu cầu, không tiêu trục) |
| Giúp người | Nhân từ | Hào phóng, Trọng nghĩa |
| Hoà giải / bỏ qua | Bao dung | Nhẫn, Nhân từ |
| Kết nghĩa | Trọng nghĩa | Hợp quần, Cả tin |
| Tỉ thí | Hiếu thắng | Can đảm |
| Thách đấu | Nóng nảy | Hiếu thắng, Can đảm |
| Chế giễu | | Nóng nảy, Thù dai |
| Hãm hại | Thù dai | Gian tà, Cơ hội |
| Mưu sát | Tàn bạo, Gian tà | Thù dai |
| Trộm | Tham | Gian tà, Cơ hội |

Chỗ phải sửa khi đổi: "đi chợ" cũ có cả hào phóng lẫn tham (nay chung một trục) → bỏ hào phóng. **Đa nghi chưa có hành động nào của NPC** (cũ chỉ có nghe ngóng của người chơi): hoặc chấp nhận nó chỉ tác động điểm và quan hệ, hoặc thêm "dò xét / đề phòng".

### 11.3 Biến cố (vào `v`) — chỉ các biến cố demo đang có
▲ nhẹ, ▲▲ nặng; tên cực = bị đẩy về phía đó. Mức đẩy còn được scale theo base (§9.1).
| Biến cố | Ai | Đẩy |
|---|---|---|
| Đột phá thành | bản thân | Cầu đạo ▲, Can đảm ▲ |
| Đột phá hỏng, bị thương | bản thân | Nhát ▲; Cầu đạo theo base: dương thì phẫn chí ▲, âm thì Hờ hững ▲ |
| Thắng thách đấu | người thắng | Hiếu thắng ▲, Can đảm ▲ |
| Thua thách đấu, bị thương | người thua | Nhát ▲; Hiếu thắng theo base (phẫn chí / Điềm đạm) |
| Bị trộm | nạn nhân | Đa nghi ▲, Tham ▲ |
| Bị hãm hại / mưu sát hụt | nạn nhân | Đa nghi ▲, Thù dai ▲; **nếu thủ phạm là người thân thiết: ▲▲ và Cô độc ▲** |
| Bị chế giễu | nạn nhân | Nóng nảy ▲, Thù dai ▲ |
| Được giúp | người nhận | Cả tin ▲, Nhân từ ▲ |
| Được hoà giải | cả hai | Bao dung ▲ |
| Kết nghĩa | cả hai | Trọng nghĩa ▲, Hợp quần ▲ |
| Người thân bị giết | người ở lại | Thù dai ▲▲, Tàn bạo ▲, Đa nghi ▲ |
| Giết người | thủ phạm | Tàn bạo ▲▲ |
| Bị bắt phạt | thủ phạm | Nhát ▲; Gian tà theo base (hối cải / chai lì) |
| Nghèo kéo dài (mỗi tháng) | bản thân | Tham ▲ |

Tỉ thí và việc hằng ngày không đụng `v`. "Theo base" là tự củng cố bản tính; lực kéo §9.1 chặn không cho chạy mãi.

## 12. Đo thử hai bảng §11 (2026-12-11) — `node tools/he/x18_do_tinh_cach_chi_so.js`
400 NPC × 20 năm, 6 việc + 6 lần gặp mỗi tháng, nhóm 8 người cùng nơi. Rút gọn: chưa có lợi ích, tag, `E[a]`, thành/bại việc hằng ngày, chết chóc; mức đẩy ▲ = 10, ▲▲ = 25, quan hệ tự đặt. **Chỉ so giữa các biến thể, không lấy số tuyệt đối.**

| Biến thể | Làm lại ngay | \|vết\| TB | Trục cực đoan / người | Việc xấu / người / năm |
|---|---|---|---|---|
| mặc định (λ=2, vết nửa đời 12 tháng) | 21% | 43 | 3,18 | 54 |
| tắt biến cố | 14% | 0 | 0,21 | 27 |
| **chai dần khi lặp** | 15% | 5 | 0,30 | 33 |
| giãn cách 3 tháng giữa hai lần gây sự mỗi cặp | 17% | 24 | 1,80 | 5 |
| trần vết ±40 | 17% | 21 | 0,68 | 49 |
| giãn cách + chai dần | 15% | 4 | 0,28 | 11 |
| chai dần, chạy 100 năm | 15% | 5 | 0,33 | 35 |
| vết kéo thường (λ=0) | 24% | 57 | 4,01 | 50 |

Kết quả:
1. **Base điều khiển hành vi tốt:** tương quan base ↔ tần suất 0,57–0,74; base > 40 làm việc đó 15–43% số lượt, base < −10 chỉ 3–10%.
2. **Vòng tự khuếch đại xảy ra thật:** bản mặc định, việc xấu tăng 8 → 54 mỗi người mỗi năm, vết trung bình trục Bao dung −158 và Nhẫn −154. Lực kéo §9.1 **không đủ chặn** (đính chính §9.2).
3. **Chai dần chặn được:** biến cố cùng hướng lần thứ n chỉ còn 1/(1+số lần gần đây) (số lần quên một nửa sau ~12 tháng). Lần đầu vẫn nặng đủ. Cực đoan gần bằng khi tắt biến cố, ổn định 100 năm.
4. **Biến cố nhẹ mà nhiều là thủ phạm:** lần chạy đầu (chưa có gây sự) "được giúp" ~10 lần/năm làm cả thế giới thành nhân từ +68, cả tin +66.
5. **Ham muốn phải hồi theo số việc, không theo ngày:** demo ~6 việc/tháng; nửa đời "vài ngày" ≈ không có tiêu (làm lại ngay 27%, bằng khi k=0). Nửa đời 2 việc → 21%, 8 việc → 16%.
6. **Chọn:** điểm có dấu nên không dùng được `điểm^3` (§2.2) → dùng softmax `e^(điểm/T)`. Phải chia tổng hệ số, bỏ chia thì làm lại ngay tăng 21 → 32%.
7. **Lỗ hổng khi sinh base:** không tag cũ nào đẩy về "Hợp quần" (chỉ có cô độc) nên không ai base cao; Bao dung cũng vậy. Bộ sinh base phải tự tạo cả hai cực.

## 13. Vòng thù là đúng; vấn đề là bão hoà ở đâu (2026-12-11)
Người dùng: "bị hại → thù dai → hại người" đúng thực tế; thù dai có tương tác với sợ không; gây sự tới ngưỡng nào đó chắc sẽ bão hoà.

**Đính chính §12:** không phải tăng vô hạn, nó **có bão hoà** (đường chững dần). Cái hỏng là bão hoà quá cao: đa số bị ghim ở cực thù dai, base mất tác dụng, ai cũng giống ai.

| Phanh | Việc xấu / người / năm (năm 1 → 2 → 5 → 10 → 20) | Ghim cực Thù dai | Tương quan base ↔ hiện tại |
|---|---|---|---|
| không | 7 → 20 → 31 → 38 → 43 | 68% | 0,27 |
| chỉ sợ hãi | 5 → 17 → 31 → 38 → 42 | 70% | 0,23 |
| chỉ hả giận | 6 → 19 → 29 → 35 → 41 | 82% | 0,24 |
| chỉ hậu quả (bị thương, bị bắt, chết) | 5 → 10 → 9 → 10 → 8 | 10% | 0,43 |
| sợ + hậu quả + hả giận | 3 → 8 → 11 → 12 → 12 | 26% | 0,32 |
| ba phanh + chai dần | 4 → 7 → 6 → 6 → 5 | 0% | 0,96 |

- **Hậu quả là phanh chính**, bão hoà từ năm thứ 2. Demo đã có: bị thương, bị bắt (`XH.CF.nha`), chết, thắng thì nguôi.
- **Chai dần đầy đủ thì quá mạnh** (0,96 = trải nghiệm gần như không đổi được ai). Nếu dùng thì dùng nhẹ.
- Số vắng mặt (20–30% người đang bị thương / giam) là do số tự đặt, cao hơn mức chơi được.

**Sợ × thù:** hai trục độc lập, không cho trục này trừ trục kia; gặp nhau lúc chọn:
`điểm = Tính(a) + Lợi − rủi_ro(a) × độ_sợ(Nhát, chênh sức, từng bị đòn)`.
Thù giữ nguyên, chỉ đổi cách ra tay: gan → thách công khai; nhát → nói xấu, làm ngầm, chờ địch yếu; nhẫn → chờ thời. Thử: người thù dai mà nhát gây sự ít hơn (221 so 307 lượt) và thách đấu bằng nửa (2% so 5%) — đúng hướng nhưng mẫu nhỏ, chế giễu (rủi ro thấp) vẫn chiếm hơn 80%.

Không cần ngưỡng cứng: bão hoà tự sinh từ phanh. Cần chốt **tiêu chí**: một số ít người thành cực đoan (có ác nhân sinh từ bi kịch) hay không ai bị ghim.

## 14. CHỐT: không ai bị ghim ở cực (2026-12-11)
Luật dư địa, áp cho mọi cú đẩy vào `v` theo hướng ra xa trung tính:
`δ = δ × max(0, 1 − |b + v| / TRẦN)` (TRẦN số tạm 90). Càng gần cực, thêm một chuyện càng ít đổi — đây là bão hoà. Đẩy ngược về giữa không bị giảm.

Đo (ba phanh §13, 20 năm): trần 90 → **0 người** bị trải nghiệm đẩy quá 90; việc xấu 7,5 / người / năm. Người sinh ra đã quá 90 giữ nguyên bản tính (base nên sinh dưới TRẦN).

Thay cho "chai dần" (§12–13), không cần nữa.

**Còn mở:** có thêm "vết tối đa" (ví dụ 60) không. Có thì tính cách bẩm sinh còn rõ hơn (tương quan base ↔ hiện tại 0,68 so 0,46) nhưng biến cố đổi người được ít hơn.

## 15. Biên cho vết (2026-12-11)
**Chốt:** có giới hạn mức biến cố đổi một người so với lúc sinh ra. **Hướng người dùng:** biên khác nhau theo từng cặp trục, có thể theo chính–tà. Chi tiết dưới đây là đề xuất.

`biên(trục, chiều) = GỐC[trục, chiều] × hệ_chính_tà × hệ_tag`; áp mềm như §14: `δ × max(0, 1 − |v| / biên)` khi đẩy ra xa base.

### 15.1 Theo trục và chiều (mức, chưa phải số)
| Trục | Biên | Lệch chiều |
|---|---|---|
| Đa nghi, Bao dung, Can đảm, Hợp quần (phản ứng trước biến cố) | rộng | thành đa nghi / thù dai / nhát dễ hơn quay lại |
| Chăm, Nhẫn, Hiếu thắng, Cầu đạo, Hiếu kỳ, Hào phóng (thói quen) | vừa | đều hai chiều |
| Chính trực, Nhân từ, Trọng nghĩa (đạo làm người) | hẹp | đều; phá được bằng biến cố bước ngoặt (§15.3) |

### 15.2 Theo chính–tà
Dùng **base** Chính trực/Gian tà của người đó (không dùng giá trị hiện tại, tránh càng sa càng được sa thêm). Áp cho các trục đạo đức khác (Nhân từ, Trọng nghĩa, Bao dung, Hào phóng):
`hệ = 1 + κ × chiều × b_chính/100` (chiều +1 khi đẩy về phía thiện, −1 về phía ác).
Người chính: sa xuống khó, quay về dễ. Người tà: ngược lại. Trục Chính trực không áp thêm (đã có scale theo base §9.1).

Ví dụ cùng mất người thân: người chính thù dai lên mạnh (muốn trả thù) nhưng tàn bạo nhích ít; người tà đi xa cả hai.

### 15.3 Bước ngoặt
Chuyện "nhập ma", "hoàn lương", "đại ngộ" không nới biên cho mọi người mà là **tag mắc phải** đổi biên (loại hiệu ứng thứ 6, thêm vào §8.2). Hiếm, có điều kiện, kể được thành chuyện.

### 15.4 Chưa rõ
"Theo chính–tà" là bản tính cá nhân (đang viết) hay cả phe / môn phái. Nếu là phe: nên đi qua tag / môn quy, không nhét vào công thức biên.

## 16. Chính–tà: CHỐT dùng cả bản tính lẫn phe (2026-12-11)
Một số `c` ∈ −1..1 cho công thức biên §15.2:
`c = kẹp( α × b_chính/100 + β × P_phe, −1, 1 )`, `α > β` (bản tính nặng hơn môi trường). Người không thế lực: `P_phe = 0`.
`hệ = 1 + κ × chiều × c`.

| Bản tính | Phe | Kết quả |
|---|---|---|
| chính | chính | khó sa nhất |
| tà | tà | khó hoàn lương nhất |
| chính | tà | gần cân bằng: giằng xé, đổi được cả hai phía |
| tà | chính | được kìm lại nhưng vẫn nghiêng tà |

- Đổi phe / bị đuổi / phản môn: biên đổi ngay. Vết đã vượt biên mới **không bị cắt**, chỉ không đẩy thêm; tự nguội dần.
- Phe không đổi base. Việc phe cấm / khuyến khích hành động đi qua môn quy (tag), không tính lại ở đây.

**Thiếu dữ liệu:** `thu_the_luc` (238) và `ho_so_the_luc.json` (99) **chưa có trường chính–tà**; `tinh_cach.json → phe` là lập trường đại cục (phản thiên / tuân chỉ…), không phải chính–tà. Đã thêm và được duyệt 2026-12-11: the_gioi/119, `du_lieu/chinh_ta_the_luc.json`.

## 17. Lợi ích dựa trên hành động ở địa điểm (2026-12-11, đang bàn)
Ý người dùng: địa điểm đã có nhiều hành động; NPC dựa vào chức vụ, chỉ số, tag mà tự làm; kết quả gần như biết trước.

### 17.1 Hiện trạng
- `hanh_dong_dia_diem.json`: 73 hành động, **của người chơi**; NPC chạy hệ khác (`hanh_dong.json`). Trường `npc` là người phục vụ (chủ quầy, người gác), không phải người làm.
- 32 đã chạy trong demo, 29 có nút nhưng chưa tác dụng, 12 để sau. `run()` sửa thẳng `S` và ghi log → NPC không gọi được.
- Dùng lại được: `noi`, `mo` / `lam` (điều kiện), `chi` (giá), `hq` (thứ bị đổi). Chưa dùng được: `kq` viết bằng lời (11/73 có số), `rr` là chữ.

### 17.2 Đề xuất: một danh mục, hai người dùng
Mỗi hành động khai: nơi, điều kiện, giá, **kết quả bằng số**, rủi ro (xác suất, mức), công thức trục. Một hàm áp kết quả nhận người làm bất kỳ; giao diện người chơi chỉ là lớp ngoài.

`Lợi(a) = Σ nhu_cầu[r] × được[a, r] − giá − xác_suất_rủi_ro × thiệt × độ_sợ`
- `nhu_cầu[r]` 0..1: bạc, thương tích, tu vi, công pháp, quan hệ, địa vị (đã có một phần ở `NKH.nhuCau`).
- Kết quả biết trước nên **tính thẳng**, bỏ `E[a]` (§2.2) cho việc thường; chỉ việc may rủi mới cần.

### 17.3 Ba vai của chức vụ, chỉ số, tag
| | Việc |
|---|---|
| Chức vụ | được làm gì; **phận sự** phải làm trước (gác, trông quầy); muốn gì (thăng chức) |
| Chỉ số | thích làm gì; coi trọng cái được nào (tham coi trọng bạc) |
| Tag | ngoại lệ: cấm, nhân điểm |

Chỉ đưa cho NPC những việc có kết quả mà NPC có theo dõi (hiện chủ yếu bạc, tu vi, công pháp, thương, quan hệ); việc như đọc bảng, hỏi đường không có lợi gì với NPC.

## 18. CHỐT gộp chung — khuôn và các bước (khuôn, bước là đề xuất)
### 18.1 Một mục trong danh mục
```json
{ "id": "chua_thuong", "noi": ["@y_te"], "ai": ["nguoi_choi", "npc"],
  "dieu_kien": ["bi_thuong", "bac>=chi"],
  "chi":    { "gio": 0.5, "bac": "gia_chua_thuong" },
  "duoc":   { "thuong": -1 },
  "rui_ro": null,
  "truc":   {} }
```
- `duoc` chỉ dùng ít loại: bạc, tu vi, tầng công pháp, thương, quan hệ, cống hiến, danh vọng, vật phẩm. Số phụ thuộc cấp thì ghi **tên hàm**, hàm viết một lần.
- Hàm áp chung nhận "người làm" qua một lớp đọc / ghi: người chơi (`S`) và NPC (`p`) lưu thương tích, tu vi, thời gian khác nhau.
- Giao diện, lời kể, cảnh có lựa chọn của người chơi nằm ngoài danh mục.

### 18.2 Chỗ hai hệ đang lệch nghĩa
- "Tu luyện" hai phía khác số và khác hệ quả (§19). (`tu_luyen_dai` đã bị tắt từ B0.4, JSON vẫn ghi `co`.)
- Việc phận sự (gác, trông quầy) không có trong 73 hành động → thêm mục chỉ NPC.
- Điều kiện kiểu "đang chú tâm một kĩ năng" cần cách hiểu riêng cho NPC.

### 18.3 Các bước (mỗi bước kiểm được)
1. Khuôn + lớp "người làm"; chuyển chữa thương, nghỉ, tu luyện dài, luyện võ, giao du. Bộ chọn cũ giữ nguyên. Kiểm: bot không lỗi, người chơi bấm ra như cũ, NPC đo 365 ngày không lệch.
2. Việc kiếm bạc và phận sự (việc vặt, việc trong môn, gác, trông quầy).
3. Lợi ích theo nhu cầu; bỏ dần hệ số vá.
4. Đổi bộ chọn sang 13 trục (base, ham muốn, vết).
5. Tương tác người–người (`XH`) vào danh mục.

Danh mục trước, tính cách sau: đổi từng thứ một thì lệch số đo còn biết do đâu.

## 19. Bước 1 đã làm (2026-12-11)
- `demo/he/danh_muc.js` (`DM`): chữa thương, nghỉ, tu luyện, luyện võ, giao du. Giờ, nơi, điều kiện, hệ quả **của NPC** chuyển về đây; `npc_hq.js`, `nhu_cau.js` gọi sang (bỏ hai bản chép nơi y quán).
- Người chơi: logic **chưa chuyển**, danh mục mới trỏ tới khoá. Gộp hệ quả được sau khi chốt bảng dưới.
- `tu_luyen_dai` thay bằng `tu_luyen` (tĩnh toạ) trong 5 việc, vì tu dài ngày đã bỏ.
- Kiểm: hạt cố định, 12 tháng, 571 NPC — băm trạng thái trước và sau **trùng khít** (cả bản có gây thương); từng việc áp lên 200 NPC trùng; bot 60 ngày 0 lỗi.

### Hai phía đang khác luật — cần chốt trước khi gộp hệ quả
| Việc | Người chơi | NPC |
|---|---|---|
| Chữa thương | 0,5 giờ; giá và cách chữa theo bậc thương / tắc mạch; nhận cả thú y | 2 giờ; 3 lương; khỏi ngay |
| Nghỉ | sang tháng | một đoạn 3 giờ, tu theo chuyên tâm |
| Tu luyện | 3 giờ, phải ở nơi tu | 6 giờ, ở đâu cũng được |
| Luyện võ | 3 giờ ở võ quán, tu kĩ năng chú tâm | 4 giờ, ở đâu cũng được, tự chọn công pháp |
| Giao du | tăng hảo cảm một người cùng nơi | không có hệ quả riêng |

## 20. Áp vào thôn Thanh Hà (2026-12-12, đang bàn, chưa code)
**Hiện trạng thôn (`demo/thon/thon.js` `npcBuoi`, the_gioi/113 §13):** 26 người, mỗi người ~5 tag; buổi rảnh chọn trong 7 việc (theo lịch, ở nhà, la cà, kể chuyện, để mắt xóm giềng, kiếm chuyện, lảng vảng) bằng `CHON.chon` (trọng số tag + áp lực `x` ẩn). Hảo cảm cặp = 12 × hợp khắc tag. Chạy 35 ngày × 5 buổi. Thôn **không** nạp `danh_muc.js` của demo chính.
**Khác demo chính:** chỉ 35 ngày → phần «vết hồi theo tháng, năm» gần như không dùng; chỉ cần *base + ham muốn hồi theo số lần làm*, cộng vết ngắn từ biến cố trong thôn (bị vòi, bị đánh, bị trộm, được can).
**Đề xuất bốn bước, mỗi bước đo lại số §13.5 (vòi tiền 4,5 · trộm 3 · can 3 · lật sạp/đánh 0,5 · NPC đánh nhau 0,8 mỗi ván):**
1. Đặt base 13 trục cho 26 người: sinh tự động từ tag bằng bảng quy đổi, rồi sửa tay ~10 người có chuỗi. Chưa đổi hành vi, chỉ hiện chữ tính nết theo trục.
2. (người dùng chốt thêm 2026-12-12) Thêm nhóm **áp lực** vào việc rảnh: gạo hoặc bạc thấp kéo mạnh các việc đi mua gạo, làm thuê, xin gạo; người có trục Gian tà / Tham / Tàn bạo cao thì kéo sang trộm, vòi tiền; nhóm võ (7 người trong `song.vo`) có việc ra luyện võ khi rảnh. Số gạo, bạc lấy từ `song.js` có sẵn; trục quyết định cách xử lý túng thiếu (chăm → làm thuê, tham → trộm, hào phóng → chịu đói hoặc xin). Cần đo: người túng có ra việc đúng không, trộm / vòi có tăng quá không. Bảy việc rảnh chọn theo trục (uc_hiep ← Tàn bạo, Hiếu thắng, Gian tà; che_cho ← Nhân từ, Trọng nghĩa, Can đảm; tay_may ← Cơ hội, Hào phóng/Tham, Gian tà; don_chuyen ← Hiếu kỳ, Hợp quần; la_ca ← Hợp quần, Phóng túng; o_nha ← An phận, Cô độc; theo lịch ← Chăm). Tag giữ vai «mở việc» (chỉ người có tag tay_may mới trộm được); trục quyết định *bao nhiêu*.
3. Ham muốn tiêu theo việc, hồi theo số lần; vết từ biến cố, có trần dư địa (§14). Phanh sợ hãi: kẻ ức hiếp bị đánh / bị bắt thì bớt kiếm chuyện vài ngày.
4. Hảo cảm gốc cặp tính từ trục (giống/đối) thay bảng `hop` theo tag; lời «dạo này» và tính nết hiện theo trục.
**Chưa đụng:** người chơi (`NET_TINH`, tự quyết), chuỗi sự kiện, số liệu tài sản. **Chờ chốt:** (a) bỏ phần vết dài cho thôn? (b) base tự sinh rồi sửa tay, hay viết tay cả 26? (c) tag 5 loại mới giữ làm «mở việc»? (d) bao giờ gộp tương tác người chơi (trò chuyện, phụ một tay, tỉ thí) với việc rảnh của NPC vào danh mục chung.

**Đã chốt (2026-12-12):** làm theo đề xuất (a–d) và thêm áp lực gạo, bạc, luyện võ vào bước 2.

## 21. Thôn bước 1 đã làm (2026-12-12): base 13 trục cho 26 người
- `tools/he/x20_thon_truc.js` đổi tag → trục (bảng 28 tag; mỗi tag chạm 1–3 trục, trọng số theo thứ tự tag như `wTag`), cộng lệch riêng ±15 theo tên, nén mềm `90·tanh(v/90)` cho khỏi dồn về cực (chỉ 1/338 giá trị ≥ 80). Ra `the_gioi/du_lieu/thon_truc.json` và `demo/thon/data_truc.js`.
- `demo/thon/truc.js` + một dòng ở `ui.js`: bảng người hiện thêm «Tính tình (trục)» (2 trục lệch nhất khi mới quen, 5 khi thân; ≥ 60 là «rất», ≥ 30 là «khá»). Sư gia còn mặt nạ thì không hiện.
- **Không đổi hành vi:** không đoạn code nào khác đọc trục. Kiểm: bot 20 ván `khon` không lỗi; vào ván, người đã quen hiện đúng chữ.
- **Chưa sửa tay** (mục `SUA` trong script rỗng). Người dùng duyệt bảng 3 trục lệch nhất của từng người (chạy lại script để xem) rồi chỉ chỗ sai; ưu tiên ~10 người có chuỗi.

## 22. Thôn bước 2 đã làm (2026-12-12): việc rảnh chọn theo trục + áp lực
- `demo/thon/npc_truc.js` (`NPC_TRUC`): thay `CHON.chon` trong `npcBuoi` (một dòng ở `thon.js`); `NPC_TRUC.bat = false` hoặc bỏ file thì về cách cũ. Điểm mỗi việc = nền + Σ trục × hệ số + áp lực; chọn bằng roulette theo điểm². Tag vẫn «mở việc» (kiếm chuyện, trộm, can, kể chuyện cần đúng tag).
- **Áp lực:** mức túng 0 / 0,5 / 1 từ gạo, bạc, đói (`nk` của song.js). Túng kéo việc làm nghề và làm thuê, đẩy việc la cà xuống; người Gian tà / Tham kéo thêm sang trộm, vòi. 4 việc mới: **mua gạo** (chỉ khi gạo vơi hơn sau bữa sáng), **làm thuê** (+4 bạc, tối đa 3 người / ngày), **xin gạo** (người thân có ≥ 3 đấu cho 1 đấu, hảo cảm +3), **luyện võ** (7 người nhóm võ, ở võ quán; hiện chỉ ghi «dạo này», chưa tăng chỉ số).
- **Đo** (`tools/he/x21_do_hanh_thon.js`, 40 ván bot `khon`, mỗi ván): cũ → mới: vòi tiền 7,4 → 8,2 · người can 4,4 → 3,9 · đánh nhau 1,35 → 0,7 · mất gạo 2,2 → 2,5 · bắt gặp trộm 1,1 → 1,7; chết 12 → 13/40; ngày tb 26,4 → 27,5. Việc mới mỗi ván: làm thuê ~15, luyện võ ~27, mua gạo / xin gạo <1. Bot `bua` 40 ván và `mp` 6 ván không lỗi.
- **Số liệu tạm, chưa chỉnh:** nền che_cho 0,9, uc_hiep −0,2, don_chuyen 0,5; áp lực túng yếu vì gạo, bạc của NPC đang dễ (túng thật hiếm trước ngày ~20). Đánh nhau giảm vì chưa có vết / ham muốn (bước 3).
- **Chưa làm:** ham muốn tiêu theo việc, vết từ biến cố, phanh sợ hãi (bước 3); hảo cảm cặp theo trục (bước 4); luyện võ chưa có hệ quả số.
