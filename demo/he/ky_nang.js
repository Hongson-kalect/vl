/* P3 — Kĩ năng: học, vận (lắp theo thức hải), tu luyện tầng (the_gioi/25, 25a, 26a, 27, 36 §2). SỐ LÀ TẠM để chơi thử.
   Nguồn học bản đầu (người dùng chốt 2026-11-25): Công Pháp Các (mua), thầy truyền (NPC), cơ duyên (sự kiện hoc_than_cong).
   Giá Công Pháp Các đã HẠ (chốt): BASE[dải nấc bắt đầu] × 0,05 × hệ số màu (gia_tam.MAU), thay cho 1,5 × BASE.
   Hàng bán theo địa tầng: T4 tới nấc 5, T3 tới 8, T2 tới 11, T1 tới 15, KDB tới 19; phẩm tối đa thượng (màu tím).
   S.kn = { id: { tang, td } } (td = tiến độ 0..100 trong tầng), S.kn_van = [id đang vận], S.kn_tu = id đang chú tâm tu luyện.
   105 §2 + §7 (bước 3): mỗi tầng có "nấc của tầng"; bị động / sát thương / nội lực / chiếm thức hải đi theo nấc đó (r = boi(nấc tầng) / boi(nấc người)).
   Vận theo thứ tự ô, ô sau không đủ thức hải thì tự hạ tầng. Học và lên tầng đòi chỉ số gốc (+ tư chất với võ kĩ). */
