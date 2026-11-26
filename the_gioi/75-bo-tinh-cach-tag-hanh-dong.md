# Bộ tính cách khi tính cách là tag sinh áp lực cho hành động (G2.2) — 2026-11-26

> Nền: 29 (21 → 28 tính cách, đã duyệt), 33 §2 (bộ chọn), chốt **cách A** (2026-11-26): tag cố định; hành động bổ sung dần, mỗi hành động = một công thức tag; mỗi người có vài tag chính + nhiều tag phụ, mỗi tag tăng áp lực với tốc độ riêng; làm hành động thì giảm áp lực các tag trong công thức theo hệ số.
> Tài liệu này **chỉ bàn cơ chế** (thừa/thiếu, trục, hồ sơ chính/phụ). Chưa có con số; hệ số công thức hành động thuộc G2.3. Dữ liệu: `du_lieu/tinh_cach.json`.
> **Trạng thái: ĐÃ DUYỆT TOÀN BỘ (2026-11-26).** Thêm 5 tag cách sống; trung_dung thành nhãn suy ra; bao_thu → giu_mon; hồ sơ tag chính/phụ; cặp loại trừ; bảng thân phận; người chơi thợ rèn. Code: demo/he/tinh_cach.js.

## 1. Câu hỏi kiểm tra
Bộ 28 được thiết kế cho **hảo cảm và xung đột** (29 §1, §6: đồ, bảo vệ, bỏ chạy, đổi phe, tranh đoạt…). Với cách A, tính cách còn phải **đẩy hành động hằng ngày** (tu luyện, làm việc, đi chợ, nghỉ, đi lại, giao du, nghe ngóng, thám hiểm, tìm thầy…). Mỗi hành động cần ít nhất một tag kéo nó lên, nếu không áp lực không bao giờ đòi tới hành động đó (G2.1 đo được: việc nền thấp gần như không bao giờ được làm).

## 2. Xếp 28 tính cách theo trục

| Trục | Tính cách | Đẩy hành động hằng ngày? |
|---|---|---|
| Thiện – ác | `chinh_truc`, `ta_ac`, `trong_nghia`, `nhan_tu`, `tan_bao`, `am_hiem` | gián tiếp (giúp người, tuần tra, ra tay) |
| Gan – nhát, nóng – nhịn | `dung_cam`, `nhat_gan`, `hieu_thang`, `nong_nay`, `nhan_nai` | có: thực chiến, tỉ thí, nghỉ/tránh |
| Ham muốn | `tham`, `tham_vo`, `hao_phong`, `hu_vinh` | có: buôn bán, tranh đoạt, giao du, khoe |
| Nhìn người | `ai_ky`, `khinh_nguoi`, `mo_cuong`, `co_hoi`, `da_nghi`, `tinh_mat`, `hay_ghet` | ít (chủ yếu thái độ, hảo cảm) |
| Gắn bó | `trung_thanh`, `cuong_tin`, `bao_thu`, `thuong_de_tu`, `thuong_gia_dinh` | ít (giữ chức, truyền dạy, về nhà) |
| Trung tính | `trung_dung` | không |

**Nhận xét:** thiếu hẳn một trục **cách sống** (chăm hay lười, ham biết, cầu đạo, thích đông hay vắng). Đây chính là trục chọn việc hằng ngày; demo đang vá bằng `to_mo` và nền vai trò cố định ("làm việc 1,0").

## 3. Thiếu — đề xuất thêm 5 (trục cách sống)

