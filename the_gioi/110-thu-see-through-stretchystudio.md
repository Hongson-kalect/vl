# 110 — Thử See-through (tách lớp) và StretchyStudio (dựng khớp)

Ngày 2026-12-04. Bản thử, **chưa nối vào game / web chân dung**. Thư mục thử: `D:\AI\thu-see-through` (ngoài repo).

## 1. See-through (Apache-2.0)
- Đầu vào một ảnh anime hoàn chỉnh → PSD tối đa ~23 lớp theo nghĩa (tóc trước/sau, mặt, mắt, mày, mũi, miệng, cổ, áo, tay, váy, chân, giày, đồ cầm…), **vẽ bù phần bị che**. Không tách khuỷu, gối, ngón tay.
- Bản NF4 (`inference_psd_quantized.py`): đỉnh 6,7 GB VRAM, ~8 phút/ảnh trên RTX 5060 Ti 16 GB. Bản bf16 tràn VRAM (~14 phút). So mắt trên 1 ảnh: NF4 ≈ bf16.
- Script quantized không nhận thư mục, phải chạy từng ảnh. Không cần ComfyUI.
- Lệnh (từ `D:\AI\thu-see-through\see-through`):
  `../venv/Scripts/python inference/scripts/inference_psd_quantized.py --srcp ../vao3/<tên>.png --save_dir ../ra_nf4 --repo_id_layerdiff D:/AI/thu-see-through/models/layerdiff_nf4 --repo_id_depth D:/AI/thu-see-through/models/marigold_nf4 --save_to_psd --tblr_split --no_group_offload --resolution_depth 768`
- Xem lớp: `venv/Scripts/python -W ignore xem.py <tên> ra_nf4`. Thử đổi chéo: `ghep.py`.

Kết quả (nữ kiếm khách, lão đạo):
- Vẽ bù rất tốt: tóc sau liền, thân không tay, váy đủ, kiếm đủ cả phần khuất; tay tách riêng.
- Ảnh toàn thân: mặt chỉ cao ~133 px trên khung 1280, mũi miệng rất nhỏ. Chưa thử cắt nửa người để mặt to hơn.
- Đổi chéo: đổi màu, đổi tóc, đổi trang phục chạy được sau khi căn theo khung mặt. Lỗi: râu lão nằm trong lớp tóc trước; áo lão mặc cho cô gái lòi vệt tối ở cổ; tay đi theo lớp trang phục nên dáng tay đổi theo áo; đổi màu lấn cả hộ uyển da; vật cầm (phất trần) lơ lửng khi đổi áo.

- **Tỉ lệ hỏng cao ở bản NF4** (seed 42, mỗi ảnh chạy một lần):
  | Ảnh | NF4 |
  |---|---|
  | nữ kiếm khách | tốt |
  | thư sinh | hỏng mặt: chỉ còn viền, mất mũi, miệng, mũ miện; tóc sau tô xám đè mặt |
  | tiểu thư | hỏng: mất váy, giày, trâm; tự thêm đôi cánh |
  | nhân vật trận (nhìn nghiêng) | dùng được: thân, váy, 2 tay, ủng tốt; thừa lớp khăn xám ở đầu; mắt gần như mất |
  bf16 mới chạy 2 ảnh (nữ kiếm khách, lão đạo), cả hai tốt. Chưa chạy lại ảnh hỏng bằng bf16 / hạt khác nên **chưa rõ do NF4, hạt hay ảnh**.
- Bản nhìn nghiêng cho mảnh sạch hơn cắt tay bằng đa giác (`tools/thu/cat_xuong.py`): tay tách khỏi thân, thân và váy vẽ đủ; vẫn phải tự cắt khuỷu, cổ tay.
- Cỡ ảnh nguồn (`so_co.png`): hiện cao 520 px thì nguồn 640 gần như bằng 1280, nguồn 320 nhoè rõ; hiện 140–240 px thì nguồn 320 đủ.

### Vá lớp hỏng bằng ảnh gốc
- `venv/Scripts/python va.py <tên> ra_nf4` (trong thư mục thử): so `reconstruction.png` với `src_img.png`, chỗ khác thì lấy điểm ảnh gốc thành lớp `va.png`; bỏ phần lớp tự thêm ra ngoài hình. Chạy vài giây, không cần GPU.
- Tiểu thư (váy, giày, trâm) và thư sinh (mặt, mũ miện) trở lại gần như ảnh gốc; còn sót vệt cánh mờ (nên xoá hẳn lớp `wings`).
- Giới hạn: mảnh vá chỉ có phần nhìn thấy, không có phần bị che, và gộp chung một lớp — muốn cử động riêng phải gán vào đúng lớp tên. Chưa ghi ngược vào PSD. Tỉ lệ diện tích cần vá chỉ lộ ca hỏng lớn (54% so với ~9% nền do viền), **không lộ** ca hỏng mặt.

### Cỡ ảnh
- Lớp xuất ra luôn trên khung vuông 1280 (`--resolution`, mặc định). Ảnh vào nên cạnh dài ~1280, nhân vật chiếm gần hết chiều cao; ảnh to hơn không cho lớp to hơn (lượt tách đầu có cắt từ ảnh gốc nên có thể nét hơn chút, chưa thử).
- Muốn mặt rõ: vẽ nửa người (chưa thử). Xuất cho game: chân dung cao 640, nhân vật trận 320.

### Chân dung cắt từ đùi lên (2026-12-04, NF4, seed 42, phóng ~1,7 lần lên cạnh dài 1280)
| Ảnh | Quần áo, tóc | Mặt |
|---|---|---|
| nữ kiếm khách | tốt (mất đoạn chuôi kiếm, trâm) | **mất lớp mặt** |
| thư sinh | tốt (mất mũ miện) | **mất lớp mặt** |
| lão đạo | tốt | **mất lớp mặt** |
| tiểu thư | tốt, hết lỗi mất váy / mọc cánh (mất trâm) | tốt |
- Quần áo ổn định hơn bản toàn thân; mặt tệ hơn (3/4 không ra lớp mặt, kể cả nữ kiếm khách vốn tách được khi toàn thân). Vá bằng ảnh gốc thì lấy lại được mặt, mũ, trâm nhưng gộp một lớp.
- Chưa chạy bf16 / seed khác trên các ảnh này nên chưa biết lỗi mặt có do nén NF4 không.

### Chân dung vẽ trên nền màu (2026-12-04, nền lục, cắt từ đùi, NF4, 2 ảnh)
- Nữ kiếm khách: tốt — có lớp mặt, tóc, áo, váy, tay, kiếm. Thư sinh: **mất mặt** (chỉ còn viền trán), mất mũ miện, ảnh dựng lại hỏng vùng mặt.
- Mới 2 ảnh, và là ảnh vẽ mới (không phải cùng ảnh nền trắng) nên **chưa kết luận được nền màu giúp gì**; lỗi mất mặt vẫn còn. `va.py` dò nền trắng nên chưa dùng được cho ảnh nền màu.

