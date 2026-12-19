/* CHH — chí hướng của NPC (the_gioi/128 phụ lục AG, AH; chốt 2026-12-17). SỐ LÀ TẠM, gom ở CHH.CF. Tắt: ?chh=0.
   - Một danh sách chung: p.ch = chí hướng CHÍNH { id, tu } (mức 1), p.sn = tối đa hai chí hướng PHỤ (mức CF.phu).
   - Chọn theo trọng số tính cách (DIEM), hoàn cảnh quyết cái nào được chọn (được), cặp KHẮC không đi cùng, cặp HỢP dễ đi cùng. Đổi khi đạt / mất lý do / có thù mới.
   - Tác dụng: chí hướng là TAG ch_<id> (CHH.wThem, mức 1 / 0,4) trong công thức CHON (hệ số từ CF.boi, kTag); p.chf chỉ còn bối cảnh khoảng cách sức; chuyến đi; các hệ sẵn có hỏi CHH.hs(p, khoá).
   - Bước đệm: báo thù / lên chức mà thiếu quá xa thì đi bái sư, chưa có thế lực thì tìm thế lực (p.buoc). Sức đối phương theo UL (ước lượng). */
(function () {
  'use strict';
  if (!window.TH || !window.CHON || !window.NHO || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]chh=0(&|$)/.test(location.search), phu: 0.4, soPhu: 2, trong: 0.8, hopHs: 1.8, kTag: 2.5, xaCho: 6, valThu: 10, valChuc: 6, cucThang: 0.5, nghiBo: 36, tran: [0.3, 3], xaQua: 0.5, du: 1.2, tapGap: 1.8, tapXa: 1.1, nhoXa: 1.3,
    choRo: 6, tnPhai: 0.97, tnTran: 1.5, tnDoi: 0.7, tnXs: 0.07, sa: 0.5, ban: 55,
    tn: { thua_dau: { cau_dao: 0.25, duong_danh: 0.15, xung_ba: 0.1 }, bi_mat: { hanh_hiep: 0.25, lam_giau: 0.2 }, duoc_giup: { hanh_hiep: 0.15, ket_giao: 0.2 }, mat_ban: { hanh_hiep: 0.3, cau_dao: 0.2, che_cho: 0.2 }, tui: { lam_giau: 0.08, cuop_doat: 0.05 },
      thay: { tinh_nghe: 0.01 }, co_tro: { boi_duong: 0.06, che_cho: 0.02 }, ban_than: { ket_giao: 0.04, dao_lu: 0.04 }, mot_minh: { ngao_du: 0.03, an_cu: 0.02 }, theo_the_luc: { vao_the_luc: 0.05 },
      thang_dau: { duong_danh: 0.2, xung_ba: 0.15 }, duoc_vat: { bi_canh: 0.25, diet_yeu: 0.1 }, giet_nguoi: { sat_sinh: 0.25, ta_tu: 0.15, cuop_doat: 0.05 }, bi_thu: { sat_sinh: 0.1, an_cu: 0.1 }, bi_thuong: { an_cu: 0.15, diet_yeu: 0.1 } },
    lay: 0.04, thang: ['thay', 'co_tro', 'ban_than', 'mot_minh', 'theo_the_luc', 'bi_thuong', 'tui'],
    vaoXs: 0.1, vaoNac: 2, vaoTieng: 30, sangChuc: 0.7, dlXs: 0.25, dlA: 55, kgA: 4, ngheExp: 0.4,
    boi: { cau_dao: { tu_luyen: 1.8, tham_ngo: 1.4, giao_du: 0.8 }, len_chuc: { lam_viec: 1.3, giao_du: 1.3 }, che_cho: { tu_luyen: 1.3, hoc_vo: 1.3 }, an_cu: { tu_luyen: 0.5, hoc_vo: 0.5, lam_viec: 1.3, di_cho: 1.3, nghi: 1.3, giao_du: 1.2 },
      lam_giau: { lam_viec: 1.6, di_cho: 1.8, tu_luyen: 0.8 }, tinh_nghe: { lam_viec: 1.5, tham_ngo: 1.2 }, hanh_hiep: { hoc_vo: 1.4, giao_du: 1.2 }, duong_danh: { hoc_vo: 1.4, giao_du: 1.3 },
      ngao_du: { di_lai: 2.5, giao_du: 1.3, tu_luyen: 0.8 }, ket_giao: { giao_du: 2.2, tu_luyen: 0.9 }, vao_the_luc: { hoc_vo: 1.5, tu_luyen: 1.3, giao_du: 1.3 }, xung_ba: { hoc_vo: 1.5, giao_du: 1.2 }, cuop_doat: { hoc_vo: 1.3, lam_viec: 0.7 }, ta_tu: { tu_luyen: 1.3, hoc_vo: 1.3, giao_du: 0.6 }, diet_yeu: { tham_hiem: 4 }, bi_canh: { tham_hiem: 2 }, dao_lu: { giao_du: 1.3 } },
    hs: { boi_duong: { thu: 3 }, bi_canh: { doan: 2.5 }, sat_sinh: { hung: 2 }, len_chuc: { chuc: 0.3 }, tinh_nghe: { hocNghe: 3 }, hanh_hiep: { giup: 2 }, duong_danh: { danh: 1.6 }, xung_ba: { danh: 2, chuc: 0.4, hung: 1.5 }, cuop_doat: { hung: 1.3 } },
    canManh: { xung_ba: 1.8, ta_tu: 0.3, bao_thu: 2, len_chuc: 1.5, cau_dao: 2, che_cho: 1.5, vao_the_luc: 1.5, duong_danh: 1.3, an_cu: 0.5, lam_giau: 0.7 },
    khac: [['an_cu', 'ngao_du'], ['an_cu', 'sat_sinh'], ['an_cu', 'bao_thu'], ['sat_sinh', 'hanh_hiep'], ['ta_tu', 'hanh_hiep'], ['cuop_doat', 'hanh_hiep'], ['ta_tu', 'an_cu'], ['cuop_doat', 'an_cu'], ['xung_ba', 'an_cu']],
    hop: [['ngao_du', 'bi_canh', 'diet_yeu'], ['len_chuc', 'ket_giao', 'duong_danh'], ['tinh_nghe', 'lam_giau', 'an_cu'], ['cau_dao', 'bi_canh'], ['hanh_hiep', 'diet_yeu', 'duong_danh'], ['xung_ba', 'len_chuc', 'duong_danh'], ['ta_tu', 'sat_sinh'], ['cuop_doat', 'lam_giau', 'sat_sinh']] };
  const TEN = { bao_thu: 'báo thù', len_chuc: 'lên chức', cau_dao: 'cầu đạo', che_cho: 'che chở người thân', an_cu: 'an cư', lam_giau: 'làm giàu', tinh_nghe: 'tinh thông nghề', hanh_hiep: 'hành hiệp trừ gian', duong_danh: 'dương danh',
    ngao_du: 'ngao du', ket_giao: 'kết giao bằng hữu', vao_the_luc: 'vào thế lực', boi_duong: 'bồi dưỡng đệ tử', dao_lu: 'tìm đạo lữ', bi_canh: 'thám hiểm bí cảnh', sat_sinh: 'sát phạt', diet_yeu: 'diệt yêu thú', xung_ba: 'xưng bá', cuop_doat: 'cướp đoạt', ta_tu: 'tà tu', chua_ro: 'chưa rõ chí hướng' };
  const CHH = window.CHH = { CF, TEN, dem: {} };
  const dem = k => { CHH.dem[k] = (CHH.dem[k] || 0) + 1; };
  const tg = (p, ...k) => NHO.tg(p, ...k), rb = (...a) => RNG.bam(['chh'].concat(a).join('|')), song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const L = k => (DATA.chuc_vu || {})[k] || [];
  // mức của một chí hướng ở một người: 1 = chính, CF.phu = phụ, 0 = không
  const muc = (p, id) => (p.ch && p.ch.id === id ? 1 : p.sn && p.sn.includes(id) ? CF.phu : 0);
  const cuaNguoi = p => (p.ch ? [p.ch.id].concat(p.sn || []) : []);
  CHH.muc = muc; CHH.co = (p, id) => muc(p, id) > 0;
  // các hệ khác hỏi: hệ số của một khoá (macDinh = 0: phần cộng thêm)
  CHH.hs = (p, khoa, macDinh) => {
    const nen = macDinh == null ? 1 : macDinh;
    if (!CF.bat || !p.ch) return nen;
    if (khoa === 'bai') { let v = 1; for (const id of cuaNguoi(p)) v += muc(p, id) * ((CF.canManh[id] || 1) - 1); return Math.max(CF.tran[0], Math.min(CF.tran[1], v)) * (p.buoc === 'bai' ? 2 : 1); }
    let kq = nen;
    for (const id of cuaNguoi(p)) { const v = (CF.hs[id] || {})[khoa]; if (v != null) kq = Math.max(kq, nen + muc(p, id) * (v - nen)); }
    return kq;
  };
  const coTro = p => NHO.troCua(p).length > 0 || !!NHO.thayCua(p) || p.dl != null;
  // trọng số theo tính cách (chưa xét hoàn cảnh)
  const DIEM = {
    len_chuc: p => 0.3 + tg(p, 'hieu_thang', 'tham', 'mo_cuong', 'ai_ky'), cau_dao: p => 0.2 + 1.5 * tg(p, 'cau_dao') + tg(p, 'tham_vo', 'nhan_nai'),
    che_cho: p => 0.2 + tg(p, 'trung_thanh', 'thuong_de_tu', 'thuong_gia_dinh', 'trong_nghia'), an_cu: p => 0.35 + tg(p, 'nhat_gan', 'can_cu'), lam_giau: p => 0.15 + tg(p, 'tham', 'co_hoi'),
    tinh_nghe: p => 0.1 + 0.6 * tg(p, 'can_cu', 'nhan_nai') + (p.ng ? 0.5 : 0), hanh_hiep: p => 0.05 + 0.6 * tg(p, 'chinh_truc', 'trong_nghia', 'dung_cam'), duong_danh: p => 0.1 + 0.7 * tg(p, 'hu_vinh', 'hieu_thang', 'ai_ky'),
    ngao_du: p => (0.15 + tg(p, 'to_mo', 'phong_tung')) * (p.k ? 0.4 : 1), ket_giao: p => 0.2 + tg(p, 'hao_phong', 'hu_vinh') + 0.5 * tg(p, 'trong_nghia'), vao_the_luc: p => 0.4 + tg(p, 'tham_vo', 'mo_cuong') + 0.5 * tg(p, 'tham'),
    boi_duong: p => 0.05 + 0.6 * tg(p, 'thuong_de_tu'), dao_lu: p => Math.max(0, 0.25 + 0.2 * tg(p, 'thuong_gia_dinh') - 0.15 * tg(p, 'co_doc')), bi_canh: p => 0.05 + 0.4 * tg(p, 'to_mo', 'tham', 'mo_cuong'),
    sat_sinh: p => 0.6 * tg(p, 'ta_ac', 'tan_bao'), diet_yeu: p => 0.05 + 0.35 * tg(p, 'dung_cam', 'hieu_thang', 'chinh_truc', 'trong_nghia'),
    xung_ba: p => 0.6 * tg(p, 'khinh_nguoi', 'hieu_thang', 'tham_vo') * ((p.nac || 1) >= 3 ? 1 : 0.3), cuop_doat: p => 0.5 * tg(p, 'tham', 'tan_bao', 'ta_ac') * (tg(p, 'chinh_truc', 'trong_nghia', 'nhan_tu') ? 0.1 : 1),
    ta_tu: p => (!tg(p, 'ta_ac', 'tan_bao') || tg(p, 'chinh_truc', 'nhan_tu') || (window.TA && TA.chinhPhai(p)) ? 0 : 0.9 * tg(p, 'ta_ac') + 0.35 * tg(p, 'tan_bao', 'am_hiem')) };
  // trọng số = tính cách + trải nghiệm (p.kl, phai dần)
  const diem = (p, id) => { const b = DIEM[id](p), v = (p.kl && p.kl[id]) || 0; if (b > 0) return b + v; return id === 'sat_sinh' || id === 'cuop_doat' ? (v >= CF.sa && !tg(p, 'chinh_truc', 'nhan_tu') ? v - CF.sa : 0) : v; };   // người không sẵn ác tính chỉ sa ngã khi trải đủ nhiều
  // trải nghiệm làm đổi trọng số (thua đấu, bị cướp, được giúp, mất bạn, túng thiếu)
  CHH.trai = (p, loai) => { if (!CF.bat || !p || p.vo || p.chet) return; const x = CF.thang.includes(loai) ? p.kqh || (p.kqh = {}) : p.kl || (p.kl = {}), m = CF.tn[loai] || {}; for (const id in m) x[id] = +Math.min(CF.tnTran, (x[id] || 0) + m[id]).toFixed(3); };
  const h0 = window.SU && SU.hook;
  if (window.SU) SU.hook = function (loai, A, B) {
    if (h0) h0.apply(this, arguments);
    if (!B) return;
    if (loai === 'trom' || loai === 'gt_cuop') CHH.trai(B, 'bi_mat'); else if (loai === 'giup') CHH.trai(B, 'duoc_giup');
    else if (loai === 'muu' || loai === 'hq_am_sat') CHH.trai(B, 'bi_thu');
    else if (loai === 'chet' && A) CHH.trai(A, 'giet_nguoi');
    if (loai === 'chet') for (const q of NPCS) { if (q !== B && !q.chet && !q.vo && (((S.bond && S.bond[q.id + '>' + B.id]) || {}).a || 0) >= CF.ban) CHH.trai(q, 'mat_ban'); }
  };
  // hoàn cảnh cho phép
  const DUOC = { len_chuc: p => L(p.k).indexOf(p.cv) > 0, che_cho: coTro, vao_the_luc: p => !p.k, boi_duong: p => (p.nac || 1) >= 5, dao_lu: p => p.dl == null && p.dlCua == null };
  const duoc = (p, id) => !(p.nghi && p.nghi[id] > TH.idx()) && (!DUOC[id] || DUOC[id](p));
  const khac = (a, b) => CF.khac.some(c => c.includes(a) && c.includes(b));
  const hopNhau = (a, b) => CF.hop.some(c => c.includes(a) && c.includes(b));
  const boc = (ds, x, them) => { let v = x * (ds.reduce((s, a) => s + a[1], 0) + them); for (const a of ds) { v -= a[1]; if (v <= 0) return a[0]; } return null; };
  const chon = (p, t) => {
    if (p.mt && p.mt.loai === 'bao_thu' && !(p.nghi && p.nghi.bao_thu > TH.idx())) return 'bao_thu';
    return boc(Object.keys(DIEM).filter(id => duoc(p, id)).map(id => [id, diem(p, id)]), rb('ch', p.id, t), 0) || 'an_cu';
  };
  // chí hướng phụ: bỏ cái trùng, cái khắc; cái hợp với chính dễ được chọn; có phần "không thêm gì"
  const phu = (p, t) => {
    const ra = [];
    for (let i = 0; i < CF.soPhu; i++) {
      const co = [p.ch.id].concat(ra);
      const ds = Object.keys(DIEM).filter(id => !co.includes(id) && duoc(p, id) && !co.some(c => khac(c, id))).map(id => [id, (diem(p, id) + (diem(p, id) > 0 ? (p.kqh && p.kqh[id]) || 0 : 0)) * (hopNhau(p.ch.id, id) ? CF.hopHs : 1)]);
      const id = boc(ds, rb('phu', p.id, t, i), CF.trong * ds.length / 6); if (id) ra.push(id);
    }
    return ra;
  };
  const hetLyDo = (p, id) => (id === 'bao_thu' ? !(p.mt && p.mt.loai === 'bao_thu') : id === 'vao_the_luc' ? !!p.k : id === 'len_chuc' ? !(L(p.k).indexOf(p.cv) > 0) : id === 'che_cho' ? !coTro(p) : false);
  // hệ số tập theo khoảng cách sức tới người phải vượt
  const khoang = (p, dich) => {
    if (!dich || !window.XH) return { tap: 1, nho: 1, xa: false };
    const r = XH.sm(p) / Math.max(1e-9, window.UL ? UL.sm(p, dich) : XH.sm(dich));
    return r >= CF.du ? { tap: 1, nho: 1, xa: false, r } : r < CF.xaQua ? { tap: CF.tapXa, nho: CF.nhoXa, xa: true, r } : { tap: CF.tapGap, nho: 1, xa: false, r };
  };
  // thiếu xa lâu thì cân nhắc (CN): tiếp tục / đổi cách (bái sư, tìm thế lực) / bỏ chí (nghỉ CF.nghiBo tháng không chọn lại chí đó)
  CHH.xaChi = (p, c, g, dich) => {
    p.xaT = (p.xaT || 0) + 1; if (p.xaT < CF.xaCho) { if (p.xaT >= 1) p.buoc = p.k ? 'bai' : 'vao_the_luc'; return; }
    const G = CN.G(), val = c === 'bao_thu' ? G * CF.valThu * CN.kep(((QH.cap(p, dich) || {}).h || 0) / 100, 0.3, 1) : G * CF.valChuc;
    const cx = { val, hv: g.r / CF.du, cuc: G * CF.cucThang * p.xaT * (1 - g.r / CF.xaQua), coBuoc: !(p.k && NHO.thayCua(p)), khoa: 'xc|' + p.id + '|' + TH.idx() };
    const q = CN.quyet(p, ['ch_tiep', 'ch_buoc', 'ch_bo'], cx);
    if (q.id === 'ch_bo') { dem('bo_chi'); (p.nghi || (p.nghi = {}))[c] = TH.idx() + CF.nghiBo; if (c === 'bao_thu') p.mt = null; p.ch = null; p.xaT = 0; if (window.SU) SU.ghi('bo_chi', p, null, p.node, { chi: c }); }
    else if (q.id === 'ch_buoc') { dem('doi_cach'); p.buoc = p.k ? 'bai' : 'vao_the_luc'; } else dem('xa_tiep');
  };
  const tinhBoi = (p, tren) => {
    const o = {}, cong = (m, s) => { for (const a in m) o[a] = (o[a] == null ? 1 : o[a]) + s * (m[a] - 1); };
    // (hệ số theo chí hướng nay là TAG ch_<id> trong công thức CHON, xem CHH.wThem; ở đây chỉ còn bối cảnh khoảng cách sức)
    delete p.buoc;
    const c = p.ch.id;
    if (c === 'bao_thu' || c === 'len_chuc') {
      const dich = c === 'bao_thu' ? NPCS[p.mt && p.mt.tieu] : tren[p.k + '|' + (L(p.k).indexOf(p.cv) - 1)];
      const g = khoang(p, dich && !dich.chet ? dich : null); cong({ tu_luyen: g.tap, hoc_vo: g.tap, giao_du: g.nho }, 1);
      if (g.xa) CHH.xaChi(p, c, g, dich); else p.xaT = 0;
    }
    for (const a in o) o[a] = Math.max(CF.tran[0], Math.min(CF.tran[1], o[a]));
    return o;
  };
  // vào thế lực: thế lực có người cùng nơi, chọn nơi mình thân nhất; nhận từ chức thấp nhất
  const vao = (p, tai, t) => {
    if (p.k || (!muc(p, 'vao_the_luc') && p.buoc !== 'vao_the_luc') || (p.nac || 1) < CF.vaoNac || (p.tieng || 0) >= CF.vaoTieng || rb('vao', p.id, t) >= CF.vaoXs * (p.buoc === 'vao_the_luc' ? 1 : muc(p, 'vao_the_luc'))) return;
    let best = null, v0 = -Infinity;
    for (const q of (tai[p.node] || [])) { if (!q.k || !L(q.k).length) continue; const v = ((S.bond && S.bond[q.id + '>' + p.id]) || {}).a || 0; if (v > v0) { v0 = v; best = q.k; } }
    if (!best) return;
    const l = L(best); p.k = best; p.cv = l[l.length - 1]; if (window.TCG && TCG.thanPhan) p.tp = TCG.thanPhan({ cv: p.cv, k: p.k, vo: p.vo });
    dem('vao_the_luc'); if (p.ch.id === 'vao_the_luc' && L(best).indexOf(p.cv) > 0 && rb('chuc', p.id, t) < CF.sangChuc) { p.ch = { id: 'len_chuc', tu: t }; dem('buoc_tiep'); } if (window.SU) SU.ghi('vao_tl', p, null, p.node, { k: best });
  };
  const than = (p, q, a) => { const x = QH.cap(p, q), y = QH.cap(q, p); x.a = Math.min(100, x.a + a); y.a = Math.min(100, y.a + a / 2); x.f = (x.f || 0) + 1; y.f = (y.f || 0) + 1; x.d = y.d = S.ngay; };
  const hopDoi = (p, q) => q !== p && q.gioi !== p.gioi && q.dl == null && q.dlCua == null && !REL[relKey(p.id, q.id)] && !(window.GD && GD.huyet(p, q)) && !(window.QHN && QHN.tang(q));
  // kết giao và tìm đạo lữ: chủ động làm thân người cùng nơi
  const lamThan = (p, tai, t) => {
    const o = tai[p.node] || []; if (!o.length) return;
    if (muc(p, 'ket_giao')) for (let i = 0; i < 2; i++) { const q = o[Math.floor(rb('kg', p.id, t, i) * o.length)]; if (q !== p && ((((S.bond && S.bond[p.id + '>' + q.id]) || {}).h) || 0) < 30) than(p, q, CF.kgA * muc(p, 'ket_giao')); }
    if (window.YD && YD.CF.bat) return;   // người yêu: tự cân nhắc qua CHON (yeu_doi.js), không còn xúc xắc theo chí hướng
    if (!muc(p, 'dao_lu') || p.dl != null || (window.QHN && QHN.tang(p))) return;
    let best = null, v0 = -Infinity;
    for (const q of o) { if (!hopDoi(p, q)) continue; const x = (S.bond && S.bond[p.id + '>' + q.id]) || {}; if ((x.h || 0) >= 20) continue; const v = (x.a || 0) + QH.hop(p, q) * 20 + rb('dl', p.id, q.id); if (v > v0) { v0 = v; best = q; } }
    if (!best) return;
    than(p, best, CF.kgA * muc(p, 'dao_lu'));
    const x = QH.cap(p, best), y = QH.cap(best, p);
    if (x.a >= CF.dlA && y.a >= CF.dlA && (y.h || 0) < 20 && rb('ket', p.id, t) < CF.dlXs) {
      REL[relKey(p.id, best.id)] = 'dao_lu'; p.dl = best.id; best.dl = p.id; x.a = Math.min(100, x.a + 20); y.a = Math.min(100, y.a + 20);
      [p, best].forEach(z => { z.sn = (z.sn || []).filter(s => s !== 'dao_lu'); if (z.ch && z.ch.id === 'dao_lu') z.ch = { id: 'che_cho', tu: t }; else if (z.sn && z.sn.length < CF.soPhu && muc(z, 'che_cho') === 0) z.sn.push('che_cho'); });
      dem('dao_lu'); if (window.SU) SU.ghi('dao_lu', p, best, p.node, {});
    }
  };
  CHH.thang = () => {
    if (!CF.bat) return; const t = TH.idx(), tai = {}, tren = {}; if (S.chhT0 == null) S.chhT0 = t;
    for (const p of NPCS) { if (!song(p)) continue; (tai[p.node] = tai[p.node] || []).push(p); const i = L(p.k).indexOf(p.cv); if (i >= 0) tren[p.k + '|' + i] = p; }
    for (const p of NPCS) {
      if (!song(p)) continue;
      if (p.dl != null && (!NPCS[p.dl] || NPCS[p.dl].chet)) delete p.dl;
      if (p.kqh) for (const id in p.kqh) { p.kqh[id] = +(p.kqh[id] * CF.tnPhai).toFixed(3); if (p.kqh[id] < 0.02) delete p.kqh[id]; }
      if (p.kl) for (const id in p.kl) { p.kl[id] = +(p.kl[id] * CF.tnPhai).toFixed(3); if (p.kl[id] < 0.02) delete p.kl[id]; }
      if (window.NHQ && NHQ.luong && (p.bac || 0) < NHQ.luong(p) * 2) CHH.trai(p, 'tui');
      // quan hệ hiện có đẩy dần: thầy trò, bạn thân, cô độc, bạn đã có thế lực; và lây chí hướng của thầy / bạn thân
      { const th = NHO.thayCua(p), thay = th != null && typeof th === 'object' ? th : th != null ? NPCS[th] : null, ban = (tai[p.node] || []).filter(q => q !== p && (((S.bond && S.bond[p.id + '>' + q.id]) || {}).a || 0) >= CF.ban);
        if (thay) CHH.trai(p, 'thay'); if (NHO.troCua(p).length) CHH.trai(p, 'co_tro');
        if (ban.length) CHH.trai(p, 'ban_than'); else if (!thay) CHH.trai(p, 'mot_minh');
        if (!p.k && ban.some(q => q.k)) CHH.trai(p, 'theo_the_luc');
        if ((p.nang || 0) || (p.bt || 0) > 0) CHH.trai(p, 'bi_thuong');
        for (const q of [thay, ban[0]]) if (q && q.ch && q.ch.id !== 'chua_ro' && q.ch.id !== 'bao_thu' && DIEM[q.ch.id]) { const x = p.kqh || (p.kqh = {}); x[q.ch.id] = +Math.min(CF.tnTran, (x[q.ch.id] || 0) + CF.lay).toFixed(3); } }
      // người mới vào đời: chưa rõ chí hướng, vài tháng sau mới hình thành
      if (!p.ch && t > S.chhT0) { p.ch = { id: 'chua_ro', tu: t }; p.sn = []; dem('moi'); }
      if (p.ch && p.ch.id === 'chua_ro' && t - p.ch.tu >= CF.choRo) { p.ch = null; p.sn = null; dem('hinh_thanh'); }
      // trải nghiệm đủ nặng thì nghĩ lại
      if (p.ch && p.ch.id !== 'chua_ro' && p.ch.id !== 'bao_thu' && p.kl) { const id = Object.keys(p.kl).find(k => k !== p.ch.id && p.kl[k] >= CF.tnDoi && duoc(p, k)); if (id && rb('doi', p.id, t) < CF.tnXs) { p.kl[id] = +(p.kl[id] * 0.3).toFixed(3); p.ch = null; p.sn = null; dem('doi_vi_trai'); } }
      const thuMoi = p.mt && p.mt.loai === 'bao_thu' && p.ch && p.ch.id !== 'bao_thu';
      if (!p.ch || thuMoi || hetLyDo(p, p.ch.id)) { if (p.ch) dem('doi_chi'); p.ch = { id: chon(p, t), tu: t }; p.sn = p.sn ? p.sn.filter(x => x !== p.ch.id && !khac(x, p.ch.id)) : null; }
      if (!p.sn) p.sn = phu(p, t); else if (p.sn.some(x => hetLyDo(p, x))) p.sn = p.sn.filter(x => !hetLyDo(p, x));
      // quan hệ đủ đậm thì thêm / thay một chí PHỤ (không đụng chí chính)
      if (p.ch.id !== 'chua_ro' && p.kqh) { const id = Object.keys(p.kqh).find(k => p.kqh[k] >= CF.tnDoi && DIEM[k] && muc(p, k) === 0 && duoc(p, k) && diem(p, k) > 0 && !cuaNguoi(p).some(c => khac(c, k)));
        if (id && rb('them', p.id, t) < CF.tnXs) { p.kqh[id] = +(p.kqh[id] * 0.3).toFixed(3); p.sn = (p.sn || []).slice(); if (p.sn.length >= CF.soPhu) p.sn.shift(); p.sn.push(id); dem('doi_phu'); } }
      vao(p, tai, t);
      if (muc(p, 'tinh_nghe') && p.ng && window.NGHE && NGHE.them) { const k = Object.keys(p.ng).sort((x, y) => p.ng[y] - p.ng[x])[0]; if (k) NGHE.them(p, k, CF.ngheExp * muc(p, 'tinh_nghe')); }
      lamThan(p, tai, t);
      p.chf = tinhBoi(p, tren);
    }
  };
  // chuyến đi theo chí hướng (di_chuyen.js gọi khi lập danh sách chuyến thường)
  CHH.hsDi = p => (CF.bat ? 1 + muc(p, 'ngao_du') + 0.4 * muc(p, 'diet_yeu') : 1);
  CHH.chuyen = (p, node, ds, duong) => {
    if (!CF.bat || p.vo) return;
    if (muc(p, 'ngao_du')) { const d = duong(node, n => n !== node && n !== p.nha && !/^VY/.test(n), 4); if (d && d.length) ds.push({ ly: 'ngao_du', den: d[d.length - 1], w: 3 * muc(p, 'ngao_du') }); }
    if (muc(p, 'diet_yeu') && window.CD) { const d = duong(node, n => n !== node && CD.coHiem(n), 4); if (d && d.length) ds.push({ ly: 'san_yeu', den: d[d.length - 1], w: 2 * muc(p, 'diet_yeu') }); }
  };
  // chí hướng là TAG: mỗi hệ số CF.boi[chí][việc] = m thành hệ số tag ch_<chí> trong công thức việc: m<1 → (m−1) (đúng bằng nhân m khi mức 1), m>1 → (m−1)·CF.kTag (cộng điểm; áp lực tag tự xoay vòng việc)
  for (const id in CF.boi) for (const a in CF.boi[id]) { const m = CF.boi[id][a], c = CHON.CT[a]; if (c) c['ch_' + id] = m < 1 ? m - 1 : (m - 1) * CF.kTag; }
  CHH.wThem = p => { if (!CF.bat || p.vo || !p.ch) return null; const o = {}; for (const id of cuaNguoi(p)) if (CF.boi[id]) o['ch_' + id] = muc(p, id); return o; };
  if (window.NHQ && NHQ.wThem) { const w1 = NHQ.wThem; NHQ.wThem = p => { const b = w1(p), c = CHH.wThem(p); return c ? Object.assign({}, b, c) : b; }; }
  const b0 = CHON.boiNpc;
  CHON.boiNpc = p => { const o = b0(p); if (!CF.bat || p.vo || !p.chf) return o; const m = Object.assign({}, o); for (const a in p.chf) m[a] = (m[a] == null ? 1 : m[a]) * p.chf[a]; return m; };
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { CHH.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
})();
