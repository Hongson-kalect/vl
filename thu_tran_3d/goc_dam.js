// Đấm, chỏ, chưởng dựng theo mẫu (DANH-SACH-HOC-SF.md, nhóm QUYEN và CHUONG): hạ hông, chân sau đạp duỗi hết, vai và hông xoay theo tay đánh.
// Kênh như goc_can.js; moi: 1 = y viết theo thế thủ mới, không qua haY.
// Ở đây viết chân phải trước, tay trái sau; lúc hiện, tay không được SOI GƯƠNG (goc_nv.js) nên người xem thấy chân trái trước, tay PHẢI là tay sau, đúng tay thuận như mẫu.
const D = [0, -1, 0], T = [0, 0, 1];   // lòng bàn tay úp / đẩy tới
export const DAM = (THU, thu, xo) => {
  // về thế thủ: chân sau kéo theo (nhấc nhẹ) rồi đứng cách như cũ. z = quãng tiến, ts: chân sau rời đất, tt: đặt xuống
  const ve = (z, ts, tt, het, l0 = -.254, y = .70) => [[ts, { Lt: [.224, l0], Ly: 0 }], [(ts + tt) / 2, { Lt: [.224, (l0 + z - .254) / 2], Ly: .05, y, Lp: 24 }], [tt, { Lt: [.224, z - .254], Ly: 0, Lp: 0, La: 51 }], [het, thu(z)]];
  // đòn bước chân sau lên trước (chân sau nằm ở lz): rút nó về sau rồi đưa chân kia lên, về thế thủ tại z
  const veDoi = (z, lz, a, b, c, d, rz = .547) => [[a, { Lt: [.06, lz], Ly: 0, Rq: 1, Lq: 1 }], [a + .035, { Lt: [.07, lz - .03], Ly: .045 }], [b - .02, { Rq: 0, Lq: 0 }], [(a + b) / 2, { Lt: [.20, (lz + z - .254) / 2], Ly: .07, y: .74, hy: -20 }], [b, { Lt: [.224, z - .254], Ly: 0, La: 51, Lp: 0 }], [b - .03, { Rt: [-.068, rz], Ry: 0 }], [(b + c) / 2, { Rt: [-.09, (rz + z + .547) / 2], Ry: .05, hy: 30, y: .77 }], [c, { Rt: [-.068, z + .547], Ry: 0, Ra: 31, Rp: 0 }], [d, thu(z)]].sort((p, q) => p[0] - q[0]);
  const NGUA = { Rq: 1, Ro: -142, Lq: 1, Lo: -34 };   // tấn ngựa: hai gối mở ra hai bên
  const guR = { Ru: [54, -62], Rv: [-34, 46] }, guL = { Lu: [50, -58], Lv: [-22, 44] };   // tay không đánh che cằm
  const B = {
    // QUYEN02 nửa đầu: tay sau văng ngang ra sau, chân sau bước hẳn lên, cả cánh tay vung một vòng ngang rồi gập qua ngực
    q_dam_truoc: { ten: 'Bước lên vung tay', moi: 1, vao: .13, cham: .255, ra: .44, k: [[0, THU],
      [.13, { y: .78, z: .16, hp: 4, hy: 52, ny: 62, np: 12, Lu: [146, -4], Lv: [170, 2], Ll: [-.4, -.9, 0], Rt: [-.068, .547], Ry: 0, Lt: [.22, -.20], Ly: .02, Lp: 40 }], [.175, { y: .80, z: .44, hy: 10, ny: 30, Lt: [.17, .42], Ly: .17, Lp: 18, La: 10, Ru: [40, -56], Rv: [-20, 30] }], [.205, { Lu: [92, -2], Lv: [74, 4] }], [.225, { Lt: [.09, 1.10], Ly: .13, Lp: -14, La: -14, Rp: 14 }],
      [.255, { y: .72, z: .82, hp: 0, hy: -46, ny: -62, np: 8, Lu: [16, 4], Lv: [4, 5], Ll: [0, -1, 0], Ra: -14, Ru: [120, -34], Rv: [130, -40] }], [.29, { Lt: [.06, 1.42], Ly: 0, Lp: 0, La: -34 }],
      [.32, { y: .64, z: .96, hy: -78, ny: -98, np: 4, nr: 4, ...NGUA, Lu: [-14, 14], Lv: [-34, 24], Ra: -86, Rp: 6, Ru: [160, -24], Rv: [170, -52] }], [.40, { y: .62, z: .98, hy: -84, ny: -112, Lu: [-34, 6], Lv: [-126, 8], Ra: -100, Rp: 0 }], [.46, { Lu: [-34, 2], Lv: [-128, 8], ny: -106, Rt: [-.068, .547] }],
      ...veDoi(.70, 1.42, .46, .62, .78, .90)] },
    // QUYEN01: người vươn tới trước rồi tay sau mới bật ra; cả người thành một đường từ gót sau tới nắm đấm
    q_dam_sau: { ten: 'Đấm thẳng tay sau', moi: 1, vao: .13, cham: .235, ra: .42, k: [[0, THU],
      [.12, { y: .72, z: .02, hp: 6, hy: 62, ny: 78, np: 12, Lu: [128, -56], Lv: [18, 18], ...guR, Rt: [-.068, .547], Ry: 0, Lp: 20 }], [.165, { Rt: [-.08, .70], Ry: .05, y: .74, z: .20, hy: 30, ny: 40 }], [.19, { Lu: [82, -66], Lv: [2, 22] }],
      [.235, { y: .67, z: .44, hp: 16, hy: -34, ny: -58, np: 30, dp: 6, Lu: [10, 2], Lv: [0, 4], Ll: D, Rt: [-.10, .96], Ry: 0, Ra: 10, Lp: 48, La: 6, Ru: [120, -50], Rv: [10, 30] }], [.28, { Lu: [3, 4], Lv: [-2, 3] }], [.34, { y: .66, z: .46, ny: -64, np: 32, Lu: [2, 4], Lv: [-2, 3] }],
      [.46, { Lu: [30, -44], Lv: [-10, 30], ny: -4, np: 14, Ru: [60, -60], Rv: [-30, 40] }], ...ve(.413, .42, .62, .74)] },
    // QUYEN04: xoay hẳn ra sau, tay sau thả thấp phía sau; rạp lao tới, cánh tay vung vòng thấp từ sau ra trước rồi cuốn qua dưới ngực
    q_dam_bung: { ten: 'Rạp người vung thấp', moi: 1, vao: .17, cham: .33, ra: .52, k: [[0, THU],
      [.17, { y: .76, z: -.06, hp: 0, hy: 78, ny: 118, np: 2, dp: 8, Lu: [152, -46], Lv: [168, -30], Ll: [-.4, -.9, 0], Ru: [-62, -8], Rv: [-120, 6], Rt: [-.068, .547], Ry: 0, Lp: 0 }], [.215, { Rt: [-.08, .74], Ry: .06, y: .62, ny: 84, np: 30 }], [.235, { Lu: [122, -48], Lv: [122, -40] }], [.28, { Lu: [84, -48], Lv: [70, -42], y: .52, ny: 24, np: 50, Ru: [40, -40], Rv: [20, -20] }],
      [.33, { y: .48, z: .46, hp: 34, hy: 2, ny: -26, np: 62, dp: 20, Lu: [30, -30], Lv: [16, -24], Ll: [0, -.4, 1], Rt: [-.10, 1.08], Ry: 0, Ra: 14, Lp: 50, La: 18, Ru: [140, 16], Rv: [172, 14] }], [.375, { Lu: [2, -24], Lv: [-16, -16], ny: -40, z: .49 }], [.43, { y: .47, z: .50, ny: -58, np: 62, Lu: [-46, -46], Lv: [-116, -16], Ru: [146, 24], Rv: [168, 24] }],
      [.54, { y: .50, np: 52, Lu: [-30, -58], Lv: [-100, -20], ny: -30, hp: 24, Ru: [100, -20], Rv: [80, -10] }], ...ve(.533, .56, .76, .90, -.254, .64)] },
    // QUYEN02 nửa sau: chân sau bước lên, người xoắn ngả về sau gom tay, rồi bung lưng tay ra trước trong tấn ngựa
    q_moc_truoc: { ten: 'Vung lưng tay, tấn ngựa', moi: 1, vao: .24, cham: .32, ra: .54, k: [[0, THU],
      [.09, { y: .78, z: .12, hy: 20, ny: 14, Lt: [.22, -.22], Ly: .02, Lp: 36, Lu: [40, -30], Lv: [-50, 16] }], [.14, { Lt: [.17, .46], Ly: .14, Lp: 14, La: 0, y: .76, z: .30, hy: -36, ny: -50, Lu: [-20, -14], Lv: [-100, 6] }], [.18, { Lt: [.09, 1.10], Ly: .08, Lp: -8, La: -30, Rt: [-.068, .547], Ry: 0, Rp: 8, Ra: -20 }],
      [.24, { y: .56, z: .76, hp: 6, hy: -96, ny: -134, np: 24, nr: 32, Lu: [-112, -12], Lv: [-168, -14], Ll: [0, -1, 0], Ru: [176, -26], Rv: [214, -10], Lt: [.06, 1.54], Ly: 0, Lp: 0, La: -48, Ra: -110, Rp: 0, ...NGUA }], [.275, { ny: -120, nr: 12, Lu: [-78, -8], Lv: [-112, -8] }],
      [.32, { y: .54, z: 1.05, hp: 0, hy: -86, ny: -88, np: 0, nr: 0, Lu: [-10, -8], Lv: [4, -4], Ru: [178, -14], Rv: [180, -8] }], [.44, { y: .53, z: 1.06, ny: -84, Lu: [-4, -8], Lv: [4, -5] }], [.54, { Lu: [6, -30], Lv: [-10, 10], ny: -76, Ru: [140, -40], Rv: [100, 0], Rt: [-.068, .547] }],
      ...veDoi(.70, 1.54, .54, .70, .86, .98)] },
    q_moc_sau: { ten: 'Móc tay sau', moi: 1, vao: .17, cham: .285, ra: .48, k: [[0, THU],
      [.17, { y: .62, z: -.08, hy: 70, ny: 98, np: 6, Lu: [112, -20], Lv: [38, 8], Ll: [0, -.6, -.8], ...guR, Rt: [-.068, .547], Ry: 0 }], [.215, { Rt: [-.08, .70], Ry: .06 }], [.245, { Lu: [88, -8], Lv: [10, 6] }],
      [.285, { y: .58, z: .38, hp: 8, hy: 4, ny: -22, np: 20, Lu: [38, 2], Lv: [-60, 4], Ll: D, Rt: [-.10, 1.04], Ry: 0, Ra: 6, Lp: 44, La: 14 }], [.36, { y: .57, z: .42, hy: -16, ny: -66, np: 24, Lu: [-14, 0], Lv: [-112, -2], Ra: -4 }],
      [.52, { Lu: [30, -50], Lv: [-40, 20], ny: 4, np: 10, Ra: 20 }], ...ve(.493, .46, .68, .82, -.254, .66)] },
    // QUYEN06: nén sát đất, tay sau văng ra sau, rồi cả người duỗi thẳng lên theo nắm đấm, vai xoay hẳn qua
    q_moc_len: { ten: 'Móc hất lên', moi: 1, vao: .20, cham: .35, ra: .54, k: [[0, THU],
      [.14, { y: .54, z: .04, hp: 14, hy: 58, ny: 80, np: 34, Lu: [140, -14], Lv: [168, -4], Ru: [24, -30], Rv: [-10, 4], Rt: [-.068, .547], Lp: 40 }], [.22, { y: .42, z: .12, hp: 22, hy: 52, ny: 60, np: 46, dp: 10, Lu: [104, -70], Lv: [60, -50], Ll: [.2, .3, 1], Ru: [20, -34], Rv: [-20, 6], Rt: [-.08, .72], Ry: 0, Lp: 46, La: 40 }], [.27, { y: .50, Lu: [50, -78], Lv: [4, 20] }], [.31, { Lu: [20, -16], Lv: [-2, 60], Ll: [0, .2, -1] }],
      [.35, { y: .90, z: .50, hp: 4, hy: -28, ny: -52, np: 8, dp: -14, Lu: [8, 58], Lv: [0, 78], Ll: [0, 0, -1], Rt: [-.08, .76], Rp: 6, Lp: 62, La: 6, Ru: [150, -48], Rv: [164, -50] }], [.42, { y: .95, z: .53, ny: -66, np: 6, Lu: [6, 70], Lv: [0, 84], Rp: 14, Lp: 66 }], [.50, { y: .94, Lu: [6, 62], Lv: [-4, 86] }],
      [.60, { Lu: [30, -26], Lv: [-14, 46], ny: -6, np: 4, Rp: 0, Ru: [60, -56], Rv: [-10, 30] }], ...ve(.213, .54, .72, .88, -.254, .82)] },
    // chỏ ngang: áp sát một bước dài, hông quăng cùi chỏ
    q_cho_ngang: { ten: 'Chỏ ngang', moi: 1, vao: .16, cham: .27, ra: .46, k: [[0, THU],
      [.16, { y: .62, z: -.06, hy: 68, ny: 94, np: 4, Lu: [116, -8], Lv: [-24, 10], ...guR, Rt: [-.068, .547], Ry: 0 }], [.205, { Rt: [-.08, .72], Ry: .06, Lu: [92, 0], Lv: [-52, 6] }],
      [.27, { y: .60, z: .48, hp: 10, hy: -2, ny: -30, np: 20, nr: 4, Lu: [8, 4], Lv: [-132, 4], Ll: D, Rt: [-.10, 1.10], Ry: 0, Ra: 8, Lp: 46, La: 12, Ru: [66, -52], Rv: [-24, 48] }], [.35, { y: .59, z: .52, hy: -18, ny: -70, np: 24, Lu: [-46, -2], Lv: [-176, -4] }],
      [.48, { Lu: [20, -52], Lv: [-80, 14], ny: -10, np: 10 }], ...ve(.553, .46, .68, .80)] },
    // QUYEN07: chân trước trượt duỗi ra, ngồi hẳn về sau, hai tay gom bên hông; rồi lao chéo lên, chỏ tay sau dẫn đầu
    q_cho_len: { ten: 'Chỏ hất lên', moi: 1, vao: .20, cham: .34, ra: .54, k: [[0, THU],
      [.05, { Rt: [-.068, .56], Ry: .045 }], [.12, { Rt: [-.068, .86], Ry: 0, Rp: -6 }], [.20, { y: .42, z: -.24, hp: 10, hy: 56, ny: 66, np: 24, dp: 4, Lu: [96, -56], Lv: [20, -34], Ru: [-10, -56], Rv: [-84, -16], Lp: 14, La: 54, Rt: [-.068, .86], Ry: 0, Rp: -4 }], [.27, { y: .42, z: .06, hp: 18, ny: 30, np: 40, Lu: [70, -60], Lv: [-10, 60], Rp: 0 }],
      [.34, { y: .62, z: .48, hp: 22, hy: -18, ny: -40, np: 36, dp: 0, Lu: [14, 20], Lv: [-30, 152], Ll: [-1, 0, 0], Rt: [-.068, .92], Ra: 14, Lp: 52, La: 16, Ru: [40, -46], Rv: [-70, 10] }], [.43, { y: .64, z: .51, ny: -48, Lu: [10, 28], Lv: [-30, 158] }],
      [.56, { Lu: [30, -30], Lv: [-24, 70], ny: -4, np: 14, hp: 6, Ru: [50, -60], Rv: [-30, 40] }], ...ve(.373, .54, .72, .86)] },
    // QUYEN05, 14, 17: xoay trọn vòng, cánh tay sau duỗi thẳng ngang vai quét theo cả vòng: qua trước mặt ở nửa vòng (chạm), dừng lại phía sau
    q_xoay_lung: { ten: 'Xoay người vung tay', moi: 1, vao: .13, cham: .305, ra: .66, xoay: 1, k: [[0, THU], [.13, { y: .70, z: .03, hy: 60, ny: 76, np: 8, Lp: 34, Lu: [112, -34], Lv: [40, 6], Ll: D, Ru: [20, -40], Rv: [-40, 34], Ry: 0, Rp: 0, Rt: [-.068, .547], Ra: 24, Lt: [.224, -.254], Ly: 0, dw: 4 }],
      [.20, { Lt: [.27, .42], Ly: .07, Lp: 16, La: 0, Lu: [92, -10], Lv: [70, 0] }], [.25, { Lt: [.235, .87], Ly: .035, Lp: 0 }], [.28, { ...xo(-105, { hy: 43.8, ny: 30, Lu: [126, 0], Lv: [118, 2], Ru: [29, -48], Rv: [-40, 30], Rl: THU.Rl }), y: .80, z: .44, np: 4, dw: -36, Lt: [.224, .951], Ly: 0, Lp: 0, La: -48, Ra: -34, Rp: 22, Ry: 0 }],
      [.305, { ...xo(-138, { hy: 43.8, ny: 36, Lu: [134, 3], Lv: [132, 4] }) }], [.31, { Rt: [-.068, .547], Rp: 48, Ra: -80, Ry: 0 }], [.36, { ...xo(-208, { hy: 43.8, ny: 44, Lu: [138, 3], Lv: [144, 3], Ru: [29, -48], Rv: [-40, 34], Rl: THU.Rl }), y: .84, z: .76, np: 2, dw: -268, La: -165, Lp: 26, Lt: [.224, .951], Rt: [.52, .70], Ry: .10, Rp: 34, Ra: -160 }],
      [.42, { ...xo(-284, { Lu: [140, 2], Lv: [150, 2] }), y: .78, dw: -345, Rt: [.42, 1.42], Ry: .09, Rp: 10, Ra: -262 }],
      [.47, { ...xo(-338, { hy: 43.8, ny: 50, Lu: [142, 2], Lv: [154, 0], Ru: [34, -50], Rv: [-30, 36], Rl: THU.Rl }), y: .70, z: 1.20, np: 6, dw: -356, La: -290, Lp: 40, Rt: [-.068, 1.80], Ry: 0, Rp: 0, Ra: -329 }],
      [.58, { ...xo(-352, { hy: 43.8, ny: 54, Lu: [144, -4], Lv: [158, -6], Ru: [34, -50], Rv: [-30, 36] }), y: .69, z: 1.25, np: 8, dw: -357 }], [.70, { ...xo(-356, { Lu: [110, -50], Lv: [60, -10], ny: 48 }) }], [.68, { Lt: [.224, .951], Ly: 0, La: -300, Lp: 36, Rt: [-.068, 1.80], Ry: 0, Rp: 0, Ra: -329 }], [.79, { Lt: [.224, 1.03], Ly: .04, Lp: 16 }], [.89, { Lt: [.224, .999], Ly: 0 }],
      [1.02, { ...THU, ...xo(-360, { hy: 43.8, ny: 42.7, Ru: THU.Ru, Rv: THU.Rv, Rl: THU.Rl, Lu: THU.Lu, Lv: THU.Lv, Ll: THU.Ll }), z: 1.253, dw: -357, Rt: [-.068, 1.80], Ra: -329, Lt: [.224, .999], La: -309 }]].sort((p, q) => p[0] - q[0]) },
    // QUYEN03: chân sau bước dài lên, xoay cả người giậm xuống tấn ngựa, chưởng tay sau đẩy ngang, chỏ kia giật về sau
    q_chuong: { ten: 'Đơn chưởng', moi: 1, vao: .20, cham: .34, ra: .58, k: [[0, THU],
      [.10, { y: .77, z: .10, hy: 48, ny: 58, Lu: [132, -14], Lv: [40, 4], Ln: .3, Ru: [24, -30], Rv: [-20, 50], Lt: [.22, -.21], Ly: .02, Lp: 38 }], [.16, { y: .82, z: .34, hy: 30, ny: 50, np: 2, Lt: [.17, .44], Ly: .15, Lp: 14, La: 10 }], [.22, { y: .78, z: .50, hy: 12, ny: 36, Lt: [.09, 1.16], Ly: .10, Lp: -14, La: -10, Lu: [130, -12], Lv: [36, 0], Lc: .5, Ll: T, Rp: 10, Ra: 10 }], [.285, { Lt: [.06, 1.54], Ly: 0, Rq: 0, Lq: 0, Ro: -142, Lo: -34, Lp: 0, Lu: [84, -30], Lv: [4, 2], Ru: [70, -40], Rv: [20, 10], Ra: -40 }],
      [.34, { y: .50, z: 1.05, ...NGUA, hp: 0, hy: -84, ny: -98, np: 12, nr: -16, dp: 6, Lu: [0, 2], Lv: [0, 4], Lc: 1, Ln: 0, Ll: T, La: -48, Ra: -110, Rp: 0, Ru: [160, 0], Rv: [120, -46], Rn: 1 }], [.46, { y: .48, z: 1.06, ny: -102, np: 14, Lu: [0, 1], Lv: [0, 3] }],
      [.58, { y: .56, Lu: [20, -34], Lv: [-14, 24], Lc: .3, ny: -74, nr: -4, Ru: [100, -40], Rv: [20, 20], Rt: [-.068, .547] }], ...veDoi(.70, 1.54, .58, .74, .90, 1.02)] },
    // CHUONG01: ngồi hẳn về chân sau, hai tay kéo ra sau, rồi cả người phóng thành một đường đẩy hai chưởng
    q_song_chuong: { ten: 'Song chưởng', moi: 1, vao: .24, cham: .37, ra: .62, k: [[0, THU],
      [.14, { Lu: [92, -72], Ru: [92, -72], Lv: [6, 6], Rv: [6, 6], y: .68 }],
      [.24, { y: .56, z: -.20, hp: -6, hy: 48, ny: 58, np: -12, Lu: [158, -30], Lv: [12, 10], Ru: [140, -44], Rv: [12, 14], Ll: T, Rl: T, Ln: .1, Rn: .1, Lc: .9, Rc: .9, Rt: [-.068, .62], Ry: 0, Rp: 0, Lt: [.224, -.254], Lp: 0, Ly: 0 }], [.29, { Rt: [-.068, .86], Ry: .06, Lu: [96, -62], Ru: [96, -62], Lv: [0, 0], Rv: [0, 0] }], [.31, { Lt: [.224, -.254], Ly: 0, Lp: 40 }], [.335, { Lu: [30, -30], Ru: [30, -30], Lv: [0, 4], Rv: [0, 4] }],
      [.37, { y: .58, z: .66, hp: 30, hy: 6, ny: 2, np: 48, nr: 0, dp: 8, Lu: [6, 2], Lv: [-6, 6], Ru: [6, 2], Rv: [-6, 6], Lc: 1, Rc: 1, Ln: 0, Rn: 0, Rt: [-.068, 1.28], Ry: 0, Ra: 14, Lp: 52, La: 14, Lt: [.21, -.06], Ly: 0 }], [.50, { y: .57, z: .70, np: 51, Lu: [5, 2], Ru: [5, 2] }],
      [.66, { Lu: [40, -48], Ru: [34, -44], Lv: [-10, 24], Rv: [-16, 22], Lc: .3, Rc: .3, np: 20, hp: 10 }], ...ve(.733, .62, .84, 1.0, -.06, .66)] },
  };
  // bàn chân tới chỗ trước khi chạm đất 25 ms, không thì vừa đặt vừa trượt
  for (const id in B) for (const c of ['R', 'L']) { const k = B[id].k, them = []; let cao = 0; for (const [t, o] of k) { if (!(c + 'y' in o)) continue; if (cao > 0 && !o[c + 'y'] && o[c + 't']) them.push([t - .025, { [c + 't']: o[c + 't'], [c + 'y']: .035 }]); cao = o[c + 'y']; if (cao > 0 && c === 'R' && !B[id].xoay) o.Ry = cao * 1.6; } for (const x of them) k.splice(k.findIndex(q => q[0] >= x[0]), 0, x); }
  return B;
};
