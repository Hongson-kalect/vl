/* TRQ — biết ai giữ vật quý rồi tranh (the_gioi/188 §6.1; bước 4.4e0, Đ2b). Nạp sau vat_quy.js. Tắt: ?trq=0. MỌI SỐ LÀ TẠM (CF).
   - Biết qua TIN (tin_lan.js), không đọc túi ai: món sang tay ai thì có khả năng lộ theo phẩm, người kín đáo khó lộ hơn. Tin có thể cũ: tới nơi mới hay món đã dùng hay đã sang tay.
   - Mỗi tháng, người biết tin, ở trong mấy chặng, món còn hợp hoặc bán được: cân nhắc MỘT ý định (CN): xin, mua, đổi, báo thế lực, cướp, rủ người cướp, thôi. Người giữ cũng tự quyết cho hay không.
   - Người giữ hay tin đã lộ: giấu kỹ, nhờ người hộ, trốn khỏi vùng, hay để vậy (dùng, bán, gửi kho đã có ở VQ.can, cộng thêm nỗi lo bị cướp).
   - Thế lực: món vàng, đỏ mà người đứng đầu biết thì cân nhắc đòi nộp (người mình), mua, cử người đi lấy (người ngoài).
   - Hậu quả theo luật đã có: thù, tiếng xấu, sổ sự, bị thương, tin về chủ mới lan tiếp. Xác suất chỉ ở kết quả (lộ, thắng thua, tìm ra đồ giấu).
   - Vật quý trong tay NPC không còn đi qua hành động «tranh_doat» cũ giữa NPC với nhau; người chơi vẫn dùng nút «Đoạt», và vẫn bị nhắm như cũ. */
