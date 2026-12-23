/* P5 — Đột phá thật (đặc tả: demo/he/dot_pha_dac_ta.md; KE-HOACH-THEM-HE-THONG.md P5). MỌI SỐ LÀ TẠM, gom ở CF.
   - S.dp = { v: 2, td (TU VI tuyệt đối, cần DP.can(nấc đích)), dk: {id điều kiện: số lần}, biet (mức hiểu 0–3), hv, npc, ngayL }; reset khi lên nấc.
   - 105 §5 (bước 3): cổng đột phá = nội công (tu vi) đầy + chỉ số cổng đầy ngưỡng (CF.cong) + điều kiện tương tác ở bước đại cảnh giới (CF.daiDk) + không thương.
     Bộ đếm DKN KHÔNG còn chặn đột phá, chỉ còn xác định "việc đúng đạo" (tu vi ×hsDungDao) để giữ nhịp tu vi đã đo.
   - 105 §5c: hỏng cộng dồn tỉ lệ, nán lại đại viên mãn, trải nghiệm đột phá (thưởng mô phỏng), phá quan đại cảnh giới mất 1 tháng và có thể lộ tin.
   - Mức hiểu biet quyết định Sổ thiên cơ (tab Đạo tu) nói rõ tới đâu (htmlDaoTu). Mua thuốc đột phá: ngăn 'dpm' mở từ hành động địa điểm 'dp_mua'. */
