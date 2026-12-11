// Hành động cho bộ xương xuong2.js. Mỗi khung chỉ ghi phần khác dáng thủ.
// dx,dy: dời hông · than/sp/hd: nghiêng người, lưng, đầu · au,af,aw: bắp tay, cẳng tay (góc tuyệt đối), cổ tay (tay cầm kiếm)
// bu,bf,bw: tay kia · nx,ny,na / xx,xy,xa: cổ chân sau / trước + góc bàn chân · sw: kiếm so với cẳng tay
// gx,gy,gr: dời / xoay cả người · vet: vệt kiếm · nhay: nháy trắng · khi: hào quang
// DUNG: đứng hiên ngang (nghỉ). THE: thủ thế, là nền cho mọi khung đánh. Khung trống {} (hoặc chỉ có gx) = về DUNG.
const DUNG = { hep: 0, mem: 0, nk1: 1, nk2: 1, xk1: 1, xk2: 1, bku: 1, bkf: 1, nt: 0, xt: 0, hg: 0, xoe: 0, ngan: 1, ku: 1, kf: 1, kn: 0, dx: 0, dy: 0, than: 0, sp: 0, hd: -1, au: 108, af: 94, aw: 0, sw: -76, bu: 92, bf: 72, bw: 0,
  nx: 488, ny: 1165, na: 0, xx: 825, xy: 1160, xa: 0, gx: 0, gy: 0, gr: 0, vet: 0, nhay: 0, khi: 0, xoay: .35 };
// hep: khép hai khớp háng lại (đi / chạy nhìn ngang hơn)
DUNG.hep = 0; DUNG.vn = 0; DUNG.hu = 0; DUNG.hai = 0; DUNG.vg = 180; DUNG.vl = 1; DUNG.hh = 0;   // vg: góc đuôi vệt (độ, 180 = ra sau, 90 = xuống), vl: độ dài vệt
      // hh: vệt trải ngang (đưa tay lên đầu mà trông như vung ngang)
DUNG.hu = 0;      // hu: HƯ HOÁ 0..1 — tay + kiếm mờ dần thành vệt (vẽ ở tran_vo_hiep huHoa)        // vn: vai tay xa nhô lên (phản xạ)
const THE = { ...DUNG, dy: 16, sp: 0, hd: -3, au: 102, af: 30, sw: -72, bu: 70, bf: -20, nx: 460, xx: 870, xoay: 0 };
const EM = { thang: t => t, muot: t => t * t * (3 - 2 * t), vao: t => t * t * t, ra: t => 1 - (1 - t) ** 3,
  ve: t => { const u = t - 1; return 1 + 2.1 * u * u * u + 1.1 * u * u; } };   // ve: về chỗ, hơi quá đà rồi lắng

