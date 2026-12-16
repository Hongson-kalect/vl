/* NCS — N9e-1 (the_gioi/130 §3): chỉ số THẬT cho NPC, cổng đột phá NPC như người chơi. Nạp sau binh_canh.js. Tắt: ?ncs=0. Số tạm (CF).
   - Chỉ số NPC SUY RA (không lưu) từ tiến độ tu vi: x_b = đầu_b + (cuối_b − đầu_b)·tiến + thưởng_b.
       đầu_b = mức cuối của nấc trước (đột phá giữ điểm), cuối_b = F(nấc) + (trần − F)·v_b, v_b ∈ [0,1] theo băm (id, chỉ số), +CF.chuyen cho 2 chỉ số binh khí chủ tu;
       tiến = tu vi / tu vi đủ lên nấc kế. Chỉ số bám td (Q2 chốt 2026-12-16; tách theo hành động ở N10).
   - p.csB[b] = thưởng từ thiên tài địa bảo (BNH.nap): +CF.thuong·F, xoá khi đột phá (tạm), kẹp trần.
   - Cổng đột phá NPC = người chơi: các chỉ số DP.csCong(nấc) phải đầy ngưỡng; tỉ lệ đột phá thêm `vuot` (chỉ số vượt ngưỡng) như người chơi.
   - Binh khí chủ tu NPC (cho 'c','p' ở nấc ≥ 11): theo băm; thay BNH.thieuNpc bằng chỉ số cổng đang chưa đầy. */
(function () {
  'use strict';
  if (!window.CS || !window.DP || !window.NHQ || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]ncs=0(&|$)/.test(location.search), chuyen: 0.35, thuong: 0.08, sai: 0.005 };
  const NCS = window.NCS = { CF };
  const bam = (...a) => RNG.bam(['ncs'].concat(a).join('|'));
  const BKS = Object.keys(CS.BK);
  NCS.bk = p => BKS[Math.floor(bam('bk', p.id) * BKS.length)];
  NCS.csCong = (p, n) => { const [c, q] = CS.BK[NCS.bk(p)]; return [...new Set((DP.CF.cong[n || p.nac] || []).map(b => b === 'c' ? c : b === 'q' || b === 'p' ? q : b))]; };
  const v = (p, b) => { const o = CS.BK[NCS.bk(p)]; return Math.min(1, Math.pow(bam('v', p.id, b), 1.5) + (o.includes(b) ? CF.chuyen : 0)); };
  const cuoi = (p, b, n) => { const F = CS.F(n); return F + (CS.tran(n) - F) * v(p, b); };
  NCS.tien = p => { const c = DP.can(p.nac + 1); return c > 0 ? Math.max(0, Math.min(1, (p.td || 0) / c)) : 1; };
  NCS.cs = (p, b) => {
    const n = p.nac || 1, F = CS.F(n), dau = n > 1 ? cuoi(p, b, n - 1) : F / CS.CF.tieu, x = dau + (cuoi(p, b, n) - dau) * NCS.tien(p) + (((p.csB || {})[b]) || 0);
    return Math.min(CS.tran(n), x);
  };
  NCS.du = p => NCS.csCong(p).every(b => NCS.cs(p, b) >= CS.F(p.nac) - CF.sai);
  NCS.thieu = p => NCS.csCong(p).filter(b => NCS.cs(p, b) < CS.F(p.nac) - CF.sai);
  NCS.vuot = p => { const ds = NCS.csCong(p), F = CS.F(p.nac), T = CS.tran(p.nac); return ds.length ? ds.reduce((a, b) => a + Math.max(0, Math.min(1, (NCS.cs(p, b) - F) / (T - F))), 0) / ds.length : 0; };
  NCS.them = (p, ds) => { const F = CS.F(p.nac); p.csB = p.csB || {}; ds.forEach(b => { p.csB[b] = (p.csB[b] || 0) + CF.thuong * F; }); };   // thiên tài địa bảo (BNH.nap)
  if (!CF.bat) return;
  if (window.BNH) BNH.thieuNpc = (p, n) => { const t = NCS.thieu(p); return t.length ? t : NCS.csCong(p); };
  const t0 = NHQ.thuDotPha; NHQ.thuDotPha = function (p, r) {
    if (p.nac + 1 <= (NHQ.CF || {}).nacMax && !NCS.du(p)) { if (DP.du(p)) NCS.dem = (NCS.dem || 0) + 1; return; }   // thiếu chỉ số cổng → chưa xung
    const n0 = p.nac, r0 = t0.apply(this, arguments); if (p.nac !== n0) delete p.csB; return r0;
  };
})();
