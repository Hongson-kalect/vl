# 188 — Hệ vật phẩm: nhận xét và phân chia lại vật quý (đặc tả bản 1, 2026-12-24)

Trạng thái: **đặc tả bản 1, người dùng đã duyệt cả ba điều ở §8 (2026-12-24); đã code Đ0–Đ4 (bước 4.4e0, 4.4e, 4.4f)**. Mọi số là tạm. [ND] = người dùng nói.
Liên quan: `129` (bình cảnh), `155` (tài nguyên theo nấc), `177` (bình cảnh công pháp), `184` (pháp bảo), `173` §4.11–4.12 (yêu thú), `27` (thần công), `179` (dòng hàng thế lực).

## 1. Đích
1. [ND] Đồ rơi từ yêu thú có bốn phẩm **lam, tím, vàng, đỏ**; tinh anh rơi phẩm thấp, thủ lĩnh phẩm cao; không rơi công pháp.
2. [ND] Các hướng vật đặc biệt được phân bổ tài nguyên rõ ràng.
3. [ND] Thần công không đột phá bằng vật thường; dùng chung vật cao cấp được, sinh vật mới nếu không sợ rối.
4. Vật quý phải **có thật**: có tên, có người giữ, có nơi sinh ra, cướp và tranh được.

## 2. Hiện trạng
### 2.1 Đếm từ dữ liệu
- 156 nguyên liệu (dải 1–5: 24 / 15 / 43 / 32 / 42), 155 món đã có chỗ dùng trong công thức hoặc vật tu hành. **Không thiếu tên món.**
- Màu nguyên liệu và trang bị đang có năm bậc: trắng, xanh, tím, vàng, đỏ (`HTR.MAUS`). Không có lam.
- Vật có trong `vat_pham_tien_trinh.json` mà mã game chưa dùng: Tàn quyển bí kíp cổ, Kỳ trân dưỡng thần, Mảnh Thần Công Trấn Thế. Trà Ngộ Đạo và Trầm Hương chưa có tác dụng (`177` §9).

### 2.2 Đo trong ván (bản thử Đại Dực, làng 0 và 2, 8 năm, khoảng 200 NPC)
| Việc | 8 năm | Mỗi năm |
|---|---|---|
| NPC dùng vật tăng thanh | 3 825 / 3 466 | ~450 |
| NPC dùng vật căn cốt | 120 / 131 | ~16 |
| NPC dùng vật ngộ tính | **0 / 0** | 0 |
| NPC dùng món ngộ công pháp (làng 0) | 2 204 (kho 1 409, chợ 792, túi 3) | ~275 |
| NPC có thêm pháp bảo (kho, đổi, thợ, tiệm; làng 0) | 188 | ~23 |
| Tinh anh bị NPC hạ | 72 / 78 | ~9 |
| Đầu ổ bậc 1–2 / thú vương bị hạ | 58 / 21 · 57 / 21 | ~7 / ~2,6 |
| Nguyên liệu trong túi cả 200 NPC lúc cuối | 21 / 18 món | — |
| Chợ lúc cuối, dải 1 / 2 / 3 / 4 / 5 (làng 0) | 1 058 / 286 / 16 / 0 / 0 | — |
| NPC nắm thần công | **0 / 0** | — |

### 2.3 Nhận xét
(Hiện trạng trước 4.4e0.)
1. **Tốt, giữ nguyên:** tên món đủ và gắn với hệ, dải, nơi mọc; dải 1–2 chảy đều qua chợ; kho thế lực giúp NPC tu bình thường (người dùng chốt ở `155` §3.2c).
2. **Hở lớn nhất: vật quý không có thật.** NPC tăng căn cốt bằng cách trả điểm cống hiến hoặc bạc rồi được cộng luôn; không có viên đan nào được chế, giữ hay mất. Kho thế lực chỉ là **một con số mỗi dải**, không biết trong đó có gì.
3. **Vì vậy không có gì để tranh.** 200 NPC chỉ giữ khoảng 20 nguyên liệu, nên cướp, đấu giá, tìm vật ít cớ xảy ra.
4. **Ngộ tính bị bỏ quên:** 8 năm không NPC nào dùng vật ngộ tính.
5. **Màu không có nghĩa ở phần tu luyện:** căn cốt, bình cảnh, món ngộ chỉ xét dải và độ hiếm. Món trắng và món đỏ như nhau.
6. **Thần công quá dễ:** qua mốc nào cũng chỉ cần một món dải 5 đúng hệ, kể cả da hay xương thú; không có đúng hệ thì nhận món vô hệ.
7. **Pháp bảo và công pháp đã có nguồn riêng khá đủ** (`184`, `177`); chỉ thiếu nguồn từ yêu thú.

