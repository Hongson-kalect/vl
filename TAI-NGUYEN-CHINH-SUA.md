# Tài nguyên chỉnh được (mục lục nhanh)

> Lập 2026-11-25. Liệt kê file / bảng bạn có thể sửa tay, kèm **sửa xong phải chạy gì** để game nhận. Đường dẫn tương đối với `D:\Code\Game`.
> Quy ước: 🌐 = chỉnh trên web 8765 (preview `anh_web`, `python tools/anh/web/server.py`), 🗄 = nằm trong Postgres `thanhha_art` (cổng 5433), ✍ = file sửa tay, ⚙ = hằng số đầu script.

---

## 1. Chân dung ghép (mặt, chi tiết, trang phục)

| Nội dung | Ở đâu | Cách chỉnh | Sau khi sửa |
|---|---|---|---|
| **Tham số ghép chung** (nâng mép cổ áo, đoạn mờ, trong suốt, cổ mặt giữ lại, mờ đáy, trang phục lên mặt) | [tools/anh/outfit_lib/ghep_mac_dinh.json](tools/anh/outfit_lib/ghep_mac_dinh.json) | 🌐 kéo thanh trong tab Toạ độ gán (tự lưu file) hoặc ✍ | Chạy xuất gói (dưới) |
| **Tham số riêng từng mặt**: tỉ lệ đầu, "chỉ mờ giữa cổ" | 🗄 `faces.head_scale`, `faces.neck_side_w` | 🌐 ô "Tỉ lệ đầu", thanh "nửa rộng" | Xuất gói |
| **Điểm gán** (mắt, mày, mũi, miệng, tóc, cổ áo, skin…) của từng mặt | 🗄 `face_slots` | 🌐 kéo chữ thập trên mặt | Xuất gói |
| **Trọng tâm / tỉ lệ / 4 điểm trang phục** từng chi tiết | 🗄 `details.props` (`pts`, `scale`, `cut_top`) | 🌐 tab Trọng tâm chi tiết | Xuất gói |
| **Duyệt / loại** chi tiết | 🗄 `details.status` (approved / pending / rejected) | 🌐 | Xuất gói |
| **Ẩn khỏi game** (bản trùng, bản xấu) | 🗄 `details.props.an_trong_game` | 🌐 (hoặc SQL); cụm trùng: `out/trung_*.jpg`; gỡ cả loạt: `python tools/anh/t246_loc_gan_giong.py restore` | Xuất gói |
| **Hợp giới** chi tiết (nam / nữ / cả hai) | 🗄 `details.props.gioi_hop` (`gioi_hop_tu_dong=true` = máy gán) | 🌐 ô tick "hợp nam / hợp nữ"; bảng duyệt `tools/anh/out/gioi_*.jpg`; gỡ máy gán: `t248_gan_gioi.py restore` | Xuất gói |
| **Nhóm bị loại khỏi gói** (hiện: gầy yếu) | ⚙ `LOAI_NHOM` trong [tools/anh/t243_xuat_chan_dung.py](tools/anh/t243_xuat_chan_dung.py) | `{'gay'}` → `set()` khi đã chỉnh xong nhóm gầy | Xuất gói |
| **Chất lượng nén / cỡ ảnh gói** | ⚙ `Q`, `ALPHA_Q`, `MAXH`, `FULL_OUTW` trong t243 | ✍ | Xuất gói |
| **Độ nhạt nét mũi** | ⚙ `LIFT`, `ALPHA_K`, `THIN` trong [tools/anh/t247_mui_nhat.py](tools/anh/t247_mui_nhat.py) | `restore` → sửa số → `ap_dung` | Xuất gói |
| **Ngưỡng lọc trùng** | ⚙ `NGUONG` trong [tools/anh/t246_loc_gan_giong.py](tools/anh/t246_loc_gan_giong.py) | `restore` → sửa → `bao_cao` → `ap_dung` | Xuất gói |
| **Luật chọn giới / tuổi / kiểu tóc / màu tóc lão cho NPC** | [demo/npc_cd.js](demo/npc_cd.js) dòng 9–33 (`NU`, `NAM`, `LAO`, `HOI`, `STY`, tỉ lệ râu) | ✍ | Tải lại demo |

**Xuất gói chân dung** (khoảng 1 phút, ghi đè `demo/chan_dung/`):
```powershell
python tools/anh/t243_xuat_chan_dung.py
```

## 2. Trang phục: kiểu, style, role, tư thế

