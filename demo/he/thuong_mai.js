/* THM — thương mại T6 (the_gioi/200 §9, §12): mua lô, đặt hàng có cọc, ký gửi, lịch sử giá cho màn chợ. Người buôn bỏ vốn nằm ở kho_chung.js (KC.buon).
   Nạp sau kho_the_luc.js. Trạng thái trong S (S.dh đơn đặt, S.kg hàng ký gửi, S.siLs giá 3 tháng) nên TG chụp / khôi phục được. Số tạm ở CF. Tắt: ?thm=0 */
(function () {
'use strict';
if (/[?&]thm=0(&|$)/.test(location.search) || !window.KTL || !window.KC || !window.GV || !window.TN || !window.LOI) return;
const CF = {
  lo: { mon: 10, bac: 1000, giamMin: 0.10, giamMax: 0.25, san: 0.85 /* không dưới 0,85 × sỉ */ },
  don: { coc: 0.2, han: 6, choNhan: 2, toiDa: 5 /* đơn mở của một người */, moiThang: 0.1 /* điểm cộng mỗi tháng chờ */ },
  kg: { phi: 0.05, itNhat: 0.25 /* đơn vị bán ra mỗi tháng khi nơi đó chưa thấy ai cần */ } };
const THM = window.THM = { CF, dem: {} };
const NL = TN.nl, dem = (k, n) => { THM.dem[k] = (THM.dem[k] || 0) + (n || 1); };
const t2 = x => Math.round(x * 100) / 100, q4 = x => Math.round(x * 1e4) / 1e4;
const L = id => (window.LO ? LO.so(NL[id].t) : 1);   // số món trong một đơn vị lưu
const song = p => p && !p.chet && !p.vo;
const tier = n => (NODE[n] || {}).tier;
const tonNut = (n, id) => ((S.kho || {})[n] || {})[id] || 0;
const boKe = (n, id, x) => { const k = S.kho[n]; k[id] = q4(k[id] - x); if (!(k[id] > 1e-6)) delete k[id]; };
const themKe = (n, id, x) => { const k = (S.kho || (S.kho = {}))[n] || (S.kho[n] = {}); k[id] = q4((k[id] || 0) + x); };
const thu = (n, v) => { if (v > 0) { if (window.QT) QT.thu(n, v); else GV.chim += v; } };
const lonThanh = THM.thanhLon = n => tier(n) === 'T1' || tier(n) === 'T2';
THM.coDon = n => ['T1', 'T2', 'T3'].includes(tier(n));
THM.coLo = id => !!NL[id] && NL[id].h !== 'hiem' && NL[id].h !== 'ky_tran';   // hàng hiếm không bán lô

// ---- thương nhân ở một nơi: người nhiều vốn nhất ----
THM.thuongNhan = n => NPCS.filter(p => song(p) && p.tp === 'thuong_nhan' && p.node === n).sort((a, b) => (b.bac || 0) - (a.bac || 0) || a.id - b.id)[0] || null;

// ---- giá (mỗi đơn vị lưu) ----
THM.gia = (id, n) => GV.gia(id, n);
THM.chiet = (ai, n) => { const p = THM.thuongNhan(n), c = CF.lo; if (!p || ai !== S || typeof aff !== 'function') return ai === S ? c.giamMin : (c.giamMin + c.giamMax) / 2; return c.giamMin + (c.giamMax - c.giamMin) * Math.max(0, Math.min(1, aff(p) / 60)); };
THM.giaLo = (id, n, ai) => { const le = THM.gia(id, n); return Math.min(le, t2(Math.max(CF.lo.san * KTL.si(id), le * (1 - THM.chiet(ai, n))))); };
THM.duLo = (id, n, x) => THM.coLo(id) && lonThanh(n) && (x * L(id) >= CF.lo.mon - 1e-6 || x * THM.gia(id, n) >= CF.lo.bac);
// NPC mua đủ một lô ở thành lớn cũng được giá lô
const mua0 = GV.mua;
if (mua0) GV.mua = (p, id, so, node, phu) => {
  const co = Math.min(so || 1, tonNut(node, id));
  if (p !== S && NL[id] && co > 0 && THM.duLo(id, node, co)) { phu = (phu || 1) * (THM.giaLo(id, node, p) / THM.gia(id, node)); dem('lo_npc'); }
  return mua0(p, id, so, node, phu);
};

// ---- người chơi mua ở chợ: lẻ hoặc lô, x tính bằng món ----
THM.bao = (id, n, mon, lo) => {
  const x = q4(mon / L(id)), gia = lo ? THM.giaLo(id, n, S) : THM.gia(id, n), tien = t2(gia * x);
  const vi = !(mon >= 1) || x > tonNut(n, id) + 1e-6 ? 'het' : lo && !THM.duLo(id, n, x) ? 'it' : S.bac < tien ? 'bac' : '';
  return { x, gia, tien, vi };
};
THM.mua = (id, mon, lo) => {
  const n = S.node, b = THM.bao(id, n, mon, lo); if (b.vi) return false;
  S.bac = t2(S.bac - b.tien); thu(n, b.tien); boKe(n, id, b.x); themVat(NL[id].t, b.x); dem(lo ? 'nc_lo' : 'nc_le');
  log(LOI.t(lo ? 'tm.mua_lo' : 'tm.mua_le', { so: slMon(NL[id].t, b.x), mon: NL[id].t, tien: LO.tien(b.tien) }), 'g'); return true;
};

// ---- đơn đặt: cọc thuộc người đặt tới khi giao ----
const ds = () => S.dh || (S.dh = []);
THM.don = () => ds().filter(o => o.ai === 'nc');
const nguoiDat = o => (o.ai === 'nc' ? S : NPCS[o.ai]);
const moDon = (ai, id, x, n, gia) => {
  const coc = t2(gia * x * CF.don.coc), p = THM.thuongNhan(n);
  if (ds().filter(o => o.ai === (ai === S ? 'nc' : ai.id)).length >= CF.don.toiDa || (ai.bac || 0) < coc) return null;
  ai.bac = t2(ai.bac - coc);
  const o = { ai: ai === S ? 'nc' : ai.id, tn: p ? p.id : null, id, x, nut: n, gia: t2(gia), coc, cho: TH.idx(), co: 0 };
  ds().push(o); return o;
};
THM.giaDat = (id, n) => THM.gia(id, n);   // giá chốt lúc đặt
THM.dat = (id, mon) => {
  const n = S.node; if (!THM.coDon(n) || !NL[id] || !(mon >= 1)) return false;
  const o = moDon(S, id, q4(mon / L(id)), n, THM.giaDat(id, n)); if (!o) return false; dem('nc_dat');
  log(LOI.t('tm.dat', { so: slMon(NL[id].t, o.x), mon: NL[id].t, coc: LO.tien(o.coc) }), 'g'); return true;
};
const boDon = o => { const i = ds().indexOf(o); if (i >= 0) ds().splice(i, 1); };
const hoanCoc = o => { const ai = nguoiDat(o); if (ai) ai.bac = t2((ai.bac || 0) + o.coc); boDon(o); };
THM.huy = i => { const o = THM.don()[i]; if (!o) return false; thu(o.nut, o.coc); if (o.co) themKe(o.nut, o.id, o.x); boDon(o); dem('huy'); return true; };   // tự huỷ: mất cọc
THM.conTra = o => t2(o.gia * o.x - o.coc);
THM.nhan = i => {
  const o = THM.don()[i]; if (!o || !o.co || S.node !== o.nut || S.bac < THM.conTra(o)) return false;
  const tien = THM.conTra(o); S.bac = t2(S.bac - tien); thu(o.nut, tien + o.coc); themVat(NL[o.id].t, o.x); boDon(o); dem('nc_nhan');
  log(LOI.t('tm.nhan', { so: slMon(NL[o.id].t, o.x), mon: NL[o.id].t, tien: LO.tien(tien) }), 'g'); return true;
};
// điểm xếp đơn: cọc, giá, quan hệ, sức mạnh quy về 0–1, cộng tháng đã chờ; thương nhân tham chuộng giá, trọng nghĩa chuộng quan hệ
THM.diem = (o, p, mx) => {
  const ai = nguoiDat(o), tg = window.NHO && NHO.tg, co = a => (p && tg ? tg(p, a) : 0);
  const qh = o.ai === 'nc' && p && typeof aff === 'function' ? Math.max(0, Math.min(1, aff(p) / 60)) : 0;
  return (o.coc / mx.coc) * (1 + 0.5 * co('tham')) + (o.gia / mx.gia) * (1 + co('tham')) + qh * (1 + co('trong_nghia')) + Math.min(1, ((ai && ai.nac) || 0) / 20) + CF.don.moiThang * (TH.idx() - o.cho);
};
// lấy hàng cho một đơn: kệ nơi đặt, kho chung, rồi nơi còn nhiều nhất
const gomHang = (id, x, n) => {
  const nguon = [['ke', n]].concat([['chung']], Object.keys(S.kho || {}).filter(m => m !== n).sort((a, b) => tonNut(b, id) - tonNut(a, id) || (a < b ? -1 : 1)).map(m => ['ke', m]));
  const co = ([k, m]) => (k === 'chung' ? (S.chung || {})[id] || 0 : tonNut(m, id));
  if (nguon.reduce((a, z) => a + co(z), 0) < x - 1e-6) return false;
  let con = x;
  for (const z of nguon) { const u = Math.min(con, co(z)); if (!(u > 1e-6)) continue;
    if (z[0] === 'chung') { S.chung[id] = q4(S.chung[id] - u); if (!(S.chung[id] > 1e-6)) delete S.chung[id]; } else boKe(z[1], id, u);
    con = q4(con - u); if (!(con > 1e-6)) break; }
  return true;
};
THM.giao = () => {
  const t = TH.idx(), L0 = ds();
  for (const o of L0.slice()) {
    const ai = nguoiDat(o), tn = o.tn != null ? NPCS[o.tn] : null;
    if (!ai || ai.chet || (o.tn != null && !song(tn) && !o.co)) { hoanCoc(o); dem('hoan'); continue; }
    if (o.co) { if (t - o.co >= CF.don.choNhan) { thu(o.nut, o.coc); themKe(o.nut, o.id, o.x); boDon(o); dem('mat_coc'); if (o.ai === 'nc') log(LOI.t('tm.mat_coc', { mon: NL[o.id].t }), 'b'); } continue; }
    if (t - o.cho >= CF.don.han) { hoanCoc(o); dem('hoan'); if (o.ai === 'nc') log(LOI.t('tm.hoan', { mon: NL[o.id].t, coc: LO.tien(o.coc) }), 'm'); }
  }
  const cho = ds().filter(o => !o.co && o.cho < t), nhom = {};
  cho.forEach(o => (nhom[o.nut + '|' + o.id] || (nhom[o.nut + '|' + o.id] = [])).push(o));
  for (const k of Object.keys(nhom).sort()) {
    const g = nhom[k], p = THM.thuongNhan(g[0].nut), mx = { coc: Math.max(...g.map(o => o.coc), 1e-6), gia: Math.max(...g.map(o => o.gia), 1e-6) };
    g.map((o, i) => [THM.diem(o, p, mx), i, o]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, , o]) => {
      if (!gomHang(o.id, o.x, o.nut)) return;
      if (o.ai === 'nc') { o.co = t; dem('toi'); log(LOI.t('tm.thu', { mon: NL[o.id].t, noi: NODE[o.nut].ten }), 'a'); return; }
      const q = NPCS[o.ai], tien = THM.conTra(o);
      if ((q.bac || 0) < tien) { thu(o.nut, o.coc); themKe(o.nut, o.id, o.x); boDon(o); dem('mat_coc'); return; }
      q.bac = t2(q.bac - tien); thu(o.nut, tien + o.coc); const ten = NL[o.id].t, tui = q.tui || (q.tui = {}); tui[ten] = q4((tui[ten] || 0) + o.x); boDon(o); dem('npc_nhan'); if (window.BNH) BNH.muaDung(q);
    });
  }
};
// NPC đặt: đang kẹt cần món, chợ quanh không có, đủ tiền; tự cân nhắc giữa món lấy được và tiền bỏ ra
THM.npcDat = () => {
  if (!window.CN || !window.NTT || !window.BNH) return;
  if (!CN.hd.tm_dat) CN.dangKyHD('tm_dat', { loi: ['lay_duoc'], hai: ['giu_tien'] });
  const het = Object.keys(NL).filter(id => !(S.chung || {})[id] && !Object.keys(S.kho || {}).some(n => tonNut(n, id) >= 1)), dang = new Set(ds().map(o => o.ai));
  const nguon = Object.keys(NL).filter(id => !het.includes(id));
  for (const p of NPCS) {
    if (!song(p) || dang.has(p.id) || !THM.coDon(p.node) || !BNH.khoa(p) || (TH.idx() + p.id) % 3) continue;
    const id = nguon.filter(x => NTT.can(p, x) && !(tonNut(p.node, x) >= 1)).sort((a, b) => GV.goc(a) - GV.goc(b) || (a < b ? -1 : 1))[0]; if (!id) continue;
    const g = THM.giaDat(id, p.node); if ((p.bac || 0) < g + (window.GC ? GC.giu(p) : 0)) continue;
    if (!(CN.xet(p, 'tm_dat', { g: GV.goc(id) * 1.5, so: g, khoa: id }).diem > 0)) continue;
    if (moDon(p, id, 1, p.node, g)) dem('npc_dat');
  }
};

