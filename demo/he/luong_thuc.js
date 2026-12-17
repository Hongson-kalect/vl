/* LƯƠNG THỰC (the_gioi/134 §10 đợt 1) — lương / thịt / rượu theo quốc gia: sản xuất mỗi tháng theo số dân, bữa ăn tiêu hàng, hết hàng thì xuống mức thấp hơn.
   Người chơi và NPC cùng luật. Số tạm (CF). Tắt: ?lt=0. Nạp sau sinh_ke.js. */
(function () {
  'use strict';
  if (!window.SK || !window.TH || typeof NPCS === 'undefined' || /[?&]lt=0(&|$)/.test(location.search)) return;
  const CF = {
    mon: ['luong', 'thit', 'ruou'], ten: { luong: 'lương', thit: 'thịt', ruou: 'rượu' },
    an: [{ luong: 1 }, { luong: 1, thit: 0.5 }, { luong: 1, thit: 1, ruou: 1 }, { luong: 2, thit: 2, ruou: 2 }],   // một tháng ăn ở mức 0–3
    sinh: { luong: 1.2, thit: 0.8, ruou: 0.8 },   // sản lượng / người / tháng (đo 2026-12-17: thịt, rượu cầu ≈ 1,1 × cung; lương dư để không đói)
    dao: 0.15,                                     // được / mất mùa ±
    tru: { luong: 4, thit: 2, ruou: 8 },           // tích được tối đa bấy nhiêu tháng sản lượng (thịt hỏng nhanh, rượu để lâu)
    he: [0.15, 0.3, 0.6, 1.2]                      // giá bữa theo lương đại cảnh giới (trước: 0,2 / 0,5 / 1 / 2,5)
  };
  SK.CF.he = CF.he;
  const LT = window.LT = { CF, dem: {} };
  const dem = (k, n) => { LT.dem[k] = (LT.dem[k] || 0) + (n || 1); };
  // vùng = quốc gia của nút; nút không thuộc nước nào thì tính vào nước đông dân nhất
  let chinhQ = null;
  const chinh = () => chinhQ || (chinhQ = (() => { const c = {}; NPCS.forEach(p => { const q = (NODE[p.node] || {}).quoc_gia; if (!p.vo && q && q !== 'vo_chu') c[q] = (c[q] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'chung'; })());
  const vung = ai => { const q = (NODE[ai.node] || {}).quoc_gia; return q && q !== 'vo_chu' ? q : chinh(); };
  const song = p => !p.vo && !p.chet && !!NODE[p.node];
  const dan = v => NPCS.filter(p => song(p) && vung(p) === v).length + (vung(S) === v ? 1 : 0);
  const sinhRa = (v, m, t) => CF.sinh[m] * dan(v) * (1 - CF.dao + 2 * CF.dao * RNG.bam(['lt', v, m, t].join('|')));
  LT.kho = v => { const K = S.lt || (S.lt = {}); if (!K[v]) { K[v] = {}; CF.mon.forEach(m => K[v][m] = Math.round(sinhRa(v, m, TH.idx()))); } return K[v]; };
  LT.sinhThang = () => { const t = TH.idx(); if (S.ltT === t) return; S.ltT = t;
    const vs = [...new Set(NPCS.filter(song).map(vung))];
    vs.forEach(v => { const k = LT.kho(v); CF.mon.forEach(m => { k[m] = Math.min(Math.round(CF.sinh[m] * dan(v) * CF.tru[m]), Math.round(k[m] + sinhRa(v, m, t))); }); }); };
  LT.du = (ai, muc) => { const k = LT.kho(vung(ai)); return Object.entries(CF.an[muc]).every(([m, n]) => k[m] >= n); };
  LT.an = (ai, muc, lan) => { const k = LT.kho(vung(ai)); Object.entries(CF.an[muc]).forEach(([m, n]) => { const x = Math.min(k[m], n * (lan || 1)); k[m] -= x; dem('an_' + m, x); }); };
  LT.lay = (ai, m, n) => { const k = LT.kho(vung(ai)); if (k[m] < n) { dem('het_' + m); return false; } k[m] -= n; dem('an_' + m, n); return true; };
  LT.html = () => { const k = LT.kho(vung(S)), d = Math.max(1, dan(vung(S))); return `<p class="m">Nguồn trong vùng: ${CF.mon.map(m => `${CF.ten[m]} ${k[m] < d * 0.1 ? '<b>cạn</b>' : k[m] < d * 0.5 ? 'khan' : 'đủ'}`).join(' · ')}. Hết hàng thì chỉ ăn được mức thấp hơn.</p>`; };
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { LT.sinhThang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
})();
