/* THO — thú hoạn, thế lực tiễu thú, treo thưởng (the_gioi/157 §3.4, Y3; bước 3.4). Nạp sau dau_o.js. Chỉ có ở bản thử Đại Dực (dd/o_thu.js). Tắt: ?tho=0. Mẫu BD-05 ở du_lieu/su_kien_ap_luc.json. Mọi số TẠM (CF).
   - Đồng hồ của mỗi nơi có dân: số vụ thú tấn công trong ba tháng (S.thuCong) và đàn quanh đó đông quá sức chứa. Đầy thì thành một chuyện trong khung su_kien_tg.js: có dấu hiệu trước một tháng, rồi thú hoạn tới khi yên.
   - Hậu quả: an ninh giảm, thu của nơi đó giảm, nhà cửa bị phá, dân thấy khổ hơn (BD-04 dân bỏ đi tự nảy từ đó, không viết di dân lần hai), phe dân bất mãn.
   - Chủ nơi mỗi tháng tự cân nhắc qua CN: cử người tiễu 'tl_tieu_thu', treo thưởng 'tl_treo_thu', hay mặc kệ 'tl_khong'. Người của họ tự cân nhắc có đi không ('tieu_thu_ng'). Thanh trị an, võ của nơi (164) chỉ làm nặng nhẹ lợi hại, không phải cổng.
   - Thưởng trả theo từng con hạ được ở nơi đó, ai hạ cũng được: NPC ('san_thuong_thu', và chuyến săn kiếm bạc kb_san) và người chơi (việc dep_thu).
   Nhân lúc dân bỏ đi mà chiếm nơi: chờ cơ chế đổi chủ (W5). Thú triều lớn: chỉ ở cốt truyện. */
