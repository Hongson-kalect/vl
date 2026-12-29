/* nguon_phap_bao.js — NPB, bước 6.10 (the_gioi/184 §3.8, §3.7 mục 3–4 phía người chơi): người chơi lấy pháp bảo ở đâu.
   - Tiệm rèn: món dải 2, trắng / xanh, đổi hàng mỗi tháng, mỗi món một cái; giá CTC.gia, trả qua KTE.tra. Trân Bảo Các không bán.
   - Kho thế lực: đổi cống hiến (thước TLV.diem × he_gia; hàng trừ kho / ngân khố qua TLV.xuat như vật tu hành), mỗi món tốn một suất tháng của cấp bậc; dải theo TLV.tran, màu theo tầng thế lực. Dải 4 chỉ khi kho có thật.
   - Công thức dải 3 trở lên: đổi ở thế lực giữ nó (DATA_HE.phap_bao.giu, x01 suy từ bảng phân bố 100), đủ chức vị. Lớp «sự kiện» chưa có nguồn.
   - Thợ rèn NPC (bậc ≥ 3 và ≥ dải món, cùng nút): mang đủ nguyên liệu như một mẻ tự rèn, trả công; không thất bại, màu theo bậc thợ. Nhận hay không là luật (chỉ từ chối kẻ đang thù): trả công đủ thì lợi quá rõ, không cần cân nhắc qua CN.
   - Đấu giá: phiên tháng, món vàng / đỏ; gửi bạc trước, sang tháng chốt, trả giá thứ hai + 1. Khách khác là giá băm, không phải NPC thật (NPC mua là bước 6.9).
   - Bí cảnh (thắng ở vùng sâu, di tích; tối đa một món mỗi bí cảnh), cơ duyên quý (CD.quy): có thể ra món vàng / đỏ dải 4–5.
   - Món CTC.an không có ở nguồn nào.
   - S.bau: món vàng / đỏ nằm TRONG TÚI có đúng một mục { ten, mau, so, nguon, ngay }; đeo, bán, mất thì gỡ (NPB.dongBo, chạy sau mọi lần vào / ra túi). Có món mới thì tin lan.
   Tất định: hàng theo băm (hạt, nơi, tháng), kết quả theo RNG.lechBam; không rút dãy chung. Tắt: ?pb=0. Nạp sau phap_bao.js, hd_co.js, tl_quyet.js, bi_canh.js.
   Lưu: S.npb = { mua: {i, c}, kho: {i, c}, tho: {i, c}, dg: {i, ra: {số món: bạc}}, gui: [{ten, mau}] }; bí cảnh b.npb = {ten, mau}, b.npbN = [số lần thắng theo tầng]. MỌI SỐ LÀ TẠM (phap_bao.json «nguon»). */