// khung: [thời điểm (giây), {phần khác}, kiểu êm]. 'tron' = đường cong nối liền qua mốc (mặc định cho khung mới).
// Nhịp một đòn: lấy đà → quất (đoạn ngắn nhất) → theo đà (tay đi TIẾP cùng chiều) → giữ → thu.
const DONG = {
  chem: { ten: 'Chém vòng', k: [[0, {}],
    [.17, { au: 196, af: 160, sw: 62, sp: -10, hd: 8, dx: -48, dy: 24, xoay: -1, bu: 30, bf: -20, xx: 885, xy: 1128, xa: -12, nx: 470 }, 'tron'],
    [.26, { au: 62, af: 36, sw: -6, sp: 13, hd: -7, dx: 55, dy: 38, xoay: 0.45, bu: 85, bf: -15, xx: 962, nx: 470, gx: 62, vet: 1 }, 'tron'],
    [.34, { au: 20, af: -4, sw: -34, sp: 20, hd: -13, dx: 78, dy: 31, xoay: 0.9, bu: 110, bf: -8, xx: 962, nx: 470, gx: 84, vet: 1 }, 'tron'],
    [.48, { au: 8, af: -20, sw: -46, sp: 22, hd: -15, dx: 82, dy: 32, xoay: 0.9, bu: 116, bf: -2, xx: 962, nx: 470, gx: 92 }, 'tron'],
    [.9, {}, 'tron']] },
  bo: { ten: 'Bổ xuống', k: [[0, {}],
    [.2, { au: -72, af: -104, sw: -18, bu: -10, bf: -66, sp: -8, hd: 7, dy: 25, dx: -22, xoay: -0.5 }, 'tron'],
    [.28, { au: -96, af: -134, sw: -22, bu: -30, bf: -90, sp: -13, hd: 11, dy: 1, dx: -30, xoay: -0.8, xx: 900, xy: 1120, xa: -14 }, 'tron'],
    [.37, { au: 18, af: 8, sw: 6, bu: 62, bf: -8, sp: 24, hd: -15, dy: 52, dx: 62, xoay: 0.4, xx: 948, gx: 66, vet: 1 }, 'tron'],
    [.45, { au: 56, af: 54, sw: 20, bu: 102, bf: 8, sp: 33, hd: -21, dy: 86, dx: 76, xoay: 0.6, xx: 948, gx: 76, vet: 1 }, 'tron'],
    [.62, { au: 63, af: 60, sw: 25, bu: 108, bf: 12, sp: 34, hd: -22, dy: 90, dx: 76, xoay: 0.6, xx: 948, gx: 78 }, 'tron'],
    [1.1, {}, 'tron']] },
  dam_kiem: { ten: 'Đâm thẳng', k: [[0, {}],
    [.18, { au: 160, af: 10, sw: -10, sp: -7, hd: 5, dx: -62, dy: 51, xoay: -1, bu: 30, bf: -18 }, 'tron'],
    [.27, { au: 12, af: 8, sw: 0, sp: 19, hd: -12, dx: 118, dy: 69, xoay: 0.7, nx: 440, xx: 1062, bu: 100, bf: -6, gx: 128, vet: 1 }, 'tron'],
    [.34, { au: 6, af: 6, sw: 0, sp: 24, hd: -16, dx: 142, dy: 89, xoay: 0.9, nx: 434, xx: 1080, bu: 116, bf: 0, gx: 158, vet: 0.6 }, 'tron'],
    [.54, { au: 8, af: 8, sw: 0, sp: 22, hd: -14, dx: 138, dy: 86, xoay: 0.8, nx: 434, xx: 1080, bu: 118, bf: 2, gx: 164 }, 'tron'],
    [.98, {}, 'tron']] },
  phi_than: { ten: 'Phi thân trảm', k: [[0, {}],
    [.2, { dy: 137, sp: 20, hd: -10, au: 128, af: 112, sw: 46, bu: 118, bf: 62 }, 'tron'],
    [.4, { dy: 36, gy: -285, gx: 130, au: -58, af: -92, sw: -26, bu: 0, bf: -55, sp: -9, hd: 6, xoay: -0.6, nx: 540, ny: 1020, na: 32, xx: 826, xy: 985, xa: 8 }, 'tron'],
    [.52, { dy: 24, gy: -335, gx: 215, au: -108, af: -148, sw: -30, bu: -22, bf: -80, sp: -17, hd: 12, xoay: -1, nx: 580, ny: 995, na: 42, xx: 800, xy: 955, xa: 16 }, 'tron'],
    [.63, { dy: 22, gy: -185, gx: 305, au: 12, af: 0, sw: 14, sp: 24, hd: -14, xoay: 0.5, bu: 88, bf: 0, nx: 480, ny: 1045, na: 40, xx: 880, xy: 1075, vet: 1 }, 'tron'],
    [.72, { dy: 146, gy: 0, gx: 345, au: 62, af: 58, sw: 18, sp: 33, hd: -20, xoay: 0.8, bu: 112, bf: 16, xx: 932, vet: 1 }, 'tron'],
    [.82, { dy: 176, gx: 352, au: 76, af: 74, sw: 18, sp: 37, hd: -23, xoay: 0.8, bu: 116, bf: 22, xx: 932 }, 'tron'],
    [1.12, { dy: 131, gx: 352, au: 72, af: 66, sw: 16, sp: 28, hd: -17, bu: 100, bf: 28, xx: 932 }, 'tron'],
    [1.6, { gx: 0 }, 'tron']] },
  quyen: { ten: 'Song quyền', tay_khong: true, k: [[0, {}],
    [.14, { xoay: -0.8, au: 150, af: 2, sp: -5, dx: -34, bu: 30, bf: -30, dy: 29 }, 'tron'],
    [.22, { xoay: 0.6, au: 4, af: -3, sp: 18, hd: -11, dx: 86, dy: 39, xx: 950, bu: 112, bf: -10, gx: 58 }, 'tron'],
    [.27, { xoay: 0.8, au: -3, af: -6, sp: 21, hd: -13, dx: 96, dy: 44, xx: 950, bu: 118, bf: -8, gx: 66 }, 'tron'],
    [.38, { xoay: -0.4, au: 96, af: -36, sp: 8, hd: -5, dx: 46, dy: 29, xx: 950, bu: 118, bf: 0, gx: 74 }, 'tron'],
    [.47, { xoay: -0.8, bu: 8, bf: 0, au: 122, af: -18, sp: 21, hd: -12, dx: 108, dy: 51, xx: 950, gx: 98 }, 'tron'],
    [.54, { xoay: -1, bu: -2, bf: -5, au: 128, af: -12, sp: 24, hd: -14, dx: 118, dy: 56, xx: 950, gx: 106 }, 'tron'],
    [.74, { au: 80, af: -30, bu: 46, bf: -36, sp: 4, dx: 40, dy: 19, gx: 100 }, 'tron'],
    [1.15, {}, 'tron']] },
  cuoc: { ten: 'Đá tạt', tay_khong: true, k: [[0, {}],
    [.12, { dx: 40, dy: 22, sp: 8, au: 92, af: -24, bu: 52, bf: -34 }, 'tron'],
    [.24, { dx: 72, dy: 6, sp: -8, hd: 3, nx: 660, ny: 930, na: 52, xx: 790, au: 108, af: 10, bu: 38, bf: -30 }, 'tron'],
    [.33, { dx: 92, dy: -2, sp: -27, hd: 15, nx: 1234, ny: 630, na: -40, xx: 780, au: 146, af: 128, bu: 24, bf: -4, gx: 38 }, 'tron'],
    [.4, { dx: 96, dy: -4, sp: -33, hd: 19, nx: 1236, ny: 565, na: -52, xx: 780, au: 158, af: 146, bu: 16, bf: 6, gx: 48 }, 'tron'],
    [.58, { dx: 70, dy: 6, sp: -10, hd: 6, nx: 700, ny: 905, na: 46, xx: 785, au: 112, af: 30, bu: 40, bf: -28, gx: 48 }, 'tron'],
    [.76, { dx: 12, dy: 18, sp: 6, au: 94, af: -16, bu: 52, bf: -30, gx: 24 }, 'tron'],
    [1.15, {}, 'tron']] },
  do_: { ten: 'Đỡ', k: [[0, {}],
    [.18, { au: 48, af: -34, sw: -56, bu: 32, bf: -48, sp: -5, hd: 3, dx: -26, dy: 26, xoay: -0.5 }, 'tron'],
    [.25, { au: 56, af: -30, sw: -54, bu: 40, bf: -40, sp: -16, hd: 9, dx: -66, dy: 65, xoay: -0.9, gx: -55, nhay: 0.35 }, 'tron'],
    [.36, { au: 52, af: -38, sw: -58, bu: 34, bf: -50, sp: -12, hd: 6, dx: -58, dy: 66, xoay: -0.7, gx: -82 }, 'tron'],
    [.66, { au: 46, af: -36, sw: -58, bu: 30, bf: -50, sp: -6, hd: 3, dx: -34, dy: 45, xoay: -0.5, gx: -90 }, 'tron'],
    [1.15, {}, 'tron']] },
  ne: { ten: 'Né lùi', mo_anh: true, k: [[0, {}],
    [.13, { dy: 112, sp: 15, hd: -8, au: 96, af: 50, bu: 76, bf: 20 }, 'tron'],
    [.3, { gx: -270, gy: -118, dy: 40, sp: -17, hd: 11, nx: 520, ny: 1060, na: 20, xx: 830, xy: 1070, xa: 25, au: 134, af: 44, bu: 28, bf: -52 }, 'tron'],
    [.47, { gx: -405, gy: 0, dy: 77, sp: 8, hd: -4, au: 118, af: 40, bu: 46, bf: -34 }, 'tron'],
    [.6, { gx: -420, dy: 117, sp: 18, hd: -10, au: 100, af: 30, bu: 62, bf: -16 }, 'tron'],
    [.82, { gx: -420 }, 'tron'],
    [1.25, { gx: 0 }, 'tron']] },
  trung: { ten: 'Trúng đòn', k: [[0, {}],
    [.07, { sp: -24, hd: -22, dx: -66, au: 132, af: 70, sw: -20, bu: 82, bf: 8, gx: -46, nhay: 1, xx: 870, dy: 43 }, 'ra'],
    [.19, { sp: -31, hd: -12, dx: -84, dy: 61, au: 154, af: 124, sw: -6, bu: 124, bf: 68, gx: -104, xx: 870 }, 'tron'],
    [.42, { sp: 19, hd: 11, dx: -30, dy: 64, au: 94, af: 78, bu: 84, bf: 58, gx: -122 }, 'tron'],
    [.62, { sp: 8, hd: -2, dx: -20, dy: 24, au: 100, af: 52, bu: 66, bf: 20, gx: -122 }, 'tron'],
    [1.05, { gx: 0 }, 'tron']] },
  nga: { ten: 'Gục ngã', giu: true, k: [[0, {}],
    [.1, { sp: -24, hd: -18, au: 150, af: 110, bu: 110, bf: 40, dx: -60, nhay: 1, gx: -40 }, 'ra'],
    [.55, { sp: 20, hd: 22, dx: -20, dy: 190, au: 95, af: 85, sw: 10, bu: 90, bf: 80, gx: -80, nhay: 0 }, 'muot'],
    [1.15, { sp: -4, hd: -8, dx: 0, dy: 4, gr: -88, gy: -158, gx: -80, au: 100, af: 92, sw: 0, bu: 84, bf: 56, nx: 486, xx: 535, xy: 1163, xa: -6 }, 'vao'],
    [1.28, { sp: -4, dy: 4, gr: -83, gy: -192, gx: -100, au: 95, af: 84, sw: 0, bu: 70, bf: 40, nx: 486, xx: 535, xy: 1163, xa: -6 }, 'ra'],
    [1.45, { sp: -4, hd: -6, dy: 4, gr: -90, gy: -158, gx: -105, au: 100, af: 91, sw: 0, bu: 101, bf: 86, nx: 486, xx: 535, xy: 1163, xa: -6 }, 'vao'],
    [2.6, { sp: -4, hd: -6, dy: 4, gr: -90, gy: -158, gx: -105, au: 100, af: 91, sw: 0, bu: 101, bf: 86, nx: 486, xx: 535, xy: 1163, xa: -6 }]] },
  van_khi: { ten: 'Vận khí', k: [[0, {}],
    [.4, { dy: 70, sp: 2, au: 120, af: 25, bu: 102, bf: -6, nx: 420, xx: 920, khi: 0.6 }, 'muot'],
    [1.0, { dy: 80, sp: -3, hd: 4, au: 125, af: 20, bu: 108, bf: -10, nx: 420, xx: 920, khi: 1 }, 'muot'],
    [1.2, { dy: 12, sp: -10, hd: 8, au: -45, af: -75, bu: 112, bf: 40, khi: 1.4, nhay: 0.5 }, 'vao'],
    [1.55, { dy: 12, sp: -8, au: -45, af: -75, bu: 112, bf: 40, khi: 0.5 }, 'ra'],
    [2.0, {}, 've']] },
};
// góc nhìn ngang: dời mốc chân / hông một lượt (xuong2n/cau_hinh.js)
const B_ = window.CH ? CH.di : { giuaN: 645, giuaX: 675, sanN: 1165, sanX: 1160, hep: 28, dy: 0 };
if (window.CH) for (const o of [DUNG, THE, ...Object.values(DONG).flatMap(d => d.k.map(k => k[1]))])
  for (const q in CH.doi) if (q in o) o[q] += CH.doi[q];
