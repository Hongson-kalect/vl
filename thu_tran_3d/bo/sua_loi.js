// Vá lỗi cơ học (chạy trong combo.html: await suaLoi(w) → { DONG, bao }), không đụng đòn chỉnh tay:
//  1. chân đứng bị trượt → đổi thành bước nhấc chân   2. trọng tâm ra ngoài chân đế → kéo hông về
//  3. mũi vũ khí cắm quá sàn giữa hai khung khoá → thêm khung tại chỗ đó rồi nâng cổ tay / co hình
// Khung chèn thêm lấy đúng tư thế đang nội suy nên đường tay giữ nguyên.
window.suaLoi = async w => {
  const goc = (await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json())).DONG;
  w.G_ = JSON.stringify(goc);
  return JSON.parse(w.eval(`(() => {
    const G = JSON.parse(window.G_), DATY = 1148, ra = {}, bao = { sua: 0, con: [] };
    const ids = Object.keys(G).filter(k => /^(kd|dao|doan|gay|thuong|chuy|cung|gd)_/.test(k) && G[k].moc && !G[k].chinh_tay);
    const T_ = M => M.k[M.k.length - 1][0];
    const do_ = id => { const D = DONG[id], T = T_(D), loi = { can: [], truot: [], san: [] }; NV.vuKhi = D.vk;
      const V = D.vk && VU_KHI[D.vk], L = D.tay_khong ? 0 : V ? V.mui - V.tam[0] : KIEM.mui - KIEM.tam[0]; let tr = null;
      for (let t = 0; t <= T + 1e-6; t += 1 / 60) { const p = tuThe(id, t), S = NV.tinh(p, 0), B = S.B, w_ = (M, a) => ap(S.G, ap(M, a));
        const tam = w_(B.chau, KHOP.chau)[0] * .6 + w_(B.lung, KHOP.co)[0] * .4;
        const tx = [p.nx + p.gx, p.xx + p.gx], dung = [p.ny, p.xy].map(y => y > DATY - 12), tren = (p.gy || 0) < -8 || (!dung[0] && !dung[1]);
        if (!tren) { const x = tx.filter((_, i) => dung[i]), lo = Math.min(...x) - 70, hi = Math.max(...x) + 90; if (tam < lo || tam > hi) loi.can.push([t, tam < lo ? tam - lo : tam - hi]); }
        if (tr && !tren && !tr.tren) for (let i = 0; i < 2; i++) if (dung[i] && tr.dung[i] && Math.abs(tx[i] - tr.tx[i]) > 7) loi.truot.push([t, i]);
        tr = { tx, dung, tren };
        if (L && D.vk !== 'cung' && !D.nen) { const y = w_(B.kiem, [KHOP.gan.cam[0] + L, KHOP.gan.cam[1]])[1] - DAT; if (y > 24) loi.san.push([t, y]); } }
      return loi; };
    const xau = e => (e.can.length > 3 ? e.can.length : 0) + (e.truot.length > 4 ? e.truot.length : 0) + e.san.length;
    // chèn khung tại t (nếu chưa có khung nào sát đó); đoạn bị cắt chuyển sang nội suy thẳng qua các mẫu
    const chen = (id, ts) => { const k = DONG[id].k, mau = ts.filter(t => k.every(m => Math.abs(m[0] - t) > .012)).map(t => [+t.toFixed(3), { ...tai(id, t) }, 'thang']);
      for (const m of mau) { const i = k.findIndex(x => x[0] > m[0]); if (i > 0) { k.splice(i, 0, m); if (k[i + 1][2] !== 'tron') k[i + 1][2] = 'thang'; } }
      return mau; };
    for (const id of ids) {
      const dau = do_(id); if (!xau(dau)) continue;
      const M0 = JSON.parse(JSON.stringify(DONG[id])), D = DONG[id];
      // 1. trượt → nhấc chân
      let e = dau;
      if (e.truot.length > 4) for (const chan of [0, 1]) {
        const cy = chan ? 'xy' : 'ny', luc = e.truot.filter(x => x[1] === chan).map(x => x[0]);
        const doan = new Set(luc.map(t => D.k.findIndex(m => m[0] >= t - 1e-6)).filter(i => i > 0));
        for (const [a, b] of [...doan].map(i => [D.k[i - 1], D.k[i]])) {
          const d = b[0] - a[0]; if (d < .03) continue;
          chen(id, [a[0] + d * .22, a[0] + d * .5, a[0] + d * .78]);
          for (const m of D.k) if (m[0] > a[0] + .001 && m[0] < b[0] - .001) m[1][cy] = Math.min(m[1][cy], DATY - 34);
        }
      }
      // 2. trọng tâm
      for (let lan = 0; lan < 8; lan++) {
        e = do_(id); if (e.can.length <= 3) break;
        const day = new Map();
        for (const [t, du] of e.can) { let i = 1; for (let j = 1; j < D.k.length - 1; j++) if (Math.abs(D.k[j][0] - t) < Math.abs(D.k[i][0] - t)) i = j;
          if (Math.abs(du) > Math.abs(day.get(i) || 0)) day.set(i, du); }
        for (const [i, du] of day) D.k[i][1].dx = Math.round((D.k[i][1].dx || 0) - Math.sign(du) * Math.min(60, Math.abs(du) + 8));
      }
      // 3. sàn
      for (let lan = 0; lan < 10; lan++) {
        e = do_(id); if (!e.san.length) break;
        const sau = e.san.reduce((a, b) => b[1] > a[1] ? b : a);
        chen(id, [sau[0]]);
        const i = D.k.reduce((n, m, j) => Math.abs(m[0] - sau[0]) < Math.abs(D.k[n][0] - sau[0]) ? j : n, 0), p = D.k[i][1];
        if (i === 0 || i === D.k.length - 1) break;
        const thu = d => { const sw = p.sw; p.sw = Math.max(-120, Math.min(-10, sw + d)); NV.vuKhi = D.vk; const S = NV.tinh(tuThe(id, D.k[i][0]), 0);
          const V = D.vk && VU_KHI[D.vk], L = V ? V.mui - V.tam[0] : KIEM.mui - KIEM.tam[0]; const y = ap(S.G, ap(S.B.kiem, [KHOP.gan.cam[0] + L, KHOP.gan.cam[1]]))[1]; p.sw = sw; return y; };
        const len = thu(-10), xuong = thu(10), nay = thu(0);
        if (Math.min(len, xuong) < nay - 4) p.sw = Math.max(-120, Math.min(-10, p.sw + (len < xuong ? -10 : 10)));
        else p.ngan = Math.max(.3, (p.ngan ?? 1) - .08);
      }
      e = do_(id);
      if (xau(e) < xau(dau)) { ra[id] = D; bao.sua++; } else DONG[id] = M0;
      if (xau(e)) bao.con.push(id + ' c' + e.can.length + ' t' + e.truot.length + ' s' + e.san.length);
    }
    return JSON.stringify({ DONG: ra, bao });
  })()`));
};
