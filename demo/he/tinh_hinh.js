/* THI — hành động theo tình hình của nơi (the_gioi/165 C2 §3.5, bước 1.4, 2026-12-23): phiên chợ, lễ hội, quán hết chỗ, chợ thiếu hàng, đường có cướp, thành loạn, vùng đói.
   - Bản ghi hành động (nơi nào, khi nào hiện): the_gioi/du_lieu/hanh_dong_dia_diem.json; ở đây là nguồn của các cờ (CO.nguon) và kết quả (HDC.VIEC). Chữ: khoá thi.* (loi.js).
   - NPC mỗi tháng xét đúng các bản ghi đó với cùng biểu thức cờ, tự cân nhắc (CN 'thi_*') rồi làm nhiều nhất một việc; quán hết phòng thì NPC tự chọn giành phòng, ngủ chuồng ngựa hay ngủ ngoài (nha_h2.js gọi THI.ngu).
   - Tiền: bảo kê trả từ quỹ chợ (NVC.chi), dẹp loạn từ ngân khố chủ nơi (STL.lay), hàng phương xa lấy thật từ kho nơi khác (S.kho). Hôi của: bạc của dân.
   - S.thi = { khach: {nút: khách quán tháng này}, xa: {nút: [mã hàng]}, dat: hàng đặt đang tới, suat, ng: việc người chơi đã làm tháng này, moi: đã thấy việc gì ở đâu }.
   Nạp sau he/cach_tu.js. Tắt: ?thi=0. Mọi số TẠM (CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.HDC || !window.CO || !CO.nguon || !window.CN || !window.LOI || !window.TH || !window.DS || !window.GV || !window.TN || /[?&]thi=0(&|$)/.test(location.search)) return;
  const CF = {
    phien: 3,                                           // một nơi mấy tháng họp một phiên chợ lớn (159: «mỗi tháng một lần», nhưng bước thời gian là tháng nên phải thưa ra mới khác ngày thường)
    suc: { T1: 22, T2: 14, T3: 9, T4: 6, khac: 5 }, khachPhien: 3, khachHoi: 6,          // sức chứa quán; khách vãng lai không có tên lúc phiên chợ, lễ hội
    giaDong: 1.3, giaGianh: 2, giaChuong: 0.25, tromChuong: 0.2, tromMat: 0.1,           // giá phòng lúc đông, giành phòng, chuồng ngựa; khả năng mất trộm và phần bạc mất
    itHang: 3, cuop: 3,                                 // chợ dưới ngần này loại hàng là thiếu; số thổ phỉ ở đây và nơi kề để coi là đường có cướp
    hangXa: 4, daiXa: 3, heSap: 0.9, sapMax: 12, heDat: 1.3, heMo: 0.8,                   // hàng phương xa; bày sạp; đặt hàng; mua tận mỏ
    baoKe: 0.4, danhBaoKe: { hon_loan: 0.8, bat_on: 0.5, khac: 0.35 }, suatBaoKe: 2,     // × T
    depLoan: 0.7, depX: 6, hoiCua: 0.5, hoiBat: 0.35, hoiX: 3, thHoi: 5, hcDep: 2, suatDep: 3,
    hoiTien: 0.5, hcHoi: 2, hoiNguoi: 2, chan: 5, hcChan: 3, suoiHp: 20, dvDanh: 20,
    nghia: 0.3, lanh: 0.6, vuiHoi: 0.25, canThem: 1.6                                     // NPC: việc nghĩa, tránh loạn, vui hội (× mức sống); món đang cần để qua bình cảnh đáng giá hơn
  };
  const THI = window.THI = { CF, dem: {} }, VIEC = HDC.VIEC, NL = TN.nl;
  const dem = (k, n) => { THI.dem[k] = (THI.dem[k] || 0) + (n || 1); }, idx = () => TH.idx(), rb = (...a) => RNG.bam(['thi'].concat(a).join('|'));
  const d = () => S.thi || (S.thi = { khach: {}, xa: {}, dat: [], suat: {}, ng: {}, moi: {} });
  THI.d = d;
  const T = ai => (window.GC ? GC.T(GC.dai(ai.nac || 1)) : CN.L(ai)), L = p => CN.L(p), song = p => p && !p.vo && !p.chet && !p.dead && NODE[p.node];
  const dd = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [], co = (n, re) => dd(n).some(x => ddRe(x, re)), CHO = /(^phuong_thi|^cho_)/, QUAN = /(quan_tro|tuu_lau)/;
  const NHO = {}, tinh = (n, k, f) => { let o = NHO[n]; const sl = dd(n).length; if (!o || o._sl !== sl) o = NHO[n] = { _sl: sl }; return k in o ? o[k] : (o[k] = f()); };   // nhớ theo nơi; trong ván có thể mọc thêm địa điểm nên đổi số địa điểm thì tính lại
  const coCho = n => tinh(n, 'cho', () => co(n, CHO)), coQuan = n => tinh(n, 'quan', () => co(n, QUAN)), khuon = n => ((DATA.dia_diem || {})[n] || {}).khuon;
  const kho = n => (S.kho || {})[n] || {}, chu = n => (window.SHU && (SHU.hc(n) || SHU.chi(n))) || null;

  // ---------- cờ ----------
  THI.phien = n => ['tran', 'thon'].includes(khuon(n)) && coCho(n) && (idx() + tinh(n, 'lech', () => Math.floor(rb('phien', n) * CF.phien))) % CF.phien === 0;
  // hội làng mỗi năm một lần, theo mùa của nghề chính: ven nước mùa hạ, núi rừng mùa xuân, đồng bằng sau mùa gặt
  THI.thangHoi = n => tinh(n, 'hoi', () => { const o = CO.dia(n); return o.song || o.ho || o.bien ? 5 + Math.floor(rb('hoi', n) * 2) : o.rung || o.nui ? 2 + Math.floor(rb('hoi', n) * 2) : 10 + Math.floor(rb('hoi', n) * 2); });
  THI.hoi = n => ['tran', 'thon', 'thanh', 'trung_tam'].includes(khuon(n)) && idx() % 12 + 1 === THI.thangHoi(n);
  const suc = n => Math.round((CF.suc[(NODE[n] || {}).tier] || CF.suc.khac) * (window.ND ? ND.heSuc(n) : 1)), vang = n => (THI.hoi(n) ? CF.khachHoi : 0) + (THI.phien(n) ? CF.khachPhien : 0);
  THI.con = n => suc(n) - vang(n) - (((S.thi || {}).khach || {})[n] || 0);
  const phi = p => /^(son_tac|hai_tac)$/.test(p.tp), coCuop = n => { const g = new Set([n].concat(Object.keys(ADJ[n] || {}))); let c = 0; for (const p of NPCS) if (song(p) && phi(p) && g.has(p.node) && !((p.giam || 0) > S.ngay) && ++c >= CF.cuop) return true; return false; };
  const noi = c => (c.noi ? dd(c.nut).find(x => x.id === c.noi) : null), oQuan = c => { const x = noi(c); return !x || ddRe(x, QUAN); };
  CO.nguon('phien_cho', (t, c) => THI.phien(c.nut));
  CO.nguon('le_hoi', (t, c) => THI.hoi(c.nut));
  CO.nguon('phi_hoanh', (t, c) => coCuop(c.nut));
  CO.nguon('het_cho', (t, c) => coQuan(c.nut) && oQuan(c) && THI.con(c.nut) <= 0);
  CO.nguon('dong_cua', (t, c) => !!noi(c) && oQuan(c) && !!CO.nut(c.nut).hon_loan);            // thành loạn thì chủ quán đóng cửa; không ai trông, bỏ hoang: cap_noi.js
  CO.nguon('can_hang', (t, c) => coCho(c.nut) && Object.values(kho(c.nut)).filter(x => x >= 1).length < CF.itHang);
  CO.nguon('hang_dat', (t, c) => c.ai === S && !!S.thi && S.thi.dat.some(o => o.ai === 'nc' && o.nut === c.nut && o.t <= idx()));
  CO.nguon('bi_canh_mo', (t, c) => !!(window.BC && BC.ds && BC.ds().some(b => b.node === c.nut && BC.pha(b) === 'mo_cua')));
  CO.nguon('co_danh', (t, c) => (c.ai === S ? !!(window.DV && DV.tong && DV.tong() >= CF.dvDanh) : (c.ai.dt || 0) >= CF.dvDanh));
  CO.nguon('biet_noi:', (t, c) => { const x = dd(c.nut).find(x => x.id === t.slice(9)); if (!x) return false; return window.BIET && BIET.thayNoi ? !c.ai || BIET.thayNoi(c.ai, c.nut, x) : x.hien !== 'an' || c.ai !== S || !!S.dd_lo[ddKey(x)]; });

  // ---------- việc của người chơi ----------
  const ng = () => { const o = d(); return o.ng.t === idx() ? o.ng.k : (o.ng = { t: idx(), k: {} }).k; }, ghi = k => { ng()[k + '|' + S.node] = 1; }, da = k => !!ng()[k + '|' + S.node];
  const suat = (n, k, max) => { const o = d(); if (o.suat.t !== idx()) o.suat = { t: idx(), k: {} }; const m = k + '|' + n; return { con: max - (o.suat.k[m] || 0), dung: () => { o.suat.k[m] = (o.suat.k[m] || 0) + 1; } }; };
  const xao = THI.xao = (n, v) => { const s = DS.tao()[n]; if (!s) return; s.x = Math.max(0, Math.min(DS.CF.xaoTran, s.x + v)); s.an = +Math.max(0, Math.min(100, s.an - v * DS.CF.toc)).toFixed(2); };
  const qh = k => S.qh[k] || (S.qh[k] = { hc: 0, th: 0 }), t = (k, b) => LOI.t('thi.' + k, b), khoe = () => S.hp >= mx('khi_huyet') * 0.5;
  const ten = id => NL[id].t, daiNg = () => dai(S.nac);

  // quán hết phòng / đóng cửa
  const giaPhong = () => Math.max(1, Math.round(SH.an() * SH.CF.phong * (vang(S.node) ? CF.giaDong : 1) * (window.ND ? ND.hePhong(S.node) : 1)));
  THI.giaPhong = giaPhong;
  const chuong = tien => { S.bac -= tien; if (rb('chuong', S.node, idx()) < CF.tromChuong && S.bac > 0) { const m = Math.max(1, Math.round(S.bac * CF.tromMat)); S.bac -= m; log(t('ngu.mat', { bac: m }), 'b'); } else log(t('ngu.chuong_xong', { bac: tien }), 'm'); dem('nc_chuong'); nghi(1); };
  VIEC.tim_cho_ngu = x => { const loan = !!CO.co('hon_loan', { nut: S.node }), bo = !loan && !!CO.co('dong_cua', { nut: S.node, noi: x.id }), g = Math.round(giaPhong() * CF.giaGianh), c = Math.max(1, Math.round(giaPhong() * CF.giaChuong));
    HDC.mo(() => ({ tit: t(loan || bo ? 'ngu.tit_loan' : 'ngu.tit'), mo: t(loan ? 'ngu.mo_loan' : bo ? 'ngu.mo_bo' : 'ngu.mo'), ds: (loan ? [{ ten: t('ngu.ham'), phu: t('ngu.ham_phu', { bac: g }), off: S.bac < g ? t('khoa.bac', { bac: g }) : '', dong: true, run: () => { S.bac -= g; dem('nc_ham'); log(t('ngu.ham_xong', { bac: g }), 'g'); nghi(1); } }]
      : bo ? [{ ten: t('ngu.hien'), phu: t('ngu.hien_phu'), dong: true, run: () => chuong(0) }]
      : [{ ten: t('ngu.gianh'), phu: t('ngu.gianh_phu', { bac: g }), off: S.bac < g ? t('khoa.bac', { bac: g }) : '', dong: true, run: () => { S.bac -= g; dem('nc_gianh'); log(t('ngu.gianh_xong', { bac: g }), 'g'); nghi(1); } }, { ten: t('ngu.chuong'), phu: t('ngu.chuong_phu', { bac: c }), off: S.bac < c ? t('khoa.bac', { bac: c }) : '', dong: true, run: () => chuong(c) }])
      .concat(HDC.nguoiNha().map(p => ({ ten: t('ngu.nho', { ten: p.ten }), phu: t('ngu.nho_phu'), dong: true, run: () => HDC.nguNho(p) }))) })); };
  const nghiA = DD_ACT.find(a => a.k === 'nghi');
  if (nghiA) { const r0 = nghiA.run; nghiA.run = function () { if (vang(S.node) && coQuan(S.node) && S.dd !== 'khu_de_tu' && ddRe(HDC_noi() || { id: '' }, QUAN)) { const v = Math.min(S.bac, giaPhong() - Math.round(SH.an() * SH.CF.phong)); if (v > 0) { S.bac -= v; log(t('ngu.dong', { bac: v }), 'm'); } } return r0.apply(this, arguments); }; }
  function HDC_noi() { return dd(S.node).find(x => x.id === S.dd); }

  // khách phương xa kể chuyện: tình hình hai nơi khác, đúng như lúc này
  VIEC.nghe_khach = () => { ghi('nghe_khach'); const ks = DS.kiemSoat(), xa = Object.keys(S.tgx.nut || {}).filter(n => n !== S.node && DS.xem(n) && (NODE[n].quoc_gia === NODE[S.node].quoc_gia)).sort((a, b) => rb('ke', a, S.node, idx()) - rb('ke', b, S.node, idx())).slice(0, 2);
    xa.forEach(n => { const s = DS.xem(n); SHU.tgx().tin[n] = [idx(), Math.round(s.an), Math.round(s.pt), +ks[n][1].toFixed(2)]; if (window.CSN) CSN.ghiTin(n); const v = THI.tom(n); log(t('khach.ke', { noi: NODE[n].ten, tin: t(s.an > CO.CF.an.yen ? 'khach.yen' : s.an < CO.CF.an.loan ? 'khach.loan' : 'khach.thuong') + (v ? '; ' + v : '') }), 'a'); }); dem('nc_nghe'); if (!xa.length) log(t('khach.khong'), 'm'); };
  VIEC.du_hoi = () => { const g = Math.max(1, Math.round(quaGia() * CF.hoiTien)); ghi('du_hoi'); S.bac -= g; const ds = NPCS.filter(p => song(p) && p.node === S.node && !((p.giam || 0) > S.ngay) && !(p.bt > 0) && !/^(thu_dich)$/.test(thaiDo(p))).sort((a, b) => rb('gap', a.id, idx()) - rb('gap', b.id, idx())).slice(0, CF.hoiNguoi);
    ds.forEach(p => { TP.tang(p, CF.hcHoi, 'giao_du'); if (window.TCG && TCG.themQuen) TCG.themQuen(p.id, 'chuyen'); }); dem('nc_hoi'); log(ds.length ? t('hoi.xong', { ds: ds.map(p => p.ten).join(', '), bac: g }) : t('hoi.vang', { bac: g }), 'g'); };

  // chợ phiên
  const sap = (he = CF.heSap) => { const r = [], ds = (window.KB && KB.du ? KB.du() : []).sort((a, b) => KTE.giaVat(b) - KTE.giaVat(a)); let c = CF.sapMax; for (const x of ds) { const n = Math.min(c, S.tui[x]); if (!n) break; r.push([x, n, Math.max(1, Math.round(KTE.giaVat(x) * he))]); c -= n; } return r; };
  THI.sap = sap; THI.ng = () => ng(); THI.ghi = k => ghi(k); THI.da = k => da(k);   // lao_cs.js dùng chung
  THI.sapTien = () => sap().reduce((s, x) => s + x[1] * x[2], 0);
  VIEC.bay_sap = () => { const r = sap(), v = THI.sapTien(); if (!v) return log(t('sap.trong') + '.', 'b'); ghi('bay_sap'); r.forEach(([x, n]) => themVat(x, -n)); S.bac += v; if (SH.themLai) SH.themLai(v); dem('nc_sap'); log(t('sap.xong', { so: r.reduce((s, x) => s + x[1], 0), bac: v }), 'g'); };
  const muaKho = (id, g) => { const k = kho(S.node); if (!(k[id] >= 1) || S.bac < g) return false; k[id]--; if (!(k[id] > 1e-6)) delete k[id]; S.bac -= g; if (window.QT) QT.thu(S.node, g); else GV.chim += g; themVat(ten(id), 1); log(t('mua.xong', { vat: ten(id), bac: g }), 'g'); return true; };
  const hang = (ids, he, k) => ids.filter(id => kho(S.node)[id] >= 1 && NL[id].d <= daiNg() + 1).map(id => { const g = Math.max(1, Math.round(GV.gia(id, S.node) * he)); return { ten: ten(id), phu: t('mua.phu', { dai: NL[id].d, bac: g, con: kho(S.node)[id] }), nut: t('mua.nut'), off: S.bac < g ? t('khoa.bac', { bac: g }) : '', run: () => { if (muaKho(id, g)) dem(k); } }; });
  VIEC.khach_xa = () => HDC.mo(() => ({ tit: t('xa.tit'), mo: t('xa.mo'), rong: t('xa.rong'), ds: hang(d().xa[S.node] || [], 1, 'nc_xa') }));
  VIEC.mua_quang = () => HDC.mo(() => ({ tit: t('mo.tit'), mo: t('mo.mo'), rong: t('mo.rong'), ds: hang(Object.keys(kho(S.node)).filter(id => NL[id].g === 'khoang'), CF.heMo, 'nc_mo') }));
  // hàng có thật ở nơi khác, nơi còn nhiều nhất
  const nguon = (id, n) => { let b = null, v = 0.999999; for (const m of Object.keys(S.kho || {})) if (m !== n && NODE[m] && (S.kho[m][id] || 0) > v) { v = S.kho[m][id]; b = m; } return b; };
  const layXa = (id, n) => { const m = nguon(id, n); if (!m) return null; S.kho[m][id]--; if (!(S.kho[m][id] > 1e-6)) delete S.kho[m][id]; return m; };
  const giaDat = id => Math.max(1, Math.round(GV.goc(id) * CF.heDat));
  const datHang = (ai, id, n) => { const m = layXa(id, n); if (!m) return false; const g = giaDat(id), xa = DS.km(m, n) > 300 ? 2 : 1; ai.bac -= g; if (window.QT) QT.thu(n, g); else GV.chim += g; d().dat.push({ ai: ai === S ? 'nc' : ai.id, id, nut: n, t: idx() + xa }); return xa; };
  const thieu = n => { const k = kho(n), r = new Set(); for (const m of Object.keys(S.kho || {})) if (m !== n) for (const id in S.kho[m]) if (S.kho[m][id] >= 1 && !(k[id] >= 1) && NL[id]) r.add(id); return [...r].sort(); };
  VIEC.dat_hang = () => HDC.mo(() => { const toi = d().dat.filter(o => o.ai === 'nc' && o.nut === S.node), can = window.KB && KB.canGiu ? KB.canGiu() : new Set();
    return { tit: t('dat.tit'), mo: t('dat.mo'), rong: t('dat.rong'), ds: toi.map(o => ({ ten: ten(o.id), phu: o.t <= idx() ? t('dat.toi') : t('dat.cho', { so: o.t - idx() }), nut: t('dat.lay'), off: o.t <= idx() ? '' : t('dat.chua'), run: () => { const i = d().dat.indexOf(o); if (i < 0) return; d().dat.splice(i, 1); themVat(ten(o.id), 1); dem('nc_lay'); log(t('dat.nhan', { vat: ten(o.id) }), 'g'); } }))
      .concat(!CO.co('can_hang', { nut: S.node }) ? [] : thieu(S.node).filter(id => NL[id].d <= daiNg() && NL[id].d >= daiNg() - 1).sort((a, b) => can.has(ten(b)) - can.has(ten(a)) || NL[b].d - NL[a].d || GV.goc(a) - GV.goc(b)).slice(0, 8).map(id => ({ ten: ten(id), phu: t('dat.phu', { dai: NL[id].d, bac: giaDat(id) }), nut: t('dat.nut'), off: S.bac < giaDat(id) ? t('khoa.bac', { bac: giaDat(id) }) : '', run: () => { const x = datHang(S, id, S.node); if (x) { dem('nc_dat'); log(t('dat.xong', { vat: ten(id), so: x }), 'g'); } } }))) }; });

  // bảo kê, dẹp loạn, hôi của, phát chẩn
  const xsDanh = n => { const o = CO.nut(n); return o.hon_loan ? CF.danhBaoKe.hon_loan : o.bat_on ? CF.danhBaoKe.bat_on : CF.danhBaoKe.khac; };
  const tienKe = ai => Math.round(T(ai) * CF.baoKe), tienDep = ai => Math.round(T(ai) * CF.depLoan), tienHoi = ai => Math.max(1, Math.round(L(ai) * CF.hoiCua));
  const tran = k => battle('vua', t(k), Math.min(18, S.nac), { loai: 'nguoi' });
  VIEC.bao_ke = () => { ghi('bao_ke'); suat(S.node, 'ke', CF.suatBaoKe).dung(); S.viecThang = idx(); dem('nc_ke');
    if (rb('ke_danh', S.node, idx()) < xsDanh(S.node)) { const r = tran('ke.dich'); if (S.chet) return; if (!(r && r.win)) return log(t('ke.thua'), 'b'); }
    const v = NVC.chi(S.node, tienKe(S)); S.bac += v; log(t('ke.xong', { bac: v }), 'g'); };
  VIEC.dep_loan = () => { ghi('dep_loan'); suat(S.node, 'dep', CF.suatDep).dung(); dem('nc_dep'); const r = tran('dep.dich'); if (S.chet) return; if (!(r && r.win)) return log(t('dep.thua'), 'b');
    const k = chu(S.node), v = k && window.STL ? STL.lay(k, tienDep(S)) : 0; S.bac += v; xao(S.node, -CF.depX); if (k) qh(k).hc += CF.hcDep; if (window.DV && DV.viec) DV.viec('dep_loan', t('dep.viec', { noi: NODE[S.node].ten })); log(t('dep.xong', { noi: NODE[S.node].ten, bac: v }), 'g'); };
  VIEC.hoi_cua = () => { ghi('hoi_cua'); const v = tienHoi(S), k = chu(S.node); S.bac += v; xao(S.node, CF.hoiX); dem('nc_hoi_cua'); log(t('hoi_cua.xong', { bac: v }), 'g');
    if (rb('hoi_bat', S.node, idx()) < CF.hoiBat * (window.CSN ? CSN.heBat('trom', S.node) : 1)) { if (k) qh(k).th += CF.thHoi; if (typeof themViec === 'function') themViec({ ma: 'hoi_cua', mo_ta: t('hoi_cua.viec', { noi: NODE[S.node].ten }), cuc: 'tan_nhan', k, ten_ev: '' }); log(t('hoi_cua.lo', { the_luc: k ? FACT(k) : NODE[S.node].ten, th: CF.thHoi }), 'b'); } };
  const doi = n => NPCS.filter(p => song(p) && p.node === n && !((p.giam || 0) > S.ngay) && (p.nhin > 0 || (p.bac || 0) < SK.gia(p, 0))).sort((a, b) => (b.nhin || 0) - (a.nhin || 0) || a.id - b.id);
  VIEC.phat_chan = () => { ghi('phat_chan'); const r = []; for (const p of doi(S.node).slice(0, CF.chan)) { const g = SK.gia(p, 0); if (S.bac < g) break; S.bac -= g; p.bac = (p.bac || 0) + g; TP.tang(p, CF.hcChan, 'giup'); r.push([p.ten, g]); } if (!r.length) return log(t('chan.khong'), 'm'); dem('nc_chan'); const k = chu(S.node); if (k) qh(k).hc += 1; if (window.DV && DV.viec) DV.viec('phat_chan', t('chan.viec', { noi: NODE[S.node].ten })); log(t('chan.xong', { ds: r.map(x => x[0]).join(', '), bac: r.reduce((s, x) => s + x[1], 0) }), 'g'); };
  VIEC.cai_trang = () => { S.bac -= Math.max(1, Math.round(quaGia())); S.tag.push('an_than'); dem('nc_trang'); log(t('trang.xong'), 'a'); };
  VIEC.ngam_suoi = () => { ghi('ngam_suoi'); const h = S.hp; S.hp += Math.round(mx('khi_huyet') * CF.suoiHp / 100); clampS(); dem('nc_suoi'); log(t('suoi.xong', { hp: Math.round(S.hp - h) }), 'g'); };

  // khoá: lý do không làm được lúc này
  const mot = k => () => (da(k) ? t('khoa.thang') : ''), KHOA = {
    nghe_khach: mot('nghe_khach'), ngam_suoi: mot('ngam_suoi'), hoi_cua: mot('hoi_cua'), phat_chan: mot('phat_chan'),
    du_hoi: () => { const g = Math.max(1, Math.round(quaGia() * CF.hoiTien)); return mot('du_hoi')() || (S.bac < g ? t('khoa.bac', { bac: g }) : ''); },
    bay_sap: () => mot('bay_sap')() || (THI.sapTien() ? '' : t('sap.trong')),
    bao_ke: () => mot('bao_ke')() || (!(suat(S.node, 'ke', CF.suatBaoKe).con > 0) ? t('khoa.suat') : !NVC.coTien(S.node, tienKe(S)) ? t('ke.het_tien') : khoe() ? '' : t('khoa.mau')),
    dep_loan: () => mot('dep_loan')() || (!(suat(S.node, 'dep', CF.suatDep).con > 0) ? t('khoa.suat') : khoe() ? '' : t('khoa.mau')),
    cai_trang: () => { const g = Math.max(1, Math.round(quaGia())); return S.tag.includes('an_than') ? t('trang.roi') : S.bac < g ? t('khoa.bac', { bac: g }) : ''; }
  };
  THI.khoa = id => (KHOA[id] ? KHOA[id]() : '');
  const off0 = TH.off; TH.off = (a, cur) => (a.k.startsWith('hd_') && KHOA[a.k.slice(3)] && KHOA[a.k.slice(3)]()) || off0(a, cur);
  const chan = a => { const r0 = a.run, id = a.k.slice(3); a.run = function () { const x = KHOA[id](); if (x) return log(x + '.', 'b'); return r0.apply(this, arguments); }; };
  DD_ACT.filter(a => a.k.startsWith('hd_') && KHOA[a.k.slice(3)]).forEach(chan);
  const PHU = { bao_ke: () => tienKe(S), dep_loan: () => tienDep(S), bay_sap: () => THI.sapTien() };
  const nhanBac = a => { const f = a.k.startsWith('hd_') && PHU[a.k.slice(3)]; if (!f) return; const l0 = a.label; a.label = x => (typeof l0 === 'function' ? l0(x) : l0) + ' · ' + t('khoang', { bac: f() }); };
  DD_ACT.forEach(nhanBac);
  THI.themKhoa = (id, f, bac) => { const a = DD_ACT.find(a => a.k === 'hd_' + id); if (!a) return; KHOA[id] = f; chan(a); if (bac) { PHU[id] = bac; nhanBac(a); } };   // tệp nạp sau thêm việc theo tình hình (lao_cs.js)

  // ---------- phố chính: việc của cả nơi, không thuộc một địa điểm nào ----------
  const HUB_D = { id: 'hub', ten: 'Phố chính' }, REC = {}; HD_DD.moi.forEach(r => { REC[r.id] = r; });
  THI.oHub = () => DD_ACT.filter(a => a.k.startsWith('hd_') && (REC[a.k.slice(3)] || { noi: [] }).noi.includes('hub') && a.ok(HUB_D));
  THI.chayHub = k => { if (S.dang) return log(LOI.t('thi.khoa.su_kien') + '.', 'b'); const a = THI.oHub().find(a => a.k === k); if (!a) return; const off = TH.off(a, HUB_D); if (off) return log(off + '.', 'b'); a.run(HUB_D); if (a.gio && !S.chet) ddTroiGio(a.gio); render(); };
  THI.HUB = HUB_D;
  // dấu «mới»: việc theo tình hình hôm nay có mà lần xem gần nhất ở tháng trước không có
  THI.xem = dia => { const m = d().moi, w = S.node + '|' + dia, o = m[w] || (m[w] = { t: idx(), nay: [], cu: null }); if (o.t !== idx()) { o.cu = o.nay; o.nay = []; o.t = idx(); } return o; };   // canh.js gọi mỗi lần mở danh sách, kể cả khi chưa có việc nào theo tình hình
  THI.moi = (k, dia) => { const r = REC[k.replace(/^hd_/, '')], o = THI.xem(dia); if (!r || !r.hien || !k.startsWith('hd_')) return false; if (!o.nay.includes(k)) o.nay.push(k); return !!o.cu && !o.cu.includes(k); };
  // một dòng tình hình: «đang phiên chợ, quán hết chỗ»
  const KE = ['hon_loan', 'bat_on', 'le_hoi', 'phien_cho', 'het_cho', 'can_hang', 'phi_hoanh', 'doi_kem', 'bi_canh_mo', 'tang_le'];
  THI.tom = n => KE.filter(k => CO.co(k, { nut: n })).map(k => t('co.' + k)).join(', ');
  const tom0 = SHU.tom; SHU.tom = id => { const s = id === S.node ? THI.tom(id) : ''; return tom0(id) + (s ? `<span class="m">${t('co.dau', { ds: s })}</span>` : ''); };

  // ---------- NPC ----------
  // quán hết phòng: nha_h2.js gọi khi một NPC định thuê phòng khách điếm. Trả nơi ngủ (oDau) hoặc null nếu còn phòng như thường
  THI.dauNgu = () => { d().khach = {}; };
  THI.ngu = (p, gia) => {
    const o = d().khach, n = p.node; if (!coQuan(n) || THI.con(n) > 0) { if (coQuan(n)) o[n] = (o[n] || 0) + 1; return null; }
    const c = { khoa: 'ngu' + idx() }, dong = !!(window.ND && ND.quanDong(n)), xet = (id, x) => CN.xet(p, id, Object.assign({}, c, x)).diem, g2 = Math.round(gia * CF.giaGianh), g3 = Math.max(1, Math.round(gia * CF.giaChuong));
    const k = CN.chon([{ id: 'gianh', diem: !dong && (p.bac || 0) >= g2 * 2 ? xet('thi_gianh', { so: g2 }) : null }, { id: 'chuong', diem: !dong && (p.bac || 0) >= g3 ? xet('thi_chuong', { so: g3 }) : null }, { id: 'ngoai', diem: xet('ngu_ngoai', {}) }]).id;
    dem('npc_' + k); const v = k === 'gianh' ? g2 : k === 'chuong' ? g3 : 0; if (v) { p.bac -= v; (S.quy || (S.quy = {}))[n] = (S.quy[n] || 0) + v; } return k === 'gianh' ? 'diem' : k;
  };
  const H = CN.dangKyHD, nh = c => L(c.a) * 0.03;
  H('thi_gianh', { nhu: 'cho_ngu', hai: ['giu_tien'] });
  H('thi_chuong', { nhu: 'cho_ngu', hai: ['giu_tien', ['hao_ngoai', 0.5], ['trom_ngoai', 0.5]] });
  H('thi_hoi_cua', { nhu: 'tinh_hinh', loi: ['lay_duoc'], hai: ['luong_tam', 'viec_nguy'], nhieu: nh });
  H('thi_dep_loan', { nhu: 'tinh_hinh', loi: ['lay_duoc', 'viec_nghia'], hai: ['viec_nguy'], nhieu: nh });
  H('thi_lanh', { nhu: 'tinh_hinh', loi: ['an_toan'], hai: ['do_duong'], nhieu: nh });
  H('thi_bao_ke', { nhu: 'tinh_hinh', loi: ['lay_duoc'], hai: ['viec_nguy'], nhieu: nh });
  H('thi_dat_hang', { nhu: 'tinh_hinh', loi: ['lay_duoc'], hai: ['giu_tien'], nhieu: nh });
  H('thi_phat_chan', { nhu: 'tinh_hinh', loi: ['thuong_nguoi'], hai: ['giu_tien'], nhieu: nh });
  H('thi_du_hoi', { nhu: 'tinh_hinh', loi: ['muon_thu'], hai: ['giu_tien'], nhieu: nh });
  const nguy = (p, bt, chet) => T(p) * (bt * NVC.CF.nguyThuong + chet * NVC.CF.nguyMang), ruiRo = (p, bt, chet, k) => { const r = rb('hai', k, p.id, idx()); if (r < chet && window.KT && KT.choChet) { dem('npc_chet'); KT.choChet(p, 'viec'); } else if (r < chet + bt) { p.bt = Math.max(p.bt || 0, NVC.CF.btThuong); dem('npc_thuong'); } };
  const ranh = p => p.viecThang !== idx() && p.kbT !== idx();   // tháng này chưa đi làm việc nguy hiểm, chưa đi kiếm ăn xa
  // mỗi mục: xet(p, nút) → { hd, ctx, lam } hoặc null. Nơi và cờ hiện lấy từ chính bản ghi của người chơi
  const NPCV = THI.npcV = {
    hoi_cua: p => ({ hd: 'thi_hoi_cua', ctx: { g: tienHoi(p), nguy: L(p) * CF.hoiBat * (window.CSN ? CSN.heBat('trom', p.node) : 1) }, lam: () => { p.bac = (p.bac || 0) + tienHoi(p); xao(p.node, CF.hoiX); if (rb('hb', p.id, idx()) < CF.hoiBat && window.XH && XH.bat && XH.coQuan(p.node)) { XH.bat(p, 'trom', p.node); dem('npc_bi_bat'); } } }),
    dep_loan: (p, n) => { const s = suat(n, 'dep', CF.suatDep), k = chu(n); if (!ranh(p) || !(s.con > 0) || p.nac < 3) return null; const v = tienDep(p), tra = k && window.STL && STL.so(k).bac >= v ? v : 0;
      return { hd: 'thi_dep_loan', ctx: { g: tra, nghia: L(p) * CF.nghia, nguy: nguy(p, 0.06, 0.0016) }, lam: () => { s.dung(); p.viecThang = idx(); p.bac = (p.bac || 0) + (tra ? STL.lay(k, tra) : 0); xao(n, -CF.depX); ruiRo(p, 0.06, 0.0016, 'dep'); } }; },
    lanh_nan: (p, n) => { const ke = Object.keys(ADJ[n] || {}).filter(m => NODE[m] && DS.xem(m) && DS.xem(m).an >= CO.CF.an.batOn && !(window.DG && DG.tac(n, m))).sort((a, b) => ADJ[n][a] - ADJ[n][b])[0]; if (!ke || p.k) return null;   // người của thế lực ở lại giữ nơi
      return { hd: 'thi_lanh', ctx: { gia: L(p) * CF.lanh, do: L(p) * ADJ[n][ke] / 1000 }, lam: () => { if (!window.CC || !CC.npcDi || CC.npcDi(p, ke)) p.node = ke; } }; },
    bao_ke: (p, n) => { const s = suat(n, 'ke', CF.suatBaoKe), v = tienKe(p); if (!ranh(p) || !(s.con > 0) || p.nac < 3 || phi(p) || !NVC.coTien(n, v)) return null; const q = xsDanh(n) * 0.08;
      return { hd: 'thi_bao_ke', ctx: { g: v, nguy: nguy(p, q, q * 0.03) }, lam: () => { s.dung(); p.viecThang = idx(); p.bac = (p.bac || 0) + NVC.chi(n, v); ruiRo(p, q, q * 0.03, 'ke'); } }; },
    dat_hang: (p, n) => { if (!window.NTT || !CO.co('can_hang', { nut: n }) || d().dat.some(o => o.ai === p.id)) return null; const id = (THI._thieu[n] || (THI._thieu[n] = thieu(n))).filter(x => NTT.can(p, x) && nguon(x, n)).sort((a, b) => GV.goc(a) - GV.goc(b))[0]; if (!id) return null; const g = giaDat(id); if ((p.bac || 0) < g + (window.GC ? GC.giu(p) : 0)) return null;
      return { hd: 'thi_dat_hang', ctx: { g: GV.goc(id) * CF.canThem, so: g }, lam: () => { datHang(p, id, n); } }; },
    phat_chan: (p, n) => { const q = doi(n).filter(q => q !== p).slice(0, CF.chan); if (!q.length || (p.bac || 0) < L(p) * 3) return null; const g = q.reduce((s, x) => s + SK.gia(x, 0), 0);
      return { hd: 'thi_phat_chan', ctx: { nhuCau: q.length, so: g }, lam: () => { q.forEach(x => { const v = SK.gia(x, 0); p.bac -= v; x.bac = (x.bac || 0) + v; SK.than(x, p, CF.hcChan); }); } }; },
    du_hoi: (p, n) => { const g = Math.max(1, Math.round(L(p) * 0.05)); if ((p.bac || 0) < L(p) + g) return null; const ds = THI._o[n].filter(q => q !== p && !(q.bt > 0)); if (!ds.length) return null; const q = ds[Math.floor(rb('ban', p.id, idx()) * ds.length)];
      return { hd: 'thi_du_hoi', ctx: { vui: L(p) * CF.vuiHoi, vuiTag: ['phong_tung', 'hao_phong', 'to_mo', 'co_hoi'], so: g }, lam: () => { p.bac -= g; GV.chim += g; p.tm = Math.max(-2, (p.tm || 0) - 1); SK.than(p, q, 3); SK.than(q, p, 3); } }; }
  };
  const REC_DU = {}, coNoi = (r, n) => { const k = r.id + '|' + n + '|' + dd(n).length; return k in REC_DU ? REC_DU[k] : (REC_DU[k] = r.noi.includes('hub') || dd(n).some(x => r.noi.some(z => z[0] !== '#' && HDC.khop(x, z)))); };
  // các việc theo tình hình đang có ở nút n với NPC p (cùng nơi, cùng biểu thức cờ với người chơi)
  const bietNoi = (p, n, id) => !window.BIET || !BIET.npcDung || BIET.npcDung(p, n, REC[id]);   // việc ở nơi kín: phải biết nơi (158 §3.1)
  THI.dsNpc = (p, n) => Object.keys(NPCV).filter(id => REC[id] && coNoi(REC[id], n) && bietNoi(p, n, id) && (!REC[id].hien || CO.xet(REC[id].hien, { nut: n, ai: p })));
  THI.thang = () => {
    const o = d(), i = idx(); if (o.t === i) return; o.t = i; CO.quen(); THI._thieu = {}; const O = THI._o = {};
    // thương nhân phương xa mang hàng lạ tới phiên chợ (lấy thật từ kho nơi khác)
    o.xa = {}; for (const n of Object.keys(DATA.dia_diem)) if (NODE[n] && THI.phien(n)) { const r = thieu(n).filter(id => NL[id].d <= CF.daiXa && CHD.max(n, id) > 0).sort((a, b) => rb('xa', n, i, a) - rb('xa', n, i, b)).slice(0, CF.hangXa + (window.ND ? ND.hangXa(n) : 0)).filter(id => layXa(id, n)); if (r.length) { o.xa[n] = r; dem('hang_xa', r.length); } }
    for (const n in o.xa) { const k = (S.kho || (S.kho = {}))[n] || (S.kho[n] = {}); o.xa[n].forEach(id => { k[id] = (k[id] || 0) + 1; }); }   // dỡ hàng sau khi mọi phiên đã lấy xong, để chợ này không lấy lại hàng vừa tới chợ kia
    // hàng NPC đặt đã tới
    o.dat = o.dat.filter(x => { if (x.ai === 'nc' || x.t > i) return true; const p = NPCS[x.ai]; if (song(p)) { p.tui = p.tui || {}; p.tui[ten(x.id)] = (p.tui[ten(x.id)] || 0) + 1; dem('npc_nhan_hang'); } return false; });
    for (const p of NPCS) if (song(p) && !((p.giam || 0) > S.ngay)) (O[p.node] || (O[p.node] = [])).push(p);
    for (const n in O) {
      const suoi = !!CO.nut(n).suoi_nong && coNoi(REC.ngam_suoi, n), nhin = {}, ds = Object.keys(NPCV).filter(id => REC[id] && coNoi(REC[id], n) && (!REC[id].hien || CO.xet(REC[id].hien, { nut: n, ai: O[n][0] })));   // các việc NPC xét được chỉ dùng cờ của nơi, nên tính một lần cho cả nút
      if (!suoi && !ds.length && !THI.phien(n)) continue;
      for (const p of O[n]) {
        if (window.NKH && NKH.hoan && NKH.hoan(p)) continue;
        if (p.bt > 0) { if (suoi) { p.bt = Math.max(0, p.bt - 1); dem('npc_ngam_suoi'); } continue; }   // bị thương, ở ngay suối nóng: ngâm là lợi rõ, không tốn gì, khỏi cân nhắc
        if (THI.phien(n) && window.KB && KB.banNpc) { const v = KB.banNpc(p, CF.heSap); if (v) dem('npc_bay_sap'); }
        let tot = null; for (const id of ds) { if (!bietNoi(p, n, id)) continue; const x = NPCV[id](p, n); if (!x) continue; const diem = CN.xet(p, x.hd, Object.assign({ khoa: id + i }, x.ctx)).diem; if (diem > 0 && (!tot || diem > tot.diem)) tot = { id, diem, lam: x.lam }; }
        if (tot) { dem('npc_' + tot.id); tot.lam(); }
      }
    }
    CO.quen(); if (!TG.ngam) { const s = THI.tom(S.node); if (s && s !== o.ke) log(t('co.tin', { noi: NODE[S.node].ten, ds: s }), 'm'); o.ke = s; }
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { THI.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- mô phỏng: khi túng, cân nhắc thêm bảo kê và bày sạp (kiem_bac.js) ----------
  if (window.KB && KB.cachNg) { const c0 = KB.cachNg; KB.cachNg = function () {
    const r = c0.apply(this, arguments), them = (id, hd, ctx) => { const a = DD_ACT.find(a => a.k === 'hd_' + id), x = a && dd(S.node).find(x => (typeof ddMo !== 'function' || ddMo(x)) && a.ok(x)); if (!x || TH.off(a, x)) return; r.push({ id, hd, ctx: ctx(), lam: () => { S.dd = x.id; const b = S.bac; a.run(x); if (!S.chet) ddTroiGio(a.gio || 0); return t('mp.' + id, { bac: S.bac - b }); } }); };
    them('bao_ke', 'kb_viec', () => { const P = KB.luongSuc({ kho: 'vua', ten: t('ke.dich'), lv: Math.min(18, S.nac), loai: 'nguoi' }), q = xsDanh(S.node); return { g: tienKe(S) * (1 - q * (1 - P)), nguy: T(S) * q * (1 - P) * NVC.CF.nguyThuong }; });
    them('bay_sap', 'kb_ban', () => { const v = THI.sapTien(); return { g: v, so: v * (1 / CF.heSap - 1) }; });
    return r; }; }
})();
