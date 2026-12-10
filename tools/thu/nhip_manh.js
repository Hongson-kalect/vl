// Đổi nhịp động tác theo kiểu "mạnh, dứt khoát" (chốt 2026-12-10): GIỮ NGUYÊN DÁNG, chỉ đổi giây + kiểu tăng tốc.
// Chạy MỘT LẦN trong console trang xuong2.html?ngang:  await import('./...') hoặc dán cả file; gọi nhipManh(false) để xem thử, nhipManh(true) để lưu.
window.nhipManh = async function (luu) {
  const BO = new Set(['bat_lui', 'ne']);                     // đã làm tay
  const NGA = /^(nga|nga_ngua|nga_sap)$/, DEU = { trung: .7, day_ngua: .72, day_sap: .72, lon_day: .75, van_khi: .75, ne_xoay: .72, du_than_tien: .82, du_than_lui: .82, luot_tien: .85, luot_lui: .85 };
  const tron = v => Math.round(v * 100) / 100;
  const kq = {}, moi = {};
  for (const [ten, D] of Object.entries(DONG)) {
    if (!D.k || D.ghep || D.lap || BO.has(ten) || ten.startsWith('the_') || /^dm_.*_the\d/.test(ten)) continue;
    const N = JSON.parse(JSON.stringify(D)), k = D.k, cu = k.map(m => m[0]), p = k.map(m => khoa(m[1]));
    const h = cu.slice(1).map((t, i) => t - cu[i]);
    let loai = h.map(() => '');
    if (ten === 'bat_tien') {                                // cùng công thức bật xa lui: đỉnh tốc sớm, giảm đều
      const T = [0, .1, .17, .25, .31, .45, .55, .66, .75, 1.04];
      const gx = [0, -73, -64, 600, 1150, 1850, 2200, 2380, 2400, 2400], gy = [0, 2, 2, -300, -490, -580, -300, 0, 0, 0];
      N.k.forEach((m, i) => { m[0] = T[i]; m[1].gx = gx[i]; m[1].gy = gy[i]; });
    } else if (NGA.test(ten) || DEU[ten]) {
      const he = DEU[ten] || .85; let t = 0;
      for (let i = 1; i < k.length; i++) { t += Math.max(.025, h[i - 1] * he); N.k[i][0] = tron(t); }
    } else {
      // đoạn ra đòn: đi tới mốc chạm, hoặc tới mốc đang có vệt kiếm
      const cham = D.cham == null ? [] : [].concat(D.cham);
      const ra = h.map((_, i) => p[i + 1].vet > .02);
      for (const c of cham) { const j = cu.findIndex(t => t >= c - .005); if (j > 0) ra[j - 1] = true; }
      if (!ra.some(Boolean)) {                               // không có vệt, không có mốc chạm: đoạn vung nhanh nhất
        const toc = h.map((x, i) => Math.max(...['au', 'af', 'sw', 'bu', 'bf'].map(q => Math.abs(p[i + 1][q] - p[i][q]))) / x);
        const m = Math.max(...toc); toc.forEach((v, i) => { if (v >= m * .6) ra[i] = true; });
        for (let i = 1; i < h.length; i++) if (ra[i - 1] && h[i] <= .06) ra[i] = true;     // cung quét chia nhiều mốc sát nhau
        for (let i = h.length - 2; i >= 0; i--) if (ra[i + 1] && h[i] <= .06) ra[i] = true;
      }
      const dau = ra.indexOf(true), cuoi = ra.lastIndexOf(true);
      let t = 0;
      for (let i = 0; i < h.length; i++) {
        let d, e = null;
        if (ra[i] && h[i] > .15) { d = h[i] * .72; loai[i] = 'keo'; }           // chuyển động kéo dài (xoay vòng): chỉ nhanh hơn, không nén thành giật
        else if (ra[i]) {                                    // phát lực: rất ngắn; vào là đạt tốc độ ngay, đoạn cuối hãm gấp
          d = Math.max(.035, Math.min(h[i] * .6, .06)); e = ra[i + 1] ? 'thang' : 'ra'; loai[i] = 'ra';
        } else if (i < dau) { d = Math.max(.035, h[i] * .75); loai[i] = 'thu'; }          // lấy đà
        else if (ra[i - 1] && i === cuoi + 1) { d = i === h.length - 1 ? Math.max(.12, h[i] * .65)      /* đoạn cuối gồm cả thu thế */ : Math.max(.08, Math.min(h[i], .12)); loai[i] = 'ghim'; } // ghim dáng sau đòn cho thấy lực
        else if (i < cuoi) { d = Math.max(.035, h[i] * .65); loai[i] = 'noi'; }           // nối giữa hai đòn
        else { d = Math.max(.04, h[i] * .6); loai[i] = 've'; }                            // thu thế
        t += d; N.k[i + 1][0] = tron(t); if (e) N.k[i + 1][2] = e;
      }
    }
    const moiT = N.k.map(m => m[0]);
    const doi = x => { let i = 1; while (i < cu.length - 1 && x > cu[i]) i++; return tron(moiT[i - 1] + (x - cu[i - 1]) / (cu[i] - cu[i - 1]) * (moiT[i] - moiT[i - 1])); };
    if (D.cham != null) N.cham = Array.isArray(D.cham) ? D.cham.map(doi) : doi(D.cham);
    if (D.xoayVong) N.xoayVong = [doi(D.xoayVong[0]), doi(D.xoayVong[1]), ...D.xoayVong.slice(2)];
    if (D.de) N.de = [doi(D.de[0]), doi(D.de[1]), ...D.de.slice(2)];
    moi[ten] = N; kq[ten] = { cu, moi: moiT, loai: loai.join(',') };
  }
  if (luu) {
    const f = await (await fetch('xuong2n/dong_tac.json', { cache: 'reload' })).json();
    Object.assign(f.DONG, moi);
    const r = await fetch('/luu', { method: 'POST', headers: { 'X-Luu': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
    if (!r.ok) throw new Error(r.status);
  }
  return kq;
};