(function () {
  const H = window.DATA_HE || {}, DK = H.dieu_kien_dot_pha || [], VP = H.vat_pham_tien_trinh || [];
  const CF = {
    // G2.7e — số TẠM (T3: test rồi ra số). can[n] = tu vi cần để lên nấc n; tu vi mỗi buổi 3 giờ ở nấc n = tuGoc × tuTi^(n−1) × T(tâm pháp) × ngộ × nơi
    can: [0, 0, 100, 300, 700, 1600, 3500, 7500, 16000, 34000, 72000, 150000, 320000, 680000, 1450000, 3100000, 6600000, 14000000, 30000000, 64000000],
    heCan: 12 /* tu vi cần ×12: võ đạo là việc cả đời (người dùng 2026-12-03, tạm) */, tuGoc: 4, canChia: 1.75 /* tốc độ tu KHÔNG còn tự tăng theo nấc (chốt 2026-12-17): tu vi cần chia lại theo số này */,
    // tâm pháp gánh tốc độ: T = (1 + bộ chính) × (1 + phuTam × Σ bộ phụ); bTam = phần tăng theo phẩm; chuanT / chuanCu: T chuẩn mới / cũ theo dải để tính tu vi cần (tạm)
    bTam: { ha: 1, trung: 2, thuong: 3.5, cuc: 6, than: 10 }, hPhu: { '2': 1, '1': 0.75, '0': 0.5, '-1': -0.5, '-2': -1 } /* hệ số tốc độ tu theo điểm sinh khắc (kình + hành) với bộ chính */, sanPhu: 0.5, phuBiDong: 0.5 /* phần bị động của bộ phụ (gốc) */, phuQH: { '2': 2, '1': 1.5, '0': 1, '-1': 0.5, '-2': 0.2 } /* nhân theo điểm: chỉ số bộ phụ còn 100 / 75 / 50 / 25 / 10 % (tạm) */, tuTang: 0.05 /* giờ luyện tầng tâm pháp mỗi buổi tu (tạm, nhỏ) */, chuanT: [1, 1, 12, 12, 12, 18, 22.5] /* chuẩn = 4 bộ trung từ Nội Tức: thiếu bộ thì chậm hẳn */, chuanDan: { 5: 3, 6: 6, 7: 9 } /* đang ở nấc 5 / 6 / 7: chuẩn mới gồm 1 / 2 / 3 bộ, để kịp gom bộ */, thanThe: 0.2 /* nấc 1–4 chỉ là rèn thân: tu vi cần giảm mạnh (tạm) */, chuanCu: [1, 1, 1.1, 1.3, 1.3, 1.3, 1.3], hsDungDao: 1.2, hsNoiChon: 1.5, buoiTran: 0.7, buoiThua: 0.2, buoiViec: 1, buoiSuKien: 0.5, buoiHoc: 0.67, gioThu: 4,
    tTang: 0.1,
    vienMan: 1.1, dkDai: 1.5, xungNc: 0.9, hoPhap: 0.1, hoPhapNac: 2, npcNoi: 0.5, npcChan: { 15: 360, 18: 720 },
    // B (A#106 V25b, người dùng 2026-11-26) — chống spam tĩnh toạ: tĩnh toạ tốn tâm lực, luyện võ tốn thể lực (theo giờ, phần của thanh tối đa);
    // hiệu suất tu vi theo thanh lúc bắt đầu: hsMin + (1 − hsMin) × min(1, thanh / hsNguong); qua đêm hồi thêm hoiDem; điều tức hồi.
    // Tâm phiền: ngày tĩnh toạ ≥ tpBuoi buổi mà không làm việc khác → +1, ngày khác → −tpGiam; hiệu suất / (1 + tpHs × max(0, tâm phiền − tpNguong)).
    gioBuoi: 3, tamGio: 0, tlGio: 0, hsMin: 0.3, hsNguong: 0.5, hoiDem: { tam: 0, tl: 0 },
    dieuTuc: { gio: 1, tam: 0, tl: 0, nc: 0.15 },
    // học phí (thiet-ke.md Vòng 30b: học võ 10 + 4·cg bạc/buổi; xin giảng biếu 12 + 6·cg) quy theo giá dải: × DATA.gia_base[đại]
    // miễn: thành viên thế lực của nơi đó, bãi tập làng, nhà mình
    hocPhi: { tap: 0.012, hoc: 0.015 }, tpBuoi: 3, tpGiam: 2, tpHs: 0.15, tpNguong: 2, tpMax: 8,
    nen: [[4, 0.75], [7, 0.55], [11, 0.4], [99, 0.3]], daiMoi: -0.1, dan: 0.15, danMax: 2, noi: 0.1, hieu: 0.04, tuChatGoc: 30, tuChatChia: 400, san: 0.05, tran: 0.95, tran8: 0.9,
    mat: [[4, 0.3, -1], [9, 0.5, 1], [99, 0.6, 1]],   // [nấc kế tối đa, phần tiến độ mất, mức thương tối thiểu (-1: bị thương)]
    giaHs: 0.04, giaHiem: { pho_thong: 1, it_gap: 2, hiem: 4, rat_hiem: 8 }, bietToiDa: 3, bietNpc: 2,
    // 105 §5: chỉ số phải đầy theo nấc đang đứng ('c' = chính binh khí, 'p' = phụ)
    cong: [[], ['STR'], ['END'], ['VIT', 'STR'], ['SPR', 'END'], ['END', 'AGI'], ['SPR'], ['SPR', 'VIT', 'END'], ['END', 'SPR'], ['END', 'SPR'], ['VIT', 'SPR'], ['c', 'p'], ['c', 'SPR'], ['c', 'SPR'], ['c', 'SPR'], ['SPR', 'PER'], ['SPR', 'PER'], ['SPR', 'PER'], ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR']],
    // 105 §5b: thêm ở bước sang đại cảnh giới (theo nấc đích). tp: tâm pháp (1 = có, 0.5 = nửa số tầng) · tc: tư chất binh khí chính · dt: võ kĩ đại thành [số, trong đó thượng phẩm trở lên] · vm: bộ cực phẩm trở lên viên mãn · thang / tk: thắng người / thiên kiêu từ nấc đang đứng
    daiDk: { 5: { tp: 1, tc: 20 }, 8: { tp: 0.5, tc: 28, thang: 3 }, 12: { dt: [1, 0], tc: 38, tk: 1 }, 16: { dt: [2, 1], tc: 52, tk: 1 }, 19: { vm: 1, tc: 68, tk: 3 } },
    daiThanh: 2 / 3, vuot: 0.15,                                  // chỉ số vượt ngưỡng: (X−F)/(trần−F) trung bình × vuot
    hongCong: 0.05, hongMax: 0.25, hongGiam: 0.1, hongSan: 0.5,    // 5c.2
    nanCong: 0.02, nanMax: 0.2, traiNghiem: 0.1,                   // 5c.3, 5c.1
    quay: 0.5, quayThem: 1, loHoPhap: 0.3, noiKin: /(hang|_dong$|co_mo|cu_nham|da_lang|ham_bang|bi_canh|_mo$|khoang)/,   // 5c.5 (tạm)
    ngoGoc: 50, ngoChia: 500, ngoMin: 0.2, ngoMax: 2   // G2.7a: ngộ tính 0–100 → hệ số tích luỹ ngo/ngoGoc (kẹp), tỉ lệ đột phá +(ngo − ngoGoc)/ngoChia
  };
  const LOAI = { thuoc_chua: 'thuốc chữa', dan_ren: 'thuốc ngâm', dan_dot_pha: 'đan đột phá', nguyen_lieu: 'nguyên liệu', cam_ngo: 'vật cảm ngộ', bi_kip: 'bí kíp', ky_tran: 'kì trân' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const vp = id => VP.find(x => x.id === id);
  const heVat = ten => { const it = VP.find(x => x.ten === ten); return it && it.he != null ? it.he : 1; };   // hệ số riêng của vật hỗ trợ (mặc định 1)
  const tenNac = n => window.CG ? CG.ten(n) : 'nấc ' + n;
  const curDd = () => { try { return ddKhu().dia_diem.find(x => x.id === S.dd) || null; } catch (e) { return null; } };
  const pct = x => Math.round(x * 100);
  const so = x => { x = Math.floor(x); return x >= 1e6 ? (x / 1e6).toFixed(x >= 1e7 ? 0 : 1).replace('.', ',') + ' tr' : x.toLocaleString('vi-VN'); };
  const laDai = n => window.CG ? CG.dai(n) !== CG.dai(n - 1) : false;
  // ---- điều kiện riêng từng nấc (32 §3, canh_gioi.dot_pha) — ai = S (người chơi) hoặc NPC p ----
  const kGet = id => window.KN && KN.get ? KN.get(id) : null;
  const knCua = ai => (ai === S ? S.kn : ai.kn) || {};
  // NPC vận tâm pháp: bộ tốt trước, không đủ thức hải thì hạ tầng vận
  const npcVan = (ai, kn) => {
    const ds = []; for (const id in kn) { const k = kGet(id); if (k && k.loai === 'tam_phap' && kn[id].tang !== 0) ds.push({ id, k, t: kn[id].tang || 1 }); }
    const b = o => (CF.bTam[o.k.pham] || 1) * (1 + CF.tTang * (o.t - 1)); ds.sort((x, y) => b(y) - b(x));
    let con = KN.thChuan(ai.nac); const v = {};
    ds.forEach(o => { v[o.id] = 0; for (let t = o.t; t >= 1; t--) { const cp = KN.chiPhi(o.k, t, ai.nac); if (cp <= con + 0.5) { con -= cp; v[o.id] = t; break; } } });
    return v;
  };
  const SINH = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' }, KHAC = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' };
  const coTP = ai => Object.keys(knCua(ai)).some(id => { const k = kGet(id); return k && k.loai === 'tam_phap' && knCua(ai)[id].tang !== 0; });
  const tangTP = ai => Math.max(0, ...Object.keys(knCua(ai)).map(id => { const k = kGet(id); return k && k.loai === 'tam_phap' ? (knCua(ai)[id].tang || 0) : 0; }));
  const soDaiThanh = ai => Object.keys(knCua(ai)).filter(id => { const k = kGet(id); return k && k.loai !== 'tam_phap' && (knCua(ai)[id].tang || 0) >= Math.ceil((k.so_tang || 1) * 2 / 3); }).length;
  const noiLucDay = ai => ai !== S || S.nc >= (window.NV ? NV.max('noi_cong') : mx('noi_cong')) * 0.98;
  const hoPhap = ai => {
    if (window.QHN && QHN.hoPhap(ai)) return true;   // người yêu / người nhà canh giúp
    if (ai !== S) return !!ai.k;
    if (S.thanh_vien && Object.keys(S.thanh_vien).some(k => S.thanh_vien[k])) return true;
    return !!(S.kn_thay && typeof NPCS !== 'undefined' && Object.keys(S.kn_thay).some(id => { const p = NPCS.find(x => String(x.id) === String(id)); return p && !p.chet && p.nac >= S.nac + CF.hoPhapNac; }));
  };
  const D = (id, ten, ev, can, dd, x) => Object.assign({ id, ten, ev: [].concat(ev), can, dd: dd ? new RegExp(dd) : null }, x || {});
  const C = (id, ten, co, x) => Object.assign({ id, ten, co }, x || {});
  const DKN = {
    2: [D('tap_vq', 'Đánh bao cát, tập đòn ở võ quán / bãi tập', 'tap', 6, '(vo_quan|vo_duong|bai_tap|dien_vo)'), D('chiu_don', 'Chịu đòn (đấu tập, giao đấu)', 'tran', 2, null, { tam: 'bỏ "đi dưới nắng gắt / gió lạnh"' })],
    3: [D('khuan_vac', 'Khuân vác bến tàu, rèn sắt', 'viec', 6, '(lo_ren|tiem_ren|ben_tau|lo_duc)'), D('vac_da', 'Vác đá chạy bộ (luyện tập)', 'tap', 3)],
    4: [D('moc_nhan', 'Đánh mộc nhân ở võ quán / võ đường', 'tap', 6, '(vo_quan|vo_duong|dien_vo)', { tam: 'chưa có nơi luyện dưới thác' }), D('don_binh', 'Chịu đòn binh khí', 'tran', 3, null, { tam: 'trận bất kì' })],
    5: [C('tam_phap', 'Có tâm pháp nhập môn', coTP), D('van_tp5', 'Ngồi thiền vận tâm pháp', 'van_tp', 6)],
    6: [D('ngay_kep', 'Ngày vừa tĩnh toạ vừa luyện chiêu', 'ngay_kep', 4)],
    7: [C('tp_t2', 'Tâm pháp chính đạt tầng 2', ai => tangTP(ai) >= 2), D('van_tp7', 'Vận tâm pháp, cày thuần thục', 'van_tp', 8)],
    8: [C('nl_day', 'Nội lực đầy khi xung kích', noiLucDay), D('xung8', 'Xung kích huyệt đạo (tu luyện khi nội lực gần đầy)', 'xung', 5)],
    9: [D('xung9', 'Xung mạch', 'xung', 6), D('ngay_dai', 'Luyện công dài liền (2 buổi tu trở lên trong một lượt)', 'ngay_dai', 4)],
    10: [D('xung10', 'Xung Nhâm – Đốc', 'xung', 8, null, { thay: hoPhap, thayTen: 'hoặc được cao thủ hộ pháp', tam: 'hộ pháp = thầy cao hơn ≥ 2 nấc, thành viên thế lực, hoặc người nhà ở cùng nơi' })],
    11: [D('cuc_doan', 'Tu luyện nơi cực đoan (hoả sơn, hàn băng)', 'luyen', 8, '(hoa_son|ham_bang|han_dam|hoa_quat)')],
    12: [C('dai_thanh', 'Hai bộ võ công lên Đại Thành', ai => soDaiThanh(ai) >= 2, { tam: 'Đại Thành = ≥ 2/3 số tầng' }), D('thuc_chien', 'Thắng trận người cùng nấc trở lên', 'thang_bang', 5)],
    13: [D('khieu_chien', 'Khiêu chiến, thắng người nấc cao hơn', 'thang_tren', 4)],
    14: [D('thien_nhien', 'Quan sát thiên nhiên (ngoài hoang, núi đá)', ['ngoai', 'luyen'], 8, '(bai_ngoai|vung_ngoai|diem_thu_thap|da_lang|kiem_ho|cu_nham|hoa_son|ham_bang)', { tam: 'bỏ "đọc tàn quyển"' })],
    15: [C('sang_tao', 'Tự sáng tạo một bộ võ học', () => false, { chan: true, npc: 'ngay', tam: 'chưa mở' }), D('thang_ts', 'Thắng một Tông Sư', 'thang_tren', 3, null, { tam: 'người nấc cao hơn' })],
    16: [D('bien_co', 'Trải biến cố nhân sinh', 'su_kien', 3, null, { tam: 'hoàn tất sự kiện' }), D('bi_canh', 'Vào bí cảnh / di tích', 'tham_hiem', 2, null, { tam: 'thám hiểm nơi hiểm' })],
    17: [D('be_quan', 'Bế quan nơi tối (hang động)', 'luyen', 10, '(cu_nham|hang|co_mo|_dong$)')],
    18: [C('vo_cuc', 'Võ kĩ cơ bản 100% + hoàn thành nhân quả', () => false, { chan: true, npc: 'ngay', tam: 'chưa mở' })],
    19: [C('pha_toai', 'Thử thách trong mô phỏng', () => false, { chan: true, tam: 'để sau' })]
  };

  const DP = window.DP = {
    CF,
    // G2.7a ngộ tính (người chơi S.ngo, NPC p.ngo) — cùng luật cho mọi người
    hsNgo: ngo => Math.max(CF.ngoMin, Math.min(CF.ngoMax, (ngo == null ? CF.ngoGoc : ngo) / CF.ngoGoc)),
    // tỉ lệ đột phá dùng chung: n = nấc đích; o = { dan: số món, khop, biet, tcTB (tư chất TB 3 cao nhất, null = bỏ qua), ngo, tacNghen }
    tiLeChung(n, o) {
      let p = CF.nen.find(x => n <= x[0])[1];
      if (window.CG && CG.dai(n) !== CG.dai(n - 1)) p += CF.daiMoi;
      p += CF.dan * (o.dan || 0); if (o.khop) p += CF.noi; p += CF.hieu * (o.biet || 0);
      if (o.vuot) p += CF.vuot * o.vuot;
      if (o.kinhNghich && window.KN) p -= KN.CF.kinh.xungDp * o.kinhNghich;
      p += (o.cong || 0);   // 5c: hỏng cộng dồn, nán lại, trải nghiệm
      if (o.ngo != null) p += (o.ngo - CF.ngoGoc) / CF.ngoChia;
      if (o.tacNghen && window.TM) p -= TM.CF.tiLe;
      if (o.hoPhap) p += CF.hoPhap;
      return Math.max(CF.san, Math.min(n < 8 ? CF.tran : CF.tran8, p));
    },
    CF, ui: { mo: false, chon: [] },
    DKN, laDai, coTP,
    moi: () => ({ v: 3, td: 0, dk: {}, biet: 0, hv: {} }),
    dam() {
      if (!S.dp) S.dp = DP.moi(); const o = S.dp; if (!o.hv) o.hv = {}; if (!o.dk) o.dk = {};
      if (o.v !== 3) { o.td = Math.round((o.td || 0) / (o.v === 2 ? DP.canCu(S.nac + 1) : 100) * DP.can(S.nac + 1)) || 0; o.v = 3; }   // save cũ: đổi theo % của mức cũ   // save cũ: tích luỹ 0–100 → tu vi theo %
      return o;
    },
    canCu: n => CF.can[n] * CF.heCan || Infinity,   // mức trước 2026-12-17 (đổi save)
    can(n) {   // người đủ bộ chuẩn của dải mất thời gian như trước; thiếu bộ thì chậm hơn
      const goc = DP.canCu(n); if (!isFinite(goc)) return goc; const d = window.KN ? KN.daiNac(n - 1) : 0;
      return Math.round(goc * (n <= 5 ? CF.thanThe : 1) * (CF.chuanDan[n - 1] || CF.chuanT[d] || 1) / ((CF.chuanCu[d] || 1) * Math.pow(CF.canChia, Math.max(0, n - 2))));
    },
    tdCua: ai => ai === S ? DP.dam().td : (ai.td || 0),
    du: ai => { ai = ai || S; return DP.tdCua(ai) >= DP.can(ai.nac + 1); },
    pct: ai => { ai = ai || S; return Math.min(1, DP.tdCua(ai) / DP.can(ai.nac + 1)); },
    vienMan: ai => { ai = ai || S; return ai.nac < 19 && laDai(ai.nac + 1) && DP.du(ai); },
    hsVM: ai => DP.vienMan(ai) ? CF.vienMan : 1,
    // hệ số tâm pháp T: bộ chính × (1 + nửa tổng các bộ phụ). Số bộ = ô tâm pháp của đại cảnh giới (chưa có ô: tính 1); người chơi có ô thì chỉ tính bộ đang vận
    // chọn bộ chính và các bộ phụ: T = (1 + b chính) × (1 + Σ hệ số sinh khắc × b phụ)
    ghep(ai, kn) {
      const ta = ai === S, slot = window.MK && window.KN ? MK.BANG[Math.max(0, Math.min(MK.BANG.length - 1, KN.daiNac(ai.nac)))].o.tam_phap : 1, van = S.kn_van || [], x = ta && window.KN ? KN.xep().tang : null, v = [];   // người chơi: bộ bị thiếu thức hải (tầng vận 0) không tính
      const vanTang = x || (!ta && window.KN ? npcVan(ai, kn) : null);   // NPC vận theo thức hải như người chơi
      for (const id in kn) { const k = kGet(id), t = vanTang && vanTang[id] !== undefined ? vanTang[id] : kn[id].tang; if (!k || k.loai !== 'tam_phap' || t === 0 || (ta && !van.includes(id))) continue; v.push({ id, k, b: (CF.bTam[k.pham] || 1) * (1 + CF.tTang * ((t || 1) - 1)) }); }
      if (!v.length) return { T: 1, chinh: null, phu: [] };
      v.sort((a, b) => b.b - a.b);
      const uu = ta ? (S.kn_uu || []).find(id => v.some(o => o.id === id)) : null;   // người chơi: bộ tâm pháp ưu tiên là bộ chính
      let best = null;
      for (const c of uu ? v.filter(o => o.id === uu) : v) {
        let phu = v.filter(o => o !== c).map(o => { const q = DP.quanHe(o.k, c.k); return { id: o.id, q, d: CF.hPhu[q] * o.b }; });
        if (!ta) phu = phu.filter(o => o.d > 0).sort((a, b) => b.d - a.d);   // NPC không vận bộ khắc
        phu = phu.slice(0, Math.max(0, (slot || 1) - 1));
        const T = (1 + c.b) * Math.max(CF.sanPhu, 1 + phu.reduce((a, o) => a + o.d, 0));
        if (!best || T > best.T) best = { T, chinh: c.id, phu };
      }
      return best;
    },
    // bộ phụ đối với bộ chính: cộng điểm kình (cùng / nghịch) và ngũ hành (phụ sinh hoặc cùng hành / phụ khắc chính)
    quanHe(p, c) {
      let s = 0; const a = window.KN && KN.kinh ? KN.kinh(p) : p.kinh, b = window.KN && KN.kinh ? KN.kinh(c) : c.kinh;
      if (a === b && a !== 'trung') s++; else if (window.KN && KN.CF.kinh.nghich.some(([m, n]) => (a === m && b === n) || (a === n && b === m))) s--;
      const e = p.hanh, f = c.hanh; if (e && f && e !== 'vo' && f !== 'vo') { if (e === f || SINH[e] === f) s++; else if (KHAC[e] === f) s--; }
      return s;   // −2 … +2
    },
    TKn(ai, kn) {
      const slot = window.MK && window.KN ? MK.BANG[Math.max(0, Math.min(MK.BANG.length - 1, KN.daiNac(ai.nac)))].o.tam_phap : 1;
      return slot ? DP.ghep(ai, kn).T : 1;   // nấc 1–4: rèn thân thể, tâm pháp chưa tác dụng lên tu vi
    },
    chinhTP(ai) { ai = ai || S; return DP.ghep(ai, knCua(ai)).chinh; },   // bộ tâm pháp chính: đủ bị động + chiêu
    T(ai) { ai = ai || S; return DP.TKn(ai, knCua(ai)); },
    chuan: n => { const m = n - 1; return m <= 4 ? 1 : CF.chuanDan[m] || CF.chuanT[KN.daiNac(m)] || 1; },
    tuBuoi: (nac, ai) => CF.tuGoc * DP.T(ai) * (window.KN && KN.hsKinh ? KN.hsKinh(ai || S) : 1),   // 105 §4: xung khắc / cộng hưởng kình
    hsThanh: f => CF.hsMin + (1 - CF.hsMin) * Math.min(1, Math.max(0, f) / CF.hsNguong),
    hsPhien: tp => 1 / (1 + CF.tpHs * Math.max(0, (tp || 0) - CF.tpNguong)),
    tpMoi: (tp, tinh, khac) => tinh >= CF.tpBuoi && !khac ? Math.min(CF.tpMax, tp + 1) : Math.max(0, tp - CF.tpGiam),
    // ngày mới của người chơi: chốt tâm phiền hôm trước (ngày không làm gì cũng là đổi việc)
    ngayTa() { const o = DP.dam(), L = o.ngayL; if (L && L.ngay === S.ngay) return L; if (L) { S.tphien = DP.tpMoi(S.tphien || 0, L.luyen, L.khac || 0); for (let i = L.ngay + 1; i < S.ngay; i++) S.tphien = DP.tpMoi(S.tphien, 0, 1); } return (o.ngayL = { ngay: S.ngay, luyen: 0, tap: 0, khac: 0 }); },
    dsDk: n => DKN[n] || [],
    canDk: (it, n) => Math.ceil(it.can * (laDai(n) ? CF.dkDai : 1)),
    dkOk(it, ai, n) {
      const dem = ai === S ? DP.dam().dk : (ai.dk || {});
      if (it.co) { if (ai !== S && it.npc === 'ngay') return (ai.nacNgay || 0) >= (CF.npcChan[n] || Infinity); return !!it.co(ai); }
      return (dem[it.id] || 0) >= DP.canDk(it, n) || !!(it.thay && it.thay(ai));
    },
    dkDu(ai) { ai = ai || S; const n = ai.nac + 1; return DP.dsDk(n).every(it => DP.dkOk(it, ai, n)); },
    dkTa() { const n = S.nac + 1, dem = DP.dam().dk; return DP.dsDk(n).map(it => ({ it, ok: DP.dkOk(it, S, n), dem: Math.floor(dem[it.id] || 0), can: it.co ? 0 : DP.canDk(it, n) })); },
    // ghi một việc ev (tại địa điểm d) cho ai; trả true nếu khớp điều kiện nấc đích (= việc đúng đạo)
    ghi(ev, d, ai) {
      ai = ai || S; const n = ai.nac + 1, dem = ai === S ? DP.dam().dk : (ai.dk = ai.dk || {}); let khop = false;
      DP.dsDk(n).forEach(it => {
        if (!it.ev || !it.ev.includes(ev)) return; let w = 1;
        if (it.dd) { if (ai === S) { if (!d || !it.dd.test(ddK(d))) return; } else w = ai.k ? 1 : CF.npcNoi; }
        dem[it.id] = (dem[it.id] || 0) + w; khop = true;
      });
      return khop;
    },
    dk() { return DK.find(d => d.nac === S.nac + 1) || null; },
    // mã nơi chọn (bỏ 'nhờ_cao_thu' và mã không phải địa điểm)
    noiChon() { const d = DP.dk(); return d ? (d.noi_chon || []).filter(c => /^[a-z0-9_]+$/.test(c)) : []; },
    khop(d) { d = d || curDd(); if (!d) return false; const k = ddK(d); return DP.noiChon().some(c => k.includes(c)); },
    // cộng tu vi: buoi = số buổi 3 giờ quy đổi; đầy thì dừng (bình cảnh)
    // ngồi vận công cũng quen công: mỗi buổi tu cộng nhẹ tầng tâm pháp đang vận (bộ tốt nhất chưa viên mãn) — nhỏ hơn hẳn luyện chủ động (chốt 2026-12-17)
    tuTang(ai, buoi) {
      if (!window.KN || !(buoi > 0)) return 0; const ta = ai === S, kn = knCua(ai);
      let o = null; for (const id in kn) { const k = kGet(id), s = kn[id]; if (!k || k.loai !== 'tam_phap' || !s.tang || (ta && !(S.kn_van || []).includes(id)) || s.tang >= (k.so_tang || 1) || !KN.duTang(k, s.tang + 1, ai)) continue;
        const b = (CF.bTam[k.pham] || 1) * (1 + CF.tTang * (s.tang - 1)); if (!o || b > o.b) o = { k, s, b }; }
      if (!o) return 0; const tc = ta ? (o.k.tu_chat_can && S.tc ? (S.tc[o.k.tu_chat_can.khoa] || 10) : 20) : NHQ.tcNpc(ai, o.k), s = o.s;
      const g = KN.tienDo(o.k, s.tang, buoi * CF.tuTang, tc, ai); s.td += g; let len = 0;
      while (s.td >= 100 && s.tang < o.k.so_tang && KN.duTang(o.k, s.tang + 1, ai)) { s.td -= 100; s.tang++; len++; }
      s.td = s.tang >= o.k.so_tang ? 0 : Math.min(s.td, 99);
      if (ta && len) log(`Vận công lâu ngày: «${o.k.ten}» lên tầng ${s.tang}/${o.k.so_tang}.`, 'a');
      return g;
    },
    cong(buoi) {
      DP.tuTang(S, buoi);
      const o = DP.dam(); if (!DP.dk() || buoi <= 0) return 0; const c = DP.can(S.nac + 1), t0 = o.td;
      o.td = Math.min(c, o.td + buoi * DP.tuBuoi(S.nac, S) * DP.hsNgo(S.ngo) * (window.TT && TT.bac && TT.bac() >= 0 ? (window.NHQ ? NHQ.CF.thuongHq : 0.6) : 1));   // bị thương: mỗi giờ tu hiệu quả thấp hơn
      if (o.td >= c && !o.vm) o.vm = S.ngay;
      if (!window.TUH && t0 < c && o.td >= c) log(DP.vienMan(S) ? `Tu vi đầy: bạn đạt ĐẠI VIÊN MÃN ${tenNac(S.nac)} (mạnh thêm ${pct(CF.vienMan - 1)}%). Còn điều kiện để sang ${tenNac(S.nac + 1)} (Hồ sơ, tab Cảnh giới).` : `Tu vi đã đầy (bình cảnh): ${DP.thieuCong().length ? 'còn điều kiện để' : 'có thể thử'} đột phá lên ${tenNac(S.nac + 1)} (Hồ sơ, tab Cảnh giới).`, 'a');
      return o.td - t0;
    },
    // hành động địa điểm: k ∈ luyen, tap, hoc, viec (ren), ngoai, tham_hiem
    hanhDong(k, d) {
      const o = DP.dam(); if (k === 'ren') k = 'viec'; o.hv[k] = (o.hv[k] || 0) + 1; if (!DP.dk()) return;
      if (DP._khongDu) { DP._khongDu = false; return; }   // không đủ học phí: không tập
      const ev = [k], t0 = DP._truoc || {}, L = DP.ngayTa(); let hs = 1;
      if (k === 'luyen') { hs = DP.hsThanh((t0.tam != null ? t0.tam : S.tam) / mx('tam_luc')) * DP.hsPhien(S.tphien); S.tam = Math.max(0, S.tam - Math.round(CF.tamGio * CF.gioBuoi * mx('tam_luc'))); }
      if (k === 'tap') {
        const tl0 = t0.tam != null ? t0.tam : S.tam; hs = DP.hsThanh(tl0 / mx('tam_luc'));   // tinh lực: hiệu suất theo % thanh lúc bắt đầu
      }
      if (k === 'luyen' || k === 'tap') {
        L[k]++; if (k === 'tap') L.khac++;
        if (L.luyen && L.tap && !L.kep) { L.kep = 1; ev.push('ngay_kep'); }
        if (k === 'luyen' && L.luyen === 2) ev.push('ngay_dai');
      } else L.khac++;
      if (k === 'luyen') { if (coTP(S)) ev.push('van_tp'); if (S.nac >= 7 && S.nc >= CF.xungNc * (window.NV ? NV.max('noi_cong') : mx('noi_cong'))) ev.push('xung'); }
      const khop = ev.map(e => DP.ghi(e, d)).some(Boolean);
      const buoi = k === 'luyen' ? 1 : k === 'tap' ? ((window.NHQ && NHQ.CF.hocVo) || 1) : k === 'hoc' ? CF.buoiHoc : khop ? CF.buoiViec : 0;   // T1: tu chung → tu vi; việc khác chỉ khi đúng đạo
      DP.cong(buoi * hs * (khop ? CF.hsDungDao : 1) * (DP.khop(d) ? CF.hsNoiChon : 1));
    },
    sauTran(r, tr) {
      if (!r || !DP.dk()) return; const o = DP.dam(); o.hv.dau = (o.hv.dau || 0) + 1;
      if (r.win && (r.lv || 0) >= S.nac && !(tr && tr.loai === 'yeu_thu')) {   // 105 §5b: giao đấu
        o.thang = (o.thang || 0) + 1; const p = tr && tr.npc != null && typeof NPCS !== 'undefined' ? NPCS[tr.npc] : null;
        if (p && window.NHQ && NHQ.laThienKieu(p) && p.nac >= S.nac) { o.tk = (o.tk || 0) + 1; log(`Thắng thiên kiêu ${p.ten}.`, 'a'); }
      }
      DP.ngayTa().khac++; const ev = ['tran']; if (r.win) { ev.push('thang'); if ((r.lv || 0) >= S.nac) ev.push('thang_bang'); if ((r.lv || 0) > S.nac) ev.push('thang_tren'); }
      const khop = ev.map(e => DP.ghi(e, null)).some(Boolean);
      DP.cong((r.win ? CF.buoiTran * (1 + Math.max(0, (r.lv || 0) - S.nac)) : CF.buoiThua) * (khop ? CF.hsDungDao : 1));
    },
    // ---- 105 §5: cổng của người chơi ----
    csCong(n) { if (!window.CS) return []; const [c, p] = CS.BK[CS.chinhBK()]; return [...new Set((CF.cong[n || S.nac] || []).map(b => b === 'c' ? c : b === 'p' ? p : b))]; },
    // danh sách điều kiện ngoài nội công: [{ ten, ok, chu }]
    dsCong() {
      const out = [], n = S.nac, dich = n + 1;
      if (window.CS && CS.dam()) { const F = CS.F(n); DP.csCong(n).forEach(b => { const x = S.cs[b]; out.push({ ten: `${CS.TEN[b]} đầy ngưỡng`, ok: x >= F - 0.005, chu: `${(Math.floor(x * 100) / 100).toLocaleString('vi-VN')}/${(Math.floor(F * 100) / 100).toLocaleString('vi-VN')}`, cs: b }); }); }
      const D = CF.daiDk[dich]; if (!D) return out;
      const kn = Object.keys(S.kn || {}).map(id => ({ k: kGet(id), s: S.kn[id] })).filter(x => x.k && x.s.tang !== 0);
      if (D.tp) { const ok = kn.some(x => x.k.loai === 'tam_phap' && (D.tp >= 1 || x.s.tang >= Math.ceil((x.k.so_tang || 1) * D.tp))); out.push({ ten: D.tp >= 1 ? 'Có tâm pháp' : 'Tâm pháp đạt nửa số tầng', ok }); }
      if (D.tc && window.CS) { const k = CS.chinhBK(), v = (S.tc || {})[k] || 0; out.push({ ten: `Tư chất ${NV.TEN_TC[k] || k} ≥ ${D.tc}`, ok: v >= D.tc, chu: `${Math.floor(v)}/${D.tc}` }); }
      if (D.dt) { const ds = kn.filter(x => x.k.loai === 'vo_ki' && x.s.tang >= Math.ceil((x.k.so_tang || 1) * CF.daiThanh)), cao = ds.filter(x => ['thuong', 'cuc', 'than'].includes(x.k.pham)).length; out.push({ ten: `${D.dt[0]} võ kĩ đại thành${D.dt[1] ? `, ít nhất ${D.dt[1]} từ thượng phẩm` : ''}`, ok: ds.length >= D.dt[0] && cao >= D.dt[1], chu: `${Math.min(ds.length, D.dt[0])}/${D.dt[0]}` }); }
      if (D.vm) { const ok = kn.some(x => ['cuc', 'than'].includes(x.k.pham) && x.s.tang >= (x.k.so_tang || 1)); out.push({ ten: 'Một bộ cực phẩm trở lên viên mãn', ok }); }
      const o = DP.dam();
      if (D.thang) out.push({ ten: `Thắng ${D.thang} người từ nấc đang đứng trở lên`, ok: (o.thang || 0) >= D.thang, chu: `${Math.min(o.thang || 0, D.thang)}/${D.thang}` });
      if (D.tk) out.push({ ten: `Thắng ${D.tk} thiên kiêu từ nấc đang đứng trở lên`, ok: (o.tk || 0) >= D.tk, chu: `${Math.min(o.tk || 0, D.tk)}/${D.tk}` });
      return out;
    },
    thieuCong: () => DP.dsCong().filter(x => !x.ok),
    // cổng chặn: mảng lý do (rỗng = được thử)
    chan() {
      const r = [], o = DP.dam(), dk = DP.dk(); if (!dk) return ['đã ở cảnh giới cao nhất'];
      const c = DP.can(S.nac + 1); if (o.td < c) r.push(`tu vi chưa đủ (${so(o.td)}/${so(c)})`);
      DP.thieuCong().forEach(x => r.push(`chưa: ${x.ten.toLowerCase()}${x.chu ? ' (' + x.chu + ')' : ''}`));
      const t = window.TT && TT.cur(); if (t) r.push(`đang có thương tích (${TT.nhan(t)})`);
      if (S.dang) r.push('đang trong sự kiện');
      return r;
    },
    // 105 §5 / 5c: phần cộng tỉ lệ của người chơi
    vuotCs() { if (!window.CS || !CS.dam()) return 0; const n = S.nac, F = CS.F(n), T = CS.tran(n), ds = DP.csCong(n); return ds.length ? ds.reduce((a, b) => a + Math.max(0, Math.min(1, (S.cs[b] - F) / (T - F))), 0) / ds.length : 0; },
    thangNan() { const o = DP.dam(); if (!DP.vienMan(S)) return 0; if (!o.vm) o.vm = S.ngay; return Math.max(0, Math.floor((S.ngay - o.vm) / 30)); },
    congThem() { const o = DP.dam(); return Math.min(CF.hongMax, CF.hongCong * (o.hong || 0)) + Math.min(CF.nanMax, CF.nanCong * DP.thangNan()) + (o.trai ? CF.traiNghiem : 0); },
    // vật phẩm hỗ trợ của nấc kế đang có trong túi: [{id, ten, con}]
    danCo() { const d = DP.dk(); return d ? (d.vat_pham_ho_tro || []).map(vp).filter(it => it && (S.tui[it.ten] || 0) > 0).map(it => ({ id: it.id, ten: it.ten, con: S.tui[it.ten] })) : []; },
    danHopLe(dan) { const ten = DP.danCo().map(x => x.ten); return [...new Set(dan || [])].filter(t => ten.includes(t)).slice(0, CF.danMax); },
    // tỉ lệ thành công; dan = mảng tên vật phẩm dự định dùng
    tiLe(dan) {
      return DP.tiLeChung(S.nac + 1, { dan: DP.danHopLe(dan).reduce((s, t) => s + heVat(t), 0), vuot: DP.vuotCs(), cong: DP.congThem(), kinhNghich: window.KN && KN.phatKinh ? KN.phatKinh() : 0, biet: DP.dam().biet, ngo: S.ngo, tacNghen: !!S.tac_nghen, dt: window.MD ? MD.dt() : null, hoPhap: hoPhap(S) });
    },
    // 105 §5c.5: tin bế quan lộ → lan theo người; kẻ thù / kẻ tranh đoạt ở gần có thể tới quấy. Trả true nếu bế quan bị phá (thua trận): mất đan và một tháng, không mất tu vi (tạm)
    keQuay() {
      if (typeof NPCS === 'undefined') return null; const gan = n => n === S.node || !!(typeof ADJ !== 'undefined' && ADJ[S.node] && ADJ[S.node][n]), ds = [];
      NPCS.forEach(p => { if (!p || p.vo || p.chet || p.bt > 0 || (p.giam || 0) > S.ngay || !gan(p.node)) return; const m = window.TDO && TDO.muc(p); const w = (window.CY ? CY.dongCo(p) : 0) + (m && m.x.chu === 'nc' ? CF.quayThem : 0); if (w > 0) ds.push([p, w]); });
      if (!ds.length) return null; let x = rnd() * ds.reduce((a, d) => a + d[1], 0); for (const [p, w] of ds) { if (x < w) return p; x -= w; } return ds[0][0];
    },
    loTin(giuDan) {
      const t = `${S.ten || S.vai || 'Một người lạ'} đang bế quan phá đại cảnh giới ở ${(typeof NODE !== 'undefined' && NODE[S.node] || {}).ten || S.node}.`;
      if (window.TL) TL.tao({ t, node: S.node, nong: window.CY ? CY.CF.tinNong : 0.2, loai: 'nc_bq', ncBiet: false }); else if (typeof ghiTin === 'function') ghiTin(t, S.node);
      log('Nơi này không kín: tin bạn bế quan đã lộ.', 'b');
      if (rnd() >= CF.quay) return false; const p = DP.keQuay(); if (!p) return false;
      log(`${p.ten}${p.cv ? ' (' + p.cv + ')' : ''} tìm tới quấy phá lúc bạn bế quan.`, 'b');
      const b = battle('vua', p.ten, Math.max(1, p.nac || 1), { theLuc: p.k, npc: p.id });
      if (b && b.win) { log(`Bạn đánh lui ${p.ten} rồi tiếp tục phá quan.`, 'g'); return false; }
      log('Bế quan bị phá ngang: lần xung quan này hỏng dở' + (giuDan ? ', đan chưa kịp dùng.' : ', đan đã dùng mất.'), 'b'); return true;
    },
    // bế quan trọn một tháng: phần tinh lực còn lại của tháng dùng hết vào phá quan, rồi sang tháng
    beQuan() { if (window.TH && !S.chet) { S.tam = 0; TH.thangQua(true); } else if (typeof ddTroiGio === 'function') ddTroiGio(CF.gioThu); },
    // thử đột phá, dùng các món `dan` đã chọn; trả true nếu thành
    thu(dan) {
      const ch = DP.chan(); if (ch.length) { log('Chưa thể đột phá: ' + ch.join('; ') + '.', 'b'); return false; }
      const dk = DP.dk(), n = S.nac + 1, dung = DP.danHopLe(dan), p = DP.tiLe(dung), dai0 = window.KN ? KN.daiNac(S.nac) : 0;
      dung.forEach(t => themVat(t, -1)); if (dung.length) log(`Dùng ${dung.join(', ')} hỗ trợ đột phá.`, 'm');
      const dai1 = laDai(n), hp = hoPhap(S), dd = curDd(), kin = dd && CF.noiKin.test(ddK(dd));
      if (dai1) {
        log('Phá quan đại cảnh giới: bế quan trọn một tháng.', 'm');
        if (!kin && (!hp || rnd() < CF.loHoPhap) && DP.loTin()) { DP.beQuan(); render(); return false; }
      }
      const hong = S.dp.hong || 0; S.dp.trai = 0;
      const ok = rnd() < p; let td = S.dp.td;
      if (ok) {
        S.nac = n; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.dp = DP.moi();
        log(`ĐỘT PHÁ THÀNH CÔNG (${pct(p)}%): ${window.CG ? CG.nhan(n) : 'nấc ' + n}. Khí huyết, nội công, thể lực, tâm lực hồi đầy.`, 'a');
        const d = window.KN ? KN.daiNac(n) : 0; if (d !== dai0 && window.MK && MK.BANG[d]) log(`Mở khoá: ${MK.BANG[d].mo_ta.join('; ')}.`, 'a');
      } else {
        const m = CF.mat.find(x => n <= x[0]), mat = m[1] * Math.max(CF.hongSan, 1 - CF.hongGiam * hong); S.dp.td = Math.round(td * (1 - mat)); S.dp.hong = hong + 1; S.dp.vm = 0;
        log(`ĐỘT PHÁ THẤT BẠI (${pct(p)}%): ${dk.rui_ro || 'phản phệ'}. Mất ${pct(mat)}% tu vi (còn ${so(S.dp.td)}/${so(DP.can(n))}). Lần sau thêm ${pct(Math.min(CF.hongMax, CF.hongCong * S.dp.hong))}% tỉ lệ.`, 'b');
        if (window.TT) TT.nang('đột phá thất bại', m[2] < 0 ? undefined : m[2]);
        if (window.TM) TM.tacNghen(n);   // M3: xung mạch (nấc đích ≥ 8) có thể tắc nghẽn kinh mạch
      }
      if (dai1) DP.beQuan(); else if (typeof ddTroiGio === 'function') ddTroiGio(CF.gioThu); render(); return ok;
    },
    // bế quan một tháng khi phá quan đại cảnh giới (dùng cho tu_hanh.js): true = bị quấy, việc không thành
    beQuanPhaQuan() {
      const hp = hoPhap(S), dd = curDd(), kin = dd && CF.noiKin.test(ddK(dd));
      log('Phá quan đại cảnh giới: bế quan trọn một tháng.', 'm');
      const quay = !kin && (!hp || rnd() < CF.loHoPhap) && DP.loTin(true); DP.beQuan(); return !!quay;
    },
    // ---- thuốc đột phá ----
    giaMua(it) { return Math.round(DATA.gia_base[dai(S.nac + 1)] * CF.giaHs * (CF.giaHiem[it.do_hiem] || 1)); },
    hangThuoc() {
      const n = S.nac + 1, ho = (DP.dk() || {}).vat_pham_ho_tro || [];
      if (window.CHD && !(CHD.con(S.node, dai(n)) > 0)) return [];   // chợ chỉ bán tới dải của nơi này (cho_dai.js)
      return VP.filter(it => !it.khong_ban && it.nac_tu <= n && n <= it.nac_den).map(it => Object.assign({ sao: ho.includes(it.id), gia: DP.giaMua(it) }, it)).sort((a, b) => b.sao - a.sao);
    },
    mua(id) {
      const it = vp(id); if (!it) return false; const dv = dai(S.nac + 1), vi = window.CHD ? CHD.vi(S.node, dv) : ''; if (vi) { log(vi, 'b'); return false; } const c = DP.giaMua(it); if (window.KTE) { const ly = KTE.tra(c); if (ly) { log(`Không mua được «${it.ten}»: ${ly}.`, 'b'); return false; } } else { if (S.bac < c) { log(`«${it.ten}» giá ${c} bạc, bạn có ${S.bac}.`, 'b'); return false; } S.bac -= c; }
      if (window.CHD) CHD.tru(S.node, dv); themVat(it.ten, 1); log(`Mua ${it.ten} (${c} bạc).`, 'g'); return true;
    },
    // ---- giao diện ----
    tiLeChu(p, rõ) { return rõ ? pct(p) + '%' : p >= 0.7 ? 'khoảng cao' : p >= 0.45 ? 'khoảng vừa' : 'khoảng thấp'; },
    htmlDotPha() {
      const dk = DP.dk(), o = DP.dam(); if (!dk) return '<p class="m">Bạn đã ở cảnh giới cao nhất.</p>';
      const ch = DP.chan(), nk = tenNac(S.nac + 1);
      let h = DP.htmlThanh(nk) + DP.htmlDk();
      h += `<div class="row" style="margin:6px 0"><button class="u-btn son" id="dp_thu" data-dp="mo" ${ch.length ? 'disabled' : ''}>Đột phá lên ${esc(nk)}</button></div>`;
      if (ch.length) h += `<p class="m" style="color:#a02a2a">Chưa thể: ${esc(ch.join('; '))}.</p>`;
      else if (DP.ui.mo) {
        const co = DP.danCo(), chon = DP.danHopLe(DP.ui.chon), p = DP.tiLe(chon);
        h += `<div style="padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>Chuẩn bị đột phá</b> <span class="m">(tốn ${CF.gioThu} giờ; thất bại có thể bị thương)</span>`;
        h += co.length ? co.map(x => `<label class="row" style="gap:6px;align-items:center;margin:3px 0"><input type="checkbox" data-dpc="${esc(x.ten)}" ${chon.includes(x.ten) ? 'checked' : ''}> ${esc(x.ten)} <span class="m">×${x.con} (+${pct(CF.dan * heVat(x.ten))}%, tối đa ${CF.danMax} món)</span></label>`).join('') : '<p class="m">Không có vật phẩm hỗ trợ trong túi (mua ở nơi bán thuốc/đan dược).</p>';
        h += `<p style="margin:4px 0">Tỉ lệ thành công: <b>${DP.tiLeChu(p, o.biet >= CF.bietToiDa)}</b></p><div class="row"><button class="u-btn son" id="dp_ok">Xác nhận đột phá</button><button class="u-btn" data-dp="x">Huỷ</button></div></div>`;
      }
      return h;
    },
    htmlThanh(nk) {
      const o = DP.dam(), c = DP.can(S.nac + 1), w = Math.floor(DP.pct() * 100);
      return `<div class="o3"><span>Tu vi</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:${w}%;background:${DP.vienMan(S) ? '#b8860b' : '#7a1f12'}"></i></span><span class="m">${so(o.td)}/${so(c)}${nk ? ' → ' + esc(nk) : ''}${DP.vienMan(S) ? ' · Đại Viên Mãn (+' + pct(CF.vienMan - 1) + '%)' : DP.du() ? ' · bình cảnh' : ''}</span></div>`;
    },
    // điều kiện đột phá (105 §5): chỉ số cổng, điều kiện đại cảnh giới, phần cộng tỉ lệ đang có
    htmlDk() {
      const ds = DP.dsCong(), o = DP.dam(); if (!DP.dk()) return '';
      const dong = ds.map(x => `<div style="margin:1px 0">${x.ok ? '✓' : '○'} ${esc(x.ten)}${x.chu ? ` <span class="m">${x.chu}</span>` : ''}</div>`).join('');
      const c = [], nan = DP.thangNan();
      if (DP.vuotCs() > 0) c.push(`chỉ số vượt ngưỡng +${pct(CF.vuot * DP.vuotCs())}%`);
      if (o.hong) c.push(`đã hỏng ${o.hong} lần +${pct(Math.min(CF.hongMax, CF.hongCong * o.hong))}%`);
      if (nan) c.push(`nán lại ${nan} tháng +${pct(Math.min(CF.nanMax, CF.nanCong * nan))}%`);
      if (o.trai) c.push(`trải nghiệm đột phá +${pct(CF.traiNghiem)}%`);
      if (window.KN && KN.phatKinh && KN.phatKinh()) c.push(`kình nghịch −${pct(KN.CF.kinh.xungDp * KN.phatKinh())}%`);
      return `<div style="margin:4px 0"><span class="m">Điều kiện (ngoài tu vi)${laDai(S.nac + 1) ? ' — sang đại cảnh giới mới, phá quan mất 1 tháng, nên ở nơi kín hoặc có hộ pháp' : ''}:</span>${dong || '<div class="m">chỉ cần tu vi đầy</div>'}${c.length ? `<div class="m">Cộng tỉ lệ: ${c.join(' · ')}.</div>` : ''}</div>`;
    },
    // Sổ thiên cơ — tab "Đạo tu": nói rõ tới đâu theo mức hiểu
    htmlDaoTu() {
      const dk = DP.dk(), o = DP.dam(), cgNow = window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac;
      if (!dk) return `<p>${esc(cgNow)}</p><p class="m">Bạn đã ở cảnh giới cao nhất.</p>`;
      const nk = tenNac(S.nac + 1), vat = (dk.vat_pham_ho_tro || []).map(vp).filter(Boolean), items = String(dk.hanh_vi || '').split(/,\s*/).filter(Boolean);
      let h = `<p>${esc(cgNow)}${DP.vienMan(S) ? ' · <b>Đại Viên Mãn</b>' : ''} → <b>${esc(nk)}</b></p>` + DP.htmlThanh('');
      h += `<p class="m">Mức hiểu: ${o.biet}/${CF.bietToiDa} (hỏi thầy, nghe ngóng, mua tin, trò chuyện với cao nhân; mô phỏng làm đúng việc cũng hé lộ thêm).</p>`;
      { const tam = S.tam / mx('tam_luc'), hs = DP.hsThanh(tam) * DP.hsPhien(S.tphien); h += `<p class="m">Tâm lực ${pct(tam)}% → hiệu suất tĩnh toạ ${pct(hs)}%${(S.tphien || 0) > CF.tpNguong ? ` · <b>tâm phiền ${S.tphien}</b> (chỉ ngồi tĩnh toạ liên tục; đổi việc để hồi)` : ''}. Thể lực ${pct(S.tl / mx('the_luc'))}% → hiệu suất luyện võ ${pct(DP.hsThanh(S.tl / mx('the_luc')))}%.</p>`; }
      h += `<p class="m">Tâm pháp: tu vi ×${DP.T(S).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}${S.nac < 5 ? ' (nấc 1–4 rèn thân: chưa cần tâm pháp)' : DP.T(S) <= 1 ? ' (chưa vận bộ nào — tu rất chậm)' : ''}.</p>`;
      if (S.ngo != null) h += `<p class="m">Ngộ tính: ${S.ngo} (${S.ngo >= 75 ? 'thiên kiêu' : S.ngo >= 55 ? 'khá' : S.ngo >= 35 ? 'thường' : 'kém'}) — tu vi ×${DP.hsNgo(S.ngo).toFixed(2)} · tâm pháp ×${DP.T(S).toFixed(2)} · mỗi buổi tu ≈ ${so(DP.tuBuoi(S.nac, S) * DP.hsNgo(S.ngo))}.</p>`;
      if (o.biet <= 0) {
        h += `<p>Sổ thiên cơ: muốn lên ${esc(nk)} cần tu vi đầy và thân thể đủ ngưỡng…${vat.length ? `; một loại ${esc(LOAI[vat[0].loai] || vat[0].loai)} sẽ giúp thêm` : ''}.</p>`;
      } else {
        h += `<p><b>Việc đúng đạo</b> (tu vi thu nhiều hơn): ${esc(dk.hanh_vi || '—')}.</p>`;
        h += `<p><b>Vật hỗ trợ:</b> ${vat.length ? vat.map(x => esc(x.ten)).join(', ') : 'không cần'}.</p>`;
        if (o.biet >= 2) { const dd = DP.noiChon(); h += `<p><b>Nơi chọn:</b> ${dd.length ? dd.map(c => esc((window.DATA && DATA.dd_ten_khuon && DATA.dd_ten_khuon[c]) || c)).join(', ') : 'không đòi hỏi nơi chốn'}.</p>`; }
        if (o.biet >= 3) h += `<p><b>Tỉ lệ hiện tại:</b> ${pct(DP.tiLe([]))}% (chưa dùng vật hỗ trợ) · <b>Rủi ro:</b> ${esc(dk.rui_ro || '—')}.</p>`;
      }
      return h + '<h3>Đột phá</h3>' + DP.htmlDotPha();
    },
    // gắn sự kiện cho nút trong ngăn (gọi từ ui/ngan_keo.js)
    gan(nt) {
      const U = window.UI, vl = () => { if (U && U.ngan) U.ngan.ve(); };
      nt.querySelectorAll('[data-dp]').forEach(b => b.onclick = () => { DP.ui.mo = b.dataset.dp === 'mo'; DP.ui.chon = []; vl(); });
      nt.querySelectorAll('[data-dpc]').forEach(c => c.onchange = () => { const s = new Set(DP.ui.chon); c.checked ? s.add(c.dataset.dpc) : s.delete(c.dataset.dpc); DP.ui.chon = DP.danHopLe([...s]); vl(); });
      const ok = nt.querySelector('#dp_ok'); if (ok) ok.onclick = () => { DP.thu(DP.ui.chon); DP.ui.mo = false; DP.ui.chon = []; vl(); };
    },
    // đăng ký ngăn "dpm" (mua thuốc đột phá) vào khung ngăn kéo
    dangKy(U) {
      const T = U.them = U.them || {};
      T.dpm = {
        tit: 'Thuốc đột phá',
        ve() {
          const dk = DP.dk(); if (!dk) return '<p class="m">Bạn đã ở cảnh giới cao nhất.</p>';
          let h = `<p class="m">Lên ${esc(tenNac(S.nac + 1))}: món có ★ hỗ trợ trực tiếp. Bạc ${S.bac}.</p>`; const viCho = window.CHD ? CHD.vi(S.node, dai(S.nac + 1)) : ''; if (viCho) h += `<p class="m">${esc(viCho)}</p>`;
          DP.hangThuoc().forEach(it => { h += `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>${it.sao ? '★ ' : ''}${esc(it.ten)}</b> <span class="m">${esc(LOAI[it.loai] || it.loai)} · ${esc(it.do_hiem)} · có ${S.tui[it.ten] || 0}</span><div class="m">${esc(it.tac_dung || '')}</div><div class="row" style="margin-top:4px"><button class="u-btn son" data-dpm="${it.id}" ${S.bac < it.gia ? 'disabled' : ''}>Mua ${it.gia} bạc</button></div></div>`; });
          return h;
        },
        gan(nt) { nt.querySelectorAll('[data-dpm]').forEach(b => b.onclick = () => { DP.mua(b.dataset.dpm); render(); U.ngan.ve(); }); }
      };
    }
  };

  // ---- móc vào hành động / hàm có sẵn ----
  // ---- học phí luyện võ / nghe giảng ----
  DP.hocPhi = (k, d) => {
    const h = CF.hocPhi[k]; if (!h || !d) return 0; const id = ddK(d);
    if (d.id === 'nha_rieng' || /^bai_tap/.test(id)) return 0;
    const tl = typeof ddTL === 'function' ? ddTL(d) : null; if (tl && S.thanh_vien && S.thanh_vien[tl]) return 0;
    return Math.max(1, Math.round(DATA.gia_base[dai(S.nac)] * h));
  };
  ['tap', 'hoc'].forEach(k => {
    const a = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === k); if (!a) return;
    const cu = a.run, lb = a.label; a.label = d => { const t = typeof lb === 'function' ? lb(d) : lb, c = DP.hocPhi(k, d); return c ? `${t} · ${k === 'tap' ? 'học phí' : 'biếu thầy'} ${c} bạc` : t; };
    a.run = function (d) { const c = DP.hocPhi(k, d); if (c > S.bac) { log(`${k === 'tap' ? 'Học phí' : 'Tiền biếu'} ${c} bạc, bạn chỉ có ${S.bac}.`, 'b'); DP._khongDu = true; return; } if (c) { S.bac -= c; log(`${k === 'tap' ? 'Nộp học phí' : 'Biếu thầy'} ${c} bạc.`, 'm'); } return cu.apply(this, arguments); };
  });
  // không đủ bạc thì không mất thời gian
  if (typeof ddChay === 'function') { const cu = window.ddChay; window.ddChay = function (k) { const cur = (() => { try { return ddKhu().dia_diem.find(x => x.id === S.dd); } catch (e) { return null; } })(); if ((k === 'tap' || k === 'hoc') && cur && DP.hocPhi(k, cur) > S.bac) { log(`Không đủ bạc: ${k === 'tap' ? 'học phí' : 'tiền biếu'} ${DP.hocPhi(k, cur)} bạc, bạn có ${S.bac}.`, 'b'); render(); return; } return cu.apply(this, arguments); }; }
  const bocAct = k => { const a = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === k); if (!a) return; const cu = a.run; a.run = function (d) { const t = { tam: S.tam }, r = cu.apply(this, arguments); DP._truoc = t; try { DP.hanhDong(k, d); } finally { DP._truoc = null; } return r; }; };
  ['luyen', 'tap', 'hoc', 'viec', 'ngoai', 'tham_hiem'].forEach(bocAct);
  document.addEventListener('DOMContentLoaded', () => bocAct('ren'));   // 'ren' do sinh_hoat.js thêm sau
  if (typeof DD_ACT !== 'undefined') {
    // nghe ngóng: "Mua tin" thật sự trả bạc → hiểu +1
    const tin = DD_ACT.find(x => x.k === 'tin');
    if (tin) { const cu = tin.run; tin.run = function () { const b0 = S.bac, r = cu.apply(this, arguments); if (S.bac < b0) { const o = DP.dam(); o.biet = Math.min(CF.bietToiDa, o.biet + 1); } return r; }; }
    // B: điều tức — hồi tâm lực / thể lực / nội công, không ra tu vi
    const dtOk = d => d.id === 'nha_rieng' || ((d.nhom === 'tu' || d.id === 'khu_de_tu') && ddRe(d, /(khu_de_tu|noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma|bai_tap|vo_quan|vo_duong)/));
    DD_ACT.push({ k: 'dieu_tuc', ok: dtOk, label: `Điều tức (${CF.dieuTuc.gio} giờ)`, tip: 'Hồi tâm lực, thể lực, nội công; không tăng tu vi', gio: CF.dieuTuc.gio,
      run: () => { const D = CF.dieuTuc; S.nc += Math.round(mx('noi_cong') * D.nc); clampS(); log('Điều tức: nội lực hồi lại.', 'g'); } });
    DD_ACT.push({ k: 'dp_mua', ok: d => ddRe(d, /(dan_duoc|duoc|y_quan|y_duong|thuong_tai_chinh)/), label: 'Mua thuốc đột phá', tip: 'Thuốc ngâm, đan dược hỗ trợ đột phá cảnh giới kế (★ = hỗ trợ trực tiếp)', gio: 0, run: d => { if (window.UI && UI.st) { UI.st.dpm = { dd: d.id }; UI.mo('dpm'); } } });
  }
  // trải nghiệm: hoàn tất một sự kiện cũng tích luỹ (đi giang hồ cũng là tu hành)
  if (typeof finish === 'function') { const cf = window.finish; window.finish = function (ok) { const r = cf.apply(this, arguments); try { if (ok && DP.dk()) { const k = DP.ghi('su_kien', null); DP.cong(CF.buoiSuKien * (k ? CF.hsDungDao : 1)); } } catch (e) { } return r; }; }
  if (typeof battle === 'function') { const cu = window.battle; window.battle = function () { const r = cu.apply(this, arguments); try { DP.sauTran(r, arguments[3]); } catch (e) { console.error(e); } return r; }; }
  if (window.KN && KN.chiGiao) {
    const cu = KN.chiGiao;
    KN.chiGiao = function (p) { const da = !!(S.kn_thay && S.kn_thay[p.id]), r = cu.apply(this, arguments); if (da || (S.kn_thay && S.kn_thay[p.id])) { const o = DP.dam(); o.biet = Math.max(o.biet, 1); } return r; };
  }
  if (typeof npcAct === 'function') {
    const cu = window.npcAct;
    window.npcAct = function (id, a) {
      const p = NPCS[id], ok = p && p.node === S.node && !S.dang && (a === 'chao' || a === 'chuyen' || a === 'hoi') && p.nac > S.nac, r = cu.apply(this, arguments);
      if (ok) { const o = DP.dam(); o.npc = o.npc || {}; if (!o.npc[id]) { o.npc[id] = 1; if (o.biet < CF.bietNpc) o.biet++; } }
      return r;
    };
  }
  if (typeof ngayQua === 'function') { const cu = window.ngayQua; window.ngayQua = function (n) { const r = cu.apply(this, arguments); try { for (let i = 0; i < (n || 0); i++) { } clampS(); } catch (e) { } return r; }; }
  // D5 (chốt 2026-11-26): bỏ "mô phỏng ≥ 7 ngày → mức hiểu tối đa"; thay bằng MP: bản sao làm đúng việc → +1 mức hiểu + tin vào Sổ (he/mo_phong.js)
})();