if (window.CH) {
  Object.assign(DUNG, CH.dung); Object.assign(THE, CH.the);
  for (const [n, k] of Object.entries(CH.nga_sau)) for (const [, o] of DONG[n].k) if (o.sp < 0) o.sp *= k;
  for (const [, o] of DONG.nga.k) if (o.gr < -80) Object.assign(o, CH.nam, o.gr > -85 ? { gy: CH.nam.gy - 34 } : {});     // mốc nảy lên giữ độ nảy
}
// Thử theo hình người dùng vẽ (2026-12-08): đỡ dựng kiếm, tay kia đưa hờ đỡ lưỡi; quét kiếm qua trục sâu (ngan: lưỡi co ngắn giữa đường).
if (window.CH) {
  const N = { bu: 105, bf: 54 };                                            // tay tự do lúc thủ thế
  // --- đỡ theo hình vẽ thứ hai: thủ = kiếm dựng xa trước mặt, tay sau đưa hờ; trúng đòn = kiếm lui, tay sau đưa lên đỡ lưỡi (hai tay)
  const THU = { au: 60, af: -18, sw: -78, bu: 104, bf: -44 };
  const CHEO = { au: 58, af: -22, sw: -100, bu: 54, bf: -82, sp: 2, hd: -6, dx: -30, dy: 20 };
  const do2 = (ten, thu, ...sau) => ({ ten, cham: .6, k: [[0, N], [.18, thu, 'tron'], [.52, thu, 'tron'], ...sau.map(([t, o]) => [t, o, 'tron'])] });
  // số 7 "nghiêng kiếm gạt trượt", hạ thế (người dùng 2026-12-09): chân rộng, trọng tâm thấp như E1
  const HA = { nx: 370, ny: 1127, na: 35, nt: -35, xx: 905, hg: -24 };
  const ha = (o, dy, them) => ({ ...o, ...HA, dy, ...them });
  DONG.do5 = do2('Gạt kiếm (số 7)', ha(THU, 62, { dx: 20 }), [.62, ha(CHEO, 80, { dx: -14, gx: -25, nhay: .35 })],
    [.8, ha(CHEO, 88, { au: 70, sw: -116, bu: 64, dx: -40, gx: -34 })], [1.05, ha(CHEO, 84, { au: 74, sw: -118, bu: 80, bf: -60, gx: -34 })],
    [1.35, ha(THU, 62, { gx: -20 })], [1.7, { ...N, gx: 0 }]);
  // PHẢN CÔNG gắn với số 7: gạt trượt đòn địch (chạm .2) → thu thấp → đâm trả (trúng .57). Đề xuất, chờ duyệt.
  DONG.phan_cong = { ten: 'Tá Lực Phản Kích', tien: true, cham: [.2, .57], k: [[0, {}],
    [.12, ha(THU, 66, { dx: 20, gx: 0 }), 'tron'], [.2, ha(CHEO, 82, { dx: -14, gx: -20, nhay: .35 }), 'tron'],
    [.34, ha(CHEO, 90, { au: 70, sw: -116, bu: 64, dx: -40, gx: -30 }), 'tron'],
    [.46, { au: 160, af: 10, sw: -10, bu: 30, bf: -18, sp: -5, hd: 5, dx: -80, dy: 160, nx: 300, ny: 1126, na: 80, nk1: .85, nk2: 1.12, xx: 860, gx: -30 }, 'tron'],
    [.57, { au: 12, af: 8, sw: 0, bu: 100, bf: -6, sp: 19, hd: -12, dx: 150, dy: 110, nx: 310, ny: 1040, na: 80, xx: 1000, gx: 150, vet: 1 }, 'tron'],
    [.66, { au: 6, af: 6, sw: 0, bu: 116, bf: 0, sp: 24, hd: -16, dx: 170, dy: 95, nx: 400, ny: 1090, na: 58, xx: 1020, gx: 188, vet: .6 }, 'tron'],
    [.9, { au: 8, af: 8, sw: 0, bu: 118, bf: 2, sp: 22, hd: -14, dx: 150, dy: 90, nx: 416, ny: 1108, na: 47, xx: 1020, gx: 195 }, 'tron'],
    [1.3, { gx: 190 }, 'tron']] };
  // --- hình vẽ thứ ba: tấn thấp, chân rộng, tay kiếm vươn xa, tay sau xoè bàn; trúng đòn kiếm ngả về vừa chạm bàn tay, không lùi quá
  const E_THU = { au: 34, af: 26, sw: -116, bu: 84, bf: -48, bw: -24, xoe: 1, hg: -24, nx: 370, xx: 905, dy: 50, dx: 25, sp: 7, hd: -10 };
  const E_CHAM = { ...E_THU, au: 44, af: 20, sw: -120, bu: 76, bf: -36, bw: -48, dx: -5, dy: 62, sp: 2, hd: -6 };
  const E_DAY = { ...E_THU, au: 26, af: 24, sw: -106, bu: 46, bf: -34, bw: -44, dx: 45, dy: 46, sp: 11, hd: -14 };
  const doE = (ten, rong, ...sau) => {
    const o = q => ({ ...q, ...rong });
    const buocN = { ...N, nx: 425, ny: THE.ny - 34 }, buocX = { ...o(E_THU), xx: 860, xy: THE.xy - 30 };      // nhấc từng chân để vào tấn
    return { ten, cham: .66, k: [[0, N], [.09, buocN, 'tron'], [.16, buocX, 'tron'], [.24, o(E_THU), 'tron'], [.58, o(E_THU), 'tron'],
      ...sau.map(([t, q]) => [t, o(q), 'tron'])] };
  };
  const ve_ = t => [[t, E_THU], [t + .12, { ...E_THU, nx: 425, ny: THE.ny - 30, dy: 20 }], [t + .24, { ...N, xx: 860, xy: THE.xy - 26 }], [t + .38, N]];
  Object.assign(DONG, {
    e1: doE('E1. Tấn thấp, kiếm chạm tay', {}, [.68, { ...E_CHAM, gx: -24 }], [.8, { ...E_CHAM, dx: -12, gx: -32 }], [1.05, { ...E_CHAM, gx: -34 }], ...ve_(1.35).map(([t, q]) => [t, { ...q, gx: 0 }])),
  });
  DONG.do_.cham = .24;
  // [giây, bắp, cẳng, cổ tay, độ dài lưỡi] — hướng lưỡi = cẳng + cổ tay: 90° (chúc xuống) → 0° (chĩa trước)
  const TAY = [[1, 1], [1, 1], [.85, .75], [.7, .55], [.8, .7], [1, 1], [1, 1], [1, 1]];     // độ dài bắp, cẳng của bản co cả tay
  const Q = [[0, 108, 102, -12, .95], [.3, 108, 102, -12, .95], [.42, 98, 93, -12, .68], [.52, 84, 78, -15, .5], [.62, 62, 50, -17, .65], [.74, 34, 14, -14, 1], [1.15, 34, 14, -14, 1], [1.6, 108, 102, -12, .95]];
  for (const [ten, chu, z, tay] of [['quet_phang', 'Xoay phẳng (không co)', false, false], ['quet_z', 'Chỉ co lưỡi kiếm', true, false], ['quet_zt', 'Co cả cánh tay và kiếm', true, true]])
    DONG[ten] = { ten: chu, k: Q.map(([t, au, af, sw, ngan], i) => [t, { au, af, sw, ngan: z ? ngan : 1, ku: tay ? TAY[i][0] : 1, kf: tay ? TAY[i][1] : 1, bu: 82 + (108 - au) * .45, bf: 40 + (108 - au) * .55 }, 'tron']) };
}
// Nhìn ngang, quay phải: chân đứng TRƯỚC là 'cx' (vẽ đè lên 'cg'), đúng như các mốc ở trên đã viết.
// Riêng lúc nằm phải đổi chỗ hai chân: chân co là chân phía trong, tức chân bị che ('cg').
if (window.CH) {
  const xong = new Set();
  for (const o of [DUNG, THE, ...Object.values(DONG).flatMap(d => d.k.map(k => k[1]))]) {
    if (xong.has(o) || !(o.gr < -80)) continue;
    xong.add(o);
    for (const [a, b] of [['nx', 'xx'], ['ny', 'xy'], ['na', 'xa'], ['nt', 'xt'], ['nk1', 'xk1'], ['nk2', 'xk2']]) {
      const u = o[a], v = o[b];
      if (v === undefined) delete o[a]; else o[a] = v;
      if (u === undefined) delete o[b]; else o[b] = u;
    }
  }
}
const TD_ = window.CH ? CH.di.thanDi : [4, 3, -3];
const T_ = window.CH ? CH.di.tayChay : [70, 55, 0, 55], D_ = window.CH ? CH.di.tayDi : [85, 24, 62, 30];
const TEN = { tho: 'Đứng', thu: 'Thủ thế', di: 'Đi', chay: 'Chạy' };
const LAP = { tho: 3.6, thu: 2.8, di: 1.15, chay: .62 };       // chu kỳ (giây)

