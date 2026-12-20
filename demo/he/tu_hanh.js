/* tu_hanh.js — H1 + H2 (the_gioi/144 §11): thanh "tu hành", bình cảnh, luyện hoá vật; nấc 1 → 4, sau cờ ?th=1.
   ?full=1: lấy vật không tốn bạc (để thử).
   Nạp ngay sau he/binh_canh.js. MỌI SỐ LÀ TẠM, gom ở CF. */
(function () {
  'use strict';
  if (!/[?&]th=1(&|$)/.test(location.search)) return;
  if (typeof S === 'undefined' || !window.DP || !window.CS || !window.NV) return;

  const CF = {
    buoc: 20,   // % tiến mỗi lần bấm
    tam: 0.1,   // tốn 10 % tâm lực tối đa mỗi lần bấm
    thanh: {
      1: ['Thân thể'],
      2: ['Da thịt', 'Gân cốt', 'Khí lực'],
      3: ['Da thịt', 'Gân cốt', 'Khí lực'],
      4: ['Da thịt', 'Gân cốt', 'Khí lực']
    },
    // bình cảnh % = san + heTc × (tư chất / trần) + phẩm công pháp − khó chặng, kẹp san–100 (§11.1)
    bc: { san: 50, heTc: 45, pham: { ha: 0, trung: 2, thuong: 4, cuc: 7, than: 10 } },
    khoChang: [[7, 0], [11, 5], [15, 10], [18, 15], [19, 20]],   // [nấc tới, độ khó]
    canCot: [5, 16],          // căn cốt khởi đầu: 5 + 0..15 (như tư chất khác)
    lap: [1, 0.5, 0.25],      // cùng một loại vật trong một nấc
    // vật của Ngoại Luyện: phải mua được. thanh null = dùng cho thanh nào cũng được
    nap: { pho_thong: 10, it_gap: 18, hiem: 30 },
    vat: [['IT-002', 'Da thịt'], ['IT-003', 'Da thịt'], ['IT-004', 'Gân cốt'], ['IT-005', 'Gân cốt'], ['IT-008', 'Khí lực'], ['IT-009', 'Khí lực'], ['IT-025', null], ['IT-026', null], ['IT-027', null]]
  };
  const VP = (window.DATA_HE || {}).vat_pham_tien_trinh || [];
  const FULL = /[?&]full=1(&|$)/.test(location.search);
  NV.TEN_TC.can_cot = 'Căn cốt'; NV.TEN_TC.kim = 'Kim';
  const TUH = window.TUH = { CF };

  function tien() { if (!S.th) S.th = { tien: {} }; if (!S.th.tien) S.th.tien = {}; return S.th.tien; }
  function thanhCua(n) { return CF.thanh[n] || CF.thanh[1]; }
  // đã dùng mỗi loại vật bao nhiêu lần trong nấc này
  function daDung() { tien(); return S.th.dung || (S.th.dung = {}); }

  // căn cốt, Kim: suy từ hạt giống của ván, không tiêu rnd() (đường cũ không đổi)
  TUH.tuChat = function (k) {
    NV.dam();
    if (S.tc[k] === undefined) {
      let h = 2166136261; const key = (window.NPC_SEED || 1) + '|' + S.vai + '|' + k;
      for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
      S.tc[k] = CF.canCot[0] + (h >>> 0) % CF.canCot[1];
    }
    return S.tc[k];
  };
  // phẩm cao nhất trong các võ kĩ đã học (công pháp dẫn của Ngoại Luyện)
  function phamDan() {
    let b = 0;
    for (const id in S.kn || {}) { const k = window.KN && KN.get(id); if (k && k.loai === 'vo_ki' && S.kn[id].tang !== 0) b = Math.max(b, CF.bc.pham[k.pham] || 0); }
    return b;
  }
  // bình cảnh (%) của các thanh nấc đang đứng; Phàm Phu không có
  TUH.binhCanh = function () {
    if (S.nac < 2) return 100;
    const r = Math.min(1, TUH.tuChat('can_cot') / NV.tran()), kho = CF.khoChang.find(x => S.nac <= x[0])[1];
    return Math.round(Math.max(CF.bc.san, Math.min(100, CF.bc.san + CF.bc.heTc * r + phamDan() - kho)));
  };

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

  function tonTam(viec) {
    const chi = Math.round(CF.tam * mx('tam_luc'));
    if (S.tam < chi) { log('Không đủ tâm lực để ' + viec + ' (cần ' + chi + ' tâm lực).', 'b'); return false; }
    S.tam = Math.max(0, S.tam - chi); return true;
  }
  function sauTien() {
    TUH.capNhatCs();
    const o = tien();
    if (thanhCua(S.nac).every(t => (o[t] || 0) >= 100)) TUH.lenNac();
    render();
  }

  TUH.bam = function (ten) {
    if (thanhCua(S.nac).indexOf(ten) < 0) return;
    const o = tien(), bc = TUH.binhCanh(), cu = o[ten] || 0;
    if (cu >= bc) { log('«' + ten + '» đã tới bình cảnh ' + bc + ' %: phải luyện hoá thiên tài địa bảo.', 'b'); return; }
    if (!tonTam('tu hành «' + ten + '»')) return;
    o[ten] = Math.min(bc, cu + CF.buoc);
    sauTien();
  };

  // vật dùng được cho một thanh: { it, nap: % lần dùng tới (0 = hết tác dụng), co: số trong túi }
  TUH.dsVat = function (ten) {
    return CF.vat.filter(v => !v[1] || v[1] === ten).map(v => VP.find(x => x.id === v[0])).filter(Boolean)
      .map(it => ({ it, nap: (CF.nap[it.do_hiem] || 0) * (CF.lap[daDung()[it.id] || 0] || 0), co: S.tui[it.ten] || 0 }));
  };
  TUH.layVat = function (id) {
    const it = VP.find(x => x.id === id); if (!it) return;
    const gia = FULL ? 0 : DP.giaMua(it);
    if (S.bac < gia) { log('Không đủ bạc mua ' + it.ten + ' (' + gia + ' bạc).', 'b'); return; }
    S.bac -= gia; themVat(it.ten, 1); log((gia ? 'Mua ' + it.ten + ' giá ' + gia + ' bạc.' : 'Lấy ' + it.ten + '.'), 'm'); render();
  };
  // luyện hoá một vật vào thanh đang kẹt bình cảnh
  TUH.luyenHoa = function (ten, id) {
    const x = TUH.dsVat(ten).find(v => v.it.id === id), o = tien();
    if (!x || thanhCua(S.nac).indexOf(ten) < 0 || (o[ten] || 0) < TUH.binhCanh() || (o[ten] || 0) >= 100) return;
    if (!x.co || !x.nap) { log(x.co ? x.it.ten + ' không còn tác dụng ở nấc này.' : 'Trong túi không có ' + x.it.ten + '.', 'b'); return; }
    if (!tonTam('luyện hoá ' + x.it.ten)) return;
    themVat(x.it.ten, -1); const d = daDung(); d[id] = (d[id] || 0) + 1;
    o[ten] = Math.min(100, (o[ten] || 0) + x.nap);
    log('Luyện hoá ' + x.it.ten + ': «' + ten + '» +' + x.nap + ' %.', 'g');
    sauTien();
  };

  TUH.html = function () {
    if (S.nac >= 5) return '<h3>Tu hành</h3><p>Chưa làm (H2 trở đi).</p>';
    const thanh = thanhCua(S.nac), o = tien();
    let h = '<h3>Tu hành</h3><p class="m">Mỗi lần tu tốn ' + Math.round(CF.tam * 100) + ' % tâm lực, tiến ' + CF.buoc + ' %. Mọi thanh đầy → lên nấc ' + (S.nac + 1) + '.</p>';
    const bc = TUH.binhCanh();
    if (S.nac >= 2) h += '<p class="m">Căn cốt ' + TUH.tuChat('can_cot') + ' / ' + NV.tran() + ' → bình cảnh ' + bc + ' %.</p>';
    thanh.forEach(t => {
      const p = Math.min(100, o[t] || 0);
      h += '<div class="o3"><span>' + t + '</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:' + p + '%;background:#7a1f12"></i></span><span class="m">' + p + ' %</span> <button class="u-btn son" data-th="' + t + '">Tu hành</button></div>';
      if (p >= bc && p < 100) h += '<p class="m" style="margin:2px 0 8px">Bình cảnh. ' + TUH.dsVat(t).map(x => x.it.ten + ' (+' + x.nap + ' %, có ' + x.co + ') '
        + (x.co && x.nap ? '<button class="u-btn son" data-lh="' + x.it.id + '" data-t="' + t + '">Luyện hoá</button>' : '')
        + '<button class="u-btn" data-lay="' + x.it.id + '">' + (FULL ? 'Lấy' : 'Mua ' + DP.giaMua(x.it) + ' bạc') + '</button>').join(' · ') + '</p>';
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

  if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); const gan = (q, f) => nt.querySelectorAll(q).forEach(b => b.onclick = () => { f(b.dataset); if (window.UI && UI.ngan) UI.ngan.ve(); });
    gan('[data-th]', d => TUH.bam(d.th)); gan('[data-lh]', d => TUH.luyenHoa(d.t, d.lh)); gan('[data-lay]', d => TUH.layVat(d.lay)); }; }
})();