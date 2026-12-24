/* M2 «Kéo theo đường» — LUẬT (185 §3.3). Đặt ngón ở huyệt đầu, kéo theo đường mạch tới huyệt cuối. Phải đi theo thứ tự: mỗi mẩu kéo chỉ xét đoạn [chỗ đang tới − lui, chỗ đang tới + nhay].
   Ra khỏi hành lang (hay nhấc ngón) liền quá ts.dut ms là đứt. Độ khớp = % chiều dài đã đi trong hành lang (quãng nhảy qua lúc ở ngoài không tính).
   Vẽ bậy cũng đứt: quãng ngón đã đi (tính theo bước ≥ NEO, bỏ run tay) quá ts.quanh[0] × chỗ đang tới + ts.quanh[1].
   Bộ mẫu ở thu_thach.json: mau (bài thật), mau_thu (thử tay); mỗi mẫu { muc, diem: [[x, y] 0–1 theo khung] }. ts: muc bộ mẫu theo nấc · rong bề rộng hành lang (bề rộng khung, trước hệ số) · san sàn bề rộng (≥ 44 px ở khung 330 px)
   · giay s · dut ms · dan chấm dẫn đi trước · nhay, lui quãng xét trước / sau (đơn vị bề rộng khung). */
(function () {
  'use strict'; if (!window.TRO) return;
  const TL = TRO.D.ti_le, NEO = 0.06;
  // điểm trên đường ở chiều dài s (đơn vị bề rộng khung: y đã chia ti_le)
  const diemTai = (de, s) => { const P = de.p, C = de.c; let i = 1; while (i < P.length - 1 && C[i] < s) i++; const u = TRO.kep((s - C[i - 1]) / (C[i] - C[i - 1]), 0, 1); return { x: P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, y: P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u }; };
  // chỗ gần q nhất trên đoạn chiều dài [a, b]
  const ganNhat = (de, q, a, b) => {
    const P = de.p, C = de.c; let d = 1e9, s = a;
    for (let i = 1; i < P.length; i++) {
      if (C[i] < a || C[i - 1] > b) continue;
      const dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], l = C[i] - C[i - 1];
      const u = TRO.kep(((q.x - P[i - 1][0]) * dx + (q.y - P[i - 1][1]) * dy) / (l * l), Math.max(0, (a - C[i - 1]) / l), Math.min(1, (b - C[i - 1]) / l));
      const k = Math.hypot(q.x - P[i - 1][0] - dx * u, q.y - P[i - 1][1] - dy * u); if (k < d) { d = k; s = C[i - 1] + l * u; }
    }
    return { d, s };
  };
  // đề từ một mẫu cụ thể (ca kiểm dùng để quét mọi mẫu)
  const tuMau = (m, lat, xoay, ts, he) => {
    const p = m.diem.map(q => { let x = lat ? 1 - q[0] : q[0], y = q[1]; for (let i = 0; i < xoay; i++) [x, y] = [1 - y, x]; return [x, y / TL]; }), c = [0];      // lật trái phải, rồi xoay từng góc vuông (khung vuông)
    for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { p, c, dai: c[c.length - 1], nua: Math.max(TRO.D.cham_min, ts.san, ts.rong * he) / 2, dut: ts.dut, dan: ts.dan, nhay: ts.nhay, lui: ts.lui, quanh: ts.quanh, han: ts.giay * 1000 };
  };
  TRO.dangKy('M2', {
    giuTruoc: true, diemTai, tuMau,
    taoDe(c) {
      const s = c.ts, kho = c.thu ? s.mau_thu : s.mau, bo = kho.filter(m => m.muc === s.muc), ds = bo.length ? bo : kho;
      return tuMau(ds[Math.floor(c.r() * ds.length)], c.r() < 0.5, Math.floor(c.r() * 4), s, c.he);
    },
    // q: chỗ ngón; giu: đang đặt ngón; bat: đã vào từ huyệt đầu; s: chỗ đang tới; di: chiều dài đã đi trong hành lang; trong: mẩu cuối ở trong; ngoai: ms ở ngoài liền
    batDau: () => ({ q: null, giu: false, bat: false, s: 0, di: 0, trong: false, ngoai: 0, dut: false, neo: null, quang: 0 }),     // neo, quang: đo quãng ngón đã đi
    buoc(tt, dt, nhap, de) {
      for (const e of nhap) {
        if (e.kieu === 'nha') { tt.giu = false; tt.trong = false; tt.neo = null; continue; }
        tt.giu = true; tt.q = { x: e.x, y: e.y / TL };
        if (!tt.neo) tt.neo = tt.q; else { const l = Math.hypot(tt.q.x - tt.neo.x, tt.q.y - tt.neo.y); if (l >= NEO) { if (tt.bat) tt.quang += l; tt.neo = tt.q; } }
        if (tt.quang > de.quanh[0] * tt.s + de.quanh[1]) { tt.dut = true; tt.xong = true; break; }
        if (!tt.bat) { const d = diemTai(de, 0); if (Math.hypot(tt.q.x - d.x, tt.q.y - d.y) > de.nua) continue; tt.bat = true; tt.trong = true; }
        const g = ganNhat(de, tt.q, Math.max(0, tt.s - de.lui), Math.min(de.dai, tt.s + de.nhay));
        if (g.d > de.nua) { tt.trong = false; continue; }
        if (g.s > tt.s) { if (tt.trong) tt.di += g.s - tt.s; tt.s = g.s; }
        tt.trong = true;
        if (tt.s >= de.dai - 0.03) { tt.di += de.dai - tt.s; tt.s = de.dai; tt.xong = true; break; }
      }
      if (!tt.bat || tt.xong) return;
      if (tt.giu && tt.trong) tt.ngoai = 0; else if ((tt.ngoai += dt) > de.dut) { tt.dut = true; tt.xong = true; }
    },
    diem: (tt, de) => 100 * tt.di / de.dai,
    vung: de => de.nua,
    mau(tt, de) { const d = diemTai(de, tt.giu ? Math.min(de.dai, tt.s + 0.008) : tt.s); return [{ kieu: tt.giu ? 'keo' : 'cham', x: d.x, y: d.y * TL }]; }
  });
})();
