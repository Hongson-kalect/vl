# Cơ duyên (E3 phần 2): lặp lại và không lặp lại — 2026-11-20

> Khung và dữ liệu bản đầu theo yêu cầu: chia **hai loại** (lặp lại, không lặp lại), **chỉ người chơi** gặp. **[CHỐT]** = lời người dùng; **[ĐỀ XUẤT]** = tôi đặt, chưa duyệt. Số tham khảo, bot test chỉnh. Dữ liệu: `du_lieu/co_duyen.json` (sinh bởi `tools/anh/t163_co_duyen.py`, chạy lại được): **95 cơ duyên lặp lại**, **80 chuỗi không lặp lại** (14 gốc + 42 không gắn thế lực + 24 nhân văn / giá trị quan / hệ quả muộn), **32 NPC không nhân quả** cần hình ảnh (§6).

## 1. Hai loại — [CHỐT]
| | Lặp lại (kì ngộ) | Không lặp lại (chuỗi) |
|---|---|---|
| Quy mô | một bước, chốc lát | nhiều bước, có nhánh |
| Thưởng | nhỏ: hồi, buff, tăng vĩnh viễn nhẹ, kì ngộ lựa chọn theo khí vận | lớn: công thức, thần công, thú cưỡi, nhẫn, tư chất, nguyên liệu hiếm |
| Gặp lại | có (cooldown) | **một lần** cho mỗi người chơi |
| Số trong dữ liệu | 95 (`KD-L001…`) | 80 (`KD-N01…`) |

## 2. Điều kiện kích hoạt — [CHỐT] + [ĐỀ XUẤT chi tiết]
Một cơ duyên **có thể phát sinh khi** người chơi thoả đồng thời:
- **Cảnh giới trong khoảng** `nac: [x, y]`.
- **Loại khu vực** (`khu`): địa tầng T1–T4 / KDB, loại nút (Thành Trì / Sơn Môn Võ Phái / Căn Cứ Ngầm & Vùng Hoang Dã / Lãnh Địa Thế Gia), môi trường (rừng, núi, sa mạc, biển, tuyết, hang…), vùng yêu thú, và **loại thế lực z** (`linh_vuc`, ví dụ `phat_mon`, `ma_giao_sat_thu`).
- **Xác suất** `xac_suat: a%` mỗi lần kiểm tra.
- **Điều kiện chỉ số** (tuỳ chọn): so sánh chỉ số hiện tại với ngưỡng, ví dụ khí huyết < 30% (thần thú đi qua hồi máu), nội công < 20%, đang có thương thế, vừa thua / thắng trận.
- **Thời điểm kiểm tra** (`kich_hoat`): `vao_khu` (khi vào khu), `moi_ngay` (mỗi ngày ở trong khu), `sau_tran`, `duong_di` (đang đi đường), `dang_bi_thuong`.
- **Cooldown** (`cooldown_ngay`) riêng từng cơ duyên lặp lại; chuỗi chỉ một lần. Mỗi ngày tối đa **một** cơ duyên mới, ưu tiên chuỗi hiếm hơn nếu cùng đủ điều kiện [ĐỀ XUẤT, tránh dồn dập].
- Khoảng 4% xác suất trung bình cho kì ngộ; chuỗi 0,3%–2% (xem dữ liệu).

## 3. Cấu trúc chuỗi (không lặp lại) — [CHỐT]
Mỗi chuỗi gồm **bước** (`buoc`) và có thể có **nhánh** (`nhanh`).

**Loại bước:**
| Loại | Làm gì |
|---|---|
| `noi_chuyen` | đến nói chuyện với NPC không nhân quả (§6) |
| `den_vi_tri` | **sinh một vị trí mới ngẫu nhiên gần đó**, **không trùng công trình có sẵn**, **biến mất khi xong bước** (`ban_kinh_km`, `moi_truong`) |
| `nop_vat` | đưa vật phẩm (có `yeu_cau` + số lượng) |
| `chien_dau` | đánh thực thể nhiệm vụ (40 §0: không nhân quả, xoá khi xong) |
| `lua_chon` | chọn một hướng; mỗi lựa chọn có thể kèm kiểm tra khí vận |
| `cho` | chờ N ngày |
| `thu_thap` | có đủ vật trong túi (dùng trong nhánh) |
| `sinh_khu` | sinh khu mới (ví dụ thôn ẩn, §7) |

