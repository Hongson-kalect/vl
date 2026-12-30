/* tu_hanh.js — phương án B (the_gioi/206, chốt ở 207; 2026-12-30): mỗi DẢI một bộ thanh; sức tăng liên tục theo thanh (0,6) → bán bộ (0,2) → đột phá (0,2).
   S.nac chỉ còn là con số nội bộ suy từ sức (NPC, yêu thú, công pháp, giá đang đọc). Bình cảnh, luyện hoá vật giữ từ H1–H3 (144 §3–4, §11); ?th=0 chạy lại đường cũ.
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
      [11, { 'Mạch': 'can_kinh', 'Đoán cốt': 'can_gan', 'Nhâm Đốc': 'can_kinh' }],
      [15, { 'Tinh luyện': 'ngo', 'Rèn gân': 'can_gan', 'Rèn da': 'can_bi' }],
      [18, { Kim: 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' }],
      [19, { 'Tâm cảnh': 'ngo', 'Thần trí': 'ngo' }]],
    // nấc cuối đại cảnh giới: thanh phá quan, tư chất của nó và công pháp phải học trước (tạm)
    quan: { 4: { thanh: 'Cảm khí', tc: 'can_kinh', doi: 'một tâm pháp' }, 7: { thanh: 'Thông mạch đầu', tc: 'can_kinh', doi: 'một tâm pháp tầng 2' }, 11: { thanh: 'Nén kình', tc: 'can_kinh', doi: 'một tâm pháp đạt nửa số tầng' },
      15: { thanh: 'Hợp khí năm hành', tc: 'ngo', doi: 'tâm pháp đủ năm hành, mỗi bộ đạt nửa số tầng' }, 18: { thanh: 'Câu thông thiên địa', tc: 'ngo', doi: 'một công pháp cực phẩm trở lên viên mãn' } },
    // dải: từ nấc – tới nấc (nội bộ). Sức đầu dải sau − sức đầu dải = 1 phần: thanh 0,6 · bán bộ 0,2 · đột phá 0,2
    bac: [[1, 1], [2, 4], [5, 7], [8, 11], [12, 15], [16, 18], [19, 19]], phanThanh: 0.6, phanBanBo: 0.2, banBoTu: 50,
    tuanTu: [8],   // dải (theo nấc đầu) phải luyện lần lượt từng thanh: Thông Mạch
    // chỉ số mỗi thanh nghiêng về (giữa dải khác nhau, đầy hết thì như nhau)
    nghieng: { 'Thân thể': ['VIT'], 'Da thịt': ['VIT', 'END'], 'Gân cốt': ['STR'], 'Khí lực': ['END', 'STR'], 'Thức hải': ['SPR', 'PER'], 'Nội khí': ['SPR', 'END'], 'Dẫn khí': ['AGI', 'PER'],
      'Mạch': ['AGI', 'SPR'], 'Đoán cốt': ['STR', 'VIT'], 'Nhâm Đốc': ['SPR', 'VIT'], 'Tinh luyện': ['SPR', 'STR'], 'Rèn gân': ['AGI', 'STR'], 'Rèn da': ['VIT', 'END'],
      Kim: ['STR'], 'Mộc': ['VIT'], 'Thủy': ['AGI'], 'Hỏa': ['STR', 'PER'], 'Thổ': ['END'], 'Tâm cảnh': ['SPR'], 'Thần trí': ['PER'] },
    // thanh đẩy được bằng «Tu luyện» (vận công); thanh luyện thân và thức hải, dẫn khí phải làm đúng việc của nó
    vanCong: ['Thân thể', 'Nội khí', 'Mạch', 'Nhâm Đốc', 'Tinh luyện', 'Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ', 'Tâm cảnh', 'Thần trí'],
    dacTinh: 0.03,   // đầy một thanh: giữ mãi +3 % một chỉ số chiến đấu (tạm)
    nguong: 50, nguongHong: 10,   // thử ở ngưỡng (thu_thach.js): một lần mỗi nấc (thêm một lần cho thanh phá quan); hỏng mất 10 % ở thanh đang dừng
    // NPC (H5, tạm): chưa có nơi lấy vật (phần Thế giới) nên mỗi tháng gặp được vật theo xác suất; người có thế lực dễ hơn
    npc: { traBac: false, tuVi: 0.5, vatThang: 1, hocThem: 0.05 },   // tu vi đổ vào thanh ×0,5; tiệm bán đủ: tối đa 1 vật phá bình cảnh + 1 vật tăng căn cốt mỗi tháng
    hsBuoc: [0.25, 2.5],     // nút Tu hành: buoc × (tâm pháp / chuẩn) × ngộ × kình, kẹp trong khoảng này
    giaTri: 0.1,             // cân nhắc (NPC): 1 % tiến độ đáng bằng 0,1 thước tài lực (CN.L)
    mai: { goc: 4, san: 0.02, mu: 2 },   // mài bình cảnh, % / tháng (tạm): san + goc × ((bình cảnh gốc − 50) / 50)^mu — căn cơ càng kém nghẽn càng lâu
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
    boiBo: 3,   // vật đã quá dải: hết phá được bình cảnh, ăn chỉ đẩy các thanh thường (% chia đều, tạm)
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
  const bacCua = n => { const [a, b] = CF.bac.find(x => n <= x[1]) || CF.bac[CF.bac.length - 1]; return { a, b, sau: b < 19 ? b + 1 : 0, so: b - a + 1 }; };
  const tcThanh = ten => { const c = chang(S.nac)[1], q = quan(); return ten in c ? c[ten] : q && q.tc; };
  const daiCua = n => CF.dai.find(d => n >= d.tu && n <= d.toi) || null;
  const quanCua = n => CF.quan[bacCua(n).b] || null;
  const quan = () => quanCua(S.nac);
  const tbThuong = o => { const ds = thanhCua(S.nac); return ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length; };
  const dayThuong = () => { const o = tien(); return thanhCua(S.nac).every(t => (o[t] || 0) >= 100); };
  // thanh bán bộ mở khi mọi thanh đầy và đã học tâm pháp ranh này đòi (đã luyện dở thì vẫn mở)
  const moBB = () => { const q = quan(); return !!q && ((tien()[q.thanh] || 0) > 0 || (dayThuong() && !!DOI[bacCua(S.nac).b](tpCo()))); };
  const bbPt = () => { const q = quan(); return q ? tien()[q.thanh] || 0 : 0; };
  const banBo = () => bbPt() >= CF.banBoTu;
  const dsThanh = () => thanhCua(S.nac).concat(moBB() ? [quan().thanh] : []);
  // ---- sức theo tiến trình ----
  // q = 0..1: phần đã đi từ sức đầu dải tới sức đầu dải sau
  const phanQ = (o, ds, q) => { const d = bacCua(S.nac), tb = ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length / 100;
    return q ? CF.phanThanh * tb + CF.phanBanBo * (o[q.thanh] || 0) / 100 : tb; };
  const boiSau = d => (d.sau ? NV.boi(d.sau) : NV.boi(d.b) * CS.CF.cuoi);
  // con số nấc nội bộ: nấc cao nhất trong dải mà sức hiện tại đã vượt
  const nacTuQ = (d, q) => { const b0 = NV.boi(d.a), v = b0 + (boiSau(d) - b0) * q; let n = d.a; while (n < d.b && NV.boi(n + 1) <= v + 1e-9) n++; return n; };
  // % mỗi thanh tối thiểu để đang ở nấc n (đổi bản lưu cũ, nhân vật mới, đặt nấc để thử)
  const ptTuNac = n => { const d = bacCua(n); if (n <= d.a) return 0; const b0 = NV.boi(d.a), q = (NV.boi(n) - b0) / (boiSau(d) - b0); return Math.min(100, Math.ceil(q / (CF.quan[d.b] ? CF.phanThanh : 1) * 1000) / 10); };
  TUH.bacCua = bacCua; TUH.ptTuNac = ptTuNac; TUH.nacTuQ = nacTuQ;
  TUH.q = () => phanQ(tien(), thanhCua(S.nac), quan());
  // phần của riêng một chỉ số gốc (thanh nghiêng về chỉ số nào thì chỉ số đó đi trước)
  TUH.qCs = function () {
    const o = tien(), ds = thanhCua(S.nac), q = quan(), bb = q ? CF.phanBanBo * (o[q.thanh] || 0) / 100 : 0, ra = {};
    CS.BASE.forEach(k => { let tong = 0, he = 0; ds.forEach(t => { const w = (CF.nghieng[t] || []).includes(k) ? 3 : 1; tong += w * (o[t] || 0) / 100; he += w; }); ra[k] = (q ? CF.phanThanh : 1) * tong / he + bb; });
    return ra;
  };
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
    const d = bacCua(S.nac), kho = CF.khoChang.find(x => d.b <= x[0])[1];
    const pham = d.b <= 4 ? phamDan('vo_ki') : phamDan('tam_phap', HANH[ten] || null);
    return Math.round(Math.max(CF.bc.san, Math.min(100, CF.bc.san + CF.bc.heTc * TUH.dan(ten).r + pham - kho)));
  };

  // mỗi chỉ số = F ở đúng mức sức mà thanh đã đẩy tới (cùng thang với NV.boi, nên ở đúng nấc n thì bằng F(n)); chỉ đến từ thanh, bán bộ, đột phá
  // nhân vật mới yếu hơn chuẩn (105: khởi đầu 8/10, xuất thân lệch) — phần thiếu bù dần trong dải đầu ván, qua dải thì hết
  const heDau = (b, qb, lech) => { if (!S.dauVan || bacCua(S.dauVan).a !== bacCua(S.nac).a) return 1; const k = (CS.CF.khoiDau + (lech[b] || 0)) / CS.CF.f1; const d = bacCua(S.nac), q0 = (NV.boi(S.dauVan) - NV.boi(d.a)) / (boiSau(d) - NV.boi(d.a)); return k + (1 - k) * Math.max(0, Math.min(1, (qb - q0 - 0.005) / (1 - q0))); };   // bắt đầu giữa dải thì phần thiếu tính từ mức lúc vào ván
  TUH.capNhatCs = function () {
    CS.dam(); if (!S.cs) return;
    const d = bacCua(S.nac), b0 = NV.boi(d.a), b1 = boiSau(d), q = TUH.qCs(), lech = window.XT ? XT.cua('lech_cs') || {} : {};
    CS.BASE.forEach(k => { const { n, t } = viTri(b0 + (b1 - b0) * q[k]), f = CS.F(n) + (CS.F(n + 1) - CS.F(n)) * Math.max(0, Math.min(1, t)); S.cs[k] = Math.round(f * heDau(k, q[k], lech) * 100) / 100; });
  };

  // sang dải sau (đột phá; Phàm Phu đầy thanh là sang), hồi đầy
  TUH.lenNac = function () {
    const d = bacCua(S.nac); if (!d.sau) return; const n0 = S.nac, daiCu = window.KN ? KN.daiNac(S.nac) : 0;
    S.nac = d.sau;
    if (window.KN && KN.daiNac(S.nac) !== daiCu) themNgo(CF.ngoDai, 'sang đại cảnh giới');
    S.th = { dai: S.nac, tien: {}, nac: S.nac, moc: 0 }; if (S.dp) S.dp.td = 0;
    TUH.capNhatCs(); S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    log('Tu hành viên mãn: lên ' + ten(S.nac) + '.', 'a');
    if (window.CM) CM.lenNac(n0);
  };
  // đầy một thanh: mở đặc tính, giữ mãi
  function moDacTinh() {
    const o = tien(), da = S.dacTinh || (S.dacTinh = {});
    thanhCua(S.nac).forEach(t => { if ((o[t] || 0) >= 100 && !da[t]) { da[t] = 1; const k = (CF.nghieng[t] || [])[0]; if (k) log('«' + t + '» viên mãn: ' + TUH.tenDacTinh(t) + ' vượt người thường (+' + Math.round(CF.dacTinh * 100) + ' %).', 'a'); } });
  }
  const CHI_SO_DT = { STR: 'tan_cong', VIT: 'phong_ngu', END: 'khi_huyet', AGI: 'toc_do', PER: 'hoi_tam', SPR: 'noi_cong' };
  const TEN_DT = { tan_cong: 'tấn công', phong_ngu: 'phòng ngự', khi_huyet: 'khí huyết', toc_do: 'thân pháp', hoi_tam: 'hội tâm', noi_cong: 'nội lực' };
  TUH.tenDacTinh = t => TEN_DT[CHI_SO_DT[(CF.nghieng[t] || [])[0]]];
  TUH.hsDacTinh = k => Object.keys(S.dacTinh || {}).reduce((h, t) => h * (CHI_SO_DT[(CF.nghieng[t] || [])[0]] === k ? 1 + CF.dacTinh : 1), 1);
  // chỉ số chiến đấu gốc của người chơi: nội suy giữa nấc đầu dải và nấc đầu dải sau
  let dangKhop = false;
  // chỉ số gốc ở một mức sức v (đơn vị NV.boi): nội suy giữa hai nấc kề, chỉ số tăng theo nấc (thân pháp, chính xác…) không bị hụt
  const viTri = v => { let n = 1; while (n < 18 && NV.boi(n + 1) <= v + 1e-9) n++; return { n, t: (v - NV.boi(n)) / (NV.boi(n + 1) - NV.boi(n)) }; };
  const gocO = v => { const { n, t } = viTri(v), a = NV.goc(n), b = NV.goc(n + 1), g = {};
    for (const k in a) g[k] = t <= 1 ? a[k] + (b[k] - a[k]) * Math.max(0, t) : ['khi_huyet', 'noi_cong', 'tan_cong', 'phong_ngu'].includes(k) ? b[k] * v / NV.boi(19) : b[k];
    return g; };
  NV.gocTa = function () {
    if (!S.th) S.th = {};
    if (!dangKhop) { dangKhop = true; try { khop(); } finally { dangKhop = false; } }   // đặt nấc từ ngoài: đắp thanh trước khi tính sức
    const d = bacCua(S.nac), b0 = NV.boi(d.a), b1 = boiSau(d), q = TUH.q(), qb = TUH.qCs(), lech = window.XT ? XT.cua('lech_cs') || {} : {}, g = {};
    for (const k in NV.goc(d.a)) {
      const w = k === 'tan_cong' ? (() => { const [c, p] = CS.BK[CS.chinhBK()], x = {}; x[c] = (x[c] || 0) + CS.CF.chinhPhu[0]; x[p] = (x[p] || 0) + CS.CF.chinhPhu[1]; return x; })() : CS.CF.m[k];
      const qk = w ? Object.keys(w).reduce((a, b) => a + w[b] * qb[b], 0) : q, tong = w ? Object.values(w).reduce((a, b) => a + b, 0) : 1, he = w ? Object.keys(w).reduce((a, b) => a + w[b] * heDau(b, qb[b], lech), 0) / tong : 1;
      g[k] = gocO(b0 + (b1 - b0) * qk)[k] * he * TUH.hsDacTinh(k);
    }
    const bk = CS.chinhBK(); g.tan_cong *= CS.CF.tcSan + CS.CF.tcDai * Math.max(0, Math.min(100, (S.tc || {})[bk] || 0)) / 100;
    return g;
  };
  CS.tang = () => ({});   // không còn đường cộng thẳng chỉ số: mọi việc đẩy thanh

  // ---- phá quan ----
  const tpCo = () => Object.keys(S.kn || {}).map(id => ({ k: KN.get(id), t: S.kn[id].tang || 0 })).filter(x => x.k && x.t > 0);
  const DOI = {
    4: ds => ds.some(x => x.k.loai === 'tam_phap'),
    7: ds => ds.some(x => x.k.loai === 'tam_phap' && x.t >= 2),
    11: ds => ds.some(x => x.k.loai === 'tam_phap' && x.t >= Math.ceil((x.k.so_tang || 1) / 2)),
    15: ds => Object.values(HANH).every(h => ds.some(x => x.k.loai === 'tam_phap' && x.k.hanh === h && x.t >= Math.ceil((x.k.so_tang || 1) / 2))),
    18: ds => ds.some(x => (x.k.pham === 'cuc' || x.k.pham === 'than') && x.t >= (x.k.so_tang || 1))
  };
  TUH.duDieuKien = () => !!quan() && !!DOI[bacCua(S.nac).b](tpCo());
  // chỉ để thử (?full=1): học ngay công pháp mà ranh này đòi
  TUH.hocThu = function () {
    if (!FULL || !quan()) return;
    const tat = Object.values(KN.BY), tp = tat.filter(k => k.loai === 'tam_phap').sort((a, b) => (b.so_tang || 1) - (a.so_tang || 1));
    const hoc = (k, t) => { S.kn[k.id] = Object.assign({ td: 0 }, S.kn[k.id], { tang: t }); log('(thử) Học «' + k.ten + '» tầng ' + t + '.', 'm'); };
    if (bacCua(S.nac).b === 15) Object.values(HANH).forEach(h => { const k = tp.find(x => x.hanh === h); if (k) hoc(k, Math.ceil((k.so_tang || 1) / 2)); else log('Chưa có tâm pháp hành ' + h + ' trong dữ liệu.', 'b'); });
    else if (bacCua(S.nac).b === 18) { const k = tat.find(x => x.pham === 'than' || x.pham === 'cuc'); if (k) hoc(k, k.so_tang || 1); }
    else if (tp[0]) hoc(tp[0], Math.max(2, Math.ceil((tp[0].so_tang || 1) / 2)));
    render();
  };
  // ĐỘT PHÁ = bài phá quan cũ (thu_thach.js nối lại): thanh bán bộ đầy → bế quan một tháng, có thể bị quấy (null = không thành); ketPhaQuan áp kết quả, trả dòng báo
  TUH.sanSang = () => !!quan() && dayThuong() && bbPt() >= 100 && bacCua(S.nac).sau > 0;
  TUH.vaoPhaQuan = function () {
    if (!TUH.sanSang()) return null;
    if (DP.beQuanPhaQuan() || S.chet) { render(); return null; }
    const dan = DP.danCo()[0]; if (dan) { themVat(dan.ten, -1); log('Dùng ' + dan.ten + ' hỗ trợ đột phá.', 'm'); }
    return { dan: dan ? dan.ten : null };
  };
  TUH.ketPhaQuan = function (dat, dan, tu) {
    let chu;
    if (dat) { const sau = bacCua(S.nac).sau; log(chu = 'Đột phá thành công: ' + ten(sau) + '.', 'a'); TUH.lenNac(); if (tu) TUH.them(tu, '*'); }
    else {
      S.th.hong = (S.th.hong || 0) + 1;
      log(chu = 'Đột phá hỏng' + (dan ? ', nhờ đan nên không bị thương.' : '.'), 'b');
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
    themVat(tenVat, -slCan(tenVat, 1, 'tu')); const ra = TUH.them(CF.boiBo, '*'), t = Object.keys(ra).map(x => '«' + x + '» +' + ra[x] + ' %').join(', ');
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
  // Thông Mạch: thông lần lượt, thanh trước chưa đầy thì thanh sau đứng yên
  const chuaToi = t => { if (!CF.tuanTu.includes(bacCua(S.nac).a)) return false; const ds = thanhCua(S.nac), i = ds.indexOf(t); return i > 0 && ds.slice(0, i).some(x => (tien()[x] || 0) < 100); };
  TUH.chuaToi = chuaToi;
  const gioiHan = t => (chuaToi(t) ? tien()[t] || 0 : Math.min(TUH.binhCanh(t), nguong()));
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
    S.dp.td = Math.min(quan() ? 0.9 : 1, tbThuong(tien()) / 100) * c; S.th.moc = S.dp.td;
  }
  // tu vi cần để đầy hết thanh của một dải (bằng tổng các nấc cũ trong dải)
  const tvDai = d => { let t = 0; for (let n = d.a; n <= d.b && n < 19; n++) t += DP.can(n + 1); return t || DP.can(19); };
  // đưa S.th về đúng dải đang đứng; đặt nấc từ ngoài (bản lưu cũ, cảnh thử, mô phỏng) thì đắp thanh cho đủ nấc đó
  function khop() {
    const d = bacCua(S.nac); tien();
    if (S.th.dai !== d.a) {
      const cu = S.th.dai === undefined ? S.th : null;
      S.th = { dai: d.a, tien: cu && cu.nac === S.nac ? cu.tien || {} : {}, moc: 0, mg: cu ? cu.mg : false, mai: cu && cu.mai, d: cu && cu.d, dT: cu && cu.dT };
      if (S.dp) S.dp.td = 0;
    }
    const o = S.th.tien || (S.th.tien = {});
    if (S.nac > nacTuQ(d, phanQ(o, thanhCua(S.nac), quan()))) { const pt = ptTuNac(S.nac); thanhCua(S.nac).forEach(t => { o[t] = Math.max(o[t] || 0, pt); }); TUH.capNhatCs(); }
    S.th.nac = S.nac;
  }
  // con số nấc đi theo sức (trong dải)
  function nhichNac() {
    const d = bacCua(S.nac), n = nacTuQ(d, TUH.q());
    if (n > S.nac) { S.nac = n; S.th.nac = n; if (S.dp) S.dp.td = 0; log('Thân thể tiến thêm một bước: ' + ten(n) + '.', 'g'); }
    if (quan()) { if (moBB() && !S.th.mgq) { S.th.mgq = 1; if (!(tien()[quan().thanh] > 0)) S.th.mg = false; } S.th.banBo = banBo(); }
  }
  let dangHut = false;
  function hut() {
    if (dangHut || !S.dp || !S.hero) return;
    dangHut = true;
    try {
      khop();
      const d = bacCua(S.nac), c = DP.can(S.nac + 1), du = S.dp.td - (S.th.moc || 0);
      if (isFinite(c) && du > 0.01) {
        const ds = thanhCua(S.nac), o = tien(); let diem = du / tvDai(d) * 100 * ds.length;
        for (const t of dsThanh()) { const them = Math.max(0, Math.min(diem, gioiHan(t) - (o[t] || 0))); if (them > 0) { o[t] = Math.round(((o[t] || 0) + them) * 10) / 10; diem -= them; } }
        tienXong();
        if (coTht()) THT.bao();
      }
      dongBo();
    } finally { dangHut = false; }
  }
  TUH.hut = hut;
  function tienXong() {
    moDacTinh(); nhichNac(); TUH.capNhatCs();
    if (!quan() && bacCua(S.nac).sau && dayThuong()) TUH.lenNac();   // Phàm Phu: đầy là sang, không cần đột phá
  }

  function sauTien() {
    tienXong(); dongBo();
    if (coTht()) THT.bao();
    render();
  }

  // tốc độ mỗi lần bấm: cùng các hệ số làm nên tu vi của NPC (tâm pháp chính × phụ, ngộ tính, kình)
  TUH.trang = () => ({ ds: dsThanh(), tien: tien(), nguong: nguong(), quan: quan(), banBo: banBo(), day: dayThuong(), q: TUH.q(), sanSang: TUH.sanSang() });   // cho mp_song.js
  TUH.giaVat = b => giaVat(b);
  // ăn uống, phòng tu, việc tháng này (SK.hsTu) tính cả vào lượt bấm: trước 2026-12-23 thuê phòng mà bấm tu thì không nhanh hơn chút nào
  TUH.tocBuoc = () => CF.buoc * Math.max(CF.hsBuoc[0], Math.min(CF.hsBuoc[1], DP.T(S) / DP.chuan(S.nac) * DP.hsNgo(TUH.ngo()) * (window.KN && KN.hsKinh ? KN.hsKinh(S) : 1))) * (window.SK && SK.hsTu ? SK.hsTu(S) : 1);
  TUH.buoc = () => Math.max(1, Math.round(TUH.tocBuoc()));
  // cộng d % (cach_tu.js). dich: tên các thanh việc này đẩy; '*' = mọi thanh thường (đánh nhau: không đụng bán bộ); bỏ trống = tĩnh toạ, chỉ đẩy thanh vận công. Chia đều, không tràn sang thanh khác
  TUH.dich = dich => { const ds = dsThanh(), q = quan(); return dich === '*' ? ds.filter(t => !q || t !== q.thanh) : ds.filter(t => (dich ? dich.includes(t) : CF.vanCong.includes(t) || (q && t === q.thanh))); };
  TUH.them = function (d, dich) {
    hut(); const o = tien(), ra = {}, con = t => Math.max(0, gioiHan(t) - (o[t] || 0));
    let ds = TUH.dich(dich).filter(t => con(t) > 0);
    if (ds.length > 1 && dich !== '*') ds = [ds.includes(S.th.chu) ? S.th.chu : ds.sort((a, b) => (o[a] || 0) - (o[b] || 0))[0]];
    ds.forEach(t => { const x = Math.round(Math.min(d / ds.length, con(t)) * 10) / 10; if (x > 0) { o[t] = Math.round(((o[t] || 0) + x) * 10) / 10; ra[t] = x; } });
    if (Object.keys(ra).length) sauTien(); return ra;
  };
  TUH.vanDuoc = t => CF.vanCong.includes(t) || (!!quan() && t === quan().thanh);   // «Tu luyện» đẩy được thanh này không
  // tu một thanh bằng lượng tinh lực tự chọn (ui/tu_luyen.js); chiTinh = true: chỉ tính, không đổi gì.
  // trả { dung: tinh lực thật sự tốn, tang: % thanh, bc: % bình cảnh mài thêm }
  TUH.tuDon = function (ten, tam, chiTinh) {
    hut(); const ra = { dung: 0, tang: 0, bc: 0 }; if (dsThanh().indexOf(ten) < 0 || chuaToi(ten)) return ra;
    const o = tien(), cu = o[ten] || 0, mot = CF.tam * mx('tam_luc') * (window.TH && TH.heGiam ? TH.heGiam() : 1), r1 = x => Math.round(x * 10) / 10;
    tam = Math.max(0, Math.min(tam, S.tam));
    if (cu >= nguong() || !tam) return ra;
    const ketBc = cu > TUH.binhCanh(ten) - 0.5;
    if (!ketBc && !TUH.vanDuoc(ten)) return ra;
    if (ketBc) {   // đang kẹt bình cảnh: mài (ngồi mài được mọi thanh)
      ra.dung = tam; ra.bc = TUH.tocMai(TUH.binhCanhGoc(ten)) * CF.tam * (1 + (window.TRAN ? TRAN.cua('mai') : 0)) * tam / mot;
      if (chiTinh) return ra;
      const m = S.th.mai || (S.th.mai = {}); m[ten] = (m[ten] || 0) + ra.bc; S.tam -= tam;
      o[ten] = Math.max(cu, Math.min(nguong(), TUH.binhCanh(ten)));
      log('Mài bình cảnh «' + ten + '»: giờ ' + TUH.binhCanh(ten) + ' %.', 'g'); sauTien(); return ra;
    }
    const tac = /Mạch|Nhâm/.test(ten) && S.tac_nghen && S.tac_nghen.ngay > 0 ? 0.5 : 1;
    const toc = TUH.tocBuoc() * heVan() * tac, con = gioiHan(ten) - cu;
    ra.dung = Math.min(tam, con / toc * mot); ra.tang = r1(Math.min(con, toc * ra.dung / mot));
    if (chiTinh || ra.dung <= 0) return ra;
    S.tam = Math.max(0, S.tam - ra.dung); o[ten] = Math.min(gioiHan(ten), r1(cu + ra.tang));
    log('Tu «' + ten + '»: +' + ra.tang + ' %.', 'g'); sauTien(); return ra;
  };
  const heVan = () => (window.CTU && S.nac <= CTU.CF.nacMax ? CTU.CF.co_ban : 1);   // tĩnh toạ cơ bản ×0,6 ở chặng 1–7
  TUH.bam = function (ten) {
    hut();
    if (dsThanh().indexOf(ten) < 0 || chuaToi(ten)) return;
    const o = tien(), bc = TUH.binhCanh(ten), cu = o[ten] || 0;
    if (cu > bc - 0.5 && cu < nguong()) {
      if (!tonTam('mài bình cảnh «' + ten + '»')) return;
      const m = S.th.mai || (S.th.mai = {}); m[ten] = (m[ten] || 0) + TUH.tocMai(TUH.binhCanhGoc(ten)) * CF.tam * (1 + (window.TRAN ? TRAN.cua('mai') : 0));
      o[ten] = Math.max(cu, Math.min(nguong(), TUH.binhCanh(ten)));   // thanh nhích theo bình cảnh, không phải bấm thêm lượt để lấp khe
      log('Mài bình cảnh «' + ten + '»: giờ ' + TUH.binhCanh(ten) + ' %.', 'g'); sauTien(); return;
    }
    if (cu >= nguong()) { log('«' + ten + '» dừng ở ngưỡng ' + CF.nguong + ' %: phải vượt ngưỡng đã.', 'b'); return; }
    if (!TUH.vanDuoc(ten)) { log('«' + ten + '» không ngồi vận công mà lên được, phải làm đúng việc của nó.', 'b'); return; }
    if (!tonTam('tu hành «' + ten + '»')) return;
    const buoc = /Mạch|Nhâm/.test(ten) && S.tac_nghen && S.tac_nghen.ngay > 0 ? TUH.buoc() / 2 : Math.round(TUH.tocBuoc() * heVan() * 10) / 10;   // tắc nghẽn: thông mạch chậm một nửa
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
    if (banBo()) h = '<p><b>Bán bộ ' + ten(bacCua(S.nac).sau) + '</b></p>' + h;
    const viCho = !FULL && window.CHD ? CHD.vi(S.node, dai(S.nac)) : ''; if (viCho && S.nac >= 2) h += '<p class="m">' + viCho + '</p>';
    h += '<p class="m">Sức trong cảnh giới này: ' + Math.round(TUH.q() * 100) + ' % đường tới cảnh giới sau (thanh 60 %, bán bộ 20 %, đột phá 20 %).</p>';
    const dt = Object.keys(S.dacTinh || {}); if (dt.length) h += '<p class="m">Đặc tính đã mở: ' + dt.map(t => '«' + t + '» ' + TUH.tenDacTinh(t) + ' +' + Math.round(CF.dacTinh * 100) + ' %').join(' · ') + '</p>';
    dsThanh().forEach(t => {
      const p = Math.min(100, o[t] || 0), bc = TUH.binhCanh(t), dan = S.nac >= 2 ? TUH.dan(t) : null, ketNay = p > bc - 0.5 && p < nguong();
      h += '<div class="o3"><span>' + t + '</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:' + p + '%;background:#7a1f12"></i></span><span class="m">' + p + ' %' + (p >= nguong() && p < 100 ? ' 🔒' : '')
        + (dan && p < 100 ? ' · ' + dan.ten + ' ' + dan.v + ' / ' + dan.chuan + ' → bình cảnh ' + bc + ' %' : '') + '</span> ' + (chuaToi(t) ? '<span class="m">chờ thanh trước</span>' : ketNay ? '<button class="u-btn son" data-th="' + t + '">Mài bình cảnh</button>' : p >= 100 ? '' : (TUH.vanDuoc(t) ? '<button class="u-btn son" data-th="' + t + '">Tu luyện</button>' : '') + (ct ? ct.nutThanh(t, p) : '')) + '</div>';
      if (!TUH.vanDuoc(t) && p < 100 && ct) h += '<p class="m" style="margin:0 0 4px">Luyện bằng: ' + ct.cachCua(t) + '.</p>';
      const ket = p > bc - 0.5, ds = TUH.dsVat(t);
      if (S.nac >= 2 && p < 100 && ds.length) h += '<p class="m" style="margin:2px 0 8px">' + (ket ? 'Bình cảnh. ' : 'Ăn sớm sẽ nhờn thuốc. ') + ds.map(x => '<span title="Có ở: ' + TUH.nguon(x.it.ten) + '">' + x.it.ten + '</span> (+' + x.nap + ' %, có ' + x.co + ') '
        + (x.co && x.nap ? '<button class="u-btn son" data-lh="' + x.it.ten + '" data-t="' + t + '">Luyện hoá</button>' : '')
        + (viCho ? '' : '<button class="u-btn" data-lay="' + x.it.ten + '" data-bac="' + x.bac + '">' + (FULL ? 'Lấy' : 'Mua ' + giaVat(x.bac) + ' bạc') + '</button>') + (window.TLV && TLV.cuaToi(giaVat(x.bac)) ? '<button class="u-btn" data-doi="' + x.it.ten + '" data-bac="' + x.bac + '">Đổi ' + TLV.diem(S.nac, giaVat(x.bac)) + ' cống hiến</button>' : '')).join(' · ') + '</p>';
    });
    if (choMg() && coTht()) h += THT.htmlNut('ng');
    if (coTht()) h += THT.htmlTuy();
    if (choMg() && (FULL || !coTht())) h += '<p><b>Tới ngưỡng ' + CF.nguong + ' %.</b> Mini game (tạm): <button class="u-btn son" data-mg="1">Đạt</button> <button class="u-btn" data-mg="0">Hỏng</button></p>';
    if (q && dayThuong() && !moBB()) h += '<p><b>Đại viên mãn.</b> Muốn luyện bán bộ («' + q.thanh + '») phải học trước: ' + q.doi + '.' + (FULL ? ' <button class="u-btn" data-hoc="1">Học ngay (thử)</button>' : '') + '</p>';
    if (TUH.sanSang()) {
      const du = true;
      h += '<h3>Đột phá</h3><p class="m">«' + q.thanh + '» đã đầy. Đột phá tốn một tháng bế quan, có thể hỏng.</p>';
      if (du && coTht()) h += THT.htmlNut('pq') + ' ';
      if (FULL || !coTht()) h += '<button class="u-btn son" data-pq="1">Đạt</button> <button class="u-btn" data-pq="0">Hỏng</button>';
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
    const c = chang(p.nac)[1], k = ten in c ? c[ten] : quanCua(p.nac).tc, x = tcNpc(p, k), d = bacCua(p.nac);
    const loai = d.b <= 4 ? 'vo_ki' : 'tam_phap', pham = Math.max(0, ...tpNpc(p).filter(o => o.k.loai === loai && (!HANH[ten] || o.k.hanh === HANH[ten])).map(o => CF.bc.pham[o.k.pham] || 0));
    const kho = CF.khoChang.find(y => d.b <= y[0])[1];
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
    const cuoi = bacCua(p.nac).b;
    if (CF.quan[cuoi] && !DOI[cuoi](tpNpc(p))) {
      if (cuoi === 15) { const h = Object.values(HANH).find(h => !tpNpc(p).some(x => x.k.hanh === h && x.t >= Math.ceil((x.k.so_tang || 1) / 2))); const k = h && chon(k => k.hanh === h); if (k) len(k, Math.ceil((k.so_tang || 1) / 2)); }
      else if (cuoi === 18) { const k = chon(k => k.pham === 'cuc' || k.pham === 'than'); if (k) len(k, k.so_tang || 1); }
      else { const k = chon(() => true); if (k) len(k, cuoi === 4 ? 1 : cuoi === 7 ? 2 : Math.ceil((k.so_tang || 1) / 2)); }
    } else if (p.nac >= 4 && r() < CF.npc.hocThem) {
      const co = Math.max(-1, ...tpNpc(p).map(x => CF.bc.pham[x.k.pham] || 0)), ds = dsTP().filter(k => hopNac(k, p) && !(k.gioi && window.BCP && BCP.cam(k, p)) && (CF.bc.pham[k.pham] || 0) > co);
      if (ds.length) len(ds[ds.length - 1], 1);   // bậc kế ngay trên bộ đang có
    }
  }
  function lenNpc(p) {
    const cu = window.KN ? KN.daiNac(p.nac) : 0; p.nac = bacCua(p.nac).sau;
    if (window.KN && KN.daiNac(p.nac) !== cu) p.ngo = Math.min(CF.ngoMax, (p.ngo == null ? 50 : p.ngo) + CF.ngoDai);
    p.thn = { dai: p.nac, nac: p.nac, tien: {}, d: {}, moc: 0, t: p.thn.t }; p.td = 0; p.dk = {}; p.nacNgay = 0; delete p.vmTu; p.tt = 'sung'; p.sung = NHQ.CF.tt.ngaySung; if (window.CMN) CMN.xet(p);   // qua đại cảnh giới: chọn cải mệnh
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
    khopNpc(p);
    const th = p.thn, o = th.tien, ds = thanhCua(p.nac), q = quanCua(p.nac), c = DP.can(p.nac + 1);
    if (!isFinite(c)) return;
    const all = () => ds.concat(q && ((o[q.thanh] || 0) > 0 || (ds.every(t => (o[t] || 0) >= 100) && DOI[bacCua(p.nac).b](tpNpc(p)))) ? [q.thanh] : []), lim = t => Math.min(bcNpc(p, t), p.nac < 2 || th.mg ? 100 : CF.nguong);
    let diem = Math.max(0, (p.td || 0) - th.moc) / tvDai(bacCua(p.nac)) * 100 * ds.length * CF.npc.tuVi;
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
    if (q && (o[q.thanh] || 0) > 0 && !th.mgq) { th.mgq = 1; th.mg = false; }
    th.banBo = !!q && (o[q.thanh] || 0) >= CF.banBoTu;
    if (ds.every(t => (o[t] || 0) >= 100) && !(p.bt > 0)) {
      if (!q) return lenNpc(p);
      if ((o[q.thanh] || 0) >= 100) { if (thu('pq')) return lenNpc(p); p.bt = Math.max(p.bt || 0, NHQ.CF.thuongHong[0]); }
    }
    const d2 = bacCua(p.nac), qn = (q ? CF.phanThanh : 1) * ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length / 100 + (q ? CF.phanBanBo * (o[q.thanh] || 0) / 100 : 0), nn = nacTuQ(d2, qn);
    if (nn > p.nac) { p.nac = th.nac = nn; th.moc = p.td = 0; return; }
    p.td = th.moc = Math.min(0.9, ds.reduce((a, t) => a + (o[t] || 0), 0) / ds.length / 100) * DP.can(p.nac + 1);   // trần 0,9: td chạm mức cần thì npc_hq cắt mất thu nhập
  }
  function khopNpc(p) {
    // p.thn = tiến độ tu hành của NPC. KHÔNG dùng p.th: đó là thù hận với người chơi (trùng tên 2026-12-20 → 12-23 làm thiện cảm thành NaN)
    const d = bacCua(p.nac);
    if (!p.thn || p.thn.dai !== d.a) {
      const cu = p.thn && p.thn.dai === undefined && p.thn.nac === p.nac ? p.thn : null, moi = !p.thn;
      p.thn = cu || { tien: {}, d: {}, moc: 0, t: window.TH ? TH.idx() : 0 }; p.thn.dai = d.a; if (!moi && !cu) p.td = 0;
    }
    const th = p.thn, ds = thanhCua(p.nac), q = quanCua(p.nac), qn = (q ? CF.phanThanh : 1) * ds.reduce((a, t) => a + (th.tien[t] || 0), 0) / ds.length / 100 + (q ? CF.phanBanBo * (th.tien[q.thanh] || 0) / 100 : 0);
    if (p.nac > nacTuQ(d, qn)) { const pt = ptTuNac(p.nac); ds.forEach(t => { th.tien[t] = Math.max(th.tien[t] || 0, pt); }); }
    th.nac = p.nac;
  }
  // NPC mạnh theo đúng tiến trình như người chơi (nhân thêm trên sức của con số nấc)
  // NPC hưởng đặc tính như người chơi: mọi thanh của các dải đã qua (đã đột phá tức là từng đầy) + thanh đang đầy ở dải này; suy ra, không lưu
  const thanhNpc = p => { const d = bacCua(p.nac), ds = []; for (let n = 1; n < d.a; n = bacCua(n).b + 1) ds.push(...thanhCua(n)); const th = p.thn; if (th && th.dai === d.a) ds.push(...thanhCua(p.nac).filter(t => (th.tien[t] || 0) >= 100)); return ds; };
  TUH.dtNpc = p => { const h = {}; if (!p || p === S || !(p.id >= 0) || !(p.nac >= 1)) return h; thanhNpc(p).forEach(t => { const k = CHI_SO_DT[(CF.nghieng[t] || [])[0]]; if (k) h[k] = (h[k] || 1) * (1 + CF.dacTinh); }); return h; };
  // khi so sức bằng một con số: mỗi chỉ số nặng nhẹ đúng như trong công thức so sức (ATG.CF.w)
  TUH.heDt = p => { const w = (window.ATG && ATG.CF.w) || {}; return Object.entries(TUH.dtNpc(p)).reduce((a, [k, v]) => a * Math.pow(v, w[k] == null ? 0.5 : w[k]), 1); };
  TUH.heNpc = p => TUH.heTienDo(p) * TUH.heDt(p);
  TUH.heTienDo = p => {
    if (!p || p === S || !p.thn || p.thn.nac !== p.nac || p.thn.dai === undefined) return 1;
    const d = bacCua(p.nac), th = p.thn, ds = thanhCua(p.nac), q = quanCua(p.nac), b0 = NV.boi(d.a);
    const qn = (q ? CF.phanThanh : 1) * ds.reduce((a, t) => a + (th.tien[t] || 0), 0) / ds.length / 100 + (q ? CF.phanBanBo * (th.tien[q.thanh] || 0) / 100 : 0);
    return Math.max(1, (b0 + (boiSau(d) - b0) * qn) / NV.boi(p.nac));
  };
  // thanh đang kẹt bình cảnh của NPC. Còn thanh khác tu tiếp được thì trả [] (chưa cần bỏ công đi tìm vật)
  TUH.ketNpc = p => {
    if (!p.thn || p.thn.nac !== p.nac || p.nac < 2 || p.nac >= NHQ.CF.nacMax) return [];
    const th = p.thn, tran = th.mg ? 100 : CF.nguong, q = quanCua(p.nac), ds = thanhCua(p.nac).concat(q && (th.tien[q.thanh] || 0) > 0 ? [q.thanh] : []).filter(t => (th.tien[t] || 0) < tran), ket = ds.filter(t => (th.tien[t] || 0) >= bcNpc(p, t));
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
  const sanSang = () => TUH.sanSang();
  DP.chan = function () { return sanSang() ? [] : ['chưa tới lúc đột phá']; };
  DP.thu = function () { if (!sanSang()) return false; if (coTht()) return THT.thuPhaQuan(); const n = S.nac; TUH.phaQuan(rnd() < tiLeDat()); return S.nac > n; };
  DP.thieuCong = function () { return [{ ten: 'thanh tu hành', ok: false }]; };   // mô phỏng không còn thưởng nhảy nấc
  // +10 % «Đại Viên Mãn» cũ bỏ cho người chơi: sức của dải đã đúng 0,6 + 0,2 + 0,2
  const vm0 = DP.hsVM;
  DP.hsVM = function (ai) { if (ai && ai !== S) return vm0.apply(this, arguments); return 1; };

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