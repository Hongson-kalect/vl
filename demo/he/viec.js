/* VIEC — việc làm và tài nguyên có hạn (chốt 2026-12-16). Mỗi nút có số chỗ làm; không có chỗ thì thu nhập còn 1/4 và phải tự xoay: săn yêu thú / hái thuốc đem bán, giành phần, đi nơi khác.
   Mỗi điểm tài nguyên mỗi tháng chỉ cho một số lượt (không cạn vĩnh viễn); NPC và người chơi dùng chung. Nạp sau tien_trang.js. Tắt: ?viec=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || !window.TN || !window.GV || !window.NHQ || typeof NPCS === 'undefined' || /[?&]viec=0(&|$)/.test(location.search)) return;
  const VIEC = window.VIEC = { dem: {} };
  const CF = VIEC.CF = { tiLe: { thon: 0.8, tran: 0.85, thanh: 0.9, tong_mon: 0.8, trung_tam: 0.9 }, tiLeKhac: 0.75, choMin: 3, vat: 0.25, sl: 1.5,   /* suất = tỉ lệ × dân gốc của nút; lượt tài nguyên × dân thế giới / 156 */ thuSan: 1.2, thuHai: 0.8, nguySan: 0.15, nguyHai: 0.04, chetSan: 0.1, diSau: 3, gianh: 0.5 };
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
  const gan = (p, nhom) => { let t = null; for (const d of TN.diem) { const id = d.nl && d.nl[0] && d.nl[0][0], n = id && TN.nl[id]; if (!n || n.g !== nhom || n.d > dai(p.nac) || TNKT.con(d) <= 0 || (window.TLT && TLT.cam(p, d))) continue; const k = NHO.hop(p.node, d.n); if (k <= 1 && (!t || n.d > t.n.d || (n.d === t.n.d && k < t.k))) t = { d, id, n, k }; } return t; };
  const banNhap = (p, o, he) => { const v = Math.round(SK.luong(p) * he * Math.max(0.5, Math.min(1.5, GV.gia(o.id, p.node) / Math.max(1, GV.goc(o.id))))); p.bac = (p.bac || 0) + v; const kho = S.kho || (S.kho = {}), k = kho[p.node] || (kho[p.node] = {}); k[o.id] = Math.min(8, (k[o.id] || 0) + 1); return v; };
  const xoay = (p, duoc) => {
    const manh = !p.vo && p.nac >= 3 && !(window.DOI && p.nhin > 0) && (w(p, 'dung_cam', 'hieu_thang', 'mo_cuong') > 0 || rb('manh', p.id) < 0.3);
    const o = (manh && gan(p, 'yeu_thu')) || gan(p, 'duoc_lieu') || (manh && gan(p, 'khoang'));
    if (o) {
      TNKT.lay(o.d); delete p.tn; const san = o.n.g === 'yeu_thu';
      if (san && window.DSAN) { const kq = DSAN.danhVat(p, o.d.n, o.id); if (!kq) { dem(kq === null ? 'san_khong_gap' : 'san_thuong'); return; } const v = banNhap(p, o, CF.thuSan); if (window.TLT) TLT.thue(p, o.d, v); (duoc[p.node] || (duoc[p.node] = [])).push({ p, v }); dem('san'); return; }
      if (rb('nguy', p.id) < (san ? CF.nguySan : CF.nguyHai)) { dem(san ? 'san_thuong' : 'hai_thuong');
        if (san && rb('chet', p.id) < CF.chetSan * CF.nguySan && window.KT && KT.choChet) { dem('san_chet'); KT.choChet(p, 'yeu_thu'); return; } p.bt = Math.max(p.bt || 0, 3); return; }
      const v = banNhap(p, o, san ? CF.thuSan : CF.thuHai); if (window.TLT) TLT.thue(p, o.d, v); (duoc[p.node] || (duoc[p.node] = [])).push({ p, v }); dem(san ? 'san' : 'hai'); return;
    }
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