- **Thưởng sau mỗi bước** (`thuong_buoc`) được phép [CHỐT], và **thưởng hoàn thành** (`thuong_hoan_thanh`).
- **Bước sau cần trigger** [CHỐT]: sinh vùng mới, người chơi đến đó **nói chuyện** hoặc **đưa vật** để tiếp tục. Bước kế chỉ mở khi trigger xong.
- **Nhánh** [CHỐT]: ví dụ cần vật phẩm b, **rẽ nhánh đi lấy b**, lấy xong **quay về nhánh gốc** (`quay_ve`). Cài đặt: `thieu_vat_pham_nhanh` trên bước nộp vật; nhánh có bước `thu_thap`; hết nhánh trở về đúng bước gốc.
- Bỏ dở: chuỗi giữ trạng thái; sau thời hạn dài (đề xuất 30 ngày game) mà chưa xong thì **mất cơ duyên** (không sinh lại, vì không lặp lại), vị trí đã sinh biến mất.

## 4. Cơ duyên lặp lại: loại thưởng — [CHỐT] + [ĐỀ XUẤT số]
Mô hình: kết quả **cố định** hoặc **kì ngộ lựa chọn** (có lựa chọn an toàn).
- **Cố định** (46 cái): hồi khí huyết / nội công / thể lực / tâm lực, **giảm thương thế** (ngày), **buff chỉ số có thời hạn**, **tăng vĩnh viễn nhẹ** (±0,3%–0,5% mỗi lần), hảo cảm khu vực, tư chất nghề, nguyên liệu nhỏ, tiết lộ tin.
- **Kì ngộ lựa chọn** (24 cái): **xác suất thắng = xác suất cơ sở + hệ số khí vận × khí vận** (đúng cách khí vận ở 25 §2b; công thức khí vận vẫn cần test). Thắng thưởng, **bại trừ chỉ số hồi phục dễ** (khí huyết, nội công, thể lực, tâm lực, **không chết**) **hoặc debuff có thời hạn**. Mỗi kì ngộ có lựa chọn **an toàn** (bỏ qua, không thưởng).
- **Tăng vĩnh viễn có trần** [ĐỀ XUẤT]: tổng cộng không quá **+5% mỗi chỉ số cho cả game** từ cơ duyên lặp lại; cooldown dài (10–20 ngày) để không cày.
- **Không dùng bạc làm hình phạt** (chỉ trừ chỉ số / debuff) theo yêu cầu.

## 5. Dữ liệu bản đầu — bao phủ
- **Lặp lại 70:** hồi phục khi yếu 12, buff ngắn 12, tăng vĩnh viễn nhỏ 8, kì ngộ lựa chọn 14 (rương, hồ, quả lạ, tượng đá, hang tối, cầu gỗ, chim nói, lá bùa, tảng băng, giếng cổ, bóng người, cổ thụ, ông lão cờ, bão cát), NPC thoáng qua 12 (kiếm khách, ăn mày, đạo sĩ bói, thương nhân, câu cá, tiều phu, thợ rèn, đan sư, thiếu nữ hái thuốc, võ sĩ bị thương, bà lão), theo loại thế lực 12 (ma giáo, phật môn, đạo môn, dược minh, quan phủ, hải tặc, tiêu cục, cái bang, thổ phỉ, cơ quan, ngự thú, độc cổ, lò rèn), nghịch cảnh sau thua 2.
- **Không lặp lại 14:** Lão ăn mày và bình rượu (có nhánh lấy rượu thuốc), Thầy thuốc trọng thương (thưởng công thức Tục Đoạn Tán), Di cốt kiếm khách, Linh thú mẹ bị thương (thưởng Thúy Vũ Linh Hạc), Cổ mộ tiền nhân (thưởng nhẫn trữ vật dải 3), Bản đồ kho báu (nhánh cướp / chia), Đạo sĩ luận đạo (Thái Hư Quan Thiên Kinh), Quan thanh liêm bị vu oan, Tàng kinh các ba câu hỏi, Thợ rèn lão (có nhánh lấy khoáng, thưởng công thức rèn và tư chất), **Thôn ẩn trong núi** (sinh khu), **Thần công vô chủ: ba phép thử**, Hồ ly thương nhân (nhẫn dải 2), Chiếc rương gửi một đêm (Thanh Phong Mã).
- **Còn thiếu:** cơ duyên cho nấc 15–18 rất ít (chỉ chuỗi 12, 4); chưa có cơ duyên cho nấc 1 trong khu thành trì lớn; chưa dùng hết 20 loại thế lực; chưa có cơ duyên nhiều người (với NPC thật) và cơ duyên theo sự kiện thế giới (đại kiếp, thành bị đồ). Thêm tiếp được vì `t163` chạy lại được.

