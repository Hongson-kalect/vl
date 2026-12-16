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
  CF.tieng = { chet: 12, bat_coc: 10, cuop: 8, an_chan: 10, vong_an: 5 };   /* V3: bốn loại tiếng xấu */
  CF.loai = { chet: 'sat_nhan', bat_coc: 'bat_nhan', cuop: 'bat_nhan', an_chan: 'gian_tham', vong_an: 'vong_an' };
  CF.tenLoai = { sat_nhan: 'sát nhân', bat_nhan: 'bất nhân', vong_an: 'vong ân', gian_tham: 'gian tham' }; CF.hetTx = 12; CF.tiengHoi = 0.5; CF.tiengTran = 100;   /* A2: p.tieng = tiếng xấu (0–100); +khi vụ lộ mặt thành tin, −0,5 / tháng */
  const D = () => S.tnp || (S.tnp = { ds: [], id: 1 });
  const bd = NHO.bd, rb = (...k) => RNG.bam(['tnp', ...k].join('|'));
  const aiCua = id => (id === 'nc' ? S : NPCS[id]);
  const cong = (ke, tin) => { const o = aiCua(ke.id), l = CF.loai[tin]; if (!o || !l) return; const x = o.tx || (o.tx = {}); x[l] = Math.min(CF.tiengTran, (x[l] || 0) + CF.tieng[tin]); if (o !== S) tong(o); dem('tieng_' + tin); };
  const tong = o => { const t = Object.values(o.tx || {}).reduce((a, v) => a + v, 0); if (t > 0) o.tieng = Math.min(CF.tiengTran, +t.toFixed(2)); else { delete o.tieng; delete o.tx; } };
  // vụ cướp / ăn chặn / vong ân: ghi tiếng + tin (người cùng nút biết ngay, rồi lan theo tháng)
  TNP.tieng = (ke, tin, node) => { if (!CF.bat || !ke) return; cong(ke, tin); TNP.them(tin, ke, node); };
  // q biết gì về tiếng xấu loại l của ke: 0 nếu chưa nghe tin nào
  TNP.muc = (q, ke, l) => { const o = aiCua(ke.id), v = o && o.tx && o.tx[l]; if (!v) return 0; if (!CF.bat) return v; return D().ds.some(x => x.ke === ke.id && CF.loai[x.loai] === l && x.biet[q.id] != null) ? v : 0; };
  const h0 = SU.hook;
  SU.hook = function (loai, A, B, node) {
    if (h0) h0.apply(this, arguments);
    if (!CF.bat || !A || !B || (loai !== 'chet' && loai !== 'bat_coc')) return;
    const d = D(), n = node || A.node, biet = {}, t = TH.idx();
    NPCS.forEach(p => { if (!p.vo && !p.chet && p.node === n) biet[p.id] = t; }); biet[A.id] = t;
    cong(A, loai);
    d.ds.push({ id: d.id++, loai, ke: A.id, nan: B.id, node: n, ngay: S.ngay, biet }); dem('tao_' + loai);
    if (d.ds.length > CF.toiDa) d.ds.splice(0, d.ds.length - CF.toiDa);
  };
  // tin truy nã: chỉ quan / người đã nghe mới biết mà bắt (V1.9); bắt đầu từ quan ở nơi xảy ra vụ
  TNP.them = (loai, ke, node) => { const d = D(), t = TH.idx(), biet = {}; NPCS.forEach(p => { if (!p.vo && !p.chet && p.node === node) biet[p.id] = t; }); d.ds.push({ id: d.id++, loai, ke: ke.id, nan: null, node, ngay: S.ngay, biet }); dem('tao_' + loai); if (d.ds.length > CF.toiDa) d.ds.splice(0, d.ds.length - CF.toiDa); };
  TNP.biet = (i, ke) => !CF.bat || D().ds.some(x => x.loai === 'truy' && x.ke === ke && x.biet[i] != null);
  TNP.thang = () => {
    for (const o of NPCS.concat([S])) if (o.tx) { for (const l in o.tx) { o.tx[l] = +(o.tx[l] - CF.tiengHoi).toFixed(2); if (!(o.tx[l] > 0)) delete o.tx[l]; } if (o !== S) tong(o); else if (!Object.keys(o.tx).length) delete o.tx; }
    const d = D(), t = TH.idx(); d.ds = d.ds.filter(x => t - TH.idx(x.ngay) <= (x.loai === 'truy' || CF.loai[x.loai] ? CF.hetTx : CF.het));
    // bạn thân hai chiều: gom một lần cho cả tháng (trước đây xét từng cặp người biết × người nghe)
    const ban = {}, B0 = S.bond || {};
    for (const k in B0) { if (!(B0[k].a >= CF.banA)) continue; const c = k.indexOf('>'), a = +k.slice(0, c), b = +k.slice(c + 1), r = B0[b + '>' + a]; if (r && r.a >= CF.banA) (ban[a] || (ban[a] = [])).push(b); }
    for (const x of d.ds) {
      const co = Object.keys(x.biet).map(Number).filter(i => x.biet[i] < t && NPCS[i] && !NPCS[i].chet && !NPCS[i].vo);   // người biết từ trước tháng này
      if (!co.length) continue;
      const nan = NPCS[x.nan], noi = new Set(), phe = new Set(), than = new Set();
      for (const i of co) { const p = NPCS[i]; noi.add(p.node); if (p.k) phe.add(p.k); for (const j of ban[i] || []) than.add(j); }
      for (const q of NPCS) { if (q.vo || q.chet || x.biet[q.id] != null || q.id === x.ke) continue; let xs = 0;
        const tang = nan && NHO.than(q, nan);
        if (noi.has(q.node)) xs = CF.cungNoi;
        if (q.k && phe.has(q.k)) xs = Math.max(xs, CF.theLuc);
        if (than.has(q.id)) xs = Math.max(xs, CF.ban);
        if (tang) xs = Math.max(xs, CF.tang);
        if (xs > 0 && rb(x.id, q.id, t) < xs) { x.biet[q.id] = t; dem('lan'); } }
    }
  };
  // nơi p tin K đang ở: vụ gần nhất mà p biết có K là kẻ ra tay
  TNP.noiBiet = (p, K) => { if (!CF.bat) return null; const L = D().ds; for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.ke === K.id && x.biet[p.id] != null) return x.node; } return null; };
  NHO.nguonTin = (p, K) => TNP.noiBiet(p, K);
  if (window.DV && DV.html) { const h = DV.html; DV.html = function () { const x = S.tx && Object.keys(S.tx); return h.apply(this, arguments) + (x && x.length ? `<div class="m">tiếng xấu: ${x.map(l => `${CF.tenLoai[l]} ${Math.round(S.tx[l])}`).join(' · ')}</div>` : ''); }; }
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.tnp) { tk.tnp = t; TNP.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