(function () {
  'use strict';
  const N = window.NPB = { bat: false, hangTiem: () => [], muaTiem: () => false, hangKho: () => [], doiKho: () => false, hangCT: () => [], doiCT: () => false, thue: () => false, daugia: () => [], raGia: () => false, dongBo() {} };
  if (typeof S === 'undefined' || !window.PB || !PB.bat || !PB.D.nguon || !window.CTC || !window.HTR || !window.KTE || !window.TH) return;
  const C = N.CF = PB.D.nguon, GIU = PB.D.giu || {}, NL = {}; (DATA_HE.nguyen_lieu || []).forEach(n => { NL[n.id] = n.ten; });
  const t = (k, b) => LOI.t('npb.' + k, b), idx = () => TH.idx(), tm = m => HTR.TEN_MAU[m].toLowerCase(), FN = k => (typeof FACT === 'function' ? FACT(k) : k);
  const khoa = a => ['npb', window.NPC_SEED || 1].concat(a).join('|'), bam = (...a) => RNG.bam(khoa(a)), lech = (...a) => RNG.lechBam(khoa(a));
  const MON = Object.values(CTC.SP).filter(c => c.loai === 'phap_bao' && PB.cua(c.ten) && !CTC.an(c)), theoDai = d => MON.filter(c => c.dai === d), HIEM = ['vang', 'do'];
  N.bat = true; N.MON = MON;
  const so = () => S.npb || (S.npb = {}), thang = k => { const o = so(); if (!o[k] || o[k].i !== idx()) o[k] = { i: idx(), c: {} }; return o[k].c; }, xem = k => { const o = S.npb && S.npb[k]; return o && o.i === idx() ? o.c : {}; };
  const xep = (L, ...k) => L.map(c => [bam(...k, c.id), c]).sort((a, b) => a[0] - b[0] || (a[1].id < b[1].id ? -1 : 1)).map(x => x[1]);
  // bảng giá chung chưa có màu đỏ (gia_tam MAU.do trống → bằng trắng): riêng pháp bảo đặt hệ số
  const gia0 = CTC.gia; CTC.gia = function (ten, mau) { const v = gia0.apply(this, arguments); return mau === 'do' && PB.cua(ten) ? v * C.gia_do : v; };
  if (window.GV && GV.giaBau) { const g0 = GV.giaBau; GV.giaBau = function (b) { return b && b.mau && PB.cua(b.ten) ? CTC.gia(b.ten, b.mau) : g0.apply(this, arguments); }; }

  // ---------- S.bau khớp với túi ----------
  let nguon = null;
  const tin = (ten, mau) => { if (!window.TL || !TL.tao) return; TL.tao({ t: t('tin', { vai: (S.vai || t('vai')).toLowerCase(), ten, mau: tm(mau), noi: (NODE[S.node] || {}).ten || S.node }), node: S.node, nong: window.TDO ? (mau === 'do' ? TDO.CF.nongQuy : TDO.CF.nongThuong) : 0.05, loai: 'co_duyen_nc', chu: 'nc', vat: [ten], ncBiet: true }); };
  const khop = (ten, moi) => {
    const co = S.tui[ten] > 0 ? HTR.bk(ten) : {}, bo = new Set();
    (S.bau || []).forEach(e => { if (e.ten === ten && !HIEM.includes(e.mau)) bo.add(e); });
    for (const m of HIEM) {
      const L = (S.bau || []).filter(e => e.ten === ten && e.mau === m), n = co[m] || 0; L.slice(n).forEach(e => bo.add(e));
      for (let i = L.length; i < n; i++) { (S.bau = S.bau || []).push({ ten, mau: m, so: 1, nguon: nguon || 'phap_bao', ngay: S.ngay }); if (moi) tin(ten, m); }
    }
    if (bo.size) S.bau = S.bau.filter(e => !bo.has(e));
  };
  N.dongBo = ten => { if (ten) { if (PB.cua(ten)) khop(ten); return; } new Set(Object.keys(S.tui || {}).concat((S.bau || []).map(b => b.ten))).forEach(k => { if (PB.cua(k)) khop(k); }); };
  const tv0 = window.themVat;
  window.themVat = function (ten, n, mau) {
    if (!PB.cua(ten)) return tv0.apply(this, arguments);
    if (n < 0 && !mau) mau = ((S.bau || []).find(b => b.ten === ten && b.mau) || {}).mau;   // nơi cướp, lấy vật không ghi màu: chúng nhắm món trong S.bau, không phải món trắng cùng tên
    const r = tv0.call(this, ten, n, mau); khop(ten, !(n < 0)); return r;
  };
  const dat0 = HTR.dat; HTR.dat = function (ten) { const r = dat0.apply(this, arguments); if (PB.cua(ten)) khop(ten); return r; };   // đeo, tháo: không phải món mới, không ra tin
  if (typeof npcAct === 'function') { const n0 = window.npcAct; window.npcAct = function () { const r = n0.apply(this, arguments); if ((S.bau || []).some(b => PB.cua(b.ten))) N.dongBo(); return r; }; }   // đoạt từ NPC tự ghi thêm mục
  const nhan = (ten, mau, ng) => { nguon = ng; try { return window.themVat(ten, 1, mau) > 0; } finally { nguon = null; } };
  const conCho = (ten, mau) => HTR.cho(ten, mau) > 0;

  // ---------- tiệm rèn ----------
  const noi = d => (typeof d === 'string' ? (ddKhu().dia_diem || []).find(x => x.id === d) || (KTE.dd().id === d ? KTE.dd() : null) : d || KTE.dd());
  const daiKhu = () => dai(KTE.CF.tranNac[(NODE[S.node] || {}).tier || 'T4'] || 5);
  N.hangTiem = d => {
    d = noi(d); if (!d || CTC.shopNghe(d) !== 'ren' || daiKhu() < C.tiem.dai) return []; const k = ['tiem', S.node, d.id, idx()], L = xep(theoDai(C.tiem.dai), ...k), kich = c => PB.cua(c.ten).kich, het = xem('mua');
    return L.filter(c => !kich(c)).slice(0, C.tiem.bi_dong).concat(L.filter(kich).slice(0, C.tiem.kich)).map(c => { const mau = bam(...k, c.id, 'mau') < C.tiem.p_xanh ? 'xanh' : 'trang'; return { ten: c.ten, mau, gia: CTC.gia(c.ten, mau) }; }).filter(x => !het[S.node + '|' + d.id + '|' + x.ten]);
  };
  N.muaTiem = (ten, mau) => {
    const d = noi(), x = N.hangTiem(d).find(y => y.ten === ten && (!mau || y.mau === mau)); if (!x) return false;
    const ly = conCho(ten, x.mau) ? KTE.tra(x.gia, d) : t('ly.tui'); if (ly) { log(t('log.khong_mua', { ten, ly }), 'b'); return false; }
    thang('mua')[S.node + '|' + d.id + '|' + ten] = 1; nhan(ten, x.mau, 'tiem_ren'); log(t('log.mua', { ten, mau: tm(x.mau), gia: KTE.nhanGia(x.gia, d) }), 'g'); return true;
  };

  // ---------- kho thế lực ----------
  const cuaToi = k => { const L = Object.keys(S.thanh_vien || {}).filter(x => S.thanh_vien[x]); if (k) return L.includes(k) ? k : null; const d = window.HDC && HDC.chu ? HDC.chu(KTE.dd()) : null; return L.includes(d) ? d : L[0] || null; }, tang = k => ((DATA.thu_the_luc || {})[k] || {}).tang || 'C4';
  const diem = k => (S.ch || {})[k] || 0;
  N.hangKho = k => {
    k = cuaToi(k); if (!k || !window.TLV) return []; const T = TLV.tran(k), M = C.kho.mau[tang(k)] || C.kho.mau.C4, lay = xem('kho'), r = [];
    for (let i = 0; i < C.kho.mon; i++) {
      const d = 2 + i % Math.max(1, T - 1), c = xep(theoDai(d), 'kho', k, idx())[Math.floor(i / Math.max(1, T - 1))]; if (!c) continue;
      const mau = M[bam('kho', k, idx(), c.id, 'mau') < C.kho.p_cao ? 1 : 0], bac = CTC.gia(c.ten, mau), da = !!lay[k + '|' + c.ten], hang = TLV.coHang(k, bac, d);
      r.push({ ten: c.ten, mau, gia: TLV.diem(S.nac, bac * C.kho.he_gia), con: da || !hang ? 0 : Math.max(0, Math.min(1, TLV.suat(k))), bac, dai: d, k, da, hang });
    }
    return r;
  };
  N.doiKho = (ten, mau, k) => {
    const x = N.hangKho(k).find(y => y.ten === ten && (!mau || y.mau === mau)); if (!x || !(x.con > 0) || diem(x.k) < x.gia) return false; if (!conCho(ten, x.mau)) { log(t('log.khong_mua', { ten, ly: t('ly.tui') }), 'b'); return false; }
    thang('kho')[x.k + '|' + ten] = 1; S.ch[x.k] -= x.gia; TLV.xuat(x.k, x.bac, x.dai); TLV.truSuat(); nhan(ten, x.mau, 'kho_the_luc'); log(t('log.doi', { ten, mau: tm(x.mau), tl: FN(x.k), gia: x.gia }), 'g'); return true;
  };
  // công thức dải 3 trở lên
  const capCua = k => (window.TLC && TLC.st(k) ? TLC.st(k).cap : 7);
  N.hangCT = k => { k = cuaToi(k); if (!k || !window.TLV) return []; return MON.filter(c => (GIU[c.id] || []).includes(k)).sort((a, b) => a.dai - b.dai || (a.id < b.id ? -1 : 1)).map(c => ({ id: c.id, ten: c.ten, dai: c.dai, k, gia: TLV.diem(S.nac, CTC.giaCT(c) * C.cong_thuc.he_gia), biet: !!(S.ct || {})[c.id], du: capCua(k) <= (C.cong_thuc.cap[c.dai] || 7) })); };
  N.doiCT = (id, k) => { const x = N.hangCT(k).find(y => y.id === id); if (!x || x.biet || !x.du || diem(x.k) < x.gia) return false; S.ch[x.k] -= x.gia; (S.ct = S.ct || {})[id] = true; log(t('log.doi_ct', { tl: FN(x.k), ten: x.ten, gia: x.gia }), 'g'); return true; };

  // ---------- thuê thợ rèn ----------
  const bacTho = p => (window.NGHE ? NGHE.bac(p, 'ren') : 0), conDon = p => C.tho.don_thang - (xem('tho')['p' + p.id] || 0), can = c => Math.max(window.NGHE ? NGHE.CF.nhanNghe : 3, c ? c.dai : 0);
  N.tho = c => NPCS.filter(p => p && !p.vo && !p.chet && !p.dead && p.node === S.node && !((p.bt || 0) > 0) && !((p.giam || 0) > S.ngay) && bacTho(p) >= can(c) && thaiDo(p) !== 'thu_dich').sort((a, b) => (conDon(b) > 0) - (conDon(a) > 0) || bacTho(b) - bacTho(a) || a.id - b.id);
  N.mauTho = b => C.tho.mau[Math.min(5, b)] || C.tho.mau[3];
  N.phiThue = (c, b) => Math.max(1, Math.round(CTC.gia(c.ten, N.mauTho(b)[1]) * C.tho.phi));   // nửa giá màu cao: bán lại cho tiệm không có lời
  const giaiDu = c => { const b = HTR.bk(NL[c.nguyen_lieu_chinh]); return HTR.MAUS.find(m => (b[m] || 0) >= CTC.canChinh(c) - 1e-6) || null; };
  N.lyThue = ten => {
    const c = MON.find(x => x.ten === ten); if (!c) return t('ly.khong_ban'); const p = N.tho(c)[0]; if (!p) return t('ly.khong_tho', { bac: can(c) }); if (conDon(p) <= 0) return t('ly.het_don');
    if (!giaiDu(c)) return t('ly.thieu', { ten: NL[c.nguyen_lieu_chinh], so: slMon(NL[c.nguyen_lieu_chinh], CTC.canChinh(c)) }); const x = (c.nguyen_lieu_phu || []).find(i => !(S.tui[NL[i]] >= CTC.canPhu(c, i) - 1e-6)); if (x) return t('ly.thieu_phu', { ten: NL[x], so: slMon(NL[x], CTC.canPhu(c, x)) });
    const g = N.phiThue(c, bacTho(p)); if (S.bac < g) return t('ly.bac', { gia: g }); return HTR.soO() < HTR.sucChua() ? '' : t('ly.tui');
  };
  N.thue = ten => {
    const ly = N.lyThue(ten); if (ly) { log(t('log.khong_thue', { ten, ly }), 'b'); return false; }
    const c = MON.find(x => x.ten === ten), p = N.tho(c)[0], b = bacTho(p), g = N.phiThue(c, b), D = thang('tho'), k = p.id + '|' + c.id, n = D[k] = (D[k] || 0) + 1; D['p' + p.id] = (D['p' + p.id] || 0) + 1;
    window.themVat(NL[c.nguyen_lieu_chinh], -CTC.canChinh(c), giaiDu(c)); (c.nguyen_lieu_phu || []).forEach(i => window.themVat(NL[i], -CTC.canPhu(c, i))); S.bac -= g; p.bac = (p.bac || 0) + g; NGHE.them(p, 'ren', NGHE.CF.ca);
    const mau = N.mauTho(b)[lech('tho', p.id, 'nc', idx(), c.id, n) < C.tho.p_cao ? 1 : 0]; nhan(ten, mau, 'thue_ren'); log(t('log.thue', { tho: p.ten, ten, mau: tm(mau), gia: g }), 'g'); return true;
  };

  // ---------- đấu giá ----------
  const phien = i => { const [a, b] = C.dau_gia.dai, dung = new Set(); return Array.from({ length: C.dau_gia.mon }, (_, j) => { const k = ['dg', i, j], d = a + Math.floor(bam(...k, 'dai') * (b - a + 1)), c = xep(theoDai(d), ...k).find(x => !dung.has(x.id)), mau = bam(...k, 'mau') < C.dau_gia.p_do ? 'do' : 'vang', g = CTC.gia(c.ten, mau); dung.add(c.id); return { so: j, ten: c.ten, mau, dai: d, gia: g, khoi: Math.round(g * C.dau_gia.khoi) }; }); };
  N.daugia = () => { const o = (S.npb || {}).dg, ra = o && o.i === idx() ? o.ra : {}; return phien(idx()).map(x => Object.assign(x, { ra: ra[x.so] || 0 })); };
  N.raGia = (j, g) => { const x = N.daugia()[j]; if (!x || x.ra || !(g >= x.khoi) || S.bac < g) return false; g = Math.round(g); N.chot(); const o = so(); if (!o.dg) o.dg = { i: idx(), ra: {} }; o.dg.ra[j] = g; S.bac -= g; log(t('log.ra', { gia: g, ten: x.ten, mau: tm(x.mau) }), 'm'); return true; };
  N.nhanGui = im => { const o = S.npb; if (!o || !o.gui || !o.gui.length) return; o.gui = o.gui.filter(x => { if (!conCho(x.ten, x.mau)) { if (!im) log(t('log.giu', { ten: x.ten }), 'b'); return true; } nhan(x.ten, x.mau, 'dau_gia'); return false; }); };
  N.chot = () => {
    const o = S.npb, d = o && o.dg; if (!d || d.i >= idx()) return; delete o.dg;
    phien(d.i).forEach(x => { const g = d.ra[x.so]; if (!g) return; const [a, b] = C.dau_gia.khach, kh = Math.round(x.gia * (a + lech('dg', d.i, x.so, 'khach') * (b - a)));
      if (g <= kh) { S.bac += g; log(t('log.thua', { ten: x.ten, gia: g }), 'm'); return; }
      const p = Math.max(x.khoi, kh + 1); S.bac += g - p; (o.gui = o.gui || []).push({ ten: x.ten, mau: x.mau }); log(t('log.thang', { ten: x.ten, mau: tm(x.mau), gia: p, du: g - p }), 'g'); });
    N.nhanGui();
  };
  const th0 = TH.npcThang; TH.npcThang = function () { const r = th0.apply(this, arguments); try { N.chot(); N.dongBo(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- bí cảnh, cơ duyên ----------
  const rot = (k, p, pDo, p5) => { if (lech(...k, 'co') >= p) return null; const L = theoDai(lech(...k, 'dai') < p5 ? 5 : 4); return { ten: L[Math.floor(lech(...k, 'mon') * L.length)].ten, mau: lech(...k, 'mau') < pDo ? 'do' : 'vang' }; };
  N.rotBiCanh = (b, tg) => { const c = b.npbN = b.npbN || [0, 0, 0], n = ++c[tg]; if (b.npb) return null; const x = rot(['bc', b.id, tg, n], C.bi_canh.p[tg], C.bi_canh.p_do[tg], C.bi_canh.p_dai5[tg]); if (!x || !nhan(x.ten, x.mau, 'bi_canh')) return null; b.npb = x; log(t('log.bi_canh', { ten: x.ten, mau: tm(x.mau) }), 'a'); return x; };
  const tham = typeof DD_ACT !== 'undefined' && DD_ACT.find(a => a.k === 'bc_tham');
  if (tham && window.BC) { const r0 = tham.run; tham.run = function (d) {
    const b0 = window.battle; let thang1 = false; window.battle = function () { const r = b0.apply(this, arguments); if (r && r.win) thang1 = true; return r; };
    let r; try { r = r0.apply(this, arguments); } finally { window.battle = b0; } const b = d && BC.get(d.bc); if (thang1 && b && d.tang > 0 && !S.chet) N.rotBiCanh(b, d.tang); return r; };
    // kẹt trong bí cảnh: mất cả món lấy ở đó, đang đeo cũng mất
    const k0 = BC.ket; BC.ket = function (b) { const x = b && b.npb; if (x) { const pb = HTR.tb().pb || [], i = pb.findIndex(e => e && e.ten === x.ten && e.mau === x.mau); const tui = (HTR.bk(x.ten)[x.mau] || 0) > 0; if (tui) window.themVat(x.ten, -1, x.mau); else if (i >= 0) pb[i] = null; if (tui || i >= 0) log(t('log.ket', { ten: x.ten, mau: tm(x.mau) }), 'b'); } return k0.apply(this, arguments); };
  }
  N.rotCoDuyen = ev => { const x = rot(['cd', ev.id], C.co_duyen.p, C.co_duyen.p_do, 0); if (!x || !nhan(x.ten, x.mau, ev.id)) return null; log(t('log.co_duyen', { ten: x.ten, mau: tm(x.mau) }), 'a'); return x; };
  if (typeof finish === 'function' && window.CD && CD.quy) { const f0 = window.finish; window.finish = function (ok) { const ev = S.dang && evCua(S.dang), r = f0.apply(this, arguments); try { if (ok && ev && ev.loai === 'khong_lap_lai' && CD.quy(ev)) N.rotCoDuyen(ev); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; }; }

  // ---------- giao diện (ngăn danh sách chung của hd_co.js) ----------
  if (!window.HDC || !HDC.mo || typeof DD_ACT === 'undefined') return;
  const tenMon = x => t('mon', { ten: x.ten, mau: tm(x.mau) }), phu = x => { const m = PB.cua(x.ten); return t('mon.phu', { dai: m.dai, nac: window.CG ? CG.nhan(m.nac) : m.nac, mo: PB.moTa(x.ten, x.mau) }); };
  N.bangTiem = d => { const ch = KTE.chan(d), L = N.hangTiem(d); return { tit: t('tiem.ten'), mo: t('tiem.mo', { bac: S.bac, o: HTR.soO(), sc: HTR.sucChua() }) + (ch ? ' ' + t('tiem.cam', { ly: ch }) : ''), rong: t('tiem.rong'), ds: L.map(x => ({ ten: tenMon(x), phu: phu(x), nut: t('tiem.nut', { gia: KTE.nhanGia(x.gia, d) }), off: ch ? t('tiem.cam', { ly: ch }) : '', run: () => N.muaTiem(x.ten, x.mau) })) }; };
  N.bangTho = () => {
    const p = N.tho()[0]; if (!p) return { tit: t('tho.ten'), mo: t('tho.khong'), ds: [], rong: t('tho.rong') }; const b = bacTho(p), [m1, m2] = N.mauTho(b);
    const L = MON.filter(c => c.dai <= b).map(c => ({ c, ly: N.lyThue(c.ten), co: giaiDu(c) ? 2 : S.tui[NL[c.nguyen_lieu_chinh]] > 0 ? 1 : 0 })).sort((x, y) => !!x.ly - !!y.ly || y.co - x.co || x.c.dai - y.c.dai || (x.c.id < y.c.id ? -1 : 1));
    return { tit: t('tho.ten'), mo: t('tho.mo', { ten: p.ten, bac: b, con: Math.max(0, conDon(p)), bac_nc: S.bac }), rong: t('tho.rong'), ds: L.map(({ c, ly }) => ({ ten: c.ten, phu: t('tho.phu', { dai: c.dai, bac: b, a: tm(m1), b: tm(m2), nl: [[c.nguyen_lieu_chinh, CTC.canChinh(c)]].concat((c.nguyen_lieu_phu || []).map(i => [i, CTC.canPhu(c, i)])).map(([i, n]) => `${NL[i]} ${slTui(NL[i])}/${slMon(NL[i], n)}`).join(', ') }), nut: t('tho.nut', { gia: N.phiThue(c, b) }), off: ly, run: () => N.thue(c.ten) })) };
  };
  N.dsKho = k => N.hangKho(k).map(x => ({ ten: tenMon(x), phu: phu(x), nut: t('kho.nut', { gia: x.gia }), off: x.da ? t('kho.lay') : !x.hang ? t('kho.het') : !(x.con > 0) ? t('kho.het_suat') : diem(x.k) < x.gia ? t('kho.thieu', { gia: x.gia }) : '', run: () => N.doiKho(x.ten, x.mau, x.k) }))
    .concat(N.hangCT(k).map(x => ({ ten: t('ct.mon', { ten: x.ten }), phu: t('ct.phu', { dai: x.dai, mo: PB.moTa(x.ten, 'do') }), nut: t('kho.nut', { gia: x.gia }), off: x.biet ? t('ct.biet') : !x.du ? t('ct.cap') : diem(x.k) < x.gia ? t('kho.thieu', { gia: x.gia }) : '', run: () => N.doiCT(x.id, x.k) })));
  N.moKho = k => { k = cuaToi(k); if (k) HDC.mo(() => ({ tit: t('kho.ten', { tl: FN(k) }), mo: t('kho.mo', { ch: diem(k), suat: Math.max(0, TLV.suat(k)) }), rong: t('kho.rong'), ds: N.dsKho(k) })); };
  N.bangDg = () => ({ tit: t('dg.ten'), mo: t('dg.mo', { bac: S.bac }), rong: t('tiem.rong'), ds: ((S.npb || {}).gui || []).map(x => ({ ten: tenMon(x), phu: t('dg.gui'), nut: t('dg.nhan'), run: () => N.nhanGui() })).concat(N.daugia().map(x => { const g = Math.round(x.khoi * C.dau_gia.buoc); return [x.khoi, g, Math.round(g * C.dau_gia.buoc)].filter((v, i) => !x.ra || !i).map((v, i) => ({ ten: tenMon(x), phu: i ? '' : t('dg.phu', { dai: x.dai, nac: window.CG ? CG.nhan(PB.cua(x.ten).nac) : PB.cua(x.ten).nac, khoi: x.khoi, mo: PB.moTa(x.ten, x.mau) }), nut: t('dg.nut', { gia: v }), off: x.ra ? t('dg.da', { gia: x.ra }) : S.bac < v ? t('ly.bac', { gia: v }) : '', run: () => N.raGia(x.so, v) })); }).flat()) });
  DD_ACT.push({ k: 'mua_pb', ok: d => N.hangTiem(d).length > 0, get label() { return t('tiem.ten'); }, get tip() { return t('tiem.tip'); }, gio: 0, run: d => HDC.mo(() => N.bangTiem(d)) });   // LOI đọc lúc hiện
  DD_ACT.push({ k: 'thue_pb', ok: d => !!d && ddRe(d, /(tiem_ren|xuong_che_tac)/) && N.tho().length > 0, get label() { return t('tho.ten'); }, get tip() { return t('tho.tip'); }, gio: 0, run: () => HDC.mo(N.bangTho) });
  DD_ACT.push({ k: 'dg_pb', ok: d => !!d && ddRe(d, /(phuong_thi|dau_gia|^cho_)/), get label() { return t('dg.ten'); }, get tip() { return t('dg.tip'); }, gio: 0, run: () => HDC.mo(N.bangDg) });
  // kho: thêm vào ngăn Kho ở sơn môn và một nút ở ngăn «Trong thế lực»
  if (HDC.VIEC.kho) { const v0 = HDC.VIEC.kho; HDC.VIEC.kho = function (d) { const k = HDC.chu(d), f0 = HDC.f, r = v0.apply(this, arguments); if (k && (S.thanh_vien || {})[k] && HDC.f && HDC.f !== f0) { const f = HDC.f; HDC.mo(() => { const b = f(); return Object.assign({}, b, { ds: N.dsKho(k).concat(b.ds) }); }); } return r; }; }
  const boc = U => { const o = U && U.them && U.them.tlc; if (!o || o.npb) return; o.npb = 1; const ve0 = o.ve, gan0 = o.gan;
    o.ve = function () { const h = ve0.apply(this, arguments), k = (U.st.tlc || {}).k; return k && (S.thanh_vien || {})[k] ? h + `<p><button class="u-btn" data-npb-kho="1">${t('kho.mo_nut')}</button></p>` : h; };
    o.gan = function (nt) { gan0.apply(this, arguments); nt.querySelectorAll('[data-npb-kho]').forEach(b => { b.onclick = () => N.moKho((U.st.tlc || {}).k); }); }; };
  if (window.TLC && TLC.dangKy) { const dk0 = TLC.dangKy; TLC.dangKy = function (U) { const r = dk0.apply(this, arguments); boc(U); return r; }; boc(window.UI); }
})();
