/* NTT — N9d (the_gioi/129 §6, 126 N9d): tự đi kiếm vật bình cảnh (hái / săn), cướp có chủ đích, đấu giá, nhờ luyện đan. Nạp sau dan.js. Tắt: ?ntt=0. Số tạm (CF).
   Cổng B3: nguyên nhân = mọi thanh tu hành đều kẹt bình cảnh (BNH.khoa, tính từ tu_hanh.js) · vật dư → đấu giá · có dược liệu → nhờ luyện; hệ quả = vật / bạc chuyển, bị thương, thù, tin lan; lưu = p.tui, S.dg.
   - Hái / săn: nút tài nguyên TN.diem trong CF.tam bước có vật khớp; xác suất tháng = min(max, q·w·hai·hiếm); trúng đậm được 2 món (dư → đấu giá / bảng); săn yêu thú và vật dải cao → rủi ro bị thương.
   - Cướp: người trong 1 bước giữ vật mình cần mà họ không cần; cổng GV.cuop (lợi – hại), tỉ lệ thắng P; thắng lấy vật, thua bị thương; thù + sổ sự.
   - Đấu giá: vật hiếm / kỳ trân không ai cần giữ → gửi đấu giá; tháng sau người kẹt trong CF.tamDg bước + người chơi ra giá; cao nhất trúng, trả giá thứ hai + 1; người bán nhận 95 %, phí 5 % chìm.
   - Nhờ luyện: 2 dược liệu dải d + thầy lang / dược sư cùng nút + phí CF.luyenPhi·giá đan (chuyển cho thầy) → đan. NPC ưu tiên luyện trước khi mua. */