| Nội dung | Ở đâu | Ghi chú |
|---|---|---|
| **Tag trang phục** (nhóm, giới, tuổi, role, tư thế, kiểu gốc, giàu nghèo, độ hở, vóc, dáng) | 🗄 `details.tags`; tạo lại bằng `python tools/anh/t175_outfit_tags.py dry\|apply\|restore` | 🌐 lọc Thân phận / Kiểu thế lực / Tư thế / Dáng / Cảnh báo |
| **Style (kiểu gốc) trang phục** | [tools/anh/outfit_lib/STYLE-TRANG-PHUC.md](tools/anh/outfit_lib/STYLE-TRANG-PHUC.md) + [STYLE-TRANG-PHUC.json](tools/anh/outfit_lib/STYLE-TRANG-PHUC.json); 🗄 `outfit_style`, `outfit_style_tag` | Cây nhánh → kiểu → pose: [trang-phuc-cay.json](tools/anh/outfit_lib/trang-phuc-cay.json) |
| **Role (thân phận) và kế hoạch vẽ** | 🗄 `registry` (kind='role'); [KE-HOACH-TRANG-PHUC.md](tools/anh/outfit_lib/KE-HOACH-TRANG-PHUC.md), [ke-hoach-trang-phuc.json](tools/anh/outfit_lib/ke-hoach-trang-phuc.json), [ROLE-TRUNG-LAP.md](tools/anh/outfit_lib/ROLE-TRUNG-LAP.md), [role_cover.json](tools/anh/outfit_lib/role_cover.json) | ⚠ chạy lại `t102_registry.py` / `t104_faction_type.py` sẽ tạo lại role cũ đã gộp |
| **Thư viện tư thế** | [tools/anh/outfit_lib/pose_lib.json](tools/anh/outfit_lib/pose_lib.json) | 17 pose |
| **Mẫu prompt theo nhóm** | `tools/anh/outfit_lib/mau*.json` (mau26, mau_the_luc, mau_bo_sung, mau_dang_nguoi, mau_nam_luc_luong, mau_nu_goi_cam) | Dùng khi vẽ thêm |
| **Đổi màu trang phục (thử)** | `tools/anh/t103_outfit_color.py`; 🌐 "Thử đổi màu trang phục" | Chưa áp vào game |

## 3. NPC trong game demo

| Nội dung | Ở đâu | Sau khi sửa |
|---|---|---|
| **Chức vụ → role trang phục** (254 chức vụ) | [demo/chan_dung/cv_role.json](demo/chan_dung/cv_role.json): sửa `role`, đặt `tu_doan:false` cho mục đã xác nhận | `python tools/anh/t244_cv_role.py` (giữ mục `tu_doan:false`), rồi tải lại demo |
| **Role → hình nhỏ NPC faceless** trong cảnh | ⚙ `ROLE`, `KIEU` trong [tools/anh/t250_xuat_hinh_npc.py](tools/anh/t250_xuat_hinh_npc.py); ảnh nguồn `tools/anh/figure_lib/dung_im/` | `python tools/anh/t250_xuat_hinh_npc.py` → `demo/anh_npc/` |
| **Vai NPC của bộ hình đứng** | [tools/anh/figure_lib/npc_roles.json](tools/anh/figure_lib/npc_roles.json) | Dùng khi vẽ thêm |
| **NPC không nhân quả (người bán…) dùng hình chung** | [the_gioi/du_lieu/npc_khong_nhan_qua_hinh.json](the_gioi/du_lieu/npc_khong_nhan_qua_hinh.json) | Thiết kế, chưa nối demo |

## 4. Cảnh, bản đồ, giao diện

| Nội dung | Ở đâu | Cách chỉnh |
|---|---|---|
| **Vị trí địa điểm ở Phố chính** (từng nút) | [demo/anh_nen/vat.json](demo/anh_nen/vat.json) khoá `hub|<mã nút>` = { địa điểm: [x%, y%] } | Trong demo, đứng ở Phố chính: Menu ☰ → "Sửa vị trí vật" → Shift + kéo → "Tải vat.json" → chép đè file; "Xếp lại tự động" bỏ bản sửa |
| **Vật tương tác** (lò rèn, quầy, giường… toạ độ trên ảnh, hành động) | [demo/anh_nen/vat.json](demo/anh_nen/vat.json) | Trong demo: Menu ☰ → "Sửa vị trí vật" → Shift + kéo (góc xanh = đổi cỡ) → "Tải vat.json" → chép đè file |
| **Hành động theo loại địa điểm** (việc, lò, học, mua tin…) | `DD_ACT` trong [demo/demo.js](demo/demo.js) dòng ~522 | ✍ (giữ luật, chỉ thêm loại địa điểm) |
| **Chọn ảnh nền / ghim / cảnh** (a/b/c mỗi nhóm) | [tools/anh/figure_lib/chon_anh.json](tools/anh/figure_lib/chon_anh.json); trang chọn `python tools/anh/t232_chon_anh.py` → http://127.0.0.1:8767/ (có "+ Tải ảnh lên" mỗi nhóm) | Nút "Áp dụng vào demo" trên trang (= chạy `t236_xuat_nen_demo.py` + `t239_xuat_ghim_demo.py`), rồi Ctrl+F5 demo |
| **Giao diện** (màu, cỡ khung, chân dung hộp thoại, góc nhật ký) | [demo/ui/the.css](demo/ui/the.css); bố cục: [GIAO-DIEN-POINT-CLICK.md](GIAO-DIEN-POINT-CLICK.md) | ✍; bản cũ: `?ui=cu` |
| **Tham số khung chân dung** (rộng/cao bust, full) | `khung()` trong [demo/ghep.js](demo/ghep.js) | ✍ |