## 3. Thiết kế: hai tầng hàng
| | **Hàng thường** | **Vật quý** |
|---|---|---|
| Gồm | thức ăn, thuốc, vật tăng thanh, món ngộ thường, nguyên liệu chế tác thường, đan căn cốt dải 1–2 | **món chính** để luyện đan căn cốt dải 3 trở lên và vật ngộ tính (§3b), **món lõi**, pháp bảo và trang bị từ lam trở lên |
| Cách đếm | như nay: kho là số theo dải, mua được | **từng món một**: tên, dải, phẩm, ai giữ, từ đâu |
| Nguồn | chợ, kho, tiệm, hái, thú thường | chỉ từ §5 |
| Mất | dùng là hết | dùng, bị cướp, thừa kế, bán, hỏng |

Hàng thường không đổi, nên NPC tu bình thường như người dùng đã chốt. Chỉ phần đỉnh mới khan.

**Phẩm của vật quý:** dùng lại thang màu đang có, **«xanh» đổi tên hiển thị thành «lam»**. Mã khoá `xanh` giữ nguyên nên ván lưu cũ không hỏng. Trắng là hàng thường. Không thêm bậc màu thứ sáu.
- **Dải** nói món hợp với cảnh giới nào. **Phẩm** nói món tốt tới đâu trong dải đó.
- Phẩm có tác dụng cho đồ dùng một lần: đan căn cốt lam +2, tím +3 (như nay), vàng +4, đỏ +5; vẫn giữ hạn mức mỗi mặt. Vật ngộ tính lam +3, tím +5 (như nay), vàng +6, đỏ +8. Đan giữ đúng phẩm của món chính (§3b).

**Món lõi** = phần tinh tuý, tách khỏi phần thịt xương: tinh thạch, tinh phách, hạch thú, tài địa bảo, linh dược dải 4–5, kim loại quý. Bì, cốt, huyết, vảy, nọc… **không** phải món lõi, chỉ để chế tác và luyện đan.

## 3b. Đan phải luyện
[ND] 2026-12-24: trừ thú đan, đan khác không tự rớt; lấy vật phẩm rồi cùng vật phẩm khác luyện ra.

- **Rơi thẳng:** chỉ nội đan yêu thú (`demo/he/dau_o.js`).
- **Phải luyện:** đan phá bình cảnh, đan căn cốt, vật ngộ tính = món chính + phụ liệu. Nguyên liệu thô không ăn thẳng được.
- **Món chính:** nguyên liệu trong `vat_tu_hanh.json`, hoặc phần quý của con thú đầu đàn. Đan bình cảnh: một món một viên. Đan căn cốt, ngộ tính: một món quý một viên; hàng thường cùng tên phải đủ 2 / 3 / 5 / 5 / 5 món cùng phẩm (dải 1–5).
- **Ai luyện:** thầy đan đủ bậc, dược điếm (tới dải 3), đan phòng thế lực mình, hoặc người chơi tự luyện ở nơi có lò. Phí trả cho người luyện. Hỏng thì mất món chính và phụ liệu.
- Đan giữ phẩm của món chính. Số tạm ở `DTU.CF`; code `demo/he/dan_tu.js`, tắt `?dtu=0`.
- Đan căn cốt dải 1–2 vẫn bán ở tiệm như cũ.

## 4. Thần công: dùng món lõi, không sinh vật mới
| Mốc | Cần một món lõi đúng hệ | Phẩm từ | Thêm |
|---|---|---|---|
| Tầng 4 | dải 3 | tím | 2 trong 3 đường của `177` như nay, món lõi là đường bắt buộc |
| Tầng 8 | dải 4 | vàng | như trên |
| Tầng cuối | dải 5 | đỏ | cả 3 đường như `177`; tích luỹ là **thử thách riêng** của môn |