## 6. NPC không nhân quả cần hình ảnh — **ghi chú theo yêu cầu**
NPC trong cơ duyên là **NPC không dính nhân quả**, dùng như NPC bán hàng: **không có đời sống mô phỏng, không bị giết, không quan hệ / cừu hận**; chỉ xuất hiện khi cơ duyên bật và **biến mất khi xong**. Cần **32 hình ảnh chân dung (đều từ 18 tuổi trở lên)** (`co_duyen.json` → `npc_khong_nhan_qua`; NPK-23 hiện chưa được chuỗi nào dùng):

| Mã | Tên | Giới / tuổi | Vai (role gần trong thư viện) |
|---|---|---|---|
| NPK-01 | Lão ăn mày cười cợt | nam, già | khất cái |
| NPK-02 | Thầy thuốc dạo | nam, lớn | y sư |
| NPK-03 | Bà lão bán trà | nữ, già | dân thường |
| NPK-04 | Kiếm khách lạ mặt | nam, lớn | hiệp khách |
| NPK-05 | Đạo sĩ du phương | nam, già | đạo sĩ |
| NPK-06 | Sư thầy khất thực | nam, già | tăng nhân |
| NPK-07 | Ni sư trầm lặng | nữ, già | ni cô |
| NPK-08 | Thương nhân lạc đường | nam, lớn | thương nhân |
| NPK-09 | Tiều phu trầm mặc | nam, lớn | nông dân |
| NPK-10 | Lão ngư ông | nam, già | ngư dân |
| NPK-11 | Thiếu nữ hái thuốc | nữ, lớn | thợ săn |
| NPK-12 | Thợ rèn già lập dị | nam, già | thợ thủ công |
| NPK-13 | Ông lão chơi cờ | nam, già | thư sinh |
| NPK-14 | Thợ săn từng trải | nam, lớn | thợ săn |
| NPK-15 | Bóng người che mặt | nam, lớn | sát thủ (dùng **ảnh ẩn thân**) |
| NPK-16 | Lão thái bà thần bí | nữ, già | thầy bói |
| NPK-17 | Quan thanh liêm thường phục | nam, lớn | quan văn |
| NPK-18 | Võ sĩ bị thương | nam, lớn | võ sĩ |
| NPK-19 | Cô gái mang đàn | nữ, lớn | nghệ nhân |
| NPK-20 | Dân làng tị nạn dẫn đầu | nam, lớn | lưu dân |
| NPK-21 | Họa sĩ lang thang | nam, lớn | nghệ nhân |
| NPK-22 | Người tù vượt ngục | nam, lớn | tù nhân |
| NPK-23 | Cô nương mù bán rượu | nữ, lớn | chủ quán |
| NPK-24 | Lái đò già | nam, già | ngư dân |
| NPK-25 | Võ sư tàn phế | nam, già | võ sĩ |
| NPK-26 | Học trò viễn hành | nam, lớn | thư sinh |
| NPK-27 | Hiệp sĩ hào sảng (kẻ dẫn dắt mờ ám) | nam, lớn | hiệp khách |
| NPK-28 | Người mang tin bị truy đuổi | nam, lớn | lưu dân |
| NPK-29 | Người mẹ già đợi con | nữ, già | dân thường |
| NPK-30 | Nông phu cao tuổi | nam, già | nông dân |
| NPK-31 | Thiếu phụ góa | nữ, lớn | dân thường |
| NPK-33 | Kẻ truy đuổi tự xưng chính nghĩa | nam, lớn | bổ khoái |

