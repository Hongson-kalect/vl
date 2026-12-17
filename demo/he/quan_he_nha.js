/* Quan hệ trong nhà (the_gioi/132; chốt người dùng 2026-12-17): đạo lữ mới chỉ là NGƯỜI YÊU, cưới rồi là vợ chồng (p.vc) mới có con.
   Hằng tháng: cưới, thăm nhau, chăm người bị thương; hộ pháp khi đột phá; đi tìm người nhà ở xa; goá thì để tang rồi có thể tái hợp.
   "Con" = người mới (18 tuổi) thay người chết là con của một đôi vợ chồng. Tắt: ?qhn=0. Số tạm (QHN.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || /[?&]qhn=0(&|$)/.test(location.search)) return;
  const CF = { cuoiSau: 6, cuoiA: 60, cuoiXs: 0.2, leCuoi: 1, tang: 12, conXs: 0.6, conTuoi: 38, conToiDa: 2, conThu: 0.5,
    thamXs: 0.35, thamA: 3, chamBt: 1, hoNac: 1, xaCach: 6, xaHop: 3, xaXs: 0.3, ncHc: 80, ncLe: 4 };   // tạm
  const QHN = window.QHN = { CF };
  const rb = (...a) => RNG.bam(['qhn', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const bond = (a, b) => window.QH ? QH.cap(a, b) : null;
  const gan = (a, b, n) => { for (const [x, y] of [[a, b], [b, a]]) { const z = bond(x, y); if (z) z.a = Math.min(100, (z.a || 0) + n); } };
  const bao = (t, node) => { if (window.XH && XH.ghi) XH.ghi(t, node); };
  const tg = (p, k) => (p.tag_w || {})[k] || 0;
  const nha = p => (GD.coNha(p) ? GD.than(p).map(z => z.q).filter(q => song(q) && q.id !== p.id) : []);

  // ---------- người yêu → vợ chồng ----------
  const cuoi = (a, b) => {
    a.vc = b.vc = true; dem('cuoi'); gan(a, b, 10);
    if (window.SU) SU.ghi('cuoi', a, b, a.node, {});
    bao(`${a.ten} và ${b.ten} thành vợ chồng.`, a.node);
  };
  const xetCuoi = (p, t) => {
    const q = p.dl != null && NPCS[p.dl]; if (!song(q) || p.vc || p.id > q.id) return;
    if (p.dlT == null) { p.dlT = t; return; }
    if (t - p.dlT < CF.cuoiSau || p.node !== q.node) return;
    const x = bond(p, q), y = bond(q, p); if (!x || x.a < CF.cuoiA || y.a < CF.cuoiA || rb('cuoi', p.id) >= CF.cuoiXs) return;
    const le = z => Math.round(SK.luong(z) * CF.leCuoi); if ((p.bac || 0) < le(p) || (q.bac || 0) < le(q)) return;
    p.bac -= le(p); q.bac -= le(q); cuoi(p, q);
  };

  // ---------- thăm nhau, chăm sóc ----------
  QHN.tham = (p, q) => { gan(p, q, CF.thamA); p.tm = Math.max(-2, (p.tm || 0) - 1); dem('tham'); if (window.BIET) BIET.su(q, 'cham_soc', 0.3); };
  const trongNha = p => {
    const o = nha(p).filter(q => q.node === p.node); if (!o.length) return;
    const dau = o.find(q => (q.bt || 0) > 0); if (dau) { dau.bt = Math.max(0, dau.bt - CF.chamBt); gan(dau, p, CF.thamA); dem('cham_soc'); return; }
    if (rb('tham', p.id) < CF.thamXs) QHN.tham(p, o[Math.floor(rb('ai', p.id) * o.length)]);
  };
  QHN.thang = () => {
    GD.dam(); if (!S.gd) return; const t = TH.idx(); if (S.gd.qhnT === t) return; S.gd.qhnT = t;
    for (const p of NPCS) { if (!song(p)) continue; xetCuoi(p, t); if (GD.coNha(p)) trongNha(p); }
  };
  if (window.TH && TH.npcThang) { const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { QHN.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; }; }

  // người yêu / vợ chồng / con ở nút khác: thỉnh thoảng đi tìm (di_chuyen.js)
  QHN.timTham = p => {
    if (!GD.coNha(p) || (p.thamT != null && TH.idx() - p.thamT < CF.xaCach)) return [];
    if (rb('xa', p.id) >= CF.xaXs * (1 + tg(p, 'thuong_gia_dinh'))) return [];
    return nha(p).filter(q => q.node !== p.node && (q.id === p.dl || (q.gd && (q.gd.cha === p.id || q.gd.me === p.id))));
  };
  // hộ pháp: người nhà cùng nơi, đủ sức, canh lúc đột phá
  QHN.hoPhap = p => { if (p === S) { const i = S.nm && S.nm.dl, q = i != null && NPCS[i]; return !!(song(q) && q.node === S.node && (q.nac || 1) >= S.nac - CF.hoNac); }
    return nha(p).some(q => q.node === p.node && (q.nac || 1) >= (p.nac || 1) - CF.hoNac); };

  // ---------- goá: để tang rồi mới có thể kết đôi lại ----------
  QHN.tang = p => p.tangDen != null && TH.idx() < p.tangDen;
  if (window.KT && KT.choChet) { const c0 = KT.choChet; KT.choChet = function (p) {
    const r = c0.apply(this, arguments);
    const q = p && p.chet && p.dl != null && NPCS[p.dl];
    if (song(q) && q.dl === p.id) { if (q.vc) { (q.cuu || (q.cuu = [])).push(p.id); q.tangDen = TH.idx() + CF.tang; dem('goa'); } q.dl = null; delete q.vc; delete q.dlT; }
    return r; }; }

  // ---------- con: người mới thay người chết có thể là con của một đôi vợ chồng ----------
  if (window.VD && VD.sinh) { const s0 = VD.sinh; VD.sinh = slot => {
    const c = s0(slot); try { GD.dam(); if (!S.gd || c.vo || rb('con', c.id) >= CF.conXs) return c;
      const qg = n => (NODE[n] || {}).quoc_gia, soCon = a => NPCS.filter(z => z.gd && (z.gd.cha === a.id || z.gd.me === a.id)).length;
      const doi = NPCS.filter(a => { const b = a.dl != null && NPCS[a.dl]; return a.vc && a.gioi === 'nam' && song(a) && song(b) && qg(a.node) === qg(c.node) && VD.tuoi(a) >= CF.conTuoi && VD.tuoi(b) >= CF.conTuoi && soCon(a) < CF.conToiDa; });
      if (!doi.length) return c;
      const gan0 = doi.filter(a => a.node === c.node), ds = gan0.length ? gan0 : doi, a = ds[Math.floor(rb('bm', c.id) * ds.length)], b = NPCS[a.dl];
      [a, b].forEach(pa => GD.chaCon(pa, c));
      c.ho = a.ho; [a, b].forEach(pa => { const top = Object.entries(pa.tag_w || {}).sort((x, y) => y[1] - x[1])[0]; if (top) { c.tag_w = c.tag_w || {}; c.tag_w[top[0]] = Math.max(c.tag_w[top[0]] || 0, top[1] * 0.7); } });
      const B = S.bond || {}; for (const k in B) { const [i, j] = k.split('>'); if ((+i !== a.id && +i !== b.id) || !(B[k].h >= 50)) continue; const X = NPCS[+j]; if (!song(X)) continue; const z = bond(c, X); if (z) z.h = Math.max(z.h || 0, B[k].h * CF.conThu); }
      const h = S.gd.nha && (S.gd.nha[a.nhaO] || S.gd.nha[b.nhaO]); if (h) { h.ds.push(c.id); c.nhaO = S.gd.nha[a.nhaO] ? a.nhaO : b.nhaO; }
      dem('con'); bao(`${c.ten}, con của ${a.ten} và ${b.ten}, nay đã trưởng thành.`, c.node);
    } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    return c; }; }

  // ---------- người chơi cầu hôn ----------
  const lc = () => Math.round(SK.luong(S) * CF.ncLe);
  const duoc = p => S.nm && S.nm.dl === p.id && !p.vc;
  if (window.NM && NM.nut) { const n0 = NM.nut; NM.nut = function (p, b) {
    const h = n0.apply(this, arguments); return p && duoc(p) ? h + b('nm_cuoi', '▸ Cầu hôn', `lễ ${lc()} bạc · cần hảo cảm ${CF.ncHc}`) : h; }; }
  if (typeof npcAct === 'function') { const a0 = window.npcAct; window.npcAct = function (id, a) {
    if (a !== 'nm_cuoi') return a0.apply(this, arguments);
    const p = NPCS[id]; if (!p || !duoc(p)) return;
    const hc = typeof hcEff === 'function' ? hcEff(p) : p.hc || 0;
    if (hc < CF.ncHc) log(`${p.ten} mỉm cười: "Để thêm ít lâu nữa đã."`, 'm');
    else if (S.bac < lc()) log('Không đủ bạc làm lễ cưới.', 'b');
    else { S.bac -= lc(); p.vc = true; const h = S.gd && S.gd.nha && S.gd.nha[S.nhaO]; if (h) { const cu = S.gd.nha[p.nhaO]; if (cu && cu !== h) cu.ds = cu.ds.filter(i => i !== p.id); if (!h.ds.includes(p.id)) h.ds.push(p.id); p.nhaO = S.nhaO; } log(`Bạn và ${p.ten} thành vợ chồng (lễ ${lc()} bạc).`, 'm'); }
    if (typeof render === 'function') render();
  }; }
})();
