// Sinh bộ CUNG: thế bắn + cận chiến. Chạy trong trang xem_bo: await sinhCung(w) → { DONG }
// Bắn: tay gần cầm cung chĩa theo hướng ngắm; tay kéo được GIẢI để nằm trên đường tên (xuong2n/cung_ten.js vẽ dây + mũi tên).
// Cận chiến: thân + chân mượn đòn kiếm / găng cùng loại, tay viết riêng.
window.sinhCung = async w => {
  const goc = await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json());
  const THE = w.eval('({ ...THE })'), G = w.eval(`({ ...THE, ...tuThe('thu_cung', 0) })`), tron = x => Math.round(x * 1000) / 1000;
  const lay = (id, t) => w.eval(`({ ...THE, ...tuThe('${id}', ${t}) })`);
  const pha = (a, b, u) => { const r = { ...a }; for (const k in b) if (typeof b[k] === 'number' && typeof a[k] === 'number') r[k] = a[k] + (b[k] - a[k]) * u; return r; };
  const kep = u => Math.max(0, Math.min(1, u)), em = u => (u = kep(u)) * u * (3 - 2 * u);
  const taySau = w.eval(`((p) => { NV.vuKhi = 'cung'; const S = NV.tinh(p, 0); return { keo: ap(S.G, ap(S.B.xa3, KHOP.xa.nam)), cam: ap(S.G, ap(S.B.gan3, KHOP.gan.cam)) }; })`);
  // tay kéo: tìm bu / bf để bàn tay nằm cách tay cầm cung một đoạn d về phía sau theo hướng ngắm th
  const giaiKeo = (q, th, d) => {
    const dich = cam => [cam[0] - d * Math.cos(th * Math.PI / 180), cam[1] - d * Math.sin(th * Math.PI / 180)];
    let tot = { e: 1e9, bu: q.bu, bf: q.bf };
    const thu = (bu, bf) => { if (bu - bf < 0 || bu - bf > 158) return; const o = taySau({ ...q, bu, bf, hai: 0 }), t = dich(o.cam), e = Math.hypot(o.keo[0] - t[0], o.keo[1] - t[1]); if (e < tot.e) tot = { e, bu, bf }; };
    for (let bu = -20; bu <= 200; bu += 10) for (let bf = bu - 150; bf <= bu; bf += 10) thu(bu, bf);
    const t0 = { ...tot };
    for (let i = -9; i <= 9; i += 1.5) for (let j = -9; j <= 9; j += 1.5) thu(t0.bu + i, t0.bf + j);
    return tot;
  };
  const dung = t => ({ ...G, dy: G.dy + 20, nx: G.nx - 20, xx: G.xx + 50, gx: 0 });
  const dichChan = (s, t) => {                                   // thân mượn đòn kiếm: dời chân theo độ rộng thế cầm cung
    const q = lay(s, t); q.nx += G.nx - THE.nx; q.xx += G.xx - THE.xx; if ((q.gy || 0) >= -8) q.dy += 24; return q;
  };
  const DONG = {};

  // ---------- THẾ BẮN: than(t) → thân + chân; luot = [[lắp tên, kéo hết, buông], ...]
  const ban = (id, ten, than, luot, het, ngam, them = {}) => {
    const gio = new Set([0, het, ...(them.gio || [])]);
    for (const [a, b, c] of luot) [a, tron(a + (b - a) * .5), b, tron(c - .03), c, tron(c + .05), tron(c + .13)].forEach(t => t > 0 && t < het && gio.add(t));
    const ts = [...gio].sort((a, b) => a - b).filter((t, i, ds) => !i || t - ds[i - 1] > .018 || luot.some(l => l[2] === t));
    const k = ts.map((t, i) => {
      let q = than(t);
      if (i === 0 || i === ts.length - 1) return [t, { ...G, gx: q.gx || 0, vet: 0 }, 'tron'];
      const dau = luot[0][0], cuoi = luot[luot.length - 1][2], len = em(t / dau) * (1 - em((t - cuoi - .14) / (het - cuoi - .16)));
      // đoạn kéo hiện tại
      const l = luot.find(x => t <= x[2] + .13) || luot[luot.length - 1], [a, b, c] = l;
      const d = t <= a ? 80 : t < b ? 80 + 220 * em((t - a) / (b - a)) : t <= c ? 300 : 300 + 90 * em((t - c) / .05);
      q = { ...q, au: pha(G, { au: ngam + 2 }, len).au, af: pha(G, { af: ngam - 2 }, len).af, sw: pha(G, { sw: -88 }, len).sw, hai: 0, ngan: 1, ku: 1, kf: 1, vet: 0 };
      const sau = pha(G, { sp: Math.max(-14, Math.min(16, ngam * .35)) - 3 }, len); q.sp = q.sp + sau.sp - G.sp; q.hd = pha(q, { hd: -ngam * .15 }, len).hd;
      const o = giaiKeo(q, ngam, d);
      q.bu = G.bu + (o.bu - G.bu) * len; q.bf = G.bf + (o.bf - G.bf) * len;
      return [t, q, Math.abs(t - c - .05) < .002 ? 'thang' : 'tron'];
    });
    DONG[id] = { ten, tien: true, vk: 'cung', sua: true, cham: luot.map(x => x[2]), moc: [luot[0][1], tron(luot[luot.length - 1][2] + .12)], muiTen: luot.map(x => [x[0], x[2]]),
      noi_vao: 0, noi_da: 0, noi_ra: tron(Math.min(het, luot[luot.length - 1][2] + .16)), ...(them.m || {}), k };
  };
  const dungDo = t => { const d = dung(t); return d; };
  ban('cung_ban', 'Bắn thẳng', dungDo, [[.14, .34, .48]], .88, 0);
  ban('cung_ban_cao', 'Bắn lên cao', dungDo, [[.14, .36, .5]], .9, -34);
  ban('cung_ban_thap', 'Bắn chúc xuống', dungDo, [[.14, .34, .48]], .88, 22);
  ban('cung_lien_chau', 'Liên châu tiễn', dungDo, [[.12, .26, .34], [.48, .58, .64], [.78, .88, .94]], 1.3, 0);
  ban('cung_nho_luc', 'Giương hết lực', t => pha(dung(t), { dy: G.dy + 75, sp: -8, nx: G.nx - 60, xx: G.xx + 70 }, em((t - .1) / .3) * (1 - em((t - .95) / .25))), [[.16, .55, .85]], 1.3, -2);
  const quy = lay('kd_bo_dat', .6);
  ban('cung_quy', 'Quỳ bắn', t => pha(dung(t), { dy: quy.dy, nx: quy.nx + G.nx - THE.nx, ny: quy.ny, xx: quy.xx + G.xx - THE.xx, xy: quy.xy }, em(t / .18) * (1 - em((t - .7) / .25))), [[.2, .4, .54]], 1.0, -6, { gio: [.06, .12] });
  ban('cung_nhay', 'Nhảy bắn', t => dichChan('kn_nhay', t), [[.14, .34, .46]], .96, 26, { gio: goc.DONG.kn_nhay.k.map(m => m[0]) });
  ban('cung_lui', 'Nhảy lùi bắn', t => dichChan('kd_lui_chem', t), [[.1, .28, goc.DONG.kd_lui_chem.cham[0]]], goc.DONG.kd_lui_chem.k.at(-1)[0], 4, { gio: goc.DONG.kd_lui_chem.k.map(m => m[0]) });
  ban('cung_luot', 'Lướt bắn', t => dichChan('kd_luot_chem', t), [[.1, .3, goc.DONG.kd_luot_chem.cham[0]]], goc.DONG.kd_luot_chem.k.at(-1)[0], 0, { gio: goc.DONG.kd_luot_chem.k.map(m => m[0]) });

  // ---------- CẬN CHIẾN: [au, af, hướng thân cung, bu, bf] cho LẤY ĐÀ → CHẠM → THEO ĐÀ
  const GAN = {
    cung_quat:      ['kd_quet_giua', 'Quật thân cung', [166, 118, 96, 60, -20], [52, 22, -6, 130, 60], [14, -26, -60, 140, 70]],
    cung_bo:        ['kd_cheo_xuong', 'Bổ thân cung', [-30, -96, -150, 80, 0], [56, 32, 6, 125, 50], [104, 82, 56, 130, 60]],
    cung_hat:       ['kd_hat', 'Hất đầu cung', [140, 104, 76, 70, -10], [50, 18, -30, 120, 40], [-8, -48, -92, 130, 60]],
    cung_thuc:      ['kd_dam_giua', 'Thúc đầu cung', [150, 40, -4, 70, -30], [24, 6, -6, 150, 80], [30, 10, -6, 150, 80]],
    cung_gat:       ['kd_gat', 'Gạt bằng cung', [90, 20, -70, 70, -20], [44, -30, -92, 60, -40], [36, -44, -104, 60, -40]],
    cung_dam_ten:   ['kd_dam_giua', 'Đâm bằng mũi tên', [70, 10, -80, 168, 34], [96, 40, -60, 18, 4], [96, 40, -60, 20, 6]],
    cung_cam_ten:   ['kd_dam_cam', 'Cắm tên xuống', [70, 20, -80, -50, -140], [100, 50, -50, 62, 52], [104, 56, -46, 70, 60]],
    cung_da:        ['gd_da_thang', 'Đạp đẩy lui'],
    cung_goi:       ['gd_goi', 'Thúc gối'],
  };
  const thu5 = [G.au, G.af, G.af + G.sw, G.bu, G.bf], giua = (A, B, u) => A.map((a, i) => a + (B[i] - a) * u);
  for (const [id, [nguon, ten, ...tay]] of Object.entries(GAN)) {
    const M = JSON.parse(JSON.stringify(goc.DONG[nguon])), [m0, m1] = M.moc, cham = M.cham[0], cuoi = M.k.at(-1)[0];
    const [A, C, F] = tay;
    M.k = M.k.map(([t, p, ...con], i) => {
      let q = { ...THE, ...p };
      if (i === 0 || i === M.k.length - 1) return [t, { ...G, gx: q.gx || 0, vet: 0 }, ...con];
      const [au, af, can, bu, bf] = !A ? [G.au - 20, G.af - 10, G.af + G.sw - 10, G.bu + 15, G.bf + 25]       // đá / gối: tay giữ cung, hơi mở giữ thăng bằng
        : t < m0 * .75 ? giua(thu5, A, t / (m0 * .75)) : t <= m0 + .001 ? A : t < cham - .001 ? giua(A, C, (t - m0) / (cham - m0))
        : t <= cham + .001 ? C : t <= m1 + .001 ? F : giua(F, thu5, Math.min(1, (t - m1) / ((cuoi - m1) * .85)));
      Object.assign(q, { au, af, sw: Math.max(-120, Math.min(-10, can - af)), bu, bf, hai: 0, ngan: 1, ku: 1, kf: 1, xoe: 0 });
      if (nguon.startsWith('kd_')) { q.nx += G.nx - THE.nx; q.xx += G.xx - THE.xx; if ((q.gy || 0) >= -8) q.dy += 24; }
      return [t, q, ...con];
    });
    M.ten = ten; M.vk = 'cung'; M.sua = true; delete M.tay_khong; delete M.quet;
    if (id.endsWith('_ten')) M.muiTay = [[tron(m0 * .5), tron(m1 + .1)]];
    DONG[id] = M;
  }
  // ---------- đòn nối: giữ tay cầm cung
  for (const [x, ten] of [['kn_luot', 'Lướt áp sát'], ['kn_hup', 'Hụp né'], ['kn_nga', 'Ngả người né'], ['kn_nhay', 'Bật nhảy']]) {
    const M = JSON.parse(JSON.stringify(goc.DONG[x]));
    M.k = M.k.map(([t, p, ...con]) => {
      const q = { ...THE, ...p };
      for (const c of ['au', 'af', 'sw', 'bu', 'bf']) q[c] = G[c];
      q.hai = 0; q.nx += G.nx - THE.nx; q.xx += G.xx - THE.xx;
      return [t, q, ...con];
    });
    M.ten = ten; M.vk = 'cung'; M.sua = true; DONG['cung_' + x] = M;
  }
  for (const id in DONG) if ((goc.DONG[id] || {}).chinh_tay) delete DONG[id];   // người dùng đã sửa tay: không đè
  return { DONG };
};