- **Phần lớn dùng được ngay** bộ chân dung ghép lớp có sẵn (mặt + tóc + trang phục theo role). NPK-15 dùng ảnh ẩn thân đã có (áo choàng trùm, 39 §5).
- Cần chốt: dùng ghép lớp từ thư viện hiện có (đề xuất) hay vẽ riêng vài gương mặt nhận diện (NPK-01, 05, 12 là các gương mặt lặp nhiều nhất).
- Các NPC này **không** cần bộ ảnh mới nếu chấp nhận gương mặt lấy ngẫu nhiên theo role; chỉ cần danh sách role đã có.

## 7. Thôn ẩn — [CHỐT trước đó, 37 §4]
Chuỗi **Thôn ẩn trong núi** (`KD-N11`) là nơi duy nhất sinh thôn ẩn: dẫn nhóm tị nạn tới nơi an toàn, đánh đuổi kẻ truy đuổi, bước cuối `sinh_khu` tạo khu mới. Thôn **không tự sinh, không phát hiện được** ngoài chuỗi này. Dân thôn là NPC thật do hệ thống sinh (33 §3, tuổi 18 trở lên).

## 8. Bốn câu mở — [CHỐT 2026-11-20 theo đề xuất]
1. Tăng vĩnh viễn từ cơ duyên lặp lại: trần tổng **+5% mỗi chỉ số** cho cả game.
2. Chuỗi bỏ dở **30 ngày** thì mất cơ duyên.
3. NPC cơ duyên: **ghép lớp ngẫu nhiên theo role**, chưa vẽ riêng.
4. Bước chiến đấu trong chuỗi: **rớt vật liệu** như 40 §1.

## 8b. Bổ sung 42 chuỗi không gắn thế lực (2026-11-20) — [CHỐT hướng]
- **Yêu cầu:** thêm sự kiện **không lặp lại, không liên quan quan hệ thế lực thực sự tồn tại trên bản đồ** (không đổi hảo cảm / thù hận với thế lực thật; chỉ hảo cảm khu vực, vật phẩm, chỉ số). Mỗi chuỗi gắn một **nước** (`khu.quoc_gia`) và môi trường, không gắn `linh_vuc` hay thế lực cụ thể.
- **Phân bổ:** 6 chuỗi cho mỗi nước trong 7 nước (Đại Dực, Vân Thủy, Thiết Lân, Sa Đà, Tuyết Sơn, Vạn Diệp, Đông Doanh), trải nấc 1–18 trong mỗi nước.
- **Chủ đề:** kênh đào và thuyền ma, tháp cổ, kho bí mật, mỏ sắt, thảo nguyên và đàn ngựa, ốc đảo, thành cát, hang băng, rừng mưa, đảo thở, sóng thần… Mọi chuỗi 4–5 bước (nói chuyện, đến vị trí sinh ngẫu nhiên, chiến đấu với thực thể nhiệm vụ, lựa chọn có kiểm tra khí vận, nộp vật có nhánh).
- **Thống kê dữ liệu:** 56 chuỗi, 4 chuỗi có nhánh lấy vật, 44 bước lựa chọn, 35 bước chiến đấu; thưởng hiếm: 5 thú cưỡi (dải 3–5), 3 nhẫn trữ vật, công thức rèn / đan, thần công `TC-12` và `TC-10`, tư chất nghề, tăng vĩnh viễn nhẹ, nguyên liệu kỳ trân.
- **Phủ nấc** (số chuỗi có thể gặp ở mỗi nấc): nấc 1–4 còn ít (4, 8, 11, 16), nấc 6–13 dày (24–27), nấc 18 ít (7). Cần thêm chuỗi cho nấc thấp và nấc 17–18.

