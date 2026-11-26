# Hành động = công thức tag, áp lực trên tag (G2.3, cách A) — 2026-11-26

> Chốt 2026-11-26 (cách A): tag là bộ cố định (tính cách 75 + tag nhu cầu); hành động bổ sung dần, mỗi hành động = một công thức tag; áp lực nằm trên tag. Dữ liệu: `du_lieu/hanh_dong.json` → `DATA_HE.hanh_dong`; code: `demo/he/chon.js`. Số đều tạm.

## 1. Công thức
- Hồ sơ mỗi người: trọng số tag `w` = tính cách (tag chính/phụ, 75 §5) + **tag nhu cầu** (mọi người): sinh kế 0,8 · nghỉ ngơi 0,5 · rèn thân 0,2 · giao tế 0,2; người có chức trách canh giữ thêm chức trách 0,8.
- Hành động có công thức `{tag: ++ / + / − / −−}` (ký hiệu 29 §6 = 1 / 0,5 / −0,5 / −1).
- **điểm(a) = [Σ_{c>0} c × w_t × (1 + x_t)] × Π_{c<0} (1 + c × w_t) × bối_cảnh(a) + nhiễu**
  - `x_t`: áp lực tag t. Mỗi lượt chọn, áp lực mọi tag tăng đều (0,3), trần 10. Phần điểm do tag đóng góp tăng theo `w_t` → tag chính "tăng tiến" nhanh, tag phụ chậm.
  - Hệ số âm chỉ hạ điểm (sàn 0,05), không sinh áp lực ngược.
  - Chọn a: áp lực các tag trong công thức giảm theo hệ số (++ còn 40%, + còn 70%) — giảm chia theo mức liên quan (33 §2).
- Vì sao áp lực tăng đều chứ không ∝ trọng số: điểm đã nhân `w`; nếu áp lực cũng tăng ∝ `w` thì tần suất ≈ w² (đo G2.1: việc nền cao lặp 28 ngày liền, 100/100 NPC có việc không bao giờ làm).
- Bối cảnh át áp lực: NPC bị thương → nghỉ ×8, việc khác ×0,1–0,3; người chơi máu < 45% hoặc có thương tích → dưỡng thương ×6; người có thân phận đi sang vùng khác ×0,3.
- NPC có thân phận 2 hành động/ngày (hành động thứ hai tính sau khi áp lực đã giảm).

## 2. Bảng hành động (10)
| Hành động | Ai | Công thức |
|---|---|---|
| Làm việc | NPC | sinh_ke ++, can_cu ++, tham +, trung_thanh +, nhan_nai +, phong_tung −, cau_dao − |
| Tu luyện | NPC (không phải "vô"), người chơi | cau_dao ++, ren_than ++, nhan_nai +, can_cu +, tham_vo +, hieu_thang +, co_doc +, phong_tung − |
| Luyện võ | người chơi | hieu_thang ++, ren_than +, tham_vo +, mo_cuong +, dung_cam +, can_cu +, cau_dao +, phong_tung − |
| Đi chợ, buôn bán | NPC | tham ++, sinh_ke +, giao_te +, hao_phong +, phong_tung +, co_hoi +, co_doc −, da_nghi − |
| Hái thuốc | người chơi | sinh_ke ++, can_cu +, tham +, to_mo +, nhan_tu +, co_doc +, nhat_gan −, phong_tung − |
| Tuần tra | NPC có chức trách | chuc_trach ++, trung_thanh ++, chinh_truc +, dung_cam +, trong_nghia +, khinh_nguoi +, nhat_gan −, phong_tung − |
| Nghỉ ngơi | mọi người | nghi_ngoi ++, phong_tung +, nhat_gan +, co_doc +, can_cu −, cau_dao − |
| Nghe ngóng | người chơi | to_mo ++, tinh_mat +, da_nghi +, am_hiem +, tham +, co_doc − |
| Giao du | NPC, người chơi | hao_phong ++, giao_te ++, trong_nghia +, phong_tung +, hu_vinh +, co_hoi +, nhan_tu +, co_doc −−, da_nghi −, khinh_nguoi − |
| Đi sang vùng khác | NPC (không phải "vô") | to_mo ++, phong_tung +, co_hoi +, tham_vo +, trung_thanh −, thuong_gia_dinh −, nhat_gan −, co_doc − |

