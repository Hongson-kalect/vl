/* LAO — hành động theo chính sách của nơi, và nhà lao (the_gioi/165 C3 §3.5, bước 1.6, 2026-12-23).
   - Theo chính sách (chinh_sach.js): thuế nặng → buôn lậu ngoài cổng; cửa gắt → xin giấy thông hành, cải trang; có phe bất mãn → kiến nghị cùng dân; luật võ hiện sẵn ở nút «Ra tay» (ui/hoi_thoai.js).
   - Nhà lao: người đang bị giam (p.giam, không tính con tin p.bcoc và người bạn đang áp giải) ở MỘT chỗ trong nơi đó (LAO.noi). Thăm, chuộc, cướp ngục. NPC đã tự chuộc nhau ở bao_thu.js; ở đây thêm thăm và cướp ngục.
   - Bản ghi hành động: the_gioi/du_lieu/hanh_dong_dia_diem.json. Chữ: khoá lao.* (loi.js). NPC dùng cùng bản ghi, cùng cờ, tự cân nhắc qua CN 'lao_*'.
   - S.giay = { thế lực chủ cổng: hạn dùng (ngày) }, p.giay như vậy với NPC: cong_chan.js đọc LAO.coGiay.
   - Chưa làm: hàng cấm, thư hoà giải, vượt cấm vận (chờ 164 P3); việc gần chiến trường (154 E3). Ủng hộ người tranh ghế: su_kien_tg.js.
   Nạp sau he/chinh_sach.js. Tắt: ?lao=0. Mọi số TẠM (CF). */
