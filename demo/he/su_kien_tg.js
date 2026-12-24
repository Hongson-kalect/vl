/* SKT — khung sự kiện sinh từ trạng thái thế giới (the_gioi/154 E1, bước 3.2, 2026-12-23). Dữ liệu mẫu: the_gioi/du_lieu/su_kien_ap_luc.json. Chữ: khoá skt.* (loi.js). Tắt: ?skt=0. Mọi số TẠM.
   - Một lịch chung S.sktg.lich: bí cảnh BC-01 (nguồn «lich», bi_canh.js) và sự kiện áp lực (nguồn «ap_luc»), cùng được chụp / khôi phục. Thêm ở đây:
     S.sktg.dh = { khoá: điểm đồng hồ } · nghi = { khoá: tháng hết hồi chờ } · mat = { thế lực: [tháng mất người đứng đầu, id sự kiện, độ sâu chuỗi, id sổ sự] } · nam = [năm, { mẫu: số }] · so = số thứ tự
     Khoá: 'tl:<thế lực>' hoặc 'nut:<nút>'. Sự kiện: { id, mau, nguon, chu, node, pha, t0, tp, sau, tham: { id NPC | 'nc': vai }, … }.
   - Mỗi tháng: chuyển pha các sự kiện đang sống → tính đồng hồ từ S.tgx → vượt ngưỡng thì gieo (nơi căng nhất trước, có trần cùng lúc, trần năm, hồi chờ theo chủ thể, trần độ sâu chuỗi).
   - BD-02 người đứng đầu chết → phát tang → làm lễ → tranh ghế (ghế vẫn do tranh_chuc.js xét; ở đây người trong thế lực chọn người ủng hộ, cộng uy tín).
     BD-03 thiếu tiền lâu, đoàn kết thấp, ghế đầu bỏ trống → chia phe → phân thắng thua; người chán thì bỏ đi. Tối đa bị thương, không chết.
     BD-04 đói, thuế nặng, loạn → dân dời sang nơi kề đỡ khổ hơn, đi qua DS.diDan (dan_so.js), cơ chế di dân duy nhất.
   - NPC tự cân nhắc qua CN: 'sk_vieng', 'sk_ung_ho', 'sk_theo_phe', 'sk_bo_di', 'sk_doi_nha'. Xác suất chỉ dùng cho kết quả tranh phe, thương tích.
   Nạp sau he/binh_canh_cp.js. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.su_kien_ap_luc;
  const VIECS = ['vieng_tang', 'ung_ho_ghe', 'chuyen_noi_loan', 'giup_dan_di'];
  if (!D || !window.BC || !window.THI || !THI.themKhoa || !window.TLQY || !window.STL || !window.DS || !DS.diDan || !window.CO || !window.CN || !window.LOI || !window.HDC || !window.KT || !window.XH || !window.QH || /[?&]skt=0(&|$)/.test(location.search)) {
    if (typeof DD_ACT !== 'undefined') DD_ACT.forEach(a => { if (VIECS.includes(a.k.slice(3))) a.ok = () => false; });
    return;
  }
  const CF = {
    dkMat: 10, dkLe: 8, dkTrong: 3, dkCo: 5, dkXong: 50, tyLoan: 0.1, bacLoan: 0.1, xaoLoan: 10, xaoDi: 2,   // đoàn kết mất khi người đứng đầu chết, lấy lại theo phần người về dự, mất mỗi tháng trống ghế, được khi có người mới; sau nội loạn
    utUng: 3, utNc: 6, ungVien: 3,                                                                       // uy tín mỗi người ủng hộ cộng cho người mình chọn
    phung: 0.1, quyen: 0.3, xaHop: 8, khach: 0.05,                                                       // tiền phúng, nghĩa vụ người cùng thế lực (× mức sống); quan hệ thế lực của khách
    choLoan: 0.6, thuong: 0.35, btLoan: 2,                                                               // giá trị một chỗ trong thế lực (× mức sống); khả năng bị thương của bên thua
    di: 0.02, keoAn: 40, chenh: 1, doiNha: 0.6, nho: 12,                                                 // phần dân đi mỗi tháng (155 §3.7: trần 2 %); nơi đến an ninh ít nhất; đỡ khổ hơn ít nhất ngần này điểm
    ncPhung: 0.15, ncGao: 1.5, hcVieng: 3, hcUng: 4, hcPhe: 8, hcHoa: 5, hcDan: 3, hoa: 0.3
  };
  const SKT = window.SKT = { CF, D, dem: {}, NGOAI: {} /* mẫu ở tệp khác: { dongHo(tinh), gieo(u), buoc(e, tháng, hết pha) }, xem thu_hoan.js */ }, MAU = D.mau, idx = () => TH.idx(), dem = (k, n) => { SKT.dem[k] = (SKT.dem[k] || 0) + (n || 1); };
  const t = (k, b) => LOI.t('skt.' + k, b), rb = (...a) => RNG.bam(['skt'].concat(a).join('|')), L = p => CN.L(p), kep = CN.kep;
  const ten = k => (typeof FACT === 'function' && FACT(k)) || k, tenNut = n => (NODE[n] || {}).ten || n, ngam = () => !!(window.TG && TG.ngam);
  const song = p => p && !p.chet && !p.dead && !p.vo, ranh = p => song(p) && !((p.giam || 0) > S.ngay);
  const bd = (a, b) => (S.bond || {})[a.id + '>' + b.id] || { a: 0, h: 0 };
  const o = () => { const s = BC.dam(); if (!s.dh) { s.dh = {}; s.nghi = {}; s.mat = {}; s.nam = [0, {}]; s.so = 0; } return s; };
  SKT.ds = () => ((S.sktg && S.sktg.lich) || []).filter(e => e.nguon === 'ap_luc');
  SKT.song = () => SKT.ds().filter(e => e.pha !== 'het');
  SKT.o = (n, mau) => SKT.song().find(e => (e.node === n || !!e.vung && e.vung.includes(n)) && (!mau || e.mau === mau)) || null;
  const nguoi = k => NPCS.filter(p => song(p) && p.k === k), bac = p => (DATA.chuc_vu[p.k] || []).indexOf(p.cv);
  const dauCua = k => nguoi(k).filter(p => TLQ.dau(p)).sort((a, b) => (b.nac || 0) - (a.nac || 0) || a.id - b.id)[0] || null;
  // nơi của thế lực: trong các cứ điểm của họ, nơi đông người của họ nhất
  const nhaCua = SKT.nha = k => { const c = DS.coSo(k, DS.cuDiem().cu), ds = [...new Set(c.nha.concat(Object.keys(c.o)))].filter(n => NODE[n]), so = {}; nguoi(k).forEach(p => { const n = p.nha || p.node; so[n] = (so[n] || 0) + 1; }); return ds.sort((a, b) => (so[b] || 0) - (so[a] || 0))[0] || null; };
  const doiDk = (k, v) => { const s = STL.so(k); s.dk = Math.max(0, Math.min(100, s.dk + v)); };
  const datCv = (p, cv) => { p.cv = cv; if (window.TCG && TCG.thanPhan) p.tp = TCG.thanPhan({ cv, k: p.k, vo: p.vo }); };
  const xao = (n, v) => THI.xao(n, v);

  // ---------- ngân sách, gieo ----------
  const conCho = (mau, chu) => {
    const s = o(), i = idx(), nam = Math.floor(i / 12), M = MAU[mau]; if (s.nam[0] !== nam) s.nam = [nam, {}];
    const c = s.nam[1], tong = Object.values(c).reduce((a, b) => a + b, 0);
    return SKT.song().filter(e => e.mau === mau).length < M.tran.cung && (c[mau] || 0) < M.tran.nam && tong < D.tran_nam && !((s.nghi[chu] || 0) > i) && !SKT.song().some(e => e.chu === chu);
  };
  const gieo = (mau, chu, node, sau, them) => {
    const s = o(), e = Object.assign({ id: 'AL' + (++s.so), mau, nguon: 'ap_luc', chu, node, pha: 'chuan_bi', t0: idx(), tp: idx(), sau, tham: {} }, them);
    s.lich.push(e); s.nam[1][mau] = (s.nam[1][mau] || 0) + 1; if (MAU[mau].hoi_cho) s.nghi[chu] = idx() + MAU[mau].hoi_cho; dem('gieo_' + mau); return e;
  };
  const cua = e => (e.chu.startsWith('tl:') ? e.chu.slice(3) : null);
  const biet = e => (e.node === S.node) || !!(e.vung && e.vung.includes(S.node)) || !!(cua(e) && S.thanh_vien && S.thanh_vien[cua(e)]);
  const bao = (e, k, b, lop, t_) => { if (!ngam() && biet(e) && typeof log === 'function') log((t_ || t)(k, b), lop || 'm'); };
  // tin lan theo người (tin_lan.js); người của thế lực đó biết ngay. Người chơi có mặt thì nghe «tận mắt» (TL.nghe tự ghi nhật ký); là người trong thế lực mà ở xa thì được báo bằng dòng của khung, khỏi nghe lại lần nữa
  const tin = (e, k, b, t_) => { const c = cua(e), xa = biet(e) && e.node !== S.node; TL.tao({ id: 'sk_' + e.id + '_' + k.split('.').pop(), t: (t_ || t)(k, b), node: e.node, nong: 0.1, loai: 'su_kien', ref: e.id, biet: c ? nguoi(c).map(p => p.id) : [], ncBiet: xa }); if (xa && !ngam()) log((t_ || t)(k, b), 'a'); };
  const sangPha = (e, pha) => { e.pha = pha; e.tp = idx(); };
  const xong = (e, ket) => { sangPha(e, 'het'); e.ket = ket; dem(e.mau + '_' + ket); };
  Object.assign(SKT, { conCho, gieo, bao, tin, sangPha, xong });
  const bienTL = e => ({ the_luc: ten(cua(e)), noi: tenNut(e.node) });

  // ---------- cân nhắc của NPC ----------
  CN.dangKyYT('sk_theo', { tinh: c => c.theo || 0, nhay: { tang: ['trong_nghia', 'hu_vinh'], giam: ['nhan_nai'] }, ghi: 'muốn người mình tin đứng đầu' });
  CN.dangKyYT('sk_mat_cho', { tinh: c => c.mat || 0, nhay: { tang: ['trong_nghia', 'tham'], giam: ['phong_tung', 'mo_cuong'] }, ghi: 'mất chỗ trong thế lực, mang tiếng bỏ đi' });
  const H = CN.dangKyHD, nh = c => L(c.a) * 0.05;
  H('sk_vieng', { nhu: 'su_kien', loi: ['viec_nghia'], hai: ['do_duong', 'giu_tien'], nhieu: nh });
  H('sk_ung_ho', { nhu: 'su_kien', loi: ['sk_theo'], hai: ['ngai_danh'], nhieu: nh });
  H('sk_theo_phe', { nhu: 'su_kien', loi: ['sk_theo'], hai: ['viec_nguy'], nhieu: nh });
  H('sk_bo_di', { nhu: 'su_kien', loi: ['an_toan'], hai: ['sk_mat_cho'], nhieu: nh });
  H('sk_doi_nha', { nhu: 'su_kien', loi: ['an_toan'], hai: ['do_duong'], nhieu: nh });
  // mức tin một người: thân, thù, uy tín, chênh cảnh giới
  const tinAi = (p, q) => { const x = bd(p, q); return L(p) * Math.max(0, 0.15 + (x.a - x.h) / 100 + 0.2 * (q.ut || 0) / 100 + 0.03 * ((q.nac || 1) - (p.nac || 1))); };

  // ---------- BD-02: tang lễ → tranh ghế ----------
  SKT.mat = (p, k) => {
    const s = o(), node = nhaCua(k); if (!node) return null; const cu = s.mat[k], sau = cu ? cu[2] : 1;
    s.mat[k] = [idx(), null, sau, null]; doiDk(k, -CF.dkMat); dem('mat_dau');
    if (!conCho('BD-02', 'tl:' + k)) return null;
    const e = gieo('BD-02', 'tl:' + k, node, sau, { nguoi: p.id }), su = window.SU && SU.ghi('tang_le', p, null, node, {}); s.mat[k][1] = e.id; if (su) s.mat[k][3] = su.id;
    tin(e, 'tin.tang', Object.assign(bienTL(e), { ten: p.ten }));
    return e;
  };
  // ai đi viếng: người đã nghe tin; đi bằng chuyến đi thật (di_chuyen.js)
  const moiVieng = e => {
    const k = cua(e), X = NPCS[e.nguoi], id = 'sk_' + e.id + '_tang', i = idx();
    for (const p of NPCS) {
      if (!ranh(p) || e.tham[p.id] || p.bt > 0 || !TL.biet(id, p.id) || (p.di && p.di.ly !== 've')) continue;
      const x = X ? bd(p, X) : { a: 0, h: 0 }, minh = p.k === k; if (!minh && x.a < 30) continue;   // không quen, không cùng thế lực thì chẳng có gì để viếng
      const xa = p.node !== e.node, d = xa ? TL.hop(p.node, e.node, CF.xaHop) : 0; if (d === Infinity) continue;
      const so = Math.min(p.bac || 0, Math.round(L(p) * CF.phung));
      if (!(CN.xet(p, 'sk_vieng', { khoa: e.id, nghia: L(p) * ((minh ? CF.quyen : 0) + Math.max(0, x.a - x.h) / 150), do: xa ? L(p) * Math.min(DS.km(p.node, e.node), 3000) / 4000 : 0, so }).diem > 0)) continue;
      e.tham[p.id] = 'khach'; if (xa) { p.di = { den: e.node, ly: 'vieng', pha: 'di', t0: i }; if (DCH.dem) DCH.dem.vieng = (DCH.dem.vieng || 0) + 1; } dem('npc_di_vieng');
    }
  };
  const xongLe = e => {
    const k = cua(e), den = Object.keys(e.tham).filter(id => id !== 'nc').map(id => NPCS[id]).filter(p => song(p) && (p.node === e.node || (p.di && p.di.ly === 'vieng' && p.di.pha === 'o' && p.di.den === e.node))), minh = den.filter(p => p.k === k), tat = nguoi(k).length;
    let quy = 0; den.forEach(p => { const v = Math.min(p.bac || 0, Math.round(L(p) * CF.phung)); p.bac = (p.bac || 0) - v; quy += v; }); STL.thu(k, quy);
    doiDk(k, Math.round(CF.dkLe * Math.min(1, (minh.length + (e.tham.nc ? 1 : 0)) / Math.max(1, tat))));
    new Set(den.filter(p => p.k && p.k !== k).map(p => p.k)).forEach(g => TLQ.doi(k, g, CF.khach));
    dem('npc_vieng', den.length); e.khach = den.length; bao(e, 'tang.xong', Object.assign(bienTL(e), { so: den.length }));
  };
  SKT.ungVien = k => { const n = (DATA.chuc_vu[k] || []).length; return nguoi(k).filter(p => ranh(p) && bac(p) > 0).sort((a, b) => (bac(a) - bac(b)) || ((b.ut || 0) - (a.ut || 0)) || (XH.sm(b) - XH.sm(a)) || a.id - b.id).slice(0, n ? CF.ungVien : 0); };
  const ungHo = e => {
    const k = cua(e), uv = SKT.ungVien(k); if (uv.length < 2) return;
    for (const p of nguoi(k)) {
      if (!ranh(p) || uv.includes(p)) continue;
      const ds = uv.map(q => ({ id: q.id, diem: CN.xet(p, 'sk_ung_ho', { khoa: e.id + q.id, theo: tinAi(p, q), ngai: L(p) * 0.2 }).diem })), c = CN.chon(ds);
      if (c && c.diem > 0) { const q = NPCS[c.id]; q.ut = Math.min(100, (q.ut || 0) + CF.utUng); e.tham[p.id] = c.id; dem('npc_ung_ho'); }
    }
  };

  // ---------- BD-03: nội loạn ----------
  // hai phe: người đứng đầu (hoặc người được nể nhất khi ghế trống) và kẻ chống lại đáng kể nhất
  const chiaPhe = e => {
    const k = cua(e), s = STL.so(k), ds = nguoi(k).filter(ranh), dau = dauCua(k); e.tham = e.tham.nc ? { nc: e.tham.nc } : {}; delete e.A; delete e.B; if (!ds.length) return;
    const manh = ds.slice().sort((a, b) => ((b.ut || 0) + XH.sm(b) / 50) - ((a.ut || 0) + XH.sm(a) / 50) || a.id - b.id), A = dau && ranh(dau) ? dau : manh[0]; e.A = A.id; e.coDau = dau ? 1 : 0;
    const khon = (s.am > 0 ? 0.4 : 0) + (100 - s.dk) / 200;
    const muonChong = p => { const x = bd(p, A); return CN.xet(p, 'sk_theo_phe', { khoa: e.id + 'c', theo: L(p) * (khon + (dau ? 0 : 0.4) + 0.5 * CN.tg(p, 'hieu_thang', 'tham', 'mo_cuong') + (x.h - x.a) / 100), nguy: L(p) * 0.5 * XH.sm(A) / (XH.sm(A) + XH.sm(p)) }).diem; };
    const B = ds.filter(p => p !== A).map(p => ({ p, d: muonChong(p) })).filter(x => x.d > 0).sort((a, b) => b.d - a.d || a.p.id - b.p.id)[0]; if (B) e.B = B.p.id;
    for (const p of ds) {
      if (p.id === e.A) { e.tham[p.id] = 'A'; continue; } if (p.id === e.B) { e.tham[p.id] = 'B'; continue; }
      const x = bd(p, A), ban = [{ id: 'ngoai', diem: 0 }, { id: 'bo', diem: CN.xet(p, 'sk_bo_di', { khoa: e.id, gia: L(p) * (khon + Math.max(0, x.h - x.a) / 100), mat: L(p) * CF.choLoan }).diem }];
      if (B) [['A', A], ['B', B.p]].forEach(([v, q]) => ban.push({ id: v, diem: CN.xet(p, 'sk_theo_phe', { khoa: e.id + v, theo: tinAi(p, q) + (v === 'B' ? L(p) * khon * 0.3 : dau ? L(p) * 0.15 : 0), nguy: L(p) * 0.3 }).diem }));
      e.tham[p.id] = CN.chon(ban).id;
    }
    Object.values(e.tham).forEach(v => dem('npc_phe_' + v));
  };
  SKT.phe = e => { const r = { A: [], B: [], ngoai: [], bo: [] }; for (const id in e.tham) if (id !== 'nc' && r[e.tham[id]] && song(NPCS[id]) && NPCS[id].k === cua(e)) r[e.tham[id]].push(NPCS[id]); return r; };
  const lucNc = () => (window.NV ? NV.boi(S.nac) : S.nac);
  SKT.lucPhe = (e, v) => SKT.phe(e)[v].reduce((a, p) => a + (p.bt > 0 ? 0.5 : 1) * XH.sm(p), 0) + (e.tham.nc === v ? lucNc() : 0);
  // khả năng phe A thắng; người chơi đứng phe nào thì góp sức theo nấc như cũ (ai_thang.js; ?atg=0: a² / (a² + b²))
  SKT.pPhe = e => { const v = z => ATG.gop(SKT.phe(e)[z].map(ATG.suc).concat(e.tham.nc === z ? [ATG.sucNguoi(lucNc())] : [])), a = SKT.lucPhe(e, 'A'), b = SKT.lucPhe(e, 'B'); return window.ATG ? ATG.pSo(v('A'), v('B')) : a * a / (a * a + b * b); };
  const roiDi = p => { p.k = null; p.ut = 0; datCv(p, 'Dân làng'); dem('npc_bo_di'); };
  const xongLoan = (e, hoa) => {
    const k = cua(e), s = STL.so(k), P = SKT.phe(e), A = NPCS[e.A], B = NPCS[e.B], cu = o().mat[k], su = cu && cu[3]; let ket = 'tan', W = null, thua = null;
    const motMinh = Object.keys(e.tham).filter(id => id !== 'nc').length < 2;   // còn một người thì không có gì để đánh nhau
    if (hoa) ket = 'hoa';
    else if (P.B.length && P.A.length && song(A) && song(B)) {
      const thangA = rb(e.id, 'thang') < SKT.pPhe(e); W = thangA ? A : B; thua = thangA ? B : A; ket = thangA ? 'giu' : 'lat'; e.thang = thangA ? 'A' : 'B';
      P[thangA ? 'B' : 'A'].forEach(p => { if (rb(e.id, 'bt', p.id) < CF.thuong) { p.bt = Math.max(p.bt || 0, CF.btLoan); dem('npc_thuong'); } const q = QH.cap(p, W); q.h = Math.min(100, (q.h || 0) + 15); });
      if (window.SU) SU.ghi('noi_loan', W, thua, e.node, su ? { nguon: su } : {});
      roiDi(thua);
    } else if (!e.coDau && song(A)) { W = A; ket = 'gom'; }   // không ai tranh: người được nể nhất đứng ra gom người
    if (!hoa) P.bo.forEach(roiDi);
    const LCV = DATA.chuc_vu[k] || []; if (W && LCV.length && !TLQ.dau(W)) { datCv(W, LCV[0]); W.ut = 0; delete o().mat[k]; dem('len_dau'); }
    s.dk = Math.max(s.dk, CF.dkXong); if (!hoa && !motMinh) { s.ty = +Math.max(STL.CF.tyMin, s.ty - CF.tyLoan).toFixed(3); s.bac = Math.max(0, Math.round(s.bac * (1 - CF.bacLoan))); xao(e.node, CF.xaoLoan); }
    const bien = Object.assign(bienTL(e), { thang: W ? W.ten : '', thua: thua ? thua.ten : '', so: hoa ? 0 : P.bo.length }), c = hoa ? 'hoa' : thua ? 'phan' : W ? 'gom' : 'tan';
    tin(e, 'tin.loan_' + c, bien);
    if (thua && e.tham.nc && e.tham.nc !== 'ngoai') { const thg = e.tham.nc === e.thang, q = S.qh[k] || (S.qh[k] = { hc: 0, th: 0 }); if (thg) { q.hc += CF.hcPhe; W.hc = (W.hc || 0) + CF.hcPhe; } else { q.th += CF.hcPhe; if (window.TT) TT.nang(t('loan.ly_thuong')); } if (!ngam()) log(t(thg ? 'loan.nc_thang' : 'loan.nc_thua', bien), thg ? 'g' : 'b'); }
    xong(e, ket);
  };

  // ---------- BD-04: dân bỏ đi ----------
  // mức khổ của một nơi, theo điểm đồng hồ
  SKT.kho = n => { const c = x => CO.co(x, { nut: n }), d = MAU['BD-04'].dong_ho; return (c('doi_kem') ? d.doi : 0) + (c('thue_nang') ? d.thue : 0) + (c('hon_loan') ? d.loan : c('bat_on') ? d.bat_on : 0) + (c('ngheo') ? d.ngheo : 0) + (window.THO && THO.o(n) ? d.thu : 0) + (window.TAI ? d.tai * TAI.kho(n) : 0); };
  // nơi kề nhận người: đỡ khổ hơn hẳn, đủ yên, đường không tắc, cùng nước
  SKT.noiNhan = n => { const kh = SKT.kho(n); return Object.keys(ADJ[n] || {}).filter(m => NODE[m] && S.tgx.nut[m] && NODE[m].quoc_gia === NODE[n].quoc_gia && S.tgx.nut[m].an >= CF.keoAn && kh - SKT.kho(m) >= CF.chenh * 0.5 && !(window.DG && DG.tac(n, m))).sort((a, b) => SKT.kho(a) - SKT.kho(b) || ADJ[n][a] - ADJ[n][b]).slice(0, 2); };
  const dongDi = e => {
    const nhan = SKT.noiNhan(e.node); if (!nhan.length) return 0; const v = DS.diDan(e.node, nhan, CF.di); if (!v) return 0; e.di = +((e.di || 0) + v).toFixed(2); e.toi = nhan[0]; xao(e.node, CF.xaoDi);
    for (const p of NPCS) {   // người có tên, không thế lực, nhà ở đây: tự cân nhắc có dời theo không
      if (!ranh(p) || p.k || p.gdinh != null || (p.nha || p.node) !== e.node || e.tham[p.id] || p.di) continue;
      if (!(CN.xet(p, 'sk_doi_nha', { khoa: e.id, gia: L(p) * CF.doiNha * SKT.kho(e.node) / 2, do: L(p) * ADJ[e.node][nhan[0]] / 1000 }).diem > 0)) continue;
      e.tham[p.id] = 'di'; p.nhaCu = p.nha; p.nha = nhan[0]; p.nhaNgay = S.ngay; if (p.node === e.node) p.di = { den: nhan[0], ly: 've', pha: 'di', t0: idx() }; dem('npc_doi_nha');
    }
    return v;
  };

  // ---------- đồng hồ ----------
  const congTl = k => {
    const s = S.tgx.tl[k], M = MAU['BD-03'], d = M.dong_ho, m = o().mat[k]; if (!s) return 0;
    return (s.am > 0 ? d.thieu : 0) + (s.am >= M.thieu_lau ? d.thieu_lau : 0) + (s.dk < M.dk ? d.dk_thap : 0) + (m && idx() - m[0] > 0 && !SKT.song().some(e => e.mau === 'BD-02' && e.chu === 'tl:' + k) ? d.trong_ghe : 0);
  };
  const dongHo = () => {
    const s = o(), ung = [], CK = new Set(), tinh = (key, mau, v) => {
      const tr = MAU[mau].nguong, c = Math.max(0, Math.min(tr * 2, (s.dh[key] || 0) + (v > 0 ? v : -MAU[mau].dong_ho.giam))); if (c > 0) s.dh[key] = +c.toFixed(1); else delete s.dh[key];
      if (c >= tr) ung.push({ key, mau, c });
    };
    for (const p of NPCS) if (song(p) && p.k) CK.add(p.k);
    for (const k of Object.keys(s.mat)) if (!CK.has(k) || dauCua(k)) { if (CK.has(k)) doiDk(k, CF.dkCo); delete s.mat[k]; } else doiDk(k, -CF.dkTrong);
    [...CK].sort().forEach(k => tinh('tl:' + k, 'BD-03', congTl(k)));
    for (const n in S.tgx.nut) if (NODE[n]) tinh('nut:' + n, 'BD-04', SKT.kho(n));
    for (const m in SKT.NGOAI) SKT.NGOAI[m].dongHo(tinh);
    ung.sort((a, b) => b.c / MAU[b.mau].nguong - a.c / MAU[a.mau].nguong || rb('uu', idx(), a.key) - rb('uu', idx(), b.key));
    for (const u of ung) {
      if (!conCho(u.mau, u.key)) continue;
      if (SKT.NGOAI[u.mau]) { if (!SKT.NGOAI[u.mau].gieo(u)) continue; }
      else if (u.mau === 'BD-03') {
        const k = u.key.slice(3), m = s.mat[k], sau = m ? m[2] + 1 : 1, node = nhaCua(k); if (!node || sau > D.tran_sau) continue;
        const e = gieo('BD-03', u.key, node, sau); bao(e, 'loan.mam', bienTL(e));
      } else {
        const n = u.key.slice(4); if (!SKT.noiNhan(n).length) continue;   // quanh đây nơi nào cũng khổ: không có chỗ mà đi
        const e = gieo('BD-04', u.key, n, 1); bao(e, 'dan.mam', { noi: tenNut(n) });
      }
      delete s.dh[u.key];
    }
  };

  // ---------- vòng đời ----------
  const buoc = e => {
    const i = idx(); if (i <= e.tp) return; const P = MAU[e.mau].pha, het = i - e.tp >= P[e.pha], k = cua(e);
    if (SKT.NGOAI[e.mau]) return SKT.NGOAI[e.mau].buoc(e, i, het); if (!['BD-02', 'BD-03', 'BD-04'].includes(e.mau)) return xong(e, 'tat');   // mẫu của tệp đang tắt
    if (e.mau === 'BD-02') {
      if (e.pha === 'chuan_bi' && het) { moiVieng(e); sangPha(e, 'dien_ra'); bao(e, 'tang.le', bienTL(e)); }
      else if (e.pha === 'dien_ra' && het) { xongLe(e); if (!nguoi(k).length || !(DATA.chuc_vu[k] || []).length) return xong(e, 'tan'); e.tham = {}; sangPha(e, 'ke_vi'); const uv = SKT.ungVien(k); if (uv.length > 1) { const b = Object.assign(bienTL(e), { ds: uv.map(p => p.ten).join(', ') }); tin(e, 'tin.ghe', b); } }
      else if (e.pha === 'ke_vi') { const d = dauCua(k); if (d) { const b = Object.assign(bienTL(e), { ten: d.ten, cv: d.cv }); tin(e, 'tin.len', b); return xong(e, 'co_nguoi'); } if (het || !nguoi(k).length) return xong(e, 'bo_trong'); ungHo(e); }
    } else if (e.mau === 'BD-03') {
      if (e.pha === 'chuan_bi' && het) { if (!congTl(k)) return xong(e, 'tu_yen'); chiaPhe(e); sangPha(e, 'dien_ra'); if (e.A == null) return xongLoan(e); const b = Object.assign(bienTL(e), { a: NPCS[e.A].ten, b: e.B != null ? NPCS[e.B].ten : '' }); tin(e, e.B != null ? 'tin.loan' : 'tin.loan_chan', b); }
      else if (e.pha === 'dien_ra' && het) xongLoan(e);
    } else {
      if (e.pha === 'chuan_bi' && het) { if (!SKT.kho(e.node) || !dongDi(e)) return xong(e, 'tu_yen'); sangPha(e, 'dien_ra'); const c = S.tgx.cs && S.tgx.cs[e.node]; if (c) c.lon = 1;   // chuyện lớn: người đứng đầu được đổi chính sách mạnh tay hơn
        const b = { noi: tenNut(e.node), toi: tenNut(e.toi) }; if (window.SU) SU.ghi('bo_lang', null, null, e.node, { toi: e.toi }); tin(e, 'tin.dan', b); if (e.toi === S.node && !ngam()) log(t('dan.den', b), 'm'); }
      else if (e.pha === 'dien_ra') { if (het || e.nc || !SKT.kho(e.node) || !dongDi(e)) { dem('dan_di', e.di || 0); bao(e, 'dan.xong', { noi: tenNut(e.node) }); xong(e, e.nc ? 'duoc_giup' : 'xong'); } }
    }
  };
  SKT.thang = () => {
    if (!S.tgx || !S.tgx.ds) return; const s = o(); if (s.apT === idx()) return; s.apT = idx(); CO.quen();
    SKT.song().forEach(buoc); dongHo(); s.lich = s.lich.filter(e => e.nguon !== 'ap_luc' || e.pha !== 'het' || idx() - e.tp < CF.nho); CO.quen();
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { SKT.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // người đứng đầu chết: bọc ngoài cùng, đọc thân phận trước khi kế vị đổi
  const c0 = KT.choChet; KT.choChet = function (p) { const k = p && !p.chet && p.k && TLQ.dau(p) ? p.k : null, r = c0.apply(this, arguments); if (k && p.chet && !dauCua(k)) try { SKT.mat(p, k); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- cờ, hộp thông tin nơi ----------
  CO.nguon('su_kien:', (x, c) => { const m = x.slice(8); if (m === 'BC-01') { const b = BC.ds().find(b => b.node === c.nut && !['du_tru', 'het'].includes(BC.pha(b))); return b ? BC.pha(b) : 'khong'; } const e = SKT.o(c.nut, m); return e ? e.pha : 'khong'; });
  CO.nguon('tang_le', (x, c) => { const e = SKT.o(c.nut, 'BD-02'); return !!e && e.pha !== 'ke_vi'; });
  const kd = e => `dong.${e.mau.replace('-', '').toLowerCase()}.${e.pha}${e.loai ? '_' + e.loai : ''}`;
  SKT.dong = n => SKT.song().filter(e => (e.node === n || !!e.vung && e.vung.includes(n)) && LOI.co('skt.' + kd(e))).map(e => t(kd(e), { the_luc: cua(e) ? ten(cua(e)) : '', noi: tenNut(n) })).join(' · ');
  const tom0 = SHU.tom; SHU.tom = id => { const s = id === S.node ? SKT.dong(id) : ''; return tom0(id) + (s ? `<span class="m">${String(s).replace(/</g, '&lt;')}</span>` : ''); };

  // ---------- việc của người chơi ----------
  const VIEC = HDC.VIEC, gio = id => (DD_ACT.find(a => a.k === 'hd_' + id) || {}).gio || 0, qh = k => S.qh[k] || (S.qh[k] = { hc: 0, th: 0 }), T = () => (window.GC ? GC.T(GC.dai(S.nac)) : L(S));
  // mở bảng không tốn gì, bấm một dòng mới tốn tinh lực
  const bang = (id, f) => { const g = gio(id); HDC.mo(() => { const b = f(); b.ds.forEach(m => { const r = m.run; if (!m.off && g && !TH.du(g)) m.off = LOI.t('lao.het_luc'); m.run = () => { if (g) ddTroiGio(g); r(); }; }); return b; }); return 'sau'; };
  SKT.tienPhung = () => Math.max(1, Math.round(T() * CF.ncPhung)); SKT.tienGao = () => Math.max(1, Math.round(T() * CF.ncGao));
  VIEC.vieng_tang = () => { const e = SKT.o(S.node, 'BD-02'); if (!e) return; const k = cua(e), v = SKT.tienPhung(); S.bac -= v; STL.thu(k, v); e.tham.nc = 'khach'; qh(k).hc += CF.hcVieng; NPCS.filter(p => ranh(p) && p.node === S.node && p.k === k).slice(0, 3).forEach(p => TP.tang(p, 2, 'giao_du')); dem('nc_vieng'); log(t('nc.vieng', Object.assign(bienTL(e), { bac: v })), 'g'); };
  VIEC.ung_ho_ghe = () => bang('ung_ho_ghe', () => { const e = SKT.o(S.node, 'BD-02'), k = e && cua(e), uv = k ? SKT.ungVien(k) : [], la = !!(k && S.thanh_vien && S.thanh_vien[k]);
    return { tit: t('nc.ghe_tit'), mo: t('nc.ghe_mo', { the_luc: k ? ten(k) : '' }), rong: t('nc.ghe_rong'), ds: uv.map(p => ({ ten: `${p.ten} · ${p.cv}`, phu: t('nc.ghe_phu', { nac: tenNac(p.nac), so: Object.values(e.tham).filter(v => v === p.id).length }), nut: t('nc.ghe_nut'), off: !la ? t('nc.nguoi_ngoai') : THI.da('ung_ho_ghe') ? LOI.t('thi.khoa.thang') : '', dong: true, run: () => { THI.ghi('ung_ho_ghe'); p.ut = Math.min(100, (p.ut || 0) + CF.utNc); e.tham.nc = p.id; TP.tang(p, CF.hcUng, 'giup'); uv.forEach(q => { if (q !== p) q.hc = (q.hc || 0) - 2; }); dem('nc_ung_ho'); log(t('nc.ghe_xong', { ten: p.ten }), 'g'); } })) }; });
  const tenNac = n => (window.CG ? CG.ten(n) : t("nac", { so: n }));
  SKT.pHoa = e => kep(CF.hoa + ((S.qh[cua(e)] || {}).hc || 0) / 200 + (window.DV && DV.tong ? DV.tong() / 300 : 0), 0.05, 0.85);
  VIEC.chuyen_noi_loan = () => bang('chuyen_noi_loan', () => { const e = SKT.o(S.node, 'BD-03'); if (!e || e.pha !== 'dien_ra' || e.A == null) return { tit: t('nc.loan_tit'), mo: '', rong: t('nc.loan_rong'), ds: [] };
    const P = SKT.phe(e), off = e.tham.nc ? t('nc.loan_roi') : '', yeu = window.TT && TT.bac() >= 1 ? t('nc.dang_thuong') : '';
    const theo = v => ({ ten: t('nc.loan_theo', { ten: NPCS[e[v]].ten }), phu: t('nc.loan_phu', { so: P[v].length }), nut: t('nc.loan_nut'), off: off || yeu, dong: true, run: () => { e.tham.nc = v; dem('nc_theo_phe'); log(t('nc.loan_xong', { ten: NPCS[e[v]].ten }), 'a'); } });
    return { tit: t('nc.loan_tit'), mo: t(e.B != null ? 'nc.loan_mo' : 'nc.loan_mo_chan', bienTL(e)), ds: (e.B != null ? [theo('A'), theo('B')] : []).concat([{ ten: t('nc.hoa'), phu: t('nc.hoa_phu'), nut: t('nc.hoa_nut'), off, dong: true, run: () => { e.tham.nc = 'ngoai'; const k = cua(e); if (rK('skt_hoa', e.id) < SKT.pHoa(e)) { qh(k).hc += CF.hcHoa; dem('nc_hoa'); if (window.DV && DV.viec) DV.viec('hoa_giai', t('nc.hoa_viec', bienTL(e))); xongLoan(e, true); } else { dem('nc_hoa_hut'); log(t('nc.hoa_hut'), 'b'); } } }]) }; });
  // đưa dân đi: cổng, trạm thu phí có thể giữ lại rồi mới cho đi, nên chỉ tính khi thật sự tới nơi (trong tháng đó)
  const duaToi = () => {
    const d = S.sktg && S.sktg.dua; if (!d || S.node === d.tu) return; S.sktg.dua = null;
    const e = SKT.ds().find(x => x.id === d.id); if (!e || e.pha === 'het' || TH.idx() !== d.m) return;
    THI.ng()['giup_dan_di|' + d.tu] = 1;   // lượt tháng tính ở nơi dân bỏ đi, không phải nơi tới
    if (S.node !== d.to || S.chet) return log(t('nc.dua_hut'), 'b');
    const c = SHU.hc(d.to) || SHU.chi(d.to); e.tham.nc = 'dua'; DS.diDan(d.tu, [d.to], CF.di); if (c) qh(c).hc += CF.hcDan; dem('nc_dua');
    if (window.DV && DV.viec) DV.viec('ho_tong', t('nc.dua_viec', { noi: tenNut(d.tu), toi: tenNut(d.to) })); log(t('nc.dua_xong', { toi: tenNut(d.to) }), 'g');
  };
  if (typeof window.di === 'function') { const d0 = window.di; window.di = function () { const r = d0.apply(this, arguments); duaToi(); return r; }; }
  VIEC.giup_dan_di = () => bang('giup_dan_di', () => { const e = SKT.o(S.node, 'BD-04'), g = SKT.tienGao(), toi = e && SKT.noiNhan(S.node), chu = window.CSN && CSN.co(S.node) ? CSN.chu(S.node) : SHU.hc(S.node) || SHU.chi(S.node); if (!e) return { tit: t('nc.dan_tit'), mo: '', rong: t('nc.dan_rong'), ds: [] };
    const off = e.nc || THI.da('giup_dan_di') ? LOI.t('thi.khoa.thang') : '';
    return { tit: t('nc.dan_tit'), mo: t('nc.dan_mo', { noi: tenNut(S.node) }), ds: [{ ten: t('nc.gao'), phu: t('nc.gao_phu', { bac: g }), nut: t('nc.gao_nut'), off: off || (S.bac < g ? LOI.t('thi.khoa.bac', { bac: g }) : ''), dong: true, run: () => { S.bac -= g; e.nc = 'gao'; THI.ghi('giup_dan_di'); if (chu) qh(chu).hc += CF.hcDan; dem('nc_gao'); if (window.DV && DV.viec) DV.viec('phat_chan', t('nc.gao_viec', { noi: tenNut(S.node) })); log(t('nc.gao_xong', { bac: g }), 'g'); } }]
      .concat((toi || []).map(n => ({ ten: t('nc.dua', { toi: tenNut(n) }), phu: t('nc.dua_phu', { km: ADJ[S.node][n] }), nut: t('nc.dua_nut'), off: off || (S.dang ? LOI.t('thi.khoa.su_kien') : ''), dong: true, run: () => { S.sktg.dua = { id: e.id, tu: S.node, to: n, m: TH.idx() }; di(n); if (S.sktg.dua) log(t('nc.dua_cho', { toi: tenNut(n) }), 'a'); } }))) }; });
  THI.themKhoa('vieng_tang', () => { const e = SKT.o(S.node, 'BD-02'), v = SKT.tienPhung(); return e && e.tham.nc ? t('nc.vieng_roi') : S.bac < v ? LOI.t('thi.khoa.bac', { bac: v }) : ''; }, SKT.tienPhung);
})();
