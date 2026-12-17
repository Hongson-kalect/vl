/* LƯƠNG THỰC (the_gioi/134 §10, đợt 1 + 2) — lương / thịt / rượu theo quốc gia. Người chơi và NPC cùng luật.
   Nguồn: dân làng làm ruộng (lương), thợ săn / sơn tặc săn bắn hái lượm (thịt, ít lương), quầy rượu, thương nhân, thợ thủ công ủ rượu (ăn lương),
   nhà có người ở tự trồng / nuôi / ủ khi vùng đang thiếu (tính cả lứa đang lớn), một ít lương chở từ ngoài vào.
   Chia công bằng: khi hàng ít hơn cầu, mỗi người mỗi tháng rút thăm riêng từng món. Số tạm (CF). Tắt: ?lt=0. Nạp sau sinh_ke.js. */
(function () {
  'use strict';
  if (!window.SK || !window.TH || typeof NPCS === 'undefined' || /[?&]lt=0(&|$)/.test(location.search)) return;
  const CF = {
    mon: ['luong', 'thit', 'ruou'], ten: { luong: 'lương', thit: 'thịt', ruou: 'rượu' },
    an: [{ luong: 1 }, { luong: 1, thit: 0.5 }, { luong: 1, thit: 1, ruou: 1 }, { luong: 2, thit: 2, ruou: 2 }],   // một tháng ăn ở mức 0–3
    nong: 11, san: { thit: 8, luong: 1 }, u: 8, ngoai: 0.3,                 // mỗi người làm / tháng; ngoai: lương chở vào / người ăn
    dao: 0.15,                                                             // được / mất mùa ±
    tru: { luong: 4, thit: 2, ruou: 8 },                                   // tích được tối đa bấy nhiêu tháng cầu (thịt hỏng nhanh, rượu để lâu)
    nha: { luong: { thang: 4, sl: 30, vao: 0, gia: 3 }, thit: { thang: 6, sl: 18, vao: 9, gia: 8 }, ruou: { thang: 8, sl: 18, vao: 12, gia: 8 } },   // lứa của một nhà: thời gian, sản lượng, lương bỏ vào (chủ trả theo giá lương), bạc / đơn vị
    du: 3,                                                                 // nhà chỉ bắt đầu lứa khi (tồn + đang lớn) < cầu × du tháng
    he: [0.15, 0.3, 0.6, 1.2]                                              // giá bữa theo lương đại cảnh giới
  };
  SK.CF.he = CF.he;
  const LT = window.LT = { CF, dem: {} };
  const dem = (k, n) => { LT.dem[k] = (LT.dem[k] || 0) + (n || 1); };
  // vùng = quốc gia của nút; nút không thuộc nước nào thì tính vào nước đông dân nhất
  let chinhQ = null;
  const chinh = () => chinhQ || (chinhQ = (() => { const c = {}; NPCS.forEach(p => { const q = (NODE[p.node] || {}).quoc_gia; if (!p.vo && q && q !== 'vo_chu') c[q] = (c[q] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'chung'; })());
  const vungNut = n => { const q = (NODE[n] || {}).quoc_gia; return q && q !== 'vo_chu' ? q : chinh(); };
  const vung = ai => vungNut(ai.node);
  const song = p => !p.chet && !!NODE[p.node] && !(p.giam > S.ngay);
  const nguoiVung = v => NPCS.filter(p => !p.vo && song(p) && vung(p) === v);
  const dan = v => nguoiVung(v).length + (vung(S) === v ? 1 : 0);
  const mua = (v, m, t) => 1 - CF.dao + 2 * CF.dao * RNG.bam(['lt', v, m, t].join('|'));
  const khuon = n => ((DATA.dia_diem || {})[n] || {}).khuon;
  // người làm ra hàng
  const nong = p => (p.cv === 'Dân làng' || p.tp === 'binh_dan') && ['thon', 'tran'].includes(khuon(p.node));
  const san = p => p.tp === 'tho_san' || p.tp === 'son_tac';
  const tuu = p => /Quầy|Tiểu Nhị/.test(p.cv || '') || p.tp === 'thuong_nhan' || p.tp === 'thu_cong';
  LT.nguon = v => { const L = nguoiVung(v); return { nong: L.filter(nong).length, san: L.filter(san).length, tuu: L.filter(tuu).length }; };
  const dam = () => S.lt2 || (S.lt2 = { kho: {}, cau: {}, xin: {}, ti: {}, t: null });
  const cauCua = v => { const c = dam().cau[v]; if (c) return c; const d = dan(v); return { luong: d, thit: d * 0.9, ruou: d * 0.9 }; };
  LT.kho = v => { const K = dam().kho; if (!K[v]) { const c = cauCua(v); K[v] = { luong: Math.round(c.luong * 2), thit: Math.round(c.thit), ruou: Math.round(c.ruou) }; } return K[v]; };
  const cong = (k, m, n) => { k[m] = Math.round(k[m] + n); dem('sinh_' + m, Math.round(n)); };
  // ----- nhà tự trồng / nuôi / ủ -----
  const chuNha = h => { const i = h.ds.find(x => x === 'nc' || (NPCS[x] && !NPCS[x].vo && song(NPCS[x]))); return i == null ? null : i === 'nc' ? S : NPCS[i]; };
  const nhaVung = () => { const o = {}; Object.values((S.gd && S.gd.nha) || {}).forEach(h => { if (h.ds.length && chuNha(h)) (o[vungNut(h.nut)] || (o[vungNut(h.nut)] = [])).push(h); }); return o; };
  const nhaSinh = (v, L, t) => {
    const k = LT.kho(v), c = cauCua(v), lon = {}; CF.mon.forEach(m => lon[m] = 0);
    L.forEach(h => { const x = h.nong; if (!x) return; if (x.xong > t) { lon[x.mon] += x.sl; return; }
      const chu = chuNha(h), tien = x.sl * CF.nha[x.mon].gia; cong(k, x.mon, x.sl); chu.bac = (chu.bac || 0) + tien; dem('nha_thu'); dem('nha_bac', tien); delete h.nong;
      if (chu === S) log(`Nhà bạn thu được ${x.sl} ${CF.ten[x.mon]}, bán được ${tien} bạc.`, 'g'); });
    L.forEach(h => { if (h.nong) return;
      let mon = null, v0 = 0; CF.mon.forEach(m => { const thieu = 1 - (k[m] + lon[m]) / Math.max(1, c[m] * CF.du); if (thieu > v0 && k.luong >= CF.nha[m].vao && (chuNha(h).bac || 0) >= CF.nha[m].vao * CF.nha.luong.gia) { v0 = thieu; mon = m; } });
      if (!mon) return; const x = CF.nha[mon], sl = Math.max(1, Math.round(x.sl * mua(v, mon + h.nut, t)));
      const chu = chuNha(h), von = x.vao * CF.nha.luong.gia; chu.bac = (chu.bac || 0) - von; dem('nha_von', von); if (chu === S && von) log(`Nhà bạn bỏ ${von} bạc mua lương thực để ${mon === 'thit' ? 'nuôi' : 'ủ rượu'}.`, 'm');
      k.luong -= x.vao; h.nong = { mon, sl, xong: t + x.thang }; lon[mon] += sl; dem('nha_gieo_' + mon); });
  };
  // ----- mỗi tháng -----
  LT.sinhThang = () => { const D = dam(), t = TH.idx(); if (D.t === t) return; D.t = t;
    const vs = [...new Set(NPCS.filter(p => !p.vo && song(p)).map(vung))], nha = nhaVung();
    vs.forEach(v => { const k = LT.kho(v); if (D.xin[v]) { const cu = D.cau[v]; if (cu) CF.mon.forEach(x => D.xin[v][x] = Math.round(cu[x] * 0.7 + D.xin[v][x] * 0.3)); D.cau[v] = D.xin[v]; D.xin[v] = null; }   // cầu làm mượt (NPC ở xa tính dồn vài tháng một lần)
      const n = LT.nguon(v), c = cauCua(v);
      cong(k, 'luong', (n.nong * CF.nong + n.san * CF.san.luong + CF.ngoai * dan(v)) * mua(v, 'luong', t));
      cong(k, 'thit', n.san * CF.san.thit * mua(v, 'thit', t));
      const u = Math.min(Math.round(n.tuu * CF.u * mua(v, 'ruou', t)), Math.max(0, k.luong - Math.round(c.luong))); k.luong -= u; cong(k, 'ruou', u);   // quầy chỉ ủ bằng lương dư
      nhaSinh(v, nha[v] || [], t);
      CF.mon.forEach(m => k[m] = Math.min(Math.round(Math.max(c[m], dan(v) * 0.7) * CF.tru[m]), k[m]));
      const ti = D.ti[v] = {}; CF.mon.forEach(m => ti[m] = Math.min(1, k[m] / Math.max(1, c[m]))); }); };
  // ----- ăn -----
  // ghi cầu (mức muốn ăn) để tính tỉ lệ chia và để nhà biết nên làm gì
  LT.xin = (ai, muc) => { const D = dam(), v = vung(ai), o = D.xin[v] || (D.xin[v] = { luong: 0, thit: 0, ruou: 0 }); Object.entries(CF.an[muc]).forEach(([m, n]) => o[m] += n); };
  const trung = (ai, m) => { const ti = (dam().ti[vung(ai)] || {})[m]; return ti == null || ti >= 1 || RNG.bam(['ltc', TH.idx(), ai === S ? 'S' : ai.id, m].join('|')) < ti; };   // rút thăm tháng này
  LT.du = (ai, muc) => { const k = LT.kho(vung(ai)), nua = ai !== S && ai.id >= 78 ? 'sau' : 'dau'; return Object.entries(CF.an[muc]).every(([m, n]) => { if (!trung(ai, m)) { dem('tham_' + nua); return false; } if (k[m] < n) { dem('can_' + nua); return false; } return true; }); };
  LT.an = (ai, muc) => { const k = LT.kho(vung(ai)); Object.entries(CF.an[muc]).forEach(([m, n]) => { const x = Math.min(k[m], n); k[m] -= x; dem('an_' + m, x); }); };
  LT.lay = (ai, m, n) => { const k = LT.kho(vung(ai)); if (k[m] < n || !trung(ai, m)) { dem('het_' + m); return false; } k[m] -= n; dem('an_' + m, n); return true; };
  LT.html = () => { const v = vung(S), k = LT.kho(v), c = cauCua(v); return `<p class="m">Nguồn trong vùng (so với sức mua một tháng): ${CF.mon.map(m => `${CF.ten[m]} ${k[m] < c[m] * 0.2 ? '<b>cạn</b>' : k[m] < c[m] ? 'khan' : 'đủ'}`).join(' · ')}. Hàng ít thì chia theo lượt, có tháng bạn chỉ ăn được mức thấp hơn.</p>`; };
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { LT.sinhThang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
})();