### Gộp lớp theo nhu cầu (2026-12-04)
- Người dùng chỉ cần: tóc trước, tóc sau, môi, mắt, tai, mũi, và một lớp gộp trang phục + dáng + vật cầm.
- Model luôn tách đủ hai lượt thẻ cố định (13 thẻ thân, 11 thẻ đầu); chưa thử bỏ thẻ. Gộp làm sau, không cần GPU, vài giây: `venv/Scripts/python gop.py <tên> <thư_mục_ra>` → `<tên>/gop/*.png` + `<tên>_gop.psd` (7 lớp) + bảng `gop_<tên>.png`.
- Mặt, cổ vào lớp thân; mày, kính vào mắt; khuyên vào tai; đồ cài đầu vào tóc trước; bỏ lớp cánh / đuôi. Phần nhìn thấy bị sai thì lấy điểm ảnh gốc (nền trắng hay màu đều được). Thư sinh mất mặt: lệch 26,6% → 0,7% hình; nữ kiếm khách 6,7% → 2,5%.
- Giới hạn: phần vá chỉ có chỗ nhìn thấy; khi lượt tách mất mặt thì da dưới mắt / môi trong lớp thân là tô bù, đổi tóc hay mắt dễ lộ vết. Còn mảnh vụn nhỏ quanh đầu ở lớp thân. Chưa thử đổi chéo bằng lớp đã gộp.

