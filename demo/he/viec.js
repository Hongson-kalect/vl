/* VIEC — việc làm và tài nguyên có hạn (chốt 2026-12-16). Mỗi nút có số chỗ làm; không có chỗ thì thu nhập còn 1/4 và phải tự xoay: săn yêu thú / hái thuốc đem bán, giành phần, đi nơi khác.
   Mỗi điểm tài nguyên mỗi tháng chỉ cho một số lượt (không cạn vĩnh viễn); NPC và người chơi dùng chung. Nạp sau tien_trang.js. Tắt: ?viec=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || !window.TN || !window.GV || !window.NHQ || typeof NPCS === 'undefined' || /[?&]viec=0(&|$)/.test(location.search)) return;
  const VIEC = window.VIEC = { dem: {} };
  const CF = VIEC.CF = { tiLe: { thon: 0.8, tran: 0.85, thanh: 0.9, tong_mon: 0.8, trung_tam: 0.9 }, tiLeKhac: 0.75, choMin: 3, monNen: 0.5 /* phần số món khi nơi không có thú */, monGiai: 0.25 /* thêm mỗi giai người cao hơn món */, monBay: 0.25 /* thêm mỗi con trong bầy */, monLac: 0.3, mon: 6 /* số món một chuyến (cả tháng đi) đem về; người chơi hái ô vẫn theo BAI.CF.luot */, vat: 0.25, sl: 1.5,   /* suất = tỉ lệ × dân gốc của nút; lượt tài nguyên × dân thế giới / 156 */ thuSan: 1.2, thuHai: 0.8, nguySan: 0.15, nguyHai: 0.04, chetSan: 0.1, diSau: 3, gianh: 0.5 };
  const dem = k => { VIEC.dem[k] = (VIEC.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['viec', TH.idx()].concat(a).join('|'));
  const w = (p, ...k) => Math.max(0, ...k.map(x => (p.tag_w || {})[x] || 0));
  const song = p => p && !p.vo && !p.chet && p.node !== '__chet__';
  // dân gốc = số người có nhà ở nút lúc đầu ván (lưu S.vGoc): người dồn về thì nút đó chật, thế giới đông thì suất tăng theo
  const goc = () => { if (!S.vGoc) { S.vGoc = {}; NPCS.forEach(p => { if (song(p)) S.vGoc[p.node] = (S.vGoc[p.node] || 0) + 1; }); } return S.vGoc; };
  VIEC.cho = n => Math.max(CF.choMin, Math.round((goc()[n] || 0) * (CF.tiLe[((DATA.dia_diem || {})[n] || {}).khuon] || CF.tiLeKhac)));
  const quyMo = () => Object.values(goc()).reduce((a, v) => a + v, 0) / 156;
  // ----- tài nguyên có hạn -----
  const TNKT = window.TNKT = {};
  TNKT.tran = d => Math.max(1, Math.round((d.q || 1) * CF.sl * quyMo()));
  const so = () => { if (!S.khai || S.khai.t !== TH.idx()) S.khai = { t: TH.idx(), da: {} }; return S.khai.da; };
  TNKT.con = d => TNKT.tran(d) - (so()[d.id] || 0);
  TNKT.lay = d => { so()[d.id] = (so()[d.id] || 0) + 1; };
  // ----- chia chỗ làm: người đang có việc được giữ trước -----
  const chia = () => {
    const nut = {}; NPCS.forEach(p => { if (!song(p)) return; if (NHQ.deTu(p) || p.chu != null) { delete p.thatNghiep; return; } (nut[p.node] || (nut[p.node] = [])).push(p); });
    for (const n in nut) { const ds = nut[n].map(p => ({ p, x: (p.thatNghiep ? 1 : 0) + rb(p.id) })).sort((a, b) => a.x - b.x), c = VIEC.cho(n); ds.forEach((o, i) => { if (i < c) { delete o.p.thatNghiep; delete o.p.tn; } else o.p.thatNghiep = 1; }); }
  };
  const ap0 = NHQ.ap; NHQ.ap = function (p, a) { const b = p.bac || 0, r = ap0.apply(this, arguments); if (p.thatNghiep && (a === 'lam_viec' || a === 'di_cho') && p.bac > b) p.bac = b + Math.round((p.bac - b) * CF.vat); return r; };
  const gan = (p, nhom) => { let t = null; for (const d of (TN.diemSong ? TN.diemSong() : TN.diem)) { const id = d.nl && d.nl[0] && d.nl[0][0], n = id && TN.nl[id]; if (!n || n.g !== nhom || n.d > dai(p.nac) || TNKT.con(d) <= 0 || (window.TLT && TLT.cam(p, d))) continue; const k = NHO.hop(p.node, d.n); if (k <= 1 && (!t || n.d > t.n.d || (n.d === t.n.d && k < t.k))) t = { d, id, n, k }; } return t; };
  // các điểm săn / hái / đào trong tầm một bước đường mà người này được vào và còn lượt (kiem_bac.js cân nhắc)
  VIEC.diemGan = (p, xa) => { const r = []; for (const d of (TN.diemSong ? TN.diemSong() : TN.diem)) { const id = d.nl && d.nl[0] && d.nl[0][0], n = id && TN.nl[id]; if (!n || !/^(yeu_thu|duoc_lieu|khoang)$/.test(n.g) || n.d > dai(p.nac) || TNKT.con(d) <= 0) continue; const k = NHO.hop(p.node, d.n); if (k <= (xa || 1) && !(window.TLT && TLT.cam(p, d))) r.push({ d, id, n, k }); } return r; };
  VIEC.giaNhap = (p, o, he) => Math.round(SK.luong(p) * (window.GC && GC.heCong ? GC.heCong(p.nac) : 1) * he * Math.max(0.5, Math.min(1.5, GV.gia(o.id, p.node) / Math.max(1, GV.goc(o.id)))));
  // ----- đem hàng về: mỗi món bán theo giá thu mua ở nơi mình đứng (không theo lương). Món mình đang cần thì giữ -----
  const giuMon = (p, id) => (window.KHH && KHH.giu(p, id)) || (window.NTT && NTT.can(p, id));
  const cat = (p, id, n) => { if (n > 0) { const t = TN.nl[id].t, tui = p.tui || (p.tui = {}); tui[t] = (tui[t] || 0) + n; } };
  const giaQuay = (id, node) => Math.round(GV.gia(id, node) * (window.KTE ? KTE.CF.thuMua : 0.5));
  // p bán được bao nhiêu cho một món id lúc này: nơi đủ tiền và còn chỗ thì giá quầy, không thì giá thị trường (đầy thì 0)
  VIEC.giaThu = (p, id) => {
    const g = giaQuay(id, p.node); if (!window.QT) return g;
    const mx = window.CHD ? CHD.max(p.node, id) : 0;
    if (mx > 0 && (((S.kho || {})[p.node] || {})[id] || 0) < mx && QT.coViec(p.node, g)) return g;
    return Math.min(g, Math.floor(QT.donGia(id)));
  };
  // số món một chuyến: nhiều thú thì nhiều đồ (người làm game 2026-12-29), người cao hơn món thì lấy được thêm, đi săn gặp bầy đông thì hơn; lac: xê dịch mỗi chuyến
  VIEC.soMon = (p, o, lac) => {
    const cuong = window.YTO && YTO.muc ? Math.min(1, YTO.muc(o.d.n)) : 0.5, hon = Math.max(0, dai(p.nac) - o.n.d);
    const bay = o.n.g === 'yeu_thu' && window.DSAN && DSAN.bayTB ? DSAN.bayTB(o.id) : 1;
    return Math.max(1, Math.round(CF.mon * (CF.monNen + cuong) * (1 + CF.monGiai * hon) * (1 + CF.monBay * (bay - 1)) * (lac || 1)));
  };
  const lac = p => 1 - CF.monLac + 2 * CF.monLac * rb('mon', p.id);
  const banNhap = (p, o, he, mon) => {
    if (!window.QT) { const v = VIEC.giaNhap(p, o, he); p.bac = (p.bac || 0) + v; CHD.nhap(p.node, o.id, 1, p); return v; }
    let v = 0;
    for (const { id, n } of mon || [{ id: o.id, n: VIEC.soMon(p, o, lac(p)) }]) {
      if (giuMon(p, id)) { cat(p, id, n); if (window.KHH) KHH.dem.giu = (KHH.dem.giu || 0) + 1; continue; }
      const tra = QT.ban(p.node, id, n, giaQuay(id, p.node) * n, p); v += tra; cat(p, id, n - (tra ? QT.daBan : 0));
    }
    p.bac = (p.bac || 0) + v; return v;
  };
  // đi một chuyến tới điểm o rồi bán; duoc: sổ ai vừa kiếm được (để người tay trắng giành)
  VIEC.di = (p, o, duoc) => {
    const ghi = v => { if (window.TLT) TLT.thue(p, o.d, v); if (duoc) (duoc[p.node] || (duoc[p.node] = [])).push({ p, v }); };
    const bai = !!(window.BAI && BAI.co(o.d)), mon = bai ? BAI.lay(o.d, VIEC.soMon(p, o, lac(p))) : (TNKT.lay(o.d), null); delete p.tn; const san = o.n.g === 'yeu_thu';
    if (san && window.DSAN) { const kq = DSAN.danhVat(p, o.d.n, o.id); if (!kq) { dem(kq === null ? 'san_khong_gap' : 'san_thuong'); return; } ghi(banNhap(p, o, CF.thuSan)); dem('san'); return; }
    if (!san && window.TGO) TGO.ghi([p], 'hai', o.d.n, o.d.id);
    if (rb('nguy', p.id) < (san ? CF.nguySan : CF.nguyHai * (bai ? BAI.nguy(o.d) : 1))) { dem(san ? 'san_thuong' : 'hai_thuong');
      if (san && rb('chet', p.id) < CF.chetSan * CF.nguySan && window.KT && KT.choChet) { dem('san_chet'); KT.choChet(p, 'yeu_thu'); return; } p.bt = Math.max(p.bt || 0, 3); return; }
    ghi(banNhap(p, o, san ? CF.thuSan : CF.thuHai, mon)); dem(san ? 'san' : o.n.g === 'khoang' ? 'dao' : 'hai');
  };
  // khi tắt kiem_bac.js (?kb=0): thứ tự cũ săn → hái → đào
  const chonCu = p => { const manh = p.nac >= 3 && !(window.DOI && p.nhin > 0) && (w(p, 'dung_cam', 'hieu_thang', 'mo_cuong') > 0 || rb('manh', p.id) < 0.3); return (manh && gan(p, 'yeu_thu')) || gan(p, 'duoc_lieu') || (manh && gan(p, 'khoang')) || null; };
  const xoay = (p, duoc) => {
    if ((p.giam || 0) > S.ngay) return;
    const o = VIEC.chon ? VIEC.chon(p) : chonCu(p); if (o && o.roi) return;   // roi: đã đi một chuyến trong tháng
    if (o) { VIEC.di(p, o, duoc); return; }
    p.tn = (p.tn || 0) + 1; dem('tay_trang');
    const q = (duoc[p.node] || []).find(x => song(x.p) && x.v > 0);
    if (q && w(p, 'tham', 'hieu_thang', 'tan_bao', 'ta_ac') > 0 && rb('gianh', p.id) < CF.gianh && window.NHO) {
      const r = NHO.gt(p, q.p, { loai: 'danh', node: p.node, X: p }); dem('gianh');
      if (r && r.thang === p && !r.hoa) { const l = Math.min(q.v, q.p.bac || 0); q.p.bac -= l; p.bac = (p.bac || 0) + l; q.v = 0; delete p.tn; dem('gianh_duoc'); } return; }
    if (p.tn >= CF.diSau || (window.DOI && p.nhin >= 2)) {
      const dan = {}; NPCS.forEach(x => { if (song(x)) dan[x.node] = (dan[x.node] || 0) + 1; });
      const moi = Object.keys(DATA.dia_diem).map(n => ({ n, k: NHO.hop(p.node, n), du: VIEC.cho(n) - (dan[n] || 0) })).filter(z => z.n !== p.node && z.k <= 2 && z.du > 0).sort((a, b) => b.du - a.du || a.k - b.k)[0];
      if (moi && (!window.CC || !CC.npcDi || CC.npcDi(p, moi.n))) { p.node = moi.n; p.nha = moi.n; delete p.tn; delete p.di; dem('doi_noi'); } else dem('khong_cho_di');
    }
  };
  const t0 = TH.npcThang; TH.npcThang = function () {
    chia(); const r = t0.apply(this, arguments);
    const duoc = {}; NPCS.filter(p => song(p) && (p.thatNghiep || (window.DOI && DOI.CF.tuXoay && p.nhin > 0)) && !(p.bt > 0)).sort((a, b) => rb('tt', a.id) - rb('tt', b.id)).forEach(p => { if (song(p)) xoay(p, duoc); });
    return r;
  };
})();
