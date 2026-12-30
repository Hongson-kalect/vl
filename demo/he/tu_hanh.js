/* tu_hanh.js — H1–H3 (the_gioi/144 §3–4, §11): thanh "tu hành", bình cảnh, luyện hoá vật, bán bộ và phá quan; nấc 1 → 19, luật mặc định (2026-12-20); ?th=0 chạy lại đường cũ.
   ?full=1: lấy vật không tốn bạc, học ngay công pháp phá quan đòi (để thử).
   Nạp ngay sau he/binh_canh.js. MỌI SỐ LÀ TẠM, gom ở CF. */
(function () {
  'use strict';
  if (/[?&]th=0(&|$)/.test(location.search)) return;
  if (typeof S === 'undefined' || !window.DP || !window.CS || !window.NV) return;

  const VTH = DATA_HE.vat_tu_hanh, NGUON = DATA_HE.thang.nguon, danCot = d => VTH.can_cot.find(x => x.dai === d).ten;
  // nguyên liệu không dùng thẳng: phải luyện thành đan (dan_tu.js). Bảng vật theo thanh ghi nguyên liệu, ở đây đổi sang tên đan. Tắt: ?dtu=0
  const DAN_TU = /[?&]dtu=0(&|$)/.test(location.search) ? {} : VTH.dan || {}, danCua = ten => (DAN_TU[ten] || [ten])[0], GOC = {}; for (const k in DAN_TU) GOC[DAN_TU[k][0]] = k;
  const CF = {
    buoc: 10 / 3,   // % tiến mỗi lần bấm (2026-12-30: còn 1/3 mức 10 cũ, người dùng chốt khi bỏ tự tu lúc sang tháng)
    tam: 0.1,   // tốn 10 % tâm lực tối đa mỗi lần bấm
    // [nấc tới, { thanh: tư chất quyết bình cảnh }] — đường võ giả; đường tu khác sau này khai bảng riêng
    // can_bi bì nhục · can_gan gân cốt · can_huyet khí huyết · can_kinh kinh mạch · ngo ngộ tính · còn lại = tư chất năm hành
    chang: [[1, { 'Thân thể': null }],
      [4, { 'Da thịt': 'can_bi', 'Gân cốt': 'can_gan', 'Khí lực': 'can_huyet' }],
      [7, { 'Thức hải': 'ngo', 'Nội khí': 'can_huyet', 'Dẫn khí': 'can_kinh' }],
      [10, { 'Mạch': 'can_kinh', 'Đoán cốt': 'can_gan' }],
      [11, { 'Mạch': 'can_kinh', 'Đoán cốt': 'can_gan', 'Nhâm Đốc': 'can_kinh' }],
      [15, { 'Tinh luyện': 'ngo', 'Rèn gân': 'can_gan', 'Rèn da': 'can_bi' }],
      [18, { Kim: 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' }],
      [19, { 'Tâm cảnh': 'ngo', 'Thần trí': 'ngo' }]],
    // nấc cuối đại cảnh giới: thanh phá quan, tư chất của nó và công pháp phải học trước (tạm)
    quan: { 4: { thanh: 'Cảm khí', tc: 'can_kinh', doi: 'một tâm pháp' }, 7: { thanh: 'Thông mạch đầu', tc: 'can_kinh', doi: 'một tâm pháp tầng 2' }, 11: { thanh: 'Nén kình', tc: 'can_kinh', doi: 'một tâm pháp đạt nửa số tầng' },
      15: { thanh: 'Hợp khí năm hành', tc: 'ngo', doi: 'tâm pháp đủ năm hành, mỗi bộ đạt nửa số tầng' }, 18: { thanh: 'Câu thông thiên địa', tc: 'ngo', doi: 'một công pháp cực phẩm trở lên viên mãn' } },
    nguong: 50, nguongHong: 10,   // thử ở ngưỡng (thu_thach.js): một lần mỗi nấc (thêm một lần cho thanh phá quan); hỏng mất 10 % ở thanh đang dừng
    // NPC (H5, tạm): chưa có nơi lấy vật (phần Thế giới) nên mỗi tháng gặp được vật theo xác suất; người có thế lực dễ hơn
    npc: { traBac: false, tuVi: 0.5, vatThang: 1, hocThem: 0.05 },   // tu vi đổ vào thanh ×0,5; tiệm bán đủ: tối đa 1 vật phá bình cảnh + 1 vật tăng căn cốt mỗi tháng
    hsBuoc: [0.25, 2.5],     // nút Tu hành: buoc × (tâm pháp / chuẩn) × ngộ × kình, kẹp trong khoảng này
    giaTri: 0.1,             // cân nhắc (NPC): 1 % tiến độ đáng bằng 0,1 thước tài lực (CN.L)
    mai: { goc: 4, san: 0.02, mu: 2 },   // mài bình cảnh, % / tháng (tạm): san + goc × ((bình cảnh gốc − 50) / 50)^mu — căn cơ càng kém nghẽn càng lâu
    banBo: 20,                // đạt bài phá quan: thanh phá quan = 20 %
    daiVienMan: 1.1,
    // căn cốt bốn mặt: nền chung ± lệch từng mặt
    mat: ['can_bi', 'can_gan', 'can_huyet', 'can_kinh'], nen: [6, 9], lech: 4,
    // mỗi đại cảnh giới (dải): chuẩn để tính bình cảnh, vật tăng căn cốt, hạn mức mỗi mặt. Vật dải nào chỉ dùng được trong dải đó.
    dai: [{ tu: 2, toi: 4, ten: 'Ngoại Luyện', chuan: 20, vat: danCot(1) }, { tu: 5, toi: 7, ten: 'Nội Tức', chuan: 26, vat: danCot(2) },
      { tu: 8, toi: 11, ten: 'Thông Mạch', chuan: 34, vat: danCot(3) }, { tu: 12, toi: 15, ten: 'Hoá Kình', chuan: 42, vat: danCot(4) },
      { tu: 16, toi: 18, ten: 'Đại Tông Sư', chuan: 40, vat: danCot(5), mat: ['kim', 'moc', 'thuy', 'hoa', 'tho'], hanMuc: 12 }],
    them: 3, hanMuc: 8,
    // ngộ tính (cùng luật cho người chơi và NPC; NPC áp ở H5): khởi đầu theo xuất thân, không quay ngẫu nhiên; + mỗi đại cảnh giới; vật hiếm mỗi loại một người một lần, không giới hạn dải
    ngoDai: 4, ngoVat: VTH.ngo.map(x => x.ten), ngoThem: 5, ngoMax: 100,
    boiBo: { VIT: 0.5, END: 0.5 },   // vật đã quá dải: hết phá được bình cảnh, ăn chỉ bồi chỉ số (đơn vị như CS.tang)
    // bình cảnh % = san + heTc × (tư chất / trần) + phẩm công pháp − khó chặng, kẹp san–100 (§11.1)
    bc: { san: 50, heTc: 45, pham: { ha: 0, trung: 2, thuong: 4, cuc: 7, than: 10 } },
    khoChang: [[7, 0], [11, 5], [15, 10], [18, 15], [19, 20]],   // [nấc tới, độ khó]
    nap: { pho_thong: 10, it_gap: 18, hiem: 30 },   // dược lực một lần (% thanh)
    tran: { pho_thong: 20, it_gap: 45, hiem: 130 },   // trần M: tác dụng = dược lực × (1 − đã hấp thụ / M); hiếm > 100 để luôn lấp đầy được
    tanThang: 5,              // dược lực đã hấp thụ tan bớt mỗi tháng
    toiThieu: 1,               // tác dụng dưới mức này: coi như vô dụng
    giaBac: { pho_thong: 1, it_gap: 2, hiem: 4, rat_hiem: 8 },
    // vật theo thanh, đan căn cốt, vật ngộ tính: the_gioi/du_lieu/vat_tu_hanh.json (155 R1)
    vat: Object.fromEntries(Object.keys(VTH.vat).map(k => [k, VTH.vat[k].map(v => [danCua(v[0]), v[1]])]))
  };
  const HANH = { Kim: 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' };
  const VP = (window.DATA_HE || {}).vat_pham_tien_trinh || [];
  const FULL = /[?&]full=1(&|$)/.test(location.search);
Object.assign(NV.TEN_TC, { can_bi: 'Bì nhục', can_gan: 'Gân cốt', can_huyet: 'Khí huyết', can_kinh: 'Kinh mạch' }); NV.TEN_TC.kim = 'Kim';
  const TUH = window.TUH = { CF, dem: { vat: 0, tayCot: 0, hoc: 0, ngo: 0 } };   // dem: số lần NPC dùng vật / tăng căn cốt / học (để đo)

  function tien() { if (!S.th) S.th = {}; if (!S.th.tien) S.th.tien = {}; return S.th.tien; }
  const chang = n => CF.chang.find(x => n <= x[0]) || CF.chang[CF.chang.length - 1];
  function thanhCua(n) { return Object.keys(chang(n)[1]); }
  const tcThanh = ten => { const c = chang(S.nac)[1]; return ten in c ? c[ten] : CF.quan[S.nac] && CF.quan[S.nac].tc; };
  const daiCua = n => CF.dai.find(d => n >= d.tu && n <= d.toi) || null;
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

  // bốn mặt căn cốt và Kim: suy từ hạt giống của ván, không tiêu rnd() (đường cũ không đổi)
  const bam32 = k => { let h = 2166136261; const key = (window.NPC_SEED || 1) + '|' + S.vai + '|' + k; for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619); h ^= h >>> 13; return (Math.imul(h, 0x5bd1e995) >>> 0); };
  TUH.tuChat = function (k) {
    NV.dam();
    if (S.tc[k] === undefined) {
      const nen = CF.nen[0] + bam32('nen') % CF.nen[1];
      S.tc[k] = CF.mat.includes(k) ? Math.max(1, nen + (bam32(k) >>> 8) % (2 * CF.lech + 1) - CF.lech) : nen;
    }
    return S.tc[k];
  };
  // phẩm cao nhất trong công pháp dẫn: Ngoại Luyện = võ kĩ, còn lại = tâm pháp (thanh ngũ hành: tâm pháp cùng hành)
  function phamDan(loai, hanh) {
    let b = 0;
    for (const id in S.kn || {}) { const k = window.KN && KN.get(id); if (k && k.loai === loai && S.kn[id].tang !== 0 && (!hanh || k.hanh === hanh)) b = Math.max(b, CF.bc.pham[k.pham] || 0); }
    return b;
  }
  // tư chất quyết bình cảnh của một thanh: { ten, v, chuan, r (0–1) }
  TUH.dan = function (ten) {
    const k = tcThanh(ten);
    if (k === 'ngo') { const v = TUH.ngo(); return { ten: 'Ngộ tính', v, chuan: 100, r: Math.min(1, v / 100) }; }
    const x = daiCua(S.nac), d = x && (x.mat || CF.mat).includes(k) ? x : null, chuan = d ? d.chuan : NV.tran(), v = TUH.tuChat(k);
    return { ten: NV.TEN_TC[k] || k, v, chuan, r: Math.min(1, v / chuan) };
  };
  // bình cảnh (%) của một thanh; Phàm Phu không có
  const daMai = (th, t) => Math.floor(((th && th.mai && th.mai[t]) || 0) * 10) / 10;
  TUH.tocMai = goc => CF.mai.san + CF.mai.goc * Math.pow(Math.max(0, goc - CF.bc.san) / (100 - CF.bc.san), CF.mai.mu);   // % / tháng dồn hết vào một thanh
  TUH.binhCanh = t => Math.min(100, Math.round((TUH.binhCanhGoc(t) + daMai(S.th, t || (S.nac >= 2 ? thanhCua(S.nac)[0] : ''))) * 10) / 10);
  TUH.binhCanhGoc = function (ten) {
    if (S.nac < 2) return 100;
    ten = ten || thanhCua(S.nac)[0];
    const kho = CF.khoChang.find(x => S.nac <= x[0])[1];
    const pham = S.nac <= 4 ? phamDan('vo_ki') : phamDan('tam_phap', HANH[ten] || null);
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
    if (S.nac >= 19) return; const n0 = S.nac;
    const daiCu = window.KN ? KN.daiNac(S.nac) : 0;
    S.nac++;
    if (window.KN && KN.daiNac(S.nac) !== daiCu) themNgo(CF.ngoDai, 'sang đại cảnh giới');
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    S.th = { tien: {}, nac: S.nac, moc: 0 }; if (S.dp) S.dp.td = 0;
    log('Tu hành viên mãn: lên ' + ten(S.nac) + '.', 'a');
    TUH.capNhatCs(); if (window.CM) CM.lenNac(n0);
  };

  // ---- phá quan ----
  const tpCo = () => Object.keys(S.kn || {}).map(id => ({ k: KN.get(id), t: S.kn[id].tang || 0 })).filter(x => x.k && x.t > 0);
  const DOI = {
    4: ds => ds.some(x => x.k.loai === 'tam_phap'),
    7: ds => ds.some(x => x.k.loai === 'tam_phap' && x.t >= 2),
    11: ds => ds.some(x => x.k.loai === 'tam_phap' && x.t >= Math.ceil((x.k.so_tang || 1) / 2)),
    15: ds => Object.values(HANH).every(h => ds.some(x => x.k.loai === 'tam_phap' && x.k.hanh === h && x.t >= Math.ceil((x.k.so_tang || 1) / 2))),
    18: ds => ds.some(x => (x.k.pham === 'cuc' || x.k.pham === 'than') && x.t >= (x.k.so_tang || 1))
  };
  TUH.duDieuKien = () => !!quan() && DOI[S.nac](tpCo());
  // chỉ để thử (?full=1): học ngay công pháp mà ranh này đòi
  TUH.hocThu = function () {
    if (!FULL || !quan()) return;
    const tat = Object.values(KN.BY), tp = tat.filter(k => k.loai === 'tam_phap').sort((a, b) => (b.so_tang || 1) - (a.so_tang || 1));
    const hoc = (k, t) => { S.kn[k.id] = Object.assign({ td: 0 }, S.kn[k.id], { tang: t }); log('(thử) Học «' + k.ten + '» tầng ' + t + '.', 'm'); };
    if (S.nac === 15) Object.values(HANH).forEach(h => { const k = tp.find(x => x.hanh === h); if (k) hoc(k, Math.ceil((k.so_tang || 1) / 2)); else log('Chưa có tâm pháp hành ' + h + ' trong dữ liệu.', 'b'); });
    else if (S.nac === 18) { const k = tat.find(x => x.pham === 'than' || x.pham === 'cuc'); if (k) hoc(k, k.so_tang || 1); }
    else if (tp[0]) hoc(tp[0], Math.max(2, Math.ceil((tp[0].so_tang || 1) / 2)));
    render();
  };
  // bài phá quan, hai bước (thu_thach.js nối lại): vaoPhaQuan bế quan một tháng, có thể lộ tin bị quấy (null = không thành); ketPhaQuan áp kết quả, trả dòng báo.
  TUH.vaoPhaQuan = function () {
    const q = quan(); if (!q || banBo() || !dayThuong() || !TUH.duDieuKien()) return null;
    if (DP.beQuanPhaQuan() || S.chet) { render(); return null; }
    const dan = DP.danCo()[0]; if (dan) { themVat(dan.ten, -1); log('Dùng ' + dan.ten + ' hỗ trợ phá quan.', 'm'); }
    return { dan: dan ? dan.ten : null };
  };
  TUH.ketPhaQuan = function (dat, dan, tu) {   // tu: thanh phá quan bắt đầu từ bao nhiêu % (bậc Viên); không đưa thì CF.banBo
    const q = quan(); let chu;
    if (dat) {
      S.th.banBo = true; S.th.mg = false; tien()[q.thanh] = tu || CF.banBo;
      log(chu = 'Phá quan đạt: Bán bộ ' + ten(S.nac + 1) + '.', 'a'); TUH.capNhatCs();
    } else {
      S.th.hong = (S.th.hong || 0) + 1;
      log(chu = 'Phá quan hỏng' + (dan ? ', nhờ đan nên không bị thương.' : '.'), 'b');
      if (!dan && window.TT) TT.nang('đột phá thất bại');
    }
    render(); return chu;
  };
  // chọn sẵn kết quả: chỉ cho ?full=1, ?dc=0 và ca kiểm
  TUH.phaQuan = function (dat) { const b = TUH.vaoPhaQuan(); if (b) TUH.ketPhaQuan(dat, b.dan); };

  // ngộ tính
  TUH.ngo = function () {
    if (!S.ngoTH) { S.ngoTH = true; S.ngo = XT.ngoTH(); S.ngoV = 2; }   // ngoV: đã theo thang mới; thiếu thì an_y.js tưởng ván cũ, chia ba (mở Đạo tu ngay tháng đầu thì 47 thành 16)
    return S.ngo;
  };
  const themNgo = (d, vi) => { const cu = TUH.ngo(); S.ngo = Math.min(CF.ngoMax, cu + d); if (S.ngo > cu) log('Ngộ tính ' + cu + ' → ' + S.ngo + ' (' + vi + ').', 'g'); };
  TUH.themNgo = themNgo;   // cho cai_menh.js
  TUH.anNgo = function (tenVat) {
    const da = S.ngo_vat || (S.ngo_vat = {});
    if (!CF.ngoVat.includes(tenVat) || !(S.tui[tenVat] > 0) || !(da[tenVat] || duMon(tenVat, 'tu'))) return;
    if (da[tenVat]) { log('Bạn đã dùng ' + tenVat + ' một lần, dùng nữa vô ích (có thể đem tặng).', 'b'); return; }
    const mau = HTR.mauTot(tenVat); themVat(tenVat, -slCan(tenVat, 1, 'tu'), mau); da[tenVat] = 1; themNgo(window.VQ ? VQ.themNgo(mau) : CF.ngoThem, tenVat); render();
  };

  // vật hiếm tăng căn cốt: chọn một mặt mỗi viên, mỗi mặt có hạn mức riêng trong từng dải
  const daTang = () => S.can_tang || (S.can_tang = {});
  const themTot = d => (window.VQ && S.tui[d.vat] > 0 ? VQ.themCot(CF.dai.indexOf(d) + 1, HTR.mauTot(d.vat)) : CF.them);   // phẩm cao thì tăng nhiều hơn (188)
  TUH.conHanMuc = function (mat) { const d = daiCua(S.nac); return d ? Math.max(0, Math.min(themTot(d), (d.hanMuc || CF.hanMuc) - (daTang()[d.tu + '|' + mat] || 0), NV.tran() - TUH.tuChat(mat))) : 0; };
  TUH.tayCot = function (mat) {
    const d = daiCua(S.nac); if (!d) return;
    const them = TUH.conHanMuc(mat);
    if (!(S.tui[d.vat] > 0) || !them) { log(them ? 'Trong túi không có ' + d.vat + '.' : NV.TEN_TC[mat] + ' đã hết hạn mức ở dải này.', 'b'); return; }
    if (!duMon(d.vat, 'tu')) return; themVat(d.vat, -slCan(d.vat, 1, 'tu'), HTR.mauTot(d.vat)); const k = d.tu + '|' + mat; daTang()[k] = (daTang()[k] || 0) + them; NV.themTc(mat, them, d.vat); render();
  };

  // nấc cao nhất mà một vật còn phá được bình cảnh (suy từ bảng vật theo thanh)
  const NHOM = { 'Nội khí': 'Thức hải', 'Dẫn khí': 'Thức hải', 'Mạch': 'mach', 'Đoán cốt': 'mach', 'Nhâm Đốc': 'mach', 'Rèn gân': 'Tinh luyện', 'Rèn da': 'Tinh luyện', 'Tâm cảnh': 'dinh', 'Thần trí': 'dinh' };
  // bảng vật của một thanh ở nấc n (người chơi và NPC dùng chung: tên thanh «Mạch», «Nội khí»… gộp về khoá vật qua NHOM; thanh phá quan lấy bảng của thanh đầu nấc đó)
  const bangVat = (ten, n = S.nac) => CF.vat[ten] || CF.vat[NHOM[ten]] || CF.vat[thanhCua(n)[0]] || CF.vat[NHOM[thanhCua(n)[0]]] || [];
  const DEN = { 'Da thịt': 4, 'Gân cốt': 4, 'Khí lực': 4, 'Thức hải': 7, mach: 11, 'Tinh luyện': 15, Kim: 18, 'Mộc': 18, 'Thủy': 18, 'Hỏa': 18, 'Thổ': 18, dinh: 19 };
  const toiDa = {};
  for (const k in CF.vat) for (const v of CF.vat[k]) { const n = Array.isArray(v) ? v[0] : v; toiDa[n] = Math.max(toiDa[n] || 0, DEN[k]); }
  // tên tạm cũ trong túi (ván trước 2026-12-23) đổi sang món có trong dữ liệu
  const doiTenCu = () => { for (const cu in VTH.cu) { const n = S.tui && S.tui[cu]; if (n > 0) { themVat(cu, -n); themVat(VTH.cu[cu], n); } } };
  // nơi có món này trên bản đồ (đan: nơi có nguyên liệu gốc)
  const TEN_NGUON = { vung_duoc: 'vùng dược', mo: 'mỏ', dia_bao: 'nơi có địa bảo', bai_thu: 'bãi thú' };
  TUH.danCua = danCua; TUH.gocCua = ten => GOC[ten] || null;   // nguyên liệu → đan, đan → nguyên liệu
  TUH.nguon = ten => { const g = GOC[ten], n = (NGUON[g || ten] || []).map(x => TEN_NGUON[x] || x).join(', '); return g ? LOI.t('dtu.nguon', { goc: g, noi: n }) : n; };
  // giá một món khi đem dùng thẳng để tu: theo dải của thanh dùng nó, lấy chỗ đắt nhất nó còn dùng được với nấc này; 0 = không dùng để tu được. Người chơi lĩnh nguyên liệu ở kho cũng trả giá này
  TUH.giaMon = (ten, nac) => { let g = 0; for (const k in CF.vat) if (nac <= DEN[k]) for (const v of CF.vat[k]) if (v[0] === danCua(ten)) g = Math.max(g, giaBac(v[1], Math.max(dai(nac), VTH.dai[k]))); return g; };
  TUH.vatQuaDai = () => Object.keys(S.tui || {}).filter(n => toiDa[n] && S.nac > toiDa[n]);
  TUH.boiBo = function (tenVat) {
    if (!TUH.vatQuaDai().includes(tenVat) || !duMon(tenVat, 'tu') || !tonTam('dùng ' + tenVat)) return;
    themVat(tenVat, -slCan(tenVat, 1, 'tu')); const t = CS.chu(CS.tang(CF.boiBo));
    log('Dùng ' + tenVat + ': không còn phá được bình cảnh, chỉ bồi bổ thân thể' + (t ? ' (' + t + ')' : '') + '.', 'g'); render();
  };

  function tonTam(viec) {
    const chi = Math.round(CF.tam * mx('tam_luc') * (window.TH && TH.heGiam ? TH.heGiam() : 1));
    if (S.tam < chi) { log('Không đủ tâm lực để ' + viec + ' (cần ' + chi + ' tâm lực).', 'b'); return false; }
    S.tam = Math.max(0, S.tam - chi); return true;
  }
  // ---- ngưỡng mini game ----
  const nguong = () => (S.nac < 2 || (S.th && S.th.mg) ? 100 : CF.nguong);
  const choMg = () => nguong() < 100 && dsThanh().some(t => (tien()[t] || 0) >= CF.nguong && (tien()[t] || 0) < 100);
  const gioiHan = t => Math.min(TUH.binhCanh(t), nguong());
  TUH.choNguong = choMg; TUH.tonTam = tonTam;   // cho thu_thach.js
  // áp kết quả ở ngưỡng, không trừ tinh lực; dan: tên đan đã dùng; uTac: số gieo tắc nghẽn kinh mạch (không đưa thì gieo rnd); them: % cộng vào mỗi thanh đang dừng khi qua (bậc Viên), chặn ở bình cảnh. Trả dòng báo
  TUH.ketNguong = function (dat, dan, uTac, them) {
    let chu;
    if (dat) {
      const o = tien(), dung = them ? dsThanh().filter(t => (o[t] || 0) >= CF.nguong && o[t] < 100) : [];
      S.th.mg = true; log(chu = 'Vượt ngưỡng: hấp thu tiếp được.', 'g');
      dung.forEach(t => { o[t] = Math.max(o[t], Math.min(gioiHan(t), o[t] + them)); }); if (dung.length) { TUH.capNhatCs(); dongBo(); }
    }
    else {
      const mach = chang(S.nac)[1]['Mạch'] !== undefined;
      if (dan) log(chu = 'Hỏng, nhờ ' + dan + ' nên không mất tiến độ.', 'b');
      else {
        const o = tien(); dsThanh().forEach(t => { if ((o[t] || 0) >= CF.nguong && o[t] < 100) o[t] -= CF.nguongHong; });
        log(chu = 'Hỏng: mất ' + CF.nguongHong + ' % ở thanh đang dừng.', 'b');
        if (mach && window.TM) TM.tacNghen(S.nac + 1, uTac);
        dongBo();
      }
    }
    render(); return chu;
  };
  // chọn sẵn kết quả: chỉ cho ?full=1, ?dc=0 và ca kiểm. Đan chỉ mất khi hỏng (luật cũ)
  TUH.miniGame = function (dat) {
    if (!choMg() || !tonTam('làm mini game')) return;
    const dan = dat ? null : DP.danCo()[0]; if (dan) themVat(dan.ten, -1);
    TUH.ketNguong(dat, dan && dan.ten);
  };
  const coTht = () => !!(window.THT && THT.bat);
  // trong bản sao mô phỏng: Tự vận, không dùng đan (?dc=0: gieo theo ngộ tính như cũ)
  const tiLeDat = () => 0.5 + 0.4 * TUH.ngo() / 100;
  TUH.tuQua = function () { hut(); if (choMg()) { S.tam = Math.max(S.tam, Math.round(CF.tam * mx('tam_luc'))); if (coTht()) THT.nguong(false); else TUH.miniGame(rnd() < tiLeDat()); } };

  // ---- tu vi cũ → thanh ----
  // S.dp.td được giữ bằng trung bình thanh × mức cần, để hệ cũ đọc đúng tiến độ; phần hệ nào cộng thêm vào td thì đổ sang thanh
  function dongBo() {
    const c = DP.can(S.nac + 1); if (!S.dp || !isFinite(c)) return;
    const ds = thanhCua(S.nac), o = tien();
    S.dp.td = Math.min(banBo() ? 0.9 : 1, ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length / 100) * c; S.th.moc = S.dp.td;
  }
  let dangHut = false;
  function hut() {
    if (dangHut || !S.dp || !S.hero) return;
    dangHut = true;
    try {
      tien();
      if (S.th.nac !== undefined && S.th.nac !== S.nac) { S.th = { tien: {} }; S.dp.td = 0; }
      S.th.nac = S.nac;
      const c = DP.can(S.nac + 1), du = S.dp.td - (S.th.moc || 0);
      if (isFinite(c) && du > 0.01) {
        const ds = thanhCua(S.nac), o = tien(); let diem = du / c * 100 * ds.length;
        for (const t of ds) { const them = Math.max(0, Math.min(diem, gioiHan(t) - (o[t] || 0))); if (them > 0) { o[t] = Math.round(((o[t] || 0) + them) * 10) / 10; diem -= them; } }
        TUH.capNhatCs();
        if (dayThuong() && !quan()) TUH.lenNac();
        if (coTht()) THT.bao();
      }
      dongBo();
    } finally { dangHut = false; }
  }
  TUH.hut = hut;

  function sauTien() {
    TUH.capNhatCs();
    const q = quan();
    if (dayThuong() && (!q || (banBo() && (tien()[q.thanh] || 0) >= 100))) TUH.lenNac();
    else dongBo();
    if (coTht()) THT.bao();
    render();
  }

  // tốc độ mỗi lần bấm: cùng các hệ số làm nên tu vi của NPC (tâm pháp chính × phụ, ngộ tính, kình)
  TUH.trang = () => ({ ds: dsThanh(), tien: tien(), nguong: nguong(), quan: quan(), banBo: banBo(), day: dayThuong() });   // cho mp_song.js
  TUH.giaVat = b => giaVat(b);
  // ăn uống, phòng tu, việc tháng này (SK.hsTu) tính cả vào lượt bấm: trước 2026-12-23 thuê phòng mà bấm tu thì không nhanh hơn chút nào
  TUH.tocBuoc = () => CF.buoc * Math.max(CF.hsBuoc[0], Math.min(CF.hsBuoc[1], DP.T(S) / DP.chuan(S.nac) * DP.hsNgo(TUH.ngo()) * (window.KN && KN.hsKinh ? KN.hsKinh(S) : 1))) * (window.SK && SK.hsTu ? SK.hsTu(S) : 1);
  TUH.buoc = () => Math.max(1, Math.round(TUH.tocBuoc()));
  // cộng d % vào thanh đang chọn (S.th.chu), thừa thì tràn sang thanh còn tu được; trả { thanh: phần thêm } (cach_tu.js)
  TUH.them = function (d) {
    hut(); const o = tien(), ra = {}, con = t => Math.max(0, gioiHan(t) - (o[t] || 0));
    dsThanh().filter(t => con(t) > 0).sort((a, b) => (b === S.th.chu) - (a === S.th.chu) || (o[a] || 0) - (o[b] || 0)).forEach(t => { const x = Math.round(Math.min(d, con(t)) * 10) / 10; if (x > 0) { o[t] = Math.round(((o[t] || 0) + x) * 10) / 10; d -= x; ra[t] = x; } });
    if (Object.keys(ra).length) sauTien(); return ra;
  };
  // tu một thanh bằng lượng tinh lực tự chọn (ui/tu_luyen.js); chiTinh = true: chỉ tính, không đổi gì.
  // trả { dung: tinh lực thật sự tốn, tang: % thanh, bc: % bình cảnh mài thêm }
  TUH.tuDon = function (ten, tam, chiTinh) {
    hut(); const ra = { dung: 0, tang: 0, bc: 0 }; if (dsThanh().indexOf(ten) < 0) return ra;
    const o = tien(), cu = o[ten] || 0, mot = CF.tam * mx('tam_luc') * (window.TH && TH.heGiam ? TH.heGiam() : 1), r1 = x => Math.round(x * 10) / 10;
    tam = Math.max(0, Math.min(tam, S.tam));
    if (cu >= nguong() || !tam) return ra;
    if (cu > TUH.binhCanh(ten) - 0.5) {   // đang kẹt bình cảnh: mài
      ra.dung = tam; ra.bc = TUH.tocMai(TUH.binhCanhGoc(ten)) * CF.tam * (1 + (window.TRAN ? TRAN.cua('mai') : 0)) * tam / mot;
      if (chiTinh) return ra;
      const m = S.th.mai || (S.th.mai = {}); m[ten] = (m[ten] || 0) + ra.bc; S.tam -= tam;
      o[ten] = Math.max(cu, Math.min(nguong(), TUH.binhCanh(ten)));
      log('Mài bình cảnh «' + ten + '»: giờ ' + TUH.binhCanh(ten) + ' %.', 'g'); sauTien(); return ra;
    }
    const tac = /Mạch|Nhâm/.test(ten) && S.tac_nghen && S.tac_nghen.ngay > 0 ? 0.5 : 1;
    const toc = TUH.tocBuoc() * (window.CTU && CTU.dung() ? CTU.CF.co_ban : 1) * tac, con = gioiHan(ten) - cu;
    ra.dung = Math.min(tam, con / toc * mot); ra.tang = r1(Math.min(con, toc * ra.dung / mot));
    if (chiTinh || ra.dung <= 0) return ra;
    S.tam = Math.max(0, S.tam - ra.dung); o[ten] = Math.min(gioiHan(ten), r1(cu + ra.tang));
    log('Tu «' + ten + '»: +' + ra.tang + ' %.', 'g'); sauTien(); return ra;
  };
  TUH.bam = function (ten) {
    hut();
    if (dsThanh().indexOf(ten) < 0) return;
    const o = tien(), bc = TUH.binhCanh(ten), cu = o[ten] || 0;
    if (cu > bc - 0.5 && cu < nguong()) {
      if (!tonTam('mài bình cảnh «' + ten + '»')) return;
      const m = S.th.mai || (S.th.mai = {}); m[ten] = (m[ten] || 0) + TUH.tocMai(TUH.binhCanhGoc(ten)) * CF.tam * (1 + (window.TRAN ? TRAN.cua('mai') : 0));
      o[ten] = Math.max(cu, Math.min(nguong(), TUH.binhCanh(ten)));   // thanh nhích theo bình cảnh, không phải bấm thêm lượt để lấp khe
      log('Mài bình cảnh «' + ten + '»: giờ ' + TUH.binhCanh(ten) + ' %.', 'g'); sauTien(); return;
    }
    if (cu >= nguong()) { log('«' + ten + '» dừng ở ngưỡng ' + CF.nguong + ' %: phải vượt ngưỡng đã.', 'b'); return; }
    if (!tonTam('tu hành «' + ten + '»')) return;
    const buoc = /Mạch|Nhâm/.test(ten) && S.tac_nghen && S.tac_nghen.ngay > 0 ? TUH.buoc() / 2 : window.CTU && CTU.dung() ? Math.round(TUH.tocBuoc() * CTU.CF.co_ban * 10) / 10 : TUH.buoc();   // chặng 1–7: bấm ở đây chỉ là tĩnh toạ cơ bản; tắc nghẽn: thông mạch chậm một nửa
    o[ten] = Math.min(gioiHan(ten), Math.round((cu + buoc) * 10) / 10);
    sauTien();
  };

  // vật dùng được cho một thanh: { it, nap: % lần dùng tới (0 = hết tác dụng), co: số trong túi }
  const tacDung = (bac, d, them) => { const x = Math.round((CF.nap[bac] || 0) * Math.max(0, 1 - d / ((CF.tran[bac] || 1) * (1 + (them || 0)))) * 10) / 10; return x >= CF.toiThieu ? x : 0; };
  TUH.dsVat = function (ten) {
    const ds = bangVat(ten);
    return ds.map(v => {
      const [tenVat, bac] = Array.isArray(v) ? v : [v, (VP.find(x => x.ten === v) || {}).do_hiem];
      const it = VP.find(x => x.ten === tenVat) || { id: tenVat, ten: tenVat, do_hiem: bac };
      return { it, bac, nap: tacDung(bac, daHap()[ten] || 0, window.TRAN ? TRAN.cua('tran_duoc') : 0), co: S.tui[tenVat] || 0 };
    });
  };
  const giaBac = (bac, d) => window.GC ? Math.round(GC.T(d) * (GC.CF.vat[bac] || 1)) : Math.round(DATA.gia_base[d] * DP.CF.giaHs * (CF.giaBac[bac] || 1));
  const giaVat = bac => FULL ? 0 : giaBac(bac, dai(S.nac));
  TUH.layVat = function (tenVat, bac) {
    if (!FULL && window.VQ && (CF.ngoVat.includes(tenVat) || CF.dai.some((x, i) => x.vat === tenVat && VQ.chanMua(i + 1)))) { log(LOI.t('vq.khong_ban', { ten: tenVat }), 'b'); return; }
    const gia = giaVat(bac), d = dai(S.nac), vi = !FULL && window.CHD ? CHD.vi(S.node, d) : '';
    if (vi) { log(vi, 'b'); return; }
    if (S.bac < gia) { log('Không đủ bạc mua ' + tenVat + ' (' + gia + ' bạc).', 'b'); return; }
    S.bac -= gia; if (!FULL && window.CHD) CHD.tru(S.node, d); themVat(tenVat, 1); log(gia ? 'Mua ' + tenVat + ' giá ' + gia + ' bạc.' : 'Lấy ' + tenVat + '.', 'm'); render();
  };
  // đổi bằng điểm cống hiến lấy từ kho thế lực mình theo (tl_quyet.js)
  TUH.doiVat = function (tenVat, bac) {
    if (window.VQ && CF.dai.some((x, i) => x.vat === tenVat && VQ.chanMua(i + 1))) { log(LOI.t('vq.khong_ban', { ten: tenVat }), 'b'); return; }
    const gia = giaVat(bac), k = window.TLV && !CF.ngoVat.includes(tenVat) && TLV.cuaToi(gia);
    if (!k) { log((window.TLV && TLV.vi(gia)) || 'Kho thế lực không cấp ' + tenVat + '.', 'b'); return; }
    const d = TLV.doi(k, gia); themVat(tenVat, 1); log('Đổi ' + d + ' cống hiến lấy ' + tenVat + ' từ kho ' + FACT(k) + '.', 'g'); render();
  };
  // luyện hoá một vật vào thanh đang kẹt bình cảnh
  // tách hai nửa cho trò M5 (185 §3.12, thu_thach.js): kiểm (không mất gì) → trừ vật và tinh lực → nạp theo hệ số bậc
  TUH.kiemLH = function (ten, tenVat, im) {
    const x = TUH.dsVat(ten).find(v => v.it.ten === tenVat), o = tien(), bao = c => { if (!im) log(c, 'b'); return null; };
    if (!x || dsThanh().indexOf(ten) < 0 || (o[ten] || 0) >= 100) return null;
    if ((o[ten] || 0) >= nguong()) return bao('Vượt ngưỡng ' + CF.nguong + ' % đã rồi mới luyện hoá tiếp.');
    if (!x.co || !x.nap) return bao(x.co ? tenVat + ' không còn tác dụng với «' + ten + '» ở nấc này.' : 'Trong túi không có ' + tenVat + '.');
    return x;
  };
  TUH.lhTruoc = function (ten, tenVat) {
    const x = TUH.kiemLH(ten, tenVat);
    if (!x || !duMon(tenVat, 'tu') || !tonTam('luyện hoá ' + tenVat)) return null;
    themVat(tenVat, -slCan(tenVat, 1, 'tu')); return x;
  };
  // nap: dược lực của vật (tính nhờn thuốc theo vật đã ăn); he: phần vào được thanh
  TUH.lhNap = function (ten, tenVat, nap, he) {
    const o = tien(), d = daHap(), vao = Math.round(nap * he * 10) / 10; d[ten] = (d[ten] || 0) + nap;
    o[ten] = Math.min(nguong(), Math.round(((o[ten] || 0) + vao) * 10) / 10);
    const chu = 'Luyện hoá ' + tenVat + ': «' + ten + '» +' + vao + ' %.'; log(chu, 'g');
    sauTien(); return chu;
  };
  TUH.luyenHoa = function (ten, tenVat) { const x = TUH.lhTruoc(ten, tenVat); if (x) TUH.lhNap(ten, tenVat, x.nap, 1); };
  // dải của thanh mà vật nạp vào (185 §3.12: so với đại cảnh giới người chơi)
  TUH.daiThanh = ten => VTH.dai[[ten, NHOM[ten], thanhCua(S.nac)[0], NHOM[thanhCua(S.nac)[0]]].find(k => CF.vat[k])] || 0;

  TUH.html = function () {
    doiTenCu();
    const q = quan(), o = tien();
    const ct = window.CTU && CTU.dung() ? CTU : null;
    let h = '<h3>Tu hành</h3><p class="m">' + (ct ? ct.moDau() : 'Mỗi lần tu tốn ' + Math.round(CF.tam * 100) + ' % tâm lực, tiến ' + TUH.buoc() + ' % (theo tâm pháp và ngộ tính).') + '</p>' + (window.GC ? GC.htmlPhong() : '') + (ct ? ct.html() : '');
    if (banBo()) h = '<p><b>Bán bộ ' + ten(S.nac + 1) + '</b></p>' + h;
    const viCho = !FULL && window.CHD ? CHD.vi(S.node, dai(S.nac)) : ''; if (viCho && S.nac >= 2) h += '<p class="m">' + viCho + '</p>';
    dsThanh().forEach(t => {
      const p = Math.min(100, o[t] || 0), bc = TUH.binhCanh(t), dan = S.nac >= 2 ? TUH.dan(t) : null;
      h += '<div class="o3"><span>' + t + '</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:' + p + '%;background:#7a1f12"></i></span><span class="m">' + p + ' %' + (p >= nguong() && p < 100 ? ' 🔒' : '')
        + (dan ? ' · ' + dan.ten + ' ' + dan.v + ' / ' + dan.chuan + ' → bình cảnh ' + bc + ' %' : '') + '</span> ' + (ct && !(p > bc - 0.5 && p < nguong()) ? ct.nutThanh(t, p) : '<button class="u-btn son" data-th="' + t + '">' + (p > bc - 0.5 && p < nguong() ? 'Mài bình cảnh' : 'Tu hành') + '</button>') + '</div>';
      const ket = p > bc - 0.5, ds = TUH.dsVat(t);
      if (S.nac >= 2 && p < 100 && ds.length) h += '<p class="m" style="margin:2px 0 8px">' + (ket ? 'Bình cảnh. ' : 'Ăn sớm sẽ nhờn thuốc. ') + ds.map(x => '<span title="Có ở: ' + TUH.nguon(x.it.ten) + '">' + x.it.ten + '</span> (+' + x.nap + ' %, có ' + x.co + ') '
        + (x.co && x.nap ? '<button class="u-btn son" data-lh="' + x.it.ten + '" data-t="' + t + '">Luyện hoá</button>' : '')
        + (viCho ? '' : '<button class="u-btn" data-lay="' + x.it.ten + '" data-bac="' + x.bac + '">' + (FULL ? 'Lấy' : 'Mua ' + giaVat(x.bac) + ' bạc') + '</button>') + (window.TLV && TLV.cuaToi(giaVat(x.bac)) ? '<button class="u-btn" data-doi="' + x.it.ten + '" data-bac="' + x.bac + '">Đổi ' + TLV.diem(S.nac, giaVat(x.bac)) + ' cống hiến</button>' : '')).join(' · ') + '</p>';
    });
    if (choMg() && coTht()) h += THT.htmlNut('ng');
    if (coTht()) h += THT.htmlTuy();
    if (choMg() && (FULL || !coTht())) h += '<p><b>Tới ngưỡng ' + CF.nguong + ' %.</b> Mini game (tạm): <button class="u-btn son" data-mg="1">Đạt</button> <button class="u-btn" data-mg="0">Hỏng</button></p>';
    if (q && !banBo() && dayThuong()) {
      const du = TUH.duDieuKien();
      h += '<h3>Phá quan: ' + q.thanh + '</h3><p class="m">Cần học trước: ' + q.doi + (du ? ' · đã đủ' : ' · chưa đủ') + '. Bài phá quan tốn một tháng bế quan.</p>';
      if (du && coTht()) h += THT.htmlNut('pq') + ' ';
      if (!du || FULL || !coTht()) h += du ? '<button class="u-btn son" data-pq="1">Đạt</button> <button class="u-btn" data-pq="0">Hỏng</button>' : (FULL ? '<button class="u-btn" data-hoc="1">Học ngay (thử)</button>' : '');
    }
    const d = daiCua(S.nac);
    if (d) {
      const co = S.tui[d.vat] || 0, quy = window.VQ && VQ.chanMua(CF.dai.indexOf(d) + 1);   // vật quý: chỉ có ở mục Vật quý bên dưới
      h += '<p class="m">' + d.vat + ' (chỉ dùng ở ' + d.ten + '; chọn một mặt, +' + themTot(d) + ', mỗi mặt tối đa +' + (d.hanMuc || CF.hanMuc) + '; có ' + co + ') ' + (quy && !FULL ? '' : (window.TLV && TLV.cuaToi(giaVat('rat_hiem')) ? '<button class="u-btn" data-doi="' + d.vat + '" data-bac="rat_hiem">Đổi ' + TLV.diem(S.nac, giaVat('rat_hiem')) + ' cống hiến</button> ' : '') + (viCho ? '' : '<button class="u-btn" data-lay="' + d.vat + '" data-bac="rat_hiem">' + (FULL ? 'Lấy' : 'Mua ' + giaVat('rat_hiem') + ' bạc') + '</button>')) + '</p><p class="m">'
        + (d.mat || CF.mat).map(m => NV.TEN_TC[m] + ' ' + TUH.tuChat(m) + ' / ' + d.chuan + (co && TUH.conHanMuc(m) ? ' <button class="u-btn son" data-tt="' + m + '">Bổ</button>' : '')).join(' · ') + '</p>';
    }
    h += '<p class="m">Ngộ tính ' + TUH.ngo() + '. ' + CF.ngoVat.map(n => {
      const co = S.tui[n] || 0, da = (S.ngo_vat || {})[n];
      return n + (da ? ' (đã dùng' : ' (+' + (window.VQ && co ? VQ.themNgo(HTR.mauTot(n)) : CF.ngoThem)) + ', có ' + co + ') ' + (co && !da ? '<button class="u-btn son" data-ngo="' + n + '">Dùng</button>' : '') + (FULL && !da ? '<button class="u-btn" data-lay="' + n + '" data-bac="rat_hiem">Lấy</button>' : '');
    }).join(' · ') + '</p>';
    const sau = CF.chang.find(x => x[0] > (d ? d.toi : S.nac));
    if (sau) h += '<p class="m">Sổ thiên cơ, dải sau cần: ' + [...new Set(Object.values(sau[1]))].filter(Boolean).map(k => k === 'ngo' ? 'Ngộ tính' : NV.TEN_TC[k] || k).join(', ') + '.</p>';
    TUH.vatQuaDai().forEach(n => { h += '<p class="m">' + n + ' (đã quá dải, có ' + S.tui[n] + ') <button class="u-btn" data-bb="' + n + '">Bồi bổ</button></p>'; });
    return h;
  };

  // ---- NPC cùng khuôn (H5): thanh, bình cảnh, ngưỡng, bán bộ; gieo theo độ chắc chung (THT.k) ----
  const bamNpc = (p, k) => bam32('npc|' + p.id + '|' + k);
  const tcNpc = (p, k) => {
    if (k === 'ngo') return { v: p.ngo == null ? 50 : p.ngo, chuan: 100 };
    const d = daiCua(p.nac), cong = (p.cc || {})[k] || 0;
    if (CF.mat.includes(k)) { const nen = CF.nen[0] + bamNpc(p, 'nen') % CF.nen[1]; return { v: Math.max(1, nen + (bamNpc(p, k) >>> 8) % (2 * CF.lech + 1) - CF.lech) + cong, chuan: d ? d.chuan : 30 + 4 * p.nac }; }
    return { v: NHQ.tcNpc(p, { tu_chat_can: { khoa: k } }) + cong, chuan: d ? d.chuan : 30 + 4 * p.nac };
  };
  const tpNpc = p => Object.keys(p.kn || {}).map(id => ({ k: window.KN && KN.get(id), t: p.kn[id].tang || 0 })).filter(x => x.k && x.t > 0);
  const bcNpc = (p, t) => Math.min(100, Math.round((bcGocNpc(p, t) + daMai(p.thn, t)) * 10) / 10);
  function bcGocNpc(p, ten) {
    if (p.nac < 2) return 100;
    const c = chang(p.nac)[1], k = ten in c ? c[ten] : CF.quan[p.nac].tc, x = tcNpc(p, k);
    const loai = p.nac <= 4 ? 'vo_ki' : 'tam_phap', pham = Math.max(0, ...tpNpc(p).filter(o => o.k.loai === loai && (!HANH[ten] || o.k.hanh === HANH[ten])).map(o => CF.bc.pham[o.k.pham] || 0));
    const kho = CF.khoChang.find(y => p.nac <= y[0])[1];
    return Math.round(Math.max(CF.bc.san, Math.min(100, CF.bc.san + CF.bc.heTc * Math.min(1, x.v / x.chuan) + pham - kho)));
  }
  // NPC tự học: đủ công pháp cho ranh đang đứng (mỗi tháng thêm một tầng), thỉnh thoảng học bộ phẩm cao hơn
  let TP_ = null;
  const dsTP = () => TP_ || (TP_ = Object.values(KN.BY).filter(k => k.loai === 'tam_phap').sort((a, b) => (CF.bc.pham[b.pham] || 0) - (CF.bc.pham[a.pham] || 0) || (a.id < b.id ? -1 : 1)));
  const hopNac = (k, p) => !window.KN.nacTang || KN.nacTang(k, 1) <= p.nac;
  function hocNpc(p, r) {
    p.kn = p.kn || {};
    const len = (k, t) => { const x = p.kn[k.id] || (p.kn[k.id] = { tang: 0, td: 0 }); if ((x.tang || 0) < t && window.BCP && BCP.moc(k).includes((x.tang || 0) + 1) && !BCP.xet(p, k.id).du) { x.td = Math.max(x.td || 0, BCP.CF.day); return false; }   // đứng trước bình cảnh công pháp
      if ((x.tang || 0) < t) { x.tang = (x.tang || 0) + 1; TUH.dem.hoc++; return true; } return false; };
    const chon = loc => { const co = tpNpc(p).map(x => x.k).find(loc); if (co) return co; const ds = dsTP().filter(k => loc(k) && !(k.gioi && window.BCP && (BCP.cam(k, p) || BCP.cham(k, p)))), vua = ds.filter(k => hopNac(k, p)), tu = vua.length ? vua : ds; return tu.length ? tu[bamNpc(p, 'tp' + p.nac) % tu.length] : null; };
    if (CF.quan[p.nac] && !DOI[p.nac](tpNpc(p))) {
      if (p.nac === 15) { const h = Object.values(HANH).find(h => !tpNpc(p).some(x => x.k.hanh === h && x.t >= Math.ceil((x.k.so_tang || 1) / 2))); const k = h && chon(k => k.hanh === h); if (k) len(k, Math.ceil((k.so_tang || 1) / 2)); }
      else if (p.nac === 18) { const k = chon(k => k.pham === 'cuc' || k.pham === 'than'); if (k) len(k, k.so_tang || 1); }
      else { const k = chon(() => true); if (k) len(k, p.nac === 4 ? 1 : p.nac === 7 ? 2 : Math.ceil((k.so_tang || 1) / 2)); }
    } else if (p.nac >= 4 && r() < CF.npc.hocThem) {
      const co = Math.max(-1, ...tpNpc(p).map(x => CF.bc.pham[x.k.pham] || 0)), ds = dsTP().filter(k => hopNac(k, p) && !(k.gioi && window.BCP && BCP.cam(k, p)) && (CF.bc.pham[k.pham] || 0) > co);
      if (ds.length) len(ds[ds.length - 1], 1);   // bậc kế ngay trên bộ đang có
    }
  }
  function lenNpc(p) {
    const cu = window.KN ? KN.daiNac(p.nac) : 0; p.nac++;
    if (window.KN && KN.daiNac(p.nac) !== cu) p.ngo = Math.min(CF.ngoMax, (p.ngo == null ? 50 : p.ngo) + CF.ngoDai);
    p.thn = { nac: p.nac, tien: {}, d: {}, moc: 0, t: p.thn.t }; p.td = 0; p.dk = {}; p.nacNgay = 0; delete p.vmTu; p.tt = 'sung'; p.sung = NHQ.CF.tt.ngaySung; if (window.CMN) CMN.xet(p);   // qua đại cảnh giới: chọn cải mệnh
    const ten = window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac;
    if (typeof ghiTin === 'function' && p.node === S.node) ghiTin(p.ten + ' (' + p.cv + ') tu lên ' + ten + '.', p.node);
  }
  // W2b (the_gioi/149 §6): vật có nguồn — kho / ngân khố thế lực trả cho người trong thế lực (TLV), không được thì tự mua bằng bạc. Không có TLV (?w2=0): như cũ
  const giaDu = (p, bac) => window.GC ? GC.gia(p.nac, bac) : Math.round(DATA.gia_base[dai(p.nac)] * DP.CF.giaHs * (CF.giaBac[bac] || 1));
  // 2.3: dải 3 chỉ mua được ở thành, hắc thị còn hàng (xa thì đắt thêm), dải 4 trở lên không có tiệm bán
  const giaTiem = (p, bac) => { const o = window.CHD ? CHD.noiMua(p, dai(p.nac)) : { phu: 1 }; return o ? Math.round(giaDu(p, bac) * o.phu) : Infinity; };
  const giaNpc = (p, bac, tuMua) => window.TLV ? (!tuMua && TLV.co(p, giaDu(p, bac)) ? 0 : giaTiem(p, bac)) : !CF.npc.traBac ? 0 : giaDu(p, bac);
  const tra = (p, gia, bac) => { if (!gia && window.TLV) TLV.lay(p, giaDu(p, bac)); else { p.bac = (p.bac || 0) - gia; if (gia && window.CHD) { const o = CHD.noiMua(p, dai(p.nac)); if (o && o.n) { CHD.tru(o.n, dai(p.nac)); CHD.dem.npc_tiem = (CHD.dem.npc_tiem || 0) + 1; } } } };
  // chọn phương án điểm cao nhất và có lãi; không đủ bạc thì loại
  function chonCN(p, ds, hd) {
    if (!window.CN || !CN.hd[hd]) return null;
    const kq = CN.chon(ds.map(x => ({ id: x.id, diem: (p.bac || 0) >= x.gia + (x.gia && window.GC ? GC.giu(p) : 0) ? CN.xet(p, hd, { pt: x.pt, phi: x.phi || 0, so: x.gia, khoa: x.id }).diem : null })));
    return kq && kq.diem > 0 ? ds.find(x => x.id === kq.id) : null;
  }
  // khai báo với module cân nhắc (nạp sau file này). Đơn vị bạc: lợi = % tiến được × giá trị; hại = dược lực thừa, tiếc tiền (yếu tố giu_tien sẵn có)
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.CN || !CN.dangKyYT) return;
    CN.dangKyYT('th_tien_do', { tinh: c => (c.pt || 0) * Math.max(1, window.GC ? GC.T(GC.dai(c.a.nac)) : CN.L(c.a)) * CF.giaTri, nhay: { tang: ['cau_dao'], giam: [] }, ghi: 'tiến thêm trên đường tu (%)' });
    CN.dangKyYT('th_thua_duoc', { tinh: c => (c.phi || 0) * Math.max(1, window.GC ? GC.T(GC.dai(c.a.nac)) : CN.L(c.a)) * CF.giaTri, ghi: 'dược lực thừa: nhờn thuốc mà không được gì' });
    CN.dangKyHD('th_an_vat', { loi: ['th_tien_do'], hai: ['giu_tien', ['th_thua_duoc', 0.1]] });
    CN.dangKyHD('th_tay_cot', { loi: ['th_tien_do'], hai: ['giu_tien'] });
    CN.dangKyHD('th_an_ngo', { loi: ['th_tien_do'], hai: ['giu_tien'] });
  });
  // các mặt căn cốt NPC p tăng được ở dải hiện tại, mỗi lần tối đa them0: [{ id, them, pt }]; phần vượt chuẩn còn dùng cho dải sau: tính nửa
  TUH.daiCot = n => CF.dai.indexOf(daiCua(n)) + 1;   // 0 = ngoài dải
  TUH.matNpc = (p, them0) => {
    const d = daiCua(p.nac); if (!d) return []; const da = p.can_tang || {};
    return (d.mat || CF.mat).map(k => { const them = Math.min(them0, (d.hanMuc || CF.hanMuc) - (da[d.tu + '|' + k] || 0)), x = tcNpc(p, k), dung = (d.mat || Object.values(chang(p.nac)[1]).concat(CF.quan[p.nac] ? CF.quan[p.nac].tc : [])).includes(k) ? 1 : 0.5;
      return { id: k, them, pt: dung * (1.2 - 0.2 * Math.min(1, x.v / x.chuan)) * (Math.max(0, Math.min(them, x.chuan - x.v)) + 0.5 * Math.max(0, them - Math.max(0, x.chuan - x.v))) / x.chuan * CF.bc.heTc }; }).filter(x => x.them > 0);
  };
  TUH.tangNpc = (p, m) => {
    const d = daiCua(p.nac), da = p.can_tang || (p.can_tang = {}), dc = TUH.dem.cot || (TUH.dem.cot = {}), dd = TUH.daiCot(p.nac); TUH.dem.tayCot++; dc[dd] = (dc[dd] || 0) + 1;
    da[d.tu + '|' + m.id] = (da[d.tu + '|' + m.id] || 0) + m.them; (p.cc || (p.cc = {}))[m.id] = (p.cc[m.id] || 0) + m.them;
  };
  function hutNpc(p, r) {
    if (p.nac >= NHQ.CF.nacMax) return;
    // p.thn = tiến độ tu hành của NPC. KHÔNG dùng p.th: đó là thù hận với người chơi (trùng tên 2026-12-20 → 12-23 làm thiện cảm thành NaN)
    if (!p.thn || p.thn.nac !== p.nac) { const moi = !p.thn; p.thn = { nac: p.nac, tien: {}, d: {}, moc: 0, t: window.TH ? TH.idx() : 0 }; if (!moi) p.td = 0; }
    const th = p.thn, o = th.tien, ds = thanhCua(p.nac), q = CF.quan[p.nac] || null, c = DP.can(p.nac + 1);
    if (!isFinite(c)) return;
    const all = () => ds.concat(th.banBo && q ? [q.thanh] : []), lim = t => Math.min(bcNpc(p, t), p.nac < 2 || th.mg ? 100 : CF.nguong);
    let diem = Math.max(0, (p.td || 0) - th.moc) / c * 100 * ds.length * CF.npc.tuVi;
    for (const t of all()) { const them = Math.max(0, Math.min(diem, lim(t) - (o[t] || 0))); if (them > 0) { o[t] = Math.round(((o[t] || 0) + them) * 10) / 10; diem -= them; } }
    // mỗi tháng một lần: dược lực tan, có thể gặp vật phá bình cảnh / tăng căn cốt
    const thang = window.TH ? TH.idx() : 0;
    if (thang !== th.t) {
      for (const k in th.d) th.d[k] = Math.max(0, th.d[k] - CF.tanThang * (thang - th.t));
      th.t = thang;
      hocNpc(p, r);
      // tiệm bán đủ, NPC tự cân nhắc (CN): thanh kẹt thì chọn vật đáng nhất, trả bằng bạc của mình
      let dung = 0;
      for (const t of all()) {
        while (dung < CF.npc.vatThang && (o[t] || 0) < (p.nac < 2 || th.mg ? 100 : CF.nguong) && (o[t] || 0) >= bcNpc(p, t)) {
          const can = 100 - (o[t] || 0);
          const bac = chonCN(p, Object.keys(CF.nap).map(b => { const them = tacDung(b, th.d[t] || 0), gia = giaNpc(p, b); return { id: b, them, gia, pt: Math.min(them, can), phi: Math.max(0, them - can) }; }).filter(x => x.them), 'th_an_vat');
          if (!bac) break;
          dung++; TUH.dem.vat++; tra(p, bac.gia, bac.id); th.d[t] = (th.d[t] || 0) + bac.them; o[t] = Math.min(p.nac < 2 || th.mg ? 100 : CF.nguong, Math.round(((o[t] || 0) + bac.them) * 10) / 10);
        }
      }
      const d = daiCua(p.nac);
      if (d) {
        // dải 3 trở lên: phải có món thật trong tay (vat_quy.js, 188 §6), không mua bằng tiền nữa
        const gia = giaNpc(p, 'rat_hiem'), m = window.VQ && VQ.chanMua(CF.dai.indexOf(d) + 1) ? null : chonCN(p, TUH.matNpc(p, CF.them).map(x => Object.assign(x, { gia })), 'th_tay_cot');
        if (m) { tra(p, gia, 'rat_hiem'); TUH.tangNpc(p, m); }
      }
      // vật ngộ tính: mỗi loại một đời một lần
      const daAn = p.ngo_vat || (p.ngo_vat = {}), giaN = giaNpc(p, 'rat_hiem', true);   // vật ngộ tính: kho thế lực không cấp (155 §3.2c)
      const n = window.VQ ? null : chonCN(p, CF.ngoVat.filter(x => !daAn[x] && (p.ngo == null ? 50 : p.ngo) < CF.ngoMax).map(x => ({ id: x, gia: giaN, pt: CF.ngoThem })), 'th_an_ngo');
      if (n) { TUH.dem.ngo++; tra(p, giaN, 'rat_hiem'); daAn[n.id] = 1; p.ngo = Math.min(CF.ngoMax, (p.ngo == null ? 50 : p.ngo) + CF.ngoThem); }
    }
    if (thang !== th.mt) {   // mài: cùng quỹ một tháng như người chơi, chia cho các thanh đang kẹt
      const n = Math.min(12, thang - (th.mt == null ? thang : th.mt)); th.mt = thang;
      const ket = all().filter(t => (o[t] || 0) >= bcNpc(p, t) && (o[t] || 0) < (p.nac < 2 || th.mg ? 100 : CF.nguong));
      if (n > 0 && ket.length) { const m = th.mai || (th.mai = {}); ket.forEach(t => { m[t] = (m[t] || 0) + TUH.tocMai(bcGocNpc(p, t)) * n / ket.length * (1 + (window.TRAN ? TRAN.cua('mai', p) : 0)); }); }
    }
    // gieo theo độ chắc chung với người chơi (thu_thach.js); ?dc=0: chỉ theo ngộ tính
    const tht = coTht(), nac0 = p.nac, thu = cho => { const dat = r() < (tht ? THT.k(p, cho) : 0.5 + 0.4 * (p.ngo == null ? 50 : p.ngo) / 100), d = TUH.dem.thu || (TUH.dem.thu = {}), k = cho + nac0; (d[k] || (d[k] = [0, 0]))[dat ? 0 : 1]++; if (tht) THT.ghi(p, cho, dat); return dat; };   // dem.thu: [qua, hỏng], để đo
    if (p.nac >= 2 && !th.mg && !(tht && th.gT === thang) && all().some(t => (o[t] || 0) >= CF.nguong && o[t] < 100)) {
      if (tht) th.gT = thang;   // hutNpc chạy nhiều lần một tháng: ngưỡng chỉ thử một lần
      if (thu(th.banBo ? 'ngq' : 'ng')) th.mg = true; else all().forEach(t => { if ((o[t] || 0) >= CF.nguong && o[t] < 100) o[t] -= CF.nguongHong; });
    }
    if (ds.every(t => (o[t] || 0) >= 100) && !(p.bt > 0)) {
      if (!q) return lenNpc(p);
      if (th.banBo) { if ((o[q.thanh] || 0) >= 100) return lenNpc(p); }
      else if (DOI[p.nac](tpNpc(p))) {
        if (thu('pq')) { th.banBo = true; th.mg = false; o[q.thanh] = CF.banBo; } else p.bt = Math.max(p.bt || 0, NHQ.CF.thuongHong[0]);
      }
    }
    p.td = th.moc = Math.min(0.9, ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length / 100) * c;   // trần 0,9: td chạm mức cần thì npc_hq cắt mất thu nhập
  }
  // thanh đang kẹt bình cảnh của NPC. Còn thanh khác tu tiếp được thì trả [] (chưa cần bỏ công đi tìm vật)
  TUH.ketNpc = p => {
    if (!p.thn || p.thn.nac !== p.nac || p.nac < 2 || p.nac >= NHQ.CF.nacMax) return [];
    const th = p.thn, tran = th.mg ? 100 : CF.nguong, ds = thanhCua(p.nac).concat(th.banBo && CF.quan[p.nac] ? [CF.quan[p.nac].thanh] : []).filter(t => (th.tien[t] || 0) < tran), ket = ds.filter(t => (th.tien[t] || 0) >= bcNpc(p, t));
    return ket.length === ds.length ? ket : [];
  };
  const bacVat = (ten, t, n) => { const d = danCua(ten), v = (n == null ? CF.vat[t] || CF.vat[NHOM[t]] || [] : bangVat(t, n)).find(x => x[0] === d); return v ? v[1] : null; };
  // % một món đưa được vào thanh hợp nhất trong ds (p: trừ dược lực đã hấp thụ); { t, nap }
  TUH.napVat = (ten, ds, p) => ds.reduce((m, t) => { const b = bacVat(ten, t, p && p.nac), nap = b ? tacDung(b, (p && p.thn && p.thn.d[t]) || 0) : 0; return nap > m.nap ? { t, nap } : m; }, { t: null, nap: 0 });
  TUH.thanhNac = n => (n < 2 ? [] : thanhCua(n));
  TUH.giaNpc = (p, ten) => { const b = TUH.ketNpc(p).map(t => bacVat(ten, t, p.nac)).find(Boolean); return b ? giaDu(p, b) : 0; };   // giá tiệm của đúng món đó
  TUH.anNpc = (p, ten) => {
    const x = TUH.napVat(ten, TUH.ketNpc(p), p); if (!x.nap) return 0; const th = p.thn;
    if (window.DTU && danCua(ten) !== ten) { const r = DTU.luyenNpc(p, DTU.ctBc(ten)); if (!r) return 0; if (r === 'hong') return 0.001; }   // 0: chưa luyện được, giữ món lại; hỏng: mất món
    th.d[x.t] = (th.d[x.t] || 0) + x.nap; th.tien[x.t] = Math.min(th.mg ? 100 : CF.nguong, Math.round(((th.tien[x.t] || 0) + x.nap) * 10) / 10); TUH.dem.tuKiem = (TUH.dem.tuKiem || 0) + 1; return x.nap;
  };
  TUH.tcNpc = tcNpc; TUH.hutNpc = hutNpc; TUH.bcNpc = bcNpc; TUH.hocNpc = hocNpc;
  if (window.NHQ) {
    NHQ.thuDotPha = function () { };   // lên nấc do thanh quyết định
    const tv0 = NHQ.tuVi; NHQ.tuVi = function (p, a, r) { const kq = tv0.apply(this, arguments); if (window.DP) hutNpc(p, r); return kq; };
  }

  // ---- tiệm thuốc (hành động mua): bán đủ vật phá bình cảnh, vật tăng căn cốt, vật ngộ tính ----
  const hangTH = () => {
    const m = new Map(), them = (ten, bac, loai) => { if (!m.has(ten)) m.set(ten, { id: 'th:' + ten, ten, do_hiem: bac, loai, gia: giaVat(bac), sao: false }); }, dk = dai(S.nac);   // chỉ bày món của dải mình: trước 2026-12-23 mua sẵn món dải 5 bằng giá dải 1
    for (const k in CF.vat) if (VTH.dai[k] === dk) for (const v of CF.vat[k]) them(Array.isArray(v) ? v[0] : v, Array.isArray(v) ? v[1] : (VP.find(x => x.ten === v) || {}).do_hiem, 'nguyen_lieu');
    const vq = !FULL && window.VQ;   // 188 §3b: căn cốt dải 3+, vật ngộ tính là vật quý, tiệm không bán
    if (!(vq && VQ.chanMua(dk))) them(danCot(dk), 'rat_hiem', 'ky_tran'); if (!vq) CF.ngoVat.forEach(n => them(n, 'rat_hiem', 'cam_ngo'));
    return [...m.values()];
  };
  const hang0 = DP.hangThuoc; DP.hangThuoc = function () { const cu = hang0.apply(this, arguments), co = new Set(cu.map(x => x.ten)); return cu.concat(!window.CHD || FULL || CHD.con(S.node, dai(S.nac)) > 0 ? hangTH().filter(x => !co.has(x.ten)) : []); };
  // món có ở cả hai bảng: một giá
  const gm0 = DP.giaMua; DP.giaMua = function (it) { let g = null; for (const k in CF.vat) if (VTH.dai[k] === dai(S.nac)) for (const v of CF.vat[k]) if (v[0] === it.ten) g = giaVat(v[1]); return g == null ? gm0.apply(this, arguments) : g; };
  const mua0 = DP.mua; DP.mua = function (id) {
    if (String(id).indexOf('th:') !== 0) return mua0.apply(this, arguments);
    const it = hangTH().find(x => x.id === id); if (!it) return false; { const vi = !FULL && window.CHD ? CHD.vi(S.node, dai(S.nac)) : ''; if (vi) { log(vi, 'b'); return false; } }
    if (S.bac < it.gia) { log('«' + it.ten + '» giá ' + it.gia + ' bạc, bạn có ' + S.bac + '.', 'b'); return false; }
    S.bac -= it.gia; if (!FULL && window.CHD) CHD.tru(S.node, dai(S.nac)); themVat(it.ten, 1); log('Mua ' + it.ten + ' (' + it.gia + ' bạc).', 'g'); return true;
  };

  // nối hệ cũ: nguồn tu vi (luyện, hấp thụ, cơ duyên, tà đạo…) vẫn cộng S.dp.td như cũ rồi đổ sang thanh
  const cong0 = DP.cong; DP.cong = function () { hut(); const r = cong0.apply(this, arguments); hut(); return r; };
  const dam0 = DP.dam; DP.dam = function () { dam0.apply(this, arguments); hut(); return S.dp; };
  // đột phá cũ: chỉ còn nghĩa "làm bài phá quan" (mô phỏng và bot gọi), gieo theo ngộ tính
  const sanSang = () => !!quan() && !banBo() && dayThuong() && TUH.duDieuKien();
  DP.chan = function () { return sanSang() ? [] : ['chưa tới bài phá quan']; };
  DP.thu = function () { if (!sanSang()) return false; if (coTht()) return THT.thuPhaQuan(); TUH.phaQuan(rnd() < tiLeDat()); return banBo(); };
  DP.thieuCong = function () { return [{ ten: 'thanh tu hành', ok: false }]; };   // mô phỏng không còn thưởng nhảy nấc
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
    gan('[data-th]', d => TUH.bam(d.th)); if (window.CTU) CTU.gan(gan); gan('[data-lh]', d => (coTht() ? THT.luyenHoa(d.t, d.lh) : TUH.luyenHoa(d.t, d.lh))); gan('[data-tu]', d => THT.datTu(d.tu)); gan('[data-lay]', d => TUH.layVat(d.lay, d.bac)); gan('[data-doi]', d => TUH.doiVat(d.doi, d.bac)); gan('[data-phong]', d => GC.thue(d.phong)); gan('[data-pq]', d => TUH.phaQuan(d.pq === '1')); gan('[data-tht]', d => (d.tht === 'pq' ? THT.phaQuan() : THT.moi())); gan('[data-hoc]', () => TUH.hocThu()); gan('[data-tt]', d => TUH.tayCot(d.tt)); gan('[data-ngo]', d => TUH.anNgo(d.ngo)); gan('[data-mg]', d => TUH.miniGame(d.mg === '1')); gan('[data-bb]', d => TUH.boiBo(d.bb)); }; }
})();