## 2. StretchyStudio (MIT, chạy trong trình duyệt)
- Nhập PSD của See-through được: 24/24 lớp khớp tên, tự tách trái/phải.
- Khớp đoán theo hình học chỉ có phần trên (mắt, đầu, cổ, vai, khuỷu, thân); không có khớp chân (váy dài che).
- Sau bước tham số (cả "Done" lẫn "Skip") váy dài bị co/cụt, chân rời ra dưới. Nghi do lưới biến dạng thân (`BodyWarp`); **chưa tìm ra nguyên nhân**.
- AI Auto-Rig (DWPose, `dw-ll_ucoco_384.onnx` 134 MB, lưu ở `D:\AI\thu-see-through\models\dwpose\`, nạp bằng nút "Load .onnx file"): chạy được, khuỷu tay đặt đúng chỗ hơn hẳn; vẫn không có khớp cổ tay / chân; **váy vẫn cụt** như cũ.
- Chưa thử làm hoạt ảnh / xuất Spine.

## Rút gọn số lớp (2026-12-04, 2 chân dung, seed 42)
| Bộ lớp (thân + đầu), số bước | Thời gian tách | Kết quả trước khi vá (lệch ảnh gốc: nữ / nam) |
|---|---|---|
| đủ 13 + 11, 30 | ≈ 456 s | 10,3% / 28,3% |
| vừa 8 + 8, 30 | 301–304 s | 11,1% / 26,6%; mặt thư sinh tốt hơn bản đủ |
| ít 5 + 8, 30 | 246–247 s | 18,5% / 61,9%; mất tay, kiếm, vạt dưới |
| ít 5 + 8, 20 | 169–171 s | 21,3% / 60,5%; hỏng mặt |

- Dùng **vừa, 30 bước** (mặc định của `tach.bat`). Bỏ `handwear` / `bottomwear` / `objects` thì thân hỏng dù cuối cùng vẫn gộp làm một lớp.
- Model gắn vector theo vị trí thẻ, nên `run_gon.py` chọn đúng hàng cho danh sách rút gọn. Không chạy bước độ sâu (`gop.py` tự định thứ tự).
- Mới đo trên 2 ảnh.

## Thử gộp lớp ngay trong model (2026-12-04) — hỏng
- Người dùng muốn: lượt 1 = tóc trước, tóc sau, đầu, một lớp cổ + áo + tay + váy quần + vật cầm; lượt 2 = mặt + tai, mắt, mày, mũi, miệng (`run_gon.py gop`: câu mô tả mới + trung bình vector nhóm).
- Nhanh (175 s) nhưng model không hiểu tên gộp: lớp thân chỉ còn cổ / vật cầm, lớp mặt chỉ còn tai, mắt gần trống. Lệch ảnh gốc trước vá 71% / 75%.
- Kết luận: tách bằng `vua` rồi gộp sau trong `gop.py`. `gop.py` nay nhập tai + khuyên vào mặt, ra 8 lớp: back hair, topwear, face, nose, mouth, eyelash, eyebrow, front hair.

## Một lượt 4 lớp + lấy ảnh gốc (2026-12-04, ý người dùng; mới thử 1 ảnh thư sinh)
- `run_gon.py mot`: chỉ `front hair`, `back hair`, `head`, `topwear`, không cắt đầu (bỏ lượt 2). Tách 77 s (bộ `vua` ≈ 302 s).
- `ghep_goc.py`: thân = ảnh gốc trừ tóc và đầu; dưới tóc trước lấy phần áo model vẽ bù, nên bỏ / đổi tóc trước thì áo không còn lọn tóc đè. Mặt = lớp `head` (ngũ quan liền trong mặt), phần nhìn thấy lấy ảnh gốc, da khuất tô màu da thật. Ra 4 lớp: back hair, topwear, face, front hair. Ghép lại lệch ảnh gốc 0,8%.
- Phải lọc: model lem màu tay áo vào tóc sau (chỉ coi là tóc khi đúng màu và sắc độ tóc).
- Còn lỗi: vệt hồng mảnh trên trán, sợi tóc mảnh quanh vai và cạnh mũ, 0,32% hình thủng dưới tóc trước. Mắt / mũi / miệng không tách rời.

### Tách mắt, mũi, miệng, cổ ngay trên ảnh lớn (`run_gon.py mot2`)
- Lượt thân: front hair, back hair, head, neck, topwear (97 s). Lượt thẻ mặt chạy trên **chính ảnh lớn, không cắt đầu**: irides, eyewhite, eyelash, eyebrow, nose, mouth (117 s; model chia hai nhóm thẻ nên vẫn là hai lần gọi). Tổng 214 s.
- Vị trí đúng; `ghep_goc.py` chỉ dùng lớp model vẽ làm khuôn, điểm ảnh lấy từ ảnh gốc. Ra 9 lớp: back hair, neck, topwear, face (trơn), nose, mouth, eyelash, eyebrow, front hair. Ghép lại lệch 0,8%.
- Còn lỗi: mũi / miệng rất mảnh (ảnh gốc vẽ nhạt), da mặt khuất tô phẳng, sợi tóc mảnh quanh vai và cạnh mũ. Mới thử thư sinh.

### Thử `mot2` + `ghep_goc.py` trên 2 ảnh nữ mới (không chỉnh ngưỡng)
- `ve_nu.py` (thương thủ tết hai bím tóc đen; y nữ tóc dài nâu, áo tím nhạt). Tách 217 s/ảnh; ghép lại lệch 0,57% / 0,74%.
- Tốt: mắt, mặt trơn, cổ, trang phục + vật cầm liền; y nữ bỏ tóc trước thì ngực áo sạch.
- Lỗi: hai bím tóc của thương thủ vẫn nằm trong lớp thân (cũng có trong back hair); sợi tóc nâu mảnh hai bên y nữ còn trong thân; mũi gần như trống, miệng / mày rất mảnh.

## Cắt chi tiết trên hai ảnh nữ võ hiệp, da ấm (2026-12-04)

- Chuỗi vẽ ảnh: `ve_nu.py vohiep` → `phongtran` (mực vừa) → `li` (bỏ bóng) → `dong_da.py` (da ấm) → `vao7/*_da2_vh_luc.png`.
- Tách `run_gon.py du 30` (13 + 11 thẻ, ≈453 s mỗi ảnh, VRAM 6,7 GB), ghép bằng `ghep_chi_tiet.py` (mới) → thương thủ 15 lớp, y nữ 17 lớp; ghép lại lệch ảnh gốc 0,5% và 0,95%. Kết quả ở `D:\AI\thu-see-through\ket_qua_da2\`.
- `du` tách tốt tay áo + bàn tay, vật cầm, tai, mắt (lòng trắng / tròng / mi), hoa cài. `mot2` trên cùng ảnh để bím tóc và nhánh thuốc dính vào thân.
- `ghep_chi_tiet.py` xử lý: phần dưới thắt lưng y nữ model bỏ sót → lấy ảnh gốc thành `bottomwear`; bím / lọn tóc nằm trước thân tách thành `side hair` (thẻ tự đặt, StretchyStudio chưa chắc nhận); phần thấy lấy điểm ảnh gốc.
- Còn lại: chỗ khuất sau tay áo / vật cầm của lớp thân dưới chưa vẽ bù; mép trên bím cắt ngang; mặt trơn còn bóng hốc mắt, môi mờ của model. Chưa nhập thử vào StretchyStudio.

## Loạt 12 thiếu nữ → lớp ghép (2026-12-04)

- Chuỗi (ở `D:\AI\thu-see-through`): `ve_loat.py` (vẽ → mực vừa → lì → `chuan_khung.py` chuẩn cỡ theo hai mắt → nền xanh) → `run_gon.py mot3 30` (mot2 + `handwear`) → `da_lop.py` (da ấm; tay trần khoanh tay từng người) → `ghep_goc.py` → `xuat_thieu_nu.py`.
- Ra `tools/anh/thieu_nu/<bộ phận>/tnNN.png` (khung 1280×1280, chồng thẳng là khớp), bảng `_bang_*.png`, `neo.json`. Ảnh chưa đưa vào git. **Chạy lại xuất sẽ ghi đè file người dùng đã xoá / sửa.**
- Cỡ: tâm hai mắt lệch ≤2 px, khoảng mắt 101–106 px; tn09 cổ / vai rộng hơn (giáp).
- Dặn tóc nằm sau vai khi vẽ để bím không dính trang phục; tn10, tn11 vẫn còn lọn vắt trước.
- Hạn chế: mặt trơn còn mảng phẳng chỗ mũi / miệng; tóc sau phần khuất model vẽ xám nhạt; tóc trước / sau nên đi cặp; chưa thử ghép ngẫu nhiên (chờ người dùng lọc).

## Sửa lớp ghép → v2 (2026-12-04)

`sua_lop.py` (ngoài repo): gộp cổ vào áo, khoanh đường bao vai để xoá mực thừa, chuẩn cỡ mặt theo bề ngang + mắt–cằm (co giãn 0,89–1,06), dời áo để cằm chuẩn thấp hơn cằm cũ 5 px (tạm), tô lại da mặt trơn đều một tông, lấy lại khăn tn11 từ ảnh gốc, tô phần tóc sau bị khuất. Ghép ngẫu nhiên 24 người cùng bộ rút với lần trước để so. Người dùng: ghép từ lớp tách tốt hơn các chi tiết vẽ riêng lẻ.

### v3: lấy lại từ ảnh gốc (2026-12-04, ý người dùng)

- Mắt: vùng bầu dục quanh mỗi mắt cắt từ `src_img.png` (trừ mày, tóc), kéo tông về nền mặt mới, ép bớt mảng sáng dưới mắt, gộp vào lớp `mat`.
- Viền: từ mép mỗi lớp lan 4–5 px theo điểm mực tối của ảnh gốc, cộng điểm ảnh không lớp nào giữ; tránh mặt, và chỉ lấy sát mép ở chỗ giáp tóc.
- Mảng bị cắt mất (tay áo trái tn01): khoanh đa giác theo toạ độ rồi lấy thẳng từ ảnh gốc đè vào (`LAY` trong `sua_lop.py`) — khả thi, mỗi chỗ khoanh tay.

### v4: mũi, miệng và dò mảng mất (2026-12-04)

- Vùng mũi, miệng cắt từ ảnh gốc theo khung của lớp `nose` / `mouth` (nới thêm), cùng cách kéo tông với mắt; giảm lệch màu đỏ. Đây là bước mới, không phải hoàn tác bước làm trơn (lớp mặt của model vốn chỉ có mảng phẳng ở chỗ mũi, miệng).
- `kiem_lop.py <bản>`: ghép đúng chủ, so với ảnh gốc, khoanh mảng tiền cảnh không lớp nào phủ. Trên v2 báo 5 mảng, trong đó 2 mảng là tay áo trái tn01 bị cắt; v4 còn 3 (hai dải nơ tn01 bị xoá như mực thừa, một mẩu vai tn02). Script dò được chỗ mất, chưa tự biết mảng thuộc lớp nào.
- Còn khoanh tay: đường bao vai 12 áo (`BAO`), tay áo tn01 (`LAY`), 3 vết mực (`VET`), khăn tn11, tay trần khi chỉnh da (`da_lop.py`).

### v5: tự động hoá chỗ khoanh tay (2026-12-04)

Ảnh phụ do model sửa (`anh_phu.py`), khớp ảnh gốc dưới 1 px, chỉ dùng làm mặt nạ:
- `troc` (bỏ tóc, khăn): bóng người thay 12 đường bao vai vẽ tay; chỗ ảnh gốc giống ảnh phụ mà lớp áo thiếu thì lấy lại (tự tìm đúng tay áo tn01, mẩu vai tn02); chỗ tối trên da cổ mà ảnh phụ là da sáng = mực thừa; ảnh gốc khác ảnh phụ quanh đầu = tóc / khăn / trâm (thay khoanh khăn tn11).
- `den` (nhuộm đen quần áo): chỗ còn màu da = tay trần. So với đa giác khoanh tay cũ trên 9 ảnh: phủ 88–98%, phần dư trung bình 12% (tn04 47%). tn06 lần đầu trượt (tay trần bị coi là tay áo), thêm câu trong lời nhắc thì đạt; da_lop.py cảnh báo khi không thấy da tay. Chưa tách lại loạt 12 bằng mặt nạ mới.
- Lời nhắc: bảo "giữ cổ lông" thì model thêm cổ lông cho mọi người; không nhắc gì về áo thì mất cổ đứng. Câu dùng: không thêm, bớt, vẽ lại phần nào của áo.
- Còn lại: kiem_lop.py trên v5 báo 2 mảng (hai dải nơ tn01 nằm ngoài người, chưa tự gán vào tóc). Ngưỡng trong script mới chỉnh trên 12 ảnh này.

- Nét rời cạnh tay áo khi ghép chéo: nằm trong `toc_sau` (model tách đưa viền tay áo của chủ bộ tóc vào tóc sau). `bo_net_ao` trong `sua_lop.py`: điểm mực trong lớp tóc chép y ảnh gốc, mà ảnh bỏ tóc cũng y hệt, nằm trên mép người hoặc là nét mảnh -> không phải tóc; lỗ lọt trong mảng tóc thì giữ. Cũng sửa lỗi tóc sau chỉ được tô màu tới hàng 800 (đuôi tóc còn xám).

## v7 — tóc sau (2026-12-04)
- Lỗi: lớp tóc sau của model chép lẫn nét / mảng trang phục (viền tay áo, vai).
- v6 (bỏ): dựng tóc từ ảnh gốc rồi đổ màu phần khuất — mất tóc khuất model đã vẽ (người dùng không ưng).
- v7, theo cách người dùng nêu: từ hàng N=480 (tạm) trở xuống, điểm lớp tóc trùng cả toạ độ lẫn màu ảnh gốc (và ảnh bỏ tóc cũng y hệt) thì xoá, rồi quét mảnh vụn.
- Thêm: giữ ruột khối tóc dày (tóc xám trùng áo trắng là ngẫu nhiên, xoá thì thủng lỗ); bỏ tóc khuất ở chỗ ảnh gốc là nền; nửa bề ngang tóc khuất dưới vai ≤ RONG=180 ±25 px (tạm) để không lấn sang tay áo.
- Còn lại: mép hai bên tóc khuất lượn đều, hơi giả khi xem riêng lớp; phần khuất tô tối nên ít vân; vài nét mảnh cạnh đầu tn01.

## v8, v9 — tóc sau theo góp ý (2026-12-04)
- v7 sai hai chỗ: cắt cả tóc nhô ra ngoài trang phục (lệnh cắt nền + RONG), và tô phần khuất bằng màu tóc tối nên đen đặc.
- v8: chỉ đối chiếu trong lớp trang phục đã ghép viền (nới VIEN=8 px, tạm), bỏ hai lệnh cắt, dời tông giữ vân.
- v9 (bản đang dùng): không đổi màu, không lấy gì từ ảnh gốc cho tóc sau (bỏ bước bù viền). Sau khi lọc, lấy lại từ lớp tóc sau của model các điểm liền kề phần tóc còn lại (KE=3 px, tạm; mảng gốc ≥2500 px); nét áo đứng rời không quay lại.
- Còn lại: áo hẹp hơn áo cũ thì tóc khuất màu xám lộ ở cạnh (ô 09, 20, 21); vài nét áo nằm lọt trong mảng tóc (tn07) vẫn còn.

## v10 — bản đang dùng (2026-12-04)
Nhận xét của người dùng: nét trang phục chép nhầm luôn đen / cận đen; bôi tối phần khuất là để lỡ lộ ra thì vẫn là tóc đen.
Thứ tự lớp toc_sau: (1) lọc điểm trùng toạ độ + màu trong trang phục đã ghép viền; (2) trả lại điểm bị lọc không phải nét đen (độ sáng ≥ TOI=60, chừa viền mờ 2 px; tạm); (3) ghép điểm đen liền kề tóc còn lại (KE=3 px); (4) quét vụn; (5) dời tông phần khuất về tông tóc tối, giữ vân model.
Còn lại: tn07 hơi ngả xanh rêu, tn08 lộ mảng đa giác (model vẽ sẵn trong lớp gốc).

## Thử đổi màu tóc + loang (2026-12-04, 3 bộ: tn05, tn07, tn08)
- Tóc lưu thành độ sáng 0..1 (thang chung theo tóc thật mỗi bộ, mốc XAM_THAP .08 / XAM_CAO .62, tạm); phần khuất = mọi chỗ không phải tóc thấy thật trong ảnh gốc; tông lấy từ hai mép theo hàng, giữa nhạt hơn LOANG .13 (tạm), cộng vân model.
- Tô bằng dải màu 6 mốc (đen, nâu, đỏ rượu, bạch, xanh khói); đa sắc = trộn hai dải theo độ cao.
- Được: đổi màu sạch, mão tn07 giữ màu, tn07 hết ngả xanh rêu.
- Chưa: dò phụ kiện còn chỉnh riêng từng bộ (tn08 tóc nâu phải bỏ dò da), chưa thử khăn tn11 / băng trán tn06 / dây buộc; mảng đa giác tn08 còn mờ; tn07 màu bạch lệch tông trước / sau; loang gần như không thấy trên ảnh ghép; nhuộm đuôi còn nhạt.
- 2026-12-04, người dùng: không tách phụ kiện. Thử loang đè cho tn05 (thu_loang.py): kéo tông tối hai mép vào giữa, giữ điểm tối hơn. Phần dưới đều hơn, nhưng "hình người" quanh cổ / tai còn vì hai mảng đen hình thang model vẽ tối hơn tông đè; áp thẳng cả chỗ tối thì sinh đốm mờ cạnh hàm. Trên ảnh ghép gần như không khác -> đề nghị bỏ qua, giữ bản cũ.

## Loạt 2: tn13–tn17 qua chuỗi tự động (2026-12-04) -> v11
- Chuỗi: ve_loat -> (copy _luc vào vao10) run_gon mot3 (~230 s/người) -> anh_phu den -> da_lop -> ghep_goc -> xuat_thieu_nu <mã> -> anh_phu troc -> sua_lop -> ghep_ngau -> kiem_lop. Không khoanh tay.
- Phải duyệt mắt ở bước vẽ: tn14 cụt đỉnh đầu (dò mắt trượt), tn15 bím vắt trước ngực -> đổi hạt / mô tả, vẽ lại.
- Sửa một lần: xuat_thieu_nu nhận danh sách mã (không đè người cũ), sua_lop giữ cỡ đầu chuẩn theo 12 người đầu, kiem_lop tự lấy mã.
- Lỗi còn: nơ trắng tn16 bị thủng, trâm hoa trái tn17 mất một phần, tn14 vài mảnh nhỏ cạnh tai.
- Thử gộp style một lượt vẽ (thu_motluot.py): giữ màu đúng mô tả và lì hơn, nhưng nền không ra xanh phẳng, có ảnh tự thêm dấu chữ -> đề xuất 2 lượt (vẽ nền trắng, đổi nền), chờ người dùng chọn.

### Đầu to: thử sửa quy trình bằng một hệ số cho cả người (tn10, tn14, tn17)
- Nguyên nhân: sửa lớp chỉ co đầu, áo giữ cỡ cũ (tn14 đầu phóng 6–7 %, tn10/16/17 đầu thu 5–11 %).
- Cách mới: đo mặt sau lượt tách đầu -> `chuan_khung.py <vào> <ra> kx ky` đưa lại khung từ ảnh còn tới gối (`khung_lai.py`) -> tách lại; `sua_lop.py` (có TN_RA) không co riêng đầu, vẫn đưa khoảng mắt về chuẩn. Ra ở `tools/anh/thieu_nu/thu_tile/` (chưa vào git, v11 giữ nguyên).
- Bề ngang vai (hàng y=600, lẫn tay áo) / bề ngang mặt: tn10 3,89 -> 3,52; tn14 3,01 -> 3,22; tn17 3,73 -> 3,58. Cỡ mặt gần như không đổi (143/158/144 -> 143/156/143; chuẩn 151,5 tạm).
- Giới hạn: chỉ làm các người đồng đều hơn; tỉ lệ đầu/thân chung (trung vị ~3,4) do ảnh vẽ quyết định, co cả người không đổi được.
- Giá: người lệch phải tách hai lượt (~4 phút thêm mỗi người).
- Lỗi thấy ở lượt tách mới: tn114 da tay / cổ còn mảng trắng (da_lop bắt được 18 825 điểm tay, lượt cũ 36 567); tn117 áo dưới tóc có mảng nâu (lượt cũ thì còn nguyên lọn tóc trên áo).
- Chưa chốt: có đưa vào script tự động không.

### Sửa da sáng + đưa co cả người vào quy trình (tạm ngừng 2026-12-05, chưa chạy thử xong)
- `da_lop.py`: loang từ da đã bắt sang mảng sáng liền kề (SANG_L 15, SANG_DEN 175, SANG_B 5, tạm). tn114 loang thêm ~24 800 điểm, hết mảng trắng. Phải ngả ấm vì ảnh nhuộm đen có khi bịa tay áo trắng thành tay trần (tn07/13/17). Thử trên bản sao tn01–17: không thấy lấn áo.
- Cỡ chuẩn ghim ở `chuan.json` (151,5 / 147 / 103,5); `chung.py` + `co_ca_nguoi.json` ghi người đã co cả khung (kèm băm ảnh vào). `sua_lop.py` chạy lại bộ đang dùng: 136 lớp y hệt.
- `khung_lai.py`: lệch cỡ mặt > 4 % (tạm) thì co cả khung, một lần. `chay_loat.py <mã>`: tách -> lớp -> co + tách lại -> sửa lớp -> kiểm; dọn kết quả cũ vào `ra_cu/`.
- **Còn lại:** chạy thử trọn chuỗi: `TN_RA=D:/Code/Game/tools/anh/thieu_nu/thu_chay venv/Scripts/python chay_loat.py tn90` (tn90 = bản sao tn14; lượt vừa rồi bị dừng giữa chừng, phải chép lại `vao8/tn14_luc.png` -> `tn90_luc.png` trước nếu khung_lai đã ghi đè). Sau đó chốt có làm lại người lệch trong bộ đang dùng không (tn02, 03, 05, 10, 11, 14, 15, 16, 17).

## Chạy thử trọn chuỗi chay_loat.py (2026-12-05) — đạt
- Lệnh (cwd `D:\AI\thu-see-through`, dùng `python` hệ thống, không phải venv): `TN_RA=D:/Code/Game/tools/anh/thieu_nu/thu_chay python chay_loat.py tn90`. 11 phút, `kiem_lop v11` 0 mảng.
- ComfyUI phải là bản cài `D:\AI\A\ComfyUI` (`venv\Scripts\python.exe main.py --enable-manager`). Container Docker `comfyui` cũ thiếu nút `ReferenceLatent` -> lệnh sửa ảnh trả lỗi 400.
- tn90 (bản sao tn14): khung_lai co x1.072 y1.054 rồi tách lại; ngang mặt 142 -> 157 (chuẩn 151.5, +3.6 %), mắt-cằm 139 -> 145 (chuẩn 147). Trùng kết quả co thử tay (tn114); mảng trắng ở tay không còn. Ảnh: `tools/anh/thieu_nu/thu_chay/so_tn90.png`.
- Còn thấy: vạch xám nhỏ cạnh tai (bản đang dùng cũng có mảnh vụn chỗ này).
- **Chờ chốt:** làm lại người lệch >4 % trong bộ đang dùng (tn02, 03, 05, 10, 11, 14, 15, 16, 17).

## Làm lại 9 người lệch tỉ lệ trong bộ đang dùng (2026-12-05, người dùng chốt "làm lại")
- `chay_loat.py --da-tach tn02 03 05 10 11 14 15 16 17`: 44 phút, cả 9 được co cả người. Bản cũ sao lưu `D:\AI\thu-see-through\sao_luu\thieu_nu_1205` (+ `_vao8/`: ảnh vào cũ, co_ca_nguoi.json cũ; kết quả tách cũ ở `ra_cu/`).
- Lệch cỡ mặt (lớn nhất giữa ngang và mắt-cằm), % cũ -> mới: tn02 8.5->2.3, tn03 11.1->1.7, tn05 6.1->2.5, tn10 12.4->6.1, tn11 7.8->1.2, tn14 6.3->3.9, tn15 4.7->1.0, tn16 10.2->5.4, tn17 7.8->5.4. 8 người còn lại: lớp v11 y hệt.
- **Lỗi mới:** tn03 tay áo bên trái ảnh thủng một vệt dọc (lớp gốc nguyên, do sua_lop); tn11 khăn đội đầu loang mảng đen (lượt tách xếp phần lớn khăn vào toc_sau).
- kiem_lop v11: 3 mảng (tn01 2 mảng có từ trước, tn16 156 px ở nơ). Ảnh so: `tools/anh/thieu_nu/_so_1205/`.
- **Chờ chốt:** cách xử tn03, tn11. Gắn tag trang phục/tóc: làm một loạt sau (người dùng định gắn).

## Bù lỗ thủng áo; thử co ngang thân theo vai (2026-12-05)
- tn03 thủng tay áo là do `sua_lop.co_ao`: mảng bóng xám gần màu nền xanh bị coi là nền (không phải See-through). Sửa: chỗ bị cắt mà viền quanh còn là áo >= 80 % (`VAY`, tạm) thì trả lại. Hồi quy cả 17 người: chỉ đổi tn03 (+1088 px) và tn17 (+87 px). Bản trước: `D:\AI\thu-see-through\sao_luu\v11_truoc_bu_lo`.
- tn11 khăn loang: người dùng chốt giữ.
- Thân chưa hề chuẩn theo vai (quy trình chỉ chuẩn theo mặt). Bề rộng áo ở hàng cằm+120: 422–592 px (giữa 482). Co cả người theo mặt làm tn02 453->422, tn11 455->423 hẹp thêm.
- Thử `thu_vai.py`: co/nới ngang trang_phuc ngoài bán kính cổ 55 px, kẹp ±10 % (số tạm) -> 454–544. Chỉ ghi `thieu_nu/_thu_vai/` (so_vai.png), **chưa vào quy trình, chờ chốt**. Chưa xử: độ cao / độ xuôi vai, tóc đè trên áo không dời theo.

## Canh thân theo vai đã vào quy trình (2026-12-05, người dùng chốt "Đưa vào")
- `chung.he_so_vai` / `keo_ngang`, gọi ở cuối vòng người trong `sua_lop.py`; chuẩn ghim `chuan.json: rong_vai 482`; đo ở hàng dưới cằm 120 px, giữ bán kính cổ 55 px, kẹp ±10 % (số tạm). Hệ số lưu `v11/neo.json: k_vai`; `kiem_lop.py` trả thân về bề ngang gốc trước khi dò.
- Chạy lại 17 người: chỉ trang_phuc đổi; bề ngang 454–544 px (tn09 giáp 544, tn06 491, tn02 / tn11 454–455); kiem_lop vẫn 3 mảng cũ. Bản trước: `sao_luu\v11_truoc_vai`.
- Ghép ngẫu nhiên hạt 5: `v11/_ghep_ngau/bang_s5.png`. Còn: ghép lệch thân phận (vd mão vàng với áo vá) -> chờ tag.

## Vì sao ghép ô 4 / 15 / 16 (bang_s5) trông thô và lệch (2026-12-05, mới chẩn đoán, chưa sửa)
- Nét rỗ, mảng mực bậc thang: xuất hiện từ bước `muc` (sửa ảnh thêm mực loang); `goc` còn mịn. Ảnh vẽ chỉ 832x1216, mặt trong khung 1280 rộng ~151 px.
- Màu cổ đi theo chủ áo, mặt thì tô một màu: cổ (hàng 462–505) lệch chuẩn [220,182,157] từ vài đơn vị tới (-47,-40,-38) ở tn05; tn02, 06, 17 (ba ô nêu) lệch 15–31.
- Lớp mặt: phần hai bên vốn bị tóc che không có nét viền, có vạch sáng; ghép mặt người tóc che (tn14) với tóc hở thì lộ (ô 4).
- Mặt tô trơn, tóc / áo có vân mực -> chênh độ chi tiết.
- Đề xuất: sửa màu cổ + viền mặt bằng script trước (không phải tách lại); nét rỗ thì thử vẽ lại 1 người bớt bước mực / độ phân giải cao hơn rồi mới quyết.

## Hai bên mặt ghép lệch (2026-12-05, người dùng khoanh ô 4 / 15 / 16) — đã thử, chưa vào quy trình
- Nguyên nhân: `toc_truoc` có các lọn bên má / quanh tai cắt đúng theo viền mặt và tai của chủ cũ, nằm trên mặt -> đổi mặt thì cắt lẹm hàm, che tai, hở khe.
- Thử `thu_ben.py`: tóc trước từ hàng 318 trở xuống, ngoài mặt chủ (co 3 px) chuyển ra sau khuôn mặt, trước áo (số tạm). Viền hàm và tai liền lại; ghép đúng chủ đổi nhiều nhất 175 px. Ảnh `thieu_nu/_thu_ben/`.
- Còn: vạch da nhạt hai bên lớp mặt; mẩu vụn cạnh mắt ở kiểu khăn (ô 6, 19).

## Lớp tóc bên đã vào quy trình (2026-12-05, người dùng chốt "đưa vào")
- `sua_lop.py` xuất thêm `v11/toc_ben` (thứ tự: toc_sau, trang_phuc, toc_ben, khuon_mat, …, toc_truoc); `BEN_Y 9` dưới tầm mắt chuẩn, `BEN_CO 3` (tạm). `ghep_ngau.py` cho toc_ben đi cùng bộ tóc.
- Chạy lại 17 người: chỉ toc_truoc đổi (14 người); ghép đúng chủ đổi nhiều nhất 175 px; kiem_lop 3 mảng cũ. Bản trước: `sao_luu\v11_truoc_ben`.
- Thứ tự cân đối: chỉnh khung trước khi tách (khoảng mắt) -> tách -> đo mặt, lệch > 4 % thì co cả ảnh vẽ và tách lại -> sau tách chỉ chỉnh nhỏ trên lớp (đầu người chưa co, khoảng mắt, đặt đầu, vai, tóc bên).

## Ô 4 / 18 / 20 và ý canh mặt theo hai tai (2026-12-05) — thử `thu_tai.py`, chưa vào quy trình
- Ô 18: tóc trước của tn05 mang theo viền tai màu da; lớp mắt (lấy mảng ảnh gốc quanh mắt) mang theo lọn tóc / mẩu tai ở mép ngoài. Ô 20: một mẩu tóc trước rời của tn17 nằm trên má phải, thêm vạch nhạt sẵn có của mặt tn14.
- Khoảng cách ngoài hai tai: 219–251 px (tn11 trùm khăn 203). Khe tóc ở hàng 310 cách trục 74–118 px, lệch nhiều hơn mặt.
- Thử: co ngang mặt + 3 lớp tóc cùng người về 236 px (kẹp ±8 %); lớp mắt tắt dần ở 76–88 px cách trục; mẩu tóc rời dưới mắt và phần màu da quanh tai chủ ra sau mặt (số tạm). Ảnh `thieu_nu/_thu_tai/`.
- Còn: bậc thẳng / vạch nhạt hai bên thái dương trong chính lớp mặt, lộ rõ ở kiểu tóc vuốt gọn (tn16).

## Ý người dùng: ghi tỉ lệ vào từng ảnh, co tóc lúc ghép (2026-12-05) — thử `thu_ti_le.py`
- Làm được: mỗi mã ghi `co_dau` = khoảng cách ngoài hai tai (`thieu_nu/_thu_ti_le/co_dau.json`); ghép tóc a vào mặt b thì co ngang 3 lớp tóc quanh trục x=642 theo b / a (kẹp ±15 %, tạm). Lớp lưu không đổi, ghép đúng chủ tỉ lệ 1, mặt giữ dáng riêng.
- 24 cặp ghép hạt 5: tỉ lệ 0.85–1.15. tn11 trùm khăn đo tai không đúng (203), dễ chạm kẹp (ô 6).
- So ảnh `_thu_ti_le/so_3_cach.png`. Đề xuất chọn cách này thay vì canh đầu chung. Chờ chốt. Viền thái dương của lớp mặt vẫn phải sửa riêng.

## Co tóc theo cặp + dọn mảnh đã vào quy trình (2026-12-05, người dùng chốt "dùng theo cặp")
- `chung.py`: `co_dau` (khoảng cách ngoài hai tai; người tai bị che ghi tay `chuan.json` `co_dau_tay`, tn11 222), `ti_le_cap` (kẹp ±15 %, tạm), `keo_dau` (co ngang quanh x=642).
- `sua_lop.py`: lớp mắt tắt dần ở 76–88 px cách trục; mẩu tóc trước rời dưới y 300 và phần màu da quanh vành tai chủ chuyển sang toc_ben; ghi `co_dau` vào `v11/neo.json` (tạm). `ghep_ngau.py` co 3 lớp tóc theo cặp lúc ghép.
- Chạy lại 17 người: chỉ đổi mat (17), toc_truoc (15), toc_ben (15); co_dau 219–251; kiem_lop 3 mảng cũ. Bản trước: `sao_luu\v11_truoc_cap`.
- Người dùng thấy ô 4, 20 bình thường -> không sửa viền thái dương.

## Vẽ thử 2 bước theo thân phận (2026-12-05) — `ve_2buoc.py`, chưa tách lớp
- Bước 1: gen một lời nhắc gộp phong cách (nét mực đậm, mảng loang mềm, lì) ở 1248x1824; chuan_khung; bước 2: edit đổi nền xanh. Khoảng 20 s / người. Ảnh `D:\AI\thu-see-through\vao12\`.
- Thân phận thử (CF.ten, nữ người lớn): thuong_nhan, thu_cong, khat_cai, quan_lai (bổ khoái), ma_dao, thuyen_nhan; vẽ lại tn02, tn17 cùng mô tả + hạt để so.
- Được: nét liền, hết mảng mực bậc thang và rỗ ở mặt, trang phục phân biệt rõ theo thân phận.
- Kém hơn: mực / phong trần nhạt đi; mặt trắng, má hồng, bóng ở mũi, giống nhau giữa các người; tn17 đổi màu áo (không theo mô tả cũ y hệt khi đổi cách vẽ).
- Chờ người dùng xem style. Chưa thử tách lớp các ảnh này; tay cầm đồ (sổ, gậy), dây thừng chéo ngực, mũ có thể khó tách (chưa kiểm).

## Chốt giữ quy trình 4 bước (2026-12-05) — thêm tn18–tn23
- Người dùng chốt "giữ 4 bước cũ"; `ve_2buoc.py` / `vao12/` chỉ còn để tham khảo.
- `ve_loat.py` thêm tn18 thương nhân, tn19 thợ thủ công, tn20 khất cái, tn21 bổ khoái, tn22 ma đạo, tn23 dân sông biển. Chưa tách lớp.
- Lời tả đồ phải ghi rõ "cross-collar hanfu, no buttons" (lần đầu tn19, tn23 ra áo cúc kiểu hiện đại; bản cũ ở `sao_luu\vao8_lan1`).
- Áo tối bị bước mực / lì làm bạc thành xám: thêm `GIU` (câu giữ màu đen) cho tn22.
- `chuan_khung.py`: khung mặt rộng nhất không ra mắt thì thử khung kế, nới dò mắt (tn22 từng bắt nhầm mặt trên thân). Dò lại tn01–tn23: đều theo mắt.
- Phóng khi canh khung: tn18 1.88, tn20 1.67, tn22 1.70 (17 người cũ đo mẫu 1.07–1.58) -> ba người này mềm nét hơn.
- Tn18 không cầm sổ như lời tả (đồ đeo ở thắt lưng).

## Tách lớp tn18–tn23 + sửa thủng áo (2026-12-05, người dùng "tách lớp luôn")
- `chay_loat.py tn18…tn23`: 54 phút, 5 người tách lại (tn19–tn23); tn22 báo không thấy da tay (tay ngoài khung / trong tay áo). co_dau mới: tn18 242, 19 237, 20 232, 21 211, 22 257, 23 217.
- Lỗi: tn18 mất viền cổ áo trong, tn21 rỗ tay áo phải. Nguyên nhân: `don` xoá mọi điểm ngả xanh (vải xám xanh bị coi là nền sót) và khe hẹp bị `toc_sau` giữ mất.
- `sua_lop.py`: `don` chỉ xoá khi (g − b) > g × `DON_XANH` .16; trong `co_ao` lấp khe hẹp (`KHE` 19, `KHE_NG` 16) bằng điểm ảnh gốc, trừ chỗ ảnh bỏ tóc khác ảnh gốc (số tạm). Bản trước: `sao_luu\sua_lop_truoc_khe.py`, `sao_luu\v11_truoc_khe`.
- Chạy lại 23 người: chỉ `trang_phuc` đổi (mỗi người thêm 108–2878 px; tn13 bớt 5273 px là viền ngoài xê dịch, tn07 bớt 667); kiem_lop 3 mảng cũ.
- Ghép ngẫu nhiên hạt 7 (24 ảnh, `v11\_ghep_ngau\bang_s7*.png`): mũ bổ khoái, băng đầu, đồ ma đạo / khất cái / thương nhân ghép được. Còn: ô 19 (tóc tn08) có mảng vuông nâu sau cổ; vài vành tai viền đậm.

## tags.json bản nháp (2026-12-05) — người dùng sửa tay
- `tools/anh/thieu_nu/tags.json`: 23 trang phục + 23 bộ tóc; mỗi món `than_phan` (mã CF.ten, nhiều mã), `kieu`, `mau`, `phu_kien`. Mặt / mắt / mày / mũi / miệng không tag. Không sinh lại bằng script (đè chỉnh tay).
- `ghep_ngau.py` thêm `THAN=<mã>`: chỉ lấy trang phục + tóc gắn mã đó; báo món chưa có tag. Ảnh ra `bang_s<hạt>_<mã>*.png`.
- Độ phủ nháp: không có món nào cho cong_tu, tang_nhan, co_quan_su; chỉ 1 trang phục cho khat_cai, thuong_nhan, quan_lai, ma_dao, y_gia, dao_si, doc_su, quan_nhan, tai_mat, thuyen_nhan, hai_tac.

## Thử đổi màu trang phục bằng code (2026-12-05) — `doi_mau.py`, chưa vào quy trình
- Chỉ đọc v11; da (chỗ `da_lop` đã chỉnh, dời theo `dy_ao`, `k_vai`; thêm cổ) giữ nguyên; vải chính = cụm màu lớn nhất + cụm cùng góc sắc; đổi trong Lab, giữ nét đen và vân mực (số tạm).
- Thử tn07, 14, 18, 19, 21, 22 × 6 màu (`thieu_nu\_doi_mau\bang.png`): áo một tấm vải (tn07, 14, 22) đạt; áo nhiều vải (tn18) đổi một tấm, giữ gi-lê và đai; còn sót đốm sáng / ngà ở tn14, tn21.
- Chưa thử giáp (tn09) và trang phục khác; 6 màu chưa gắn với thế lực nào.

## Đổi màu vào bước ghép (2026-12-05, người dùng chốt "đưa vào ghép")
- `ghep_ngau.py` (V2=v11): màu áo rút ngẫu nhiên trong `mau_doi` của `tags.json` bằng hạt riêng (không đổi bộ phận đã rút); `MAU=gốc` tắt, `MAU=<tên>` ép màu; `s<hạt>.json` ghi `mau`. Món chưa có `mau_doi` giữ gốc.
- `tags.json`: thêm `mau_doi` cho 23 trang phục (một số món hạn chế, số tạm), `tay_tran` cho tn06, 08, 14, 19, 23 (áo hở tay; món khác thì mảng "da" trên bắp tay được coi là vải và đổi màu).
- Giáp tn09 đổi được. Màu chưa gắn thế lực.

## Tách lớp tn24–tn34, tổng 34 mẫu (2026-12-05)
- `chay_loat.py`: 81 phút, tách lại 6; kiem_lop vẫn 3 mảng cũ. tags.json: 34 trang phục + 34 tóc (than_phan, mau_doi, tay_tran, bo).
- Sửa: mũ kín bị thủng (tn28, tn30) -> `lap_mu`, `chuan.json` `mu_kin`; tóc sau tn32 nhiễm màu khăn -> `toc_toi`; ni cô tn28 có tóc dài -> `bo_toc_sau`. Chạy lại 34 người, ngoài ba người này không đổi ở lần so đầu. Bản trước: `sao_luu\v11_truoc_mu`, `sua_lop_truoc_mu.py`.
- Hỏng: áo tn25 (tóc bạc vắt trước vai làm thủng áo) đánh `bo` -> ghép bỏ qua; cần vẽ lại.
- Đổi màu loang xấu ở tn02, tn08 -> chỉ giữ gốc.

## Sửa đổi màu "như áo ướt mực" + trả tóc tn28 (2026-12-05)
- Người dùng: ô 11 loang như ướt mực; tn28 mất tóc sau. tn28: bỏ khỏi `bo_toc_sau` (giữ nguyên tóc như ảnh vẽ).
- Nguyên nhân loang: chỉ đổi cụm màu chính, mảng bóng khác sắc giữ màu cũ; phần sáng bị kéo giãn.
- `doi_mau.py`: chọn vải theo từng điểm (khoảng cách a,b `GAN0/GAN1`, góc sắc, bóng xám), làm mịn mảng loang (`MIN`), ép phần sáng (`SANG_DOC` .85) — số tạm. Bản trước `sao_luu\doi_mau_v1.py`.
- Đạt hơn rõ ở tn11, 14, 15, 17, 21, 30; tn02, tn08 vẫn hai tông nên vẫn chỉ giữ gốc; áo vốn bóng (tn23) còn đốm sáng.

## Bỏ lại tóc sau tn28; vẽ thử 4 nhân vật nam (2026-12-05)

- Người dùng: ni cô tn28 bỏ tóc sau là đúng ý → đặt lại `chuan.json bo_toc_sau = ["tn28"]`, chạy lại `sua_lop`.
- `D:\AI\thu-see-through\ve_nam.py` (quy trình 4 bước, ảnh ở `vaonam/`): nm01 kiếm khách, nm02 thư sinh, nm03 thợ rèn, nm04 trưởng lão. **Chỉ vẽ thử, chưa tách lớp.**
- Bước mực / lì làm bạc màu áo nam. Câu giữ màu có chữ "white / cream" làm bạc nặng hơn; "rich saturated pigment" thì quá đậm và loang. Dùng được: tả đúng màu áo từng người + "same hue and brightness, muted and even, without large black ink blotches" (`GIU`).
- Kiếm tuốt trần làm hỏng bố cục → đổi thành vỏ kiếm đeo hông. Bản cũ ở `sao_luu/vaonam_lan1..3`.
- Còn thấy: nm01 còn chút râu cằm; nm01–nm03 bị phóng 1,5–1,8 lần nên nét mềm hơn nm04. Tách lớp nam sẽ cần cỡ chuẩn riêng và lớp râu (chưa làm).

## 4 thanh niên cùng lứa tuổi: tách lớp và tráo thử (2026-12-05)

- Người dùng: lệch tuổi thì không thử tráo chi tiết được. Bộ thử: nm01 kiếm khách (vẽ lại, ~24), nm02 thư sinh, nm05 đệ tử môn phái, nm06 thợ săn (`ve_nam.py`).
- Kho nam tách riêng: `tools/anh/thieu_nam` (chưa vào git). Chạy: đặt `TN_RA=<kho nam> TN_TIEN=nm TN_CHUAN=chuan_nam.json`; bộ mới tách bằng `chay_loat.py ... --chi-tach`, đo, rồi `--da-tach`.
- `chuan_nam.json` (tạm, đo từ 4 người): rong_mat 195.5, mat_cam 176, khoang_mat 106.5, rong_vai 580 (nữ 151.5 / 147 / 103.5 / 482). `ma_hong` .12 (nữ mặc định .5), `mu_kin` nm02 232, `mu_goc` nm02 (bước đồng bộ da tô nhầm lên mũ).
- `ghep_tran.py <thư mục ra> mã...`: bảng mặt × tóc và mặt × áo. 16 + 16 ô: tóc, áo khớp đầu và cổ, không thấy lỗ hổng ở cỡ xem bảng.
- Còn thấy: 4 mặt khá giống nhau (khác chủ yếu cằm, mắt), tóc đều búi đỉnh; muốn đa dạng phải tả khác hơn. Chưa có lớp râu, chưa gắn tag, chưa đổi màu cho nam. kiem_lop: nm06 1 mảng nhỏ gần búi tóc.

## Thêm 8 kiểu nam, kho nam 12 người (2026-12-05)

- nm07 ma đạo, nm08 khất cái, nm09 thương nhân, nm10 bổ khoái, nm11 dân sông biển, nm12 đạo sĩ, nm13 sát thủ, nm14 quân sĩ (`ve_nam.py`, cùng ~24 tuổi, tả mặt khác nhau). Lượt đầu lỗi tóc phủ ngực, cổ đứng cài khuy, râu mép, áo bạc → thêm "open V-shaped cross-collar neckline ... no standing collar" và đổi hạt; bản cũ ở `sao_luu/vaonam_lan5`.
- Tách 8 người 56 phút (tách lại nm08, 10, 12, 13). Sửa riêng trong `chuan_nam.json`: `mu_kin` nm09 244, `toc_toi` nm09, `toc_mot_khoi` nm13 nm07, `ao_mot_khoi` nm07 nm12, `toc_cat_tai` nm07 (khoá mới trong `sua_lop.py`, kho nữ không đặt nên không đổi). kiem_lop: 1 mảng nhỏ (nm06).
- Ghép ngẫu nhiên: `TN_RA=<kho nam> TN_CHUAN=chuan_nam.json V2=v11 MAU=gốc ghep_ngau.py 24 3`.
- Còn mở: áo nm07 dính hai lọn tóc trước ngực (mặc với tóc ngắn thì lộ) và vài nét mờ ở vai; cổ nm12 ửng đỏ; cuộn giấy / kiếm dính theo áo; chưa có tag, đổi màu, râu; chưa ghép vào game.

## Vẽ bù kiểu / độ tuổi còn thiếu, chi tiết mặt, đánh giá độ phủ (2026-12-05)

- `D:\AI\thu-see-through\ve_them.py` (ảnh `vaothem/`, **chưa tách lớp**): nam nm15–nm31 (công tử, hoàng tộc, dân thường, tăng nhân, y sư, sơn tặc, hải tặc, bộ tộc, quan văn / tướng quân trung niên, lão nông, lão chưởng môn, cơ quan sư, lão phương trượng, lão danh y, lão giáo chủ, thái giám); nữ tn35–tn42 (nha hoàn, vũ nữ, du mục, bà chủ quán, nữ chưởng môn, lão bà, lão sư thái, lão phu nhân) và `tn25b` thay áo tn25 hỏng. Người trung niên / già để không râu.
- Bài học lời tả: câu "no braid ... over the chest" lại gợi ra bím (bỏ câu đó cho nm18, 20, 22, 28); cổ đứng kiểu mới sửa bằng "open V-shaped cross-collar neckline".
- Chi tiết mặt (`ve_chi_tiet.py`): sửa trên mặt nền rồi lấy phần khác nền thành lớp 1280x1280. Nam `thieu_nam/chi_tiet/`: 6 râu, 3 sẹo, 1 hoa tai; nữ `thieu_nu/chi_tiet/`: 4 hoa tai (ngọc, vàng, trai, tua). Gắn sang mặt khác khớp; sẹo mũi rất mờ. Chưa đưa vào `ghep_ngau.py`, chưa gắn tag.
- Độ phủ (`do_phu.py` → `du_lieu/chan_dung_phu.json`, gắn nháp): ảnh nam 31 (trẻ 21, trung niên 4, già 6), nữ 42 (37 / 2 / 3). Thân phận: nam đủ 26/26; nữ thiếu Công tử (vốn là vai nam). Kiểu chân dung `cv_role.json`: nam 41/43 (thiếu thợ may, ni cô); nữ 28/43 (thiếu chủ yếu quan võ / quan văn / thị vệ / tiêu sư / hộ viện nữ; hoà thượng đã có ni cô).
- Tuổi già còn thiếu: nam chưa có thương nhân, quan, phú quý già; nữ chưa có võ nhân, ma đạo già. Game không có chân dung trẻ con.
- Cần lưu ý khi tách: nm28, nm29, tn41 còn tóc sau thừa (bỏ bằng `bo_toc_sau`); nm18, nm28 trọc (không có lớp tóc, `ghep_ngau.py` chưa xử lý).

## Tách 12, dùng nguyên 14 (chốt 2026-12-05)

- Người dùng chốt: người trung niên, người già, người đứng đầu **dùng nguyên ảnh**, không tách lớp. Tiêu chí: ít người dùng chung ảnh và không cần đổi ngoại hình (hình chiến đấu là bộ riêng).
- Dùng nguyên (14): nm18, nm23–nm26, nm28–nm31, tn38–tn42. Tách (12): nm15–nm17, nm19–nm22, nm27, tn25b, tn35–tn37.
- Số trong game đầu ván: bản thử Đại Dực 129 NPC, 6 chức đứng đầu (7 người, 6/29 thế lực), khoảng 15 người già; bản đồ đầy đủ 748 NPC, 19 người đứng đầu, khoảng 74 người già. Ảnh dùng nguyên cho bản thử khoảng 12; còn thiếu thủ lĩnh sát thủ, tổng tiêu đầu, các chủ tai mắt.
- Ảnh nguyên gắn với **người**, không gắn với chức (người kế vị giữ mặt mình).
- Tách 12 ảnh: nữ 28 phút, nam 57 phút. Kho nữ 38 mã (tn25 vẫn `bo`, thay bằng tn25b), kho nam 20 mã.
- Sửa lớp (`sua_lop.py`): khoá `mu_vung` {mã: đa giác} cho mũ thủng cả mép ngoài (tn37, nm19); `co_vang` [mã] cho mảng cổ chói vàng (tn35); nm22 `mu_kin` + `bo_toc_sau`. Số tạm.
- tags.json thêm tag tối thiểu cho tn25b, tn35–tn37 (nháp). Kho nam vẫn chưa tag, chưa đổi màu.
- Còn: nm21 lọn tóc trước ngực nằm trong lớp áo; chi tiết mặt chưa đưa vào ghép; ảnh nguyên chưa tách nền; chưa ghép vào game. Phát hiện: có thế lực sinh hai người cùng chức đứng đầu (chưa sửa).
- Sao lưu trước khi tách: `D:\AI\thu-see-through\sao_luu\truoc_tach12`.