(function () {
  'use strict';
  const VIECS = ['tham_tu', 'chuoc_nguoi', 'cuop_nguc', 'buon_lau', 'xin_giay', 'kien_nghi'];
  if (typeof DD_ACT !== 'undefined' && /[?&]lao=0(&|$)/.test(location.search)) DD_ACT.forEach(a => { if (VIECS.includes(a.k.slice(3))) a.ok = () => false; });
  if (!window.THI || !THI.themKhoa || !window.HDC || !window.CO || !window.CN || !window.LOI || !window.XH || !window.KB || /[?&]lao=0(&|$)/.test(location.search)) return;
  const CF = {
    heLau: 0.9, batLau: 0.2, phatLau: 0.5, thLau: 3,                 // bán lậu được giá này lần giá gốc; khả năng bị tóm (× trị an); tiền phạt theo giá hàng
    giay: 4, hanGiay: 12, giayLan: 2,                                 // giấy thông hành: giá = mấy lần phí cổng, dùng mấy tháng; NPC ước số lần còn qua = số lần đã trả × giayLan
    hcTham: 4, hcChuoc: 15, chuoc: 3, hcCuop: 20, thCuop: 15, xaoCuop: 6, gacThem: 1, thanMin: 50, thanTham: 30,   // chuoc: mấy tháng lương của người bị giam, như bao_thu.js
    kn: 1.5, knHan: 3, knHl: 4, hcKn: 2                               // kiến nghị: phe đó nặng thêm bao nhiêu khi người đứng đầu cân nhắc, trong mấy tháng
  };
  const LAO = window.LAO = { CF, dem: {} }, VIEC = HDC.VIEC, t = (k, b) => LOI.t('lao.' + k, b), dem = k => { LAO.dem[k] = (LAO.dem[k] || 0) + 1; }, idx = () => TH.idx();
  const rb = (...a) => RNG.bam(['lao'].concat(a).join('|')), L = p => CN.L(p), song = p => p && !p.vo && !p.chet && !p.dead, tuDo = p => song(p) && !((p.giam || 0) > S.ngay);
  const dd = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [], quan = p => p.tp === 'quan_lai' || p.tp === 'quan_nhan', qh = k => S.qh[k] || (S.qh[k] = { hc: 0, th: 0 });
  const he = (loai, n) => (window.CSN ? CSN.heBat(loai, n) : 1), chuNut = n => (window.CSN && CSN.co(n) ? CSN.chu(n) : SHU.hc(n) || SHU.chi(n));
  const khoaBac = v => (S.bac < v ? LOI.t('thi.khoa.bac', { bac: v }) : '');

  // bảng chọn của tệp này: mở xem không tốn gì, bấm một dòng mới tốn tinh lực của việc đó
  const gioCua = id => (DD_ACT.find(a => a.k === 'hd_' + id) || {}).gio || 0;
  const bangTra = (id, f) => { const g = gioCua(id); HDC.mo(() => { const b = f(); b.ds.forEach(m => { const r = m.run; if (!m.off && g && !TH.du(g)) m.off = t('het_luc'); m.run = () => { if (g) ddTroiGio(g); r(); }; }); return b; }); return 'sau'; };

  // ---------- nhà lao ----------
  const UU = ['nha_lao', '~nha_lao', '~chieu_nguc', 'nha_mon', '~vp:C0-01', 'nha_truong_thon', '~chap_phap', '~gioi_luat', 'dai_sanh', 'sanh_chinh', 'dien_chinh'], NHO = {};
  LAO.noi = n => { const ds = dd(n), o = NHO[n]; if (o && o.sl === ds.length) return o.id; let id = null; for (const u of UU) { const x = ds.find(d => HDC.khop(d, u)); if (x) { id = x.id; break; } } NHO[n] = { sl: ds.length, id }; return id; };
  LAO.tu = n => { const giu = S.nv && S.nv.giu ? S.nv.giu.pid : -1; return NPCS.filter(p => song(p) && p.node === n && (p.giam || 0) > S.ngay && !p.bcoc && !p.phu && p.id !== giu); };
  CO.nguon('co_tu', (x, c) => { const id = LAO.noi(c.nut); return !!id && (!c.noi || c.noi === id) && LAO.tu(c.nut).length > 0; });
  const cho = p => t('han', { so: Math.max(1, Math.ceil((p.giam - S.ngay) / 30)) }), ghiCho = p => (p.cv || '') + (p.k ? ' · ' + FACT(p.k) : '') + ' · ' + cho(p);
  const giaChuoc = LAO.giaChuoc = p => Math.max(1, Math.round((window.NHQ ? NHQ.luong(p) : 50) * CF.chuoc));
  const caiNguc = n => NPCS.filter(p => tuDo(p) && quan(p) && p.node === n && !(p.bt > 0)).sort((a, b) => (b.nac || 0) - (a.nac || 0) || a.id - b.id)[0] || null;
  // người canh ngục: quan mạnh nhất đang ở đây nếu hơn lính canh, không thì lính canh theo cỡ nơi; trị an nghiêm thì canh kĩ hơn
  LAO.canh = n => { const p = caiNguc(n), g = Math.min(18, (((CC.CF && CC.CF.gacNac) || {})[(NODE[n] || {}).tier] || 6) - 2 + (CO.co('tri_an_nghiem', { nut: n }) ? CF.gacThem : 0)); return p && (p.nac || 1) >= g ? { p, ten: p.ten, nac: p.nac } : { p: null, ten: t('linh_canh'), nac: g }; };
  LAO.tha = p => { p.giam = S.ngay; p.kh = null; };
  const traChuoc = (n, v) => { const q = caiNguc(n), k = chuNut(n); if (q) q.bac = (q.bac || 0) + v; else if (k && window.STL) STL.thu(k, v); };   // vào tay quan như bao_thu.js
  const thamRoi = p => !!THI.ng()['tham_tu:' + p.id], bang = (id, tit, mo, f) => bangTra(id, () => ({ tit: t(tit), mo: t(mo), rong: t('rong'), ds: LAO.tu(S.node).map(f) }));
  VIEC.tham_tu = () => { const g = Math.max(1, Math.round(quaGia())); return bang('tham_tu', 'tham.tit', 'tham.mo', p => ({ ten: p.ten, phu: ghiCho(p) + ' · ' + t('ton', { bac: g }), nut: t('tham.nut'), off: thamRoi(p) ? t('tham.roi') : khoaBac(g), run: () => { S.bac -= g; THI.ng()['tham_tu:' + p.id] = 1; p.nhin = 0; TP.tang(p, CF.hcTham, 'giup'); if (window.TCG && TCG.themQuen) TCG.themQuen(p.id, 'chuyen'); dem('nc_tham'); log(t('tham.xong', { ten: p.ten, bac: g }), 'g'); } })); };
  VIEC.chuoc_nguoi = () => bang('chuoc_nguoi', 'chuoc.tit', 'chuoc.mo', p => { const g = giaChuoc(p); return { ten: p.ten, phu: ghiCho(p) + ' · ' + t('ton', { bac: g }), nut: t('chuoc.nut'), off: khoaBac(g), run: () => { S.bac -= g; traChuoc(S.node, g); LAO.tha(p); TP.tang(p, CF.hcChuoc, 'giup'); if (window.DV && DV.viec) DV.viec('chuoc_nguoi', t('chuoc.viec', { ten: p.ten })); dem('nc_chuoc'); log(t('chuoc.xong', { ten: p.ten, bac: g }), 'g'); } }; });
  VIEC.cuop_nguc = () => { const k = chuNut(S.node); return bangTra('cuop_nguc', () => ({ tit: t('cuop.tit'), mo: t('cuop.mo', { canh: LAO.canh(S.node).ten, so: LAO.canh(S.node).nac, the_luc: k ? FACT(k) : NODE[S.node].ten }), rong: t('rong'), ds: LAO.tu(S.node).map(p => ({ ten: p.ten, phu: ghiCho(p), nut: t('cuop.nut'), dong: true, off: THI.da('cuop_nguc') ? LOI.t('thi.khoa.thang') : S.hp < mx('khi_huyet') * 0.5 ? LOI.t('thi.khoa.mau') : '', run: () => cuop(p) })) })); };
  const cuop = p => {
    const n = S.node, c = LAO.canh(n), k = chuNut(n), an = S.tag.includes('an_than'), vb = S.vua_bat; THI.ghi('cuop_nguc'); dem('nc_cuop');
    const r = battle('vua', c.ten, c.nac, { theLuc: k, npc: c.p ? c.p.id : null, tienCong: true }); if (S.chet) return;
    if (r && r.win) { LAO.tha(p); if (c.p) c.p.bt = Math.max(c.p.bt || 0, 3); TP.tang(p, CF.hcCuop, 'giup'); THI.xao(n, CF.xaoCuop); if (!an) { if (k) qh(k).th += CF.thCuop; if (typeof themViec === 'function') themViec({ ma: 'cuop_nguc', mo_ta: t('cuop.viec', { ten: p.ten, noi: NODE[n].ten }), cuc: 'tan_nhan', k, ten_ev: '' }); } dem('nc_cuop_duoc'); log(t(an ? 'cuop.xong_an' : 'cuop.xong', { ten: p.ten, the_luc: k ? FACT(k) : NODE[n].ten, th: CF.thCuop }), 'g'); return; }
    if (S.vua_bat === vb && window.VD && VD.bat && k) VD.bat(c.p || { ten: c.ten, cv: t('linh_canh'), k }, k);   // thua thì vào ngục luôn, trừ khi trận đã tự kết thúc bằng bắt giam
  };

  // ---------- buôn lậu ngoài cổng ----------
  const pLau = n => Math.min(0.9, CF.batLau * he('trom', n));
  LAO.pLau = pLau;
  VIEC.buon_lau = () => { const n = S.node, r = THI.sap(CF.heLau), v = r.reduce((s, x) => s + x[1] * x[2], 0), k = chuNut(n); if (!v) return; THI.ghi('buon_lau'); r.forEach(([x, so]) => themVat(x, -so)); dem('nc_lau');
    if (rb('lau', n, idx()) < pLau(n)) { const ph = Math.min(S.bac, Math.round(v * CF.phatLau)); S.bac -= ph; if (k) { if (window.STL) STL.thu(k, ph); if (!S.tag.includes('an_than')) qh(k).th += CF.thLau; } dem('nc_lau_bat'); return log(t('lau.bat', { bac: ph, th: S.tag.includes('an_than') ? 0 : CF.thLau }), 'b'); }
    S.bac += v; if (SH.themLai) SH.themLai(v); log(t('lau.xong', { so: r.reduce((s, x) => s + x[1], 0), bac: v }), 'g'); };

  // ---------- giấy thông hành ----------
  LAO.coGiay = (ai, k) => !!k && !!ai.giay && (ai.giay[k] || 0) > S.ngay;
  LAO.capGiay = (ai, k) => { (ai.giay || (ai.giay = {}))[k] = S.ngay + 30 * CF.hanGiay; };
  const cong = () => (window.CC ? CC.congNut(S.node) : null), giaGiay = () => { const g = cong(); return g ? CC.phiCong(g) * CF.giay * (baoLanh(S, g.k) === false ? TP.CF.toi.giay : 1) : 0; };
  // tội tịch mua giấy (183 §3.4): cần một người của thế lực chủ cổng bảo lãnh, không thì giá gấp nhiều lần. null = không cần, false = không ai, không thì người bảo lãnh
  const baoLanh = LAO.baoLanh = (ai, k) => { if (!(window.TP && TP.toi && TP.toi(ai))) return null;
    return NPCS.find(q => q !== ai && song(q) && q.k === k && q.tp !== 'toi_dan' && (ai === S ? (q.tq || 0) >= TP.CF.toi.baoLanhTang : (((S.bond || {})[q.id + '>' + ai.id] || {}).a || 0) >= TP.CF.toi.baoLanhA)) || false; };
  VIEC.xin_giay = () => { const g = cong(), v = giaGiay(); if (!g) return; const bl = baoLanh(S, g.k); S.bac -= v; if (window.STL) STL.thu(g.k, v); LAO.capGiay(S, g.k); dem('nc_giay'); if (bl) log(t('giay.bao_lanh', { ai: bl.ten }), 'm'); else if (bl === false) log(t('giay.tu_lo', { so: TP.CF.toi.giay }), 'm'); log(t('giay.xong', { the_luc: FACT(g.k), bac: v, so: CF.hanGiay }), 'g'); };
  // NPC đang phải nộp phí ở cổng gắt: mua giấy hay trả từng lần. f = phí một lần. Trả true nếu đã mua (khỏi trả phí lần này)
  CN.dangKyHD('lao_giay', { nhu: 'qua_cong', loi: ['lay_duoc'], hai: ['giu_tien'] });
  LAO.npcGiay = (p, g, f) => { const q = p.gl || (p.gl = {}), so = q[g.k] = (q[g.k] || 0) + 1, v = f * CF.giay * (baoLanh(p, g.k) === false ? TP.CF.toi.giay : 1); if (so < 2 || (p.bac || 0) < v + (window.GC ? GC.giu(p) : 0)) return false; if (!(CN.xet(p, 'lao_giay', { g: f * so * CF.giayLan, so: v, khoa: 'giay' + idx() }).diem > 0)) return false; p.bac -= v; if (window.STL) STL.thu(g.k, v); LAO.capGiay(p, g.k); delete q[g.k]; dem('npc_giay'); return true; };

  // ---------- kiến nghị ----------
  const oan = n => (window.CSN && CSN.co(n) ? CSN.phe(n).filter(x => x.hl < CSN.CF.batMan) : []);
  CO.nguon('phe_oan', (x, c) => oan(c.nut).length > 0);
  const daKn = n => { const o = S.tgx && S.tgx.cs && S.tgx.cs[n]; return !!(o && o.kn && idx() - o.kn.t < CF.knHan); };
  LAO.kienNghi = (n, x) => { const o = CSN.tao(n), i = CSN.phe(n).indexOf(x); o.kn = { t: idx(), i }; x.hl = Math.min(100, x.hl + CF.knHl); };
  LAO.nangPhe = (o, i) => (o.kn && o.kn.i === i && idx() - o.kn.t <= CF.knHan ? CF.kn : 0);   // chinh_sach.js cộng vào sức nặng của phe
  VIEC.kien_nghi = () => bangTra('kien_nghi', () => ({ tit: t('kn.tit'), mo: t('kn.mo'), rong: t('kn.rong'), ds: oan(S.node).map(x => ({ ten: CSN.tenPhe(x), phu: t('kn.vi', { ds: CSN.vi(S.node, x).map(th => CSN.chuThanh(th, CSN.v(S.node, th))).join(', ') || t('kn.chuyen_khac') }), nut: t('kn.nut'), off: daKn(S.node) ? t('kn.roi') : '', dong: true, run: () => { const p = CSN.dau(S.node), tot = p && CN.tg(p, 'nhan_tu', 'chinh_truc') >= CN.tg(p, 'tan_bao', 'khinh_nguoi'); LAO.kienNghi(S.node, x); if (p) p.hc = (p.hc || 0) + (tot ? CF.hcKn : -CF.hcKn); dem('nc_kn'); log(t(tot ? 'kn.xong' : 'kn.xong_ghet', { phe: CSN.tenPhe(x), ten: p ? p.ten : NODE[S.node].ten }), tot ? 'g' : 'm'); } })) }));

  // ---------- khoá, nhãn ----------
  const mot = k => (THI.da(k) ? LOI.t('thi.khoa.thang') : '');
  THI.themKhoa('buon_lau', () => mot('buon_lau') || (THI.sap(CF.heLau).length ? '' : LOI.t('thi.sap.trong')), () => THI.sap(CF.heLau).reduce((s, x) => s + x[1] * x[2], 0));
  THI.themKhoa('xin_giay', () => { const g = cong(); if (!g) return t('giay.khong_cong'); if (LAO.coGiay(S, g.k)) return t('giay.con', { so: Math.ceil((S.giay[g.k] - S.ngay) / 30) }); return CC.lyDo(g, 'ra').some(x => x === 'truy_na' || x === 'thu_han') ? t('giay.thu') : khoaBac(giaGiay()); }, giaGiay);
  THI.themKhoa('kien_nghi', () => (!ddQuen() ? t('kn.quen') : daKn(S.node) ? t('kn.roi') : ''));

  // ---------- NPC ----------
  const H = CN.dangKyHD, nh = c => L(c.a) * 0.03, V = THI.npcV, bd = (a, b) => (S.bond || {})[a.id + '>' + b.id], T = p => (window.GC ? GC.T(GC.dai(p.nac || 1)) : L(p));
  H('lao_buon_lau', { nhu: 'tinh_hinh', loi: ['lay_duoc'], hai: ['viec_nguy'], nhieu: nh });
  H('lao_tham', { nhu: 'tinh_hinh', loi: ['gan_bo'], hai: ['giu_tien'], nhieu: nh });
  H('lao_cuop', { nhu: 'tinh_hinh', loi: ['gan_bo'], hai: ['viec_nguy', 'phep_nuoc'], nhieu: nh });
  H('lao_kien_nghi', { nhu: 'tinh_hinh', loi: ['viec_nghia'], hai: ['ket_thu'], nhieu: nh });
  const than = (p, n, min) => { let m = null, a = min; for (const q of LAO.tu(n)) { const b = bd(p, q); if (b && b.a >= a && (b.h || 0) < 30) { a = b.a + 1e-9; m = q; } } return m && { q: m, a }; };
  V.buon_lau = (p, n) => { const r = KB.duNpc(p, CF.heLau); if (!r.length) return null; const v = r.reduce((s, x) => s + x.g, 0), q = pLau(n), ph = v * CF.phatLau;
    return { hd: 'lao_buon_lau', ctx: { g: v - v * KTE.CF.thuMua / CF.heLau, nguy: q * (v + ph) }, lam: () => { const b = KB.banNpc(p, CF.heLau); if (!b) return; if (rb('nlau', p.id, idx()) < q) { const m = Math.min(p.bac, b + Math.round(ph)), k = chuNut(n); p.bac -= m; if (k && window.STL) STL.thu(k, m); dem('npc_lau_bat'); } } }; };   // g: phần hơn so với bán ở chợ
  V.tham_tu = (p, n) => { const x = than(p, n, CF.thanTham), g = x && Math.max(1, Math.round(L(p) * 0.05)); if (!x || (p.bac || 0) < L(p) + g) return null; return { hd: 'lao_tham', ctx: { x: x.a / 200, so: g }, lam: () => { p.bac -= g; x.q.bac = (x.q.bac || 0) + g; SK.than(x.q, p, 3); } }; };
  LAO.pCuop = (p, n) => { const c = LAO.canh(n), a = p.nac || 1, b = c.nac; return { c, p: window.ATG && p !== S ? ATG.p(p, c.p || { nac: b }) : a * a / (a * a + b * b) }; };
  V.cuop_nguc = (p, n) => { if (quan(p) || p.viecThang === idx() || p.kbT === idx()) return null; const x = than(p, n, CF.thanMin); if (!x || (p.bac || 0) >= giaChuoc(x.q)) return null;   // đủ bạc thì chuộc (bao_thu.js)
    const { c, p: w } = LAO.pCuop(p, n); if (c.p === p) return null; return { hd: 'lao_cuop', ctx: { x: x.a / 50 * w, nguy: T(p) * (1 - w) * 0.6, luat: 0.4 * he('trom', n) }, lam: () => { p.viecThang = idx(); if (rb('ncuop', p.id, idx()) < w) { LAO.tha(x.q); SK.than(x.q, p, 15); THI.xao(n, CF.xaoCuop); dem('npc_cuop_duoc'); if (window.SU) SU.ghi('giai_cuu', p, x.q, n, {}); if (XH.ghi) XH.ghi(t('npc_cuop', { ten: p.ten, tu: x.q.ten, noi: NODE[n].ten }), n); } else { p.bt = Math.max(p.bt || 0, 3); XH.bat(p, 'muu', n, 1.5); } } }; };
  V.kien_nghi = (p, n) => { const o = S.tgx && S.tgx.cs && S.tgx.cs[n]; if (!o || daKn(n) || p.id === o.dau) return null; const x = oan(n).filter(x => (x.p != null ? x.p === p.id : x.k ? x.k === p.k : !p.k || p.cv === 'Dân làng')).sort((a, b) => a.hl - b.hl)[0]; if (!x) return null; const d = CSN.dau(n);
    return { hd: 'lao_kien_nghi', ctx: { nghia: L(p) * 0.3, thu: L(p) * 0.35 * (d ? CN.tg(d, 'tan_bao', 'mo_cuong') : 0) + L(p) * 0.12 }, lam: () => LAO.kienNghi(n, x) }; };

  // mô phỏng lúc túng: thêm buôn lậu
  if (KB.cachNg) { const c0 = KB.cachNg; KB.cachNg = function () { const r = c0.apply(this, arguments), a = DD_ACT.find(a => a.k === 'hd_buon_lau'), x = a && dd(S.node).find(x => (typeof ddMo !== 'function' || ddMo(x)) && a.ok(x)); if (!x || TH.off(a, x)) return r; const v = THI.sap(CF.heLau).reduce((s, x) => s + x[1] * x[2], 0), q = pLau(S.node);
    r.push({ id: 'buon_lau', hd: 'lao_buon_lau', ctx: { g: v * (1 - q), nguy: q * v * CF.phatLau }, lam: () => { S.dd = x.id; const b = S.bac; a.run(x); if (!S.chet) ddTroiGio(a.gio || 0); return t('mp.buon_lau', { bac: S.bac - b }); } }); return r; }; }
})();
