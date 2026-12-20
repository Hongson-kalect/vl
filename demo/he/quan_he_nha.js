/* Quan hệ trong nhà (the_gioi/132; chốt người dùng 2026-12-17): đạo lữ mới chỉ là NGƯỜI YÊU, cưới rồi là vợ chồng (p.vc) mới có con.
   Hằng tháng: cưới, thăm nhau, chăm người bị thương; hộ pháp khi đột phá; đi tìm người nhà ở xa; goá thì để tang rồi có thể tái hợp.
   "Con" = người mới (18 tuổi) thay người chết là con của một đôi vợ chồng. Tắt: ?qhn=0. Số tạm (QHN.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || /[?&]qhn=0(&|$)/.test(location.search)) return;
  const CF = { cuoiSau: 6, cuoiA: 60, cuoiXs: 0.2, leCuoi: 1, honTren: 10, rmSau: 2, honThongGia: 4, tang: 12, thamXs: 0.35, thamA: 3, chamBt: 1, hoNac: 1, xaCach: 6, xaHop: 3, xaXs: 0.3, ncHc: 80, ncLe: 4, songCach: 1, songHs: 3 };   // tạm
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
    a.vc = b.vc = true; dem('cuoi'); gan(a, b, 10); QHN.giaPha(a, b);
    if (window.SU) SU.ghi('cuoi', a, b, a.node, {});
    bao(`${a.ten} và ${b.ten} thành vợ chồng.`, a.node);
  };
  // cưới: hai bên gia phả quen nhau, quý nhau thêm (người cưới và bậc trên mạnh nhất, bậc dưới nhẹ hơn). 2026-12-18
  const trong = vai => (/^(Cha|Mẹ)$/.test(vai) ? 1 : /^(Anh|Chị)/.test(vai) ? 0.6 : /^Em/.test(vai) ? 0.4 : /^Con/.test(vai) ? 0.3 : 0);
  QHN.giaPha = (a, b) => {
    const ka = nha(a).filter(q => q !== b).map(q => ({ q, w: trong((GD.than(a).find(z => z.q === q) || {}).vai || '') })).filter(z => z.w > 0);
    const kb = nha(b).filter(q => q !== a).map(q => ({ q, w: trong((GD.than(b).find(z => z.q === q) || {}).vai || '') })).filter(z => z.w > 0);
    for (const z of ka) { gan(b, z.q, CF.honTren * z.w); const c = bond(b, z.q); if (c) c.f = Math.max(c.f || 0, 4); }
    for (const z of kb) { gan(a, z.q, CF.honTren * z.w); const c = bond(a, z.q); if (c) c.f = Math.max(c.f || 0, 4); }
    for (const x of ka) for (const y of kb) if (x.q !== y.q) { gan(x.q, y.q, CF.honThongGia * x.w * y.w * 2); const c = bond(x.q, y.q); if (c) c.f = Math.max(c.f || 0, 3); }
    dem('hon_gia_pha', ka.length + kb.length);
  };
  const xetCuoi = (p, t) => {
    const q = p.dl != null && NPCS[p.dl]; if (!song(q) || p.vc || p.id > q.id) return;
    if (p.dlT == null) { p.dlT = t; return; }
    if (t - p.dlT < CF.cuoiSau || p.node !== q.node) return;
    const x = bond(p, q), y = bond(q, p); if (!x || x.a < CF.cuoiA || y.a < CF.cuoiA || rb('cuoi', p.id) >= CF.cuoiXs) return;
    const le = z => Math.round(SK.luong(z) * CF.leCuoi); if ((p.bac || 0) < le(p) || (q.bac || 0) < le(q)) return;
    p.bac -= le(p); q.bac -= le(q); cuoi(p, q);
  };

  // người yêu chưa cưới ra mắt nhà nhau (một lần, khi ở cùng nơi với người nhà: cha mẹ, anh chị em, con; người trong cuộc tự cân nhắc qua CN): người nhà quen và quý thêm, bằng nửa mức lễ cưới
  const xetRaMat = (p, t) => {
    const q = p.dl != null && NPCS[p.dl]; if (!window.CNG || !song(q) || p.vc || p.id > q.id || p.rm === q.id || p.dlT == null || t - p.dlT < CF.rmSau || p.node !== q.node) return;
    const cm = z => nha(z).filter(x => x.node === p.node && trong((GD.than(z).find(y => y.q === x) || {}).vai || '') > 0), ka = cm(p).filter(x => x !== q), kb = cm(q).filter(x => x !== p);
    if (!ka.length && !kb.length) return;
    const x = bond(p, q); if (!x || CNG.chon(p, 'rm' + q.id, { gd_binh_yen: 0.8, gd_ra_mat: 0.4 + x.a / 100 }) !== 'gd_ra_mat') return;
    p.rm = q.id; q.rm = p.id; dem('gia_mat');
    for (const z of ka) gan(q, z, CF.honTren / 2); for (const z of kb) gan(p, z, CF.honTren / 2);
    bao(`${p.ten} và ${q.ten} ra mắt người nhà.`, p.node);
  };

  // ---------- thăm nhau, chăm sóc ----------
  QHN.tham = (p, q) => { gan(p, q, CF.thamA); p.tm = Math.max(-2, (p.tm || 0) - 1); dem('tham'); if (window.BIET) BIET.su(q, 'cham_soc', 0.3); };
  const trongNha = p => {
    const o = nha(p).filter(q => q.node === p.node); if (!o.length) return;
    const dau = o.find(q => (q.bt || 0) > 0); if (dau) { dau.bt = Math.max(0, dau.bt - CF.chamBt); gan(dau, p, CF.thamA); dem('cham_soc'); return; }
    if (rb('tham', p.id) < CF.thamXs) QHN.tham(p, o[Math.floor(rb('ai', p.id) * o.length)]);
  };
  // vợ chồng về chung một nhà, một quê (người không thuộc thế lực / chưa có nhà theo người kia)
  const chung = (p, q) => {
    const N = window.NHA; let hp = N && N.cua(p), hq = N && N.cua(q), g;
    if (N && !hp && !hq && (p.bac || 0) + (q.bac || 0) >= (g = N.giaO(p.nha || p.node)) && N.lap(p.nha || p.node, [p.id, q.id])) { const a = Math.min(p.bac || 0, g); p.bac = (p.bac || 0) - a; q.bac = (q.bac || 0) - (g - a); dem('mua_nha_cuoi'); hp = N.cua(p); }
    else if (hp && !hq) { hp.ds.push(q.id); q.nhaO = p.nhaO; } else if (hq && !hp) { hq.ds.push(p.id); p.nhaO = q.nhaO; }
    const np = p.nha || p.node, nq = q.nha || q.node; if (np === nq) return;
    // người con gái về nhà chồng; nếu chỉ nhà vợ có cửa nhà thì chồng theo về đó
    const nu = p.gioi === 'nu' ? p : q, nam = nu === p ? q : p, hn = nu === p ? hp : hq, hm = nam === p ? hp : hq;
    const theo = hn && !hm ? nam : nu;
    theo.nha = theo === q ? np : nq; dem('ve_chung');
  };
  QHN.thang = () => {
    GD.dam(); if (!S.gd) return; const t = TH.idx(); if (S.gd.qhnT === t) return; S.gd.qhnT = t;
    for (const p of NPCS) { if (!song(p)) continue; xetRaMat(p, t); xetCuoi(p, t); if (p.vc && p.dl != null && p.id < p.dl && song(NPCS[p.dl])) chung(p, NPCS[p.dl]); if (GD.coNha(p)) trongNha(p); }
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

  // ---------- đợt 2: đủ thân thì nói chí hướng và chuyện nhà khi trò chuyện ----------
  const Y = { bao_thu: 'đòi lại món nợ máu', len_chuc: 'được cất nhắc lên chức', cau_dao: 'tu cho tới nơi tới chốn', che_cho: 'giữ cho người thân được yên', an_cu: 'yên ổn một chỗ mà sống', lam_giau: 'kiếm cho đủ bạc',
    tinh_nghe: 'giỏi cái nghề trong tay', hanh_hiep: 'gặp chuyện bất bình thì ra tay', duong_danh: 'cho thiên hạ biết tên', ngao_du: 'đi đây đi đó một phen', ket_giao: 'có thêm vài người bạn', vao_the_luc: 'tìm một nơi nương thân',
    boi_duong: 'dạy được đứa trò ra hồn', dao_lu: 'có người bầu bạn', bi_canh: 'vào bí cảnh một lần', sat_sinh: 'lấy máu kẻ khác mà luyện thân', diet_yeu: 'dọn bớt yêu thú', xung_ba: 'đứng trên đầu người khác', cuop_doat: 'thứ gì muốn thì lấy', ta_tu: 'đi con đường tắt, chớ hỏi' };
  QHN.Y = Y;
  const goi = (p, q) => (p.dl === q.id ? (!p.vc ? 'người trong lòng' : q.gioi === 'nu' ? 'nhà ta' : 'ông nhà ta') : '');
  const noi = n => (NODE[n] || {}).ten || 'nơi xa';
  QHN.keChuyen = p => {
    if (!p || p.vo || p.chet) return '';
    const tq = window.TQ ? TQ.tq(p) : 0, td = typeof thaiDo === 'function' ? thaiDo(p) : '', than = tq >= 2 || td === 'tin_can' || p.dlCua === 'nc';
    if (!than && td !== 'than_thien') return '';
    const cau = [], ch = p.ch && Y[p.ch.id];
    cau.push(ch ? `Dạo này ta chỉ mong ${ch}.` : 'Ta còn chưa biết đời mình muốn gì.');
    if (ch) (S.nghe || (S.nghe = {}))[p.id] = { ch: p.ch.id, sn: than ? (p.sn || []).filter(i => Y[i]).slice(0, 1) : [], t: TH.idx() };   // người chơi đã nghe thấy → hồ sơ nhớ (có thể cũ khi họ đổi chí)
    if (!than) return ` "${cau[0]}"`;
    const phu = (p.sn || []).map(i => Y[i]).filter(Boolean)[0]; if (phu) cau.push(`Được thì cũng muốn ${phu}.`);
    GD.dam(); const nhaM = [];
    const ds = GD.coNha(p) ? GD.than(p) : [];
    if (p.mt && p.mt.loai === 'bao_thu' && NPCS[p.mt.nan] && NPCS[p.mt.tieu]) nhaM.push(`Mối thù của ${NPCS[p.mt.nan].ten}, ta chưa quên được ${NPCS[p.mt.tieu].ten}.`);
    if (QHN.tang(p)) nhaM.push('Nhà ta vừa có tang, lòng còn nặng lắm.');
    const vc = p.dl != null && song(NPCS[p.dl]) && NPCS[p.dl];
    if (vc) nhaM.push(!p.vc ? `Ta với ${vc.ten} đang thương nhau, chưa dám tính chuyện cưới.` : vc.node !== p.node ? `${goi(p, vc)} là ${vc.ten}, đang ở tận ${noi(vc.node)}.`.replace(/^./, c => c.toUpperCase()) : `${goi(p, vc)} là ${vc.ten}, hai người vẫn đỡ đần nhau.`.replace(/^./, c => c.toUpperCase()));
    const dau = ds.find(z => !z.q.chet && (z.q.bt || 0) > 0); if (dau) nhaM.push(`${dau.q.ten} đang bị thương, ta lo lắm.`);
    const con = ds.filter(z => /^Con/.test(z.vai) && !z.q.chet); if (con.length) nhaM.push(con.length === 1 ? `Đứa con ta, ${con[0].q.ten}, ${con[0].q.node === p.node ? 'vẫn ở gần' : 'đang ở ' + noi(con[0].q.node)}.` : `Ta có ${con.length} đứa con đã trưởng thành.`);
    const cm = ds.find(z => /^(Cha|Mẹ)$/.test(z.vai)); if (cm && !nhaM.length) nhaM.push(cm.q.chet ? `${cm.vai} ta, ${cm.q.ten}, đã khuất rồi.` : `${cm.vai} ta là ${cm.q.ten}, ${cm.q.node === p.node ? 'ở ngay đây' : 'đang ở ' + noi(cm.q.node)}.`);
    return ` "${cau.concat(nhaM.slice(0, 2)).join(' ')}"`;
  };

  // ---------- người chơi cầu hôn ----------
  const lc = () => Math.round(SK.luong(S) * CF.ncLe);
  const duoc = p => S.nm && S.nm.dl === p.id && !p.vc;
  if (window.NM && NM.nut) { const n0 = NM.nut; NM.nut = function (p, b) {
    let h = n0.apply(this, arguments);
    const nghe = p && S.nghe && S.nghe[p.id];
    if (nghe && !p.vo) { const cu = TH.idx() - nghe.t, moi = p.ch && p.ch.id === nghe.ch, ds = [nghe.ch].concat(nghe.sn).map(i => Y[i]).filter(Boolean);
      h += `<details><summary class="u-btn">▾ Tâm nguyện</summary><div class="xau" style="display:block">${ds.map((x, i) => `<div class="gp-dong"><span class="m">${i ? 'Phụ' : 'Chính'}</span> ${x}</div>`).join('')}<div class="m">nghe ${cu <= 0 ? 'tháng này' : cu + ' tháng trước'}${moi || cu < 6 ? '' : ' · có thể đã đổi'}</div></div></details>`; }
    if (p && S.nm && S.nm.dl === p.id) { const N = S.nm, th = S.gd && S.gd.thai, sc = N.songT == null ? 'chưa song tu' : `song tu cách đây ${Math.max(0, TH.idx() - TH.idx(N.songT))} tháng`;
      h += `<div class="m">${p.vc ? (p.gioi === 'nu' ? 'Vợ' : 'Chồng') : 'Người yêu'} · ${sc}${p.vc ? ' · có con: ' + (N.coCon ? 'bật' : 'tắt') : ''}${th ? ` · thai kỳ tháng ${Math.min(9, TH.idx() - th.t + 1)}/9` : ''}</div>`; }
    if (p && duoc(p)) h += b('nm_cuoi', '▸ Cầu hôn', `lễ ${lc()} bạc · cần hảo cảm ${CF.ncHc}`);
    if (p && S.nm && S.nm.dl === p.id && p.node === S.node) { h += b('nm_songtu', '▸ Song tu', `cùng ${p.ten} luyện công · mỗi ${CF.songCach} tháng`); if (p.vc) h += b('nm_con', S.nm.coCon ? '▸ Có con: BẬT' : '▸ Có con: TẮT', 'chỉ có thai khi là vợ chồng và có song tu'); }
    return h; }; }
  if (typeof npcAct === 'function') { const a0 = window.npcAct; window.npcAct = function (id, a) {
    if (a === 'nm_con' && S.nm) { S.nm.coCon = !S.nm.coCon; if (typeof render === 'function') render(); return; }
    if (a === 'nm_songtu') { const p = NPCS[id], N = S.nm; if (!p || !N || N.dl !== p.id || p.node !== S.node) return;
      if (N.songT != null && S.ngay - N.songT < SU.MO(CF.songCach)) log(`${p.ten} cười: "Mới song tu chưa lâu, đừng ham quá."`, 'm');
      else { N.songT = S.ngay; const k = (S.kn_van || []).find(i => S.kn[i]); if (k && window.KN && KN.tu) { try { KN.tu(k, (window.NM ? NM.CF.chiDiem : 3) * CF.songHs, 'song_tu'); } catch (e) { } } if (typeof ddTroiGio === 'function') ddTroiGio(3); if (window.TQ && TQ.an) TQ.an(p, 0, 'song tu'); log(`Bạn và ${p.ten} song tu, khí tức hoà quyện.`, 'm'); }
      if (typeof render === 'function') render(); return; }
    if (a !== 'nm_cuoi') return a0.apply(this, arguments);
    const p = NPCS[id]; if (!p || !duoc(p)) return;
    const hc = typeof hcEff === 'function' ? hcEff(p) : p.hc || 0;
    if (hc < CF.ncHc) log(`${p.ten} mỉm cười: "Để thêm ít lâu nữa đã."`, 'm');
    else if (S.bac < lc()) log('Không đủ bạc làm lễ cưới.', 'b');
    else { S.bac -= lc(); p.vc = true; const h = S.gd && S.gd.nha && S.gd.nha[S.nhaO]; if (h) { const cu = S.gd.nha[p.nhaO]; if (cu && cu !== h) cu.ds = cu.ds.filter(i => i !== p.id); if (!h.ds.includes(p.id)) h.ds.push(p.id); p.nhaO = S.nhaO; } log(`Bạn và ${p.ten} thành vợ chồng (lễ ${lc()} bạc).`, 'm'); }
    if (typeof render === 'function') render();
  }; }
})();