(function () {
  'use strict';
  const tat = () => { if (typeof DD_ACT !== 'undefined') DD_ACT.forEach(a => { if (a.k === 'hd_dep_thu') a.ok = () => false; }); };
  if (!window.OT || !window.DSAN || !window.SKT || !SKT.NGOAI || !SKT.D.mau['BD-05'] || !window.CSN || !window.KB || !window.DOISAN || /[?&]tho=0(&|$)/.test(location.search)) return tat();
  const THO = window.THO = { dem: {} };
  const CF = THO.CF = { quy: 3, vu: 1, day: 1.5, tu: 0.8,       // đếm vụ trong ngần này tháng; điểm mỗi vụ; điểm mỗi phần đàn vượt mức tu (1 = đầy một ổ nơi vắng)
    yen: 0.5, lang: 3,                                             // đàn vơi dưới mức này và tháng đó không có vụ nào thì xong; hoặc ngần này tháng liền không có áp lực
    xao: 4, thu: 0.7, dan: 15, pha: 0.15,                          // xáo trộn mỗi tháng; thu còn lại; phe dân bớt hài lòng; khả năng một nơi bị phá mỗi khi thú thắng
    linh: 0.1, linhTran: 4, haoLinh: 0.03, doi: 4, tam: 2, chet: 0.05,   // lính theo nhân lực (số con cùng sức nấc 4); hao nhân lực khi thua; người có tên tối đa; ở trong ngần này cạnh; chết khi thua
    phi: 0.5, treoCon: 0.35, treoSo: 3, treoTon: 0.4, nguoi: 10, gap: 0.6,       // tiền một chuyến tiễu (× thu của nơi); thưởng một con (× T dải); số con mỗi lần treo; phần quỹ coi là mất (hạ được mới trả, dư thì hoàn); số NPC xét; tìm thấy đàn
    rao: 0.5, raoThang: 3, raoTam: 45, hc: 1, hcXong: 4, thuoc: 1.2, btGiam: 3 };
  const NG = SKT.NGOAI, MA = 'BD-05', M5 = SKT.D.mau[MA], idx = () => TH.idx(), t = (k, b) => LOI.t('tho.' + k, b), kep = CN.kep, L = p => CN.L(p), dem = (k, n) => { THO.dem[k] = (THO.dem[k] || 0) + (n || 1); };
  const rb = (...a) => RNG.bam(['tho', window.NPC_SEED || 1, idx()].concat(a).join('|')), ngam = () => !!(window.TG && TG.ngam), tenNut = n => (NODE[n] || {}).ten || n, ten = k => (typeof FACT === 'function' && FACT(k)) || k;
  const song = p => p && !p.vo && !p.chet && !p.dead, ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay) && p.sanT !== idx() && !(window.NKH && NKH.hoan && NKH.hoan(p));

  // ---------- áp lực ----------
  const so = () => S.thuCong || (S.thuCong = {});
  THO.vu = n => (so()[n] || []).filter(x => idx() - x < CF.quy).length;
  THO.day = n => DSAN.day(n);
  THO.muc = n => THO.vu(n) * CF.vu + Math.max(0, THO.day(n) - CF.tu) * CF.day;
  // di_san.js gọi sau mỗi vụ thú tấn công người
  THO.cong = (n, l, thang) => {
    const a = (so()[n] || []).filter(x => idx() - x < CF.quy); a.push(idx()); S.thuCong[n] = a; const e = THO.o(n); if (!e) return; e.vu = (e.vu || 0) + 1;
    if (!thang && window.ND && ND.pha && rb('pha', n, l) < CF.pha) { const ds = ((DATA.dia_diem[n] || {}).dia_diem || []).filter(d => ND.coSo && ND.coSo(d.id)); if (ds.length && ND.pha(n, ds[Math.floor(rb('pha2', n, l) * ds.length)].id)) dem('pha_noi'); }
  };
  THO.o = n => { const e = SKT.o(n, MA); return e && e.pha === 'dien_ra' ? e : null; };
  THO.heCong = n => ((S.thuRao || {})[n] > idx() ? CF.rao : 1);         // có rào thì thú khó vào
  THO.heThu = n => (THO.o(n) ? CF.thu : 1);                             // so_tl.js
  THO.dan = n => (THO.o(n) ? -CF.dan : 0);                              // chinh_sach.js: phe dân

  // ---------- chủ nơi cân nhắc ----------
  CN.dangKyHD('tl_tieu_thu', { loi: ['tl_an_dan', 'tl_thu', 'tl_uy'], hai: ['tl_ton', 'tl_rui_ro'], nhieu: c => c.M * 0.1 });
  CN.dangKyHD('tl_treo_thu', { loi: ['tl_an_dan', 'tl_thu'], hai: ['tl_ton'], nhieu: c => c.M * 0.1 });
  CN.dangKyHD('tieu_thu_ng', { nhu: 'su_kien', loi: ['viec_nghia', 'muon_thu'], hai: ['viec_nguy', 'do_duong'], nhieu: c => L(c.a) * 0.05 });
  CN.dangKyHD('san_thuong_thu', { nhu: 'kiem_bac', loi: ['lay_duoc', 'muon_thu', 'viec_nghia'], hai: ['viec_nguy', 'do_duong'], nhieu: c => L(c.a) * KB.CF.nhieu });
  const VUI = ['dung_cam', 'hieu_thang', 'mo_cuong'];
  // sức cả đàn khi tới đánh: đi thành bầy tối đa ba con
  const sucDan = (n, l) => DSAN.quai(DSAN.nacYt(n, l)) * (1 + DSAN.CF.bayHs * (Math.min(3, Math.floor(DSAN.dan()[n + '|' + l][0])) - 1));
  const pTh = (a, b) => kep(a * a / (a * a + b * b), 0.05, 0.95), nguy = (p, P, chet) => L(p) * (1 - P) * (KB.CF.nguyThuong * (1 - chet) + KB.CF.nguyMang * chet);
  // người của chủ nơi: cùng thế lực; ở hai thành của triều đình thì cả quan quân đang đóng ở đó
  const quanCua = (k, n) => { const tr = Object.values(SHU.TRIEU).includes(k); return NPCS.filter(p => ranh(p) && (p.node === n || NHO.hop(p.node, n) <= CF.tam) && (p.k === k || tr && p.node === n && (p.tp === 'quan_lai' || p.tp === 'quan_nhan'))); };
  const linh = k => DSAN.quai(4) * Math.min(CF.linhTran, DS.coSo(k, DS.cuDiem().cu).nl * CF.linh * ((S.tgx.tl[k] || {}).ty || 1));
  // đội tiễu cho đàn l: ai chịu đi, sức chung, khả năng thắng
  THO.doi = (k, n, l) => {
    const b = sucDan(n, l), li = linh(k), ds = quanCua(k, n).sort((x, y) => XH.sm(y) - XH.sm(x) || x.id - y.id).slice(0, CF.doi * 2), doi = [];
    for (const p of ds) { if (doi.length >= CF.doi) break; const P = window.ATG ? ATG.pThu(doi.concat([p]), b, li) : pTh(XH.sm(p) + li + doi.reduce((a, q) => a + XH.sm(q), 0), b);
      if (CN.xet(p, 'tieu_thu_ng', { khoa: n + l + idx(), nghia: L(p) * 0.4, vui: L(p) * KB.CF.vui, vuiTag: VUI, nguy: nguy(p, P, CF.chet), do: p.node === n ? 0 : L(p) * KB.CF.duong * NHO.hop(p.node, n) }).diem > 0) doi.push(p); }
    const s = doi.reduce((a, q) => a + XH.sm(q), 0); return { l, doi, s, li, b, P: window.ATG ? ATG.pThu(doi, b, li) : pTh(s + li, b) };
  };
  const giaCon = n => { let d = 1; DSAN.ytO(n).forEach(l => { d = Math.max(d, DSAN.bacYt(n, l)); }); return Math.max(1, Math.round(GC.T(d) * CF.treoCon)); };
  THO.can = e => {
    const n = e.node, k = CSN.chu(n), s = k && S.tgx.tl[k], ds = DSAN.ytO(n); if (!s || !ds.length) return null;
    const M = CSN.thuNoi(n), a = CSN.nguoi(n), tri = CSN.v(n, 'tri') / 100, vo = CSN.v(n, 'vo') / 100, thieu = s.m ? (s.am ? 1 : kep(1 - s.bac / (3 * s.m), 0, 1)) : 0;
    const nang = (0.3 + THO.vu(n) / 3 + Math.min(1.5, THO.day(n)) / 2) * (1 + 0.1 * (idx() - e.tp)), an = M * nang * (0.6 + 0.8 * tri), mat = M * (1 - CF.thu) * 3, khoa = n + '|' + idx();
    const D = ds.map(l => THO.doi(k, n, l)).sort((x, y) => y.P * DSAN.dan()[n + '|' + y.l][0] - x.P * DSAN.dan()[n + '|' + x.l][0] || (x.l < y.l ? -1 : 1))[0], phi = Math.round(M * CF.phi);
    const ban = [{ id: 'tl_khong', diem: CN.xet(a, 'tl_khong', { M, khoa, cho: M * 0.2 }).diem }];
    if ((D.doi.length || D.li > 0) && s.bac >= phi) ban.push({ id: 'tl_tieu_thu', D, phi, diem: CN.xet(a, 'tl_tieu_thu', { M, khoa, an: an * D.P, thu: mat * D.P, uy: M * 0.3 * vo, ton: phi * (1 + 2 * thieu), rui: M * 2.5 * (1 - D.P) }).diem });
    const con = giaCon(n), quy = con * CF.treoSo; if (!(e.treo && e.treo.quy >= e.treo.con) && s.bac >= quy * 1.5) ban.push({ id: 'tl_treo_thu', con, quy, k, diem: CN.xet(a, 'tl_treo_thu', { M, khoa, an: an * 0.5, thu: mat * 0.4, ton: quy * CF.treoTon * (1 + 2 * thieu) }).diem });
    return { k, ban, chon: ban.slice().sort((x, y) => y.diem - x.diem)[0] };
  };
  const nghe = (e, k, b, lop) => SKT.bao(e, k, b, lop, t);
  const tieu = (e, k, v) => {
    const { l, doi, s, li, b } = v.D, n = e.node, S1 = S.tgx.tl[k]; S1.bac = Math.max(0, S1.bac - v.phi); doi.forEach(p => { p.sanT = idx(); }); e.tieu = (e.tieu || 0) + 1; dem('tieu');
    if (doi.length && window.TGO) TGO.ghi(doi, 'yt', n, l);
    const thang = doi.length ? DSAN.danh(doi, b, CF.chet, 'tho' + n + l, li) : rb('tieu', n, l) < v.D.P, bien = { the_luc: ten(k), noi: tenNut(n), loai: l };
    if (thang) { const con = DSAN.dan()[n + '|' + l][0]; DSAN.haYt(n, l, con); if (doi.length) { DSAN.xeThit(doi, l, Math.round(con) * (DSAN.CF.thitYt[Math.max(1, DSAN.bacYt(n, l))] || 2)); if (window.BCP) doi.forEach(p => BCP.haThu(p, l, DSAN.nacYt(n, l))); } dem('tieu_thang'); }
    else { S1.ty = +Math.max(STL.CF.tyMin, (S1.ty || 1) - CF.haoLinh).toFixed(3); dem('tieu_thua'); }
    if (window.SU) SU.ghi('tieu_thu', doi[0] || null, null, n, { k, loai: l, thang: thang ? 1 : 0 }); nghe(e, thang ? 'tieu_thang' : 'tieu_thua', bien, thang ? 'g' : 'b');
  };
  const phanUng = e => {
    const r = THO.can(e); if (!r) return; const v = r.chon; e.chu5 = r.k;
    if (v.id === 'tl_tieu_thu') tieu(e, r.k, v);
    else if (v.id === 'tl_treo_thu') { S.tgx.tl[r.k].bac -= v.quy; e.treo = { con: v.con, quy: v.quy + (e.treo ? e.treo.quy : 0), k: r.k }; dem('treo'); nghe(e, 'treo', { the_luc: ten(r.k), noi: tenNut(e.node), bac: v.con }, 'a'); }
    else { e.ke = (e.ke || 0) + 1; dem('mac_ke'); }
  };

  // ---------- thưởng ----------
  THO.gia = n => { const e = THO.o(n); return e && e.treo && e.treo.quy >= e.treo.con ? e.treo.con : 0; };
  // di_san.js, dau_o.js gọi mỗi khi có người hạ thú ở một nơi
  THO.sauHa = (doi, n, l) => {
    const e = THO.o(n); if (!e) return; const g = THO.gia(n), ta = doi.includes(S); if (ta) { e.tham.nc = 'tieu'; e.ncHa = (e.ncHa || 0) + 1; const k = CSN.chu(n); if (k) (S.qh[k] || (S.qh[k] = { hc: 0, th: 0 })).hc += CF.hc; }
    if (!g) return; e.treo.quy -= g; dem('thuong'); if (ta) { S.bac += g; log(t('linh', { bac: g, the_luc: ten(e.treo.k) }), 'g'); return; }
    const p = Math.floor(g / doi.length); doi.forEach((q, i) => { q.bac = (q.bac || 0) + p + (i ? 0 : g - p * doi.length); });
  };
  const sanThuong = e => {
    const n = e.node, g = THO.gia(n); if (!g) return; const ds = DSAN.ytO(n); if (!ds.length) return;
    const ung = NPCS.filter(p => ranh(p) && p.chu == null && (p.node === n || NHO.hop(p.node, n) === 1 && (!window.CC || !CC.npcDi || CC.npcDi(p, n)))).sort((a, b) => XH.sm(b) - XH.sm(a) || a.id - b.id).slice(0, CF.nguoi); let tot = null;
    for (const p of ung) for (const l of ds) { const id = OT.mon(l, DSAN.bacYt(n, l))[0], doi = [p].concat(DOISAN.ru(p, id, idx())), P = window.ATG ? ATG.pThu(doi, DSAN.quai(DSAN.nacYt(n, l))) : pTh(doi.reduce((a, q) => a + XH.sm(q), 0), DSAN.quai(DSAN.nacYt(n, l)));
      const d = CN.xet(p, 'san_thuong_thu', { khoa: n + l + idx(), g: (g + GV.gia(id, n)) * CF.gap * P / doi.length, vui: L(p) * KB.CF.vui, vuiTag: VUI, nghia: p.node === n ? L(p) * 0.1 : 0, nguy: CF.gap * nguy(p, P, DSAN.CF.chetYt), do: p.node === n ? 0 : L(p) * KB.CF.duong }).diem; if (d > 0 && (!tot || d > tot.d)) tot = { p, l, id, doi, d }; }
    if (!tot) return; tot.doi.forEach(q => { q.sanT = idx(); if (!q.thatNghiep) q.banHai = idx() + 1; }); dem('san_thuong'); if (window.TGO) TGO.ghi(tot.doi, 'yt', n, tot.l); if (rb('gap', n) >= CF.gap) return;
    if (DSAN.danh(tot.doi, DSAN.quai(DSAN.nacYt(n, tot.l)), DSAN.CF.chetYt, 'thot' + n)) { DSAN.haYt(n, tot.l, 1); DOISAN.chia(tot.p, tot.doi, tot.id, 1, n); THO.sauHa(tot.doi, n, tot.l); dem('san_thuong_ha'); }
  };

  // ---------- vòng đời trong khung ----------
  const hoanQuy = e => { if (e.treo && e.treo.quy > 0) { STL.thu(e.treo.k, e.treo.quy); e.treo.quy = 0; } };
  NG[MA] = {
    dongHo: tinh => { for (const n in S.tgx.nut) if (NODE[n] && DS.d0(n) && CSN.co(n) && !SKT.o(n, MA)) tinh('thu:' + n, MA, THO.muc(n)); },
    gieo: u => { const n = u.key.slice(4), e = SKT.gieo(MA, u.key, n, 1); nghe(e, 'mam', { noi: tenNut(n) }, 'b'); return e; },
    buoc: (e, i, het) => {
      const n = e.node, bien = { noi: tenNut(n), loai: DSAN.ytO(n).join(', ') };
      if (e.pha === 'chuan_bi') { if (!het) return; if (!(THO.muc(n) > 0)) return SKT.xong(e, 'tu_yen'); SKT.sangPha(e, 'dien_ra'); e.yen = 0; const c = S.tgx.cs && S.tgx.cs[n]; if (c) c.lon = 1; if (window.SU) SU.ghi('thu_hoan', null, null, n, {}); SKT.tin(e, 'thu_hoan', bien, t); return; }
      THI.xao(n, CF.xao); phanUng(e); sanThuong(e); e.yen = THO.muc(n) > 0 ? 0 : (e.yen || 0) + 1;
      const vuNay = (so()[n] || []).includes(i), dep = THO.day(n) < CF.yen && !vuNay; if (!dep && e.yen < CF.lang && !het) return;
      hoanQuy(e); delete S.thuCong[n]; const dai = i - e.tp; dem('thang', dai); THO.dem.dai_nhat = Math.max(THO.dem.dai_nhat || 0, dai); if (e.tieu) dem('co_tieu'); else dem('khong_tieu'); if (e.tieu) THO.dem.dai_tieu = Math.max(THO.dem.dai_tieu || 0, dai);
      if (e.ncHa) { const k = CSN.chu(n); if (k) S.qh[k].hc += CF.hcXong; if (window.DV) DV.viec('tieu_thu', t('viec', { noi: tenNut(n) }), 3); }
      SKT.tin(e, 'yen', { noi: tenNut(n) }, t); SKT.xong(e, dep ? 'dep' : e.yen >= CF.lang ? 'tu_yen' : 'het_han');
    },
  };
  CO.nguon('thu_hoan', (x, c) => !!THO.o(c.nut));
  // «Dấu hiệu ở …» ngoài vùng yêu thú: chỉ có khi đàn ở ổ đó thật sự đông
  const e0 = window.eligible; window.eligible = eligible = function (ev) { const m = /^EVY-(.+)-dau_hieu$/.exec((ev && ev.id) || ''); if (m && OT.oTai(m[1]).length && DSAN.day(m[1]) < CF.yen) return false; return e0.apply(this, arguments); };
  const g0 = KB.uocChuyen; KB.uocChuyen = (p, o) => { const r = g0(p, o); if (o.d.ot && r.g > 0) { const g = THO.gia(o.d.n); if (g) { const u = DSAN.uoc(p, o.d.n, o.id); r.g += g * u.gap * u.thang; } } return r; };

  // ---------- người chơi ----------
  const VIEC = HDC.VIEC, giaThuoc = () => Math.max(1, Math.round(KTE.gia('dan_hoi_hp', 1) * CF.thuoc)), THUOC = 'Thuốc cầm máu';
  const nan = () => NPCS.filter(p => song(p) && p.node === S.node && p.bt > 0 && (p.bac || 0) >= giaThuoc()).sort((a, b) => b.bt - a.bt || a.id - b.id)[0];
  VIEC.dep_thu = () => { HDC.mo(() => {
    const n = S.node, e = THO.o(n), g = THO.gia(n), k = CSN.chu(n), tam = DSAN.CF.tam[2] * (window.NHA && NHA.heTam ? NHA.heTam() : 1); if (!e) return { tit: t('tit'), mo: '', rong: t('rong'), ds: [] };
    const met = !ddHP() ? t('yeu') : (S.tam || 0) < tam ? LOI.t('lao.het_luc') : '', ds = DSAN.ytO(n).map(l => ({ ten: t('danh', { loai: l }), phu: t(g ? 'danh_phu_thuong' : 'danh_phu', { nac: DSAN.nacYt(n, l), so: Math.floor(DSAN.dan()[n + '|' + l][0]), bac: g, tam: Math.round(tam) }), nut: t('danh_nut'), off: met, dong: true, run: () => { DSAN.sanYt(l); } }));
    const co = (S.thuRao || {})[n] > idx(); ds.push({ ten: t('rao'), phu: t('rao_phu', { tam: TH.tam(CF.raoTam) }), nut: t('rao_nut'), off: co ? t('rao_roi') : (S.tam || 0) < TH.tam(CF.raoTam) ? LOI.t('lao.het_luc') : '', dong: true, run: () => { S.tam -= TH.tam(CF.raoTam); (S.thuRao || (S.thuRao = {}))[n] = idx() + CF.raoThang; e.tham.nc = e.tham.nc || 'rao'; if (k) (S.qh[k] || (S.qh[k] = { hc: 0, th: 0 })).hc += CF.hc * 2; dem('nc_rao'); log(t('rao_xong', { noi: tenNut(n) }), 'g'); } });
    const p = nan(), v = giaThuoc(); if (p) ds.push({ ten: t('thuoc', { ten: p.ten }), phu: t('thuoc_phu', { bac: v }), nut: t('thuoc_nut'), off: (S.tui[THUOC] || 0) > 0 ? '' : t('thuoc_het'), dong: true, run: () => { themVat(THUOC, -1); p.bac -= v; S.bac += v; p.bt = Math.max(0, p.bt - CF.btGiam); TP.tang(p, 3, 'giup'); dem('nc_thuoc'); log(t('thuoc_xong', { ten: p.ten, bac: v }), 'g'); } });
    return { tit: t('tit'), mo: t(e.treo && g ? 'mo_thuong' : 'mo', { noi: tenNut(n), the_luc: k ? ten(k) : '', bac: g }), ds };
  }); return 'sau'; };
})();
