/* NCS — N9e-1 (the_gioi/130 §3): chỉ số THẬT cho NPC, cổng đột phá NPC như người chơi. Nạp sau binh_canh.js. Tắt: ?ncs=0. Số tạm (CF).
   - N10 (2026-12-16): chỉ số LƯU ở p.cs từ lần hành động đầu (khởi tạo = công thức suy ra dưới đây), sau đó tăng theo hành động (NCS.ren), đột phá giữ điểm.
     Công thức suy ra ban đầu: x_b = đầu_b + (cuối_b − đầu_b)·tiến + thưởng_b.
       đầu_b = mức cuối của nấc trước (đột phá giữ điểm), cuối_b = F(nấc) + (trần − F)·v_b, v_b ∈ [0,1] theo băm (id, chỉ số), +CF.chuyen cho 2 chỉ số binh khí chủ tu;
       tiến = tu vi / tu vi đủ lên nấc kế. Chỉ số bám td (Q2 chốt 2026-12-16; tách theo hành động ở N10).
   - Thiên tài địa bảo (BNH.nap): +CF.thuong·F vào p.cs, kẹp trần.
   - Cổng đột phá NPC = người chơi: các chỉ số DP.csCong(nấc) phải đầy ngưỡng; tỉ lệ đột phá thêm `vuot` (chỉ số vượt ngưỡng) như người chơi.
   - Binh khí chủ tu NPC (cho 'c','p' ở nấc ≥ 11): theo băm; thay BNH.thieuNpc bằng chỉ số cổng đang chưa đầy. */
(function () {
  'use strict';
  if (!window.CS || !window.DP || !window.NHQ || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]ncs=0(&|$)/.test(location.search), chuyen: 0.35, thuong: 0.08, sai: 0.005, san: 0.015, bu: 1.8, kem: 0.55, lam: 2 };   // N10: sàn mỗi lượt, hệ số chỉ số được rèn / không rèn, boi khi thiếu
  const NCS = window.NCS = { CF };
  const bam = (...a) => RNG.bam(['ncs'].concat(a).join('|'));
  const BKS = Object.keys(CS.BK);
  NCS.bk = p => BKS[Math.floor(bam('bk', p.id) * BKS.length)];
  NCS.csCong = (p, n) => { const [c, q] = CS.BK[NCS.bk(p)]; return [...new Set((DP.CF.cong[n || p.nac] || []).map(b => b === 'c' ? c : b === 'q' || b === 'p' ? q : b))]; };
  const v = (p, b) => { const o = CS.BK[NCS.bk(p)]; return Math.min(1, Math.pow(bam('v', p.id, b), 1.5) + (o.includes(b) ? CF.chuyen : 0)); };
  const cuoi = (p, b, n) => { const F = CS.F(n); return F + (CS.tran(n) - F) * v(p, b); };
  NCS.tien = p => { const c = DP.can(p.nac + 1); return c > 0 ? Math.max(0, Math.min(1, (p.td || 0) / c)) : 1; };
  // chỉ số suy ra (NPC chưa hành động lần nào); đã lưu p.cs thì dùng p.cs (N10: tăng theo hành động)
  const suy = (p, b) => { const n = p.nac || 1, F = CS.F(n), dau = n > 1 ? cuoi(p, b, n - 1) : F / CS.CF.tieu; return Math.min(CS.tran(n), dau + (cuoi(p, b, n) - dau) * NCS.tien(p)); };
  NCS.cs = (p, b) => (p.cs && p.cs[b] != null ? p.cs[b] : suy(p, b));
  const BS = Object.keys(CS.BK).reduce((o, k) => { CS.BK[k].forEach(b => o[b] = 1); return o; }, { STR: 1, AGI: 1, VIT: 1, END: 1, PER: 1, SPR: 1 });
  const luu = p => p.cs || (p.cs = Object.keys(BS).reduce((o, b) => { o[b] = +suy(p, b).toFixed(2); return o; }, {}));
  // chỉ số mà một hành động rèn (130 §3): luyện võ → hai chỉ số của binh khí chủ tu; tĩnh toạ → SPR, END; việc nặng → STR, VIT; hái / đi → PER, AGI
  NCS.ren = (p, a) => a === 'hoc_vo' ? CS.BK[NCS.bk(p)] : a === 'tu_luyen' || a === 'tham_ngo' ? ['SPR', 'END'] : a === 'lam_viec' ? ['STR', 'VIT'] : a === 'hai_thuoc' || a === 'tuan_tra' || a === 'tham_hiem' ? ['PER', 'AGI'] : null;
  NCS.tang = (p, a, dt) => {
    const ds = NCS.ren(p, a); if (!ds) return; const n = p.nac || 1, F = CS.F(n), T = CS.tran(n), x = luu(p), m = Math.max(dt, CF.san);
    for (const b in x) { const dau = n > 1 ? cuoi(p, b, n - 1) : F / CS.CF.tieu, len = Math.max(0, cuoi(p, b, n) - dau); x[b] = +Math.min(T, x[b] + len * m * (ds.includes(b) ? CF.bu : CF.kem)).toFixed(2); }
  };
  NCS.du = p => NCS.csCong(p).every(b => NCS.cs(p, b) >= CS.F(p.nac) - CF.sai);
  NCS.thieu = p => NCS.csCong(p).filter(b => NCS.cs(p, b) < CS.F(p.nac) - CF.sai);
  NCS.vuot = p => { const ds = NCS.csCong(p), F = CS.F(p.nac), T = CS.tran(p.nac); return ds.length ? ds.reduce((a, b) => a + Math.max(0, Math.min(1, (NCS.cs(p, b) - F) / (T - F))), 0) / ds.length : 0; };
  NCS.them = (p, ds) => { const F = CS.F(p.nac), x = luu(p); ds.forEach(b => { x[b] = Math.min(CS.tran(p.nac), (x[b] || 0) + CF.thuong * F); }); };   // thiên tài địa bảo (BNH.nap)
  if (!CF.bat) return;
  if (window.BNH) BNH.thieuNpc = (p, n) => { const t = NCS.thieu(p); return t.length ? t : NCS.csCong(p); };
  const t0 = NHQ.thuDotPha; NHQ.thuDotPha = function (p, r) {
    if (p.nac + 1 <= (NHQ.CF || {}).nacMax && !NCS.du(p)) { if (DP.du(p)) NCS.dem = (NCS.dem || 0) + 1; return; }   // thiếu chỉ số cổng → chưa xung
    return t0.apply(this, arguments);
  };
  const a0 = NHQ.ap; NHQ.ap = function (p, a, r) {
    if (p.vo) return a0.apply(this, arguments);
    luu(p); const n0 = p.nac, t = p.td || 0, res = a0.apply(this, arguments);   // khởi tạo trước khi tu vi đổi
    if (p.nac === n0) NCS.tang(p, a, Math.max(0, ((p.td || 0) - t) / (DP.can(n0 + 1) || 1))); return res;
  };
  // đầy tu vi mà thiếu chỉ số cổng → ưu tiên hành động rèn đúng chỉ số đó
  if (window.CHON) { const b0 = CHON.boiNpc; CHON.boiNpc = p => { const o = b0(p); if (p.vo || !DP.du(p)) return o; const th = NCS.thieu(p); if (!th.length) return o;
    const m = {}; for (const a of ['hoc_vo', 'tu_luyen', 'lam_viec', 'hai_thuoc']) if (NCS.ren(p, a).some(b => th.includes(b))) m[a] = (o[a] == null ? 1 : o[a]) * CF.lam; return Object.assign({}, o, m); }; }
})();
