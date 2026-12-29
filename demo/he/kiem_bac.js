/* KB — cách kiếm bạc khi túng, tự cân nhắc (2026-12-23, người dùng: «còn đi săn, kiếm dược liệu, bán tài nguyên thì sao?»).
   Làm thuê, đi săn, hái dược, đào khoáng, bán đồ dư cùng vào một phép cân nhắc CN; NPC và nhân vật trong mô phỏng dùng chung các hành động kb_*.
   - NPC: thay hai chỗ còn cứng: hết tiền cơm thì luôn đi làm thuê (gia_chuan.js), thất nghiệp thì săn → hái → đào theo thứ tự (viec.js).
     Việc theo cảnh giới (nv_canh.js, CN 'di_viec') và săn thú lấy thịt (di_san.js) đã có từ trước, giữ nguyên.
   - Mô phỏng: việc «Kiếm bạc» chọn giữa việc thuê (viec_thue.js), việc ở bảng, hái, săn thịt, bán đồ dư (mp_song.js gọi KB.lamNg). Hướng hái thuốc thì hái xong tự bán khi túng.
   Yếu tố dùng lại: lay_duoc, viec_nguy, muon_thu, do_duong, giu_tien; không thêm yếu tố mới. Nạp sau hd_co.js (do_duong). Tắt: ?kb=0. Số TẠM (CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.CN || !window.VIEC || !window.DSAN || !window.GV || /[?&]kb=0(&|$)/.test(location.search)) return;
  const KB = window.KB = { dem: {} };
  const CF = KB.CF = { tamHai: 30, tamSan: 45 /* như người chơi */, tamChang: 0.1 /* phần tâm lực một chặng đường */, maxChuyen: 5, xa: 2 /* đi hái xa nhất mấy bước đường */, gioChuyen: 12 /* giờ đi ô tính bằng một bước đường */, vui: 0.15, duong: 0.1,          // hứng đi săn, công đi mỗi bước đường (× lương tháng)
    nguyThuong: 2, nguyMang: 20,                        // giá một lần bị thương / của mạng (× lương tháng), như nv_canh.js
    nhieu: 0.05, nhap: 4 /* số trận đánh nháp để lượng sức */, thitTran: 2, gioHai: 4, canTham: 0.3 /* kẻ tham, cơ hội: mức cần tiền không xuống dưới ngần này × độ đậm tính */ };              // nhiễu; chạn còn ngần này phần thịt thì thôi săn; giờ thêm của một buổi hái (8 giờ so với 4 giờ làm thuê)
  const dem = k => { KB.dem[k] = (KB.dem[k] || 0) + 1; };
  const L = p => CN.L(p), nh = c => (c.a === S ? 0 : L(c.a) * CF.nhieu), NHOM = { yeu_thu: 'kb_san', duoc_lieu: 'kb_hai', khoang: 'kb_dao' };
  const H = CN.dangKyHD, DI = ['viec_nguy', 'do_duong'];
  H('kb_lam_thue', { nhu: 'kiem_bac', loi: ['lay_duoc'], nhieu: nh });
  H('kb_san', { nhu: 'kiem_bac', loi: ['lay_duoc', 'muon_thu'], hai: DI, nhieu: nh });
  H('kb_hai', { nhu: 'kiem_bac', loi: ['lay_duoc'], hai: DI, nhieu: nh });
  H('kb_dao', { nhu: 'kiem_bac', loi: ['lay_duoc'], hai: DI, nhieu: nh });
  H('kb_viec', { nhu: 'kiem_bac', loi: ['lay_duoc'], hai: ['viec_nguy'], nhieu: nh });      // việc ở bảng nhiệm vụ (chỉ mô phỏng; NPC đã có di_viec)
  H('kb_ban', { nhu: 'kiem_bac', loi: ['lay_duoc'], hai: ['giu_tien'] });                    // bán đồ dư: được bạc ngay nhưng lỗ so với giá thật
  const VUI = ['dung_cam', 'hieu_thang', 'mo_cuong'];
  const xet = (a, id, c) => CN.xet(a, id, Object.assign({ vui: CF.vui * L(a), vuiTag: VUI }, c));

  // ================= NPC =================
  // một chuyến tới điểm d: bạc mong được và mối nguy, tính từ chính luật kết quả ở viec.js / di_san.js
  KB.uocChuyen = (p, o) => {
    const V = VIEC.CF, san = o.n.g === 'yeu_thu', bai = !san && window.BAI && BAI.co(o.d);
    // tiền mong được = lượng trung bình (nửa trần) × giá thu mua thật (món đang cần thì bằng giá phải bỏ ra mua)
    const gia = id => (window.NTT && NTT.can(p, id) ? GV.gia(id, p.node) : VIEC.giaThu(p, id));
    const ds = (bai ? BAI.mon(o.d) : [[o.id, 1]]).filter(([id]) => VIEC.hsGiai(p, TN.nl[id].d) > 0);
    const nang = ds.reduce((a, [id, w]) => a + w * VIEC.nang(id), 0), moiNang = nang ? ds.reduce((a, [id, w]) => a + w * gia(id), 0) / nang : 0;
    const tien = !window.QT ? VIEC.giaNhap(p, o, san ? V.thuSan : V.thuHai) : moiNang * Math.min(VIEC.tranO(p, o) / 2, bai ? BAI.ton(o.d) * (nang / Math.max(1e-9, ds.reduce((a, z) => a + z[1], 0))) : Infinity);
    if (san) { const u = DSAN.uoc(p, o.d.n, o.id); return { g: tien * u.gap * u.thang, nguy: L(p) * u.gap * (1 - u.thang) * (CF.nguyThuong * u.bt + CF.nguyMang * u.chet) }; }
    const h = bai ? BAI.nguy(o.d) : 1;   // bãi (193): nhiều thú thì nhiều đồ mà cũng nguy hơn
    return { g: tien * (1 - V.nguyHai * h), nguy: L(p) * CF.nguyThuong * V.nguyHai * h };
  };
  // giờ đi từ nơi của điểm ra ô bãi (không phải bãi: 0)
  let OT = null, otT = -1;
  const gioO = d => {
    if (!window.OCH || !window.BAI || !BAI.co(d)) return 0;
    if (otT !== TH.idx()) { otT = TH.idx(); OT = new Map(OCH.ds().filter(x => x.v && x.v.id && (x.loai === 'duoc' || x.loai === 'bao')).map(x => [x.v.id, x])); }
    const x = OT.get(d.id); return x ? OCH.gioDi(x.n, x.o) : 0;
  };
  // chuyến đáng nhất trong tầm: { o, id, diem } hoặc null. Cân lời, đường xa, nguy hiểm
  KB.chuyen = p => {
    let t = null; const can = KB.canTien(p);
    for (const o of VIEC.diemGan(p, CF.xa)) { const u = KB.uocChuyen(p, o), id = NHOM[o.n.g]; if (!(u.g > 0)) continue;
      const diem = xet(p, id, { g: u.g, nguy: u.nguy, do: L(p) * CF.duong * (o.k + Math.min(2, gioO(o.d) / CF.gioChuyen)), khoa: TH.idx() + '|' + o.d.id, can }).diem; if (!t || diem > t.diem) t = { o, id, diem }; }
    return t;
  };
  // bán nguyên liệu dư trong túi (không cần để phá cảnh, không phải bảo vật đang giữ) ở nơi đang đứng
  KB.duNpc = (p, he0) => { const he = window.KTL ? Math.min(he0, KTL.CF.thuCho) : he0; return Object.keys(p.tui || {}).map(ten => { const so = p.tui[ten], id = so > 0 && GV.idTheoTen(ten); return !id || (window.NTT && NTT.can(p, id)) || (window.KHH && KHH.giu(p, id)) || (p.bau || []).some(b => b.ten === ten) ? null : { ten, so, id, g: Math.round(GV.gia(id, p.node) * he) * so }; }).filter(x => x && x.g > 0); };
  // pháp bảo không đeo trong p.bau (184 §3.7 mục 6): cùng phép cân nhắc, giá theo dải và màu
  const banPb = (p, he) => {
    let v = 0; if (!window.PBN || !PB.bat || !(p.bau || []).some(PBN.la)) return 0;
    for (const b of p.bau.filter(PBN.la)) { const goc = KTE.gia('phap_bao' + (PB.MON[b.ten].ht ? '_ho_than' : ''), PB.MON[b.ten].dai, b.mau), g = Math.round(goc * he); if (!(g > 0) || !(xet(p, 'kb_ban', { g, so: Math.max(0, goc - g) }).diem > 0)) continue; const tra = !window.QT ? g : QT.coViec(p.node, g) ? QT.tra(p.node, g) : 0; if (!tra) continue; p.bau = p.bau.filter(x => x !== b); p.bac = (p.bac || 0) + tra; v += tra; dem('ban_pb'); }
    return v;
  };
  KB.banNpc = (p, gia) => {   // gia: hệ số giá bán (phiên chợ bán gần giá thật)
    let v = 0; const he = gia || (window.KTE ? KTE.CF.thuMua : 0.5);
    for (const x of KB.duNpc(p, he)) {
      const { ten, id } = x, le = (window.LO && (p.le || {})[ten]) || 0, L = le ? LO.so(ten) : 1, so = x.so + le / L, g = le ? Math.round(x.g * so / x.so) : x.g;   // bán cả món lẻ
      if (!(xet(p, 'kb_ban', { g, so: Math.max(0, GV.goc(id) * so - g) }).diem > 0)) continue;
      const tra = window.QT ? QT.ban(p.node, id, so, g, p) : g; if (!tra) continue; if (le) delete p.le[ten]; delete p.tui[ten]; if (window.QT && QT.daBan < so) { const con = so - QT.daBan, n = le ? LO.dong(p, ten, Math.round(con * L)) : con; if (n > 0) p.tui[ten] = n; } p.bac = (p.bac || 0) + tra; v += tra; if (!window.QT) CHD.nhap(p.node, id, so, p); dem('ban');
    }
    return v + banPb(p, he);
  };
  // Mức độ cần tiền 0–1 (người dùng 2026-12-28): thiếu bao nhiêu so với số muốn có; kẻ tham lúc nào cũng còn muốn thêm. Không có trần «đủ ăn thì thôi».
  // Số muốn có = ba tháng cơm + thứ tốn nhất đang nhắm: vật rẻ nhất gỡ được bình cảnh (kể cả phí dùng), hoặc phí phòng tu
  KB.mucTien = p => {
    let vat = null; const th = window.BNH ? BNH.thieuNpc(p) : [];
    if (th.length) for (const id in TN.nl) { if (!(BNH.diem(id, p.nac + 1, th) > 0)) continue; const g = GV.gia(id, p.node) + ((window.DTU && DTU.phiMua(p, TN.nl[id].t)) || 0); if (vat == null || g < vat) vat = g; }
    const phong = p.nac < NHQ.CF.nacMax && GC.loaiPhong(p.node).length ? GC.phi(p.nac, GC.loaiPhong(p.node)[0]) * GC.CF.duTru : 0;
    return Math.round(GC.giu(p) + Math.max(vat || 0, phong));
  };
  KB.canTien = p => {
    const muc = KB.mucTien(p), w = p.tag_w || {}, tham = Math.min(1, Math.max(w.tham || 0, w.co_hoi || 0));
    return Math.max(0, Math.min(1, Math.max(1 - (p.bac || 0) / muc, CF.canTham * tham)));
  };
  // gia_chuan.js gọi khi NPC còn cần tiền (KB.canTien > 0). Trả true nếu đã tự lo xong tháng này; false → làm thuê
  KB.tungNpc = (p, cong) => {
    if (p.bt > 0 || (p.giam || 0) > S.ngay || p.chu != null) return false;   // nằm dưỡng thương, trong ngục, đi ở: không đi đâu được, người quen đỡ đần bữa cơm
    if (window.NKH && NKH.hoan && NKH.hoan(p)) { if (!window.THUE) return false; THUE.npc(p); dem('kb_lam_thue'); return true; }
    if (KB.banNpc(p) && (p.bac || 0) >= GC.giu(p)) return true;
    if (window.THUE) cong = THUE.congNpc(p); const thue = xet(p, 'kb_lam_thue', { g: cong, khoa: TH.idx(), can: KB.canTien(p) }), c = KB.chuyen(p);
    if (!c || c.diem <= thue.diem) { dem('kb_lam_thue'); if (!window.THUE) return false; THUE.npc(p); return true; }
    dem(c.id); p.kbT = TH.idx(); KB.lamThang(p, c.o); return true;
  };
  // tâm lực một chuyến (phần của một tháng): công cố định + đường đi (người làm game 2026-12-29)
  KB.phi = (p, o) => (o.n.g === 'yeu_thu' ? CF.tamSan : CF.tamHai) / 100 + gioO(o.d) / 24 + o.k * CF.tamChang;
  // một tháng đi được mấy chuyến thì đi, tới khi hết tâm lực hoặc không còn chuyến đáng đi
  KB.lamThang = (p, dau, duoc) => {
    let con = 1, o = dau;
    for (let i = 0; o && i < CF.maxChuyen; i++) {
      const phi = KB.phi(p, o); if (i && phi > con) break;
      p.luotT = i; if (window.DSAN) DSAN.lan = i || '';
      VIEC.di(p, o, duoc); con -= phi; if (i) dem('chuyen_them');
      if (p.bt > 0 || p.chet || p.dead) break;
      const c = con >= CF.tamHai / 100 ? KB.chuyen(p) : null; o = c && c.diem > 0 ? c.o : null;
    }
    delete p.luotT; if (window.DSAN) DSAN.lan = '';
  };
  // viec.js gọi cho người thất nghiệp: chuyến đáng đi nhất, hoặc null (tay trắng → giành phần / đổi nơi như cũ)
  VIEC.chon = p => { if (p.kbT === TH.idx()) return { roi: 1 }; const c = KB.chuyen(p), t = window.THUE && THUE.conNpc(p) ? xet(p, 'kb_lam_thue', { g: THUE.congNpc(p), khoa: TH.idx() }).diem : 0; if (t > 0 && !(c && c.diem > t)) { p.kbT = TH.idx(); THUE.npc(p); dem('kb_lam_thue'); return { roi: 1 }; } if (!c || !(c.diem > 0)) return null; dem(c.id); return c.o; };

  // ================= nhân vật (mô phỏng) =================
  if (!window.SH || !SH.coAct || !window.MPS) return;
  const tim = k => DD_ACT.find(a => a.k === k), nl = () => Object.keys(S.tui).filter(t => S.tui[t] > 0 && t !== 'Thuốc cầm máu' && window.KTE && KTE.thuMua(t) > 0);
  // vật còn dùng được để phá cảnh thì giữ lại
  const canGiu = () => { const r = new Set(); if (window.TUH && TUH.trang) { const t = TUH.trang(); t.ds.forEach(x => { if ((t.tien[x] || 0) < 100) TUH.dsVat(x).forEach(v => { if (v.nap > 0) r.add(v.it.ten); }); }); } return r; };
  KB.canGiu = canGiu;
  // bảng nhiệm vụ còn việc nộp dược liệu: mỗi món đáng giá hơn bán lẻ, nên để dành (trừ khi không còn tiền cơm tháng này)
  const viecHai = () => { const x = window.NVC && NVC.CF.viec.hai_thuoc; return x && x.nop && SH.coAct('nv_bang') && NVC.conNg().includes('hai_thuoc') ? x : null; };
  const deDanh = () => { if (!viecHai() || S.bac < MPS.com()) return new Set(); return new Set(NVC.duoc(true)); };
  KB.du = () => { const g = canGiu(), z = deDanh(); return nl().filter(t => !g.has(t) && !z.has(t)); };
  KB.triGiaDu = () => KB.du().reduce((s, t) => s + KTE.thuMua(t) * S.tui[t], 0);
  // bán phần dư bằng chính nút «Bán nguyên liệu» của người chơi (giá, chú ý, kỹ năng buôn bán giữ nguyên)
  KB.banDu = () => {
    const d = SH.coAct('ban_nl'), du = new Set(KB.du()); if (!d || !du.size) return 0;
    const cat = {}; Object.keys(S.tui).forEach(t => { if (!du.has(t)) { cat[t] = [S.tui[t], S.tuiMau && S.tuiMau[t] ? Object.assign({}, S.tuiMau[t]) : null]; delete S.tui[t]; } });
    const dd = S.dd, b = S.bac; S.dd = d.id;
    try { SH.ban(); } finally { S.dd = dd; for (const t in cat) { S.tui[t] = cat[t][0]; if (cat[t][1]) S.tuiMau[t] = cat[t][1]; } }
    return S.bac - b;
  };
  const giaNl = () => { const d = dai(S.nac); let t = 0; for (const g of ['duoc_lieu', 'duoc_lieu', 'khoang']) { const ds = DATA.nguyen_lieu[g + '|' + d] || []; if (ds.length) t += ds.reduce((s, x) => s + KTE.thuMua(x), 0) / ds.length / 3; } return t * 1.4; };
  const buoiHai = () => { const L = (SH.CF.haiLan[0] + SH.CF.haiLan[1]) / 2, x = viecHai(), le = L * giaNl(); return x ? Math.max(le, L * 1.4 * 2 / 3 * NVC.tien(S.nac, 'hai_thuoc') / x.nop) : le; };   // bạc mong được của một buổi hái: bán lẻ hoặc góp cho việc ở bảng
  const khoe = () => S.hp >= mx('khi_huyet') * 0.5;
  // lượng sức: đánh nháp vài trận bằng đúng hàm chiến đấu (danhThuan không đụng ván thật, bộ sinh số riêng) → khả năng thắng 0,05–0,95; nhớ theo tháng, nấc, chỉ số, khí huyết, nội công
  const NHAP = {}; let nhapT = null; QUEN.push(() => { nhapT = null; Object.keys(NHAP).forEach(k => delete NHAP[k]); });
  KB.luongSuc = o => {
    const c = NV.chiSo(), kh = [S.nac, ...['khi_huyet', 'tan_cong', 'phong_ngu', 'toc_do'].map(k => Math.round(c[k] || 0)), Math.round(10 * S.hp / mx('khi_huyet')), Math.round(10 * S.nc / Math.max(1, mx('noi_cong'))), (S.kn_van || []).join(','), o.kho, o.ten, o.lv, o.daThu || ''].join('|'); if (nhapT !== TH.idx()) { nhapT = TH.idx(); for (const k in NHAP) delete NHAP[k]; }
    if (NHAP[kh] != null) return NHAP[kh]; if (!window.CHIEN || !CHIEN.danhThuan) return 0.5;
    let w = 0, j = 0; const n = CF.nhap; for (let i = 0; i < n; i++) { const kq = CHIEN.danhThuan(CHIEN.taNguoiChoi(o), Object.assign(CHIEN.taDich(o), { lv: o.lv }), { rnd: () => RNG.bam('nhap|' + kh + '|' + i + '|' + j++), nacTa: S.nac }); if (kq.win) w++; }
    return (NHAP[kh] = Math.max(0.05, Math.min(0.95, w / n)));
  };
  // các cách làm được ở nơi đang đứng: { id, hd, ctx, lam() → lời kể }
  KB.cachNg = () => {
    const r = [], lg = CN.L(S), them = (id, hd, ctx, lam) => r.push({ id, hd, ctx, lam }), cho = SH.coAct('ban_nl');
    const kiem = f => { const b = S.bac; f(); return S.bac - b; }, ke = v => (v > 0 ? `+${v} bạc` : 'không được đồng nào');
    const v = window.THUE && THUE.tot(); if (v) them('thue', 'kb_lam_thue', { g: v.bac }, () => { S.dd = v.d.id; return `làm thuê, ${THUE.ten(v.j).toLowerCase()} ở ${v.d.ten}: ${ke(kiem(() => tim('viec').run(v.d)))}`; });
    const b = window.NVC && SH.coAct('nv_bang');
    if (b) { const T = GC.T(GC.dai(S.nac)); for (const k of NVC.conNg()) { const x = NVC.CF.viec[k]; if ((x.dich && !khoe()) || (x.nop && NVC.soDuoc(true) < x.nop)) continue; const phi = Math.round(T * (x.phi || 0)); if (S.bac < phi) continue;
      const P = x.dich ? KB.luongSuc(NVC.tran(k)) : x.p, bt = x.dich ? 1 - P : x.thuong;   // nhân vật lượng sức thật, không theo tỉ lệ chung của NPC
      them('bang_' + k, 'kb_viec', { g: NVC.tien(S.nac, k) * P - phi, nguy: T * (bt * NVC.CF.nguyThuong + x.chet * NVC.CF.nguyMang) }, () => { S.dd = b.id; return `nhận việc ${x.ten}: ${ke(kiem(() => NVC.lamNg(k)))}`; }); } }
    const n = SH.coAct('ngoai'); if (n && cho) them('hai', 'kb_hai', { g: buoiHai() / 2 }, () => { S.dd = n.id; const s = SH.HUONG.find(h => h.id === 'hai_thuoc').ngay(true); ddTroiGio(CF.gioHai); const b = KB.banDu(); return s + (b > 0 ? `; bán lại +${b} bạc` : '; để dành nộp bảng nhiệm vụ'); });
    // săn thú nhỏ lấy thịt: đỡ tiền cơm. Thú dữ thì chỉ khi còn khoẻ
    if (DSAN.tong(S) < CF.thitTran) for (const du of [0, 1]) { const ds = DSAN.conO(S.node).filter(c => !!c.du === !!du); if (!ds.length || (S.tam || 0) < DSAN.CF.tam[du] || (du && !khoe())) continue;
      const u = ds.map(c => { const z = DSAN.uocThu(S, S.node, c); if (du) z.thang = KB.luongSuc({ lv: c.nac, kho: 'vua', ten: c.ten, loai: 'yeu_thu', daThu: c.hs * (1 + DSAN.CF.bayHs * ((c.bay[0] + c.bay[1]) / 2 - 1)) }); return z; }).sort((x, y) => y.gap * y.thang * y.thit - x.gap * x.thang * x.thit)[0];
      them(du ? 'san_du' : 'san', 'kb_san', { g: u.gap * u.thang * u.thit * MPS.com(), nguy: lg * u.gap * (1 - u.thang) * (CF.nguyThuong * u.bt + CF.nguyMang * u.chet) }, () => { const t = DSAN.tong(S); DSAN.sanNg(du); const k = DSAN.tong(S) - t; return `đi săn ${du ? 'thú dữ' : 'thú nhỏ'}: ${k > 0 ? 'được ' + k + ' phần thịt để ăn' : 'tay trắng'}`; }); }
    const du = cho ? KB.triGiaDu() : 0; if (du > 0) them('ban', 'kb_ban', { g: du, so: du * (1 / KTE.CF.thuMua - 1) }, () => `bán đồ dư trong túi: ${ke(KB.banDu())}`);
    return r;
  };
  KB.canNg = () => { const ds = KB.cachNg().map(c => Object.assign(c, { diem: xet(S, c.hd, Object.assign({ khoa: TH.idx() + '|' + S.gio + '|' + c.id }, c.ctx)).diem })); return ds.filter(c => c.diem > 0).sort((a, b) => b.diem - a.diem); };
  KB.lamNg = () => { const c = KB.canNg()[0]; if (!c) return 'không có cách nào kiếm bạc ở đây'; dem('ng_' + c.id); return c.lam(); };
  // hướng hái thuốc: đang túng thì hái xong bán luôn phần dư (bán được mới tính là một cách kiếm sống, xem MPS)
  KB.haiDuBan = () => !!(SH.coAct('ngoai') && SH.coAct('ban_nl'));
  const hh = SH.HUONG.find(h => h.id === 'hai_thuoc'), ng0 = hh.ngay;
  hh.ngay = function (thoi) { const s = ng0.apply(this, arguments); if (thoi === true || !(MPS.tung() > 0) || !KB.haiDuBan()) return s; const v = KB.banDu(); return v > 0 ? s + `; túng tiền nên bán phần dư: +${v} bạc` : s; };
})();