## 9. Việc kĩ thuật sau khi duyệt
- Bộ chọn cơ duyên theo điều kiện (2); trạng thái chuỗi trên người chơi (bước hiện tại, nhánh đang đi, vị trí sinh).
- Bộ sinh vị trí (3): ngẫu nhiên gần theo seed, tránh toạ độ công trình trong `nut_ban_do`.
- Thêm cơ duyên nấc 15–18 và theo sự kiện thế giới; sau đó viết **nhiệm vụ thế giới** (chuỗi viết tay, doc 42).

## 10. Sự kiện gắn thế lực lớn (thiếu chủ, cứu người, thiện cảm, kéo vào một phe) — hiện trạng và hướng làm tiếp
**Hiện chưa có chuỗi nào sinh mặc định gắn với thế lực lớn.** Những gì đang có:
- **Sự kiện cả cỗ** (`su_kien_ca_co.json`, doc 10): sự kiện mô phỏng cấp thế giới (thế lực tách mẹ, mất mùa, thổ phỉ nổi…) có cột `nguoi_choi_co_the` (lựa chọn của người chơi) nhưng **chưa là chuỗi nhiệm vụ**: không có bước, nhánh, thưởng.
- **Hai phe đại kiếp** (doc 15, 17): Phản Thiên và Theo chỉ thị Tu; nước nội chiến (Đại Dực: giang hồ chống triều đình, Vạn Diệp: bản tộc); thế lực tách hai phe. Đây là **nền mô phỏng**, chưa có chuỗi để người chơi bị kéo vào một phe.
- **39 nhiệm vụ theo vai trò** (doc 20): nhiệm vụ để NPC thăng cấp trong thế lực, không phải chuỗi cơ duyên của người chơi.
**Gợi ý bước tiếp** [ĐỀ XUẤT, chưa làm]: ba kiểu chuỗi gắn thế lực lớn (C0 / C1 / C2): (a) **giúp thiếu chủ** (kế vị, cứu ai đó, gán thiện cảm với thế lực), (b) **cứu người** kéo theo quan hệ, (c) **chia rẽ hai phe** kéo người chơi vào một phe, đổi quan hệ thật với thế lực. Dùng chung khung §3; thêm trường `gan_the_luc` và `doi_quan_he` (hảo cảm / thù hận thật). Làm sau khi bạn duyệt phần không gắn thế lực.

## 11. Hậu quả có hại, dấu ấn và giá trị quan — [CHỐT 2026-11-20 theo đề xuất]
**Cơ duyên không thuần có lợi.** Thêm bốn loại hậu quả (dùng lại hệ thống sẵn có):
- **Thương tích** (`thuong_tich`): bị thương hoặc trọng thương theo 36 §3.1 (không đại thương, không chết).
- **Mất vật** (`mat_vat`): mất 1 vật ngẫu nhiên trong túi, mức thấp / vừa / cao.
- **Phục kích** (`phuc_kich`): vào trận bắt buộc với thực thể nhiệm vụ.
- **Mất ẩn thân** (`mat_an_than`).
**Không chết trực tiếp:** nhánh bại tối đa còn 1 khí huyết và trọng thương. Ngoại lệ "chuỗi tử địa" (có cảnh báo rõ và cho rút lui trước bước cuối) chưa làm, chờ chốt kết cục người chơi chết.

**Cách áp dụng (trong `t163`):**
- **25 cơ duyên tai ương lặp lại** (phục kích, rắn độc, đá lăn, mưa đá, nước độc, móc túi, đầm lầy, bẫy thú, lũ quét, sét, băng nứt, rượu mê dược, kẻ báo thù nhầm người, tập kích khi đang ẩn thân…). Mỗi cái có `phong_ngua` (chỉ số giúp tránh hoặc giảm: né tránh, thức hải, tốc độ…), một số có `canh_bao`.
- **Hại tăng theo cảnh giới và thưởng:** mọi nhánh bại của kì ngộ / chuỗi từ nấc 8 trở lên thêm mất vật; từ nấc 12 thêm thương tích (nấc 15+ thành trọng thương); chuỗi có thưởng hiếm (thú cưỡi, nhẫn, thần công) thêm thương tích. Chuỗi nấc 12+ hoặc thưởng hiếm có `canh_bao` ("lạnh gáy, sai một bước có thể phải trả giá nặng").
- **Chọn sai không chỉ may rủi:** mỗi lựa chọn có kiểm tra khí vận còn có `ho_tro` (thức hải, +0,3% xác suất mỗi điểm tương ứng; test sau); mô tả cơ duyên chứa gợi ý để người chơi suy luận.
- **Thống kê dữ liệu hiện tại:** 67 mục thương tích, 79 mất vật, 10 phục kích, 46 chuỗi / sự kiện có `canh_bao`.

