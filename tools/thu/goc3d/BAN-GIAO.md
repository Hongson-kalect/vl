# Bàn giao: nhân vật 3D cho trận (2026-12-25)

## Đã có
- **Nhân vật ghép lớp:** thân + tóc + áo, thay được lúc chạy, bám cùng bộ xương. `thu_tran_3d/nv/`: `goc_{nam,nu}.glb` (thân, 40 xương: 24 xương thân + bốn ngón và ngón cái mỗi bàn tay hai đốt), `vo_phuc_{nam,nu}.glb` (võ phục, ~9.000 mặt), `toc_{nam,nu}_{bui,dai}.glb` (búi gọn; dài: nam nửa búi xoã lưng, nữ đuôi ngựa).
- **Bộ hướng C:** `nv/{goc,vo_phuc}_c_nam.glb`, `nv/toc_c_nam_{bui,dai}.glb`; mã `c_chung.py`, `lam_c.py` (áo quần), `lam_c_dau.py` (đầu, tay, tóc). `goc.html` mở bộ này; bộ tả thực cũ: `goc.html?kieu=cu`.
- **Mã:** `thu_tran_3d/goc_nv.js` (nạp, thay lớp, giấu phần thân bị áo che, đặt tay chân bằng IK, vạt áo + đuôi tóc có quán tính), `goc_dong.js` (động tác theo khoá thế), `goc.html` (trang xem, preview `tran3d` 8813).
- **Động tác:** đứng, thủ thế, đá cao, xuống tấn + đấm (tự dựng); đi, chạy (chép Mixamo của Xbot, bớt lắc hông, bàn chân đặt bằng IK, nền trôi đúng tốc độ chân).
- Cách làm lại: `DOC.md`. Quay video dọc: chạy nền `python tools/thu/ghi_video.py <thư mục khung MỚI> <ra.mp4> 720:1280` (script xoá mọi file trong thư mục khung), rồi `GOC.phim(kịch bản, số giây)`. Bảng ảnh kiểm: `GOC.bang(file, [[động tác, giây]], [góc])` (cần máy nhận ảnh ở cổng 8898).

## Đã kiểm / chưa kiểm
- Đã (nhìn từng khung, gần và cỡ trong trận): đứng, thủ thế, đi, chạy, đá cao, xuống tấn; không lộ da qua áo, tay nắm kín, chân bám đất (trôi ≤ 3%), không lỗi console, ~0,5 ms/khung cho hai nhân vật trên máy tính (phần CPU).
- Chưa: cầm vũ khí, nắm chuôi; nhiều nhân vật cùng lúc; điện thoại thật; ghép vào trận.

## Hạn chế
- Đá cao: trong khoảng 0,1 giây chân vọt lên, vạt trước còn bị đùi che một phần.
- Nhìn thật gần: viền cổ áo nữ hơi sờn, quần có vài vệt tối.
- Màu Tripo ở thân có bóng in sẵn; áo che gần hết nên ít thấy.
- **Giấy phép phải kiểm trước khi phát hành:** Tripo gói miễn phí (thân), Hunyuan3D bản cộng đồng của Tencent (áo, tóc), động tác Xbot/Mixamo. Tripo còn 100 điểm, chưa tiêu thêm. Không mua gói hay điểm nếu người dùng chưa bảo.

## Ý người dùng đã chốt
- Thân gốc trước, phối tóc và áo sau; sẽ có nhiều trang phục hở nên phần da phải có hình khối thật.
- Nhân vật trong trận bé, không cần quá chi tiết.
- Nhân vật 3D chỉ dùng trong chiến đấu, không cần theo nét 2D (2026-12-25).
- Tripo dựng lưới và tô màu, xương và phần còn lại làm bằng Blender.
- Động tác phát lực dứt khoát, nhanh; tay đối diện tự do, cổ tay nghỉ thẳng (memory `feedback-dong-tac-*`; `the_gioi/115`–`117`).