const CHAN = new Set(['nx', 'ny', 'xx', 'xy', 'gx', 'gy', 'gr']);        // không cho quá đà (tránh trượt chân)
function laiKhung(a, b, t) { const r = {}, k1 = Math.min(1, t); for (const k in DUNG) r[k] = a[k] + (b[k] - a[k]) * (CHAN.has(k) ? k1 : t); return r; }
// đường cong Hermite đơn điệu qua mốc i-1 → i: vận tốc liền nhau, không vọt quá mốc, chỉ dừng ở chỗ đổi chiều
function cong(k, i, t, vong) {
  // vong: chuyển động lặp (mốc cuối = mốc đầu), mốc lân cận lấy vòng quanh chu kỳ và không dừng ở chỗ đổi chiều
  const n = k.length, m = n - 1, chu = k[m][0];
  const T = j => vong ? k[(j % m + m) % m][0] + chu * Math.floor(j / m) : k[j][0], P = j => khoa(k[vong ? (j % m + m) % m : kep(j, 0, n - 1)][1]);
  const a = P(i - 1), b = P(i), a0 = P(i - 2), b1 = P(i + 1), h = T(i) - T(i - 1), u = (t - T(i - 1)) / h;
  const doc = (v0, v1, v2, h0, h1) => {
    if (!h0 || !h1) return 0;
    if (vong) return (v2 - v0) / (h0 + h1);
    const s0 = (v1 - v0) / h0, s1 = (v2 - v1) / h1;
    if (s0 * s1 <= 0) return 0;
    return Math.sign(s0) * Math.min(Math.abs(s0 + s1) / 2, 3 * Math.abs(s0), 3 * Math.abs(s1));
  };
  const r = {}, u2 = u * u, u3 = u2 * u;
  for (const q in DUNG) {
    const m0 = doc(a0[q], a[q], b[q], vong || i > 1 ? T(i - 1) - T(i - 2) : 0, h), m1 = doc(a[q], b[q], b1[q], h, vong || i < n - 1 ? T(i + 1) - T(i) : 0);
    r[q] = (2 * u3 - 3 * u2 + 1) * a[q] + (u3 - 2 * u2 + u) * h * m0 + (-2 * u3 + 3 * u2) * b[q] + (u3 - u2) * h * m1;
  }
  return r;
}
const khoa = o => Object.keys(o).every(k => k === 'gx') ? { ...DUNG, ...o } : { ...THE, ...o };