Dải khớp với cảnh giới lúc tới mốc: môn 13 tầng bắt đầu ở nấc 6 thì tới các mốc này quanh nấc 9, 13 và 18.

**Món lõi sẵn có phủ đủ mọi hệ:**
| Hệ | Dải 3 | Dải 4 | Dải 5 |
|---|---|---|---|
| Mộc | Mộc Tinh Thạch | Nhân Sâm 50 Năm, Cửu Diệp Linh Chi | Mộc Tinh Phách, Mộc Linh Tâm, Tử Linh Chi, Nhân Sâm Vương |
| Hoả | Hỏa Tinh Thạch | Huyết Bồ Đề, Hỏa Tinh Chi, Hạch Xích Lân Cự Mãng | Hỏa Tinh Phách, Hạch Viêm Nham Cự Quy |
| Thuỷ | Thủy Tinh Thạch | Linh Tuyền Thủy | Thủy Tinh Phách, Hạch Cự Thể Kình Ngư |
| Thổ | Thổ Tinh Thạch, Hạch Hắc Giáp Địa Tích | Địa Tâm Nhũ | Thổ Tinh Phách, Ngọc Tủy |
| Lôi | Lôi Tinh Thạch | Lôi Tinh Thạch Cổ | Lôi Tinh Phách |
| Băng | Băng Tinh Thạch, Hạch Băng Tinh Mãng Xà | Thiên Sơn Tuyết Liên, Hàn Đàm Tinh, Hạch Băng Phách Huyền Hùng | Băng Tinh Phách, Huyền Băng Tủy |
| Phong | Phong Tinh Thạch, Vân Mẫu Phiến | Phong Linh Thảo | Phong Tinh Phách, Hạch Bạch Hổ, Hạch Bạch Mao Viên |
| Quang | Quang Tinh Thạch, Hạch Kim Điêu | Tử Tâm Thảo | Quang Tinh Phách, Thái Dương Tinh Hoa, Ngộ Đạo Trà Diệp, Hạch Kim Sí Điêu Hoàng |
| Ám | Ám Tinh Thạch, Hạch U Ảnh Báo Ma, Hạch Huyết Bức Vương | Hạch Huyết Chu Độc Tướng | Ám Tinh Phách, Thái Âm Tinh Hoa, Hắc Liên Ngàn Năm |
| Vô hệ, môn binh khí | Huyền Thiết, Ô Kim, Tinh Cương | Mặc Thiết, Xích Tinh Kim, Thanh Cương Cổ, Hạch Thiết Lân Cự Tê | Thiên Ngoại Vẫn Thiết, Kim Cang Tinh, Hỗn Nguyên Tinh Kim |

- Hệ nào cũng có món ở cả ba dải; mỏng nhất là lôi (mỗi dải một món). Vì vậy **không cần vật mới**.
- **Bỏ luật «thiếu hệ thì nhận vô hệ» cho thần công** (công pháp thường vẫn giữ). Bù lại, món lõi của mọi hệ có thể ra ở bí cảnh, cơ duyên và đấu giá, kể cả hệ không mọc ở Đại Dực.
- **Mảnh Thần Công Trấn Thế** (đã có tên, chưa dùng): thay được món lõi **mọi hệ** ở tầng cuối. Chỉ ra ở cơ duyên lớn, để không ai kẹt mãi vì một hệ hiếm.
- Ai có món lõi vàng, đỏ thì tin có thể lộ theo luật tin sẵn có, thành cớ tranh đoạt.
- Viên mãn của công pháp thường phẩm cực: món lõi dải 4, phẩm tím. Phẩm thượng trở xuống giữ như `177`.

**Đã làm 2026-12-24 (4.4f, `than_cong.js`).** Tắt: `?tco=0`. Số tạm ở `TCO.CF`. Luật tạm của Claude (bảng trên chỉ ghi «vô hệ, môn binh khí»): môn binh khí dùng vô hệ, môn lai nhận thêm hệ phụ. Mảnh ra ở cơ duyên lớn với khả năng 12 %. Người chơi xong cơ duyên lớn nay cũng được một món quý (trước chỉ NPC).