// ---- ký gửi: đặt giá trên thu mua, bán dần theo nhu cầu nơi đó, phí 5 % ----
const kgDs = () => S.kg || (S.kg = []);
THM.kyGui = () => kgDs();
THM.giaGui = (id, n) => ({ tu: window.KTE && KTE.thuMua ? KTE.thuMua(NL[id].t) : 0, den: THM.gia(id, n) });
THM.gui = (id, mon, gia) => {
  const n = S.node, ten = NL[id] && NL[id].t, x = q4(mon / (ten ? L(id) : 1)); if (!ten || !(mon >= 1) || !(gia > 0) || (S.tui[ten] || 0) < x - 1e-6) return false;
  themVat(ten, -x, window.HTR ? HTR.mauGoc(ten) : undefined);
  const cu = kgDs().find(z => z.id === id && z.nut === n && z.gia === t2(gia));
  if (cu) cu.x = q4(cu.x + x); else kgDs().push({ id, x, gia: t2(gia), nut: n });
  dem('nc_gui'); log(LOI.t('tm.gui', { so: slMon(ten, x), mon: ten, gia: LO.tien(t2(gia / L(id))) }), 'g'); return true;
};
THM.rut = i => { const z = kgDs()[i]; if (!z || S.node !== z.nut) return false; themVat(NL[z.id].t, z.x, window.HTR ? HTR.mauGoc(NL[z.id].t) : undefined); kgDs().splice(i, 1); return true; };
THM.banGui = () => {
  const s = KC.so();
  for (const z of kgDs().slice()) {
    if (z.gia > THM.gia(z.id, z.nut)) continue;   // đắt hơn hàng bày thì không ai mua
    const nhu = (((s.cau || {})[z.nut] || {})[z.id] || 0) + (((s.muon || {})[z.nut] || {})[z.id] || 0);
    const x = q4(Math.min(z.x, Math.max(CF.kg.itNhat, nhu))), tien = t2(x * z.gia); if (!(x > 0) || (window.QT && !QT.coViec(z.nut, tien))) continue;
    const tra = window.QT ? QT.tra(z.nut, tien) : tien; if (!(tra > 0)) continue;
    const thuVe = t2(tra * (1 - CF.kg.phi)); S.bac = t2(S.bac + thuVe); themKe(z.nut, z.id, x); z.x = q4(z.x - x); dem('gui_ban');
    log(LOI.t('tm.gui_ban', { so: slMon(NL[z.id].t, x), mon: NL[z.id].t, noi: NODE[z.nut].ten, tien: LO.tien(thuVe) }), 'g');
    if (!(z.x > 1e-6)) kgDs().splice(kgDs().indexOf(z), 1);
  }
};

// ---- lịch sử giá: xu hướng 3 tháng cho màn chợ ----
const ghiGia = () => { const h = S.siLs || (S.siLs = {}); for (const id of Object.keys(KC.so().si || {}).sort()) { const a = h[id] || (h[id] = []); a.push(t2(KTL.si(id))); if (a.length > 4) a.shift(); } };
THM.xuHuong = id => { const a = (S.siLs || {})[id]; if (!a || a.length < 2) return 0; const d = a[a.length - 1] / a[0] - 1; return d > 0.05 ? 1 : d < -0.05 ? -1 : 0; };
THM.nhan3 = id => { const v = KTL.si(id) / GV.goc(id); return v < 0.8 ? 'du' : v > 1.25 ? 'khan' : 'can'; };

const sinh0 = GV.sinhThang;
GV.sinhThang = () => { sinh0(); THM.giao(); THM.npcDat(); THM.banGui(); ghiGia(); };
})();
