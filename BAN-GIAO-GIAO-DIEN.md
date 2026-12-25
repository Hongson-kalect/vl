# Bàn giao: mẫu giao diện mới (2026-12-25, bản 28)

Phiên mới đọc file này trước, rồi `the_gioi/190-dac-ta-giao-dien.md` mục §4.0a21–§4.0a23 (mới nhất, đè các mục cũ hơn). Kế hoạch chung vẫn ở `KE-HOACH-HOM-NAY-2026-12-25.md`.

## Việc kế tiếp
1. **Rà mẫu bằng plugin «Game UI Design»** (người dùng đã đồng ý cài; plugin chỉ nạp ở phiên mới). Skill: `game-ui-design`, `game-hud`, `game-shop-and-inventory`. Phần kết nối Subframe là tùy chọn, không cần. Bản 28 mới rà bằng `frontend-design`, chưa rà bằng plugin này. Skill gợi ý ngược điều người dùng đã chốt bên dưới thì theo người dùng.
2. **Chờ người dùng trả lời:** sáu nút icon hai bên màn hình chỉ hiện tên khi rê chuột, điện thoại không biết nút nào là gì. Thêm tên nhỏ dưới nút, hay giữ icon không chữ?
3. **Chưa xem sau khi đổi màu bản 28:** màn trận, bản đồ, trong nhà. Chưa thử điện thoại thật.
4. Mẫu **chưa vào game**. Chờ người dùng duyệt (dòng D09 trong `the_gioi/CAN-VIET-DAC-TA.md`) mới đưa vào.

## Người dùng đã chốt
- Giao diện nhẹ, chín, thoáng: viền mảnh, góc mềm. Đã chê là trẻ con: viền dày, nền chấm, tia nắng, nút nghiêng, quá nhiều chi tiết tranh chú ý.
- Menu trái: icon ngang hàng tên, thoáng. Icon nhỏ, nhất là trang nhân vật (chỉ bằng cỡ chữ).
- Hình nhân vật lớn ở góc trái dưới, không khung. Nền nhân vật là núi mực nhạt.
- Nơi chốn: nhà lớn ở giữa, chia theo tab, vuốt ngang; «4 nơi / 8 nơi» không nổi bật. «Nhà của bạn» để nhỏ. NPC đứng yên.
- Nút sang tháng không thành trọng tâm. Không phủ lớp nào lên toàn màn hình (nền tối sau bảng bật lên thì được).
- Font Alegreya (chữ lớn) + Alegreya Sans (chữ nhỏ, số).
- Chân dung NPC ghép từ lớp See-through, không vẽ liền từng người.

## File
- `demo/xem/mau_giao_dien.html`: mẫu. Nạp `mau_2d.js`, `mau_khu.js`, `mau_menu.js`, `tt_*.js` rồi cuối cùng **`demo/xem/nhe.css`**. Mọi chỉnh từ bản 25 nằm ở `nhe.css`, sửa ở đó (các khối «bản 26/27/28» ở cuối đè khối trên).
- `demo/xem/cd3/`: chân dung và nền núi mực, xuất bằng `tools/anh/t313_net_truyen_lop.py` (chạy bằng `/d/AI/thu-see-through/venv/Scripts/python`). Script không tạo `nen_ng.webp`, `nen_ma.webp`: đừng xoá.

## Cách xem
- Preview `demo` cổng 8810, giữ chạy: `http://localhost:8810/xem/mau_giao_dien.html?v=N&che=pho|thanh&tab=tat|pho|quan|dan|dat`, thêm `&trong=1` cho cỡ điện thoại. Đổi `v` mỗi lần; file đã sửa phải `fetch('/xem/'+f,{cache:'reload'})` trước khi tải lại.
- Cỡ thử: 812×375 (`trong=1`), 1280×800, 1920×1080. Xong thì trả khung xem về `desktop`.
- Mở: `#mat` = menu; `.hop [data-tab]` = tab; `.hop .x` = đóng; `.noi1` = nơi chốn; `.vao1` = vào trong; `.mo3` = danh sách người; `#ds2 .lk .ngm` = hồ sơ; `[data-noi]` = trò chuyện.
- Khung xem hay đứng hoạt ảnh giữa chừng (ảnh mờ là giả): chờ 0,5 s rồi `document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})`.
- Người dùng xem trên điện thoại: ghép hình thành một ảnh rồi gửi bằng `SendUserFile`.
- Mỗi bản: không lỗi console, ghi 190 + dòng D09 + `TODO.md`, commit và push `main`.

## Tách lớp 8 nhân vật mới
- **Nữ tn43, tn44: xong**, đổi chéo áo/tóc/mặt khớp. tn43 bị mô hình dính mũi vào mặt, đã cắt bằng `D:/AI/thu-see-through/cat_mui.py`.
- **Nam nm32–nm37: đang chạy nền ở phiên cũ**, log `D:/AI/thu-see-through/log_1225_nam.txt`. Có dòng `XONG` là đủ. `LỖI ở bước sua_lop.py` do thiếu `mui/<mã>.png` thì làm như tn43: `cat_mui.py`, rồi chạy tiếp `sua_lop.py` và `kiem_lop.py v11` với `TN_RA=D:/Code/Game/tools/anh/thieu_nam TN_TIEN=nm TN_CHUAN=chuan_nam.json`; `sua_lop.py` chạy khoảng 5 phút nên để nền.
- **Phiên cũ lo nốt phần nam** (ghép thử, thêm nhãn vào `tags.json`, commit, gửi hình). Phiên mới không đụng `tools/anh/thieu_nam/`, trừ khi người dùng bảo.
- Bản lưu lớp trước khi tách: `D:/AI/thu-see-through/sao_luu/truoc_tach_1225/`.

## Không đụng, không commit
`QWEN.md`, `start_server.bat`, `user-test-feedback.txt`, `.claude/worktrees/`, file chưa theo dõi trong `thu_tran_3d/`. Phần nhân vật 3D (`thu_tran_3d/goc.html`, `thu_tran_3d/nv/`, `tools/thu/goc3d/`, `tools/anh/t314_mau_c.py`) là của phiên khác.

## Để sau
- Đóng gói font vào game: phải hỏi người dùng trước khi tải file font.
- Góp ý của ba lượt phản biện, chờ người dùng quyết: ghi tinh lực từng việc; hỏi lại khi sang tháng còn nhiều tinh lực; bỏ bản đồ nhỏ.
- Tab ít nội dung (như công pháp) trống nửa dưới trên máy tính, đang để vậy cho thoáng.