Đo 10 năm, bản thử, làng 0 / 1 / 2 / 3: chết 171 / 160 / 146 / 177 (654; trước 4.4f 707); nấc trung bình 8,16 / 8,34 / 8,34 / 8,25; 0 lỗi JS, mọi ngưỡng đạt; món quý 29,8 / 29,9 / 29,7 / 30,7 mỗi năm; đổi chủ 36 / 42 / 26 / 31, cướp 17 / 7 / 3 / 14 (30 %). Ở bản thử không NPC nào có thần công hay phẩm cực, nên cơ chế này chưa đổi thế giới ở đó.

**16 thử thách riêng** (`du_lieu/thu_thach_than_cong.json`; mỗi môn phải đủ cả các phần). «Người hơn» = thắng người hơn cảnh giới (tới nấc 18 thì ngang là được); «người ngang» = ngang hoặc hơn.

| Mã | Thử thách |
|---|---|
| TC-01 | thắng 2 người hơn; hạ 1 yêu thú từ dải 4 |
| TC-02 | thắng 3 người ngang dùng kiếm; 1 người hơn |
| TC-03 | luyện 60 ngày ở sông, hồ, biển, thác; thắng 3 người ngang |
| TC-04 | thắng 3 trận sinh tử; hạ 2 yêu thú từ dải 4 |
| TC-05 | luyện 60 ngày ở hoang mạc, thảo nguyên, núi; thắng 2 người ngang dùng đao |
| TC-06 | luyện 60 ngày ở đồng bằng, thảo nguyên, hoang mạc; thắng 1 người hơn |
| TC-07 | thắng 4 trận sinh tử; luyện 60 ngày ở núi, hang |
| TC-08 | luyện 60 ngày ở rừng, linh mộc, đầm; hạ 3 yêu thú từ dải 4 |
| TC-09 | thắng 3 người hơn |
| TC-10 | luyện 150 ngày ở núi, biển, thảo nguyên; thắng 1 trận sinh tử |
| TC-11 | luyện 120 ngày ở đồng bằng, thảo nguyên, hoang mạc; thắng 2 người ngang |
| TC-12 | luyện 90 ngày ở hàn đàm, vùng tuyết; thắng 2 người ngang dùng kiếm |
| TC-13 | luyện 60 ngày ở địa hoả, núi lửa, suối nóng; thắng 2 trận sinh tử |
| TC-14 | luyện 90 ngày ở hang, đầm, chiến trường; thắng 1 người hơn |
| TC-15 | luyện 90 ngày ở núi, mỏ, hang; hạ 2 yêu thú từ dải 4 |
| TC-16 | luyện 60 ngày ở núi; thắng 2 người hơn |

## 5. Phân chia nguồn vật quý
### 5.1 Lượng ra mỗi năm, bản thử (~200 NPC)
| Nguồn | Số lần / năm | Khả năng ra | Lam | Tím | Vàng | Đỏ | Cộng |
|---|---|---|---|---|---|---|---|
| Tinh anh | ~9 | 35 % | 2,7 | 0,5 | — | — | 3,2 |
| Thủ lĩnh (đầu ổ bậc 1–2) | ~7 | 70 % | 2,8 | 1,8 | 0,3 | — | 4,9 |
| Thú vương (bậc 3 trở lên) | ~2,6 | 100 %, 1–2 món | — | 1,6 | 1,8 | 0,4 | 3,8 |
| Điểm quý dải 3+ (8 điểm) | 6 tháng một món mỗi điểm | — | 10 | 5 | 1 | — | 16 |
| Bí cảnh, cơ duyên lớn | theo lịch sự kiện | theo tầng sâu | — | 1 | 1 | 0,5 | 2,5 |
| **Cộng** | | | **15,5** | **9,9** | **4,1** | **0,9** | **~30** |

Thú thường: không ra vật quý. Thợ, lò đan, đấu giá: chỉ **đổi dạng, đổi chủ**, không sinh thêm món quý.

### 5.2 Chia về đâu
| Hướng | Phần | ~Món/năm | Đối chiếu nhu cầu đo được |
|---|---|---|---|
| Căn cốt dải 3+ | 35 % | 10 | nay ~16 lần/năm cho **mọi** dải; dải 1–2 vẫn mua như cũ. Chưa tách được phần dải 3+, phải đo ở Đ0 |
| Pháp bảo, trang bị (món hoặc nguyên liệu chính) | 30 % | 9 | nay ~23 món/năm gồm cả đồ trắng của tiệm, kho |
| Món lõi (thần công, viên mãn phẩm cực, rèn đồ đỏ) | 25 % | 8 | nay chưa ai cần; tối đa 3 NPC mỗi thần công (`27` §2b) |
| Ngộ tính | 10 % | 3 | nay 0 |

