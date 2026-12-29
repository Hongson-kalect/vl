/* DOISAN — V3 (chốt người dùng 2026-12-16): tổ đội săn yêu thú. Nạp sau truyen_thu.js. Tắt: ?doisan=0. Số tạm (CF).
   - Lập đội khi cần vật từ yêu thú ngang hoặc hơn mình (dải): rủ người cùng chỗ cần vật đó / bạn / đồng môn, tối đa 4; người mang tiếng gian tham (đã nghe tin) không ai theo.
   - Đội toàn NPC: gộp theo tháng, so sức đội với sức yêu thú. Đội có người chơi: đánh trận thật, đồng đội làm yêu thú yếu đi.
   - Chia: người đang cần lấy trước, người giữ bù bạc theo giá chợ; có thể nuốt riêng (GV.chia) → thù + tiếng gian tham.
   - Thua: bỏ chạy, người yếu nhất dễ bị thương, chết hiếm; kẻ nhát chạy trước bị đồng đội ghi hận. */
(function () {
  'use strict';
  if (!window.NTT || !window.GV || !window.TN || !window.XH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]doisan=0(&|$)/.test(location.search), toiDa: 4, banA: 50, tim: 1.5, n: 3, chet: 0.05, nhat: 0.45, thuNhat: 20, bt: [2, 4], yeuMax: 4, yeuHs: 2, anChan: 30 };
  const DS = window.DOISAN = { CF, dem: {} };
  const dem = k => { DS.dem[k] = (DS.dem[k] || 0) + 1; };
  const { tg, bd } = NHO, NL = TN.nl;
  const rb = (...a) => RNG.bam(['ds'].concat(a).join('|'));
  const song = p => p && !p.vo && !p.chet && !(p.bt > 0) && !(p.giam > S.ngay);
  const gian = (q, ke) => !!(window.TNP && TNP.muc && TNP.muc(q, ke, 'gian_tham') > 0);
  const them = (p, ten, n) => { p.tui = p.tui || {}; p.tui[ten] = (p.tui[ten] || 0) + n; };
  // nấc của yêu thú = giữa các nấc cùng dải với vật nó cho
  DS.nacQuai = d => { const L = []; for (let n = 1; n <= 19; n++) if (dai(n) === d) L.push(n); return L.length ? L[Math.floor(L.length / 2)] : 1; };
  const smQuai = d => XH.sm({ id: -1, nac: DS.nacQuai(d), pv: {}, tag_w: {}, tinh: [] });
  const ban = (p, q) => (bd(p, q) || { a: 0 }).a >= CF.banA && (bd(q, p) || { a: 0 }).a >= CF.banA;
  DS.ru = (p, id, t) => NPCS.filter(q => q !== p && song(q) && q.node === p.node && q.sanT !== t && !gian(q, p) && (NTT.can(q, id) || ban(p, q) || p.k && p.k === q.k))
    .sort((a, b) => (NTT.can(b, id) ? 1 : 0) - (NTT.can(a, id) ? 1 : 0) || XH.sm(b) - XH.sm(a)).slice(0, CF.toiDa - 1);
  const chay = (doi, t) => { const nhat = doi.find(q => tg(q, 'nhat_gan', 'so_hai') >= CF.nhat && rb('chay', q.id, t) < 0.5); if (!nhat) return; doi.forEach(o => { if (o !== nhat) { const x = QH.cap(o, nhat); x.h = Math.min(100, x.h + CF.thuNhat); } }); dem('bo_chay'); };
  const thuong = (q, t) => { q.bt = Math.max(q.bt || 0, CF.bt[0] + Math.floor(rb('bt', q.id, t) * (CF.bt[1] - CF.bt[0] + 1))); };
  // người giữ (đội trưởng) chia: ai đang cần lấy trước, còn thiếu thì bù bạc
  const chia = (p, doi, id, n, node) => {
    const ten = NL[id].t, gia = GV.gia(id, node), got = new Map(doi.map(q => [q, 0])); let con = n;
    for (const q of doi) if (con && NTT.can(q, id)) { them(q, ten, 1); got.set(q, 1); con--; }
    if (con) { them(p, ten, con); got.set(p, got.get(p) + con); }
    const phan = gia * n / doi.length, thieu = doi.filter(q => q !== p && got.get(q) * gia < phan); if (!thieu.length) return;
    const bu = thieu.reduce((s, q) => s + (phan - got.get(q) * gia), 0) / thieu.length, r = GV.chia(p, thieu, bu * (thieu.length + 1));
    if (r.kieu === 'an_chan') { thieu.forEach(q => { const x = QH.cap(q, p); x.h = Math.min(100, x.h + CF.anChan); x.a = Math.max(0, x.a - 25); }); dem('an_chan'); if (window.TNP && TNP.tieng) TNP.tieng(p, 'an_chan', node); if (window.SU) SU.ghi('doi_an_chan', p, null, node, { vat: id }); return; }
    thieu.forEach(q => { const v = Math.min(r.tra, p.bac || 0); p.bac -= v; q.bac = (q.bac || 0) + v; NHO.on(q, p, r.kieu === 'chia' ? 5 : 1, 'chia_san'); }); dem('chia');
  };
  DS.chia = chia;
  // đội NPC: trả null nếu không rủ được ai (đi một mình như cũ)
  DS.npc = (p, tot, t) => {
    if (!CF.bat) return null; const ds = DS.ru(p, tot.id, t); if (!ds.length) return null;
    // bạn tin cậy ở cùng chỗ người chơi → rủ, chờ một tháng
    if (p.node === S.node && typeof thaiDo === 'function' && thaiDo(p) === 'tin_can' && !gian(p, { id: 'nc' }) && !(S.doiRu && S.doiRu.t === t)) { S.doiRu = { id: p.id, nl: tot.id, t }; dem('ru_nc'); log(`${p.ten} rủ bạn cùng đi săn yêu thú lấy «${NL[tot.id].t}».`, 'a'); return false; }
    const doi = [p].concat(ds); doi.forEach(q => { q.sanT = t; q.banHai = t + 1; }); if (window.TGO) TGO.ghi(doi, 'vat', tot.d.n, tot.id); dem('lap_doi');
    if (rb('tim', p.id, t) >= Math.min(1, tot.P * CF.tim) * (window.DSAN ? DSAN.tiVat(tot.d.n, tot.id) : 1)) { dem('khong_gap'); return false; }
    const s = doi.reduce((a, q) => a + XH.sm(q), 0), b = smQuai(tot.n.d), P = window.ATG ? ATG.pThu(doi, b) : Math.max(0.1, Math.min(0.95, s * s / (s * s + b * b)));
    if (rb('danh', p.id, t) < P) { dem('thang'); if (window.DSAN) { DSAN.ha(tot.d.n, tot.id); doi.forEach(q => DSAN.roi(q, tot.id, 1)); } if (window.BCP) doi.forEach(q => BCP.haThu(q, NL[tot.id].t)); chia(p, doi, tot.id, 1 + Math.floor(rb('so', p.id, t) * CF.n), p.node); return true; }
    dem('thua'); const yeu = doi.slice().sort((x, y) => XH.sm(x) - XH.sm(y))[0];
    if (rb('chet', yeu.id, t) < CF.chet && window.KT && KT.choChet) { KT.choChet(yeu, 'yeu_thu'); dem('chet'); } else thuong(yeu, t);
    chay(doi.filter(q => !q.chet), t); return false;
  };
  // ---------- người chơi ----------
  const quaiO = node => { const o = []; for (const d of (TN.diemSong ? TN.diemSong() : TN.diem)) if (d.n === node) for (const [id] of d.nl || []) if (NL[id] && NL[id].g === 'yeu_thu' && !o.includes(id)) o.push(id); return o; };
  const doiNc = () => (S.doi && S.doi.t === TH.idx() ? S.doi.ds.map(i => NPCS[i]).filter(song) : []);
  DS.doiNc = doiNc; DS.quaiO = quaiO;
  DS.can = p => { if (!CF.bat || !song(p) || p.node !== S.node) return 'khong'; const d = doiNc(); if (d.includes(p)) return 'da_co'; if (d.length >= CF.toiDa - 1) return 'day';
    if (gian(p, { id: 'nc' })) return 'gian_tham'; const td = thaiDo(p); return td === 'tin_can' || td === 'than_thien' || (S.doiRu && S.doiRu.id === p.id && S.doiRu.t === TH.idx()) ? null : 'chua_than'; };
  const LY = { day: 'Đội đủ người rồi.', gian_tham: 'Nghe nói ngươi chia chác không sòng phẳng. Thôi.', chua_than: 'Ta chưa tin ngươi tới mức ấy.', da_co: 'Ta đã theo ngươi rồi.', khong: 'Lúc này ta không đi được.' };
  DS.moi = p => {
    const k = DS.can(p); if (k) return `"${LY[k]}"`;
    const t = TH.idx(), ru = S.doiRu && S.doiRu.id === p.id && S.doiRu.t === t ? S.doiRu : null, ds = doiNc().concat([p]);
    if (ru) DS.ru(p, ru.nl, t).forEach(q => { if (ds.length < CF.toiDa - 1 && !ds.includes(q)) ds.push(q); });
    S.doi = { ds: ds.map(q => q.id), t }; if (ru) delete S.doiRu; dem('nc_doi');
    log(`Đội săn tháng này: bạn, ${ds.map(q => q.ten).join(', ')}.`, 'a');
    return '"Được, đi săn cùng."';
  };
  // đồng đội làm yêu thú yếu đi theo sức của họ
  DS.lvQuai = d => { const doi = doiNc(), s = doi.reduce((a, q) => a + XH.sm(q), 0); return Math.max(1, DS.nacQuai(d) - Math.min(CF.yeuMax, Math.round(s / smQuai(d) * CF.yeuHs))); };
  DS.san = id => {
    const n = NL[id]; if (!CF.bat || !n || !quaiO(S.node).includes(id)) return false;
    const yt = NTT.CF.tamNg * (window.NHA && NHA.heTam ? NHA.heTam() : 1); if ((S.tam || 0) < yt) return log('Không đủ tinh lực.', 'b'), false; S.tam -= yt;
    if (window.DSAN && rK('san_dan', id) >= DSAN.tiVat(S.node, id)) return log(`Lùng quanh đây không thấy con nào giữ «${n.t}».`, 'm'), true;
    const doi = doiNc(); doi.forEach(q => { q.node = S.node; });
    const kq = battle('vua', `yêu thú giữ «${n.t}»`, DS.lvQuai(n.d), { loai: 'yeu_thu' });
    if (!kq || !kq.win) { const yeu = doi.slice().sort((x, y) => XH.sm(x) - XH.sm(y))[0]; if (yeu) { thuong(yeu, TH.idx()); log(`Cả đội tháo chạy, ${yeu.ten} bị thương.`, 'b'); } dem('nc_thua'); return false; }
    let so = 1 + Math.floor(rnd() * CF.n); const tong = so; dem('nc_thang');
    const gia = GV.gia(id, S.node), phan = Math.floor(gia * tong / (doi.length + 1)), no = {};
    doi.forEach(q => { no[q.id] = phan; if (so > 1 && NTT.can(q, id)) { them(q, n.t, 1); so--; no[q.id] = Math.max(0, phan - gia); log(`${q.ten} đang cần, lấy trước một «${n.t}».`, 'm'); } });
    { const sl = slCan(n.t, so, 'doi|' + S.ngay); themVat(n.t, sl); log(`Hạ được yêu thú, bạn giữ ${slMon(n.t, sl)} «${n.t}».`, 'g'); }
    if (Object.values(no).some(v => v > 0)) S.doiChia = { no, t: TH.idx(), vat: n.t };
    return true;
  };
  DS.tongNo = () => S.doiChia ? Object.values(S.doiChia.no).reduce((a, v) => a + v, 0) : 0;
  DS.chiaNc = () => { const c = S.doiChia; if (!c) return; const tong = DS.tongNo(); if (S.bac < tong) return log('Bạn không đủ bạc để chia phần.', 'b'); S.bac -= tong;
    for (const i in c.no) { const q = NPCS[i]; if (q && c.no[i] > 0) { q.bac = (q.bac || 0) + c.no[i]; q.hc = (q.hc || 0) + 8; } } delete S.doiChia; dem('nc_chia'); log(`Bạn chia phần săn: ${tong} bạc.`, 'g'); };
  DS.nuot = () => { const c = S.doiChia; if (!c) return; for (const i in c.no) { const q = NPCS[i]; if (q && !q.chet && c.no[i] > 0) { q.th = (q.th || 0) + CF.anChan; q.hc = (q.hc || 0) - 25; } } delete S.doiChia; dem('nc_an_chan'); if (window.TNP && TNP.tieng) TNP.tieng({ id: 'nc' }, 'an_chan', S.node); log(`Đồng đội thấy bạn giữ riêng «${c.vat}», ghi hận trong lòng.`, 'b'); };
  const t0 = TH.npcThang;
  TH.npcThang = function () { if (CF.bat) { try { if (S.doiChia && S.doiChia.t < TH.idx()) DS.nuot(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return t0.apply(this, arguments); };
  // ---------- giao diện ----------
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
    let r = dh.apply(this, arguments); if (!CF.bat) return r; const q = quaiO(S.node), d = doiNc();
    r += `<h3>Đội săn</h3><p class="m">${d.length ? 'Đi cùng tháng này: ' + d.map(p => esc(p.ten)).join(', ') : 'Chưa có ai. Trò chuyện với người quen để rủ.'}</p>`;
    r += q.length ? q.map(id => `<p><button data-sandoi="${id}">Săn yêu thú giữ «${esc(NL[id].t)}» (nấc ${DS.lvQuai(NL[id].d)}, ${NTT.CF.tamNg} tinh lực)</button></p>`).join('') : '<p class="m">Ở đây không có yêu thú.</p>';
    if (S.doiChia) r += `<p><button data-sanchia="1">Chia phần «${esc(S.doiChia.vat)}» (${DS.tongNo()} bạc)</button> <span class="m">để sang tháng là nuốt riêng</span></p>`;
    return r; };
  if (DP.gan) { const g1 = DP.gan; DP.gan = function (nt) { g1.apply(this, arguments); const ve = () => { if (window.UI && UI.ngan) UI.ngan.ve(); };
    nt.querySelectorAll('[data-sandoi]').forEach(b => b.onclick = () => { DS.san(b.dataset.sandoi); ve(); });
    nt.querySelectorAll('[data-sanchia]').forEach(b => b.onclick = () => { DS.chiaNc(); ve(); }); }; }
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = CF.bat && S.npc != null && NPCS[S.npc]; if (!p || p.vo) return; const k = DS.can(p); if (k && k !== 'gian_tham') return;
    document.querySelectorAll('.chon').forEach(c => { if (c.querySelector('[data-na="doi_san"]') || !c.querySelector('[data-na="chao"]')) return;
      const ru = S.doiRu && S.doiRu.id === p.id && S.doiRu.t === TH.idx();
      const e = document.createElement('button'); e.className = 'u-btn'; e.dataset.na = 'doi_san'; e.innerHTML = `▸ ${ru ? 'Nhận lời đi săn' : 'Rủ đi săn'}<small>đồng đội làm yêu thú yếu đi, được vật thì chia</small>`; e.onclick = () => { S.npc = p.id; S.npcMsg = DS.moi(p); render(); }; c.appendChild(e); });
  }).observe(document.body, { childList: true, subtree: true });
})();