// loạt di chuyển của bản ngang (tham số ở xuong2n/di_chuyen.js)
const LOAT = (window.CH && CH.loat) || {};
for (const [k, M] of Object.entries(LOAT)) { LAP[k] = M.T; TEN[k] = M.ten; }
function diChuyen(M, t) {
  let u = (t / M.T) % 1; if (M.lui) u = (1 - u) % 1;                  // đi lùi = chạy ngược thời gian
  const sm = v => EM.muot(kep(v, 0, 1)), chong = M.chong;
  const chan = (v, giua) => {
    v = (v % 1 + 1) % 1;
    if (v < chong) {                                                    // chống đất: đáp gót, lăn, kiễng
      const q = v / chong, go = M.go || .72, kien = sm((q - go) / (1 - go));
      return [giua + M.buoc * (.5 - q), 1148 - M.got * kien, q < .2 ? -M.gotX * (1 - sm(q / .2)) : M.mui * kien];
    }
    const w = (v - chong) / (1 - chong), m = -(1 - chong) / chong * (M.da || 1), w2 = w * w, w3 = w2 * w;
    const x = -.5 * (2 * w3 - 3 * w2 + 1) + .5 * (-2 * w3 + 3 * w2) + m * (w3 - 2 * w2 + w) + m * (w3 - w2);
    return [giua + M.buoc * x, 1148 - M.got * (1 - sm((w - .4) / .6)) - M.nang * Math.sin(Math.PI * w ** (M.som || 1)) ** 2, M.mui - (M.mui + M.gotX) * sm(w)];
  };
  const k = M.kieng || 0;                                             // đi nhón: cổ chân cao, mũi chúc suốt chu kỳ
  const [nx, ny0, na0] = chan(u, M.giuaN || 645), [xx, xy0, xa0] = chan(u + (M.lech || .5), M.giuaX || 645);
  const f2 = (u * 2) % 1, hai = 2 * M.chong;                           // lúc không chân nào chạm đất: cả người bổng lên
  const bong = M.cao && f2 > hai ? M.cao * Math.sin(Math.PI * (f2 - hai) / (1 - hai)) : 0;
  const ny = ny0 - k - bong, xy = xy0 - k - bong, na = na0 + .8 * k, xa = xa0 + .8 * k;
  const s = f => Math.cos((u - f - .04) * 2 * Math.PI), nhip = Math.cos((u - (M.bay ? M.chong / 2 : 0)) * 4 * Math.PI);
  return { ...(M.thu ? THE : DUNG), mem: M.mem || 0, nx, ny, na, xx, xy, xa, hep: 0, dx: M.dx, dy: M.dy[0] + M.dy[1] * nhip - bong,
    than: M.than, sp: M.sp + .8 * nhip, hd: M.hd, xoay: M.xoay * s(0),
    au: M.kiem[0] + M.kiem[1] * s(0), af: M.kiem[2] + M.kiem[3] * s(.08), sw: M.sw,
    bu: M.xa[0] - M.xa[1] * s(0), bf: M.xa[2] - M.xa[3] * s(.1) };
}