(function () {
  'use strict';
  if (!window.BNH || !window.GV || !window.DAN || !window.TN || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]ntt=0(&|$)/.test(location.search), tam: 3, hai: 0.45, max: 0.85, dupP: 0.3, hiem: { pho_thong: 1, it_gap: 0.6, hiem: 0.2, ky_tran: 0.03 }, nguyYt: 0.15, nguyKhac: 0.04, thuong: [2, 4],
    cuopBuoc: 1, tamDg: 6, phiDg: 0.05, khoiDg: 0.8, dgCho: 6,   /* tháng: món ế thì khoan gửi lại */
     luyenPhi: 0.4, thay: /Thầy lang|Dược/, tamNg: 30, tuHai: 0.4, diHan: 3, duocMax: 4, phiThay: 1.5 };
  const NTT = window.NTT = { CF, dem: {} };
  const dem = k => { NTT.dem[k] = (NTT.dem[k] || 0) + 1; };
  const NL = TN.nl, { tg, luong } = NHO;
  const rb = (...a) => RNG.bam(['ntt'].concat(a).join('|'));
  const hopN = (a, b) => (a === b ? 0 : NHO.hop(a, b));
  const co = (p, ten) => (p.tui && p.tui[ten]) || 0;
  const them = (p, ten, n) => { p.tui = p.tui || {}; p.tui[ten] = (p.tui[ten] || 0) + n; if (p.tui[ten] <= 0) delete p.tui[ten]; };
  const nuocBc = p => BNH.khoa(p);
  const xet = (p, id) => BNH.diem(id, p.nac + 1, BNH.thieuNpc(p, p.nac + 1));
  const canDung = (q, id) => BNH.khoa(q) && xet(q, id) > 0;
  const song = p => !(p.vo || p.chet || (p.bt || 0) > 0);
  NTT.can = (q, id) => canDung(q, id);
  // ----- hái / săn -----
  const nutHai = () => (TN.diemSong ? TN.diemSong() : TN.diem);   // có cả đàn yêu thú đang có thật (dd/o_thu.js)
  NTT.diemCo = (nut, id) => { const d = nutHai().find(z => z.n === nut && (z.nl || []).some(x => x[0] === id)); return d || null; };
  NTT.hai = (p, t) => {
    let tot = null;
    for (const d of nutHai()) { const k = hopN(p.node, d.n); if (k > CF.tam || (window.TNKT && TNKT.con(d) <= 0) || (window.TLT && TLT.cam(p, d))) continue;
      for (const [id, w] of d.nl || []) { const n = NL[id]; if (!n) continue; const diem = xet(p, id); if (diem <= 0) continue;
        const P = Math.min(CF.max, d.q * w * CF.hai * (CF.hiem[n.h] || 0)) / (1 + 0.3 * k), v = diem * P; if (!tot || v > tot.v) tot = { id, n, d, P, v }; } }
    if (!tot) { dem('khong_noi_hai'); delete p.haiDen; return false; }
    // đi thật (V1.2): chưa tới nút thì đặt đích cho di_chuyen.js (chuyến 'hai'); quá hạn thì bỏ
    if (p.node !== tot.d.n && window.DCH && DCH.CF.bat) { if (p.haiDen !== tot.d.n) { p.haiDen = tot.d.n; p.haiT = t; } if (t - p.haiT > CF.diHan) { delete p.haiDen; dem('hai_bo'); } else dem('dang_di'); return false; }
    if (tot.n.g === 'yeu_thu' && tot.n.d >= dai(p.nac) && window.DOISAN) { const kq = DOISAN.npc(p, tot, t); if (kq !== null) { delete p.haiDen; return kq; } }   // V3: yêu thú ngang / hơn mình thì lập đội
    delete p.haiDen; p.banHai = t + 1; if (window.TLT) TLT.thue(p, tot.d, window.SK ? SK.luong(p) : 0);   // V1.1: chuyến hái / săn ăn mất phần lớn tu của tháng kế
    const yt = tot.n.g === 'yeu_thu';
    if (yt && window.DSAN) { if (!DSAN.danhVat(p, tot.d.n, tot.id)) return false; if (rb(p.id, t, 'hai') >= tot.P) { dem('hai_truot'); return false; } them(p, tot.n.t, 1); if (window.TNKT) TNKT.lay(tot.d); dem('san'); return true; }
    if (window.TGO) TGO.ghi([p], yt ? 'vat' : 'hai', tot.d.n, yt ? tot.id : tot.d.id);
    const nguy = (yt ? CF.nguyYt : CF.nguyKhac) * Math.max(0.3, 1 + (tot.n.d - dai(p.nac)));
    if (rb(p.id, t, 'nguy') < nguy) { p.bt = Math.max(p.bt || 0, CF.thuong[0] + Math.floor(rb(p.id, t, 'bt') * (CF.thuong[1] - CF.thuong[0] + 1))); dem(yt ? 'san_thuong' : 'hai_thuong'); return false; }
    if (rb(p.id, t, 'hai') >= tot.P) { dem('hai_truot'); return false; }
    them(p, tot.n.t, rb(p.id, t, 'dup') < CF.dupP ? 2 : 1); if (window.TNKT) TNKT.lay(tot.d); dem(yt ? 'san' : 'hai'); return true;
  };
  const tu0 = DP.tuBuoi; DP.tuBuoi = function (nac, ai) { const r = tu0.apply(this, arguments); return CF.bat && ai && ai !== S && ai.banHai >= TH.idx() ? r * CF.tuHai : r; };
  // thầy lang / dược sư tự hái dược liệu quanh mình (V1.4) → có nguồn cho nhờ luyện
  NTT.thayHai = (q, t) => { const d = dai(q.nac); if (dl(q, d).reduce((s, k) => s + q.tui[k], 0) >= CF.duocMax) return;
    for (const z of nutHai()) { if (hopN(q.node, z.n) > 1) continue; for (const [id, w] of z.nl || []) { const n = NL[id]; if (!n || n.g !== 'duoc_lieu' || n.d !== d) continue; if (rb(q.id, t, id, 'duoc') < Math.min(CF.max, z.q * w * CF.hai * (CF.hiem[n.h] || 0))) { them(q, n.t, 1); dem('thay_hai'); return; } } } };
  // ----- cướp có chủ đích -----
  NTT.cuop = (p, t) => {
    for (const q of NPCS) {
      if (q === p || q.chet || q.vo || !q.tui || hopN(p.node, q.node) > CF.cuopBuoc || q.k && q.k === p.k) continue;
      for (const ten in q.tui) {
        const id = GV.idTheoTen(ten); if (!id || xet(p, id) <= 0 || canDung(q, id)) continue;
        const r = GV.cuop(p, q, [{ ten, so: 1 }]); if (!r.ok) { dem('cuop_thoi'); continue; }
        if (rb(p.id, t, 'cuop') < (window.ATG ? ATG.p(p, q) : r.P)) { /* r.P: theo điều p biết về q */ them(q, ten, -1); them(p, ten, 1); q.bt = Math.max(q.bt || 0, CF.thuong[0]); dem('cuop'); if (typeof TD !== 'undefined' && TD.tinDoat) TD.tinDoat(p, ten, `${q.ten} (${q.cv})`, q.node, false, [p.id, q.id]); }
        else { p.bt = Math.max(p.bt || 0, CF.thuong[1]); dem('cuop_thua'); }
        if (window.TNP && TNP.tieng) TNP.tieng(p, 'cuop', q.node);
        if (window.QH && QH.datThu) QH.datThu(p, q); if (window.SU) SU.ghi('cuop_vat', p, q, q.node, { vat: id, ly: 'tham' }); return true;
      }
    }
    return false;
  };
  // ----- đấu giá -----
  const ds = () => S.dg || (S.dg = []);
  const tra = (e, q) => { const n = NL[e.vat]; return Math.min((q.bac || 0) * 0.7, GV.goc(e.vat) * (1 + 0.6 * xet(q, e.vat)) * (1 + 0.3 * tg(q, 'tham', 'ham_vo'))); };
  NTT.chot = t => {
    for (const e of ds()) {
      const ten = NL[e.vat].t, ban = NPCS[e.chu], gia = [];
      for (const q of NPCS) { if (q.chet || q.vo || q === ban || !canDung(q, e.vat) || hopN(q.node, e.nut) > CF.tamDg) continue; const g = tra(e, q); if (g >= e.khoi) gia.push({ q, g }); }
      if (e.ng && e.ng >= e.khoi && S.bac >= e.ng) gia.push({ q: null, g: e.ng });
      gia.sort((a, b) => b.g - a.g);
      if (!gia.length) { if (e.tl) KTL.traDau(e.tl, e.vat); else if (ban && !ban.chet) { them(ban, ten, 1); ban.dgCho = t + CF.dgCho; } dem('dg_e'); continue; }
      const w = gia[0], p = Math.round(Math.max(e.khoi, gia.length > 1 ? Math.min(w.g, gia[1].g + 1) : e.khoi));
      if (w.q) { w.q.bac -= p; them(w.q, ten, 1); BNH.muaDung(w.q); } else { S.bac -= p; themVat(ten, 1); if (typeof themTin === 'function') themTin({ t: `Bạn trúng đấu giá «${ten}» với ${p} bạc.`, nguon: 'chung_kien', ro: true, node: e.nut, khoa: 'dg_' + e.id }); }
      if (e.tl) STL.thu(e.tl, Math.round(p * (1 - CF.phiDg))); else if (ban && !ban.chet) ban.bac = (ban.bac || 0) + Math.round(p * (1 - CF.phiDg)); GV.chim += Math.round(p * CF.phiDg); dem('dg_ban');
    }
    S.dg = [];
  };
  NTT.gui = () => {
    if (window.KTL && KTL.dauGia) KTL.dauGia((k, id, khoi, nut) => ds().push({ id: S.dgId = (S.dgId || 0) + 1, chu: -1, tl: k, vat: id, khoi, nut, ng: null }));
    for (const q of NPCS) { if (q.chet || q.vo || !q.tui || ds().length >= 30 || q.dgCho > TH.idx()) continue;
      for (const ten in q.tui) { const id = GV.idTheoTen(ten); if (!id || canDung(q, id) || NL[id].h === 'pho_thong') continue;
        them(q, ten, -1); ds().push({ id: S.dgId = (S.dgId || 0) + 1, chu: q.id, vat: id, khoi: Math.round(GV.goc(id) * CF.khoiDg), nut: q.node, ng: null }); dem('dg_gui'); break; } }
  };
  NTT.ra = (eid, g) => { const e = ds().find(z => z.id === eid); if (!e || g < e.khoi || S.bac < g) return false; e.ng = g; return true; };
  // ----- nhờ luyện đan -----
  const dl = (ai, d) => Object.keys(ai.tui || {}).filter(t => { const id = GV.idTheoTen(t); return id && NL[id].g === 'duoc_lieu' && NL[id].d === d && ai.tui[t] > 0; });
  const duocSu = (nut, ai, d) => NPCS.find(q => q !== ai && !q.chet && !q.vo && q.node === nut && (window.NGHE && NGHE.CF.bat ? NGHE.bac(q, 'dan') >= Math.max(NGHE.CF.nhanNghe, d || 1) : CF.thay.test(q.cv || '')));
  const soDl = (o, d) => dl(o, d).reduce((s, t) => s + o.tui[t], 0);
  NTT.coLuyen = (ai, d) => { const th = duocSu(ai === S ? S.node : ai.node, ai, d); return !!th && soDl(ai, d) + soDl(th, d) >= 2; };   // thiếu thì dùng dược liệu của thầy (phí ×phiThay)
  NTT.luyen = (ai, loai, d, ph) => {
    if (!NTT.coLuyen(ai, d)) return false; const th = duocSu(ai === S ? S.node : ai.node, ai, d), cuaThay = Math.max(0, 2 - soDl(ai, d)), phi = Math.round(DAN.gia(loai, d, ph) * CF.luyenPhi * (cuaThay ? CF.phiThay : 1)); if ((ai.bac || 0) < phi) return false;
    let can = 2 - cuaThay; for (const t of dl(ai, d)) { while (can && ai.tui[t] > 0) { if (ai === S) themVat(t, -1); else them(ai, t, -1); can--; } if (!can) break; }
    let ct = cuaThay; for (const t of dl(th, d)) { while (ct && th.tui[t] > 0) { them(th, t, -1); ct--; } if (!ct) break; }
    ai.bac -= phi; th.bac = (th.bac || 0) + phi; if (window.NHO && ai !== S) NHO.on(ai, th, 2, 'luyen_dan'); dem('luyen'); if (window.NGHE) NGHE.them(th, 'dan', NGHE.CF.ca); if (ai === S) themVat(DAN.ten(loai, d, ph), 1); return true;
  };
  if (CF.bat) { const m0 = DAN.muaNpc; DAN.muaNpc = (p, loai, d, ph) => NTT.luyen(p, loai, d, ph) || m0(p, loai, d, ph); }
  // ----- tháng -----
  NTT.thang = () => {
    const t = TH.idx(); NTT.chot(t);
    // V1.3: vật hái / cướp được giữ trong túi tới bước tháng sau (BNH.muaDung dùng) → có người giữ để cướp / đem đấu giá
    for (const q of NPCS) if (song(q) && CF.thay.test(q.cv || '')) NTT.thayHai(q, t);
    const con = [];
    for (const p of NPCS) { if (!song(p) || !nuocBc(p)) { delete p.haiDen; continue; } const truoc = Object.keys(p.tui || {}).some(t => { const id = GV.idTheoTen(t); return id && p.tui[t] > 0 && xet(p, id) > 0; }); if (truoc) continue; if (!NTT.hai(p, t)) con.push(p); }
    for (const p of con) if (song(p)) NTT.cuop(p, t);
    NTT.gui();
  };
  // ----- người chơi -----
  const rk = (...k) => (typeof rK === 'function' ? rK('ntt', S.ngay, ...k) : Math.random());   // tất định theo ngày (B8): hái / săn không dùng Math.random
  NTT.haiNg = () => {
    const d = dai(S.nac), o = (TN.diemNoi ? TN.diemNoi() : TN.diem).filter(z => z.n === S.node && (!window.TNKT || TNKT.con(z) > 0)); if (!o.length || (S.tam || 0) < CF.tamNg) { log(!o.length ? 'Ở đây không có nơi hái / săn, hoặc tháng này đã bị lấy hết.' : 'Không đủ tinh lực.', 'b'); return false; }
    S.tam -= CF.tamNg; const ra = []; o.forEach(z => (z.nl || []).forEach(([id, w]) => { const n = NL[id]; if (n && n.d <= d && rk('hai', id, z.n) < Math.min(CF.max, z.q * w * CF.hai * (CF.hiem[n.h] || 0))) ra.push([n, id]); }));
    let daLay = false; if (window.BAI && BAI.co(o[0])) { daLay = true; ra.length = 0; BAI.lay(o[0], BAI.luongNg(o[0]), S).forEach(z => { const bo = BAI.vaoTui(z).n; for (let i = 0; i < bo; i++) ra.push([NL[z.id], z.id]); }); }   // bãi có tồn (193): chỉ được thứ đang có
    const lay = daLay ? ra : ra.slice(0, 2); lay.forEach(([n]) => themVat(n.t, 1)); if (window.TNKT && !daLay) o.slice(0, 1).forEach(TNKT.lay);
    if (ra.some(([n]) => n.g === 'yeu_thu') && rk('yt') < CF.nguyYt) { S.hp = Math.max(1, Math.round(S.hp * 0.75)); log('Yêu thú phản công, bạn bị thương nhẹ.', 'b'); }
    log(lay.length ? `Bạn mang về: ${Object.entries(lay.reduce((a, x) => (a[x[0].t] = (a[x[0].t] || 0) + 1, a), {})).map(([ten, so]) => `${slMon(ten, so)} ${ten}`).join(', ')}.` : 'Bạn đi cả buổi, tay trắng.', lay.length ? 'g' : 'm'); dem('ng_hai'); return true;
  };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
    let r = dh.apply(this, arguments); if (!CF.bat) return r; const d = dai(S.nac);
    r += `<h3>Tự kiếm & đấu giá</h3><p><button data-nh="1">Đi hái / săn ở đây (${CF.tamNg} tinh lực)</button></p>`;
    r += ds().length ? ds().slice(0, 6).map(e => `<p class="m">Đấu giá: ${esc(NL[e.vat].t)} (khởi ${e.khoi}${e.tl ? ' · ' + esc(FACT(e.tl)) + ' gửi' : ''})${e.ng ? ` · bạn đã ra ${e.ng}` : ` <button data-ndg="${e.id}|${Math.round(e.khoi * 1.3)}">Ra ${Math.round(e.khoi * 1.3)}</button>`}</p>`).join('') : '<p class="m">Chưa có vật đấu giá.</p>';
    if (NTT.coLuyen(S, d)) r += '<p class="m">Nhờ thầy lang luyện (2 dược liệu dải ' + d + '):</p>' + ['tang_tu', 'dot_pha', 'hoi_phuc'].map(k => `<button data-nl="${k}">${esc(DAN.LOAI[k].ten)} (phí ${Math.round(DAN.gia(k, d, 0) * CF.luyenPhi)})</button>`).join(' ');
    return r; };
  if (DP.gan) { const g1 = DP.gan; DP.gan = function (nt) { g1.apply(this, arguments); const ve = () => { if (window.UI && UI.ngan) UI.ngan.ve(); };
    nt.querySelectorAll('[data-nh]').forEach(b => b.onclick = () => { NTT.haiNg(); ve(); });
    nt.querySelectorAll('[data-ndg]').forEach(b => b.onclick = () => { const [i, g] = b.dataset.ndg.split('|'); NTT.ra(+i, +g); ve(); });
    nt.querySelectorAll('[data-nl]').forEach(b => b.onclick = () => { NTT.luyen(S, b.dataset.nl, dai(S.nac), 0); ve(); }); }; }
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); if (CF.bat) { try { NTT.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; };
})();
