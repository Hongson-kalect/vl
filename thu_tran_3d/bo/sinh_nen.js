// Đòn NỆN ĐẤT chạm đất thật. Chạy trong trang xem_bo: await sinhNen(w) → { DONG, do }
//   nen_dau: chỉ đầu vũ khí bổ xuống đất, cán còn chếch      nen_ca: CẢ CÂY nằm ngang trên mặt đất (tay sát đất, chân sau duỗi dài) — theo hình người dùng vẽ
// Thân + chân + nhịp lấy của kd_bo_dat; góc cổ tay tại lúc chạm được GIẢI để mũi vũ khí nằm đúng mặt đất.
window.sinhNen = async w => {
  const goc = await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json());
  const THE = w.eval('({ ...THE })'), DAT = w.eval('DAT'), tron = x => Math.round(x * 1000) / 1000;
  const DO = w.eval(`((p, vk) => { NV.vuKhi = vk; const S = NV.tinh(p, 0), M = S.B.gan3, nam = KHOP.gan.cam, V = vk && VU_KHI[vk];
    const L = V ? V.mui - V.tam[0] : (KIEM.mui || KIEM.dai || 400) - (KIEM.mui ? KIEM.tam[0] : 0), a = goc(KHOP.gan.khuyu, KHOP.gan.co_tay) - 90;
    return { nam: ap(S.G, ap(M, nam)), mui: ap(S.G, ap(M, [nam[0] + L * Math.cos(rad(a)), nam[1] + L * Math.sin(rad(a))])), L }; })`);
  const DS = { kd: [undefined, 'THE'], dao: ['dao'], gay: ['gay'], thuong: ['thuong'], chuy: ['chuy'] };
  // dáng tay: lấy đà (giơ quá đầu), lúc chạm [au, af]
  // tamCao: bàn tay cách mặt đất bao nhiêu lúc chạm; muiCao: mũi cách đất; sau / truoc: bàn chân dời thêm
  const KIEU = { nen_dau: { ten: 'Nện đầu xuống đất', tay: [68, 52], tamCao: 190, muiCao: 0, cui: 8, sau: -40, truoc: 10 },
                 nen_ca: { ten: 'Nện cả cây xuống đất', tay: [92, 88], muiCao: 30, cui: 0, sau: -170, truoc: 20, dang: { sp: 60, hd: -36, dy: 430, nx: 140 } } };   // dang: dò số để tay sát đất mà gối không lún sàn
  const DONG = {}, thongSo = {};
  for (const [tien, [vk]] of Object.entries(DS)) {
    const G = vk ? w.eval(`({ ...THE, ...tuThe('thu_${vk}', 0) })`) : THE;
    for (const [kieu, K] of Object.entries(KIEU)) {
      const M = JSON.parse(JSON.stringify(goc.DONG.kd_bo_dat)), [m0, m1] = M.moc, cham = M.cham[0], cuoi = M.k.at(-1)[0];
      const thu = [G.au, G.af, G.sw], da = [-40, -106, -26], ha = [K.tay[0], K.tay[1], -20];
      const giua = (A, B, u) => A.map((a, i) => a + (B[i] - a) * u);
      M.k = M.k.map(([t, p, ...con], i) => {
        let q = { ...THE, ...p };
        if (i === 0 || i === M.k.length - 1) return [t, { ...G, gx: q.gx || 0, vet: 0 }, ...con];
        const chamDat = t >= cham - .001 && t <= m1 + .001;
        const [au, af, sw] = t < m0 * .75 ? giua(thu, da, t / (m0 * .75)) : t <= m0 + .001 ? da : t < cham - .001 ? giua(da, ha, (t - m0) / (cham - m0))
          : t <= m1 + .001 ? ha : giua(ha, thu, Math.min(1, (t - m1) / ((cuoi - m1) * .85)));
        Object.assign(q, { au, af, sw, hai: vk ? G.hai || 0 : 0, ngan: 1, ku: 1, kf: 1 });
        q.nx += G.nx - THE.nx + K.sau; q.xx += G.xx - THE.xx + K.truoc;
        if (q.ny > 1136) q.ny += G.ny - THE.ny;
        if (q.xy > 1136) q.xy += G.xy - THE.xy;
        if (chamDat) {
          if (K.dang) Object.assign(q, K.dang);
          else { q.sp += K.cui; q.hd -= K.cui * .7; for (let n = 0; n < 40 && DAT - DO(q, vk).nam[1] > K.tamCao; n++) q.dy += 8; }      // hạ hông tới khi tay đủ thấp
          let tot = null;                                         // cổ tay: góc nào đưa mũi sát mặt đất nhất
          for (let s = -120; s <= -8; s += 1) { q.sw = s; const d = DO(q, vk), lech = Math.abs(d.mui[1] - (DAT - K.muiCao)); if (d.mui[0] > d.nam[0] && (!tot || lech < tot.lech)) tot = { s, lech, d }; }
          q.sw = tot.s;
          if (Math.abs(t - cham) < .002) thongSo[tien + '_' + kieu] = { tay: Math.round(DAT - tot.d.nam[1]), dy: Math.round(q.dy), lech: Math.round(tot.d.mui[1] - DAT), chec: Math.round(Math.atan2(tot.d.mui[1] - tot.d.nam[1], tot.d.mui[0] - tot.d.nam[0]) * 180 / Math.PI) };
        }
        return [t, q, ...con];
      });
      for (const i of [M.k.length - 1, 1]) {                     // vào / ra thế thủ: bàn chân phải dời xa thì nhấc lên
        const [ta, p] = M.k[i - 1], [tb, q] = M.k[i], dich = c => Math.abs(q[c] + q.gx - p[c] - p.gx);
        const c = dich('xx') >= dich('nx') ? 'xx' : 'nx';
        if (dich(c) <= 60 || p.gy < -8 || q.gy < -8) continue;
        const g = {}; for (const k_ in q) g[k_] = typeof q[k_] === 'number' && typeof p[k_] === 'number' ? (p[k_] + q[k_]) / 2 : q[k_];
        g[c === 'xx' ? 'xy' : 'ny'] = 1100; g.vet = 0;
        M.k.splice(i, 0, [tron((ta + tb) / 2), g, 'thang']);
      }
      M.ten = K.ten; M.nen = kieu.slice(4); M.sua = true;
      if (vk) M.vk = vk; else delete M.vk;
      DONG[tien + '_' + kieu] = M;
    }
  }
  for (const id in DONG) if ((goc.DONG[id] || {}).chinh_tay) delete DONG[id];   // người dùng đã sửa tay: không đè
  return { DONG, thongSo };
};