## Việc tiếp
1. Phối tóc và áo: bộ tả thực đầu tiên bị chê xấu, người dùng **chốt hướng C (ít mặt, mảng phẳng)** 2026-12-25. Đã dựng xong NAM hướng C (thân + võ phục + 2 kiểu tóc, ~3.200 mặt, không ảnh màu), đã gửi ảnh, **chờ duyệt**. Duyệt rồi thì dựng NỮ (`lam.sh nu`: số đo nữ có sẵn trong mã nhưng chưa chạy lần nào).
   - **Người dùng chê bộ nam C nặn tay là "nhìn sợ" (2026-12-25).** Bản nặn lại theo số đo (`lam_c.py`, `lam_c_dau.py`, `c_chung.py`, `goc_nv.js`, `goc.html`, GLB C) còn lỗi vệt mặt, bóng nẹp cổ, đã ngừng làm.
   - Đưa thẳng ảnh mẫu C (cả người mặc đồ) cho máy dựng một khối: sát mẫu hơn hẳn (`ca_nguoi.py`, ảnh `tai/nam_ca_nguoi.jpg`). Chưa gắn xương; tóc, áo dính liền thân. Tripo làm việc tương tự tốn 30 điểm / người, **chưa được phép tiêu**. Đang chờ người dùng chọn.
   - **Người dùng chốt (2026-12-25): tạm dùng BẢN TRIPO nguyên màu**, không áo tóc tự làm. Hình bị chê là do phần tự tô, tự nắn, không phải bản Tripo. `goc.html` mặc định mở bản này (`?kieu=cu` áo tóc tả thực, `?kieu=c` nặn tay, đã bỏ).
   - Đã xoá đường đen ở hai tay nữ: `va_tay_nu.py` → `nu_mau_sua.jpg` (ảnh gốc `nu_mau.jpg` giữ nguyên). Dựng lại nữ thì dùng `nu_mau_sua.jpg`.
   - **Đá cao, xuống tấn bị chê (2026-12-25): xương tay chân ổn, lỗi ở động tác.** Bẻ riêng từng khớp hông, gối đều đẹp. Đã viết lại: chân đá đi theo góc khớp (`cp.w`, `cp.k` trong `goc_dong.js`), tấn bật nhẹ mở chân thay vì trượt. Lỗi xương thật chỉ có ở bàn tay: ngón cái tay trái nữ bị đặt vào ngón giữa (đã sửa trong `lam_goc.py`); bốn ngón nay ba đốt để nắm kín.
   - Bộ xương nay 50 xương (thêm đốt thứ ba cho 8 ngón).
   - **Động tác quay từ người thật (2026-12-25):** `bvh_doc.py` đổi BVH thành `thu_tran_3d/dong_that/*.json`, `nv.chep(F, t)` gắn lên người. Đã có: đá trước, đá vòng, đá ngang, đấm thẳng (Ohio State), hai đoạn kiếm (CMU). Nguồn, giấy phép: `thu_tran_3d/dong_that/NGUON.md`. File gốc tải về ở `tai/mocap/` (không commit). Bộ Ohio State phải kèm `Male2_A1_Stand.bvh` làm mốc, thiếu thì gập lưng. Chờ người dùng so với bản tự dựng.
   - Kiếm tạm đã gắn tay phải (`n.kiem` trong `goc.html`), tay nắm đúng chuôi.
   - Người dùng muốn đòn dựa trên người thật + 12 nguyên tắc hoạt hình. Bản 1 (thân và tay chép CMU 02_07..09) bị chê: **cổ tay cứng, giống phòng ngự, nhát tay, vùng chém hẹp, tư thế gò bó**. Bản CMU vốn vung nhẹ, tay gập.
   - Bản 2 (`goc_don.js`): bảy thế chính tự đặt theo cung chém rộng, KHÔNG còn chép CMU. `cam()` trong `goc_nv.js`: kiếm lăn trong lòng bàn tay 42–95 độ + cổ tay bẻ + cẳng tay xoay; kiếm trễ sau tay rồi quất thẳng. Cẳng tay nội suy theo góc xoay (`vanThe`) để kiếm không lật. Ba đòn: chém chéo xuống, hất chéo lên, chém ngang. Đang chờ góp ý.
   - **Gói Universal Animation Library 2 (Quaternius, CC0), người dùng đồng ý tải 2026-12-25**: nằm ở `tai/ual2` (gitignore), đổi bằng `ual_doc.py` sang `dong_that/ual_{combo,a,b,c,lao}.json`, giữ nguyên hướng bàn tay gốc (`banDat`). Tốt hơn bản 2 rõ: chùng sâu, thân xoay trọn, người tiến tới. Trong gói còn `Sword_Block`, `Hit_Knockback`, `Idle_Shield_*`, `Melee_Hook`, `NinjaJump_*`, `Slide_*` chưa đổi. Máy quay trong `goc.html` đi theo khi người tiến quá 0,55 m.
   - **Người dùng chốt 2026-12-25: dùng gói CC0 làm gốc**; ba đòn tự dựng (`goc_don.js`) chỉ giữ để so. Lỗi gót chân sau quay 180 độ ở chuỗi 3 đòn: mu bàn chân gập xuống, mũi chỉ ra sau, mã cũ chỉ đọc hướng mũi chân nên lật cả bàn chân; nay chép góc xoay bàn chân gốc (`q.LeftFoot`, `LeftToeBase`...).
   - **Chuyển 2D sang 3D** (`goc_2d.js`): đọc thẳng động tác 2D, thử với `kd_dam_giua`, `kd_nhay_bo`. Thêm đòn: `python tools/thu/goc3d/lay_2d.py <tên...>` (ghi lại cả danh sách) rồi khai `LUC[tên]` (nén lấy đà, đoạn bung). Góp ý "lấy lực không đủ, các cơ không liên kết, ra đòn chậm": lớp phát lực gồm nén sâu, ghì một nhịp, hông đi trước rồi ngực, tay, kiếm, đoạn bung rút còn 62-72%. `trenDat()` giữ mũi kiếm không cắm đất. Chưa hỗ trợ: xoay người (`xoay_z`), vũ khí khác, hai tay cầm, kéo ngắn kiếm (`ngan`). Đang chờ góp ý.
   - Góp ý lượt sau "tay sau ở đâm giữa vung quá; nhảy lấy đà chưa đủ, thân và tay cứng": thêm vào `LUC` các khoá `tudo` (ghìm biên độ tay trái), `ghi` (ghì lại lúc nén), `day` (nhân độ trễ nối đuôi), `nghieng` (vai nghiêng), `lang` (lún rồi lắng khi tiếp đất); `da` nay cộng được mọi khoá 2D (hai tay đánh ra sau lúc nén, ưỡn thân và co chân trên không). Đang chờ góp ý.
   - Đâm giữa **người dùng duyệt 2026-12-25**. "Tay sau vung quá" bị nhắc hai lần nên ghìm tay trái thành mặc định mọi đòn (`TUDO` trong `goc_2d.js`; đòn nào cần khác thì khai `tudo`). Thêm `kd_nhay_hat` (Nhảy chém lên), `kd_luot_chem` (Lướt chém): khoá `nghiengTay` ngả đường kiếm khỏi mặt phẳng dọc của 2D (chéo 26 độ, gần ngang 66 độ); khoá `vong` + `vongDat()` (`goc_nv.js`) cho kiếm lượn ngoài hông khi thu ra sau (trước đó `trenDat` làm kiếm lật 78 độ trong 1/240 giây). `kd_luot_chem` có `ngan` (kéo ngắn kiếm ở 2D), 3D bỏ qua vì không cần. Đang chờ góp ý.
   - 2026-12-25: Nhảy bổ xuống **đạt**, Nhảy chém lên **tạm đạt**. Lướt chém bị chê ngắn, thiếu lực, lấy lực sai chân: dựng lại bằng khung riêng cho 3D (`phiThan()` + `LUC[..].k` trong `goc_2d.js`, thay khung 2D): cúi, dồn chân trước, đạp chân trước phi thân, chém trên không, bước dài hãm lại; đi xa gấp đôi. Đang chờ góp ý.
   - Lướt chém sửa theo góp ý: chân phải đạp, chân trái tiếp đất cùng nhát chém (giữ một nhịp), rồi chân phải mới bước lên về thế đứng. Đang chờ góp ý.
   - **Nối đòn 3D** (cuối `goc_2d.js`): `NOI` khai chuỗi, `CUA[đòn]` = [giây vào, giây ra, chân giữ nguyên chỗ]. Từ giây ra của đòn trước trộn thẳng vào thế lấy đà đòn sau trong 0,14-0,23 giây (kiếm càng xa càng lâu), chân lệch chỗ thì nhấc lên bước. Đòn mới muốn nối được chỉ cần thêm một dòng `CUA`; giây ra phải là lúc hai chân đã chạm đất. Cả chuỗi dùng `vongDat`, trộn lẫn với `trenDat` thì kiếm giật. Ba chuỗi thử: nút "Nối: ...".
   - **Bản thử bấm nút nối đòn**: `thu_tran_3d/noi_don.html` (cổng 8813; điện thoại cùng Wi-Fi mở `http://<IP máy>:8813/noi_don.html`). Lõi là `dienDon()` trong `goc_2d.js`: bấm lúc đang đánh thì xếp chờ (tối đa 2), đang thu về thì rời ngay, đứng thủ thì đánh từ đầu. Đòn mới có dòng `CUA` là tự có nút. Bản một file gửi điện thoại: `python tools/thu/goc3d/gop_trang.py ra.html` (three.js vẫn lấy từ mạng). `goc_kiem.js` = kiếm + vệt, dùng chung với `goc.html`. Chưa có đối thủ, trúng đòn, sát thương; chưa đưa vào game.
   - Thêm `kd_cheo_xuong` (Chém chéo xuống), `kd_quet_giua` (Quét ngang lưng): nay 6 đòn, đủ nút trong `noi_don.html`, thêm chuỗi `noi_4`, `noi_5`. Chém chéo: bản 2D kẹp khuỷu nên cung hẹp, tay chỉ 15 m/s; `suaTay()` đặt lại riêng tay kiếm, giữ chân và thân 2D. Nối vào đòn giơ quá đầu từ thế tay thấp: `QUA` nâng tay qua trước mặt (`nang` trong `moiNoi`), nếu không thì kiếm lật. Đang chờ góp ý. Người dùng hay xem từ xa: gửi video, không chỉ gửi đường dẫn trong mạng nhà.
   - Quay 60 khung/giây: thêm `60` cuối lệnh `ghi_video.py` và tham số thứ ba của `GOC.phim`.
2. Cầm kiếm đánh thử: gắn kiếm vào tay phải, 2–3 đòn đơn lấy từ kho đòn đã có. Xong khi có video đòn đánh, tay nắm đúng chuôi, đòn dứt khoát và nhanh. Ngón tay đã có xương riêng; `the(P)` nhận khoá thế, cần thêm hướng lưỡi kiếm.
3. Sau cả hai: thử đưa vào trận 3D, đo số khung hình trên điện thoại.
