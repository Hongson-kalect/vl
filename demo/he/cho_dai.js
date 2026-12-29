/* CHD — bước 2.3 (the_gioi/155 §3.2b, §3.5): chợ bán tới dải nào. Nạp ngay sau gia_vat.js. Tắt: ?chd=0. Số đều tạm.
   - Trần dải theo nơi: thôn, trấn, sơn môn, trại: dải 2 · thành và nơi có hắc thị: dải 3 nhưng ít · dải 4–5 không ra chợ.
   - Mọi đường đưa nguyên liệu vào S.kho đi qua CHD.nhap / CHD.max. Hàng vượt trần: thế lực của người bán, hoặc chủ nơi đó, mua bằng quỹ vào kho của mình (người bán tới tận nơi); không ai đủ quỹ thì thương lái chở đi.
   - Tiệm bán vật tu hành (tu_hanh.js, dot_pha.js) theo cùng trần; dải 3 mỗi nơi có số món giới hạn mỗi tháng, người chơi và NPC dùng chung (NPC chừa lại vài món). */
(function () {
  'use strict';
  if (!window.TN || !window.TH || !window.GV) return;
  const CF = { bat: !/[?&]chd=0(&|$)/.test(location.search), tran: 2, tranThanh: 3, khoIt: 2 /* mỗi loại hàng dải 3 ở thành */, tiem: { thanh: 6, hac: 3 } /* món dải 3 mỗi tháng */, chua: 2, tam: 3 /* NPC đi mua xa nhất, bước đường */, xa: 0.25 };
  const CHD = window.CHD = { CF, dem: {} };
  const NL = TN.nl, idx = () => TH.idx(), dem = (k, n) => { CHD.dem[k] = (CHD.dem[k] || 0) + (n || 1); };
  const hac = n => ((DATA.dia_diem[n] || {}).dia_diem || []).some(d => /hac_thi/.test(String(d.id)));
  const thanh = n => (NODE[n] || {}).loai === 'Thành Trì';
  CHD.tran = n => (!CF.bat ? 9 : thanh(n) || hac(n) ? CF.tranThanh : CF.tran);
  CHD.max = (n, id) => { const d = (NL[id] || {}).d || 1; return !CF.bat || d <= CF.tran ? GV.CF.khoMax : d <= CHD.tran(n) ? CF.khoIt : 0; };
  // thế lực mua món vượt trần chợ: còn hơn một tháng chi sau khi trả thì mua. Luật số, không cân nhắc riêng: tiền nhỏ, kho cùng dải luôn cần
  const nguoiMua = (n, d, gia, p) => {
    const T = (S.tgx || {}).tl || {}, ok = k => k && T[k] && (!window.TLV || !TLV.tran || d <= TLV.tran(k)) && T[k].bac - gia >= (T[k].m || 1);
    const chu = window.SHU && SHU.chi(n);
    return [p && p.k, chu].find(ok) || ((NODE[n] || {}).the_luc || []).filter(ok).sort((a, b) => T[b].bac - T[a].bac || (a < b ? -1 : 1))[0] || null;
  };
  // p bán `so` món id ở nút n (tiền người bán do nơi gọi trả). Trả 'cho' | 'kho' | 'di'
  // thế lực quanh đó mua hàng nơi không bày được, trả đúng số người bán nhận
  CHD.mua = (n, id, so, tra, p) => {
    const x = NL[id], k = x && nguoiMua(n, x.d, tra, p); if (!k) return false;
    const s = S.tgx.tl[k]; s.bac = Math.round((s.bac - tra) * 100) / 100; (s.kho || (s.kho = {}))[x.d] = Math.round((s.kho[x.d] || 0) + GV.goc(id) * so); dem('vao_kho', so); return true;
  };
  CHD.nhap = (n, id, so, p, daTra) => {
    const x = NL[id]; if (!x) return null; const m = CHD.max(n, id);
    if (m > 0) { const K = S.kho || (S.kho = {}), o = K[n] || (K[n] = {}), co = o[id] || 0; o[id] = Math.max(co, Math.min(m, co + so)); if (window.KC) KC.vao(id, co + so - o[id]); return 'cho'; }
    const g = GV.goc(id) * so, tra = Math.round(g * (window.KTE && KTE.CF.thuMua || 0.5)), k = daTra ? null : nguoiMua(n, x.d, tra, p);   // daTra: người bán đã được trả ở nơi gọi
    if (!k) { if (window.KC) { KC.vao(id, so); return 'chung'; } dem('cho_di', so); return 'di'; }
    const s = S.tgx.tl[k]; s.bac = Math.round((s.bac - tra) * 100) / 100; (s.kho || (s.kho = {}))[x.d] = Math.round((s.kho[x.d] || 0) + g); dem('vao_kho', so); return 'kho';
  };
  // ván lưu trước 2.3: hàng vượt trần rời chợ (một lần)
  CHD.don = () => { if (!CF.bat || S.chdDon) return; S.chdDon = 1; for (const n in S.kho || {}) for (const id in S.kho[n]) { const m = CHD.max(n, id); if (S.kho[n][id] > m) { if (m) S.kho[n][id] = m; else delete S.kho[n][id]; } } };
  // ---- tiệm vật tu hành ----
  const goi = n => (thanh(n) ? CF.tiem.thanh : CF.tiem.hac);
  CHD.con = (n, d) => { if (!CF.bat || d <= CF.tran) return Infinity; if (d > CHD.tran(n)) return 0; const x = (S.tiemDai || {})[n]; return goi(n) - (x && x[0] === idx() ? x[1] : 0); };
  CHD.tru = (n, d) => { if (!CF.bat || d <= CF.tran) return; const o = S.tiemDai || (S.tiemDai = {}), x = o[n], t = idx(); o[n] = [t, (x && x[0] === t ? x[1] : 0) + 1]; };
  let ds = null, dsV = -1;
  const noiBan = () => { const v = DATA.ban_do.nut.length + '|' + (window.KC ? idx() + '|' + JSON.stringify(KC.so().bac) : ''); if (!ds || dsV !== v) { dsV = v; ds = DATA.ban_do.nut.filter(n => CHD.tran(n.id) > CF.tran).map(n => n.id); } return ds; };
  // nơi NPC mua được món dải d: { n, phu } hoặc null
  CHD.noiMua = (p, d) => {
    if (!CF.bat || d <= CF.tran) return { n: null, phu: 1 }; if (d > CF.tranThanh && !window.KC) return null; let t = null;
    for (const n of noiBan()) { if (CHD.con(n, d) <= CF.chua) continue; const k = n === p.node ? 0 : NHO.hop(p.node, n, CF.tam + 1); if (k <= CF.tam && (!t || k < t.k)) t = { n, k }; }
    return t && { n: t.n, phu: 1 + CF.xa * t.k };
  };
  // vì sao tiệm ở đây không bán; rỗng = bán
  CHD.vi = (n, d) => (CHD.con(n, d) > 0 ? '' : LOI.t(d > CF.tranThanh ? 'cho.dinh' : d > CHD.tran(n) ? 'cho.xa' : 'cho.het', { dai: d }));
})();
