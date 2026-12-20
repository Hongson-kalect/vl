/* tu_hanh.js — H1: thanh "tu hành" cho người chơi, nấc 1 → 4, sau cờ ?th=1.
   Nạp ngay sau he/binh_canh.js. MỌI SỐ LÀ TẠM, gom ở CF. */
(function () {
  'use strict';
  if (!/[?&]th=1(&|$)/.test(location.search)) return;
  if (typeof S === 'undefined' || !window.DP || !window.CS) return;

  const CF = {
    buoc: 20,   // % tiến mỗi lần bấm
    tam: 0.1,   // tốn 10 % tâm lực tối đa mỗi lần bấm
    thanh: {
      1: ['Thân thể'],
      2: ['Da thịt', 'Gân cốt', 'Khí lực'],
      3: ['Da thịt', 'Gân cốt', 'Khí lực'],
      4: ['Da thịt', 'Gân cốt', 'Khí lực']
    }
  };
  const TUH = window.TUH = { CF };

  function tien() { if (!S.th) S.th = { tien: {} }; if (!S.th.tien) S.th.tien = {}; return S.th.tien; }
  function thanhCua(n) { return CF.thanh[n] || CF.thanh[1]; }

  // mỗi chỉ số = F(n) + (F(n+1) − F(n)) × trung bình % các thanh / 100, lấy max với giá trị đang có
  TUH.capNhatCs = function () {
    CS.dam();
    const thanh = thanhCua(S.nac), o = tien();
    const tb = thanh.reduce((a, t) => a + (o[t] || 0), 0) / thanh.length;
    const f0 = CS.F(S.nac), f1 = CS.F(S.nac + 1);
    CS.BASE.forEach(k => { S.cs[k] = Math.max(S.cs[k] || 0, Math.round((f0 + (f1 - f0) * tb / 100) * 100) / 100); });
  };

  // mọi thanh của nấc đạt 100 → lên nấc, hồi đầy
  TUH.lenNac = function () {
    S.nac++;
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    S.th = { tien: {} };
    log('Tu hành viên mãn: lên ' + (window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac) + '.', 'a');
    TUH.capNhatCs();
  };

  TUH.bam = function (ten) {
    const thanh = thanhCua(S.nac);
    if (thanh.indexOf(ten) < 0) return;
    const chi = Math.round(CF.tam * mx('tam_luc'));
    if (S.tam < chi) { log('Không đủ tâm lực để tu hành «' + ten + '» (cần ' + chi + ' tâm lực).', 'b'); return; }
    S.tam = Math.max(0, S.tam - chi);
    const o = tien();
    o[ten] = Math.min(100, (o[ten] || 0) + CF.buoc);
    TUH.capNhatCs();
    if (thanh.every(t => (o[t] || 0) >= 100)) TUH.lenNac();
    render();
  };

  TUH.html = function () {
    if (S.nac >= 5) return '<h3>Tu hành</h3><p>Chưa làm (H2 trở đi).</p>';
    const thanh = thanhCua(S.nac), o = tien();
    let h = '<h3>Tu hành</h3><p class="m">Mỗi lần tu tốn ' + Math.round(CF.tam * 100) + ' % tâm lực, tiến ' + CF.buoc + ' %. Mọi thanh đầy → lên nấc ' + (S.nac + 1) + '.</p>';
    thanh.forEach(t => {
      const p = Math.min(100, o[t] || 0);
      h += '<div class="o3"><span>' + t + '</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:' + p + '%;background:#7a1f12"></i></span><span class="m">' + p + ' %</span> <button class="u-btn son" data-th="' + t + '">Tu hành</button></div>';
    });
    return h;
  };

  // cơ chế cũ thay bằng thanh tu hành
  DP.cong = function () { return 0; };
  DP.thu = function () { return false; };

  const ten = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  // thay phần tu vi + đột phá cũ của tab; giữ phần hệ khác nối thêm phía sau
  const dh0 = DP.htmlDaoTu;
  DP.htmlDaoTu = function () {
    const r = dh0.apply(this, arguments), cu = '<h3>Đột phá</h3>' + DP.htmlDotPha(), i = r.indexOf(cu);
    return '<p>' + ten(S.nac) + '</p>' + TUH.html() + (i >= 0 ? r.slice(i + cu.length) : '');
  };

  if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { TUH.bam(b.dataset.th); if (window.UI && UI.ngan) UI.ngan.ve(); }); }; }
})();