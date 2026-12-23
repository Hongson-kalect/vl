# Lời thoại — quy ước chung (đưa kèm file này với MỌI bản giao việc cụm)

> Dùng cho người viết là AI chạy máy nhà hoặc AI miễn phí, không cần biết dự án. Đặc tả gốc: `the_gioi/166-dac-ta-he-loi-thoai.md`. Mọi khoá, số câu, giới hạn là **tạm**; code sẽ gọi đúng các khoá trong bản giao việc.

## 1. Game là gì (đủ để viết)
Game nhập vai **võ hiệp** (kiếm hiệp, giang hồ, tông môn), bối cảnh cổ trang **thuần Việt hoá** (không dùng tên người, nơi, hãng có thật). Thế giới tự vận hành: dân làng, võ giả, thế lực, thú dữ đều tự sống. Người chơi là một võ giả nhỏ đi giữa thế giới đó. Nước đang làm là **Đại Dực**: kinh đô Dực Kinh, sông Hoàng Thủy, các trấn, thôn, sơn môn (kiếm phái, chùa, đạo quán), hắc thị, vùng thú.
Văn phong: **câu ngắn, mộc, có hơi cổ**, như truyện kiếm hiệp dịch quen thuộc nhưng dễ đọc trên điện thoại. Không hài nhảm, không từ hiện đại.

## 2. Định dạng file nộp
Mỗi cụm một file `the_gioi/du_lieu/loi/vi/<mã cụm>.json` (ví dụ `C03.json`), UTF-8:
```json
{
  "cum": "C03",
  "ngon_ngu": "vi",
  "muc": [
    { "khoa": "chao.lan_dau", "khi": "", "cau": ["Chào {ban}.", "…"] },
    { "khoa": "chao.lan_dau", "khi": "td<=lanh_nhat && ta.khinh_nguoi", "cau": ["Lại thêm một kẻ lạ mặt.", "…"], "nang": 1, "ghi_chu": "" }
  ]
}
```
- `khoa`: chỉ dùng khoá có trong bản giao việc của cụm.
- `khi`: điều kiện (mục 3). **Mỗi khoá bắt buộc có ít nhất một mục `khi` rỗng** (câu dự phòng, ai nói cũng được).
- `cau`: các biến thể cùng ý, **không mở đầu giống nhau**.
- `nang` (tuỳ chọn, mặc định 1): trọng số khi nhiều mục cùng khớp.
- `ghi_chu` (tuỳ chọn): ghi cho người duyệt.

## 3. Điều kiện `khi`
Ghép bằng `&&`, `||`, `!`, ngoặc. Chỉ dùng các mẩu sau:

| Mẩu | Nghĩa |
|---|---|
| `td==<mức>`, `td>=<mức>`, `td<=<mức>` | thái độ người nói với người nghe. Thứ tự: `thu_dich` < `lanh_nhat` < `trung_lap` < `than_thien` < `tin_can` |
| `ta.<tag>` | người nói có nét tính cách đó (33 tag ở mục 6) |
| `ta.than_phan==<mã>` | thân phận người nói (mục 6) |
| `ta.gioi==nam` / `ta.gioi==nu`; `ta.tuoi==lao` / `ta.tuoi==lon` | giới, tuổi người nói (NPC đã có sẵn) |
| `nghe.co_danh`, `nghe.truy_na`, `nghe.cung_mon`, `nghe.nac_cao`, `nghe.nac_thap`, `nghe.la_mat` | người nghe nổi danh / bị truy nã / cùng môn phái / cảnh giới cao hơn hẳn / thấp hơn hẳn / mới gặp lần đầu |
| `co.<cờ>` | tình hình nơi đang đứng: `yen`, `bat_on`, `hon_loan`, `thu_hoan`, `doi_kem`, `le_hoi`, `phien_cho`, `chien_gan`, `thue_nang`, `cua_gat`, `song`, `mo`, `suoi_nong`, `het_cho`… (cụm nào dùng cờ nào thì bản giao việc ghi rõ) |
| `mua==xuan` / `ha` / `thu` / `dong` | mùa |

