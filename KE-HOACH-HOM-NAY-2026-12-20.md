# Bàn giao 2026-12-20 — sang phần Tu luyện

## Bước kế
**Tu luyện tạm đóng (2026-12-20). Kế: phần Thế giới.** Đặc tả tu luyện `the_gioi/144` §11.4–11.15, code `demo/he/tu_hanh.js` (mặc định; `?th=0` = đường cũ; `&full=1` để thử).

**Việc đầu tiên của Thế giới — nguồn cung vật tu hành:** NPC đang lấy vật miễn phí (`TUH.CF.npc.traBac=false`, tiệm bán đủ). Đã có sẵn từ N9 (`gia_vat.js` kho nút + giá, `bang_huyen.js`, `tu_tim.js` hái / săn / cướp / đấu giá) nhưng nối với bình cảnh và tên vật **đường cũ** → nối `tu_hanh` vào, rồi thêm thế lực phát vật theo năm (chưa có thiết kế chi tiết, bàn trước).

**Tu luyện còn nợ:** H6 thức hải + kình lực; H7 mini game thật + thưởng mô phỏng; cân tu vi theo mốc 4/10/20/50 năm (§11.15); vật mới chưa có dữ liệu nguồn; đường tu ngoài võ giả; xoá code đường cũ; chưa chơi thử giao diện.

**Các mục lớn còn lại** (theo `LO-TRINH-SAU-G9.md` bước 6–10, chưa rà lại từng mục với code): kinh tế vùng (đấu giá, vận chuyển, bán tin); quản lý thế lực giai đoạn 2–3; thế lực tự phát + chiến tranh; sự kiện thế giới (`70`); địa điểm còn trống + sự kiện sinh vai; đại cục / cảnh giới cao. Ngoài Thế giới: Chiến đấu, cân bằng số, phát hành.

## Đã xong trong phiên này (chưa push)
- Quan hệ NPC: coi là ổn (người dùng). Cổng chặn áp cho NPC, vá đoàn / tranh đoạt / dọn nhà, bắt cóc, quyền vào khu trong (`the_gioi/94` §11).
- Sửa lỗi người chơi không được né theo tốc độ (`demo/he/chien.js`).
- Tu luyện: kế hoạch `140`, đo khung sức mạnh `141`, khung 19 nấc `142`, thiết kế `143`, đặc tả gom `144`.

## Thứ tự mục lớn
Tu luyện (đang làm) → phần Thế giới (thế lực, kinh tế, sự kiện / bí cảnh) và Chiến đấu (hiệu ứng chiêu, trận 3D) sau. Cân bằng số để cuối.

## Để sau (đã ghi, chưa làm)
- `141` §5–6: một nấc thắng 88–100 % ở trận đầy đủ, lệch trận NPC, hết giờ ở nấc cao; đích đề xuất chưa duyệt. Thuộc phần Chiến đấu.
- Ngoại lệ sự kiện được bỏ qua cổng chặn: bàn ở phần Thế giới.

## Cách kiểm
`preview_start {name:'demo'}`; sửa JS xong `fetch(f,{cache:'reload'})` + reload; `(0,eval)(await (await fetch('he/do_nhieu_lang.js',{cache:'reload'})).text()); DOL.chay([12,31,40,5],{thang:12})` → `window._dol.dat`.
