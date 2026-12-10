// Hình vũ khí (vẽ tạm bằng code) và bộ ĐỘNG TÁC NỀN theo vũ khí cho trang chỉnh xương (the_gioi/116). Số tạm, để chỉnh tiếp.
// Hình: trục nằm ngang, tâm nắm tại `tam`, mũi tại x = `mui`.
(() => {
  const VK = (w, h, tam, mui, ve) => ({ w, h, tam, mui, ve: () => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#17120f'; g.lineWidth = 3;
    const hinh = (mau, ds) => { g.beginPath(); ds.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fillStyle = mau; g.fill(); g.stroke(); };
    const net = (mau, day, f) => { g.save(); g.strokeStyle = mau; g.lineWidth = day; g.beginPath(); f(g); g.stroke(); g.restore(); };
    ve(g, hinh, net);
    return c;
  } });
  const quan = (net, x0, x1, y0, y1) => { for (let x = x0; x < x1; x += 11) net('#17120f', 2, g => { g.moveTo(x, y0); g.lineTo(x + 7, y1); }); };
  window.VU_KHI = {
    dao: VK(470, 120, [66, 50], 452, (g, hinh, net) => {
      hinh('#3a261c', [[16, 43], [90, 43], [90, 57], [16, 57]]); quan(net, 24, 86, 43, 57);
      g.beginPath(); g.arc(11, 50, 9, 0, 7); g.stroke();
      hinh('#8a6a35', [[88, 30], [100, 32], [100, 68], [88, 70]]);
      hinh('#b9c1c7', [[100, 36], [250, 34], [370, 24], [456, 6], [458, 58], [412, 94], [320, 92], [190, 76], [100, 62]]);     // lưỡi cong, loe về mũi
      net('#6d777e', 3, c => { c.moveTo(104, 45); c.quadraticCurveTo(300, 52, 440, 22); });
    }),
    gay: VK(780, 40, [200, 20], 772, (g, hinh, net) => {
      hinh('#7a5230', [[6, 12], [774, 12], [774, 28], [6, 28]]);
      for (const x of [6, 742]) hinh('#8a6a35', [[x, 11], [x + 32, 11], [x + 32, 29], [x, 29]]);
      net('#a2764a', 3, c => { c.moveTo(44, 17); c.lineTo(736, 17); });
    }),
    thuong: VK(880, 80, [230, 40], 872, (g, hinh, net) => {
      hinh('#5a3a24', [[6, 34], [770, 34], [770, 46], [6, 46]]);
      hinh('#8a6a35', [[6, 32], [30, 32], [30, 48], [6, 48]]);
      for (const [dy, d] of [[-26, 60], [-12, 74], [14, 70], [28, 56]]) net('#a52f24', 9, c => { c.moveTo(772, 40); c.quadraticCurveTo(748, 40 + dy * .5, 772 - d, 40 + dy); });
      hinh('#8a6a35', [[764, 30], [786, 30], [786, 50], [764, 50]]);
      hinh('#cdd4d8', [[786, 33], [822, 22], [872, 40], [822, 58], [786, 47]]);
      net('#6d777e', 2, c => { c.moveTo(790, 40); c.lineTo(860, 40); });
    }),
    chuy: VK(440, 150, [50, 75], 430, (g, hinh, net) => {
      hinh('#5a3a24', [[10, 68], [320, 68], [320, 82], [10, 82]]); quan(net, 22, 100, 68, 82);
      g.beginPath(); g.arc(12, 75, 11, 0, 7); g.fillStyle = '#8a6a35'; g.fill(); g.stroke();
      g.beginPath(); g.arc(366, 75, 62, 0, 7); g.fillStyle = '#6b6f73'; g.fill(); g.stroke();
      for (const x of [328, 366, 404]) net('#3e4246', 4, c => { c.moveTo(x, 24); c.quadraticCurveTo(x + 8, 75, x, 126); });
      hinh('#8a6a35', [[302, 62], [316, 62], [316, 88], [302, 88]]);
    }),
    doan: VK(260, 60, [46, 30], 244, (g, hinh, net) => {
      hinh('#3a261c', [[10, 23], [70, 23], [70, 37], [10, 37]]); quan(net, 18, 66, 23, 37);
      hinh('#8a6a35', [[68, 14], [80, 14], [80, 46], [68, 46]]);
      hinh('#cdd4d8', [[80, 21], [196, 22], [244, 30], [196, 40], [80, 39]]);
    }),
    cung: VK(520, 150, [260, 112], 505, (g, hinh, net) => {      // thân cong về phía trước (+y), dây phía người bắn
      net('#17120f', 20, c => { c.moveTo(14, 22); c.quadraticCurveTo(90, 52, 150, 98); c.quadraticCurveTo(260, 132, 370, 98); c.quadraticCurveTo(430, 52, 506, 22); });
      net('#6b4326', 14, c => { c.moveTo(14, 22); c.quadraticCurveTo(90, 52, 150, 98); c.quadraticCurveTo(260, 132, 370, 98); c.quadraticCurveTo(430, 52, 506, 22); });
      net('#2b1d12', 22, c => { c.moveTo(238, 115); c.lineTo(282, 115); });
      net('#d8cfb8', 3, c => { c.moveTo(14, 22); c.lineTo(506, 22); });
    }),
  };

  // ---------- động tác nền
  const D = (au, af, luoi, them) => ({ au, af, sw: luoi - af, ...them });    // luoi: hướng lưỡi / cán (độ; 0 = tới, -90 = lên, 90 = xuống)
  const T = (au, af, bu, bf, them) => ({ au, af, bu, bf, ...them });         // tay không
  const ra = {};
  window.TAY2 = {};                          // chỗ tay thứ hai bám, theo toạ độ vũ khí [dọc trục, ngang]; dùng để tính lại bu / bf
  const dat = (id, ten, vk, k, them) => {
    ra[id] = { ten, an: true, ...(vk ? { vk } : { tay_khong: true }), ...them, k: k.map(([t, p, e]) => { const o = { ...p }; delete o.hai; return [t, o, e || 'tron']; }) };
    if (k.some(m => m[1].hai)) TAY2[id] = k.map(m => m[1].hai || null);
  };
  // g: thế thủ; the: [[tên, dáng]]; don: [[tên, [[giờ, dáng phủ lên thế thủ]], thêm]]
  const bo = (ma, vk, g, the, don) => {
    const G = p => ({ ...g, ...p });
    the.forEach(([ten, p], i) => dat(`dm_${ma}_the${i}`, ten, vk, [[0, G(p)], [.4, G(p)]], { the: true }));
    don.forEach(([ten, moc, them], i) => dat(`dm_${ma}_don${i}`, ten, vk, [[0, g], ...moc.map(([t, p]) => [t, G(p)]), [Math.round((moc[moc.length - 1][0] + .4) * 100) / 100, g]], them));
  };
  const CHAN = { nx: 450, xx: 890 };                       // chân thủ
  const LAO = { nx: 434, xx: 1070, dy: 88, sp: 22, hd: -14, dx: 130 };   // tấn đâm dài
  const doDon = (p, them) => [[.12, p], [.2, { ...p, gx: -50, dx: -60, dy: 62, sp: -14, hd: 8, nhay: .35, ...them }], [.34, { ...p, gx: -72, dx: -52, dy: 58, sp: -10, hd: 6 }], [.55, { ...p, gx: -76 }]];

  // ---- ĐAO: nặng, vung rộng, tay kia đưa trước giữ đà
  let g = D(112, 20, -55, { ...CHAN, bu: 50, bf: -30, dy: 28, xoay: 0 });
  const daoCao = D(-70, -112, -158, { bu: 30, bf: -30, sp: -9, hd: 6, xoay: -.6, dx: -26 });
  bo('dao', 'dao', g,
    [['Thế thủ đao', {}], ['Kéo đao sau lưng', D(140, 152, 172, { bu: 20, bf: -10, sp: 8, dx: -34, dy: 44, xoay: -.9 })], ['Giơ đao cao', daoCao]],
    [['Chém xéo', [[.18, D(-62, -104, -146, { bu: 34, bf: -26, sp: -10, hd: 7, dx: -36, xoay: -.8 })], [.26, D(28, 16, 22, { bu: 96, bf: -4, sp: 14, dx: 52, dy: 40, xx: 962, gx: 60, xoay: .4, vet: 1 })], [.34, D(78, 98, 124, { bu: 118, bf: 6, sp: 22, hd: -14, dx: 74, dy: 52, xx: 962, gx: 80, xoay: .9, vet: .8 })], [.54, D(86, 108, 136, { bu: 120, bf: 8, sp: 22, hd: -14, dx: 76, dy: 54, xx: 962, gx: 84, xoay: .9 })]]],
      ['Bổ đao', [[.22, { ...daoCao, dy: 18, xx: 900 }], [.32, D(-96, -138, -172, { bu: -20, bf: -60, sp: -14, hd: 10, dx: -34, dy: 6, xx: 905, xy: 1122 })], [.4, D(16, 8, 22, { bu: 80, bf: -6, sp: 24, hd: -15, dx: 66, dy: 70, xx: 990, gx: 80, vet: 1 })], [.47, D(64, 62, 58, { bu: 118, bf: 12, sp: 34, hd: -22, dx: 80, dy: 108, xx: 990, gx: 96, vet: 1 })], [.74, D(68, 66, 62, { bu: 120, bf: 14, sp: 34, hd: -22, dx: 80, dy: 110, xx: 990, gx: 98 })]]],
      ['Chém ngược', [[.18, D(128, 138, 152, { bu: 40, bf: -30, sp: 16, hd: -8, dx: -40, dy: 66, xoay: -.9 })], [.26, D(62, 36, 30, { bu: 80, bf: -10, sp: 14, dx: 36, dy: 52, xx: 950, gx: 44, vet: 1 })], [.34, D(-30, -58, -74, { bu: 120, bf: 20, sp: -6, hd: 4, dx: 56, dy: 22, xx: 950, gx: 70, xoay: .8, vet: 1 })], [.54, D(-42, -76, -100, { bu: 122, bf: 24, sp: -8, hd: 5, dx: 52, dy: 20, xx: 950, gx: 72, xoay: .8 })]]],
      ['Đỡ đao', doDon(D(46, -36, -108, { bu: 30, bf: -52, xoay: -.4 }))]]);

  // ---- QUYỀN
  g = T(82, -36, 52, -42, { ...CHAN, dy: 40, sp: 4, xoay: 0 });
  const thuQuyen = T(150, 0, 12, -8, { dy: 62, dx: -30, xoay: -1 });
  const vuonQuyen = T(2, 0, 140, -10, { sp: 16, hd: -10, dx: 80, dy: 52, xx: 975, xoay: .8 });
  bo('quyen', null, g,
    [['Thế thủ quyền', {}], ['Thu quyền bên hông', thuQuyen], ['Vươn quyền', vuonQuyen], ['Đỡ bằng tay', T(28, -82, 22, -86, { sp: -6, dy: 52 })]],
    [['Đấm nhanh', [[.08, T(110, -30, 55, -40, { dx: -20, xoay: -.5 })], [.15, T(120, -24, 0, -2, { sp: 10, dx: 52, xx: 940, gx: 40, xoay: -.9 })], [.23, T(130, -14, 60, -40, { dx: 40, xx: 940, gx: 46 })], [.31, { ...vuonQuyen, gx: 72 }], [.45, { ...vuonQuyen, gx: 74 }]]],
      ['Đấm dồn lực', [[.28, { ...thuQuyen, dy: 84, sp: -6 }], [.37, T(4, 2, 150, -18, { sp: 22, hd: -14, dx: 120, dy: 72, nx: 440, xx: 1050, gx: 140, xoay: 1, nhay: .25 })], [.62, T(2, 0, 154, -20, { sp: 22, hd: -14, dx: 122, dy: 74, nx: 440, xx: 1050, gx: 146, xoay: 1 })]]],
      ['Chưởng', [[.24, T(150, 20, 132, 6, { dy: 72, dx: -42, sp: -4, xoay: -.7, khi: .6 })], [.34, T(6, -8, 10, -12, { sp: 16, hd: -10, dx: 92, dy: 56, xx: 990, gx: 80, khi: 1 })], [.62, T(8, -6, 12, -10, { sp: 16, hd: -10, dx: 90, dy: 56, xx: 990, gx: 84, khi: .5 })]]],
      ['Đỡ tay', doDon(T(26, -84, 40, -72, { xoay: -.5 }))]]);

  // ---- CÔN: hai tay
  const H = h => ({ hai: h, bu: 40, bf: -20 });
  g = D(124, 52, -24, { ...CHAN, ...H([200, 0]), dy: 36, xoay: 0 });
  bo('gay', 'gay', g,
    [['Thế thủ côn', {}], ['Vác côn', D(62, -76, -150, { sp: -4, xoay: -.5 })], ['Hạ côn quét', D(108, 70, 24, { dy: 112, sp: 18, nx: 420, xx: 960 })]],
    [['Điểm côn', [[.16, D(158, 24, -6, { dx: -48, dy: 52, xoay: -.9 })], [.25, D(42, 14, -3, { sp: 18, hd: -11, dx: 98, dy: 62, xx: 1010, gx: 100, xoay: .6, vet: 1 })], [.34, D(40, 12, -3, { sp: 20, hd: -12, dx: 104, dy: 64, xx: 1010, gx: 108, xoay: .7 })], [.5, D(44, 16, -3, { sp: 18, hd: -11, dx: 96, dy: 62, xx: 1010, gx: 108 })]]],
      ['Bổ côn', [[.26, D(-36, -104, -128, { sp: -10, hd: 7, dx: -30, dy: 24, xoay: -.7 })], [.38, D(52, 28, 24, { sp: 24, hd: -15, dx: 66, dy: 76, xx: 985, gx: 76, vet: 1 })], [.46, D(66, 40, 30, { sp: 28, hd: -18, dx: 72, dy: 88, xx: 985, gx: 82 })], [.7, D(66, 42, 28, { sp: 26, hd: -16, dx: 70, dy: 86, xx: 985, gx: 84 })]]],
      ['Quét chân', [[.22, D(142, 112, 148, { sp: 12, dx: -34, dy: 78, xoay: -.9 })], [.33, D(82, 44, 28, { sp: 30, hd: -16, dx: 56, dy: 148, nx: 400, xx: 990, gx: 50, vet: 1 })], [.43, D(44, -8, -16, { sp: 24, hd: -12, dx: 62, dy: 122, nx: 400, xx: 990, gx: 60, xoay: .8, vet: .7 })], [.62, D(40, -12, -20, { sp: 22, hd: -11, dx: 58, dy: 112, nx: 400, xx: 990, gx: 62, xoay: .8 })]]],
      ['Đỡ côn', doDon(D(72, -8, -86, { xoay: -.3, ...H([210, 0]) }))]]);

  // ---- THƯƠNG: hai tay, tầm dài
  g = D(138, 44, -12, { nx: 440, xx: 925, ...H([215, 0]), dy: 46, xoay: -.4 });
  const rutThuong = D(172, 30, -4, { dx: -62, dy: 58, sp: -7, hd: 5, xoay: -1 });
  const damThuong = D(26, 8, -1, { ...LAO, xoay: .8 });
  bo('thuong', 'thuong', g,
    [['Thế thủ thương', {}], ['Rút thương', rutThuong], ['Đâm hết tầm', damThuong]],
    [['Đâm ngắn', [[.12, D(160, 36, -8, { dx: -30, xoay: -.8 })], [.2, D(52, 22, -3, { sp: 12, dx: 62, dy: 52, xx: 965, gx: 40, xoay: .4, vet: 1 })], [.34, D(56, 24, -3, { sp: 12, dx: 60, dy: 52, xx: 965, gx: 42 })]]],
      ['Đâm lao', [[.24, rutThuong], [.35, { ...damThuong, gx: 240, vet: 1 }], [.43, { ...damThuong, dx: 146, dy: 96, gx: 285, vet: .5 }], [.66, { ...damThuong, gx: 292 }]]],
      ['Quét cán', [[.2, D(124, 118, 158, { dx: -30, dy: 56, xoay: -.9 })], [.3, D(66, 22, 14, { sp: 14, dx: 40, dy: 60, xx: 955, gx: 50, vet: 1 })], [.39, D(22, -28, -44, { sp: 4, dx: 56, dy: 44, xx: 955, gx: 66, xoay: .9, vet: 1 })], [.58, D(14, -36, -56, { sp: 0, dx: 52, dy: 42, xx: 955, gx: 68, xoay: .9 })]]],
      ['Đỡ thương', doDon(D(82, 2, -72, { xoay: -.3, ...H([230, 0]) }))]]);

  // ---- CHÙY: hai tay, chậm và nặng
  g = D(118, 52, -46, { nx: 440, xx: 900, ...H([120, 0]), dy: 46, xoay: -.3 });
  const vacChuy = D(76, -96, -152, { sp: -4, dy: 34, xoay: -.6 });
  const nenDat = D(70, 64, 58, { sp: 34, hd: -20, dx: 70, dy: 124, nx: 420, xx: 995 });
  bo('chuy', 'chuy', g,
    [['Thế thủ chùy', {}], ['Vác chùy', vacChuy], ['Nện đất', nenDat]],
    [['Vung ngang', [[.3, D(158, 140, 168, { dx: -46, dy: 58, sp: -6, xoay: -1 })], [.42, D(30, 8, -2, { sp: 14, hd: -9, dx: 68, dy: 66, xx: 975, gx: 80, xoay: .5, vet: 1 })], [.52, D(-8, -48, -78, { sp: 2, dx: 72, dy: 46, xx: 975, gx: 94, xoay: 1, vet: .8 })], [.72, D(-16, -60, -96, { sp: -2, dx: 62, dy: 44, xx: 975, gx: 96, xoay: 1 })]]],
      ['Giáng đầu', [[.34, D(-70, -112, -146, { sp: -10, hd: 7, dx: -30, dy: 22, xoay: -.6 })], [.46, D(-92, -134, -170, { sp: -14, hd: 10, dx: -36, dy: 8, xoay: -.8 })], [.56, D(40, 28, 30, { sp: 28, hd: -17, dx: 66, dy: 90, xx: 995, gx: 84, vet: 1 })], [.64, { ...nenDat, gx: 96, nhay: .25 }], [1, { ...nenDat, gx: 98 }]]],
      ['Hất lên', [[.28, D(122, 108, 122, { sp: 22, hd: -12, dx: -30, dy: 104, xoay: -.8 })], [.4, D(56, 22, 6, { sp: 12, dx: 46, dy: 72, xx: 955, gx: 52, vet: 1 })], [.5, D(-36, -68, -108, { sp: -10, hd: 7, dx: 50, dy: 22, xx: 955, gx: 72, xoay: .8, vet: .8 })], [.72, D(-44, -80, -128, { sp: -12, hd: 8, dx: 42, dy: 22, xx: 955, gx: 74, xoay: .8 })]]],
      ['Đỡ chùy', doDon(D(64, -16, -84, { xoay: -.3, ...H([140, 0]) }))]]);

  // ---- ĐOẢN: ngắn, nhanh, người thấp
  g = D(92, -8, -30, { nx: 445, xx: 900, bu: 40, bf: -46, dy: 62, sp: 8, hd: -5, xoay: 0 });
  const apSat = D(40, 8, -4, { nx: 430, xx: 1030, dx: 112, dy: 94, sp: 24, hd: -15, bu: 120, bf: 10, xoay: .7 });
  bo('doan', 'doan', g,
    [['Thế thủ đoản', {}], ['Giấu dao', D(128, 120, 172, { bu: 22, bf: -32, xoay: -.9 })], ['Áp sát', apSat]],
    [['Đâm nhanh', [[.08, D(140, 6, -6, { dx: -26, xoay: -.7 })], [.14, D(18, 4, -2, { sp: 16, dx: 80, xx: 980, gx: 60, xoay: .6, vet: 1 })], [.22, D(110, 0, -10, { dx: 50, xx: 980, gx: 66 })], [.29, D(6, 14, 12, { sp: 18, dx: 90, xx: 990, gx: 92, xoay: .8, vet: 1 })], [.4, D(8, 14, 12, { sp: 18, dx: 88, xx: 990, gx: 94 })]]],
      ['Lao áp sát', [[.18, D(146, 40, 10, { dx: -40, dy: 128, sp: 26, hd: -14, xoay: -.6 })], [.3, { ...apSat, gx: 300, vet: 1 }], [.38, { ...apSat, dx: 122, gx: 335, vet: .4 }], [.56, { ...apSat, gx: 340 }]], { mo_anh: true }],
      ['Điểm huyệt', [[.14, D(112, -22, -20, { dx: -28, xoay: -.6 })], [.22, D(6, -24, -22, { sp: 18, dx: 94, dy: 72, xx: 995, gx: 80, bu: 125, bf: 20, xoay: .8, vet: 1 })], [.4, D(8, -22, -22, { sp: 18, dx: 92, dy: 72, xx: 995, gx: 82, bu: 125, bf: 20 })]]],
      ['Đỡ đoản', doDon(D(46, -50, -104, { bu: 40, bf: -62, xoay: -.4 }))]]);

  // ---- CUNG: tay gần cầm cung, tay kia kéo dây (chưa vẽ dây co và mũi tên)
  g = D(72, 8, -78, { ...CHAN, ...H([0, -70]), dy: 24, xoay: 0 });
  const nangCung = D(8, -2, -90, { ...H([0, -90]), xoay: -.3 });
  const giuong = D(0, -3, -91, { ...H([0, -300]), sp: -4, hd: 2, xoay: -.7 });
  const buong = D(-2, -4, -86, { hai: null, bu: 162, bf: 168, sp: -5, hd: 2, xoay: -.9 });
  bo('cung', 'cung', g,
    [['Thế cầm cung', {}], ['Giương cung', giuong], ['Buông tên', buong]],
    [['Bắn thường', [[.2, nangCung], [.46, giuong], [.64, giuong], [.69, buong], [.9, buong]]],
      ['Bắn nhanh', [[.12, nangCung], [.22, giuong], [.27, buong], [.36, nangCung], [.46, giuong], [.51, buong]]],
      ['Bật lui bắn', [[.14, { ...nangCung, dy: 118, sp: 14 }], [.32, { ...giuong, gx: -270, gy: -150, nx: 520, ny: 1050, na: 22, xx: 840, xy: 1060, xa: 16 }], [.42, { ...buong, gx: -360, gy: -130, nx: 520, ny: 1060, xx: 850, xy: 1070 }], [.58, { ...buong, gx: -440, dy: 96, sp: 10 }], [.76, { gx: -450, dy: 50 }]], { mo_anh: true, tien: true }],
      ['Đỡ bằng cung', doDon(D(40, -30, -94, { hai: null, bu: 30, bf: -56, xoay: -.4 }))]]);
  // bật lui xong đứng luôn ở chỗ mới
  const lui = ra.dm_cung_don2.k; lui[lui.length - 1][1] = { ...lui[lui.length - 1][1], gx: -450 };
  // góc tay thứ hai [bu, bf] cho từng khung (0 = giữ nguyên), tính một lần bằng cách dò trên bộ xương theo TAY2;
  // đổi thế tay gần hay chiều dài vũ khí thì phải tính lại
  const NEO = {"dm_gay_the0":[[95,16],[95,16]],"dm_gay_the1":[[-48,-174],[-48,-174]],"dm_gay_the2":[[95,94],[95,94]],"dm_gay_don0":[[95,16],[78,-6],[49,13],[31,21],[48,18],[95,16]],"dm_gay_don1":[[95,16],[-26,-111],[58,35],[69,53],[67,57],[95,16]],"dm_gay_don2":[[95,16],[166,123],[83,57],[42,-13],[12,-1],[95,16]],"dm_gay_don3":[[95,16],[23,-72],[48,-59],[23,-72],[23,-72],[95,16]],"dm_thuong_the0":[[95,18],[95,18]],"dm_thuong_the1":[[85,-5],[85,-5]],"dm_thuong_the2":[[34,4],[34,4]],"dm_thuong_don0":[[95,18],[102,1],[57,26],[57,31],[95,18]],"dm_thuong_don1":[[95,18],[85,-5],[34,4],[34,4],[34,4],[95,18]],"dm_thuong_don2":[[95,18],[160,115],[67,35],[19,-35],[-18,-29],[95,18]],"dm_thuong_don3":[[95,18],[53,-49],[31,-54],[37,-53],[53,-49],[95,18]],"dm_chuy_the0":[[90,-18],[90,-18]],"dm_chuy_the1":[[-54,-174],[-54,-174]],"dm_chuy_the2":[[79,79],[79,79]],"dm_chuy_don0":[[90,-18],[153,153],[38,8],[-28,-55],[-43,-67],[90,-18]],"dm_chuy_don1":[[90,-18],[-65,-128],[-65,-150],[48,31],[79,79],[79,79],[90,-18]],"dm_chuy_don2":[[90,-18],[126,126],[57,33],[-64,-73],[-65,-95],[90,-18]],"dm_chuy_don3":[[90,-18],[47,-54],[42,-56],[54,-48],[47,-54],[90,-18]],"dm_cung_the0":[[112,4],[112,4]],"dm_cung_the1":[[65,-93],[65,-93]],"dm_cung_don0":[[112,4],[55,-48],[65,-93],[65,-93],0,0,[112,4]],"dm_cung_don1":[[112,4],[55,-48],[65,-93],0,[55,-48],[65,-93],0,[112,4]],"dm_cung_don2":[[112,4],[51,-50],[65,-93],0,0,[112,4],[112,4]],"dm_cung_don3":[[112,4],0,0,0,0,[112,4]]};
  for (const id in NEO) NEO[id].forEach((v, n) => { if (v) { ra[id].k[n][1].bu = v[0]; ra[id].k[n][1].bf = v[1]; } });
  window.DONG_VK = ra;
})();