Chọn câu lúc chạy: lấy mục **khớp nhiều mẩu nhất**, chọn ngẫu nhiên có hạt trong `cau`, tránh lặp. Vì vậy: viết mục chung (khi rỗng) **thật tốt**, rồi mới viết mục riêng cho các tổ hợp đáng có.

## 4. Biến
Chỉ dùng các biến sau (biến khác sẽ bị loại khi kiểm):

| Biến | Thay bằng |
|---|---|
| `{toi}`, `{Toi}` | cách người nói tự xưng (mục 5); chữ hoa khi đứng đầu câu |
| `{ban}`, `{Ban}` | cách người nói gọi người nghe (mục 5) |
| `{ten}` | tên người nói |
| `{ten_ban}` | tên người nghe |
| `{noi}` | tên chỗ đang đứng trong nút (quán trọ, chợ…) |
| `{nut}` | tên nút (làng, trấn, thành) |
| `{nut_ke}` | tên một nút kề |
| `{mon}` | tên một món đồ |
| `{gia}` | giá đọc bằng chữ («vài đồng», «một nén bạc») |
| `{the_luc}` | tên một thế lực |
| `{nguoi}` | tên một người thứ ba |
| `{thu}` | tên một loài thú |
| `{su_kien}` | tên một sự kiện (đại hội, bí cảnh…) |
| `{mua}` | tên mùa |
| `{nghe}` | nghề của người nói («thợ rèn», «chủ quán») |

**Không viết số** trong lời nhân vật (dùng chữ: «dăm ba», «hai ba hôm», «một nén»). **Không tự viết đại từ cho người nghe** (huynh, cô nương, đại hiệp…) ngoài `{ban}`: giới và tuổi người chơi do game điền.

## 5. Xưng hô (game tính, người viết chỉ dùng `{toi}` / `{ban}`)
Để người viết hiểu giọng; bảng dữ liệu thật nằm ở `the_gioi/du_lieu/loi/xung_ho.json`. Ưu tiên từ trên xuống:

| Trường hợp | `{toi}` | `{ban}` |
|---|---|---|
| thù địch | ta (thủ lĩnh ma đạo: bổn tọa) | ngươi; khinh người: tiểu tử / nha đầu |
| thầy nói với trò | vi sư | đồ nhi |
| trò nói với thầy | đệ tử | sư phụ |
| đồng môn | huynh / tỷ / đệ / muội (theo cảnh giới, tuổi) | sư huynh / sư tỷ / sư đệ / sư muội |
| tăng nhân | bần tăng | thí chủ |
| đạo sĩ | bần đạo | cư sĩ / thí chủ |
| quan với dân | bản quan | ngươi |
| dân với quan | tiểu nhân / tiểu dân | đại nhân |
| người già (thân thiện) | lão phu / lão thân | tiểu huynh đệ / cô nương (người nghe trẻ), các hạ |
| chủ quán, thương nhân | tiểu nhân / tôi | khách quan |
| giang hồ lịch sự | tại hạ (nữ: tiểu nữ, tại hạ) | các hạ; người nghe nổi danh: đại hiệp / nữ hiệp |
| dân thường | tôi | cậu / cô (thân), khách quan / ngài (lạ) |
| lạnh nhạt (mặc định) | ta | ngươi / các hạ |

## 6. Giọng theo tính cách
Lời **gợi** nét tính cách, **không gọi tên** nó («ta là kẻ tham lam» là sai).