(function () {
  const H = window.DATA_HE || {}, L = H.ky_nang || [], BY = Object.fromEntries(L.map(k => [k.id, k]));
  const PHAM_MAU = { ha: 'trang', trung: 'xanh', thuong: 'tim', cuc: 'vang', than: 'do' }, MAU_TEN = { trang: 'trắng', xanh: 'lam', tim: 'tím', vang: 'vàng', do: 'đỏ' };
  const LOAI_TEN = { vo_ki: 'Võ kĩ', cong_phap: 'Công pháp', tam_phap: 'Tâm pháp' };
  const TRAN_TANG = { T4: 5, T3: 8, T2: 11, T1: 15, KDB: 19, VY: 5 };
  const HE_SO_GIA = 0.05;
  const KN = window.KN = {
    BY, LOAI_TEN, PHAM_MAU, MAU_TEN,
    get: id => BY[id],
    // trục 1 — dải = ĐẠI cảnh giới chứa nấc bắt đầu của kĩ năng (nấc = tiểu cảnh giới; 19 nấc / 7 đại: Phàm Phu 1, Ngoại Luyện 2–4, Nội Tức 5–7, Thông Mạch 8–11, Hóa Kình 12–15, Đại Tông Sư 16–18, Cực Cảnh 19). Trục 2 — phẩm (màu) trong dải.
    DAI_TEN: [...new Set((H.canh_gioi || []).map(c => c.dai_canh_gioi))],
    daiNac: n => { const c = (H.canh_gioi || [])[Math.max(1, Math.min(19, n)) - 1]; return c ? KN.DAI_TEN.indexOf(c.dai_canh_gioi) : 0; },
    dai: k => KN.daiNac(k.nac_bat_dau || 1),
    mau: k => PHAM_MAU[k.pham] || 'trang',
    tenMau: k => MAU_TEN[KN.mau(k)],
    PHAM_TEN: { ha: 'hạ phẩm', trung: 'trung phẩm', thuong: 'thượng phẩm', cuc: 'cực phẩm', than: 'thần phẩm' }, tenPham: k => KN.PHAM_TEN[k.pham] || '',   // màu là của từng bản (mau_ban.js), phẩm là của công pháp
    // G2.7b/e: điểm lĩnh ngộ cần để HỌC một công pháp (đơn vị như tiến độ tầng, 100 = một tầng). Công pháp có diem_linh_ngo riêng thì dùng, không thì suy từ phẩm + nấc bắt đầu + độ khó (tạm)
    DIEM_PHAM: { ha: 40, trung: 70, thuong: 110, cuc: 170, than: 260 },
    diemHoc: k => k.diem_linh_ngo || Math.round((KN.DIEM_PHAM[k.pham] || 80) * (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) * (k.do_kho_hoc === 'rat_cao' ? 2 : 1)) * (k.loai === 'tam_phap' ? 40 : 1),   // tâm pháp khó học ×40 (tạm, chốt làm khó 2026-12-17)
    // lên tầng khi thanh đầy, chung cho ba đường (KN.tu, HT.doKn, DP tuTang). Người chơi có trò M6 (185 §3.12, thu_thach.js) thì giữ thanh đầy, chờ chọn. Trả số tầng đã lên
    leo(k, s, ai) {
      let len = 0;
      while (s.td >= 100 && s.tang < k.so_tang && KN.duTang(k, s.tang + 1, ai)) { if (window.THT && THT.choTang && THT.choTang(k, s, ai)) return len; s.td -= 100; s.tang++; len++; }
      s.td = s.tang >= k.so_tang ? 0 : Math.min(s.td, 99); return len;
    },
    // tiến độ tầng một lần luyện / tham ngộ (cùng công thức KN.tu của người chơi, bỏ phần nơi hợp / cách luyện)
    tienDo: (k, tang, gio, tc, ai) => gio * 5 * (0.5 + tc / 50) / (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) / (1 + 0.25 * (tang - 1)) * (ai ? KN.hsLinh(k, tang, ai) : 1),
    // tâm pháp đang có đẩy nhanh lĩnh hội như đẩy tu vi; tầng càng cao nấc càng tốn điểm (chia mức chuẩn) → bộ thấp học nhanh (chốt 2026-12-17)
    hsLinh: (k, tang, ai) => window.DP && DP.chuan ? DP.T(ai) / DP.chuan(KN.nacTang(k, Math.max(1, tang))) * (ai && ai !== S && (ai.cm || ai.pb) && window.TRAN ? 1 + TRAN.cua('linh_hoi', ai) : 1) : 1,   // lĩnh hội thêm của NPC; người chơi cộng ở HT.tocHoc
    // ---- 105 §2: công pháp theo tầng đang vận ----
    CF: { th: 105, thMu: 0.9, chiem: 42, san: 0.08, sprMin: 0.8, sprMax: 1.05, trongThan: 2, 
      h: { ha: 0.85, trung: 0.9, thuong: 0.95, cuc: 1, than: 1.02 }, phu: 0.9, tc: { ha: 0, trung: 15, thuong: 28, cuc: 40, than: 52 }, tcTang: 3, tcDuoiTran: 5,
      cp: { cuong: ['STR', 'VIT'], nhu: ['END', 'SPR'], am: ['PER', 'AGI'], duong: ['SPR', 'STR'] },
      // 105 §4 kình tính (số xung khắc tạm: hấp thụ ×0,85)
      kinh: { nghich: [['cuong', 'nhu'], ['am', 'duong']], xungHt: 0.85, xungDp: 0.1, spr: 1.2, congHuong: 1.1 },
      // nơi tu hợp (4.4h, tạm). nguyên tố → các chỗ trong địa điểm đúng với chữ trong noi_tu_luyen_hop (lò, hang, chùa, vườn…): so theo TỪ TRỌN giữa các dấu «_»
      noiDd: { hoa: ['tiem_ren', 'lo_duc'], thuy: ['luong_son_ho'], am: ['o_thu', 'dia_dao', 'nghia_dia'], quang: ['mieu', 'mieu_hoang', 'ts', 'c2_C2-04'], tho: ['dia_pha_mo'], moc: ['ruong_vuon'] },
      // địa hình của nút (cờ BCP.HE_NOI) chỉ tính ở chỗ ngoài trời: võ quán, chợ, quán trọ trong làng núi không phải «đỉnh núi»
      ngoaiTroi: ['bai_ngoai', 'vung_ngoai', 'vung_sau', 'o_thu', 'diem_thu_thap', 'di_tich', 'hau_son', 'bai_tap', 'bai_dat', 'bai_chien_truong', 'noi_tu_luyen', 'luan_kiem_dai', 'ruong_vuon', 'bc_ngoai', 'bc_sau', 'luong_son_ho', 'nghia_dia', 'dien_vo_truong', 'mac_mon_truong', 'thap_lam'],
      bdCs: { tan_cong: 'STR', phong_ngu: 'VIT', khi_huyet: 'VIT', toc_do: 'AGI', ne_tranh: 'AGI', hoi_tam: 'PER', chinh_xac: 'PER', noi_cong: 'SPR', thuc_hai: 'SPR', the_luc: 'END' } },
    nacTang(k, t) { const so = Math.max(1, k.so_tang || 1), a = k.nac_bat_dau || 1, b = Math.max(a, k.nac_toi_da || a); return Math.max(1, Math.min(19, Math.floor(a + (so > 1 ? (Math.max(1, Math.min(so, t)) - 1) / (so - 1) : 0) * (b - a)))); },
    r: (k, t, nac) => NV.boi(KN.nacTang(k, t)) / NV.boi(nac || S.nac),
    trong: k => k.pham === 'than' ? KN.CF.trongThan : (k.trong_so_thuc_hai || 1),
    thChuan: n => KN.CF.th * Math.pow(NV.boi(n || S.nac), KN.CF.thMu),
    chiPhi(k, t, nac) { return Math.round((k.loai === 'tam_phap' ? 0.5 : 1) /* đủ thức hải vận 4 bộ trung (chốt 2026-12-17, tạm) */ * Math.max(KN.CF.san * KN.thChuan(nac), KN.CF.chiem * KN.trong(k) * Math.pow(NV.boi(KN.nacTang(k, t || (S.kn && S.kn[k.id] && S.kn[k.id].tang) || 1)), KN.CF.thMu))); },
    // giá nội lực một chiêu ở tầng t
    noiLuc: (k, t, goc) => Math.round((goc || 0) * 140 * NV.boi(KN.nacTang(k, t)) / (100 + 40 * KN.nacTang(k, t))),
    // xếp theo ô: mỗi bộ vận tầng cao nhất đã lĩnh ngộ còn vừa; không tầng nào vừa thì tắt (tầng 0)
    xep() {
      const n = S.nac, spr = window.CS && CS.dam() ? Math.max(KN.CF.sprMin, Math.min(KN.CF.sprMax, S.cs.SPR / CS.F(n))) : 1;
      const goc = KN.thChuan(n) * spr * (1 + ((S.pv && S.pv.thuc_hai) || 0) + (window.TRAN ? TRAN.cua('thuc_hai') : 0)); let max = goc, dung = 0; const tang = {};
      (S.kn_van || []).forEach(id => {
        const k = BY[id], s = S.kn && S.kn[id]; if (!k || !s) return; tang[id] = 0;
        for (let t = s.tang; t >= 1; t--) { const cp = KN.chiPhi(k, t, n), them = goc * ((k.chi_so_bi_dong || {}).thuc_hai || 0) * KN.r(k, t, n); if (dung + cp <= max + them + 0.5) { tang[id] = t; dung += cp; max += them; break; } }
      });
      return { max: Math.round(max), dung, tang };
    },
    // ---- 105 §7: đòi hỏi để học / lên tầng (ai = S hoặc NPC; NPC coi như đầy ngưỡng) ----
    haiCs(k) {
      if (k.loai === 'vo_ki') { const b = window.CS && (CS.BK[k.binh_khi] || CS.BK[CS.chinhBK()]); return b || ['STR', 'VIT']; }
      if (k.loai === 'tam_phap') return ['SPR', 'END'];
      if (KN.CF.cp[KN.kinh(k)]) return KN.CF.cp[KN.kinh(k)];
      if (k._hai) return k._hai;   // hàm thuần của k (chỉ khác với vo_ki, đã trả ở trên): nhớ trên chính k
      const ds = [...new Set(Object.entries(k.chi_so_bi_dong || {}).sort((x, y) => y[1] - x[1]).map(x => KN.CF.bdCs[x[0]]).filter(Boolean))];
      return Object.defineProperty(k, '_hai', { value: ds.concat(['SPR', 'END'].filter(x => !ds.includes(x))).slice(0, 2), enumerable: false }), k._hai;
    },
    thieuCs(k, t, ai) {
      if (!window.CS) return []; ai = ai || S; const ta = ai === S, n = ai.nac, F = CS.F(KN.nacTang(k, t)) * (KN.CF.h[k.pham] || 0.9), [c, p] = KN.haiCs(k), out = [];
      const co = b => ta ? (CS.dam() ? S.cs[b] : CS.F(n)) : CS.F(n), so = x => (Math.round(x * 10) / 10).toLocaleString('vi-VN');
      [[c, F], [p, F * KN.CF.phu]].forEach(([b, can]) => { if (co(b) < can - 0.005) out.push(`${CS.TEN[b]} cần ${so(can)} (có ${so(Math.floor(co(b) * 10) / 10)})`); });
      if (k.loai === 'vo_ki' && k.binh_khi) { const can = Math.min(30 + 4 * n - KN.CF.tcDuoiTran, (KN.CF.tc[k.pham] || 0) + KN.CF.tcTang * (t - 1)); const v = ta ? (S.tc || {})[k.binh_khi] : window.NHQ ? NHQ.tcNpc(ai, k) : 100; if (v !== undefined && v < can - 0.005) out.push(`tư chất ${NV.TEN_TC[k.binh_khi] || k.binh_khi} cần ${Math.round(can)} (có ${Math.floor(v)})`); }
      return out;
    },
    // đủ chỉ số / tư chất để luyện tầng t? Cùng điều kiện với thieuCs nhưng không dựng chuỗi báo thiếu (NPC gọi hàng trăm lần mỗi tháng)
    duTang: (k, t, ai) => {
      if (!window.CS) return true; ai = ai || S; const ta = ai === S, n = ai.nac, F = CS.F(KN.nacTang(k, t)) * (KN.CF.h[k.pham] || 0.9), [c, p] = KN.haiCs(k);
      const co = b => ta ? (CS.dam() ? S.cs[b] : CS.F(n)) : CS.F(n);
      if (co(c) < F - 0.005 || co(p) < F * KN.CF.phu - 0.005) return false;
      if (k.loai === 'vo_ki' && k.binh_khi) { const can = Math.min(30 + 4 * n - KN.CF.tcDuoiTran, (KN.CF.tc[k.pham] || 0) + KN.CF.tcTang * (t - 1)); const v = ta ? (S.tc || {})[k.binh_khi] : window.NHQ ? NHQ.tcNpc(ai, k) : 100; if (v !== undefined && v < can - 0.005) return false; }
      return true;
    },
    // ---- bị động ----
    congTho() { const o = {}, x = KN.xep(), c = KN.chinh(); Object.keys(x.tang).forEach(id => { const k = BY[id], t = x.tang[id]; if (!t) return; const f = KN.r(k, t) * (window.MB ? MB.hs(S, id) : 1) * KN.hsPhu(k, c) * (window.BCP && t >= (k.so_tang || 1) ? 1 + BCP.CF.vm : 1);   // viên mãn: bị động của môn thêm một phần (177 §3.4)
      Object.entries(k.chi_so_bi_dong || {}).forEach(([c, v]) => o[c] = (o[c] || 0) + v * f); }); return o; },
    thucHai() { const x = KN.xep(); return { max: x.max, dung: x.dung, loang: 1, tang: x.tang }; },
    // tâm pháp chính đủ bị động; tâm pháp phụ giữ chiêu, bị động (cả phần buff của chiêu) còn một nửa × sinh khắc với bộ chính (chốt 2026-12-17). Bộ luyện thân (ngoại công) không tính là phụ
    chinh: () => window.DP && DP.chinhTP && typeof S !== 'undefined' && S ? DP.chinhTP(S) : null,
    laPhu: (k, chinh) => !!(k && k.loai === 'tam_phap' && chinh && k.id !== chinh && !(window.MK && MK.nhom(k) === 'ngoai_cong')),
    hsPhu: (k, chinh) => KN.laPhu(k, chinh) && BY[chinh] ? DP.CF.phuBiDong * DP.CF.phuQH[DP.quanHe(k, BY[chinh])] : 1,
    HANH_TEN: { kim: 'Kim', moc: 'Mộc', thuy: 'Thuỷ', hoa: 'Hoả', tho: 'Thổ', vo: 'Vô' },
    congBiDong() { const o = KN.congTho(); delete o.thuc_hai; return o; },
    // ---- học ----
    lyDoKhongHoc(k, bo) {
      const r = []; if (!k) return ['không có kĩ năng này']; if (S.kn && S.kn[k.id]) r.push('đã học'); if (k.kich_hoat === false) r.push('chưa dùng được (' + (k.ly_do_tat || 'tắt') + ')');
      if (!bo && S.nac < (k.nac_bat_dau || 1)) r.push(`cần cảnh giới nấc ${k.nac_bat_dau}`);
      const tc = k.tu_chat_can; if (!bo && k.loai !== 'vo_ki' && tc && tc.khoa && S.tc && S.tc[tc.khoa] !== undefined && S.tc[tc.khoa] < (NV.MUC[tc.muc] || 0)) r.push(`tư chất ${NV.TEN_TC[tc.khoa] || tc.khoa} cần ${NV.MUC[tc.muc]} (có ${S.tc[tc.khoa]})`);
      if (!bo) r.push(...KN.thieuCs(k, 1));
      if (!bo && window.MK) {   // M2.1: luật mở khoá theo đại cảnh giới
        const d = MK.dai(), nh = MK.nhom(k);
        if (k.loai === 'cong_phap' && d < 2) r.push('cần Nội Tức mới học được công pháp nội kình');
        else if (nh === 'ngoai_cong' && d < 1) r.push('cần Ngoại Luyện');
        else if (nh === 'tam_phap' && d < 2 && !(k.nguyen_to === 'vo' && S.nac >= 4)) r.push('cần Nội Tức để vận tâm pháp');
      }
      return r;
    },
    hoc(id, nguon, boDieuKien) {
      NV.dam(); const k = BY[id], r = KN.lyDoKhongHoc(k, boDieuKien); if (r.length) { log(`Không học được ${k ? k.ten : id}: ${r.join('; ')}.`, 'b'); return false; }
      S.kn[id] = { tang: 1, td: 0, ngay: S.ngay, nguon }; log(`Học được ${LOAI_TEN[k.loai]} «${k.ten}» (${KN.tenPham(k)}, ${k.so_tang} tầng) — ${nguon}.`, 'a');
      if (!window.MK || MK.oTrong(k).ok) { S.kn_van.push(id); const x = KN.xep(); log(x.tang[id] ? `Vận «${k.ten}»: chiếm ${KN.chiPhi(k, x.tang[id])} thức hải.` : `«${k.ten}» chưa đủ thức hải để vận (xếp ô sau).`, 'm'); }
      if (!S.kn_tu) S.kn_tu = id; return true;
    },
    // M2.2: vận phải còn ô cùng nhóm (MK.cur().o); thức hải vẫn loãng như cũ. Trả true nếu đang vận sau lệnh.
    van(id, on) {
      NV.dam(); const i = S.kn_van.indexOf(id);
      if (on && i < 0 && S.kn[id] && S.kn[id].tang > 0) { const o = window.MK ? MK.oTrong(BY[id]) : { ok: true }; if (!o.ok) { log(`Ô ${MK.TEN_O[o.nhom]} đã đầy (${o.dung}/${o.max}).`, 'b'); return false; } S.kn_van.push(id); }
      if (!on && i >= 0) S.kn_van.splice(i, 1);
      return S.kn_van.includes(id);
    },
    // ---- 105 §4: kình tính ----
    KINH_TEN: { cuong: 'Cương', nhu: 'Nhu', am: 'Âm', duong: 'Dương', trung: 'Trung' },
    kinh: k => !k || k.loai === 'vo_ki' ? null : k.kinh || 'trung',
    // công pháp + tâm pháp đang vận (còn tầng sau khi xếp ô), tâm pháp / bộ ưu tiên đứng trước
    vanKinh() { const x = KN.xep(), uu = (S.kn_uu || []).filter(id => x.tang[id]), v = Object.keys(x.tang).filter(id => x.tang[id]); return uu.concat(v.filter(id => !uu.includes(id))).map(id => BY[id]).filter(k => k && k.loai !== 'vo_ki' && !(window.MK && MK.nhom(k) === 'ngoai_cong')); },
    kinhChinh() { const c = KN.chinh(), ds = KN.vanKinh(), tp = ds.find(k => k.id === c) || ds.find(k => k.loai === 'tam_phap'); return tp ? KN.kinh(tp) : 'trung'; },   // kình trong trận theo tâm pháp chính
    // cặp kình nghịch đang vận → [[tên a, tên b]]; tâm pháp điều hoà (Hỗn Nguyên) thì không còn
    xungKhac() {
      if (!window.MK || MK.dai() < 2) return [];
      const v = KN.vanKinh(), out = []; if (v.some(k => k.rieng && k.rieng.hoa_giai_kinh)) return [];
      KN.CF.kinh.nghich.forEach(([a, b]) => { const x = v.find(k => KN.kinh(k) === a), y = v.find(k => KN.kinh(k) === b); if (x && y) out.push([x.ten, y.ten]); });
      return out;
    },
    // mức phạt xung khắc: 0 / 1; tinh thần cao (≥ 1,2 ngưỡng) còn một nửa
    phatKinh() { if (!KN.xungKhac().length) return 0; return window.CS && CS.dam() && S.cs.SPR >= KN.CF.kinh.spr * CS.F(S.nac) ? 0.5 : 1; },
    congHuong: ds => { const a = ds.map(KN.kinh); return a.length >= 2 && a[0] !== 'trung' && a.every(x => x === a[0]); },
    // hệ số hấp thụ tu vi. NPC coi như chỉ vận các bộ không nghịch nhau, nên chỉ xét cộng hưởng
    hsKinh(ai) {
      const K = KN.CF.kinh;
      if (ai === S) { const ph = KN.phatKinh(); if (ph) return 1 - (1 - K.xungHt) * ph; return KN.congHuong(KN.vanKinh()) ? K.congHuong : 1; }
      return KN.congHuong(Object.keys((ai && ai.kn) || {}).map(id => BY[id]).filter(k => k && k.loai !== 'vo_ki')) ? K.congHuong : 1;
    },
    // ---- tu luyện ----
    // nơi tu hợp theo KÌNH (gộp nơi hợp của các nguyên tố cùng kình). Trước 4.4h cắt chữ đầu rồi includes: mảnh «u» của «u_coc» làm kình Âm hợp gần như mọi nơi
    coTu: (ddId, tu) => ('_' + String(ddId || '').split(/[^A-Za-z0-9-]+/).join('_') + '_').includes('_' + tu + '_'),
    // địa điểm ddId ở nút nut có hợp nguyên tố e không: chính nó là chỗ ấy, hoặc là chỗ ngoài trời trên địa hình hợp
    hopNt(e, ddId, nut) {
      if (!ddId) return false; if ((KN.CF.noiDd[e] || []).some(t => KN.coTu(ddId, t))) return true;
      const co = (window.BCP && BCP.HE_NOI && BCP.HE_NOI[e]) || []; if (!co.length || !window.CO || !CO.dia || !KN.CF.ngoaiTroi.some(t => KN.coTu(ddId, t))) return false;
      const d = CO.dia(nut); return co.some(c => d[c]);
    },
    hopNoi(k, ddId, nut) { const kk = KN.kinh(k); if (!kk || kk === 'trung') return false; const KC = H.ky_nang_khung.kinh_cua || {}; return Object.keys(H.ky_nang_khung.nguyen_to || {}).some(e => KC[e] === kk && KN.hopNt(e, ddId, nut || S.node)); },
    tu(id, gio, cach, ddId) {
      const k = BY[id], s = S.kn && S.kn[id]; if (!k || !s) return 0; if (s.tang >= k.so_tang) { log(`«${k.ten}» đã viên mãn ${k.so_tang} tầng.`, 'm'); return 0; }
      const thieu = KN.thieuCs(k, s.tang + 1); if (thieu.length) { log(`«${k.ten}» chưa lĩnh ngộ tiếp được lên tầng ${s.tang + 1}: ${thieu.join('; ')}.`, 'b'); return 0; }
      const tc = k.tu_chat_can && S.tc ? (S.tc[k.tu_chat_can.khoa] || 10) : 20, hop = KN.hopNoi(k, ddId), hopCach = (k.hinh_thuc_tu_luyen || []).includes(cach);
      const he = window.TH && cach !== 'thuc_chien' && cach !== 'chi_diem' ? TH.CF.gioTu : 1;   // luyện theo giờ: thước giờ tu chung với NPC
      const g = gio * he * 5 * (0.5 + tc / 50) * (hop ? 1.5 : 1) * (hopCach ? 1 : 0.6) / (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) / (1 + 0.25 * Math.max(0, s.tang - 1)) * KN.hsLinh(k, s.tang, S);
      const chua = !s.tang;   // mới được dạy một phần (tầng 0): đủ tầng 1 mới vận được
      s.td += g; const len = KN.leo(k, s);
      if (chua && s.tang && !S.kn_van.includes(id) && (!window.MK || MK.oTrong(k).ok)) S.kn_van.push(id);
      if (cach !== 'thuc_chien' && KN.xungKhac().length) {   // M2.5: tẩu hoả nhập ma (không tính thuần thục trong trận)
        const pr = ((window.CHIEN && CHIEN.CF.tauHoa) || 0.06) * KN.phatKinh(); if (rnd() < pr) { const [a, b] = KN.xungKhac()[0]; log(`Tẩu hoả nhập ma! «${a}» và «${b}» xung khắc, chân khí nghịch loạn.`, 'b'); if (window.TT) TT.nang('tẩu hoả nhập ma', 1); }
      }
      log(`Tu luyện «${k.ten}» ${gio} giờ${hop ? ' (nơi hợp kình ' + KN.KINH_TEN[KN.kinh(k)] + ')' : ''}: +${Math.round(g)}% tầng.`, 'g');
      if (len) { log(`«${k.ten}» lên tầng ${s.tang}/${k.so_tang}.`, 'a'); if (k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, len); }
      return g;
    },
    // ---- Công Pháp Các ----
    quocGia: () => (NODE[S.node] && NODE[S.node].quoc_gia) || 'dai_duc',
    tranNac: () => TRAN_TANG[(NODE[S.node] || {}).tier] || 5,
    hang() {
      const n = NODE[S.node] || {}, qg = KN.quocGia(), tl = n.the_luc || [], cap = KN.tranNac();
      return L.filter(k => k.kich_hoat !== false && (k.nac_bat_dau || 1) <= cap && ['ha', 'trung', 'thuong'].includes(k.pham) &&
        (k.nguon === 'pho_bien' || k.quoc_gia === qg || (k.nguon === 'van_hoa' && (k.quoc_gia_ap_dung || []).includes(qg)) || (k.nguon === 'the_luc' && k.ban_cong_khai && tl.includes(k.the_luc))))
        .sort((a, b) => a.nac_bat_dau - b.nac_bat_dau || a.loai.localeCompare(b.loai));
    },
    // trưởng thôn (nhà trưởng thôn ở làng): 4 bí kíp tân thủ, phổ biến, hạ phẩm nấc ≤ 2 — 3 võ kĩ (binh khí khác nhau) + 1 ngoại công (tâm pháp Vô thể chất/phòng ngự); giá ×0,5
    tanThu(ddId) {
      const h0 = [...String(S.node) + (ddId || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), pool = L.filter(k => k.kich_hoat !== false && k.nguon === 'pho_bien' && k.pham === 'ha' && (k.nac_bat_dau || 1) <= 2);
      const lay = (ds, n) => ds.length ? ds[(h0 >>> n) % ds.length] : null, ra = [], dungBk = new Set();
      const vk = pool.filter(k => k.loai === 'vo_ki'), bks = [...new Set(vk.map(k => k.binh_khi))].sort();
      for (let i = 0; i < 3 && bks.length; i++) { const free = bks.filter(b => !dungBk.has(b)); if (!free.length) break; const b = free[((h0 >>> (5 * i)) % free.length)]; dungBk.add(b); ra.push(lay(vk.filter(k => k.binh_khi === b), 5 * i + 2)); }
      ra.push(lay(pool.filter(k => k.loai === 'tam_phap' && k.nguyen_to === 'vo' && ['the_chat', 'phong_ngu'].includes((k.rieng || {}).vai_tro)), 15));
      return ra.filter(Boolean);
    },
    giaNoi(k) { const c = window.UI && UI.st && UI.st.cpc; return c && c.chi === 'tan_thu' ? Math.max(5, Math.round(KN.gia(k) * 0.5)) : KN.gia(k); },
    gia(k) { const G = H.gia || {}, B = (G.BASE || {})[dai(k.nac_bat_dau || 1)] || DATA.gia_base[dai(k.nac_bat_dau || 1)], m = (G.MAU || {})[KN.mau(k)] || 1; return Math.max(10, Math.round(B * HE_SO_GIA * m * (k.loai === 'tam_phap' ? 3 : 1))); },   // tâm pháp đắt ×3 (tạm)
    chanMua() { if (window.KTE) return KTE.chan(); const n = NODE[S.node] || {}, chu = (n.the_luc || [])[0], q = chu && S.qh[chu]; return q && q.th > 10 ? `thù hận với ${FACT(chu)} quá cao (${q.th} > 10)` : ''; },
    mua(id) {
      const k = BY[id]; if (!k) return; const c = KN.giaNoi(k), ch = KN.chanMua(); if (ch) { log('Không bán: ' + ch + '.', 'b'); return; }
      const r = KN.lyDoKhongHoc(k); if (r.length) { log(`Chưa học được «${k.ten}»: ${r.join('; ')}.`, 'b'); return; }
      if (window.KTE) { const ly = KTE.tra(c); if (ly) { log(`Không mua được «${k.ten}»: ${ly}.`, 'b'); return; } }   // G10.1: điều kiện mua + bạc / cống hiến
      else { if (S.bac < c) { log(`«${k.ten}» giá ${c} bạc, bạn có ${S.bac}.`, 'b'); return; } S.bac -= c; }
      const ch2 = window.UI && UI.st.cpc && UI.st.cpc.chi, noi = ch2 === 'pho_bien' ? 'võ quán' : ch2 === 'tan_thu' ? 'nhà trưởng thôn' : 'Công Pháp Các'; log(`Mua bí tịch «${k.ten}» ở ${noi} (${c} bạc).`, 'g'); KN.hoc(id, noi); ddTroiGio(1);
    },
    // ---- thầy truyền ----
    THAY: /(chưởng môn|chưởng giáo|giáo chủ|sư huynh|đệ tử|hộ pháp|trưởng lão|đường chủ|võ sư|đại sư phụ|tiêu đầu|tiêu sư|thủ tọa|võ tăng|võ sĩ|kiếm|đao khách|quốc sư|thống lĩnh|tộc lão|giáo chúng)/i, KHONG_THAY: /(dược|đan sư|chưởng quỹ|chưởng quầy|chưởng quản|mật thám|thẩm định|luyện kim|cơ quan|khôi lỗi|ngoại vụ|quân sư|mưu sĩ|tượng sư|thương nhân|tổng quản)/i,
    laThay: p => p && !p.vo && KN.THAY.test(p.cv || '') && !KN.KHONG_THAY.test(p.cv || ''),
    cuaNpc(p) {
      if (window.NHQ && !p.vo) { NHQ.dam(p); const co = Object.keys(p.kn || {}).map(id => BY[id]).filter(Boolean); if (co.length) return co; }   // G2.7b: thầy truyền đúng công pháp mình có
      const n = NODE[p.node] || {}, cap = TRAN_TANG[n.tier] || 5, h = (p.id * 2654435761) >>> 0;
      let pool = L.filter(k => k.kich_hoat !== false && k.the_luc && k.the_luc === p.k && (k.nac_bat_dau || 1) <= cap && k.pham !== 'than');
      if (pool.length < 2) pool = pool.concat(L.filter(k => k.nguon === 'pho_bien' && (k.nac_bat_dau || 1) <= cap));
      return [pool[h % pool.length], pool[(h >>> 7) % pool.length]].filter((k, i, a) => k && a.indexOf(k) === i);
    },
    chiGiao(p) {
      S.kn_thay = S.kn_thay || {}; const td = thaiDo(p);
      if (S.kn_thay[p.id]) return `"Ta đã truyền cho ngươi rồi. Về mà luyện cho thuần."`;
      const ds = KN.cuaNpc(p).filter(k => !S.kn[k.id]); if (!ds.length) return `"Những gì ta biết, ngươi đều đã học."`;
      const k = ds.find(x => !KN.lyDoKhongHoc(x).length) || ds[0], kin = k.do_kin || k.ban_mon, can = kin ? 'tin_can' : 'than_thien';
      if (!(td === 'tin_can' || (can === 'than_thien' && td === 'than_thien'))) return `"${kin ? 'Võ học bản môn không truyền cho người ngoài' : 'Ta với ngươi chưa thân đến mức ấy'}." <span class="m">(cần ${can === 'tin_can' ? 'tin cẩn' : 'thân thiện'}; ${p.ten} biết «${k.ten}»)</span>`;
      const r = KN.lyDoKhongHoc(k); if (r.length) return `"«${k.ten}» ngươi chưa học nổi: ${r.join('; ')}."`;
      S.kn_thay[p.id] = S.ngay; KN.hoc(k.id, `${p.ten} truyền`); ddTroiGio(2); return `"Nhìn cho kỹ." ${p.ten} truyền cho bạn «${k.ten}». <span class="m">(2 giờ)</span>`;
    }
  };
})();