Người chơi: hướng đã chọn tạm là tag ảo `_huong` (trọng số 1,4) chỉ kéo đúng hành động đó; G2.4 đổi thành tag thật trong kho tag mô phỏng.

## 3. Đo 100 NPC × 365 ngày
| Chỉ số | G2.1 (áp lực theo hành động) | G2.3 |
|---|---|---|
| Phân bố giống nhau: cùng tính cách chủ đạo / khác | 0,93 / 0,86 | **0,79 / 0,48** (gu tách rõ hơn nhiều) |
| Lịch khác nhau giữa hai NPC cùng tính cách | 75% | 86% |
| Chuỗi ngày làm y hệt (trung bình) | 6,6 | 5,2 |
| Bị thương thì nghỉ | 100% | 100% |
Ví dụ gu: tham lam đi chợ 65%; trung thành tuần tra 57%; hiếu thắng tu luyện 40%; tinh tường làm việc 40% + nghỉ 21%.

Không có tag nhu cầu rèn thân / giao tế thì 70/100 NPC không bao giờ tu luyện, chuỗi trung bình 12 ngày — đã thêm hai tag nhu cầu (0,2).

## 4. Hợp / khắc tính cách (trả lời câu hỏi 2026-11-26)
- Hiện demo: tính cách **gần như không** gây hợp/khắc giữa NPC — quan hệ NPC–NPC là nhãn gán khi tạo thế giới; khi hai người lạ gặp, chỉ luật "cả hai hiếu thắng → thù", còn lại gần như luôn thành bạn.
- Đã gom bảng hợp/khắc vào `du_lieu/tinh_cach.json` → `hop_khac` (65 cặp: traitRel 51 cặp của game cũ + 17 cặp 29 §7, đổi khoá mới, bỏ cặp có trung_dung) để G9.1 (quan hệ từng cặp + độ quen) và G9.3 (NPC gây chuyện) dùng.

## 5. Chưa có
- Hành động xung đột / tự hành 29 §6 (ra tay đồ, tha người chạy, ở lại bảo vệ, bỏ chạy, đổi phe, tranh đoạt công pháp, truy cứu bản môn, báo/bán tin, soán ngôi, giúp người nạn) — thêm khi có G5/G9; nhờ đó ta_ac, tan_bao, am_hiem, ai_ky, hay_ghet, nong_nay, cuong_tin… mới có chỗ tác động.
- Hành động NPC vẫn chỉ là nhãn (trừ đi sang vùng khác, tuần tra chặn đường) — G2.6.
- NPC có thân phận gần như không đi sang vùng khác (~0,3% số ngày).