| Khoá | Tên | Đẩy hành động | Đối lập / khác với |
|---|---|---|---|
| `can_cu` | Cần cù | làm việc, tu luyện đều đặn, rèn nghề | đối lập `phong_tung`; khác `cau_dao` (cần cù là nhịp sống, không phải đạo tâm) |
| `phong_tung` | Phóng túng / ham vui | quán rượu, rong chơi, tiêu xài, nghỉ | đối lập `can_cu`; khác `hao_phong` (hào phóng là rộng tay với người khác) |
| `to_mo` | Tò mò / ham biết | nghe ngóng, thám hiểm, đi xa, dò chuyện lạ | khác `tinh_mat` (tinh mắt là nhìn thấu, không phải muốn biết); demo đã có |
| `cau_dao` | Cầu đạo / khổ tu | tu luyện, bế quan, tìm thầy, ngộ đạo | khác `tham_vo` (chiếm bí kíp) và `hieu_thang` (tỉ thí) |
| `co_doc` | Cô độc / ẩn dật | ở nơi vắng, tránh giao du, ít đi chợ | đối lập `hao_phong` ở mặt giao du; khác `da_nghi` (đa nghi là không tin, vẫn có thể đông người) |

Không thêm: *lãng du* (gộp vào `to_mo`), *liều lĩnh* (= `dung_cam` + `hieu_thang`), *lười* riêng (= `phong_tung`; "không cần cù" là thiếu tag, không phải tag).

Kết quả nếu duyệt: **28 → 32 tag tính cách** (thêm 5, `trung_dung` thành nhãn — mục 4).

## 4. Thừa / trùng

1. **`trung_dung` — thừa khi là tag.** "Không thiên lệch" không đẩy hành động nào, không có áp lực; trong cách A nó chỉ là hồ sơ không có tag chính nổi. Đề xuất: **bỏ khỏi bộ tag, giữ làm nhãn suy ra** (hiển thị "trung dung" khi không tag nào vượt ngưỡng chính). Bảng thân phận 29 §8 đang có `trung_dung` → đọc là "ít tag chính".
2. **Cặp gần nhau — giữ, ghi rõ ranh giới:**
   - `hu_vinh` (thích được khen, thích phô trương, hướng ra ngoài) ↔ `ai_ky` (tự cao, ghen người hơn mình, hướng vào trong).
   - `mo_cuong` (kính phục kẻ mạnh thật lòng, không vì lợi) ↔ `co_hoi` (theo kẻ mạnh vì lợi, đổi phe).
   - `hay_ghet` (thù dai, ghét lan sang bạn của kẻ thù) ↔ `nong_nay` (nổi giận nhanh, nguội nhanh).
   - `tham` (bạc, của) ↔ `tham_vo` (bí kíp, thần công).
3. **Tên dễ nhầm:** `bao_thu` = *bảo thủ bản môn*, đọc dễ nhầm *báo thù*. Đề xuất đổi khoá thành `giu_mon` (giữ môn quy); chưa có dữ liệu nào dùng khoá này.
4. **Khoá tạm của demo lệch bộ chuẩn:** `tham_lam` → `tham`, `hieu_chien` → `hieu_thang`, `to_mo` (thêm ở mục 3), còn `chinh_truc`, `nhat_gan`, `trong_nghia`, `da_nghi`, `nhan_tu` trùng khoá. Đổi trong demo khi làm phần code của G2.2.

## 5. Hồ sơ tag chính / phụ (cách A)

29 §1 hiện là 1–3 tính cách, chủ đạo 1,0, phụ 0,45. Cách A cần hồ sơ dày hơn để đa dạng:
- **Tag chính (1–3):** lấy từ bộ sinh theo thân phận (29 §8) + phe (cộng thêm); quyết định "gu", hiện ra khi đủ quen (29 §5.1).
- **Tag phụ (vài cái, trọng số nhỏ và khác nhau):** từ phần đuôi bảng thân phận, phe, và ngẫu nhiên; tạo khác biệt giữa hai người cùng tag chính. Khó bị người khác nhận ra hơn tag chính.
- **Trọng số tag = tốc độ tăng áp lực của tag đó** với người ấy (chốt cách A). Hành động nhận nền = Σ hệ số công thức × trọng số tag (G2.3).
- **Không sinh cặp loại trừ** trên cùng một người (mục 6). Tag phụ có thể "nghịch" nhẹ tag chính khác trục (ví dụ `tham` chính + `nhan_tu` phụ) — đó là chiều sâu nhân vật, không phải mâu thuẫn.
- Hệ số −/−− trong công thức hành động chỉ **hạ nền**, không sinh áp lực ngược.

