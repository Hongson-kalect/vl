/* M6 «Vẽ lại nét» — LUẬT (185 §3.3). Một nét hiện de.xem ms rồi tan; vẽ lại bằng một nét (đặt ngón, kéo, nhấc là chấm). Nét ngắn hơn ts.ngan thì bỏ qua (chạm nhầm).
   Độ khớp: lấy mẫu lại cả hai nét đều theo chiều dài (N điểm), đưa về cùng trọng tâm và cùng cỡ (bán kính quân phương 1), lấy khoảng cách trung bình d (thử cả hai chiều vẽ). d = 0 → 100, d = sai số cho phép → 60, gấp đôi → 0. Không chuẩn hoá góc: vẽ xoay đi là khác.
   Bộ mẫu ở thu_thach.json: mau, mau_thu; mỗi mẫu { muc, diem: [[x, y] 0–1 trong ô vuông] }. ts: muc · xem ms hiện nét (× hệ số vùng) · ss sai số cho phép (× hệ số vùng) · giay s để vẽ · san sàn hệ số vùng (độ chắc thấp không bắt vẽ như in) · ngan · co cỡ ô vuông (bề rộng khung). */
(function () {
  'use strict'; if (!window.TRO) return;
  const TL = TRO.D.ti_le, N = 64;
  const chieuDai = p => { const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return c; };
  const tai = (p, c, s) => { let i = 1; while (i < p.length - 1 && c[i] < s) i++; const l = c[i] - c[i - 1], u = l ? TRO.kep((s - c[i - 1]) / l, 0, 1) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]; };
  const chuan = p => {
    const c = chieuDai(p), L = c[c.length - 1], q = []; for (let i = 0; i < N; i++) q.push(tai(p, c, L * i / (N - 1)));
    const x = q.reduce((a, v) => a + v[0], 0) / N, y = q.reduce((a, v) => a + v[1], 0) / N, r = Math.sqrt(q.reduce((a, v) => a + (v[0] - x) ** 2 + (v[1] - y) ** 2, 0) / N) || 1;
    return q.map(v => [(v[0] - x) / r, (v[1] - y) / r]);
  };
  const lech = (a, b) => { let x = 0, y = 0; for (let i = 0; i < N; i++) { x += Math.hypot(a[i][0] - b[i][0], a[i][1] - b[i][1]); y += Math.hypot(a[i][0] - b[N - 1 - i][0], a[i][1] - b[N - 1 - i][1]); } return Math.min(x, y) / N; };
  // làm mượt nét người chơi (bỏ răng cưa do run tay)
  const muot = p => { for (let k = 0; k < 2; k++) p = p.map((v, i) => i && i < p.length - 1 ? [(p[i - 1][0] + 2 * v[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * v[1] + p[i + 1][1]) / 4] : v); return p; };
  // đề từ một mẫu cụ thể: nét đặt giữa khung, đơn vị bề rộng khung (ca kiểm dùng để quét mọi mẫu)
  const tuMau = (m, lat, ts, he) => {
    const net = m.diem.map(q => [0.5 + ((lat ? 1 - q[0] : q[0]) - 0.5) * ts.co, 0.5 / TL + (q[1] - 0.5) * ts.co]), xem = Math.round(ts.xem * Math.max(ts.san, he) / 10) * 10;
    return { net, xem, ss: ts.ss * Math.max(ts.san, he), ngan: ts.ngan, han: xem + ts.giay * 1000 };
  };
  TRO.dangKy('M6', {
    tuMau, chuan, lech,
    taoDe(c) {
      const s = c.ts, kho = c.thu ? s.mau_thu : s.mau, bo = kho.filter(m => m.muc === s.muc), ds = bo.length ? bo : kho;
      return tuMau(ds[Math.floor(c.r() * ds.length)], c.r() < 0.5, s, c.he);
    },
    batDau: () => ({ ve: false, p: [], dai: 0 }),                       // p: nét người chơi (đơn vị bề rộng khung); ve: đang vẽ
    buoc(tt, dt, nhap, de) {
      const them = (q, buocMin) => { const c = tt.p[tt.p.length - 1], l = Math.hypot(q[0] - c[0], q[1] - c[1]); if (l >= buocMin && tt.p.length < 600) { tt.p.push(q); tt.dai += l; } };
      for (const e of nhap) {
        if (e.t < de.xem || tt.xong) continue;
        const q = [e.x, e.y / TL];
        if (e.kieu === 'cham') { tt.ve = true; tt.p = [q]; tt.dai = 0; }
        else if (!tt.ve) continue;
        else if (e.kieu === 'keo') them(q, 0.008);                       // lọc run tay: chỉ nhận khi đi đủ xa
        else { them(q, 0.001); tt.ve = false; if (tt.dai >= de.ngan) tt.xong = true; else { tt.p = []; tt.dai = 0; } }
      }
    },
    diem(tt, de) {
      if (tt.p.length < 2 || tt.dai < de.ngan) return 0;
      const u = lech(chuan(de.net), chuan(muot(tt.p))) / de.ss;
      return u <= 1 ? 100 - 40 * u : 60 * (2 - u);
    },
    vung: de => de.ss,
    mau(tt, de) {
      if (tt.t < de.xem) return null;
      const c = chieuDai(de.net), L = c[c.length - 1], s = (tt.t - de.xem) * 0.0007, q = tai(de.net, c, Math.min(L, s)), e = { x: q[0], y: q[1] * TL };
      if (!tt.ve) return [Object.assign({ kieu: 'cham' }, e)];
      return [Object.assign({ kieu: s < L ? 'keo' : 'nha' }, e)];
    }
  });
})();
