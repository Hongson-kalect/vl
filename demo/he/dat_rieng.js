/* ĐẤT RIÊNG, bản thử X1a (the_gioi/204 §5, §8). Chỉ có việc khi người chơi đã thuê lô (S.dat); chưa thuê thì ván không đổi.
   Thuê lô bậc Nghèo ở trấn / thành: cọc 1 L, tô 0,2 L mỗi tháng. Xây bằng bạc thật ở màn thanh_3d.html?xay=1 (ui/nut_3d.js mở).
   Chưa có: người làm, hàng làm ra, mua đất, bậc. Số tạm (DATR.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TH || !window.LOI) return;
  const CF = { coc: 150, to: 30, tang: ['T1', 'T2', 'T3'] };
  const moi = () => ({ cap: 0, ds: [], duong: [], o: 2 });
  const ghi = (k, b) => { if (typeof log === 'function') log(LOI.t(k, b), 'b'); };
  const t0 = TH.npcThang;
  TH.npcThang = function () {
    const r = t0.apply(this, arguments), d = S.dat;
    if (d) { if (S.bac >= CF.to) { S.bac -= CF.to; ghi('dat.to', { to: CF.to }); } else { d.no = (d.no || 0) + CF.to; ghi('dat.no', { no: d.no }); } }
    return r;
  };
  window.DATR = {
    CF,
    // nhãn nút ở màn nút hiện tại; rỗng = không có nút
    nhan() {
      if (S.dat) return S.dat.nut === S.node ? LOI.t('dat.vao') : '';
      return NODE[S.node] && CF.tang.includes(NODE[S.node].tier) ? LOI.t('dat.thue', CF) : '';
    },
    // trả dữ liệu cho màn xây, hoặc null nếu chưa vào được
    mo() {
      if (!S.dat) {
        if (!this.nhan()) return null;
        if (S.bac < CF.coc) { ghi('dat.thieu_coc', CF); return null; }
        S.bac -= CF.coc; S.dat = Object.assign(moi(), { nut: S.node, tu: TH.idx() }); ghi('dat.da_thue', CF);
      }
      const d = S.dat;
      if (d.no) { if (S.bac < d.no) { ghi('dat.con_no', { no: d.no }); return null; } S.bac -= d.no; ghi('dat.tra_no', { no: d.no }); d.no = 0; }
      return JSON.parse(JSON.stringify(Object.assign({}, d, { bac: S.bac, thang: TH.idx() + 1 })));
    },
    // màn xây bấm «Áp dụng»
    luu(x) { if (!S.dat) return; S.dat.ds = x.ds; S.dat.duong = x.duong; S.bac = x.bac; }
  };
})();