### 5.3 Điểm quý về tay ai
Điểm có chủ: món vào kho thế lực **ghi tên từng món**; người đứng đầu tự cân nhắc qua `CN`: giữ cho mình, ban cho người có công, đổi cống hiến, bán đấu giá. Điểm vô chủ: ai tới khai được thì lấy, có thể bị tranh.

### 5.4 Bảng rơi theo loài (11 loài ở bản thử)
Mỗi loài 1–2 hướng, theo hệ và nét mạnh của loài. Dải của món theo nấc con thú.
| Loài | Hướng chính | Hướng phụ |
|---|---|---|
| Thiết Bì Hắc Hùng | căn cốt | — |
| Thiết Nha Dã Trư (thổ) | căn cốt | món lõi thổ |
| Thạch Giác Sơn Dương (thổ) | căn cốt | — |
| Hàn Đàm Ngạc (thuỷ) | trang bị (giáp) | món lõi thuỷ |
| Thanh Phong Lang (phong) | trang bị, pháp bảo thân pháp | món lõi phong |
| Hắc Lĩnh Kim Tiền Báo | pháp bảo thân pháp | — |
| Xích Viêm Liệp Báo (hoả) | trang bị (binh khí) | món lõi hoả |
| Xích Vĩ Hồ (hoả) | ngộ tính | pháp bảo |
| Trúc Diệp Độc Xà (mộc) | ngộ tính | món lõi mộc |
| Kim Điêu Liệp Phong (quang) | pháp bảo | món lõi quang |
| Huyết Bức Vương (ám) | căn cốt | món lõi ám |

Rơi **vật có sẵn tên** hoặc nguyên liệu chính của món đó, không bao giờ rơi viên đan (§3b). Tinh anh thường ra nguyên liệu, thủ lĩnh hay ra pháp bảo thành phẩm hơn. Không con nào rơi công pháp.

## 6. NPC và người chơi cùng luật
- NPC muốn vật quý thì tự cân nhắc qua `CN`: xin kho, săn tinh anh / thủ lĩnh, đấu giá, tìm người đang giữ (mua, đổi, cướp). Mở rộng `tim_ngo.js`, `tu_tim.js`; tra `CN.yt` trước, chỉ thêm yếu tố nếu thật sự mới.
- Hai dòng `TUH` cho NPC cộng căn cốt / ngộ tính bằng tiền phải đổi: dải 1–2 như cũ; dải 3+ và ngộ tính cần **món thật** trong túi hoặc kho.
- Lưu: khoảng 30 món/năm, phần lớn dùng ngay. Dùng `p.bau`, `S.bau` sẵn có, kho thế lực thêm danh sách `s.quy`. Trần 300 món toàn thế giới; quá trần thì món lam cũ nhất được bán vào hàng thường.

### 6.1 NPC biết ai giữ món gì rồi tranh (người dùng 2026-12-24)
**Đang có, dùng lại:** `tranh_doat.js` (biết tin + ở gần người giữ thì cân nhắc đoạt; người chơi cũng bị nhắm), `tu_tim.js` (người kẹt bình cảnh cướp đúng món mình cần của người ở gần), `tin_lan.js`, đấu giá và bảng tìm vật. Hiện hiếm khi thành: 8–12 vụ cướp có chủ đích mỗi làng trong 8 năm, vì phần lớn vật được trả tiền rồi dùng luôn, không nằm trong túi ai.