// XOAY VÒNG quanh trục thân (D.xoayVong = [từ giây, tới giây, số vòng]): đổi mặt theo pha phải → trước → trái → sau.
// Mặt ngang thì chỉ bóp / lật (ghi p.nen); mặt trước / sau trả về { ten, rong } để vẽ bằng NV.veMat. Dùng chung mọi trang.
const XOAY_NHIN = { c: 1, s: 0 };      // hướng người lúc xoay kiểu xoay_tay (xuong2.js veMat 'tt:')
let NV_3Q = true;       // dùng hình 3/4 (nếu có) cho chiêu xoay
function xoayMat(ten, t, p) {
  const doan = DONG[ten] && DONG[ten].doan;                 // combo (xuong2n/combo.js): đoạn xoay lấy hình theo đòn gốc
  if (doan) { const d = doan.find(d_ => d_.id && t >= d_.tu && t <= d_.den); return d ? xoayMat(d.id, t - d.tu + d.a, p) : null; }
  const de = DONG[ten] && DONG[ten].de;                     // [từ giây, tới giây, số khung]: chuỗi khung ghi đè (xuong2.js DE)
  if (de && t >= de[0] && t < de[1]) return { ten: 'de:' + ten, rong: 1, khung: Math.floor((t - de[0]) / (de[1] - de[0]) * de[2]), w: de[3] ? 1 : Math.min(1, (t - de[0]) / .05, (de[1] - t) / .05) };
  const xv = DONG[ten] && DONG[ten].xoayVong;
  if (!xv || t <= xv[0] || t >= xv[1]) return null;
  const g = Math.pow((t - xv[0]) / (xv[1] - xv[0]), xv[3] || 1) * xv[2] * 2 * Math.PI, c = Math.cos(g), s = Math.sin(g);   // xv[3] > 1: xoay tăng tốc dần
  if (DONG[ten].xoay_tay) {      // XOAY LẤY ĐÀ: thân + đầu lấy từ hình (cắt tay), tay + kiếm + chân vẫn là xương theo đúng dáng
    const a = ((Math.atan2(s, c) * 180 / Math.PI) + 360) % 360, nua = a > 180 ? 360 - a : a;
    if (nua < 40 || nua >= 140) { p.nen = Math.sign(c) * Math.max(.75, Math.abs(c)); return null; }
    p.nen = 1; XOAY_NHIN.c = c; XOAY_NHIN.s = s;
    if (nua >= 67.5 && nua < 112.5) return { ten: 'tt:' + (s < 0 ? 'sau' : 'truoc'), rong: 1 };
    return { ten: 'tt:' + (s < 0 ? 'ba_phan_sau' : 'ba_phan'), rong: c > 0 ? -1 : 1 };
  }
  const chan = !!DONG[ten].xoay_di;        // vừa đi vừa xoay: chân vẫn là bộ xương (bóp ngang theo góc), thân trên lấy từ hình
  if (!NV_3Q) {
    if (Math.abs(c) >= Math.abs(s)) { p.nen = Math.sign(c) * Math.max(.72, Math.abs(c)); return null; }
    return { ten: s > 0 ? 'truoc' : 'sau', rong: Math.max(.8, Math.abs(s)), chan };
  }
  // tám cung 45°: ngang (phải / trái) - 3/4 trước - chính diện - 3/4 trước - ngang - 3/4 sau - lưng - 3/4 sau. Hình 3/4 vẽ người quay sang trái màn hình: nửa bên phải thì lật gương.
  const a = ((Math.atan2(s, c) * 180 / Math.PI) + 360) % 360, nua = a > 180 ? 360 - a : a;        // nua: 0 = nhìn phải, 180 = nhìn trái
  if (nua < 22.5 || nua >= 157.5) { p.nen = Math.sign(c) * Math.max(.72, Math.abs(c)); return null; }
  p.nen = Math.max(.6, Math.abs(c));
  const sau = s < 0;
  if (nua >= 67.5 && nua < 112.5) return { ten: sau ? 'sau' : 'truoc', rong: 1, chan };
  return { ten: sau ? 'ba_phan_sau' : 'ba_phan', rong: c > 0 ? -1 : 1, chan };
}
// VỪA DI CHUYỂN VỪA ĐÁNH: chân + hông lấy của đi / chạy, hai tay + kiếm lấy của đòn, lưng + đầu cộng cả hai.
// Chỉ đòn có dấu diDuoc mới ghép được (bảng DI_DUOC cuối file); đòn lực ở chân thì phải đứng đánh.
const THAN_TREN = ['au', 'af', 'aw', 'sw', 'bu', 'bf', 'bw', 'ku', 'kf', 'bku', 'bkf', 'ngan', 'xoay', 'kn', 'xoe', 'vn'];
function diDanh(G, t) {
  const [di, don] = G.ghep, T = G.k[G.k.length - 1][0], u = (t % T + T) % T;
  const p = { ...tuThe(di, t) }, dai = DONG[don].k[DONG[don].k.length - 1][0], s = u - G.luc;
  p.vet = 0;
  if (s <= 0 || s >= dai) return p;
  const q = tuThe(don, s), w = EM.muot(kep(Math.min(s / .1, (dai - s) / .22), 0, 1));        // vào đòn nhanh, thu về từ từ
  for (const k of THAN_TREN) if (k in q) {
    let d = q[k] - p[k]; if (GOC.has(k)) d = ((d + 180) % 360 + 360) % 360 - 180;
    p[k] += d * w;
  }
  p.sp += (q.sp - DUNG.sp) * w; p.hd += (q.hd - DUNG.hd) * w; p.vet = q.vet * w; p.nhay = q.nhay;
  return p;
}
// trả về tư thế của hành động `ten` ở giây t
function tuThe(ten, t) {
  let p = dang(ten, t);
  const D = window.CH && CH.doi_trong, R = DONG[ten] && DONG[ten].run;      // run: [từ, đến] người run dần khi gồng lực
  if (R && t > R[0] && t < R[1] - .05) {
    const m = Math.min(1, (t - R[0]) / (R[1] - R[0])) ** 1.5, s = Math.sin(t * 97), s2 = Math.sin(t * 71 + 1);
    p = { ...p, au: p.au + 1.5 * m * s, af: p.af + 2.2 * m * s2, dx: p.dx + 3 * m * s2, dy: p.dy + 3.5 * m * s };
  }
  if (D && D.dong.includes(ten)) {
    // tay tự do chỉ PHẢN XẠ theo tay kiếm: đối xứng qua thân, chậm một nhịp, biên độ nhỏ.
    // truoc: tay kiếm vươn trước → tay này ra sau; cao: kiếm giơ cao → tay này buông thõng; chem: kiếm bổ xuống → vai nhô lên
    let truoc = 0, sau = 0, cao = 0, chem = 0;
    for (const tre of D.tre) {
      const q = dang(ten, Math.max(0, t - tre));
      const x = Math.cos(rad(q.au)) * .48 + Math.cos(rad(q.af)) * .52, y = -(Math.sin(rad(q.au)) * .48 + Math.sin(rad(q.af)) * .52);
      truoc += kep(x / .8, 0, 1); sau += kep(-x / .6, 0, 1); cao += kep(y, 0, 1); chem += kep(-y * 1.4, 0, 1) * kep(x * 1.6, 0, 1);
    }
    truoc /= D.tre.length; sau /= D.tre.length; cao /= D.tre.length; chem /= D.tre.length;
    p.bu = D.giu[0] + D.truoc[0] * truoc + D.sau[0] * sau + D.cao[0] * cao + D.chem[0] * chem;
    p.bf = D.giu[1] + D.truoc[1] * truoc + D.sau[1] * sau + D.cao[1] * cao + D.chem[1] * chem;
    p.vn = D.vai * chem;
  }
  return p;
}
// VỊ TRÍ (gx) của vòng lặp: mốc cuối đặt khác mốc đầu thì mỗi vòng đi đúng quãng đó; bằng nhau (đi tại chỗ) thì đi đều theo D.cuon.
const quangVong = D => D && D.k ? (D.k[D.k.length - 1][1].gx || 0) - (D.k[0][1].gx || 0) : 0;
const tocVong = D => !D || !D.lap ? 0 : quangVong(D) ? quangVong(D) / D.k[D.k.length - 1][0] : D.cuon || 0;
function dang(ten, t) {
  if (DONG[ten] && DONG[ten].ghep) return diDanh(DONG[ten], t);
  if (DONG[ten] && DONG[ten].lap) { const T = DONG[ten].k[DONG[ten].k.length - 1][0]; return tai(ten, (t % T + T) % T); }
  if (ten === 'tho' || ten === 'thu') {
    const G = ten === 'tho' ? DUNG : THE, w = t / LAP[ten] * 2 * Math.PI;
    const s = Math.sin(w), c = Math.sin(w - .9), m = Math.sin(w / 2);
    return { ...G, dx: G.dx + 6 * m, dy: G.dy + (ten === 'tho' ? 1.2 : 5) * (1 - s), sp: G.sp - 1.3 * c, hd: G.hd + 1.1 * Math.sin(w - 1.8),
      xoay: G.xoay + .22 * s, au: G.au + 2.5 * c, af: G.af + 3 * Math.sin(w - 1.5), sw: G.sw + 3 * Math.sin(w - 2.2), bu: G.bu + 2.5 * s, bf: G.bf + 3.5 * c };
  }
  if (LOAT[ten]) return diChuyen(LOAT[ten], t);
  if (ten === 'di' || ten === 'chay') {
    const nhanh = ten === 'chay', u = t / LAP[ten] % 1, buoc = nhanh ? 430 : (window.CH ? CH.di.buocDi : 270), nang = nhanh ? 190 : 32, chong = nhanh ? .42 : .6;
    const chanO = (v, giua, san) => {                 // chống đất: trôi đều ra sau; đưa chân: vòng lên về trước
      v = (v % 1 + 1) % 1;
      if (!nhanh) {                                   // đi: gót chạm trước, lăn bàn chân, kiễng rồi đưa đi; đáp đất không có vận tốc dọc
        const sm = EM.muot;
        if (v < chong) {
          const q = v / chong, kien = sm(kep((q - .72) / .28, 0, 1));
          return [giua + buoc * (.5 - q), san - 22 * kien, q < .2 ? -9 * (1 - sm(q / .2)) : 16 * kien];
        }
        const w = (v - chong) / (1 - chong), m = -(1 - chong) / chong, w2 = w * w, w3 = w2 * w;     // m: nối liền vận tốc với đoạn chống đất
        const x = -.5 * (2 * w3 - 3 * w2 + 1) + .5 * (-2 * w3 + 3 * w2) + m * (w3 - 2 * w2 + w) + m * (w3 - w2);
        return [giua + buoc * x, san - 22 * (1 - sm(kep((w - .4) / .6, 0, 1))) - nang * Math.sin(Math.PI * w) ** 2, 16 - 25 * sm(w)];
      }
      if (v < chong) return [giua + buoc * (.5 - v / chong), san, 0];
      const w = (v - chong) / (1 - chong);
      return [giua + buoc * (-.5 + EM.muot(w)), san - nang * Math.sin(Math.PI * w), 60 * Math.sin(Math.PI * w * (w < .5 ? 1 : .8))];
    };
    const [nx, ny, na] = chanO(u, B_.giuaN, B_.sanN), [xx, xy, xa] = chanO(u + .5, B_.giuaX, B_.sanX);
    const s = f => Math.sin((u - f) * 2 * Math.PI), nhip = Math.cos(u * 4 * Math.PI);
    return { ...DUNG, nx, ny, na, xx, xy, xa, hep: B_.hep, dx: nhanh ? 72 : 24,        // hông đi trước điểm giữa hai bàn chân
      dy: window.CH ? CH.di[nhanh ? 'dyChay' : 'dyDi'][0] + CH.di[nhanh ? 'dyChay' : 'dyDi'][1] * nhip : (nhanh ? 30 : 11) + (nhanh ? 24 : 10) * nhip, than: nhanh ? 0 : TD_[0], sp: nhanh ? 27 + 1.5 * nhip : TD_[1] + .8 * nhip, hd: nhanh ? -18 : TD_[2],      // đi: nghiêng cả người, không ưỡn ngực xoay: (nhanh ? .5 : .3) * s(0),
      au: nhanh ? 112 + 16 * s(0) : 105 + 8 * s(0), af: nhanh ? 80 + 14 * s(.08) : 90 + 10 * s(.08), sw: nhanh ? -82 : -73,   // đi / chạy: cổ tay gần thẳng, mũi kiếm chĩa trước hơi chúc
      bu: nhanh ? T_[0] - T_[1] * s(0) : D_[0] - D_[1] * s(0), bf: nhanh ? T_[2] - T_[3] * s(.1) : D_[2] - D_[3] * s(.1) };
  }
  return tai(ten, t);          // mọi khớp cùng một thời điểm: dựng sao chạy vậy (bỏ lệch nhịp, chốt 2026-12-10)
}
// LỚP theo mốc (k[i][3] = {dau, tay, chan_sau, chan_truoc}): đặt ở mốc nào thì hiện TỪ mốc đó TỚI mốc kế (không pha trộn)
function lopTai(ten, t) {
  const D = DONG[ten]; if (!D || !D.k) return {};
  if (D.lap) t %= D.k[D.k.length - 1][0];
  let lop = {};
  for (const m of D.k) { if (m[0] > t + 1e-6) break; lop = m[3] || {}; }
  return lop;
}
function tai(ten, t) {                                  // nội suy khung khoá
  const k = DONG[ten].k;
  let truoc = khoa(k[0][1]);
  if (t <= 0) return truoc;
  for (let i = 1; i < k.length; i++) {
    const sau = khoa(k[i][1]);
    if (t <= k[i][0] && k[i][2] === 'tron') return cong(k, i, t, DONG[ten].lap);
    if (t <= k[i][0]) return laiKhung(truoc, sau, EM[k[i][2] || 'thang']((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
    truoc = sau;
  }
  return { ...truoc };
}
const dai_dong = ten => DONG[ten] && DONG[ten].lap ? DONG[ten].k[DONG[ten].k.length - 1][0] : LAP[ten] || DONG[ten].k[DONG[ten].k.length - 1][0] + .06;
// chuyển từ tư thế đang dở sang hành động mới (góc đi đường ngắn nhất)
const GOC = new Set(['than', 'sp', 'hd', 'au', 'af', 'aw', 'sw', 'bu', 'bf', 'bw', 'na', 'xa', 'gr']);
function noi(a, b, t) {
  const r = {};
  for (const k in DUNG) { let d = b[k] - a[k]; if (GOC.has(k)) d = ((d + 180) % 360 + 360) % 360 - 180; r[k] = b[k] - d * (1 - t); }
  return r;
}

// ---------- đi / chạy: đổi công thức thành MỐC XƯƠNG (kéo sửa được). cuon: tốc độ đất trôi theo bàn chân đạp
for (const [ten, M] of Object.entries(LOAT)) {
  const n = M.bay ? 12 : 10, k = [];
  for (let i = 0; i <= n; i++) {
    const p = diChuyen(M, (i % n) * M.T / n);
    for (const q in p) p[q] = Math.round(p[q] * 100) / 100;
    k.push([Math.round(i * M.T / n * 1000) / 1000, p, 'tron']);
  }
  DONG[ten] = { ten: M.ten, lap: true, cuon: M.buoc / M.chong / M.T * (M.lui ? -1 : 1), k };
}
// ---------- bản người dùng đã bấm "Lưu" trên trang kéo xương (mọi trang đều dùng)
if (window.CHIEU_KIEM) Object.assign(DONG, window.CHIEU_KIEM);     // xuong2n/chieu_kiem.js
if (window.DONG_VK) Object.assign(DONG, window.DONG_VK);           // xuong2n/vu_khi.js
const GOC_CODE = JSON.stringify({ DONG, DUNG, THE });
const BAN_LUU = (() => {
  try {
    const x = new XMLHttpRequest(); x.open('GET', (window.CH ? CH.thu_muc : 'xuong2/') + 'dong_tac.json', false); x.send();
    return x.status === 200 ? JSON.parse(x.responseText) : {};
  } catch (e) { console.error('dong_tac.json hỏng', e); return {}; }
})();
function apBanDoi(d) {
  if (!d) return;
  if (d.DUNG) Object.assign(DUNG, d.DUNG);
  if (d.THE) Object.assign(THE, d.THE);
  for (const k in d.DONG || {}) DONG[k] = JSON.parse(JSON.stringify(d.DONG[k]));
}
apBanDoi(BAN_LUU);

// ---------- KHUNG TRỎ (bản sao liên kết) "Động tác-số khung". Khung gốc (bản chính) mang lớp.id; bản sao mang lớp.ref = id đó
// ('DUNG' / 'THE' = dáng đứng / thủ). Chỉnh bản chính thì mọi bản sao theo; chỉnh bản sao thì nó thành khung riêng (ref → goc,
// quay lại được). Vị trí (gx), giờ và kiểu chuyển là của từng khung, không theo gốc.
const KHOA_LK = ['id', 'ref', 'goc'];
const thuan = lop => { const l = { ...lop }; for (const k of KHOA_LK) delete l[k]; return l; };     // lớp không kèm dấu liên kết
function timNguon(id) {
  if (id === 'DUNG' || id === 'THE') return { m: [0, id === 'DUNG' ? DUNG : THE], chu: id === 'DUNG' ? 'Đứng' : 'Thủ thế' };
  for (const ten in DONG) { const n = DONG[ten].k.findIndex(m => m[3] && m[3].id === id); if (n >= 0) return { m: DONG[ten].k[n], ten, n, chu: DONG[ten].ten + '-' + (n + 1) }; }
  return null;
}
function maNguon(ten, n) {                              // mã để trỏ tới khung n của động tác ten (khung đó đang là bản sao thì trỏ thẳng bản chính)
  const D = DONG[ten]; if (D.lap && n === D.k.length - 1) n = 0;
  const m = D.k[n]; if (m[3] && m[3].ref) return m[3].ref;
  if (!m[3] || !m[3].id) { m[2] = m[2] || 'thang'; m[3] = { ...m[3], id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }; }
  return m[3].id;
}
function theoGoc() {                                    // chép dáng bản chính vào mọi bản sao; trả về các động tác bị đổi
  const doiRoi = new Set();
  for (const ten in DONG) for (const m of DONG[ten].k) {
    const l = m[3]; if (!l || !l.ref) continue;
    const g = timNguon(l.ref);
    if (!g) { delete l.ref; doiRoi.add(ten); continue; }          // bản chính đã bị xoá: giữ dáng đang có
    const p = { ...khoa(g.m[1]), gx: m[1].gx || 0 }, lop = { ...thuan(g.m[3]), ref: l.ref };
    if (JSON.stringify([m[1], l]) !== JSON.stringify([p, lop])) { m[1] = p; m[3] = lop; m[2] = m[2] || 'thang'; doiRoi.add(ten); }
  }
  return doiRoi;
}
theoGoc();

// ---------- DẤU "đánh khi di chuyển được" (đề xuất 2026-12-09, chờ duyệt): đòn lực ở tay / vai = được; lực ở chân (đâm, bổ, nhảy) = phải dừng
const DI_DUOC = ['chem', 'quyen', 'dm_dao_don0', 'dm_doan_don0', 'dm_doan_don2', 'dm_gay_don0', 'dm_thuong_don0', 'dm_quyen_don0'];
for (const k of DI_DUOC) if (DONG[k] && DONG[k].diDuoc === undefined) DONG[k].diDuoc = true;
// ---------- MỨC DI CHUYỂN của chiêu (đề xuất 2026-12-09): tai_cho (đỡ, gạt) · buoc (bước ngắn) · lao (áp sát xa) · bay (nhảy / phi thân)
const TAM = { tai_cho: ['do_', 'do5', 'e1', 'trung', 'van_khi', 'di_vong', 'di_vong2'], buoc: ['chem', 'bo', 'quyen', 'cuoc', 'tam_tai', 'chem_len'],
  lao: ['dam_ba', 'dam_kiem', 'truy_phong', 'linh_xa', 'cuu_cung', 'phan_cong'], bay: ['phi_than', 'phi_hong', 'thanh_phong', 'bat_tien', 'bat_lui', 'du_than_tien', 'du_than_lui', 'luot_tien', 'luot_lui', 'ne', 'xoay_toi', 'ne_xoay', 'phi_xoay_dam'] };
for (const [m, ds] of Object.entries(TAM)) for (const k of ds) if (DONG[k]) DONG[k].tam = m;
// bản ghép để xem: [đi / chạy, đòn], T = một vòng (bội số nhịp chân), luc = giây ra đòn trong vòng
if (window.CH) for (const [ten, chu, di, don, T, luc] of [['di_chem', 'Đi + Chém', 'di', 'chem', 2.3, .4], ['chay_chem', 'Chạy + Chém', 'chay', 'chem', 1.86, .4]])
  if (DONG[di] && DONG[don] && DONG[don].diDuoc) DONG[ten] = { ten: chu, ghep: [di, don], luc, lap: true, cuon: DONG[di].cuon, k: [[0, {}], [T, {}]] };

// ---------- GHÉP chuỗi: ds = [{ten, tu, den}] — khung số tu..den của động tác khác, 'thu' / 'tho' = dáng thủ / đứng.
// Mỗi khung dựng ra là một bản sao liên kết. Quãng đi (gx) nối tiếp từ đoạn trước.
function dichGhep(ds) {
  const ra = [], cham = [], nguon = new Set(), tron = v => Math.round(v * 100) / 100;
  let t = 0, x = 0;
  for (const d of ds) {
    const noiDau = ra.length ? d.noi ?? .18 : 0;
    if (d.ten === 'thu' || d.ten === 'tho') {
      t = tron(t + noiDau);
      ra.push([t, { ...(d.ten === 'thu' ? THE : DUNG), gx: x }, 'tron', { ref: d.ten === 'thu' ? 'THE' : 'DUNG' }]);
      continue;
    }
    const D = DONG[d.ten]; if (!D) return null;
    const k = D.k, a = Math.max(0, Math.min(k.length - 1, (d.tu || 1) - 1)), b = Math.max(a, Math.min(k.length - 1, (d.den || k.length) - 1));
    const lech = x - (k[a][1].gx || 0), t0 = t + noiDau;
    for (let j = a; j <= b; j++) {
      const ref = maNguon(d.ten, j); if (ref !== 'DUNG' && ref !== 'THE') nguon.add(timNguon(ref)?.ten || d.ten);
      t = tron(t0 + k[j][0] - k[a][0]);
      ra.push([t, { ...khoa(k[j][1]), gx: (k[j][1].gx || 0) + lech }, j === a ? 'tron' : k[j][2] || 'thang', { ...thuan(k[j][3]), ref }]);
    }
    for (const c of [].concat(D.cham ?? [])) if (c >= k[a][0] && c <= k[b][0]) cham.push(tron(t0 + c - k[a][0]));
    x = (k[b][1].gx || 0) + lech;
  }
  if (!ra.length) return null;
  if (ra.length === 1) ra.push([tron(ra[0][0] + .4), { ...ra[0][1] }, 'tron', { ...ra[0][3] }]);
  const vk = ds.map(d => (DONG[d.ten] || {}).vk).find(Boolean), tay_khong = ds.some(d => (DONG[d.ten] || {}).tay_khong) && !vk;
  return { k: ra, cham, tien: !!x, nguon: [...nguon], ...(vk ? { vk } : {}), ...(tay_khong ? { tay_khong } : {}) };
}