## 5. Thế giới: cảnh giới, thế lực, kĩ năng, sự kiện

Dữ liệu sạch ở [the_gioi/du_lieu/](the_gioi/du_lieu/); mục lục tài liệu: [the_gioi/README.md](the_gioi/README.md).

| Nội dung | File dữ liệu | Tài liệu |
|---|---|---|
| **Cảnh giới 19 nấc** | [canh_gioi.json](the_gioi/du_lieu/canh_gioi.json), [dai_canh_gioi.json](the_gioi/du_lieu/dai_canh_gioi.json) | `01`, `27`, `34` |
| **Thế lực, chức vụ** | [the_luc.json](the_gioi/du_lieu/the_luc.json), [ho_so_the_luc.json](the_gioi/du_lieu/ho_so_the_luc.json), [chuc_vu_the_luc.json](the_gioi/du_lieu/chuc_vu_the_luc.json), [chuc_vu_mau.json](the_gioi/du_lieu/chuc_vu_mau.json), [mau_the_luc.json](the_gioi/du_lieu/mau_the_luc.json) | `02`, `08`, `26` |
| **Kĩ năng** | `ky_nang_*.json` (khung, phổ biến, quốc gia, thế lực, văn hoá, thần công) | `25`, `25a`, `25b`, `26a`, `27` |
| **Vật phẩm, nguyên liệu, công thức** | [vat_pham_tien_trinh.json](the_gioi/du_lieu/vat_pham_tien_trinh.json), [nguyen_lieu.json](the_gioi/du_lieu/nguyen_lieu.json), [cong_thuc.json](the_gioi/du_lieu/cong_thuc.json) | `32`, `35` |
| **Cơ duyên, sự kiện** | `co_duyen*.json`, `su_kien_*.json`, [quy_tac_su_kien.json](the_gioi/du_lieu/quy_tac_su_kien.json) | `41`–`55` |
| **Bản đồ, khu, địa điểm** | [ban_do.json](the_gioi/du_lieu/ban_do.json), [dai_duc_khu.json](the_gioi/du_lieu/dai_duc_khu.json), [khuon_dia_diem.json](the_gioi/du_lieu/khuon_dia_diem.json), `dia_diem_*.json` | `05`, `57`–`66` |
| **Tag, tính cách, quan hệ** | [tags_he_thong.json](the_gioi/du_lieu/tags_he_thong.json), [tinh_cach_kiem_tra.json](the_gioi/du_lieu/tinh_cach_kiem_tra.json), [quan_he.json](the_gioi/du_lieu/quan_he.json) | `28`, `29` |
| **Tên người theo nước** | [kho_ten.json](the_gioi/du_lieu/kho_ten.json) | — |

⚠ Demo không đọc thẳng `the_gioi/`: dữ liệu được xuất vào `demo/data.js` bằng `tools/anh/t182_xuat_demo.py` rồi các bước vá (`t186`, `t187`, `t190`, `t191`, `t197`–`t199`). Sửa dữ liệu thế giới xong thì chạy lại chuỗi đó (hỏi Claude để chạy đúng thứ tự).

## 6. Kế hoạch và nhật ký

- [TODO.md](TODO.md): nhật ký việc đã làm (mới nhất ở cuối)
- [KE-HOACH-PHAT-HANH.md](KE-HOACH-PHAT-HANH.md): lộ trình phát hành, bước S00–S53
- [KE-HOACH-HOM-NAY-2026-11-25.md](KE-HOACH-HOM-NAY-2026-11-25.md): kế hoạch MVP hôm nay
- [GIAO-DIEN-POINT-CLICK.md](GIAO-DIEN-POINT-CLICK.md): bố cục giao diện đã chốt
- [CLAUDE.md](CLAUDE.md): quy ước cho Claude
