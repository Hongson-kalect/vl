/* TNP — tin lan NPC–NPC theo THÁNG (the_gioi/126 A3; chốt 2026-12-15: tin NPC lan theo tháng, chỉ cho giết lộ mặt + bắt cóc). Tắt bằng ?tnp=0.
   • Tin = {loai:'chet'|'bat_coc', ke, nan, node, ngay, biet:{npcId: tháng biết}}. Tạo từ SU.hook: 'chet' chỉ khi lộ mặt (SU 'chet' có a ≠ null; chết không rõ nguyên do thì a = null → không tin), 'bat_coc'.
     Người cùng nút lúc xảy ra biết ngay (chứng kiến) + kẻ ra tay.
   • Mỗi tháng người đã biết kể cho người chưa biết: cùng nút (0,35) · bạn thân hai chiều (a ≥ 50, 0,4) · cùng thế lực (0,25) · người thân của nạn nhân báo tang (0,5). Mỗi người mỗi tin chỉ một lần thử / tháng (lấy xs cao nhất).
   • Tin hết sức sau CF.het tháng. NHO.noiBiet(p, K) = nơi p tin K đang ở (nơi xảy ra vụ gần nhất p biết, tin cũ có thể sai — người đi tới không thấy thì mất dấu ở BTH).
   Số đều tạm. */
(function () {
  'use strict';
  if (!window.SU || !window.NHO || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]tnp=0(&|$)/.test(location.search), het: 6, toiDa: 60, cungNoi: 0.35, ban: 0.4, banA: 50, theLuc: 0.25, tang: 0.5 };
  const TNP = window.TNP = { CF, dem: {} };
  const dem = k => { TNP.dem[k] = (TNP.dem[k] || 0) + 1; };
  CF.tieng = { chet: 12, bat_coc: 10 }; CF.tiengHoi = 0.5; CF.tiengTran = 100;   /* A2: p.tieng = tiếng xấu (0–100); +khi vụ lộ mặt thành tin, −0,5 / tháng */
  const D = () => S.tnp || (S.tnp = { ds: [], id: 1 });
  const bd = NHO.bd, rb = (...k) => RNG.bam(['tnp', ...k].join('|'));
  const h0 = SU.hook;
  SU.hook = function (loai, A, B, node) {
    if (h0) h0.apply(this, arguments);
    if (!CF.bat || !A || !B || (loai !== 'chet' && loai !== 'bat_coc')) return;
    const d = D(), n = node || A.node, biet = {}, t = TH.idx();
    NPCS.forEach(p => { if (!p.vo && !p.chet && p.node === n) biet[p.id] = t; }); biet[A.id] = t;
    A.tieng = Math.min(CF.tiengTran, (A.tieng || 0) + (CF.tieng[loai] || 0)); dem('tieng_' + loai);
    d.ds.push({ id: d.id++, loai, ke: A.id, nan: B.id, node: n, ngay: S.ngay, biet }); dem('tao_' + loai);
    if (d.ds.length > CF.toiDa) d.ds.splice(0, d.ds.length - CF.toiDa);
  };
  // tin truy nã: chỉ quan / người đã nghe mới biết mà bắt (V1.9); bắt đầu từ quan ở nơi xảy ra vụ
  TNP.them = (loai, ke, node) => { const d = D(), t = TH.idx(), biet = {}; NPCS.forEach(p => { if (!p.vo && !p.chet && p.node === node) biet[p.id] = t; }); d.ds.push({ id: d.id++, loai, ke: ke.id, nan: null, node, ngay: S.ngay, biet }); dem('tao_' + loai); if (d.ds.length > CF.toiDa) d.ds.splice(0, d.ds.length - CF.toiDa); };
  TNP.biet = (i, ke) => !CF.bat || D().ds.some(x => x.loai === 'truy' && x.ke === ke && x.biet[i] != null);
  TNP.thang = () => {
    for (const p of NPCS) if (p.tieng) { p.tieng = Math.max(0, +(p.tieng - CF.tiengHoi).toFixed(2)); if (!p.tieng) delete p.tieng; }
    const d = D(), t = TH.idx(); d.ds = d.ds.filter(x => t - TH.idx(x.ngay) <= (x.loai === 'truy' ? 12 : CF.het));
    for (const x of d.ds) {
      const co = Object.keys(x.biet).map(Number).filter(i => x.biet[i] < t && NPCS[i] && !NPCS[i].chet && !NPCS[i].vo);   // người biết từ trước tháng này
      if (!co.length) continue;
      const nan = NPCS[x.nan];
      for (const q of NPCS) { if (q.vo || q.chet || x.biet[q.id] != null || q.id === x.ke) continue; let xs = 0;
        const tang = nan && NHO.than(q, nan);
        for (const i of co) { const p = NPCS[i]; let v = 0;
          if (p.node === q.node) v = CF.cungNoi;
          if (p.k && p.k === q.k) v = Math.max(v, CF.theLuc);
          const b1 = bd(p, q), b2 = bd(q, p); if (b1 && b2 && b1.a >= CF.banA && b2.a >= CF.banA) v = Math.max(v, CF.ban);
          if (tang) v = Math.max(v, CF.tang);
          if (v > xs) xs = v; if (xs >= CF.tang) break; }
        if (xs > 0 && rb(x.id, q.id, t) < xs) { x.biet[q.id] = t; dem('lan'); } }
    }
  };
  // nơi p tin K đang ở: vụ gần nhất mà p biết có K là kẻ ra tay
  TNP.noiBiet = (p, K) => { if (!CF.bat) return null; const L = D().ds; for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.ke === K.id && x.biet[p.id] != null) return x.node; } return null; };
  NHO.nguonTin = (p, K) => TNP.noiBiet(p, K);
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.tnp) { tk.tnp = t; TNP.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
