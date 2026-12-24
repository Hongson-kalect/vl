/* M1 «Vòng sáng» — LUẬT (185 §3.3). Vòng co từ bán kính 1 về 0; chạm bất kỳ đâu khi vòng nằm trong dải đích. Mỗi nhịp: giữa dải 100, mép 50, trượt 0; độ khớp = trung bình.
   ts: nhip số nhịp · rong bề rộng cả dải (phần bán kính, trước hệ số vùng) · dich [từ, tới] tâm dải · co ms để vòng co từ 1 về 0 · nghi + lech ms nghỉ giữa hai nhịp · som: vòng còn lớn hơn mức này thì cú chạm bị bỏ qua (khỏi mất nhịp vì chạm đúp). */
(function () {
  'use strict'; if (!window.TRO) return;
  const banKinh = (n, t) => 1 - (t - n.t0) / n.co;
  TRO.dangKy('M1', {
    banKinh,
    taoDe(c) {
      const s = c.ts, w = s.rong * c.he / 2, nhip = []; let t = s.nghi;
      for (let i = 0; i < s.nhip; i++) {
        const dich = s.dich[0] + (s.dich[1] - s.dich[0]) * c.r();
        const n = { t0: Math.round(t), co: s.co, dich, w }; n.het = Math.ceil(n.t0 + (1 - dich + w) * s.co);      // het: vòng đã qua hết dải
        nhip.push(n); t = n.het + s.nghi + s.lech * c.r();
      }
      return { nhip, som: s.som, han: nhip[nhip.length - 1].het + 300 };
    },
    batDau: de => ({ i: 0, d: [] }),                                    // i: nhịp đang chờ; d: điểm từng nhịp đã xong
    buoc(tt, dt, nhap, de) {
      const het = t => { while (tt.i < de.nhip.length && t > de.nhip[tt.i].het) { tt.d.push(0); tt.i++; } };
      for (const e of nhap) {
        if (e.kieu !== 'cham') continue; het(e.t);
        const n = de.nhip[tt.i]; if (!n || e.t < n.t0) continue;
        const r = banKinh(n, e.t); if (r > de.som) continue;
        const x = Math.abs(r - n.dich) / n.w; tt.d.push(x <= 1 ? 100 - 50 * x : 0); tt.i++;
      }
      het(tt.t + dt); if (tt.i >= de.nhip.length) tt.xong = true;
    },
    diem: (tt, de) => tt.d.reduce((a, x) => a + x, 0) / de.nhip.length,
    vung: de => de.nhip[0].w,
    mau(tt, de) { const n = de.nhip[tt.i]; if (!n) return null; const t = n.t0 + (1 - n.dich) * n.co; return t < tt.t + TRO.D.buoc ? [{ t, kieu: 'cham' }, { t, kieu: 'nha' }] : null; }
  });
})();