1. **Biết qua tin, không đọc thẳng túi người khác.** (`tu_tim.js` hiện đọc thẳng túi của người ở gần; với vật quý phải đổi sang xét theo tin.) Tin sinh ra khi: hạ thủ lĩnh, thú vương ra món; mang món ra khỏi bí cảnh; trúng đấu giá; được thế lực ban; bị lục soát, thua trận; người thân, đồng môn nhìn thấy. Phẩm càng cao càng dễ lộ (tạm: lam 10 %, tím 30 %, vàng 60 %, đỏ 90 %). Người giữ kín tiếng, thận trọng thì khó lộ hơn. Tin có thể cũ: món đã dùng hay đã sang tay.
2. **Biết rồi thì cân nhắc một lượt, chọn cách lợi nhất** qua `CN`: xin / nhờ, mua, đổi vật, báo cho thế lực, cướp một mình, rủ người cướp, hoặc thôi.
   - Lợi: món có hợp thanh, hệ, nấc đang kẹt không; bán được bao nhiêu.
   - Hại: khả năng thua (`ATG.p`), bị thế lực của người giữ trả thù, mất tiếng, quan hệ sẵn có, công đi đường.
   - Tính cách nghiêng về cách làm: tham, âm hiểm, hiếu thắng dễ cướp; chính trực, trọng nghĩa thì mua hoặc xin.
3. **Người giữ cũng cân nhắc:** dùng ngay, giấu, gửi kho thế lực, bán, nhờ người hộ, hay trốn khỏi vùng.
4. **Thế lực:** người đứng đầu biết tin món vàng, đỏ thì cân nhắc đòi nộp, mua hoặc cử người đi lấy.
5. **Hậu quả** theo luật đã có: thù, sổ sự, tin lan, truy sát. Món đổi chủ thì tin về chủ mới lan tiếp.
6. **Hiệu năng:** chỉ xét người biết tin, ở trong vài chặng đường, và món còn hợp với họ; mỗi người nhiều nhất một ý định tranh mỗi tháng.

Đo (tạm): 10 năm bản thử có 15–40 lần món quý đổi chủ vì tranh đoạt, trong đó cướp không quá nửa; số chết không tăng quá 10 %.

## 7. Chia đợt và đo
| Đợt | Làm | Kiểm |
|---|---|---|
| Đ0 ✅ | Đo nền: căn cốt theo từng dải, nấc trung bình, số lần thử đột phá (`tools/test/do_the_gioi.js`, số ở `tools/test/ghi_44e0.md`) | có số trước khi đổi |
| Đ1 ✅ | Sổ vật quý, phẩm hiển thị «lam», kho ghi tên món, điểm quý sinh món (`vat_quy.js`, `vat_quy.json`) | tổng ra mỗi năm đúng §5.1 ±30 % |
| Đ2 ✅ | Căn cốt dải 3+ và ngộ tính dùng món thật (luyện đan: `dan_tu.js`, `tu_hanh.js`); NPC tự tìm mới qua điểm vô chủ, kho, đấu giá, tranh | nấc trung bình NPC sau 10 năm lệch không quá 0,5; ngộ tính có người dùng |
| Đ2b ✅ | Tin ai giữ món quý, cân nhắc xin / mua / đổi / cướp / rủ người, người giữ tự phòng (§6.1) (`tranh_quy.js`) | số lần đổi chủ, tỉ lệ cướp, số chết trong mức §6.1 |
| Đ3 = 4.4e ✅ | Bảng rơi tinh anh, thủ lĩnh, thú vương; giãn sức ba lớp; thủ lĩnh sinh từ đàn; suy diễn, Sổ thú (`khi_the.js`; số ở `tools/test/ghi_44e.md`) | số món theo lớp; số chết không tăng quá 10 % |
| Đ4 = 4.4f ✅ | Thần công theo món lõi, thử thách riêng, Mảnh Thần Công | 16 môn đều có đường lấy đủ ba mốc trong bản đầy đủ; bản thử có ít nhất đường đấu giá / bí cảnh |

**Rủi ro:** (1) Đ2 làm NPC tu chậm, trái ý «NPC phát triển bình thường» (`155`): nếu nấc trung bình tụt quá mức thì tăng điểm quý trước, không mở lại đường mua. (2) Người đứng đầu gom hết món: `CN` tính cả đoàn kết và lòng người. (3) Người chơi săn tinh anh liên tục: tinh anh lấy từ đàn thật nên tự cạn.

## 8. Đã chốt (người dùng 2026-12-24: «duyệt cả 3, phân bổ lại và để npc biết và để họ tính toán cân nhắc và tranh đoạt»)
1. ✅ Vật quý (căn cốt dải 3+, ngộ tính, món lõi) là món có thật, không mua thẳng bằng tiền nữa.
2. ✅ «Xanh» đổi tên hiển thị thành «lam», không thêm bậc màu mới.
3. ✅ Thần công dùng món lõi chung, tím → vàng → đỏ, không sinh vật mới; Mảnh Thần Công thay được ở tầng cuối.
4. ✅ NPC biết ai giữ vật quý, tự tính toán và tranh đoạt: §6.1.