(function () {
  'use strict';
  if (!window.VQ || !window.CN || !window.TL || !window.NHO || !window.ATG || !window.QH || /[?&]trq=0(&|$)/.test(location.search)) return;
  const TRQ = window.TRQ = { dem: {} }, L = p => CN.L(p), idx = () => TH.idx(), t = (k, b) => LOI.t('trq.' + k, b), nut = n => (NODE[n] || {}).ten || n;
  const CF = TRQ.CF = { lo: { trang: 0, xanh: 0.1, tim: 0.3, vang: 0.6, do: 0.9 }, kin: 0.5, nong: { xanh: 0.05, tim: 0.08, vang: 0.15, do: 0.25 },
    tam: 3, han: 8, bot: 0.85, traHon: 1.2,                                    // mấy chặng; tin quá mấy tháng thì thôi; phần túi dám bỏ ra
    thuong: [1, 3], nguy: 2.5, gay: 2.1, ban: 0.25, chia: 0.55, giau: 0.45, ho: 0.5,   // tháng bị thương; × lương khi thua; × giá món: mang tiếng cướp; mỗi người thân bên kia; phần còn khi rủ người; đồ giấu khó tìm; công trả người hộ (× lương)
    loSo: 0.35, tl: { mau: { vang: 1, do: 1 }, tam: 6, dk: 0.05, rui: 0.35, cuop: 1.6, uy: 0.05, cho: 0.03 }, thuongBao: 6, epHut: 8, nhieu: 0.05, loiMua: 6 };
  const dem = k => { TRQ.dem[k] = (TRQ.dem[k] || 0) + 1; }, song = p => !!p && !p.vo && !p.chet, ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay), rb = (...a) => RNG.bam(['trq', window.NPC_SEED || 1, idx()].concat(a).join('|'));
  const aff = (a, b) => (QH.cap(a, b) || {}).a || 0, thuH = (a, b) => (QH.cap(a, b) || {}).h || 0, tg = (p, ...x) => CN.tg(p, ...x), ten = p => `${p.ten}${p.cv ? ' (' + p.cv + ')' : ''}`;
  const tinQuy = () => Object.values(S.tin_tg || {}).filter(x => x.loai === 'giu_quy' && x.chu != null), mon = x => { const h = x.chu === 'nc' ? S : NPCS[x.chu]; return h ? (h.bau || []).find(b => b.q && x.vat.includes(b.ten) && (!x.mau || b.mau === x.mau)) || null : null; };

  // ---------- lộ tin ----------
  TRQ.lo = (ai, b, node, biet) => {
    if (!CF.lo[b.mau]) return false; const nc = ai === S, kin = nc ? 0 : tg(ai, 'kin_dao', 'da_nghi', 'am_hiem', 'nhan_nai'), id = nc ? 'nc' : ai.id;
    if (rb('lo', id, b.ten, b.mau) >= CF.lo[b.mau] * (1 - CF.kin * kin)) return false;
    dem('lo'); const x = 'gq_' + id + '_' + S.ngay + '_' + b.ten; if (nc) { TL.tao({ id: x, t: t('tin_nc', { mon: VQ.ten(b), noi: nut(node) }), node, nong: CF.nong[b.mau], loai: 'giu_quy', chu: 'nc', vat: [b.ten], biet: biet || [], ncBiet: 1 }); }
    else TL.tao({ id: x, t: t('tin', { ten: ten(ai), mon: VQ.ten(b), noi: nut(node) }), node, nong: CF.nong[b.mau], loai: 'giu_quy', chu: ai.id, vat: [b.ten], biet: (biet || []).concat([ai.id]) });
    if (S.tin_tg[x]) S.tin_tg[x].mau = b.mau; return true;
  };
  // ---------- khai báo hành động ----------
  const H = CN.dangKyHD, nhieu = c => L(c.a) * CF.nhieu, LOI_MON = ['th_tien_do', 'lay_duoc'];
  H('trq_xin', { nhu: 'vat_quy', loi: LOI_MON, hai: ['xau_ho', 'mang_on', 'do_duong'], nhieu });
  H('trq_mua', { nhu: 'vat_quy', loi: LOI_MON, hai: ['giu_tien', 'do_duong'], nhieu });
  H('trq_bao', { nhu: 'vat_quy', loi: ['lay_duoc', 'nghia_vu'], hai: [], nhieu });
  H('trq_cuop', { nhu: 'vat_quy', loi: LOI_MON.concat([['ha_gian', 4]]), hai: ['viec_nguy', 'luong_tam_gay', 'do_duong'], giamTag: ['tham', 'co_hoi', 'ta_ac'], nhieu });
  H('trq_thoi', { nhu: 'vat_quy', loi: [], hai: [] });
  H('trq_theo', { nhu: 'vat_quy', loi: ['lay_duoc', ['quy_nguoi', 3], ['ha_gian', 2]], hai: ['viec_nguy', 'luong_tam_gay'], giamTag: ['tham', 'co_hoi', 'ta_ac'], nhieu });      // được rủ thì có theo không
  H('trq_cho', { nhu: 'vat_quy', loi: [['quy_nguoi', 14], 'nghia_vu'], hai: ['giu_tien'], nhieu });                                      // người giữ: cho người xin
  H('trq_ban', { nhu: 'vat_quy', loi: ['lay_duoc'], hai: ['giu_tien'], nhieu });                                                         // người giữ: bán, đổi
  H('trq_giau', { nhu: 'vat_quy', loi: ['hy_vong'], hai: ['giu_tien'], nhieu });
  H('trq_ho', { nhu: 'vat_quy', loi: ['hy_vong'], hai: ['giu_tien', 'mang_on'], nhieu });
  H('trq_tron', { nhu: 'vat_quy', loi: ['hy_vong'], hai: ['do_duong'], nhieu });
  const nTl = c => c.M * 0.02;
  H('trq_tl_doi', { loi: ['tl_suc', 'tl_uy'], hai: ['tl_doan_ket'], nhieu: nTl }); H('trq_tl_mua', { loi: ['tl_suc'], hai: ['tl_ton'], nhieu: nTl }); H('trq_tl_cu', { loi: ['tl_suc', 'tl_uy'], hai: ['tl_rui_ro', 'tl_doan_ket'], nhieu: nTl }); H('trq_tl_thoi', { loi: [], hai: ['tl_ngoi_yen'] });

  // ---------- giá trị ----------
  const banDuoc = b => VQ.gia(b) * VQ.CF.khoi * 0.9, dang = (p, b) => Math.max(VQ.dang(p, b), banDuoc(b), VQ.sau(p, b) * VQ.gia(b));
  const than = (h, tru) => NPCS.filter(q => q !== h && !tru.includes(q) && song(q) && q.node === h.node && aff(q, h) >= 50).length;
  const phe = h => { const a = h.trqHo != null && NPCS[h.trqHo]; return a && ranh(a) && a.node === h.node ? [h, a] : [h]; };
  const pNghi = (A, h) => ATG.pSo(A.length > 1 ? ATG.sucNhom(A) : ATG.suc(A[0]), ATG.sucNghi(A[0], h));   // điều người đi cướp biết: chưa chắc biết có người hộ
  // ---------- hậu quả ----------
  const sang = (h, b, den) => { if (h === S) { themVat(b.ten, -1, b.mau); VQ.goS(b.ten, b.mau); } else VQ.bo(h, b); if (h !== S && !(h.bau || []).some(x => x.q)) { delete h.trqGiau; delete h.trqHo; } if (typeof den === 'string') VQ.vaoKho(den, b); else VQ.trao(den, Object.assign({}, b, { nguon: 'tranh' }), { node: den.node }); };
  const thuong = (p, k) => { p.bt = Math.max(p.bt || 0, CF.thuong[0] + Math.floor(rb('bt', p.id, k) * (CF.thuong[1] - CF.thuong[0] + 1))); };
  // doi (người đầu là chủ mưu) cướp b của h; den: NPC hoặc mã thế lực nhận món
  TRQ.cuop = (doi, h, b, den) => {
    const ke = doi[0], bn = phe(h), P = ATG.p(doi.length > 1 ? doi : ke, bn.length > 1 ? bn : h), thang = rb('kq', ke.id, h.id, b.ten) < P; ke.node = h.node; dem('cuop_di');
    if (thang) { thuong(h, 'h'); if (h.trqGiau && rb('giau', ke.id, h.id) < CF.giau) dem('cuop_khong_thay'); else { sang(h, b, den || ke); dem('cuop_ok'); if (doi.length > 1 && !den) { const g = Math.round(banDuoc(b) * (1 - CF.chia)); doi.slice(1).forEach(q => { const v = Math.min(Math.max(0, ke.bac || 0), Math.round(g / (doi.length - 1))); ke.bac = (ke.bac || 0) - v; q.bac = (q.bac || 0) + v; }); } } }
    else { doi.forEach((q, i) => thuong(q, i)); dem('cuop_thua'); }
    if (window.TNP && TNP.tieng) TNP.tieng(ke, 'cuop', h.node); QH.datThu(ke, h); if (window.SU) SU.ghi('cuop_vat', ke, h, h.node, { ten: b.ten, mau: b.mau, ly: 'tham' }); return thang;
  };

  // ---------- NPC p biết tin x: chọn cách ----------
  const doiDuoc = (p, h, b) => { let r = null; for (const y of p.bau || []) { if (!y.q) continue; const v = VQ.dang(h, y); if (v > dang(h, b) && dang(p, y) < dang(p, b) && (!r || dang(p, y) < dang(p, r))) r = y; } return r; };
  TRQ.can = (p, h, b) => {
    const nc = h === S, khoa = idx() + b.ten + b.mau, x = VQ.loi(p, b), pt = x ? x.pt : 0, g = pt ? 0 : banDuoc(b), dO = NHO.hop(p.node, h.node), duong = L(p) * KB.CF.duong * dO, a = nc ? 0 : aff(p, h), pn = CN.kep(a / 120, 0, 0.9), r = [{ id: 'trq_thoi', diem: 0 }], du = Math.max(0, (p.bac || 0) - GC.giu(p)) * CF.bot;
    const them = (id, ctx, o) => { const d = CN.xet(p, id, Object.assign({ khoa, do: duong, chu: nc ? null : h.id }, ctx)); r.push(Object.assign({ id, diem: d.diem }, o)); };
    if (!nc && a >= 25) them('trq_xin', { pt: pt * pn, g: g * pn, aff: a });
    const gia = Math.round(Math.max(banDuoc(b) * 1.3, VQ.gia(b) * 0.7, nc ? 0 : dang(h, b) * CF.traHon));   // trả theo giá người giữ đòi
     if (gia <= du) them('trq_mua', { pt, g: g * 1.4, so: gia }, { gia });
    const y = nc ? null : doiDuoc(p, h, b); if (y) them('trq_mua', { pt, g, so: dang(p, y) }, { doi: y });
    if (nc) return r.sort((m, n) => n.diem - m.diem)[0];
    if (p.k && p.k !== h.k && CF.tl.mau[b.mau] && !(h.k && h.k === p.k)) them('trq_bao', { g: L(p) * 0.3 * (1 - (p.diemCH || 0) / 72), nv: 1 });
    if (p.k && p.k === h.k) return r.sort((m, n) => n.diem - m.diem)[0];                                                   // đồng môn không cướp nhau
    const gay = VQ.gia(b) * CF.gay * (1 + Math.max(0, a) / 50 + CF.ban * than(h, [p]) + (h.k ? 0.3 : 0)) / 1.5, nguyC = P => (1 - P) * L(p) * CF.nguy, P1 = pNghi([p], h);
    them('trq_cuop', { pt: pt * P1, g: g * P1, h: thuH(p, h), nguy: nguyC(P1), mucTam: gay * P1 });
    if (P1 < 0.75) { const q = NPCS.filter(q => q !== p && q !== h && ranh(q) && q.node === p.node && aff(q, p) >= 30 && !(q.k && q.k === h.k) && aff(q, h) < 30).sort((m, n) => ATG.suc(n) - ATG.suc(m) || m.id - n.id)[0]; if (q) { const P2 = pNghi([p, q], h); r.push({ id: 'trq_ru', q, P: P2, diem: CN.xet(p, 'trq_cuop', { khoa: khoa + 'ru', pt: pt * P2 * CF.chia, g: g * P2 * CF.chia, h: thuH(p, h), nguy: nguyC(P2), mucTam: gay * P2, do: duong, chu: h.id }).diem }); } }
    return r.sort((m, n) => n.diem - m.diem)[0];
  };
  const cho = (h, id, ctx) => CN.xet(h, id, Object.assign({ khoa: idx() + 'c' }, ctx)).diem > 0;
  const lam = (p, h, b, c) => {
    dem(c.id);
    if (c.id === 'trq_bao') { (S.trqBao = S.trqBao || {})[p.k + '|' + h.id + '|' + b.ten] = idx(); p.diemCH = Math.min(72, (p.diemCH || 0) + CF.thuongBao); return; }
    if (h === S) { const M = S.trqMua || (S.trqMua = []); if (M.length < CF.loiMua && !M.some(m => m.p === p.id && m.ten === b.ten)) { M.push({ p: p.id, ten: b.ten, mau: b.mau, g: c.gia, t: idx() }); if (!(window.TG && TG.ngam)) log(t('hoi_mua', { ten: ten(p), mon: VQ.ten(b), bac: c.gia }), 'a'); } return; }
    if (c.id === 'trq_xin') { if (cho(h, 'trq_cho', { aff: aff(h, p), so: dang(h, b), nv: p.k && p.k === h.k && (h.nac - p.nac) >= 3 })) { sang(h, b, p); const o = QH.cap(p, h); o.a = Math.min(100, (o.a || 0) + 8); if (window.SU) SU.ghi('cho_vat', h, p, h.node, { ten: b.ten, mau: b.mau }); dem('xin_ok'); } return; }
    if (c.id === 'trq_mua') { if (!cho(h, 'trq_ban', { g: c.doi ? dang(h, c.doi) : c.gia, so: dang(h, b) })) return; if (c.doi) { VQ.bo(p, c.doi); sang(h, b, p); VQ.trao(h, c.doi, { node: h.node }); dem('doi_ok'); } else { p.bac -= c.gia; h.bac = (h.bac || 0) + c.gia; sang(h, b, p); dem('mua_ok'); } return; }
    if (c.id === 'trq_ru') { const q = c.q, P = c.P; if (cho(q, 'trq_theo', { g: banDuoc(b) * (1 - CF.chia) * P, aff: aff(q, p), h: thuH(q, h), nguy: (1 - P) * L(q) * CF.nguy, mucTam: banDuoc(b) * (1 - CF.chia) * CF.gay, chu: p.id })) { dem('ru_theo'); q.trqT = idx(); TRQ.cuop([p, q], h, b); } return; }
    if (c.id === 'trq_cuop') TRQ.cuop([p], h, b);
  };

  // ---------- người giữ hay tin đã lộ ----------
  TRQ.biLo = h => tinQuy().some(x => x.chu === h.id && idx() - Math.floor((x.ngay - 1) / TH.CF.ngayThang) <= CF.han && Object.keys(x.biet).length > 3);
  TRQ.phong = (h, b) => {
    if (!TRQ.biLo(h)) return null; const v = dang(h, b) * CF.loSo, khoa = idx() + b.ten, r = [{ id: 'thoi', diem: 0 }], hv = k => ({ khoa, val: v, hv: k });
    if (!h.trqGiau) r.push({ id: 'trq_giau', diem: CN.xet(h, 'trq_giau', Object.assign(hv(CF.giau), { so: L(h) * 0.3 })).diem });
    const q = h.trqHo == null && NPCS.filter(q => q !== h && ranh(q) && q.node === h.node && aff(q, h) >= 40 && q.nac >= h.nac - 1).sort((m, n) => ATG.suc(n) - ATG.suc(m) || m.id - n.id)[0], cong = Math.round(L(h) * CF.ho); if (q && (h.bac || 0) >= cong) r.push({ id: 'trq_ho', q, diem: CN.xet(h, 'trq_ho', Object.assign(hv(0.5), { so: cong, chu: q.id })).diem });
    const di = !h.k && Object.keys(ADJ[h.node] || {}).sort()[Math.floor(rb('tron', h.id) * Object.keys(ADJ[h.node] || {}).length)]; if (di && !(h.trqTron > idx() - 3)) r.push({ id: 'trq_tron', di, diem: CN.xet(h, 'trq_tron', Object.assign(hv(0.35), { do: L(h) * KB.CF.duong * 2 })).diem });
    const c = r.sort((m, n) => n.diem - m.diem)[0]; if (c.id === 'thoi') return null; dem(c.id);
    if (c.id === 'trq_giau') h.trqGiau = 1; else if (c.id === 'trq_ho') { h.trqHo = c.q.id; h.bac -= cong; c.q.bac = (c.q.bac || 0) + cong; } else { h.trqTron = idx(); h.node = c.di; } return c.id;
  };
  // nỗi lo bị cướp khi giữ lại (VQ.can cộng vào vế hại của «giữ»)
  TRQ.noiLo = (h, b) => (TRQ.biLo(h) ? VQ.gia(b) * CF.loSo * (h.trqGiau ? 0.5 : 1) * (h.trqHo != null ? 0.6 : 1) : 0);

  // ---------- thế lực ----------
  const theLuc = (tin, daXet) => {
    const T = S.tgx && S.tgx.tl; if (!T) return; const bao = S.trqBao || {}; for (const k in bao) if (idx() - bao[k] > CF.han) delete bao[k];
    for (const { x, h, b } of tin) {
      if (h === S || !CF.tl.mau[b.mau] || daXet.has(h.id)) continue; let tot = null;
      for (const k of Object.keys(T).sort()) {
        const s = T[k], dau = TLQY.thuLinh(k), M = Math.max(50, s.m || 50); if (s.am || !window.VQ.khoCua(k) || !song(dau) || dau === h || !NODE[dau.node] || NHO.hop(dau.node, h.node) > CF.tl.tam) continue; if (x.biet[dau.id] == null && bao[k + '|' + h.id + '|' + b.ten] == null) continue; if ((x.tlX || {})[k] > idx() - 3) continue; (x.tlX = x.tlX || {})[k] = idx();
        const suc = VQ.gia(b) * 0.8, khoa = k + idx() + b.ten, r = [{ id: 'trq_tl_thoi', diem: CN.xet(dau, 'trq_tl_thoi', { M, cho: M * CF.tl.cho }).diem }], gia = Math.round(Math.max(VQ.gia(b) * 0.8, dang(h, b) * 1.1));   // trả theo giá người giữ đòi
        if (h.k === k) r.push({ id: 'trq_tl_doi', diem: CN.xet(dau, 'trq_tl_doi', { M, khoa, suc, uy: M * CF.tl.uy, dk: M * CF.tl.dk + dang(h, b) * 0.7 }).diem });
        if ((s.bac || 0) > gia + M) r.push({ id: 'trq_tl_mua', gia, diem: CN.xet(dau, 'trq_tl_mua', { M, khoa, suc, ton: gia }).diem });
        if (h.k !== k) { const q = NPCS.filter(q => q.k === k && ranh(q) && NHO.hop(q.node, h.node) <= CF.tl.tam).sort((m, n) => ATG.suc(n) - ATG.suc(m) || m.id - n.id)[0]; if (q) { const P = pNghi([q], h); r.push({ id: 'trq_tl_cu', q, diem: CN.xet(dau, 'trq_tl_cu', { M, khoa, suc: suc * P, uy: M * CF.tl.uy * P, rui: M * CF.tl.rui * (2 - P) * (h.k ? 2 : 1), dk: suc * (tg(dau, 'chinh_truc', 'trong_nghia') + CF.tl.cuop) }).diem }); } }
        const c = r.sort((m, n) => n.diem - m.diem)[0]; if (c.id !== 'trq_tl_thoi' && (!tot || c.diem > tot.diem)) tot = Object.assign(c, { k, dau });
      }
      if (!tot) continue; daXet.add(h.id); dem(tot.id); const s = T[tot.k];
      if (tot.id === 'trq_tl_cu') TRQ.cuop([tot.q], h, b, tot.k);
      else if (tot.id === 'trq_tl_mua') { if (cho(h, 'trq_ban', { g: tot.gia, so: dang(h, b) })) { s.bac -= tot.gia; h.bac = (h.bac || 0) + tot.gia; sang(h, b, tot.k); dem('tl_mua_ok'); } }
      else if (cho(h, 'trq_cho', { aff: aff(h, tot.dau), so: Math.max(0, dang(h, b) - VQ.gia(b) * 0.5), nv: 1 })) { h.diemCH = Math.min(72, (h.diemCH || 0) + VQ.CF.diem[b.mau]); sang(h, b, tot.k); dem('tl_doi_ok'); } else { h.diemCH = Math.max(0, (h.diemCH || 0) - CF.epHut); const o = QH.cap(h, tot.dau); o.a = Math.max(-100, (o.a || 0) - CF.epHut); }
    }
  };

  // ---------- mỗi tháng (VQ.thang gọi, trước khi người giữ quyết) ----------
  TRQ.thang = () => {
    const T = idx(), thg = d => Math.floor((d - 1) / TH.CF.ngayThang), tin = [], daXet = new Set(), daNham = new Set(); S.trqMua = (S.trqMua || []).filter(m => T - m.t < 3 && song(NPCS[m.p]));
    for (const x of tinQuy()) { if (x.ngay === S.ngay || T - thg(x.ngay) > CF.han) continue; const h = x.chu === 'nc' ? S : NPCS[x.chu]; if (h !== S && !song(h)) continue; const b = mon(x); if (b) tin.push({ x, h, b }); else if (!x.cu) { x.cu = 1; dem('tin_cu'); } }
    if (!tin.length) return;
    theLuc(tin, daXet);
    for (const p of NPCS) {
      if (!ranh(p) || p.trqT === T) continue; let tot = null;
      for (const { x, h, b } of tin) { if (x.biet[p.id] == null || h === p || daXet.has(h === S ? 'nc' : h.id) || daNham.has(b) || NHO.hop(p.node, h.node) > CF.tam || (p.trqX || {})[h === S ? 'nc' : h.id] > T - 3) continue; const v = dang(p, b); if (!tot || v > tot.v) tot = { v, h, b }; }
      if (!tot) continue; const c = TRQ.can(p, tot.h, tot.b); dem('xet'); if (c.id === 'trq_thoi') continue; const X = p.trqX || (p.trqX = {}); for (const i in X) if (X[i] <= T - 3) delete X[i]; X[tot.h === S ? 'nc' : tot.h.id] = T;
      if (c.id !== 'trq_bao') daNham.add(tot.b); lam(p, tot.h, tot.b, c);
    }
  };

  // ---------- người chơi ----------
  // nghe tin ai giữ món quý, đứng cùng chỗ: hỏi mua. Có người hỏi mua món của mình: bán
  TRQ.giaHoi = (h, b) => Math.round(Math.max(dang(h, b) * 1.15, VQ.gia(b)) * (1 - 0.25 * CN.kep(CN.kep((typeof hcEff === 'function' ? hcEff(h) : h.hc || 0) / 100, 0, 1), 0, 1)));
  TRQ.muaNg = id => { const x = (S.tin_tg || {})[id], h = x && NPCS[x.chu], b = h && x.nc != null && mon(x); if (!b || h.node !== S.node) return log(t('het'), 'b'), false; const g = TRQ.giaHoi(h, b); if (S.bac < g) return log(t('thieu_bac', { bac: g }), 'b'), false; if (HTR.dayRoi(b.ten, b.mau)) return false; S.bac -= g; h.bac = (h.bac || 0) + g; sang(h, b, S); dem('ng_mua'); return true; };
  TRQ.banNg = i => { const m = (S.trqMua || [])[i], p = m && NPCS[m.p]; if (!song(p) || (p.bac || 0) < m.g || !((HTR.bk(m.ten) || {})[m.mau] > 0)) { if (m) S.trqMua.splice(i, 1); log(t('het'), 'b'); return false; } S.trqMua.splice(i, 1); p.bac -= m.g; S.bac += m.g; sang(S, { ten: m.ten, mau: m.mau, so: 1, q: 1 }, p); log(t('da_ban', { ten: ten(p), mon: VQ.ten(m), bac: m.g }), 'g'); dem('ng_ban'); return true; };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const h0 = VQ.html; VQ.html = function () {
    let s = h0.apply(this, arguments); (S.trqMua || []).forEach((m, i) => { const p = NPCS[m.p]; if (song(p)) s += `<p class="m">${esc(t('ui.hoi_mua', { ten: ten(p), mon: VQ.ten(m) }))} <button class="u-btn" data-vq="trq_ban" data-v="${i}">${esc(t('ui.ban', { bac: m.g }))}</button></p>`; });
    const L_ = tinQuy().filter(x => x.nc != null && x.chu !== 'nc' && song(NPCS[x.chu])).sort((a, b) => b.ngay - a.ngay).slice(0, 6);
    if (L_.length) s += '<p class="m"><b>' + esc(t('ui.tin')) + '</b></p>' + L_.map(x => { const h = NPCS[x.chu], b = h.node === S.node && mon(x); return `<p class="m">${esc(x.t)}${b ? ` <button class="u-btn" data-vq="trq_mua" data-v="${esc(x.id)}">${esc(t('ui.mua', { bac: TRQ.giaHoi(h, b) }))}</button>` : ''}</p>`; }).join(''); return s;
  };
  const b0 = VQ.bam; VQ.bam = (k, v) => { if (k === 'trq_ban') TRQ.banNg(+v); else if (k === 'trq_mua') TRQ.muaNg(v); else b0(k, v); };
})();
