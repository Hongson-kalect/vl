/* GC — K1/K2 (the_gioi/150, duyệt 2026-12-20): công việc vặt trả cố định, ăn trọ rẻ; chi phí tu luyện đắt dần theo đại cảnh giới; phòng tu trả phí. Tắt: ?gc=0. Số TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.NHQ || !window.SK || !window.KN || /[?&]gc=0(&|$)/.test(location.search) || (window.sessionStorage && sessionStorage.getItem('gc0'))) return;
  const GC = window.GC = { dem: {} };
  const CF = GC.CF = {
    congNhat: 10,                                   // công gốc một việc vặt
  congTang: 0.1,                                  // mỗi đại cảnh giới công kiếm được hơn bậc dưới 10% (người dùng 2026-12-28); giá cơm không đổi
    T: [150, 270, 480, 870, 1575],                  // thước giá tu luyện theo đại cảnh giới
    vat: { pho_thong: 0.5, it_gap: 1, hiem: 4, rat_hiem: 12 },   // phá căn cơ / tăng ngộ: rất đắt
    dan: [4, 6, 9, 12, 16], duoc: [5, 8, 12, 18, 25], thu: [6.5, 10.5, 16, 23, 33], trum: [30, 45, 60, 80, 100], khac: [3, 4, 5, 6, 8],   // nhân vào giá cũ
    phong: { tinh_that: { hs: 1.3, phi: 0.3, ten: 'tĩnh thất' }, linh_dia: { hs: 1.7, phi: 1, ten: 'linh địa' } },
    nlNc: 0.35,                                     // giá nguyên liệu phía người chơi so với NPC (một chuyến của người chơi được nhiều món hơn)
    duTru: 1.5,                                     // NPC chỉ thuê khi còn đủ phí × mức này
  };
  const kep = d => Math.max(1, Math.min(5, d || 1));
  const dai = n => kep(KN.daiNac(n));
  GC.T = d => CF.T[kep(d) - 1];
  GC.gia = (nac, bac) => Math.round(GC.T(dai(nac)) * (CF.vat[bac] || 1));
  GC.dai = dai;
GC.heCong = nac => Math.pow(1 + CF.congTang, dai(nac) - 1);   // nhân vào tiền KIẾM được (việc thuê, đi làm, bán đồ hái săn)
  GC.giu = p => 3 * SK.gia(p, 0);   // NPC chừa 3 tháng cơm trước khi tiêu cho tu luyện

  NHQ.CF.luongDai = [CF.congNhat, CF.congNhat, CF.congNhat, CF.congNhat, CF.congNhat];
  if (SK.CF) SK.CF.phiTu = 0;   // «phí tu» cũ thay bằng phí phòng tu
  if (window.TUH && TUH.CF && TUH.CF.npc) TUH.CF.npc.vatThang = 99;   // bỏ trần một món mỗi tháng: giới hạn bằng nhờn thuốc và tiền

  // đan, nguyên liệu đắt dần theo cấp (đồ yêu thú đắt nhất)
  if (window.DAN) for (const f of ['gia', 'giaAk']) { const g0 = DAN[f]; if (g0) DAN[f] = function (a, d) { return Math.max(1, Math.round(g0.apply(this, arguments) * CF.dan[kep(d) - 1])); }; }
  if (window.GV && GV.goc) {
    const g0 = GV.goc; GV.goc = function (id) {
      const n = window.TN && TN.nl[id], g = g0.apply(this, arguments); if (!n || !g) return g;
      const laThu = id.indexOf('NL-Y') === 0 || id.indexOf('NL-T') === 0;
      const bang = laThu ? (n.h === 'hiem' || n.h === 'ky_tran' ? CF.trum : CF.thu) : n.g === 'duoc_lieu' ? CF.duoc : CF.khac;
      return Math.round(g * bang[kep(n.d) - 1]);
    };
  }

  // người chơi mua bán dược liệu, khoáng, phụ liệu đắt dần theo dải như NPC, × CF.nlNc để một tháng hái chăm được khoảng 50–70 bạc (trước 2026-12-23 bán được 1 bạc một món)
  if (window.KTE) KTE.hsNl = (nhom, d) => { const b = nhom === 'duoc_lieu' ? CF.duoc : nhom === 'khoang' || nhom === 'phu_lieu' ? CF.khac : null; return b ? Math.max(1, b[kep(d) - 1] * CF.nlNc) : 1; };

  // ----- phòng tu trả phí: trọ / võ quán ở trấn trở lên; linh địa ở nơi có điểm tài nguyên đang có chủ -----
  const diem = nut => ((window.TN && TN.diem) || []).find(d => d.n === nut && S.chuDiem && S.chuDiem[d.id]);
  GC.loaiPhong = nut => { const L = []; if (['T1', 'T2', 'T3'].includes((NODE[nut] || {}).tier)) L.push('tinh_that'); if (diem(nut)) L.push('linh_dia'); return L; };
  GC.phi = (nac, loai) => Math.round(GC.T(dai(nac)) * CF.phong[loai].phi);
  const traChu = (nut, loai, v) => { if (!window.STL) return; const k = loai === 'linh_dia' ? (S.chuDiem[(diem(nut) || {}).id] || {}).k : window.SHU && SHU.chi(nut); if (k) STL.thu(k, v); };
  const h0 = SK.hsTu; SK.hsTu = ai => h0(ai) * (ai && ai.phongTu && window.TH && GC.thangNay(ai, ai.phongTu[0]) ? CF.phong[ai.phongTu[1]].hs : 1);
  // việc / phòng của tháng m còn tính khi giờ tu tháng m được chốt ở đầu tháng m+1 (NPC: NKH.thang; người chơi: đổi tinh lực dư, TH._theoGio)
  GC.thangNay = (ai, m) => { if (m == null) return false; const i = TH.idx(); return m === i || (m === i - 1 && (ai !== S || !!TH._theoGio)); };
  const thue = (ai, loai) => { ai.phongTu = [TH.idx(), loai]; traChu(ai.node || S.node, loai, GC.phi(ai.nac, loai)); GC.dem[loai] = (GC.dem[loai] || 0) + 1; };

  // còn cần tiền (KB.canTien): tự cân nhắc bán đồ dư, đi săn, hái, đào hay làm thuê một tháng (kiem_bac.js); không có gì hơn thì làm thuê
  const an0 = SK.thang; SK.thang = function () {
    for (const p of NPCS) if (!p.chet && !p.dead && !p.vo) {
      if ((p.bac || 0) >= GC.giu(p)) { if (window.KB && KB.canTien(p) > 0) KB.tungNpc(p, CF.congNhat * 15); continue; }   // đủ ăn nhưng còn cần tiền: vẫn tự lo, không có đỡ đần
      if (window.KB && KB.tungNpc(p, CF.congNhat * 15)) continue; p.bac = (p.bac || 0) + (window.KB && window.THUE ? THUE.congCuu(p) : Math.round(CF.congNhat * 15 * GC.heCong(p.nac)));
      GC.dem.lam_thue = (GC.dem.lam_thue || 0) + 1;
    }
    return an0.apply(this, arguments);
  };

  // NPC tự cân nhắc (CN) mỗi tháng
  const chonPhong = p => {
    const L = GC.loaiPhong(p.node); if (!L.length || !window.CN || !CN.hd.tu_phong) return;
    const ds = L.map(l => { const gia = GC.phi(p.nac, l); return { id: l, gia, diem: (p.bac || 0) >= gia * CF.duTru + GC.giu(p) ? CN.xet(p, 'tu_phong', { pt: (CF.phong[l].hs - 1) * 20, so: gia, khoa: l }).diem : null }; });
    const c = CN.chon(ds); if (!c || !(c.diem > 0)) return;
    p.bac -= GC.phi(p.nac, c.id); thue(p, c.id);
  };
  document.addEventListener('DOMContentLoaded', () => { if (window.CN && CN.dangKyHD) CN.dangKyHD('tu_phong', { loi: ['th_tien_do'], hai: ['giu_tien'] }); });
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); for (const p of NPCS) if (!p.chet && !p.dead && !p.vo && p.nac < NHQ.CF.nacMax) chonPhong(p); return r; };

  // người chơi: cùng giá, cùng tác dụng
  GC.htmlPhong = () => {
    const L = GC.loaiPhong(S.node); if (!L.length) return '';
    const dang = S.phongTu && S.phongTu[0] >= TH.idx() ? S.phongTu[1] : null;
    return '<p class="m">Phòng tu ở đây: ' + L.map(l => CF.phong[l].ten + ' (×' + String(CF.phong[l].hs).replace('.', ',') + ') ' + (dang === l ? '— đang thuê tháng này' : '<button class="u-btn" data-phong="' + l + '">Thuê ' + GC.phi(S.nac, l) + ' bạc</button>')).join(' · ') + '</p>';
  };
  GC.thue = l => {
    const gia = GC.phi(S.nac, l); if (!GC.loaiPhong(S.node).includes(l)) return false;
    if (S.bac < gia) { log('Không đủ bạc thuê ' + CF.phong[l].ten + ' (' + gia + ' bạc).', 'b'); return false; }
    S.bac -= gia; thue(S, l); log('Thuê ' + CF.phong[l].ten + ' tháng này (−' + gia + ' bạc): tu hành ×' + String(CF.phong[l].hs).replace('.', ',') + '.', 'g'); if (typeof render === 'function') render(); return true;
  };
})();