## 6. Cặp loại trừ (không cùng xuất hiện trên một người)
`dung_cam`–`nhat_gan`, `nhan_nai`–`nong_nay`, `trung_thanh`–`co_hoi`, `chinh_truc`–`ta_ac`, `nhan_tu`–`tan_bao`, `can_cu`–`phong_tung`, `hao_phong`–`co_doc`, `cuong_tin`–`co_hoi`, `mo_cuong`–`khinh_nguoi`.

## 7. Bổ sung bảng thân phận (29 §8) cho tag mới
| Tag mới | Thân phận hay gặp |
|---|---|
| `can_cu` | `thu_cong`, `binh_dan`, `y_gia`, `thuyen_nhan`, `tho_san` |
| `phong_tung` | `cong_tu`, `giang_ho`, `hai_tac`, `phu_quy` |
| `to_mo` | `tai_mat`, `lang_nhan`, `nho_si`, `co_quan_su`, `doc_su` |
| `cau_dao` | `dao_si`, `tang_nhan`, `vo_nhan` |
| `co_doc` | `dao_si`, `sat_thu`, `tho_san`, `lang_nhan` |

**Người chơi theo xuất thân (Q7):** thợ rèn = `thu_cong` → chính: `can_cu`, `trong_nghia`; phụ: `tinh_mat` và một vài tag từ đuôi bảng. (Hiện an_y.js bốc 2 tính cách ngẫu nhiên — bỏ ở phần code G2.2.)

## 8. Việc đã duyệt (2026-11-26)
1. Thêm 5 tag trục cách sống: `can_cu`, `phong_tung`, `to_mo`, `cau_dao`, `co_doc`.
2. `trung_dung` thành nhãn suy ra, không còn là tag.
3. Đổi khoá `bao_thu` → `giu_mon`.
4. Hồ sơ tag chính (1–3) + tag phụ (vài cái, trọng số = tốc độ tăng áp lực), thay quy tắc 1–3 tính cách 1,0/0,45 của 29 §1.
5. Cặp loại trừ mục 6; bảng thân phận mục 7; người chơi thợ rèn mục 7.

Sau khi duyệt: phần code G2.2 (bộ tính cách vào demo, bộ sinh hồ sơ theo thân phận/phe, người chơi theo xuất thân, đổi khoá tạm), rồi G2.3 dựng hành động.

## 9. G2.5 — Biết tính cách khi đủ quen (2026-11-26; 29 §5.1, §5.7)
- Người chơi **không** thấy tính cách thật nhờ "hệ thống". Độ quen với từng NPC lưu ở `S.quen[id]`; điểm hiệu dụng = độ quen + hảo cảm dương / 5; cùng thế lực thì sàn 12.
- Nguồn độ quen (tạm): chào +1, trò chuyện +3, tặng quà +2, nhờ vả +1, xin lỗi +1, giao tranh +6; trong đời sống tự hành / mô phỏng: giao du +3, nghe ngóng "X đáng để ý" +4, nghe người khác kể về X +2.
- Ngưỡng (tạm): ≥ 8 biết **tag chủ đạo**; ≥ 18 biết **mọi tag chính**; ≥ 35 biết **tag phụ** (nét phụ, tối đa 3). Chưa đủ thì hộp thoại hiện "…".
- Chưa biết gì: hiện **"đoán: …?"** = 2 trong 3 tag đầu bảng thân phận (vẻ ngoài, lời đồn) — có thể sai. Đo 748 NPC: đoán trúng tag chủ đạo 59%, trúng ít nhất một tag 81%.
- NPC nhìn NPC (`TCG.nhin`, cho G9): quen (cùng thế lực / quan hệ định sẵn) thì biết tag chính, chưa quen thì đoán theo thân phận.
- Mở: công thức độ quen cần test khi chơi thật (29 §9); dò hỏi riêng về tính cách (29 §5.6) chưa có hành động.