| Trục | Tag (khoá) | Giọng |
|---|---|---|
| Thiện ác | `chinh_truc` | nói thẳng, ngắn, ghét quanh co · `ta_ac` mỉa, lạnh, coi người như công cụ · `trong_nghia` nhắc ân oán, lời hứa · `nhan_tu` hỏi han, nhẹ nhàng · `tan_bao` cộc, doạ · `am_hiem` vòng vo, cười mà không cười |
| Gan nhát | `dung_cam` dứt khoát · `nhat_gan` ngập ngừng, «…», hay lùi · `hieu_thang` khoe, thách · `nong_nay` gắt, cụt · `nhan_nai` chậm, «không vội» |
| Ham muốn | `tham` nhắc tiền, đồ · `tham_vo` hỏi võ công, bí kíp · `hao_phong` mời, cho · `hu_vinh` khoe danh, đồ đẹp |
| Nhìn người | `ai_ky` nói về mình · `khinh_nguoi` trịch thượng · `mo_cuong` nể kẻ mạnh, khinh kẻ yếu · `co_hoi` dò lợi · `da_nghi` hỏi lại, nghi · `tinh_mat` để ý chi tiết · `hay_ghet` nhớ thù vặt |
| Gắn bó | `trung_thanh` nhắc chủ, môn phái · `cuong_tin` tin tuyệt đối, giáo điều · `giu_mon` bênh bản môn · `thuong_de_tu` nhắc đệ tử · `thuong_gia_dinh` nhắc nhà, con |
| Cách sống | `can_cu` nói việc · `phong_tung` buông thả, rượu · `chung_tinh` nhắc người thương · `to_mo` hỏi han chuyện lạ · `cau_dao` nói về đạo, tu · `co_doc` ít lời |

Thân phận (`ta.than_phan`): `ma_dao`, `sat_thu`, `quan_nhan`, `tang_nhan`, `dao_si`, `doc_su`, `tho_san`, `thuyen_nhan`, `hai_tac`, `nho_si`, `hoang_toc`, `lang_nhan`, `co_quan_su`, `khat_cai`, `thuong_nhan`, `cong_tu`, `phu_quy`, `thu_cong`, `binh_dan`, `vo_nhan`, `quan_lai`, `y_gia`, `giang_ho`, `son_tac`, `tai_mat`, `vo_danh`.

## 7. Độ dài
- Lời nhân vật: **≤ 25 chữ** (≤ 120 ký tự), thường một câu.
- Nhắc nhở, lời đáp hành động: **≤ 18 chữ**.
- Mô tả nơi: **≤ 2 câu, ≤ 220 ký tự**.

## 8. Không được
- Số viết bằng chữ số trong lời nhân vật; từ hiện đại («ok», «xịn», «cảm xúc tiêu cực»…); tên người, nơi, môn phái, thương hiệu có thật.
- Gọi tên tính cách; giải thích cơ chế game («thanh tâm lực của bạn còn 20 %»).
- Tự xưng hô người nghe ngoài `{ban}`; giả định giới của người chơi. (Cụm **giọng người kể** — nhắc nhở, lời đáp hành động, mô tả, dẫn truyện — gọi người chơi là «bạn», không cần biến.)
- Hai biến thể cùng mở đầu bằng một chữ; câu chép lại câu của cụm khác.
- Bạo lực ghê rợn, tình dục, xúc phạm sắc tộc, tôn giáo có thật.

## 9. Tự kiểm trước khi nộp
- [ ] JSON hợp lệ; `cum` đúng; chỉ dùng khoá trong bản giao việc.
- [ ] Mỗi khoá có ít nhất một mục `khi` rỗng và đủ số biến thể tối thiểu.
- [ ] `khi` chỉ dùng mẩu ở mục 3; biến chỉ dùng mục 4.
- [ ] Không chữ số trong lời nhân vật; không quá độ dài mục 7.
- [ ] Không gọi tên tính cách; không xưng hô người nghe ngoài `{ban}`.
- [ ] Không câu trùng; biến thể không cùng chữ mở đầu.
- [ ] Chạy kiểm: `node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/<cụm>.json` không báo lỗi.