## 6. G2.4 — Kho tag mô phỏng, hướng = bộ tag (2026-11-26)
- Kho tag mô phỏng (31 §2) ở `du_lieu/hanh_dong.json` → `tag_mo_phong`: 16 tag. **Có hành động trong demo (8):** tu luyện, luyện võ, thực chiến, hái thuốc/săn thú, nghe ngóng, kết giao, tìm bảo vật, dưỡng sức. **Chưa có hành động (8):** tìm thầy, rò la kẻ thù (tạm kéo nhẹ nghe ngóng), làm thuê, buôn bán (thị trường đầu cơ đã gỡ, Q1), tuần tra, điều tra vụ án, giữ khu (ba tag này mở theo thế lực/vai trò — G10), trốn tránh (G5/ẩn thân).
- **Hướng = preset bộ tag** (`huong`): hướng cũ giữ tên — Tu luyện {tu luyện}, Luyện võ {luyện võ}, Hái thuốc {hái thuốc}, Dưỡng thương {dưỡng sức}, Nghe ngóng {nghe ngóng}, Giao du {kết giao}, Bí cảnh {tìm bảo vật, thực chiến}; Theo sự kiện vẫn là mạch riêng.
- Tag của hướng vào hồ sơ nhân vật trong bản sao với **trọng số tag mạnh 2,5** (thay tag ảo `_huong`); hành động có hệ số theo tag mô phỏng (ví dụ luyện võ: luyện võ ++, thực chiến +). NPC không có tag mô phỏng.
- Thêm hành động **Thâm nhập bí cảnh** (`tham_hiem`): tìm bảo vật ++, thực chiến ++, hái thuốc +, dũng cảm +, hiếu thắng +, tham +, tò mò +, ham võ +, nhát gan −−. Trước đây hướng Bí cảnh trong mô phỏng mới không làm việc bí cảnh nào (thiếu việc), nay làm thật.
- Đo với thợ rèn (cần cù + trọng nghĩa), 400 lần chọn: tag mạnh 1,4 → hướng chiếm 24–73% (hái thuốc lấn vì sinh kế + cần cù); 2,5 → tu luyện 89%, hái thuốc 100%, nghe ngóng 54%, kết giao 53%, dưỡng sức 41%; phần còn lại theo tính cách. Hái thuốc 100% vì cần cù ghét nghỉ (hệ số âm) — máu thấp thì bối cảnh vẫn buộc nghỉ.
- **Câu hỏi mở 31 §4 câu 1:** mỗi lần mô phỏng chọn tối đa mấy tag / có tự ghép bộ tag không (hiện: chọn một hướng = một preset). Câu 2 (tag đối nghịch) chưa gặp vì preset không chứa cặp đối nghịch.

## 7. G2.6 — Hành động NPC có hệ quả (2026-11-26)
Trước đây `p.hanh` chỉ là nhãn (D§7). Nay (`demo/he/npc_hq.js`, số tạm; mô tả trong `du_lieu/hanh_dong.json` → `he_qua_npc`):
- **Tu luyện → tu vi `p.tv`, đủ thì lên nấc.** Cần = 20 × 1,3^nấc (qua đại cảnh giới ×1,5); mỗi lần tu luyện + tư chất (0,7–1,3, băm id) × (1 + 0,5 × trọng số cầu đạo). Mỗi NPC có trần `p.tran` = nấc đầu + 3..7 ("bình cảnh"). Lên đại cảnh giới, hoặc lên nấc ngay nơi người chơi đứng → tin "đột phá lên …".
- **Làm việc → + bạc** (gia_base theo đại cảnh giới × 0,0015, tối thiểu 2). **Đi chợ, buôn bán** → người tham (×0,7) / cơ hội (×0,4) có lời, người khác tiêu 0,4 lương. Bạc khởi đầu = 20 lương. Đây là nền "rương" cho G9.
- **Bị thương → tag trạng thái `bi_thuong` (trọng số 3, 36 §3.1)** + hành động **Đến y quán chữa thương** (chỉ có khi đang bị thương, vùng có y quán, đủ bạc 3 lương) → khỏi ngay; không thì nghỉ (bối cảnh).
- NPC có thân phận làm 2 việc/ngày: hệ quả việc đầu áp ngay rồi mới chọn việc thứ hai.
- Đo 561 NPC có thế lực × 365 ngày (bị thương 3 lần/năm): nấc +0,5/năm trung bình (hiếu thắng +1,8; 402/561 không lên); bị thương TB 2,8 ngày, 55% lần bị thương đi y quán; bạc ×10–28 sau một năm (cần cù nhiều nhất), 34 người hết bạc. Chạy < 1 giây.
- Còn: giao du chưa có hệ quả (G9.1); bạc NPC chỉ có chỗ tiêu ở chợ / y quán (G9 trộm rương, G7 kinh tế); NPC chưa đánh nhau thật để bị thương ngoài `npcXH`.
