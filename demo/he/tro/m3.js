/* M3 «Giữ / nhả» — LUẬT (185 §3.3). Giữ thì khí dâng, nhả thì hạ; giữ kim trong vùng đang trôi. Độ khớp = % thời gian kim ở trong vùng (không tính quãng đầu ts.dau).
   Hai biến thể theo ts.bien: 'giu' (Nội Tức, Nén kình) · 'xung' (Hoá Kình: thêm vài cú giật bất chợt).
   ts: giay ms tính điểm · dau ms làm quen · rong bề rộng vùng (phần chiều cao, trước hệ số) · le chừa mép dưới / trên để không giữ / giữ mãi đều không trúng · xa quãng dời ít nhất mỗi lần · len, ha gia tốc · vmax tốc tối đa (chiều cao / giây) · chang [từ, tới] ms giữa hai lần đổi chỗ của vùng · xung số cú, luc độ mạnh. */
(function () {
  'use strict'; if (!window.TRO) return;
  const tam = (de, t) => { const D = de.diem; let i = 0; while (i < D.length - 2 && t >= D[i + 1].t) i++; const a = D[i], b = D[i + 1]; return a.c + (b.c - a.c) * TRO.muot((t - a.t) / (b.t - a.t)); };
  TRO.dangKy('M3', {
    giuTruoc: true, tam,
    taoDe(c) {
      const s = c.ts, han = s.dau + s.giay, w = s.rong * c.he / 2, lo = w + s.le, hi = 1 - lo;
      // tâm vùng mỗi lần dời ít nhất ts.xa, để giữ kim đứng yên giữa chừng (bấm nhả liên tục) không đủ điểm
      const vt = cu => { const x = c.r(), y = c.r(), len = hi - cu - s.xa, xuong = cu - s.xa - lo; if (len < 0 && xuong < 0) return hi - cu > cu - lo ? hi : lo; return len >= 0 && (xuong < 0 || x < 0.5) ? hi - len * y : lo + xuong * y; };
      const diem = [{ t: 0, c: lo + (hi - lo) * c.r() }]; let t = 0;     // điểm mốc của tâm vùng, trôi êm giữa hai mốc
      while (t < han) { t = Math.round(t + s.chang[0] + (s.chang[1] - s.chang[0]) * c.r()); diem.push({ t, c: vt(diem[diem.length - 1].c) }); }
      const xung = []; for (let i = 0; i < s.xung; i++) xung.push({ t: Math.round(s.dau + s.giay * (i + 0.15 + 0.7 * c.r()) / s.xung), v: (c.r() < 0.5 ? -1 : 1) * s.luc });
      return { diem, w, xung, dau: s.dau, giay: s.giay, len: s.len, ha: s.ha, vmax: s.vmax, han };
    },
    batDau: de => ({ y: tam(de, 0), v: 0, giu: false, trung: 0, x: 0 }),   // y: kim (0 đáy, 1 đỉnh); trung: ms trong vùng; x: số cú xung đã giật
    buoc(tt, dt, nhap, de) {
      for (const e of nhap) if (e.kieu === 'cham') tt.giu = true; else if (e.kieu === 'nha') tt.giu = false;
      while (tt.x < de.xung.length && de.xung[tt.x].t <= tt.t) tt.v += de.xung[tt.x++].v;
      const s = dt / 1000; tt.v = TRO.kep(tt.v + (tt.giu ? de.len : -de.ha) * s, -de.vmax, de.vmax); tt.y += tt.v * s;
      if (tt.y <= 0 || tt.y >= 1) { tt.y = TRO.kep(tt.y, 0, 1); tt.v = 0; }
      if (tt.t >= de.dau && Math.abs(tt.y - tam(de, tt.t + dt)) <= de.w) tt.trung += dt;
    },
    diem: (tt, de) => 100 * tt.trung / de.giay,
    vung: de => de.w,
    mau(tt, de) { const can = tt.y + tt.v * 0.12 < tam(de, tt.t + 120); return can === tt.giu ? null : [{ kieu: can ? 'cham' : 'nha' }]; }
  });
})();
