/* tu_hanh.js — H1–H3 (the_gioi/144 §3–4, §11): thanh "tu hành", bình cảnh, luyện hoá vật, bán bộ và phá quan; nấc 1 → 19, sau cờ ?th=1.
   ?full=1: lấy vật không tốn bạc, học ngay công pháp phá quan đòi (để thử).
   Nạp ngay sau he/binh_canh.js. MỌI SỐ LÀ TẠM, gom ở CF. */
(function () {
  'use strict';
  if (!/[?&]th=1(&|$)/.test(location.search)) return;
  if (typeof S === 'undefined' || !window.DP || !window.CS || !window.NV) return;

  const CF = {
    buoc: 20,   // % tiến mỗi lần bấm
    tam: 0.1,   // tốn 10 % tâm lực tối đa mỗi lần bấm
    // [nấc tới, các thanh, tư chất quyết bình cảnh: can_cot | ngo | hanh (theo từng thanh)]
    chang: [[1, ['Thân thể'], null], [4, ['Da thịt', 'Gân cốt', 'Khí lực'], 'can_cot'], [7, ['Thức hải'], 'ngo'], [10, ['Mạch thứ nhất', 'Mạch thứ hai'], 'can_cot'],
      [11, ['Mạch thứ nhất', 'Mạch thứ hai', 'Nhâm Đốc'], 'can_cot'], [15, ['Tinh luyện'], 'ngo'], [18, ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'], 'hanh'], [19, ['Tâm cảnh', 'Thần trí'], 'ngo']],
    // nấc cuối đại cảnh giới: thanh phá quan và công pháp phải học trước (tạm)
    quan: { 4: { thanh: 'Cảm khí', doi: 'một tâm pháp' }, 7: { thanh: 'Thông mạch đầu', doi: 'một tâm pháp tầng 2' }, 11: { thanh: 'Nén kình', doi: 'một tâm pháp đạt nửa số tầng' },
      15: { thanh: 'Hợp khí năm hành', doi: 'tâm pháp đủ năm hành, tới tầng cao nhất của cảnh giới đang đứng' }, 18: { thanh: 'Câu thông thiên địa', doi: 'một công pháp cực phẩm trở lên viên mãn' } },
    banBo: 20,                // đạt bài phá quan: thanh phá quan = 20 %
    daiVienMan: 1.1,
    // vật tăng căn cốt: mỗi viên + them, không đưa căn cốt quá max của loại đó; bán từ nấc tu. Căn cốt chỉ dùng tới nấc 11 nên có ba bậc.
    tayCot: [{ ten: 'Tẩy Tủy Đan', tu: 2, them: 3, max: 25, bac: 'rat_hiem' }, { ten: 'Phạt Mao Đan', tu: 5, them: 5, max: 35, bac: 'rat_hiem' }, { ten: 'Dịch Cân Đan', tu: 8, them: 8, max: 48, bac: 'rat_hiem' }],
    boiBo: { VIT: 0.5, END: 0.5 },   // vật đã quá dải: hết phá được bình cảnh, ăn chỉ bồi chỉ số (đơn vị như CS.tang)
    // bình cảnh % = san + heTc × (tư chất / trần) + phẩm công pháp − khó chặng, kẹp san–100 (§11.1)
    bc: { san: 50, heTc: 45, pham: { ha: 0, trung: 2, thuong: 4, cuc: 7, than: 10 } },
    khoChang: [[7, 0], [11, 5], [15, 10], [18, 15], [19, 20]],   // [nấc tới, độ khó]
    canCot: [5, 16],          // căn cốt khởi đầu: 5 + 0..15 (như tư chất khác)
    nap: { pho_thong: 10, it_gap: 18, hiem: 30 },   // dược lực một lần (% thanh)
    tran: { pho_thong: 20, it_gap: 45, hiem: 130 },   // trần M: tác dụng = dược lực × (1 − đã hấp thụ / M); hiếm > 100 để luôn lấp đầy được
    tanThang: 5,              // dược lực đã hấp thụ tan bớt mỗi tháng
    toiThieu: 1,               // tác dụng dưới mức này: coi như vô dụng
    giaBac: { pho_thong: 1, it_gap: 2, hiem: 4, rat_hiem: 8 },
    // vật theo thanh, mỗi thanh ba bậc (tên mới: tạm, chờ đưa vào dữ liệu)
    vat: {
      'Da thịt': ['Thang Dược Dục', 'Cao Bổ Huyết', 'Nhân sâm non', 'Nhân sâm 10 năm', 'Nhân sâm 50 năm'],
      'Gân cốt': ['Cao Dán Cốt Tủy', 'Tục Đoạn Tán', 'Nhân sâm non', 'Nhân sâm 10 năm', 'Nhân sâm 50 năm'],
      'Khí lực': ['Hoàng Tinh Đan', 'Bổ Khí Hoàn', 'Nhân sâm non', 'Nhân sâm 10 năm', 'Nhân sâm 50 năm'],
      'Thức hải': [['Trà Tĩnh Tâm', 'pho_thong'], ['Đan Khai Ngộ', 'it_gap'], ['Ngộ Đạo Trà Diệp', 'hiem']],
      mach: [['Mật yêu thú', 'pho_thong'], ['Đan Thông Mạch', 'it_gap'], ['Địa Tâm Nhũ', 'hiem']],
      'Tinh luyện': [['Kình Sa', 'pho_thong'], ['Kình Tinh', 'it_gap'], ['Kình Tủy', 'hiem']],
      Kim: [['Kim Tinh Thạch', 'pho_thong'], ['Kim Sí Điêu Vũ', 'it_gap'], ['Thái Dương Tinh Hoa', 'hiem']],
      'Mộc': [['Mộc Linh Tâm', 'pho_thong'], ['Tử Linh Chi Ngàn Năm', 'it_gap'], ['Nhân Sâm Vương', 'hiem']],
      'Thủy': [['Linh Tuyền Thủy', 'pho_thong'], ['Hàn Đàm Tinh', 'it_gap'], ['Huyền Băng Tủy', 'hiem']],
      'Hỏa': [['Hỏa Linh Quả', 'pho_thong'], ['Hỏa Tinh Phách', 'it_gap'], ['Hỏa Tinh Chi', 'hiem']],
      'Thổ': [['Thổ Tinh Phách', 'pho_thong'], ['Ngọc Tủy', 'it_gap'], ['Địa Tâm Nhũ', 'hiem']],
      dinh: [['Ngộ Đạo Trà Diệp', 'it_gap'], ['Thái Âm Tinh Hoa', 'hiem'], ['Thái Dương Tinh Hoa', 'hiem']]
    }
  };
  const HANH = { Kim: 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' };
  const VP = (window.DATA_HE || {}).vat_pham_tien_trinh || [];
  const FULL = /[?&]full=1(&|$)/.test(location.search);
  NV.TEN_TC.can_cot = 'Căn cốt'; NV.TEN_TC.kim = 'Kim';
  const TUH = window.TUH = { CF };

  function tien() { if (!S.th) S.th = {}; if (!S.th.tien) S.th.tien = {}; return S.th.tien; }
  const chang = n => CF.chang.find(x => n <= x[0]) || CF.chang[CF.chang.length - 1];
  function thanhCua(n) { return chang(n)[1]; }
  const quan = () => CF.quan[S.nac] || null;
  const banBo = () => !!(S.th && S.th.banBo);
  const dayThuong = () => { const o = tien(); return thanhCua(S.nac).every(t => (o[t] || 0) >= 100); };
  // các thanh đang tu được: thanh thường, thêm thanh phá quan khi đã bán bộ
  const dsThanh = () => thanhCua(S.nac).concat(banBo() && quan() ? [quan().thanh] : []);
  // dược lực đã hấp thụ vào từng thanh trong nấc này (chung cho mọi vật cùng dược tính)
  function daHap() {
    tien(); const d = S.th.d || (S.th.d = {}), t = window.TH ? TH.idx() : 0, qua = t - (S.th.dT == null ? t : S.th.dT);
    if (qua > 0) for (const k in d) d[k] = Math.max(0, d[k] - CF.tanThang * qua);
    S.th.dT = t; return d;
  }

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
  // phẩm cao nhất trong công pháp dẫn: Ngoại Luyện = võ kĩ, còn lại = tâm pháp (thanh ngũ hành: tâm pháp cùng hành)
  function phamDan(loai, hanh) {
    let b = 0;
    for (const id in S.kn || {}) { const k = window.KN && KN.get(id); if (k && k.loai === loai && S.kn[id].tang !== 0 && (!hanh || k.hanh === hanh)) b = Math.max(b, CF.bc.pham[k.pham] || 0); }
    return b;
  }
  // tư chất quyết bình cảnh của một thanh: { ten, v, r (0–1) }
  TUH.dan = function (ten) {
    const c = chang(S.nac)[2];
    if (c === 'ngo') { const v = S.ngo == null ? 50 : S.ngo; return { ten: 'Ngộ tính', v, r: Math.min(1, v / 100) }; }
    const k = c === 'hanh' ? HANH[ten] || null : 'can_cot';
    if (!k) { const v = S.ngo == null ? 50 : S.ngo; return { ten: 'Ngộ tính', v, r: Math.min(1, v / 100) }; }   // thanh phá quan ở chặng ngũ hành
    const v = TUH.tuChat(k); return { ten: NV.TEN_TC[k] || k, v, r: Math.min(1, v / NV.tran()) };
  };
  // bình cảnh (%) của một thanh; Phàm Phu không có
  TUH.binhCanh = function (ten) {
    if (S.nac < 2) return 100;
    ten = ten || thanhCua(S.nac)[0];
    const kho = CF.khoChang.find(x => S.nac <= x[0])[1], c = chang(S.nac)[2];
    const pham = S.nac <= 4 ? phamDan('vo_ki') : phamDan('tam_phap', c === 'hanh' ? HANH[ten] : null);
    return Math.round(Math.max(CF.bc.san, Math.min(100, CF.bc.san + CF.bc.heTc * TUH.dan(ten).r + pham - kho)));
  };

  // mỗi chỉ số = F(n) + (F(n+1) − F(n)) × trung bình % các thanh / 100, lấy max với giá trị đang có
  TUH.capNhatCs = function () {
    CS.dam();
    const o = tien(), ds = thanhCua(S.nac).concat(quan() ? [quan().thanh] : []);
    const tb = ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length;
    const f0 = CS.F(S.nac), f1 = CS.F(S.nac + 1);
    CS.BASE.forEach(k => { S.cs[k] = Math.max(S.cs[k] || 0, Math.round((f0 + (f1 - f0) * tb / 100) * 100) / 100); });
  };

  // lên nấc, hồi đầy
  TUH.lenNac = function () {
    if (S.nac >= 19) return;
    S.nac++;
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    S.th = { tien: {} };
    log('Tu hành viên mãn: lên ' + ten(S.nac) + '.', 'a');
    TUH.capNhatCs();
  };

  // ---- phá quan ----
  const tangCao = k => { let t = 1; while (t < (k.so_tang || 1) && KN.nacTang(k, t + 1) <= S.nac) t++; return t; };
  const tpCo = () => Object.keys(S.kn || {}).map(id => ({ k: KN.get(id), t: S.kn[id].tang || 0 })).filter(x => x.k && x.t > 0);
  const DOI = {
    4: () => tpCo().some(x => x.k.loai === 'tam_phap'),
    7: () => tpCo().some(x => x.k.loai === 'tam_phap' && x.t >= 2),
    11: () => tpCo().some(x => x.k.loai === 'tam_phap' && x.t >= Math.ceil((x.k.so_tang || 1) / 2)),
    15: () => Object.values(HANH).every(h => tpCo().some(x => x.k.loai === 'tam_phap' && x.k.hanh === h && x.t >= tangCao(x.k))),
    18: () => tpCo().some(x => (x.k.pham === 'cuc' || x.k.pham === 'than') && x.t >= (x.k.so_tang || 1))
  };
  TUH.duDieuKien = () => !!quan() && DOI[S.nac]();
  // chỉ để thử (?full=1): học ngay công pháp mà ranh này đòi
  TUH.hocThu = function () {
    if (!FULL || !quan()) return;
    const tat = Object.values(KN.BY), tp = tat.filter(k => k.loai === 'tam_phap').sort((a, b) => (b.so_tang || 1) - (a.so_tang || 1));
    const hoc = (k, t) => { S.kn[k.id] = Object.assign({ td: 0 }, S.kn[k.id], { tang: t }); log('(thử) Học «' + k.ten + '» tầng ' + t + '.', 'm'); };
    if (S.nac === 15) Object.values(HANH).forEach(h => { const k = tp.find(x => x.hanh === h); if (k) hoc(k, tangCao(k)); else log('Chưa có tâm pháp hành ' + h + ' trong dữ liệu.', 'b'); });
    else if (S.nac === 18) { const k = tat.find(x => x.pham === 'than' || x.pham === 'cuc'); if (k) hoc(k, k.so_tang || 1); }
    else if (tp[0]) hoc(tp[0], Math.max(2, Math.ceil((tp[0].so_tang || 1) / 2)));
    render();
  };
  // bài phá quan (tạm: nút Đạt / Hỏng thay mini game). Lần đầu tốn một tháng bế quan, có thể lộ tin bị quấy.
  TUH.phaQuan = function (dat) {
    const q = quan(); if (!q || banBo() || !dayThuong() || !TUH.duDieuKien()) return;
    if (DP.beQuanPhaQuan()) { render(); return; }
    const dan = DP.danCo()[0]; if (dan) { themVat(dan.ten, -1); log('Dùng ' + dan.ten + ' hỗ trợ phá quan.', 'm'); }
    if (dat) {
      S.th.banBo = true; tien()[q.thanh] = CF.banBo;
      log('Phá quan đạt: Bán bộ ' + ten(S.nac + 1) + '.', 'a'); TUH.capNhatCs();
    } else {
      S.th.hong = (S.th.hong || 0) + 1;
      log('Phá quan hỏng' + (dan ? ', nhờ đan nên không bị thương.' : '.'), 'b');
      if (!dan && window.TT) TT.nang('đột phá thất bại');
    }
    render();
  };

  // vật hiếm tăng căn cốt, mỗi loại có mức tối đa
  const tayDuoc = c => Math.max(0, Math.min(c.them, c.max - TUH.tuChat('can_cot'), NV.tran() - TUH.tuChat('can_cot')));
  TUH.tayCot = function (tenVat) {
    const c = CF.tayCot.find(x => x.ten === tenVat); if (!c) return;
    const them = tayDuoc(c);
    if (!(S.tui[c.ten] > 0) || !them) { log(them ? 'Trong túi không có ' + c.ten + '.' : c.ten + ' không còn tác dụng với căn cốt của bạn.', 'b'); return; }
    themVat(c.ten, -1); NV.themTc('can_cot', them, 'tẩy tủy'); render();
  };

  // nấc cao nhất mà một vật còn phá được bình cảnh (suy từ bảng vật theo thanh)
  const DEN = { 'Da thịt': 4, 'Gân cốt': 4, 'Khí lực': 4, 'Thức hải': 7, mach: 11, 'Tinh luyện': 15, Kim: 18, 'Mộc': 18, 'Thủy': 18, 'Hỏa': 18, 'Thổ': 18, dinh: 19 };
  const toiDa = {};
  for (const k in CF.vat) for (const v of CF.vat[k]) { const n = Array.isArray(v) ? v[0] : v; toiDa[n] = Math.max(toiDa[n] || 0, DEN[k]); }
  TUH.vatQuaDai = () => Object.keys(S.tui || {}).filter(n => toiDa[n] && S.nac > toiDa[n]);
  TUH.boiBo = function (tenVat) {
    if (!TUH.vatQuaDai().includes(tenVat) || !tonTam('dùng ' + tenVat)) return;
    themVat(tenVat, -1); const t = CS.chu(CS.tang(CF.boiBo));
    log('Dùng ' + tenVat + ': không còn phá được bình cảnh, chỉ bồi bổ thân thể' + (t ? ' (' + t + ')' : '') + '.', 'g'); render();
  };

  function tonTam(viec) {
    const chi = Math.round(CF.tam * mx('tam_luc'));
    if (S.tam < chi) { log('Không đủ tâm lực để ' + viec + ' (cần ' + chi + ' tâm lực).', 'b'); return false; }
    S.tam = Math.max(0, S.tam - chi); return true;
  }
  function sauTien() {
    TUH.capNhatCs();
    const q = quan();
    if (dayThuong() && (!q || (banBo() && (tien()[q.thanh] || 0) >= 100))) TUH.lenNac();
    render();
  }

  TUH.bam = function (ten) {
    if (dsThanh().indexOf(ten) < 0) return;
    const o = tien(), bc = TUH.binhCanh(ten), cu = o[ten] || 0;
    if (cu >= bc) { log('«' + ten + '» đã tới bình cảnh ' + bc + ' %: phải luyện hoá thiên tài địa bảo.', 'b'); return; }
    if (!tonTam('tu hành «' + ten + '»')) return;
    o[ten] = Math.min(bc, cu + CF.buoc);
    sauTien();
  };

  // vật dùng được cho một thanh: { it, nap: % lần dùng tới (0 = hết tác dụng), co: số trong túi }
  const tacDung = (bac, d) => { const x = Math.round((CF.nap[bac] || 0) * Math.max(0, 1 - d / (CF.tran[bac] || 1)) * 10) / 10; return x >= CF.toiThieu ? x : 0; };
  TUH.dsVat = function (ten) {
    const ds = CF.vat[ten] || (quan() && ten === quan().thanh ? CF.vat[thanhCua(S.nac)[0]] || CF.vat.mach : null) || (/Mạch|Nhâm/.test(ten) ? CF.vat.mach : /Tâm cảnh|Thần trí/.test(ten) ? CF.vat.dinh : CF.vat.mach);
    return ds.map(v => {
      const [tenVat, bac] = Array.isArray(v) ? v : [v, (VP.find(x => x.ten === v) || {}).do_hiem];
      const it = VP.find(x => x.ten === tenVat) || { id: tenVat, ten: tenVat, do_hiem: bac };
      return { it, bac, nap: tacDung(bac, daHap()[ten] || 0), co: S.tui[tenVat] || 0 };
    });
  };
  const giaVat = bac => FULL ? 0 : Math.round(DATA.gia_base[dai(S.nac)] * DP.CF.giaHs * (CF.giaBac[bac] || 1));
  TUH.layVat = function (tenVat, bac) {
    const gia = giaVat(bac);
    if (S.bac < gia) { log('Không đủ bạc mua ' + tenVat + ' (' + gia + ' bạc).', 'b'); return; }
    S.bac -= gia; themVat(tenVat, 1); log(gia ? 'Mua ' + tenVat + ' giá ' + gia + ' bạc.' : 'Lấy ' + tenVat + '.', 'm'); render();
  };
  // luyện hoá một vật vào thanh đang kẹt bình cảnh
  TUH.luyenHoa = function (ten, tenVat) {
    const x = TUH.dsVat(ten).find(v => v.it.ten === tenVat), o = tien();
    if (!x || dsThanh().indexOf(ten) < 0 || (o[ten] || 0) >= 100) return;
    if (!x.co || !x.nap) { log(x.co ? tenVat + ' không còn tác dụng với «' + ten + '» ở nấc này.' : 'Trong túi không có ' + tenVat + '.', 'b'); return; }
    if (!tonTam('luyện hoá ' + tenVat)) return;
    themVat(tenVat, -1); const d = daHap(); d[ten] = (d[ten] || 0) + x.nap;
    o[ten] = Math.min(100, Math.round(((o[ten] || 0) + x.nap) * 10) / 10);
    log('Luyện hoá ' + tenVat + ': «' + ten + '» +' + x.nap + ' %.', 'g');
    sauTien();
  };

  TUH.html = function () {
    const q = quan(), o = tien();
    let h = '<h3>Tu hành</h3><p class="m">Mỗi lần tu tốn ' + Math.round(CF.tam * 100) + ' % tâm lực, tiến ' + CF.buoc + ' %.</p>';
    if (banBo()) h = '<p><b>Bán bộ ' + ten(S.nac + 1) + '</b></p>' + h;
    dsThanh().forEach(t => {
      const p = Math.min(100, o[t] || 0), bc = TUH.binhCanh(t), dan = S.nac >= 2 ? TUH.dan(t) : null;
      h += '<div class="o3"><span>' + t + '</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:' + p + '%;background:#7a1f12"></i></span><span class="m">' + p + ' %'
        + (dan ? ' · ' + dan.ten + ' ' + dan.v + ' → bình cảnh ' + bc + ' %' : '') + '</span> <button class="u-btn son" data-th="' + t + '">Tu hành</button></div>';
      const ket = p >= bc, ds = TUH.dsVat(t).filter(x => ket || x.co);
      if (S.nac >= 2 && p < 100 && ds.length) h += '<p class="m" style="margin:2px 0 8px">' + (ket ? 'Bình cảnh. ' : 'Ăn sớm sẽ nhờn thuốc. ') + ds.map(x => x.it.ten + ' (+' + x.nap + ' %, có ' + x.co + ') '
        + (x.co && x.nap ? '<button class="u-btn son" data-lh="' + x.it.ten + '" data-t="' + t + '">Luyện hoá</button>' : '')
        + '<button class="u-btn" data-lay="' + x.it.ten + '" data-bac="' + x.bac + '">' + (FULL ? 'Lấy' : 'Mua ' + giaVat(x.bac) + ' bạc') + '</button>').join(' · ') + '</p>';
    });
    if (q && !banBo() && dayThuong()) {
      const du = TUH.duDieuKien();
      h += '<h3>Phá quan: ' + q.thanh + '</h3><p class="m">Cần học trước: ' + q.doi + (du ? ' · đã đủ' : ' · chưa đủ') + '. Bài phá quan tốn một tháng bế quan.</p>';
      h += du ? '<button class="u-btn son" data-pq="1">Đạt</button> <button class="u-btn" data-pq="0">Hỏng</button>' : (FULL ? '<button class="u-btn" data-hoc="1">Học ngay (thử)</button>' : '');
    }
    if (chang(S.nac)[2] === 'can_cot') CF.tayCot.filter(c => S.nac >= c.tu).forEach(c => {
      const them = tayDuoc(c), co = S.tui[c.ten] || 0;
      h += '<p class="m">' + c.ten + ' (căn cốt +' + c.them + ', tối đa ' + c.max + (them ? '' : ' — hết tác dụng') + ', có ' + co + ') '
        + (co && them ? '<button class="u-btn son" data-tt="' + c.ten + '">Dùng</button>' : '')
        + (them ? '<button class="u-btn" data-lay="' + c.ten + '" data-bac="' + c.bac + '">' + (FULL ? 'Lấy' : 'Mua ' + giaVat(c.bac) + ' bạc') + '</button>' : '') + '</p>';
    });
    TUH.vatQuaDai().forEach(n => { h += '<p class="m">' + n + ' (đã quá dải, có ' + S.tui[n] + ') <button class="u-btn" data-bb="' + n + '">Bồi bổ</button></p>'; });
    return h;
  };

  // cơ chế cũ thay bằng thanh tu hành
  DP.cong = function () { return 0; };
  DP.thu = function () { return false; };
  // Đại Viên Mãn: nấc cuối đại cảnh giới, các thanh thường đầy (bán bộ vẫn giữ)
  const vm0 = DP.hsVM;
  DP.hsVM = function (ai) { if (ai && ai !== S) return vm0.apply(this, arguments); return quan() && S.th && dayThuong() ? CF.daiVienMan : 1; };

  const ten = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  // thay phần tu vi + đột phá cũ của tab; giữ phần hệ khác nối thêm phía sau
  const dh0 = DP.htmlDaoTu;
  DP.htmlDaoTu = function () {
    const r = dh0.apply(this, arguments), cu = '<h3>Đột phá</h3>' + DP.htmlDotPha(), i = r.indexOf(cu);
    return '<p>' + ten(S.nac) + '</p>' + TUH.html() + (i >= 0 ? r.slice(i + cu.length) : '');
  };

  if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); const gan = (q, f) => nt.querySelectorAll(q).forEach(b => b.onclick = () => { f(b.dataset); if (window.UI && UI.ngan) UI.ngan.ve(); });
    gan('[data-th]', d => TUH.bam(d.th)); gan('[data-lh]', d => TUH.luyenHoa(d.t, d.lh)); gan('[data-lay]', d => TUH.layVat(d.lay, d.bac)); gan('[data-pq]', d => TUH.phaQuan(d.pq === '1')); gan('[data-hoc]', () => TUH.hocThu()); gan('[data-tt]', d => TUH.tayCot(d.tt)); gan('[data-bb]', d => TUH.boiBo(d.bb)); }; }
})();