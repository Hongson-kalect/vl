/* MPS — nhân vật trong mô phỏng tự lo thân (đợt 0.8, 2026-12-23; phản hồi chơi thử, test_case/PHAN-HOI-CHOI-THU.md):
   1. lam_thue «Kiếm bạc»: túng tiền ăn thì tự cân nhắc làm thuê, nhận việc ở bảng, hái, săn hay bán đồ dư (kiem_bac.js), có tiền rồi mới quay lại hướng đã chọn (the_gioi/31 §2 tag mp_lam_thue).
   2. dot_pha: thanh tu hành kẹt bình cảnh thì luyện hoá vật (mua nếu đủ tiền), không mua nổi thì mài (the_gioi/144). Vừa là việc tự chen vào, vừa là một hướng riêng.
   3. S.mp_tc: gặp lựa chọn thì tự quyết theo tính cách qua CN thay vì dừng hỏi (the_gioi/113 §19). Mặc định TẮT: the_gioi/55 §3 chốt dừng hỏi.
   Việc hằng ngày vẫn chọn bằng CHON (tag × áp lực); file này chỉ thêm việc và bối cảnh. Nạp sau mo_phong, tu_hanh, gia_chuan, cn_danh_muc. Số TẠM ở MPS.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.MP || !window.SH || !SH.HUONG || !window.CHON) return;
  const CF = { duThang: 2,          // còn dưới chừng này tháng tiền ăn thì bắt đầu thấy túng
    haiNguong: 0.5,                 // hướng hái thuốc: túng quá mức này mới bỏ hái đi làm việc khác
    lam: 5, lamDu: 0.3, nhuong: 0.85,  // túng hẳn: làm thuê ×(1+lam), việc khác ×(1−nhuong); dư tiền: làm thuê ×lamDu
    ket: 0.3, pha: 3 };             // mọi thanh đều kẹt: tĩnh toạ ×ket (tu nữa cũng tràn), phá bình cảnh ×pha
  const MPS = window.MPS = { CF };
  const kep = (x, a, b) => Math.max(a, Math.min(b, x)), tim = k => DD_ACT.find(a => a.k === k);
  const VIEC = ['viec'], noiLam = () => (window.KB && KB.canNg ? KB.canNg().length > 0 : null) || VIEC.map(k => [k, SH.coAct(k)]).find(x => x[1]);

  // ---------- 1. đi làm ----------
  MPS.com = () => (window.SK && SK.gia ? SK.gia(S, Math.max(0, Math.min(3, S.muc || 0))) : SH.anNgay() * 30);
  MPS.tung = () => kep(1 - S.bac / Math.max(1, MPS.com() * CF.duThang), 0, 1);   // 0 = đủ ăn, 1 = hết sạch

  // ---------- 2. bình cảnh ----------
  const GIA = bac => window.TUH && TUH.giaVat ? TUH.giaVat(bac) : Infinity;
  MPS.ket = () => {   // các thanh đang kẹt; tat = không thanh nào còn tu tiếp được
    if (!window.TUH || !TUH.trang || S.nac < 2) return { ds: [], tat: false };
    const t = TUH.trang(), chua = t.ds.filter(x => (t.tien[x] || 0) < 100), ds = chua.filter(x => (t.tien[x] || 0) > TUH.binhCanh(x) - 0.5 && (t.tien[x] || 0) < t.nguong);
    return { ds, tat: chua.length > 0 && ds.length === chua.length, thieuCp: !!t.quan && !t.banBo && t.day && !TUH.duDieuKien() ? t.quan.doi : '' };
  };
  const duTam = () => S.tam >= mx('tam_luc') * TUH.CF.tam;
  // thanh đã đầy mà bài phá quan còn đòi tâm pháp (TUH.CF.quan[].doi): bộ đang có chưa đủ tầng thì luyện tiếp; chưa có thì mua ở nơi đang đứng
  MPS.loCp = () => {
    if (!window.KN || !MPS.ket().thieuCp) return null;
    const co = Object.keys(S.kn || {}).map(id => ({ k: KN.get(id), t: S.kn[id].tang || 0 })).filter(x => x.k && x.k.loai === 'tam_phap' && x.t > 0);
    const HANH = ['kim', 'moc', 'thuy', 'hoa', 'tho'], hop = k => k.loai === 'tam_phap' && (S.nac !== 15 || (HANH.includes(k.nguyen_to) && !co.some(x => x.k.nguyen_to === k.nguyen_to))) && (S.nac !== 18 || k.pham === 'cuc' || k.pham === 'than');
    const dang = Object.keys(S.kn_hoc || {}).find(id => KN.get(id) && hop(KN.get(id))); if (dang) return window.HT ? { loai: 'linh_hoi', id: dang } : null;   // sách, thầy chỉ cho một phần (bi_tich.js): còn lại phải ngồi lĩnh hội
    const ban = []; [['cpc', () => KN.hang(), null], ['cpc_tt', d => KN.tanThu(d.id), 'tan_thu']].forEach(([a, ds, chi]) => { const d = SH.coAct(a); if (d && !(window.KTE && (KTE.chan(d) || KTE.ddCH(d)))) ds(d).filter(k => hop(k) && !KN.lyDoKhongHoc(k).length).forEach(k => ban.push({ k, chi, dd: d.id, gia: chi ? Math.max(5, Math.round((window.BT1 && BT1.giaCu ? BT1.giaCu(k) : KN.gia(k)) * 0.5)) : KN.gia(k) })); });
    const re = ban.sort((a, b) => a.gia - b.gia)[0], do_ = co.filter(x => x.t < (x.k.so_tang || 1) && KN.duTang(x.k, x.t + 1)).sort((a, b) => b.t / b.k.so_tang - a.t / a.k.so_tang)[0];
    if (re && (S.nac === 15 || S.nac === 18 || !co.length) && S.bac >= re.gia) return { loai: 'mua', x: re };
    if (do_ && ['hoc', 'tap', 'luyen'].some(a => SH.coAct(a))) return { loai: 'luyen', x: do_ };
    return re ? { loai: 'thieu_bac', gia: re.gia } : null;
  };
  const lamDuoc = c => !!c && c.loai !== 'thieu_bac' && (c.loai !== 'linh_hoi' || duTam());
  const hocCp = c => {
    if (c.loai === 'linh_hoi') { const ten = KN.get(c.id).ten, o = S.kn_hoc[c.id]; HT.chuDong(3); return S.kn[c.id] ? `lĩnh hội xong «${ten}», đủ điều kiện phá quan` : `ngồi lĩnh hội «${ten}» (${Math.floor(o.td)}/${o.can})`; }
    if (c.loai === 'mua') { const da = () => S.kn[c.x.k.id] || (S.kn_hoc || {})[c.x.k.id]; S.dd = c.x.dd; if (window.UI && UI.st) UI.st.cpc = { chi: c.x.chi, dd: c.x.dd }; KN.mua(c.x.k.id); return da() ? `muốn phá quan phải có tâm pháp: mua «${c.x.k.ten}» (${c.x.gia} bạc)` : `muốn mua «${c.x.k.ten}» mà không được`; }
    const a = ['hoc', 'tap', 'luyen'].find(v => SH.coAct(v)), d = SH.coAct(a); S.kn_tu = c.x.k.id; S.dd = d.id; tim(a).run(d); return `luyện «${c.x.k.ten}» cho đủ tầng phá quan (tầng ${S.kn[c.x.k.id].tang})`;
  };
  const phaBC = () => {
    const cp = MPS.loCp(); if (lamDuoc(cp)) return hocCp(cp);
    const k = MPS.ket(), t = k.ds.slice().sort((a, b) => TUH.binhCanh(a) - TUH.binhCanh(b))[0]; if (!t) return 'không còn thanh nào kẹt';
    const L = TUH.dsVat(t).filter(v => v.nap > 0), san = L.filter(v => v.co).sort((a, b) => b.nap - a.nap)[0], giu = MPS.com();
    const mua = san ? null : L.filter(v => S.bac - GIA(v.bac) >= giu).sort((a, b) => b.nap / GIA(b.bac) - a.nap / GIA(a.bac))[0], v = san || mua, dau = `«${t}» kẹt bình cảnh ${TUH.binhCanh(t)} %: `;
    if (mua) TUH.layVat(mua.it.ten, mua.bac);
    if (v) { TUH.luyenHoa(t, v.it.ten); return dau + `${mua ? 'mua ' + v.it.ten + ' (' + GIA(v.bac) + ' bạc), ' : ''}luyện hoá ${v.it.ten}`; }
    TUH.bam(t); return dau + 'không có vật, ngồi mài';
  };

  SH.HUONG.push(
    { id: 'lam_thue', dam: true, ten: 'Kiếm bạc', mo: 'Tự cân nhắc theo tính cách: việc thuê, việc ở bảng nhiệm vụ, hái thuốc đem bán, săn thú lấy thịt, bán đồ dư trong túi. Tu luyện chậm lại.',
      ok: () => (noiLam() ? { ok: true } : { ok: false, ly: 'nơi này không có cách nào kiếm bạc' }), chi: () => 0, thu: () => 'bạc',
      ngay: () => { if (window.KB && KB.lamNg) return KB.lamNg(); const x = noiLam(); if (!x) return 'không ai thuê'; const b = S.bac; S.dd = x[1].id; tim(x[0]).run(x[1]); const d = S.bac - b; return `${x[1].ten || 'làm thuê'}: ${d > 0 ? '+' + d + ' bạc' : 'không được đồng nào'}`; } },
    { id: 'dot_pha', dam: true, ten: 'Dồn sức phá cảnh', mo: 'Tĩnh toạ tới khi kẹt bình cảnh thì tìm vật luyện hoá hoặc ngồi mài; thiếu bạc mua vật thì đi kiếm bạc.',
      ok: () => (window.TUH && TUH.trang ? { ok: true } : { ok: false, ly: 'bản này không có thanh tu hành' }), coViec: () => (MPS.ket().ds.length > 0 && duTam()) || lamDuoc(MPS.loCp()), chi: () => 0, thu: () => 'tiến độ cảnh giới', ngay: phaBC });

  const boi0 = SH.boi;
  SH.boi = huong => {
    const o = Object.assign({}, boi0()), nhan = (k, h) => { o[k] = (o[k] == null ? 1 : o[k]) * h; };
    let tung = MPS.tung(); const k = MPS.ket();
    // hướng phá cảnh mà đang kẹt: tiền mua vật rẻ nhất còn tác dụng cũng là thứ đang thiếu
    if (huong === 'dot_pha' && k.ds.length) { const g = Math.min(...k.ds.map(t => Math.min(...TUH.dsVat(t).filter(v => v.nap > 0).map(v => (v.co ? 0 : GIA(v.bac))), Infinity))); if (g > 0 && isFinite(g)) tung = Math.max(tung, 0.6 * kep(1 - S.bac / (g + MPS.com()), 0, 1)); }
    const cp = MPS.loCp(); if (cp && cp.loai === 'thieu_bac') tung = Math.max(tung, (huong === 'dot_pha' ? 0.6 : 0.3) * kep(1 - S.bac / cp.gia, 0, 1));
    if (k.thieuCp && !cp && S.mp_nho !== S.nac) { S.mp_nho = S.nac; log(`Muốn phá quan phải có ${k.thieuCp}, mà ở ${NODE[S.node].ten} không có chỗ học.`, 'b'); }
    if (huong === 'hai_thuoc' && window.KB && KB.haiDuBan && KB.haiDuBan() && tung < CF.haiNguong) tung = 0;   // đã chọn đi hái mà nơi này có chỗ bán: hái xong bán luôn (kiem_bac.js); bán mà vẫn tụt dưới một tháng tiền ăn thì mới đi kiếm cách khác
    nhan('lam_thue', tung > 0 ? 1 + CF.lam * tung : huong === 'lam_thue' ? 1 : CF.lamDu);
    if (tung > 0 && noiLam()) SH.HUONG.forEach(h => { if (h.id !== 'lam_thue' && h.id !== 'nghi_duong') nhan(h.id, 1 - CF.nhuong * tung); });
    if (k.ds.length || lamDuoc(cp)) nhan('dot_pha', CF.pha);
    if (k.tat) nhan('tu_luyen', CF.ket);
    return o;
  };

  // ---------- 3. tự quyết khi gặp lựa chọn ----------
  // yếu tố mới (chưa có trong danh mục); phần còn lại dùng lại: lay_duoc, giu_tien, luong_tam_gay, ngai_danh
  if (window.CN) {
    CN.dangKyYT('duoc_long', { tinh: c => c.duoc || 0, nhay: { tang: ['hu_vinh', 'hao_phong', 'trong_nghia', 'trung_thanh'], giam: ['co_doc', 'khinh_nguoi'] }, ghi: 'được lòng một phe hoặc người trong vùng' });
    CN.dangKyYT('ket_thu', { tinh: c => c.thu || 0, nhay: { tang: ['nhat_gan', 'da_nghi'], giam: ['dung_cam', 'hieu_thang', 'nong_nay'] }, ghi: 'rước thêm thù với một phe' });
    CN.dangKyYT('viec_nghia', { tinh: c => c.nghia || 0, quy: [{ tag: ['nhan_tu', 'trong_nghia', 'chinh_truc'], k: 1.5 }, { tag: ['ai_ky', 'ta_ac', 'am_hiem'], k: -0.8 }], gioiHan: [0, 3], ghi: 'làm được việc nghĩa' });
    CN.dangKyYT('biet_them', { tinh: c => c.biet || 0, nhay: { tang: ['to_mo', 'tinh_mat'] }, ghi: 'biết thêm một chuyện' });
    CN.dangKyHD('mp_chon', { nhu: 'su_kien', loi: ['lay_duoc', 'duoc_long', 'viec_nghia', 'biet_them'], hai: ['giu_tien', 'ket_thu', 'luong_tam_gay', 'ngai_danh'] });
  }
  const VI = { lay_duoc: 'có lợi', duoc_long: 'được lòng người', viec_nghia: 'việc nghĩa', biet_them: 'muốn biết thêm', giu_tien: 'tiếc của', ket_thu: 'ngại kết thù', luong_tam_gay: 'lương tâm không cho', ngai_danh: 'ngại nguy hiểm' };
  // hệ quả của một lựa chọn → độ lớn (bạc quy đổi, thước = CN.L)
  MPS.ctx = op => {
    const L = CN.L(S), c = { a: S, aff: 0, g: 0, so: 0, duoc: 0, thu: 0, nghia: 0, biet: 0, mucTam: 0, ngai: 0, ct: true }, gb = DATA.gia_base[dai(S.nac)], quy = v => L * Math.log1p(v / L);   // quy: món tiền càng lớn, mỗi đồng thêm càng ít nặng (không để tiền lấn át mọi thứ)
    const cong = (ds, x) => [].concat(ds || []).forEach(t => { switch (t && t.loai) {
      case 'bac_theo_dai': c.g += x * quy(gb * (t.he_so || 0.1)); break; case 'tru_bac': c.so += x * quy(Math.min(S.bac, gb * (t.he_so || 0.1))); break;
      case 'nguyen_lieu': case 'nguyen_lieu_cu_the': c.g += x * 0.1 * L * (t.so || 1); break; case 'vat_pham': case 'buff': c.g += x * 0.3 * L; break; case 'hoi': c.g += x * 0.2 * L; break;
      case 'cong_hien': c.g += x * 0.05 * L * (t.diem || 1); break; case 'tang_vinh_vien': c.g += x * 1.5 * L; break; case 'nhan_tru_vat': c.g += x * 2 * L; break; case 'hoc_than_cong': c.g += x * 5 * L; break;
      case 'ke_vi': case 'de_nghi_chuc_vu': case 'tu_chat': c.g += x * L; break; case 'mat_vat': c.so += x * 0.2 * L; break;
      case 'doi_quan_he': c.duoc += x * 0.1 * L * Math.max(0, t.hao_cam || 0); c.thu += x * 0.12 * L * (Math.max(0, t.thu_han || 0) + Math.max(0, -(t.hao_cam || 0))); break; case 'hao_cam': c.duoc += x * 0.05 * L * (t.diem || 1); break;
      case 'tiet_lo_tin': c.biet += x * 0.15 * L; break; case 'dau_an': { const q = DATA.cuc_tinh[t.ma]; if (q === 'nhan_hau') c.nghia += x * 0.5 * L; if (q === 'tan_nhan') c.mucTam += x * L; break; }
      case 'tru': c.ngai += x * L * (t.ti_le || 0.1); break; case 'debuff': c.ngai += x * 0.2 * L; break; case 'thuong_tich': c.ngai += x * 0.8 * L; break; case 'phuc_kich': c.ngai += x * 0.5 * L; break;
    } });
    if (op.kiem_tra_khi_van || op.xac_suat_co_so !== undefined) {   // cùng công thức chay() ở demo.js
      const kv = op.kiem_tra_khi_van || op, hs = (op.ho_tro && op.ho_tro[0] && op.ho_tro[0].he_so) || 0, p = kep(kv.xac_suat_co_so + (kv.he_so_khi_van || 0.004) * S.khi_van + hs * S.nac * 3, 0.05, 0.95);
      cong(op.neu_thang, p); cong(op.neu_bai, 1 - p);
    } else cong(op.thuong, 1);
    return c;
  };
  MPS.canOps = (ops, khoa) => {
    const ban = ops.map((op, i) => Object.assign(CN.xet(S, 'mp_chon', MPS.ctx(op)), { i, diem2: 0 })); ban.forEach(b => { b.diem2 = b.diem + CN.nhieu('mp|' + khoa + '|' + b.i, 0.02 * CN.L(S)); });
    const tot = ban.reduce((a, b) => (b.diem2 > a.diem2 ? b : a)), sk = ban.filter(b => b !== tot);
    // lý do: khoản lợi lớn nhất của lối đã chọn, hoặc khoản hại lớn nhất đã tránh được
    const loi = tot.ct.filter(c => c.gt > 0.01).sort((a, b) => b.gt - a.gt)[0], tranh = sk.flatMap(b => b.ct).filter(c => c.gt < -0.01).sort((a, b) => a.gt - b.gt)[0], x = loi && (!tranh || loi.gt >= -tranh.gt) ? loi : tranh;
    return { i: tot.i, vi: x ? VI[x.yt] : '', ban };
  };
  // d = chỗ dừng của MP.vong; trả { i, vi } hoặc null (không tự quyết được → dừng hỏi như cũ)
  MP.tuQuyet = d => {
    if (!d || !d.ops || !d.ops.length) return null;
    if (d.loai === 'ay') { const k = AY.tuChon(), i = S.ay.opts.findIndex(o => o.id === k); return i < 0 ? null : { i, vi: 'hợp tính mình' }; }
    if (d.loai === 'lua_chon') { const ev = evCua(S.dang), ops = d.step === '__lap' ? ev.ket_qua.lua_chon : stepOf(ev, d.step).yeu_cau.lua_chon; return ops && ops.length && window.CN ? MPS.canOps(ops, d.ev + '|' + d.step + '|' + S.ngay) : null; }
    if (d.loai === 'bi_canh') return { i: d.mac || 0, vi: '' };
    return { i: 0, vi: '' };   // chỉ có một lối (dưỡng thương, đi tiếp, thiếu vật thì bỏ)
  };
})();
