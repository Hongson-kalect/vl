// Cấu hình nhân vật NHÌN NGANG (xuong2.html?ngang): khớp đo trên vaotran/ngang1, lớp do tools/thu/xuong2n_lop.py cắt.
const TAY_NGHI = { vai: [556, 326], khuyu: [450, 462], co_tay: [416, 645], nam: [418, 690] };
window.CH = {
  thu_muc: 'xuong2n/',
  // chân 'cx' vẽ đè lên = chân gần người xem, dài / to hơn 5%. ha_cx: cổ chân đó đặt thấp hơn mốc (giữ độ gập gối);
  // nang: nhấc cả người để hai bàn chân nằm hai bên đường đất
  ha_cx: 27, nang: 20,
  KHOP: {
    chau: [645, 640], lung: [648, 570], co: [640, 240], duoi: [590, 152],
    gan: { ...TAY_NGHI, cam: [418, 687] },                 // cam: tâm nắm đặt chuôi kiếm
    xa: TAY_NGHI,                                          // tay xa dùng lại hình tay gần, vẽ sau thân và tối hơn
    cg: { hang: [650, 655], goi: [740, 920], co_chan: [823, 1165], ban: 0 },       // chân gần: hình chân trước của ảnh
    cx: { hang: [630, 655], goi: [483, 909.1], co_chan: [346.5, 1143.25], ban: 0, to: 1.05 },       // chân xa: hình chân sau; ủng mẫu đã xoay đế phẳng sẵn
  },
  VAI_XA: [92, -4],
  // đi / chạy: giữa bước và độ cao cổ chân của từng chân
  di: { giuaN: 640, giuaX: 640, sanN: 1148, sanX: 1148, hep: 0, dy: -29, tayChay: [104, 28, 40, 34], tayDi: [93, 21, 48, 27],
    buocDi: 240, dyDi: [-31, 5], thanDi: [5, 6, -9], dyChay: [-27, 8] },        // độ cao hông [giữa, nhấp nhô]: chân trụ gần thẳng   // tayChay: bắp, biên, cẳng, biên của tay xa khi chạy
  dai: [[566, 545], [570, 566], [592, 84]],                // chỗ buộc ba dải lụa
  // đổi mốc dựng cho góc ba phần tư sang góc ngang (giữ nguyên hình chân so với hông)
  doi: { nx: 20, xx: -60, ny: -17, xy: -12, dy: -29 },
  dung: { bu: 91, bf: 40, than: 4, sp: 5, hd: -7, dx: -10 },
  // thế đứng phòng thủ: phần trên đi trước phần dưới (than: nghiêng cả thân, sp: gập ở eo)
  the: { than: 5, sp: 6, hd: -8 },
  // ngả ra sau trông sơ hở: thu nhỏ góc ngả sau của mốc động tác (nhân hệ số), trừ lúc trúng đòn / ngã
  nga_sau: { chem: .15, bo: .15, dam_kiem: .15, phi_than: .15, quyen: .15, do_: .2, van_khi: .2, cuoc: .5, ne: .45 },
  // nằm thẳng cẳng: lưng, mông, đùi chạm đất (gy); chân trong (xx, xy) hơi co; gx giữ đầu trong khung
  nam: { nx: 606, ny: 1156, xx: 602, xy: 1136, na: 0, xa: 0, dy: -31, gx: -30, gy: -86, than: 0, sp: 0, hd: 0 },                                // đứng: tay kiếm hơi ra sau nên tay xa ló ra trước một chút
  // tay xa là tay TỰ DO: chỉ phản xạ nhẹ theo tay kiếm (xuong2_dong.js tuThe). Góc [bắp, cẳng] = giu + phần cộng thêm.
  // TẠM TẮT (2026-12-08, người dùng tự chỉnh bằng trang kéo xương): dong rỗng = tay tự do đúng như mốc.
  // Bật lại: dong: ['thu', 'chem', 'bo', 'dam_kiem', 'phi_than', 'do_', 'ne', 'trung', 'van_khi']
  doi_trong: { dong: [],
    giu: [105, 54], truoc: [44, 38], sau: [-22, -28], cao: [-6, 10], chem: [6, -16], vai: 16, tre: [.03, .07, .11] },
  de_ds: { phi_xoay_dam: 32, di_vong: { n: 60, sz: 768 } },                              // hoạt ảnh ghi đè: tên → số khung (xuong2n/de/<tên>_NN.png, render_de.html)
  kiem_dai: 1.35,                                          // kéo dài lưỡi kiếm (thử, 2026-12-08; 1.18 → 1.35 ngày 2026-12-09)
  vai_lui: 62,                                             // tay xa vung ra sau thì vai xa lùi theo (vặn vai)
};
