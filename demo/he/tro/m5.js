/* M5 «Đánh tan hạt» — LUẬT (185 §3.3). Hạt linh khí bay từ hai bên vào giữa; chạm nửa màn có hạt tạp (khác hành) thì tan hạt tạp gần giữa nhất bên đó, chạm nửa không có hạt tạp là trượt.
   Độ khớp = 100 − % hạt tạp lọt vào giữa − truot mỗi lần trượt. Hạt bay giay_bay = bay × hệ số vùng (độ chắc lớn thì chậm hơn).
   Hạt tạp đi thành chùm (chum hạt sát nhau cùng bên) để mỗi bên có lúc trống: chạm bừa theo nhịp sẽ trượt nhiều.
   ts: giay ms · bay ms từ mép vào giữa · tap số hạt tạp · chum hạt tạp mỗi chùm · lanh số hạt lành (cùng hành, chỉ để nhìn) · truot điểm trừ. */
(function () {
  'use strict'; if (!window.TRO) return;
  const CUNG_CHUM = 220;                                        // ms giữa hai hạt trong một chùm
  const lot = (tt, de, t) => { de.hat.forEach((h, i) => { if (h.tap && !tt.a[i] && h.t0 + de.bay <= t) tt.a[i] = 2; }); };
  // hạt tạp còn chạm được lúc t ở bên «ben», gần giữa nhất (ra sớm nhất); −1 nếu không có
  const gan = (tt, de, t, ben) => de.hat.findIndex((h, i) => h.tap && !tt.a[i] && h.ben === ben && h.t0 <= t && t < h.t0 + de.bay);
  TRO.dangKy('M5', {
    gan,
    taoDe(c) {
      const s = c.ts, bay = Math.round(s.bay * c.he), tu = 400, den = s.giay - bay - 100 - CUNG_CHUM * s.chum, hanh = Math.floor(c.r() * 5);
      const khac = () => (hanh + 1 + Math.floor(c.r() * 4)) % 5, hat = [], so = Math.ceil(s.tap / s.chum), dau = c.r() < 0.5 ? 0 : 1;
      let con = s.tap;
      for (let b = 0; b < 2; b++) {
        const n = b ? Math.floor(so / 2) : Math.ceil(so / 2), ben = b ? 1 - dau : dau;
        for (let i = 0; i < n; i++) {
          const t = tu + (den - tu) * (i + 0.15 + 0.7 * c.r()) / n, y = 0.2 + 0.6 * c.r(), h = khac();
          for (let j = 0; j < s.chum && con > 0; j++, con--) hat.push({ t0: Math.round(t + j * CUNG_CHUM), ben, y: y + 0.08 * j, tap: 1, h });
        }
      }
      for (let i = 0; i < s.lanh; i++) hat.push({ t0: Math.round(tu + (den - tu) * (i + c.r()) / s.lanh), ben: c.r() < 0.5 ? 0 : 1, y: 0.15 + 0.7 * c.r(), tap: 0, h: hanh });
      hat.sort((a, b) => a.t0 - b.t0);
      return { hanh, hat, bay, tru: s.truot, han: s.giay };
    },
    batDau: de => ({ a: de.hat.map(() => 0), truot: 0, cham: [] }),   // a: 0 đang bay (hoặc chưa ra), 1 đã tan, 2 lọt vào; cham: [t, bên, trúng] lần chạm cuối
    buoc(tt, dt, nhap, de) {
      for (const e of nhap) {
        if (e.kieu !== 'cham') continue; lot(tt, de, e.t);
        const ben = e.x < 0.5 ? 0 : 1, i = gan(tt, de, e.t, ben);
        if (i < 0) tt.truot++; else tt.a[i] = 1;
        tt.cham = [e.t, ben, i < 0 ? 0 : 1];
      }
      lot(tt, de, tt.t + dt);
    },
    diem(tt, de) { const tong = de.hat.reduce((a, h) => a + h.tap, 0), l = tt.a.filter(x => x === 2).length; return 100 - 100 * l / tong - tt.truot * de.tru; },
    vung: de => de.bay,
    // người chơi giả: hạt tạp bay được 30 % đường thì chạm
    mau(tt, de) {
      const i = de.hat.findIndex((h, j) => h.tap && !tt.a[j] && tt.t >= h.t0 + 0.3 * de.bay); if (i < 0) return null;
      const x = de.hat[i].ben ? 0.75 : 0.25; return [{ kieu: 'cham', x }, { kieu: 'nha', x }];
    }
  });
})();