## 8b. Thủ lĩnh, thú vương: NPC săn hết nên người chơi không có phần (2026-12-24)
Đo (làng 0 và 2, tháng 13–96): thời gian có mặt của tinh anh 75 %, thủ lĩnh bậc 1–2 **14 %** (11 chỗ), thú vương **7 %** (4 chỗ). Con mới lên theo lịch 12–24 tháng và bị hạ gần như ngay.

**Người dùng chốt:**
1. ✅ Thế lực có nguồn riêng: vật quý có tên cộng vào kho từ điểm mình giữ và đoàn đi xa, có hạn theo sức thế lực. Người không thế lực phải tự tìm.
2. ✅ NPC vẫn săn thủ lĩnh, thú vương nhưng chậm lại: vài tháng sau mới có tin, phải nghe tin mới đi, rủ đủ người, sợ chết hơn, hụt thì vài tháng sau mới thử lại. Tin gom người lộ ra cho người chơi.
3. ✅ **Thủ lĩnh sinh từ đàn, bỏ lịch cố định.** Đàn mạnh tới mức nhất định thì tự sinh thủ lĩnh, rồi **đi dần về phía dân cư**. Để lâu thì có thêm tinh anh, tuỳ loài; thủ lĩnh mỗi ổ chỉ một.
4. ✅ Tin lan ra vẫn theo cơ chế tin sẵn có, để giữ chân thực (đúng, sai, trễ).

**Cách làm điểm 3 [đề xuất]:**
- Mỗi ổ có **khí thế**: mỗi tháng tăng theo độ đông của đàn, đàn dưới 40 % sức chứa thì không tăng, bị săn mạnh thì giảm. Đầy thì sinh một thủ lĩnh từ chính đàn đó. Dùng thanh tích dần chứ không đòi «đàn đầy mấy tháng liền», vì đo thấy 6/15 ổ (làng 2) và 7/15 ổ (làng 0) không bao giờ đầy ba tháng liền; đòi vậy thì các ổ đó không có thủ lĩnh.
- ✅ [ND] **Chuỗi lớn lên:** tinh anh không bị săn thì tiến hoá thành thủ lĩnh; thủ lĩnh sống đủ lâu ở ổ bậc cao thì thành thú vương. Thủ lĩnh ra khi **đàn đạt ngưỡng khí thế, hoặc tinh anh sống đủ thời gian**, cái nào tới trước.
- ✅ [ND] **Mỗi ổ chỉ một thủ lĩnh** (thú vương tính vào suất này), con sau cách con trước **ít nhất 3 tháng**. Muốn nhiều hơn thì là nhiều tinh anh: số tinh anh mỗi ổ tuỳ loài (tạm: thú bầy 3; chim, dơi, rắn 2; gấu, báo, ngạc, hồ 1).
- Mỗi tháng thủ lĩnh kéo một phần đàn đi thêm một chặng về phía nơi có dân gần nhất. Trên đường có dấu hiệu và tin; tới sát nơi thì nối vào **thú hoạn** đã có (`thu_hoan.js`): chủ nơi cử người tiễu, treo thưởng.
- Đích để đo: thủ lĩnh, thú vương có mặt ít nhất nửa thời gian; mỗi năm cả vùng hạ khoảng 9–11 thủ lĩnh, gần 2 thú vương; thú hoạn mỗi làng 1–3 vụ mỗi 10 năm.
- Rủi ro: hai vòng cùng chiều (nhiều thú → nhiều thủ lĩnh → nhiều thú hoạn). Hãm bằng: thủ lĩnh lấy bớt con từ đàn khi đi, và chủ nơi càng lo càng dễ cử người.

