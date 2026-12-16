/* DOI — tag đói (chốt 2026-12-16): người đang đói dồn vào việc kiếm ăn, chỉ bằng hành động ĐÃ CÓ
   (đi làm; săn / hái / giành phần / đổi chỗ ở viec.js; xin người quen đã tự động ở sinh_ke.js).
   Trộm lương thực, bỏ xứ: CHƯA làm (cơ chế mới). Nạp sau viec.js. Tắt: ?doi=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || !window.NKH || !window.CHON || /[?&]doi=0(&|$)/.test(location.search)) return;
  const DOI = window.DOI = { dem: {} };
  const CF = DOI.CF = { w: 6, lamViec: 1, khac: -0.5, tuXoay: false };   // w: mạnh gấp đôi tag nghèo; u = tháng đói / ngưỡng chết (đói 1 tháng ở dải 1 = 0,5)
  NKH.CF.w.doi = CF.w;
  const P = (a, v) => { (CHON.CT[a] = CHON.CT[a] || {}).doi = v; };
  P('lam_viec', CF.lamViec);
  ['tu_luyen', 'hoc_vo', 'tham_ngo', 'giao_du'].forEach(a => P(a, CF.khac));
  const n0 = NKH.nhuCau; NKH.nhuCau = p => { const u = n0(p); if (p.nhin) u.doi = Math.min(1, p.nhin / SK.han(p)); return u; };
  // lập lại phải bắt đầu từ cùng áp lực như lần đầu (lần đầu đã tiêu áp lực), nếu không lần hai lệch khỏi việc kiếm ăn
  const X0 = new WeakMap(), lap0 = NKH.lap; NKH.lap = (p, t) => { const k = p.kh; if (!k || k.th !== TH.idx()) X0.set(p, { th: TH.idx(), x: Object.assign({}, p.x) }); return lap0(p, t); };
  // kế hoạch được lập TRƯỚC khi ăn → người vừa đói lập lại ngay, không đợi thêm một tháng
  const t0 = SK.thang; SK.thang = function () {
    const r = t0.apply(this, arguments);
    for (const p of NPCS) if (p && p.nhin && p.kh && !p.vo && !p.chet && !(NKH.hoan && NKH.hoan(p))) { const o = X0.get(p); if (o && o.th === TH.idx()) p.x = Object.assign({}, o.x); NKH.lap(p, 0); DOI.dem.lap_lai = (DOI.dem.lap_lai || 0) + 1; }
    return r;
  };
})();
