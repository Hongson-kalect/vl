# Bàn giao: mẫu giao diện mới (2026-12-25, bản 30)

Phiên mới đọc file này trước, rồi `the_gioi/190-dac-ta-giao-dien.md` mục §4.0a21–§4.0a23 (mới nhất, đè các mục cũ hơn). Kế hoạch chung vẫn ở `KE-HOACH-HOM-NAY-2026-12-25.md`.

## Việc kế tiếp
1. Người dùng đã chốt **nấc màu 3** (mẫu bản 31, `190` §4.0a26). Còn chỉnh tiểu tiết hình ảnh theo ý người dùng. Chưa xem bản đồ, túi đồ, máy tính ở nấc này.
2. Lớp màu ở `demo/xem/den_trang.css` (nạp sau `nhe.css`), nhiều khối đè nhau theo lượt: khi đưa vào game thì gộp lại thành một bộ.
3. Chưa thử điện thoại thật. Mẫu **chưa vào game**, chờ người dùng duyệt (dòng D09 trong `the_gioi/CAN-VIET-DAC-TA.md`).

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
- **Nam nm32–nm37: xong**, đổi chéo áo/tóc/mặt khớp. Vá tay trong `v11` (chạy lại `sua_lop.py` cho nhóm nam sẽ mất, phải vá lại): khe mũ và vết cắt khăn sau gáy của nm32, mảnh da dưới khăn đầu của nm36.
- Bản cuối `v11` làm mịn da nên râu quai nón của nm34 và nếp nhăn của nm33, tn43 nhạt đi nhiều. Muốn giữ thì cần lớp râu, nếp nhăn riêng (chưa làm, chờ người dùng quyết).
- Nhóm nam chưa có `tags.json` như nhóm nữ. Tám người mới chưa dùng trong mẫu giao diện.
- Bản lưu lớp trước khi tách: `D:/AI/thu-see-through/sao_luu/truoc_tach_1225/`.

## Không đụng, không commit
`QWEN.md`, `start_server.bat`, `user-test-feedback.txt`, `.claude/worktrees/`, file chưa theo dõi trong `thu_tran_3d/`. Phần nhân vật 3D (`thu_tran_3d/goc.html`, `thu_tran_3d/nv/`, `tools/thu/goc3d/`, `tools/anh/t314_mau_c.py`) là của phiên khác.

## Để sau
- Đóng gói font vào game: phải hỏi người dùng trước khi tải file font.
- Góp ý của ba lượt phản biện, chờ người dùng quyết: ghi tinh lực từng việc; hỏi lại khi sang tháng còn nhiều tinh lực; bỏ bản đồ nhỏ.
- Tab ít nội dung (như công pháp) trống nửa dưới trên máy tính, đang để vậy cho thoáng.
