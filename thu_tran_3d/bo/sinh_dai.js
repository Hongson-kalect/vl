// Sinh đòn đơn / đòn nối cho côn, thương, chùy (hai tay). Chạy trong trang xem_bo: await sinhDai(w) → { DONG }
// Chân, thân, nhịp lấy của đòn kiếm cùng loại (đã kiểm); tay + hướng cán viết riêng ở đây.
// Tay: [au, af, hướng cán, khoảng hai tay?] cho ba mốc LẤY ĐÀ → CHẠM → THEO ĐÀ. Tay xa tự bám cán (p.hai < 0).
// Hướng cán: 0 = chĩa tới, -90 = dựng lên, 90 = chúc xuống; phải nằm trong [af-120, af-10].
window.sinhDai = async w => {
  const goc = await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json());
  const NOI = {   // đòn nối: một dáng tay giữa chừng (null = giữ nguyên thế thủ)
    kn_vong_dau: ['Vòng qua đầu', [-30, -100, -150]], kn_thu_hong: ['Thu về hông', [165, 40, -6]], kn_ha_keo: ['Hạ kéo sau', [140, 118, 100]],
    kn_xoay_da: ['Xoay vòng lấy đà', null], kn_luot: ['Lướt áp sát', null], kn_hup: ['Hụp né', null], kn_nga: ['Ngả người né', null], kn_nhay: ['Bật nhảy', null],
  };
  const LO = {
    gay: { da: 1.08, ha: 36, don: {
      bo:        ['bo', 'Bổ côn',            [-36, -104, -128], [56, 36, 18], [70, 54, 40]],
      cheo_xuong:['cheo_xuong', 'Quật chéo xuống', [-20, -80, -145], [58, 34, 8], [112, 84, 52]],
      hat:       ['hat', 'Hất côn lên',      [150, 108, 80], [52, 20, -32], [-4, -48, -96]],
      cheo_len:  ['cheo_len', 'Quật chéo lên', [165, 50, 8], [54, 24, -18], [4, -38, -78]],
      quet_cao:  ['quet_cao', 'Quét ngang đầu', [168, 96, 60], [-6, -3, -13], [10, -30, -62]],
      quet_giua: ['quet_giua', 'Quét ngang lưng', [166, 123, 104], [58, 26, 0], [20, -20, -44]],
      quet_thap: ['quet_thap', 'Quét chân',  [166, 72, 24], [88, 58, 36], [48, 22, -8]],
      diem:      ['dam_giua', 'Điểm côn',    [162, 40, -2, -130], [74, 26, 0, -150], [82, 32, 2, -150]],
      diem_cao:  ['dam_cao', 'Điểm yết hầu', [158, 30, -20, -130], [6, -22, -34, -150], [14, -14, -32, -150]],
      thuc:      ['thuc_chuoi', 'Thúc đầu côn', [150, 40, 0, -90], [22, 12, 0, -90], [28, 14, 0, -90]],
      xoay:      ['xoay', 'Xoay người quật côn', [168, 60, 16], [56, 24, 0], [44, -4, -12]],
      nhay_bo:   ['nhay_bo', 'Nhảy bổ côn',  [-40, -110, -134], [54, 36, 22], [70, 56, 44]],
      bo_dat:    ['bo_dat', 'Nện đất',       [-40, -108, -132], [66, 52, 40], [78, 62, 50]],
      luot:      ['luot_chem', 'Lướt quật',  [168, 48, 4], [54, 22, -8], [46, 0, -10]],
      lui:       ['lui_chem', 'Lùi quật',    [-16, -78, -132], [62, 38, 14], [96, 72, 48]],
      gat:       ['gat', 'Gạt côn',          [96, 40, -40], [44, -34, -78], [34, -52, -96]],
    } },
    thuong: { da: 1, ha: 46, don: {
      dam_giua:  ['dam_giua', 'Đâm thẳng',   [172, 32, -4, -140], [48, 14, -2, -170], [50, 16, -2, -170]],
      dam_cao:   ['dam_cao', 'Đâm yết hầu',  [168, 22, -20, -140], [12, -10, -20, -170], [16, -8, -20, -170]],
      dam_thap:  ['dam_thap', 'Đâm hạ bàn',  [160, 52, 16, -140], [58, 36, 24, -170], [60, 38, 24, -170]],
      dam_cam:   ['dam_cam', 'Cắm thương',   [-20, -60, 40, -120], [60, 66, 54, -120], [66, 72, 60, -120]],
      dam_khong: ['dam_khong', 'Đâm từ trên không', [168, 30, 8, -140], [40, 42, 30, -165], [44, 46, 34, -165]],
      lao:       ['luot_chem', 'Lao đâm',    [176, 30, -6, -130], [46, 14, -3, -180], [46, 14, -3, -180]],
      lui:       ['lui_chem', 'Lùi đâm',     [176, 48, 2, -120], [30, 10, -4, -170], [34, 12, -4, -170]],
      lien:      ['thuc_chuoi', 'Đâm nhắp',  [174, 46, 0, -125], [46, 16, -4, -170], [52, 20, -4, -170]],
      quet_giua: ['quet_giua', 'Quét cán',   [162, 118, 98], [62, 30, 2], [18, -22, -46]],
      quet_thap: ['quet_thap', 'Quét hạ bàn', [164, 72, 24], [88, 60, 36], [50, 24, -6]],
      hat:       ['hat', 'Hất thương',       [150, 106, 78], [48, 18, -34], [0, -46, -92]],
      bo:        ['bo', 'Bổ thương',         [-32, -98, -124], [56, 36, 18], [68, 52, 38]],
      xoay:      ['xoay', 'Hồi mã thương',   [170, 60, 20], [26, 8, -3, -175], [30, 10, -3, -175]],
      gat:       ['gat', 'Gạt thương',       [100, 42, -30], [60, -10, -62], [46, -36, -82]],
    } },
  };
  // chùy: nặng nên lấy đà lâu hơn, vung rộng; hai tay nắm sát nhau, tay xa phía đốc (hai > 0)
  LO.chuy = { da: 1.28, ha: 34, don: {
    giang:      ['bo', 'Giáng chùy',          [-60, -124, -158], [52, 30, 8], [76, 66, 50]],
    giang_cheo: ['cheo_xuong', 'Quật chéo xuống', [-44, -100, -166], [56, 30, 0], [108, 92, 64]],
    vung_ngang: ['quet_giua', 'Vung ngang',   [158, 140, 118], [30, 8, -8], [-8, -48, -86]],
    vung_cao:   ['quet_cao', 'Vung ngang đầu', [166, 112, 84], [26, -4, -22], [-10, -50, -90]],
    quet_chan:  ['quet_thap', 'Quét chân',    [164, 142, 120], [84, 60, 36], [46, 18, -14]],
    hat:        ['hat', 'Hất chùy',           [100, 78, 62], [50, 6, -52], [-14, -56, -104]],
    hat_cheo:   ['cheo_len', 'Hất chéo',      [170, 120, 30], [44, 16, -12], [-52, -100, -154]],
    thuc:       ['dam_giua', 'Thúc đầu chùy', [150, 56, -20], [46, 12, -4], [54, 20, -4]],
    xoay:       ['xoay', 'Xoay người quật',   [164, 138, 112], [74, 40, 6], [66, 24, -6]],
    nhay_giang: ['nhay_bo', 'Nhảy giáng',     [-62, -128, -164], [52, 34, 14], [74, 64, 48]],
    bo_dat:     ['bo_dat', 'Giáng đất',       [-62, -126, -160], [66, 52, 36], [80, 68, 54]],
    luot:       ['luot_chem', 'Lao vung',     [158, 136, 112], [38, 12, -10], [2, -34, -68]],
    lui:        ['lui_chem', 'Lùi quật',      [-30, -92, -150], [60, 36, 10], [100, 84, 58]],
    gat:        ['gat', 'Gạt chùy',           [100, 30, -50], [56, -20, -74], [40, -46, -96]],
  } };
  const DONG = {}, THE = w.eval('({ ...THE })'), tron = x => Math.round(x * 1000) / 1000;
  const canBang = q => {                                         // đứng trên đất: giữ trọng tâm trên hai bàn chân
    if ((q.gy || 0) < -8 || (q.ny <= 1136 && q.xy <= 1136)) return;
    const c = w.eval(`(p => { const S = NV.tinh(p, 0); return ap(S.G, ap(S.B.chau, KHOP.chau))[0] * .6 + ap(S.G, ap(S.B.lung, KHOP.co))[0] * .4; })`)(q);
    const x = [[q.nx, q.ny], [q.xx, q.xy]].filter(a => a[1] > 1136).map(a => a[0] + q.gx);
    const lo = Math.min(...x) - 50, hi = Math.max(...x) + 70; if (c < lo) q.dx += lo - c; else if (c > hi) q.dx -= c - hi;
  };
  const lechTay = (p, vk) => w.eval(`((p, vk) => { NV.vuKhi = vk; const q = giaiHaiTay(p, KHOP.gan.cam), B = xuong(q, { vat: 0, duoi: 0, doi: false }), nm = ap(B.gan3, KHOP.gan.cam),
    a = goc(KHOP.gan.khuyu, KHOP.gan.co_tay) + B.gan3.r - 90, l = Math.sign(p.hai) * Math.max(36, Math.abs(p.hai));
    return dai(ap(B.xa3, KHOP.xa.nam), [nm[0] - l * Math.cos(rad(a)), nm[1] - l * Math.sin(rad(a))]); })`)(p, vk);
  const lay = (id, t) => w.eval(`({ ...THE, ...tuThe('${id}', ${t}) })`);
  const giua = (A, B, u) => A.map((a, i) => a + (B[i] - a) * u);
  for (const [vk, L] of Object.entries(LO)) {
    const G = w.eval(`({ ...THE, ...tuThe('thu_${vk}', 0) })`);
    const thu = [G.au, G.af, G.af + G.sw, G.hai];
    const du = a => a && [a[0], a[1], a[2], a[3] ?? G.hai];
    const mot = (id, nguon, ten, tay) => {
      const M = JSON.parse(JSON.stringify(goc.DONG[nguon])), [m0, m1] = M.moc, cham = M.cham[0];
      const gio = t => tron(t <= m0 ? t * L.da : t + m0 * (L.da - 1));
      let [A, C, F] = tay.map(du); const cuoi = M.k.at(-1)[0];
      const dam = /^kd_(dam_giua|dam_cao|dam_thap|thuc_chuoi|lui_chem)$/.test(nguon) && tay[0][3] !== undefined, quet = /^kd_quet_/.test(nguon);
      if (dam) F = giua(C, A, .8);                // vũ khí dài: phải rút hẳn tay về hông mới thấy
      const tayLuc = t => {
        if (cham === undefined) {                                // đòn nối
          if (!A) return thu;
          return t < m0 ? giua(thu, A, t / m0) : t <= m1 ? A : giua(A, thu, (t - m1) / (cuoi - m1));
        }
        if (t < m0 * .75) return giua(thu, A, Math.min(1, t / (m0 * .75)));
        if (t <= m0 + .001) return A;
        if (t < cham - .001) return giua(A, C, (t - m0) / (cham - m0));
        if (t <= cham + (dam ? .065 : .001)) return C;
        if (t <= m1 + .001) return F;
        return giua(F, thu, Math.min(1, (t - m1) / ((cuoi - m1) * .85)));
      };
      M.k = M.k.map(([t, p, ...con], i) => {
        let q = { ...THE, ...p };
        if (i === 0 || i === M.k.length - 1) q = { ...G, gx: q.gx || 0, vet: 0 };
        else {
          let [au, af, can, hai] = tayLuc(t);
          if (quet && t > cham + .001) {                       // theo đà đi tiếp theo đường ngang, không dựng lên
            const g = lay(nguon, Math.min(t, m1)), nga = [g.au, g.af, g.af + g.sw, hai];
            [au, af, can] = t <= m1 + .001 ? nga : giua(nga, thu, Math.min(1, (t - m1) / ((cuoi - m1) * .85)));
          }
          const ngan = quet ? q.ngan ?? 1 : 1;
          q.au = au; q.af = af; q.sw = Math.max(-120, Math.min(-10, can - af)); q.ngan = ngan; q.ku = 1; q.kf = 1;
          q.hai = Math.abs(hai) > 60 ? Math.sign(hai) * Math.max(40, Math.abs(hai) * ngan) : hai;      // chùy nắm sát sẵn: giữ nguyên
          q.nx += G.nx - THE.nx; q.xx += G.xx - THE.xx;
          if (q.ny > 1136) q.ny += G.ny - THE.ny;
          if (q.xy > 1136) q.xy += G.xy - THE.xy;
          if ((q.gy || 0) >= -8) q.dy += L.ha;
          if (dam && t > cham + .065 && t <= m1 + .001) q.dx -= 55;      // thu đâm: trọng tâm lùi về chân sau
          canBang(q);
          while (Math.abs(q.hai) > 40 && lechTay(q, vk) > 4) q.hai -= Math.sign(q.hai) * 10;          // tay xa với không tới thì nắm gần lại
        }
        return [gio(t), q, ...con];
      });
      for (const i of [M.k.length - 1, 1]) {                     // vào / ra thế thủ: bàn chân phải dời xa thì nhấc lên
        const [ta, p] = M.k[i - 1], [tb, q] = M.k[i], dich = c => Math.abs(q[c] + q.gx - p[c] - p.gx);
        const c = dich('xx') >= dich('nx') ? 'xx' : 'nx';
        if (dich(c) <= 60 || p.gy < -8 || q.gy < -8) continue;
        const g = {}; for (const k_ in q) g[k_] = typeof q[k_] === 'number' && typeof p[k_] === 'number' ? (p[k_] + q[k_]) / 2 : q[k_];
        g[c === 'xx' ? 'xy' : 'ny'] = 1100; g.vet = 0;
        M.k.splice(i, 0, [tron((ta + tb) / 2), g, 'thang']);
      }
      for (const c of ['cham', 'moc']) M[c] = M[c].map(gio);
      for (const c of ['noi_vao', 'noi_da', 'noi_ra']) if (M[c] !== undefined) M[c] = gio(M[c]);
      if (M.xoayVong) M.xoayVong = [gio(M.xoayVong[0]), gio(M.xoayVong[1]), ...M.xoayVong.slice(2)];
      M.ten = ten; M.vk = vk; M.sua = true;
      DONG[id] = M;
    };
    for (const [ten_, [nguon, ten, ...tay]] of Object.entries(L.don)) mot(vk + '_' + ten_, 'kd_' + nguon, ten, tay);
    for (const [nguon, [ten, A]] of Object.entries(NOI)) mot(vk + '_' + nguon, nguon, ten, [nguon === 'kn_ha_keo' && vk !== 'chuy' ? [150, 70, 22] : A, null, null]);
  }
  for (const id in DONG) if ((goc.DONG[id] || {}).chinh_tay) delete DONG[id];   // người dùng đã sửa tay: không đè
  return { DONG };
};