**Đồ của tinh anh [ND: tăng]; mức cụ thể [đề xuất]:**
- Luôn cho thêm một nguyên liệu chính của loài (hơn con thường), kể cả khi không ra vật quý.
- Khả năng ra vật quý tăng theo **tuổi** của con tinh anh: mới lên 35 %, sắp thành thủ lĩnh 70 %; con già thì phần tím nhiều hơn. Ước khoảng 4–5 món mỗi năm thay cho 3,2 ở §5.1; bù bằng bớt món lam ở điểm quý để tổng vẫn khoảng 30.
- Người chơi có lựa chọn: hạ sớm cho chắc, hay để lớn thêm lấy đồ tốt hơn mà chịu nguy cơ thành thủ lĩnh hoặc bị người khác hạ.

**Người chơi biết trước bằng cách nào ✅ [ND]:** ba nguồn.
- **Tin** ở tửu lâu, người thân, bạn bè: theo cơ chế tin sẵn có, có thể trễ hoặc sai.
- **Suy diễn tại chỗ:** tới khu vực của quái, tốn bạc. Kết quả, cho mọi loài có khả năng gặp ở ô đang đứng:
  - đàn đang có bao nhiêu tinh anh, thủ lĩnh, thú vương;
  - chưa có thủ lĩnh thì bao lâu nữa sinh, nếu đàn và tinh anh cứ như hiện nay;
  - con nào có mặt thì cách bao nhiêu km và bao nhiêu ô, hướng nào, và đánh dấu lên bản đồ.
  - Kết quả đúng lúc hỏi; sau đó ai săn đàn hay hạ tinh anh thì đổi. Giá (tạm): theo dải của ổ, cỡ một tháng thu nhập của nấc hợp ổ đó; hỏi lại cùng tháng cùng ô không mất tiền.
- **Sổ thú** giữ lại kết quả suy diễn và tin đã nghe, ghi rõ tháng nào biết, để tiện canh ngày quay lại.

**Bổ sung 2026-12-24 (cùng commit 4.4f):** thế lực cử đoàn đi xa (`VQ.doan`: người đứng đầu cân nhắc mỗi năm một lần, ít nhất 3 người, khả năng được 4,5 % mỗi người, trần 40 %, tốn bạc theo dải, đi 3 tháng; khoảng 4,4 món mỗi năm cả vùng); điểm quý 8 tháng một món. Ba lớp thú cách nhau rõ: tinh anh hơn con thường 1 nấc, thủ lĩnh hơn 2, thú vương hơn 3, có thêm hệ số sức (`KHT.CF.nacLinh`, `.suc`). Đo lại: chết 153 / 158 / 183 / 170 (664); thủ lĩnh có mặt 54 %, hạ khoảng 10,7 mỗi năm, thú vương 1,4; món quý 32,3 / 32,7 / 30,8 / 33,2 mỗi năm; cướp 39 %.

**Đã làm 2026-12-24 (4.4e).** Số tạm ở `KHT.CF`, `YTO.CF`, `VQ`. Đo 10 năm, bản thử, làng 0 / 1 / 2 / 3:
- Chết 175 / 174 / 173 / 185 (tổng 707, nền 679). Nấc trung bình 8,28 / 7,92 / 8,55 / 7,97. 0 lỗi JS, mọi ngưỡng đạt.
- Thủ lĩnh có mặt 934 / 978 / 901 / 989 trên 1800 ổ-tháng (khoảng 53 %). Mỗi năm hạ khoảng 11 thủ lĩnh, 1,4 thú vương.
- Số lần cử người tiễu thú hoạn trong 10 năm: 3 / 2 / 4 / 2.
- Món quý từ tinh anh 44 / 54 / 52 / 51 trong 10 năm (khoảng 5 mỗi năm). Tổng món quý 31,4 / 30 / 31,6 / 30,6 mỗi năm. Đổi chủ 46 / 41 / 32 / 39, trong đó cướp 20 / 13 / 13 / 18 (40 %).
- Điểm quý giảm còn 7 tháng một món (trước 6) để bù.

## 9. Chưa đủ chắc
- Số ở §5 tính từ hai làng, 8 năm; bí cảnh và cơ duyên chưa đếm được lượng thật.
- Chưa dò lượng vật người chơi kiếm được mỗi năm; phải đo ở Đ1.
- Thử thách riêng cho 16 thần công đã viết (§4); số là số tạm, chưa đo trong ván.
- Thang màu cũng dùng cho trang bị và pháp bảo, nên khi đổi tên «lam» phải rà mọi chỗ hiện chữ «Xanh».