**Dấu ấn (`dau_an`) — hệ giá trị quan, ít cơ chế:**
- Không có thanh "thiện / ác". Mỗi lựa chọn đáng kể ghi một **dấu ấn** (mã ngắn) lên người chơi, ví dụ `cuop_kho_luong_lang`, `giao_nguoi_vo_toi`, `ngoi_ben_nguoi_hap_hoi`.
- Dấu ấn dùng để **điều kiện hoá sự kiện sau** (`dieu_kien_chi_so` có mục `dau_an`, `bat_ky`) và để NPC phản ứng (tin tức lan truyền, 40 §10).
- Không phán xét: game không nói "bạn đúng / sai"; hậu quả hiện qua NPC và sự kiện muộn.
- 52 mục dấu ấn trong dữ liệu; 24 chuỗi có dấu ấn; 4 chuỗi **hệ quả muộn** chỉ xuất hiện khi có dấu ấn tương ứng.

## 12. Chuỗi nhân văn và giá trị quan đã thêm (2026-11-20)
**Nhân văn, cấp thấp (11 chuỗi):** bức thư chưa gửi (đưa thư cho người con của một ông cụ), bữa cơm cuối của lão nông, người mẹ già đợi con (nói thật hay nói dối), con chó già bên mộ, cô nương mù và vò rượu (nói gì với cô về người cũ), bữa cháo thí, họa sĩ vẽ người đã khuất, bài hát ru đêm mưa, người thợ rèn trao búa, đứa bạn thời quân ngũ (đưa rượu tới mộ), thầy lang cuối đời. Tất cả nhân vật là người lớn; cảm xúc đến từ sự hiện diện, không phải phần thưởng lớn.
**Giá trị quan (9 chuỗi, nấc 2–11):** mỗi chuỗi có kẻ dẫn dắt hoặc tình huống khiến người chơi dễ sai.
- **Vị hiệp sĩ hào sảng** (kẻ dẫn dắt mờ ám): thân thiện, hứa dạy chiêu, nhờ lấy "thuốc cứu người"; nếu cướp, cả làng thiếu thuốc.
- **Hai làng tranh nước:** cả hai đều có lý và sai; không có phương án đúng tuyệt đối.
- **Người bị truy đuổi:** người mang tin là người tốt; kẻ truy đuổi tự xưng chính nghĩa là kẻ che giấu tội. Giao người thì người đó chết.
- **Kẻ trộm thuốc** (trộm để cứu vợ), **Lời nhờ của kẻ bại trận** (mở thư hay không), **Hướng dẫn viên tốt bụng** (dụ cướp kho lương của làng), **Món nợ ân tình** (người từng cứu bạn nhờ giết một thầy thuốc hiền), **Đám đông đuổi ăn mày** (đứng nhìn, bảo vệ, hay hùa theo), **Ngọn lửa nhà kho** (cứu người hay cứu lương).
**Hệ quả muộn (4 chuỗi, xuất hiện nhờ dấu ấn):** *Người sống sót tìm đến* (sau khi gây hại), *Người được cứu trở lại*, *Lời nhắn từ người đã khuất*, *Gia đình của người vô tội* (sau khi giết người tốt).

