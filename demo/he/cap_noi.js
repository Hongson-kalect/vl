/* ND — cấp nơi, xuống cấp, đóng cửa, sổ nơi (the_gioi/176 §5.3 ND1, bước 1.7, 2026-12-23). Chỉ Đại Dực bản thử (?dd=1). Tắt: ?nd=0. Mọi số TẠM (CF, the_gioi/du_lieu/cap_noi.json).
   - S.tgx.nd[nút][nơi] = { c: cấp 0–3, c0: cấp lúc đầu, ng: id người trông, tiem: 1 = người trông là chủ (dân làng), n: số tháng thiếu phí, bo: 1 = chủ thôi trả phí,
     v: số tháng vắng người trông, d: tháng đóng cửa vì vắng, x: [tháng xong, cấp mới], len: tháng nâng gần nhất, so: sổ nơi, tối đa 5 dòng [tháng, loại, …] }.
   - Chủ: dân làng (tiệm ở thôn), không thì thế lực ghi ở nơi đó, không thì người giữ nút. Chủ quán ở thành trấn là người ngoài mô phỏng nên không tính là người trông.
   - Mỗi nơi mỗi tháng thu theo khách và trả phí theo cấp. Tiền của chủ chỉ đổi theo phần CHÊNH so với cấp lúc đầu: phần gốc đã nằm trong thu chi của thế lực (so_tl.js), lương của dân.
   - Mỗi quý (cùng lúc chính sách) chủ cân nhắc qua CN: nâng nơi (tl_nang_noi / nd_nang) hay thôi trả phí (tl_bo_noi / nd_bo). Thiếu phí đủ CF.thieu tháng thì tụt một cấp.
   - Người trông mất hoặc đi hẳn: người khác cùng thế lực (dân làng khác) thay; không có ai thì đóng cửa, sau CF.vang tháng chủ mướn người ngoài mở lại.
   - Bị phá: ND.pha(nút, nơi, lý do). Hiện gọi khi loạn và khi nút đổi chủ (SHU.doiChi); thú hoạn, cháy, lụt, giao tranh gọi vào đây ở bước 3.2, 3.3.
   - Tác dụng: sức chứa và giá phòng quán, hàng phương xa (tinh_hinh.js), suất việc thuê (viec_thue.js), giá thu mua (kinh_te.js), phe dân (chinh_sach.js), cờ dong_cua / danh_tieng / so_sai / bi_chiem.
   Nạp sau he/lao_cs.js. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.cap_noi;
  if (!D || !window.CSN || !window.THI || !window.STL || !window.TLQY || !window.LOI || !window.CO || !window.CN || /[?&]nd=0(&|$)/.test(location.search)) return;
  const CF = { u: 0.12, uTiem: 0.12, thu: [0, 1, 2, 4], phi: [0, 0.6, 1.5, 3.5], gia: [2, 6, 14], xay: [1, 2, 6], tinh: 24, cho: 12, thieu: 6, vang: 3, di: 2, du: 2, coi: 0.15, van: 0.25, vanKy: 24, rieng: 0.2, thoXa: 1.5, thoCong: 0.3, thoNac: 5, loan: 0.1, chiem: 12, so: 5, dan: 4, thuong: 3, cong: 0.4 };
  // u: phần chi tháng của thế lực dành cho các nơi · uTiem: phần lương tháng của dân làng · gia: giá nâng (tháng u) · tinh: tính lợi trong mấy tháng tới · van: khách lúc đông lúc vắng, đổi mỗi vanKy tháng · rieng: chỗ tốt chỗ xấu
  const ND = window.ND = { CF, dem: {} }, dem = k => { ND.dem[k] = (ND.dem[k] || 0) + 1; }, idx = () => TH.idx(), t = (k, b) => LOI.t('nd.' + k, b), kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const rb = (...a) => RNG.bam(['nd'].concat(a).join('|')), song = p => p && !p.vo && !p.chet && !p.dead, dd = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [], ngam = () => !!(window.TG && TG.ngam);
  const NOI = () => DATA.ban_do.nut.map(n => n.id).filter(CSN.co);
  const KH = D.khuon.map(k => Object.assign({}, k, { re: new RegExp(k.re) })), BO = new RegExp(D.bo), NK = new Map();
  // khuôn của một địa điểm (null: nơi không có cấp)
  const khuon = ND.khuon = d => { if (NK.has(d)) return NK.get(d); const m = BO.test(d.id) || /của bạn/.test(d.ten || '') ? null : KH.find(k => k.re.test(d.id) || (d.dong_vai && k.re.test(d.dong_vai))) || null; NK.set(d, m); return m; };
  const NHO = {}, ds = n => { const a = dd(n), o = NHO[n]; if (o && o.sl === a.length && o.a === a) return o.ds; const r = a.filter(khuon); NHO[n] = { sl: a.length, a, ds: r }; return r; };   // trong ván có thể mọc thêm địa điểm
  const tim = (n, id) => dd(n).find(d => d.id === id), kq = (n, re) => ds(n).find(d => khuon(d).id === re);

  // ---------- chủ, khách ----------
  const chuTL = (n, d) => (d.the_luc && (DATA.thu_the_luc || {})[d.the_luc] ? d.the_luc : CSN.chu(n));
  const khach = (n, d, pt, goc) => (D.tier[(NODE[n] || {}).tier] || D.tier.khac) * (0.6 + pt / 200) * (1 + CF.rieng * (2 * rb('rieng', n, d.id) - 1)) * (goc ? 1 : 1 + CF.van * (2 * rb('van', n, d.id, Math.floor((idx() + 24 * rb('lech', n, d.id)) / CF.vanKy)) - 1));
  const rong = (c, q) => CF.thu[c] * q - CF.phi[c];
  const capGoc = (n, d, pt) => { const q = khach(n, d, pt, true); return q < 0.9 ? 1 : q < 1.17 ? 2 : 3; };
  // người trông: người mạnh nhất của thế lực ở đây chưa trông chỗ nào; tiệm ở thôn thì giao cho dân làng
  const o0 = n => NPCS.filter(p => song(p) && p.node === n);
  const timNg = (n, d, ban, o) => { const co = p => !ban.has(p.id) && !((p.giam || 0) > S.ngay); if (d.the_luc) return o.filter(p => p.k === d.the_luc && co(p)).sort((a, b) => (b.nac || 0) - (a.nac || 0) || a.id - b.id)[0] || null;
    return khuon(d).tiem && dd(n) && DATA.dia_diem[n].khuon === 'thon' ? o.filter(p => !p.k && co(p)).sort((a, b) => (b.bac || 0) - (a.bac || 0) || a.id - b.id)[0] || null : null; };
  const lap = n => { const s = DS.xem(n), pt = s ? s.pt : 60, r = {}, ban = new Set(), o = o0(n); for (const d of ds(n)) { const x = r[d.id] = { c: capGoc(n, d, pt) }; x.c0 = x.c; const p = timNg(n, d, ban, o); if (p) { ban.add(p.id); x.ng = p.id; if (!d.the_luc) x.tiem = 1; } } return r; };
  let tamT = null, tam = {};   // tháng đầu ván chưa có sổ: tính tạm, không ghi vào ván
  const xem = n => { const g = S.tgx && S.tgx.nd && S.tgx.nd[n]; if (g) return g; const k = idx() + '|' + S.ngay + '|' + dd(n).length + '|' + (S.gd ? 1 : 0); if (tamT !== k) { tamT = k; tam = {}; } return tam[n] || (tam[n] = lap(n)); };
  const tao = ND.tao = n => { const g = SHU.tgx(), N = g.nd || (g.nd = {}); if (!N[n]) N[n] = lap(n); return N[n]; };
  ND.o = (n, id) => (CSN.co(n) ? xem(n)[id] || null : null);
  ND.cap = (n, id) => { const o = ND.o(n, id); return o ? o.c : null; };
  ND.dong = (n, id) => { const o = ND.o(n, id), d = o && tim(n, id); return !!d && khuon(d) && khuon(d).san === 0 && (o.c === 0 || o.d != null); };
  ND.chu = (n, id) => { const o = ND.o(n, id), d = tim(n, id); return !o || !d ? null : o.tiem ? { p: NPCS[o.ng] } : { k: chuTL(n, d) }; };
  const capK = (n, k) => { const d = CSN.co(n) && kq(n, k); return d ? (ND.dong(n, d.id) ? 0 : ND.cap(n, d.id)) : null; };

  // ---------- sổ nơi ----------
  const ghi = (n, id, loai, ...a) => { const o = tao(n)[id]; (o.so || (o.so = [])).push([idx(), loai].concat(a)); if (o.so.length > CF.so) o.so.shift(); dem(loai); if (n === S.node && !ngam()) log(t('bao', { noi: tim(n, id).ten, viec: chuSo([0, loai].concat(a)) }), 'm'); };
  const tenN = i => (NPCS[i] ? NPCS[i].ten : ''), capChu = c => (c == null ? '' : t('cap.' + c)), chuSo = s => t('so.' + s[1], { a: /^(doi_chu|dong|mo_lai)$/.test(s[1]) ? tenN(s[2]) : capChu(s[2]), b: tenN(s[3]) });
  ND.chuSo = chuSo;
  const ha = (n, id, loai) => { const o = tao(n)[id], k = khuon(tim(n, id)); o.n = 0; delete o.x; if (o.c <= k.san) return false; o.c--; ghi(n, id, o.c ? loai : loai === 'xuong' ? 'bo_hoang' : loai, o.c); return true; };
  // bị phá: tụt ngay một cấp
  ND.pha = (n, id) => (CSN.co(n) && tao(n)[id] ? ha(n, id, 'bi_pha') : false);

  // ---------- cân nhắc ----------
  const H = CN.dangKyHD;
  H('tl_nang_noi', { loi: ['tl_thu', 'tl_an_dan'], hai: ['tl_ton', 'tl_rui_ro'], nhieu: c => c.M * 0.5 });
  H('tl_bo_noi', { loi: ['tl_thu'], hai: ['tl_dan_oan', 'tl_uy'], nhieu: c => c.M * 0.5 });
  H('nd_nang', { loi: ['lay_duoc'], hai: ['giu_tien', 'tl_rui_ro'], nhieu: c => c.M * 0.5 });
  H('nd_bo', { loi: ['lay_duoc'], hai: ['tl_uy'], nhieu: c => c.M * 0.5 });
  let SO = {}, soT = null; QUEN.push(() => { soT = tamT = null; });   // số nơi mỗi thế lực giữ, tính một lần mỗi tháng
  const soNoi = () => { const k = idx() + '|' + (S.tgx.chi ? Object.keys(S.tgx.chi).length : 0); if (soT === k) return SO; soT = k; SO = {}; for (const n of NOI()) for (const d of ds(n)) { const o = tao(n)[d.id]; if (o && !o.tiem) { const c = chuTL(n, d); if (c) SO[c] = (SO[c] || 0) + 1; } } return SO; };
  const vi = (n, d, o) => { if (o.tiem) { const p = NPCS[o.ng]; return song(p) ? { p, u: Math.max(1, CN.L(p) * CF.uTiem), du: (p.bac || 0) - (window.GC ? GC.giu(p) : CN.L(p) * 3) } : null; } const k = chuTL(n, d), s = k && S.tgx.tl[k]; return s && s.m ? { k, s, u: CF.u * s.m / Math.max(1, soNoi()[k] || 1), du: s.bac - CF.du * s.m } : null; };
  // thợ giỏi ở đây hoặc nơi kề: nâng lên danh tiếng cần tới; không có thì mời thợ xa, đắt hơn
  const tho = n => { const g = new Set([n].concat(Object.keys(ADJ[n] || {}))); return NPCS.filter(p => song(p) && p.tp === 'thu_cong' && (p.nac || 0) >= CF.thoNac && g.has(p.node) && !(p.bt > 0) && !((p.giam || 0) > S.ngay)).sort((a, b) => (b.node === n) - (a.node === n) || (b.nac || 0) - (a.nac || 0) || a.id - b.id)[0] || null; };
  // hai lựa chọn của chủ với một nơi: { nang, bo } = điểm CN và giá
  ND.xetNoi = (n, d, a) => {
    const o = tao(n)[d.id], K = khuon(d), v = vi(n, d, o), s = DS.xem(n); if (!v || !s) return null;
    const ai = v.p || a || (d.the_luc && d.the_luc !== CSN.chu(n) ? TLQY.nguoi(d.the_luc) : CSN.nguoi(n)), q = khach(n, d, s.pt), M = v.u, noi = K.cong ? CSN.v(n, 'noi') / 50 : 0, thieu = v.s ? (v.s.am ? 1 : kep(1 - v.s.bac / (3 * v.s.m), 0, 1)) : 0, r = { v, q }, kh = { M, khoa: n + d.id + idx() };
    if (o.c < 3 && !o.x && o.d == null && idx() - (o.len == null ? -99 : o.len) >= CF.cho) {
      const th = o.c === 2 ? tho(n) : null, g = Math.max(1, Math.round(M * CF.gia[o.c] * (o.c === 2 && !th ? CF.thoXa : 1))), hon = (rong(o.c + 1, q) - rong(o.c, q)) * CF.tinh * M, rui = s.an < CO.CF.an.batOn ? g * 0.6 : 0;
      if (v.du >= g) r.nang = { g, th, diem: v.p ? CN.xet(ai, 'nd_nang', Object.assign({ g: Math.max(0, hon), so: g + Math.max(0, -hon), rui }, kh)).diem : CN.xet(ai, 'tl_nang_noi', Object.assign({ thu: Math.max(0, hon), ton: g * (1 + 2 * thieu) + Math.max(0, -hon), an: g * CF.cong * noi, rui }, kh)).diem };
    }
    if (o.c > K.san) { const loi = (rong(o.c - 1, q) - rong(o.c, q)) * CF.tinh * M * (1 + thieu); r.bo = v.p ? CN.xet(ai, 'nd_bo', Object.assign({ g: Math.max(0, loi), uy: M * 4 }, kh)).diem : CN.xet(ai, 'tl_bo_noi', Object.assign({ thu: Math.max(0, loi), uy: M * 4, oan: M * 4 * noi }, kh)).diem; }
    return r; };
  const nang = (n, d, o, r) => { const g = r.nang.g, th = r.nang.th; if (r.v.p) r.v.p.bac -= g; else r.v.s.bac -= g; if (th && th !== r.v.p) { th.bac = (th.bac || 0) + Math.round(g * CF.thoCong); dem('tho_lam'); } o.x = [idx() + CF.xay[o.c], o.c + 1]; o.len = idx(); delete o.bo; o.n = 0; dem('khoi_cong'); };
  ND.quy = n => { const N = tao(n), a = {}, tot = {};
    for (const d of ds(n)) { const o = N[d.id]; if (!o) continue; const k = o.tiem ? 'p' + o.ng : chuTL(n, d); if (!k) continue; const r = ND.xetNoi(n, d); if (!r) continue;
      if (r.bo > 0) { if (!o.bo) dem('thoi_phi'); o.bo = 1; } else delete o.bo;
      if (r.nang && r.nang.diem > 0 && !(r.bo > 0) && (!tot[k] || r.nang.diem / r.v.u > tot[k].r.nang.diem / tot[k].r.v.u)) tot[k] = { d, o, r }; }
    for (const k in tot) nang(n, tot[k].d, tot[k].o, tot[k].r); };   // mỗi quý mỗi chủ mở nhiều nhất một việc xây ở một nút

  // ---------- mỗi tháng ----------
  ND.thang = () => {
    const g = SHU.tgx(), i = idx(); if (g.ndM === i) return; g.ndM = i; const tien = {}, O = {};
    for (const p of NPCS) if (song(p)) (O[p.node] || (O[p.node] = [])).push(p);
    for (const n of NOI()) {
      const N = tao(n), s = DS.xem(n), pt = s ? s.pt : 60, loan = !!CO.co('hon_loan', { nut: n }), ban = new Set(ds(n).map(d => N[d.id] && N[d.id].ng).filter(x => x != null));
      for (const d of ds(n)) {
        let o = N[d.id]; if (!o) { o = N[d.id] = { c: capGoc(n, d, pt) }; o.c0 = o.c; }
        // người trông
        if (o.ng != null) { const p = NPCS[o.ng], mat = !song(p) || (d.the_luc && p.k !== d.the_luc); o.v = mat ? CF.di : p.node !== n || (p.giam || 0) > S.ngay ? (o.v || 0) + 1 : 0; if (!o.v) delete o.v;
          if (o.v >= CF.di) { const cu = o.ng, m = timNg(n, d, ban, O[n] || []); ban.delete(cu); delete o.v; if (m) { o.ng = m.id; ban.add(m.id); ghi(n, d.id, 'doi_chu', m.id, cu); } else { delete o.ng; if (khuon(d).san === 0 && o.c > 0) { o.d = i; ghi(n, d.id, 'dong', cu); } else if (o.tiem) delete o.tiem; } } }
        else if (o.d != null) { const m = timNg(n, d, ban, O[n] || []); if (m) { o.ng = m.id; ban.add(m.id); delete o.d; ghi(n, d.id, 'mo_lai', m.id); } else if (i - o.d >= CF.vang) { delete o.d; delete o.tiem; ghi(n, d.id, 'muon_nguoi'); } }
        // việc xây xong
        if (o.x && i >= o.x[0]) { const c = o.x[1]; delete o.x; if (c > o.c) { const mo = o.c === 0; o.c = c; ghi(n, d.id, mo ? 'mo_cua' : 'mo_rong', c); } }
        // thu, phí
        const v = vi(n, d, o); if (!v) continue; const q = khach(n, d, pt), thieu = o.bo || (v.s ? v.s.am > 0 || (v.s.bo && v.s.bo.includes(n)) : v.du < -CN.L(v.p));
        const c = o.d != null ? 0 : o.c, lai = v.u * (CF.thu[c] * q - (thieu ? 0 : CF.phi[c]) - rong(o.c0, khach(n, d, pt, true)));
        if (v.p) v.p.bac = Math.max(0, Math.round((v.p.bac || 0) + lai)); else tien[v.k] = (tien[v.k] || 0) + lai;
        if (thieu && o.c > khuon(d).san) { o.n = (o.n || 0) + 1; if (o.n >= CF.thieu) ha(n, d.id, 'xuong'); } else if (o.n) o.n--; if (!o.n) delete o.n;
      }
      if (loan) { const L = ds(n).filter(d => N[d.id].c > khuon(d).san); if (L.length && rb('loan', n, i) < CF.loan) ND.pha(n, L[Math.floor(rb('loan2', n, i) * L.length)].id); }
      if ((i + Math.floor(RNG.bam('cs|' + n) * CSN.CF.ky)) % CSN.CF.ky === 0) ND.quy(n);
    }
    for (const k in tien) { const s = g.tl[k]; if (s) s.bac = Math.max(0, Math.round(s.bac + tien[k])); }
    CO.quen(); thay();
  };
  ND.thangThu = () => { SHU.tgx().ndM = null; ND.thang(); };   // bài kiểm: chạy riêng một lượt
  const t0 = TH.npcThang; TH.npcThang = function () { try { if (!(S.tgx && S.tgx.nd)) NOI().forEach(tao); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } const r = t0.apply(this, arguments); try { ND.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // nút đổi chủ: một nơi bị phá trong lúc giành, cờ bi_chiem trong CF.chiem tháng
  if (SHU.doiChi) { const d0 = SHU.doiChi; SHU.doiChi = (n, k) => { const cu = SHU.chi(n), r = d0(n, k); if (SHU.chi(n) !== cu && CSN.co(n)) { const g = SHU.tgx(); (g.ndC || (g.ndC = {}))[n] = idx(); const L = ds(n).filter(d => tao(n)[d.id] && tao(n)[d.id].c > khuon(d).san); if (L.length) ND.pha(n, L[Math.floor(rb('chiem', n, idx()) * L.length)].id); CO.quen(); } return r; }; }

  // ---------- cờ ----------
  const CU = { dong_cua: CO._them.dong_cua };
  CO.nguon('dong_cua', (x, c) => !!(CU.dong_cua && CU.dong_cua(x, c)) || (!!c.noi && ND.dong(c.nut, c.noi)));
  CO.nguon('danh_tieng', (x, c) => !!c.noi && ND.cap(c.nut, c.noi) === 3 && !ND.dong(c.nut, c.noi));
  CO.nguon('so_sai', (x, c) => !!c.noi && ND.cap(c.nut, c.noi) === 1);
  CO.nguon('bi_chiem', (x, c) => { const a = S.tgx && S.tgx.ndC && S.tgx.ndC[c.nut]; return a != null && idx() - a < CF.chiem; });

  // ---------- tác dụng (tệp khác gọi) ----------
  ND.heSuc = n => { const c = capK(n, 'quan_tro'); return c == null ? 1 : D.suc[c]; };
  ND.hePhong = n => { const c = capK(n, 'quan_tro'); return c == null ? 1 : D.phong[c]; };
  ND.quanDong = n => capK(n, 'quan_tro') === 0;
  ND.hangXa = n => { const c = capK(n, 'cho'); return c == null ? 0 : D.hang_xa[c]; };
  ND.suat = (n, id, s) => { const c = ND.cap(n, id); return c == null ? s : ND.dong(n, id) ? 0 : Math.max(1, s + D.suat[c]); };
  ND.dan = n => { let a = 0, m = 0; const N = xem(n); for (const d of ds(n)) if (khuon(d).cong && N[d.id]) { a += N[d.id].c; m++; } return m ? (a / m - 2) * CF.dan : 0; };   // phe dân: nơi chung tốt hay tồi tàn
  const tm0 = KTE.thuMua; KTE.thuMua = function (ten, d) { const v = tm0.apply(this, arguments), x = d || KTE.dd(), c = v && ND.cap(S.node, x.id); return c == null || !v ? v : Math.max(1, Math.round(v * D.thu_mua[c])); };
  // nơi đóng cửa: chỉ còn việc tìm chỗ ngủ
  const EX = /^(hd_tim_cho_ngu|hd_cuop_nguc)$/, off0 = TH.off; TH.off = (a, cur) => (cur && cur.id && cur.id !== 'hub' && !EX.test(a.k) && ND.dong(S.node, cur.id) ? t('khoa.dong') : off0(a, cur));
  const VIEC = HDC.VIEC;
  VIEC.phong_thuong = () => { const g = THI.giaPhong() * CF.thuong; S.bac -= g; dem('nc_phong_thuong'); log(t('thuong.xong', { bac: g }), 'g'); VIEC.nghe_khach(); S.hp = mx('khi_huyet'); nghi(1); if (!S.chet) { S.hp = mx('khi_huyet'); clampS(); } };
  THI.themKhoa('phong_thuong', () => { const g = THI.giaPhong() * CF.thuong; return S.bac < g ? LOI.t('thi.khoa.bac', { bac: g }) : ''; }, () => THI.giaPhong() * CF.thuong);

  // ---------- người chơi thấy ----------
  const khiNao = i => { const m = idx() - i; return m <= 0 ? t('thang_nay') : m < 12 ? t('may_thang', { so: m }) : t('may_nam', { so: Math.floor(m / 12) }); };
  const chuNoi = (n, id) => { const c = ND.chu(n, id), o = ND.o(n, id); if (!c) return ''; if (c.p) return c.p.ten; const p = o.ng != null && NPCS[o.ng]; return (c.k ? FACT(c.k) : '') + (p ? (c.k ? ', ' : '') + t('trong', { ten: p.ten }) : ''); };
  // một dòng ở đầu danh sách hành động: cấp, chủ, chuyện gần nhất
  ND.dong1 = id => { const o = ND.o(S.node, id); if (!o) return ''; const s = o.so && o.so[o.so.length - 1], c = chuNoi(S.node, id); return [t('cap.' + (ND.dong(S.node, id) ? 0 : o.c)), c && t('chu', { ten: c }), o.x && t('dang_sua'), s && khiNao(s[0]) + ': ' + chuSo(s)].filter(Boolean).join(' · '); };
  ND.coSo = id => { const o = ND.o(S.node, id); return !!(o && o.so && o.so.length > 1); };
  ND.moSo = id => HDC.mo(() => { const o = ND.o(S.node, id) || {}, d = tim(S.node, id) || {}; return { tit: d.ten || '', mo: t('so_mo'), rong: t('so_rong'), ds: (o.so || []).slice().reverse().map(s => ({ ten: chuSo(s), phu: khiNao(s[0]) })) }; });
  // về lại nơi cũ: kể những gì đã đổi từ lần trước
  const thay = () => { const g = SHU.tgx(); (g.ndT || (g.ndT = {}))[S.node] = idx(); };
  ND.ke = n => { const g = S.tgx && S.tgx.ndT, i = g && g[n]; if (i == null || !S.tgx.nd || !S.tgx.nd[n]) return []; return ds(n).filter(d => typeof ddLo !== 'function' || ddLo(d)).flatMap(d => ((S.tgx.nd[n][d.id] || {}).so || []).filter(s => s[0] > i).slice(-1).map(s => [s[0], d, s])).sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => t('bao', { noi: x[1].ten, viec: chuSo(x[2]) })); };
  if (typeof di === 'function') { const di0 = window.di; window.di = function () { const n = S.node, r = di0.apply(this, arguments); if (S.node !== n && CSN.co(S.node)) { const k = ND.ke(S.node); if (k.length && !ngam()) log(t('tu_lan_truoc', { ds: k.join(' ') }), 'a'); thay(); } return r; }; }
  const the0 = CSN.the; CSN.the = id => { const r = the0(id); if (!CSN.co(id)) return r; const N = xem(id), L = ds(id).filter(d => typeof ddLo !== 'function' || ddLo(d)), dong = L.filter(d => ND.dong(id, d.id)), noi = L.filter(d => N[d.id] && N[d.id].c === 3 && !ND.dong(id, d.id)), ke = a => a.slice(0, 4).map(d => d.ten).join(', ') + (a.length > 4 ? t('va_nua', { so: a.length - 4 }) : '');
    if (noi.length) r.push({ ten: t('the.noi'), phu: ke(noi) }); if (dong.length) r.push({ ten: t('the.dong'), phu: ke(dong) }); return r; };
})();