## 13. Đề xuất các kiểu khác (chưa làm)
- **Cám dỗ sức mạnh:** món đồ hoặc công pháp mạnh với cái giá là phải làm điều trái với lòng (dấu ấn quyết định hệ quả muộn).
- **Lời hứa nhỏ:** hứa một việc với một NPC không nhân quả; nhiều ngày sau có lời nhắc, giữ hoặc quên đều để lại dấu ấn.
- **Kẻ thù cũng có gia đình:** sau trận với thực thể nhiệm vụ, bạn thấy đồ vật của người đó (thư, ảnh); chỉ để cảm xúc, không thưởng.
- **Gian lận có lợi:** đường tắt khiến người khác thiệt (mua gian, nói dối trong cuộc thi); không bị bắt, nhưng có hệ quả muộn.
- **Chứng kiến bất công không thể can thiệp:** nhóm quá mạnh; người chơi chỉ có thể ghi nhớ hoặc xin lỗi sau.
- **Gương soi:** đối thoại với bản thân (hồn ma, ảo ảnh) nhắc lại các dấu ấn bạn đã tích luỹ.
- **Phản bội của người dẫn đường:** người đã dạy bạn, đi cùng bạn nhiều chuỗi, rồi bị lộ là kẻ xấu; người chơi chọn tha, vạch trần hay theo.
- **Chuỗi nhiều lượt chọn:** nhận một lời nhờ giúp, ba bước sau mới biết mình đang giúp ai.

## 14. Hình ảnh NPC không nhân quả (cơ sở, thế lực, cơ duyên) — hiện trạng và cách dùng chung
**Hiện trạng (kiểm DB 2026-11-20):** **chưa có ảnh riêng** cho NPC không nhân quả (người bán, thầy thuốc, người ở điểm nhận nhiệm vụ, NPC cơ duyên). Cái đang có là **thư viện chân dung ghép lớp** (mặt + tóc + trang phục theo role): **69 role**, **291 ảnh trang phục (tất cả còn `pending`, chưa duyệt bằng mắt)**, **26 mặt gốc** (trưởng thành 5, già 8, thanh niên 5, thanh niên trẻ 8; **chỉ 8 mặt thanh niên trẻ đã `approved`**, các nhóm còn lại `draft`).
**Dùng chung theo chức năng [CHỐT 2026-11-20: cùng chức năng thì dùng chung hình được]:** `du_lieu/npc_khong_nhan_qua_hinh.json` (`t164_npc_hinh_dung_chung.py`).
- **13 chức năng cơ sở và thế lực**, mỗi chức năng một bộ nam + nữ dùng ở mọi nơi cùng chức năng: chủ Công Pháp Các (kỳ nhân già), chủ Dược Các / y quán (y sư), thợ rèn Tiệm Rèn (thợ thủ công, style n01 tạp dề da), chủ Trân Bảo Các (thương nhân nam / phú hộ nữ), chủ Phường Thị (hàng rong), quán trọ (tiểu nhị, chủ quán), người ở điểm nhận nhiệm vụ theo kiểu thế lực (quan lại; đồ đệ; tiêu sư / thương nhân; giáo đồ / đầu mục), thầy truyền công (thầy đồ già), lính gác nhà ngục (bổ khoái, thị vệ), người giữ trận truyền tống (đạo sĩ già). **Mọi chức năng đã có sẵn trang phục** trong DB.
- **32 NPC cơ duyên:** 29 đã có đúng role / giới / tuổi. **3 thiếu đúng nhóm tuổi già** và dùng thay thế: NPK-12 thợ rèn già lập dị (dùng thợ rèn trưởng thành), NPK-13 ông lão chơi cờ (dùng thầy đồ già), NPK-25 võ sư tàn phế (dùng kỳ nhân già). Mỗi mặt già của role đó đã có sẵn, nên chỉ cần ghép.
- **Không cần vẽ thêm** để bắt đầu chơi thử; việc còn lại: **duyệt bằng mắt** các ảnh trang phục (`pending`) và các mặt (`draft`), rồi gán bộ hình cho từng chức năng.
- **Nếu muốn bộ riêng:** chỉ cần vẽ thêm trang phục thợ rèn nữ, thợ rèn già, võ sĩ già (hiện chưa có nhóm tuổi già cho `vo_si`, `thu_sinh`, `tho_thu_cong`).
