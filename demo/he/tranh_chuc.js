/* TCHUC — tranh chức trong thế lực (N11; 21 §9.1, the_gioi/128 C6; chốt 2026-12-16). Nạp sau di_san.js. Tắt: ?tc=0. Mọi số: tạm (CF).
   - Chức chết không còn tự đôn người lên: người mới vào chức thấp nhất, chỗ trống để người trong thế lực giành.
   - Mỗi người tích uy tín p.ut khi làm việc. Đủ uy tín thì được xét lên MỘT bậc.
   - Thế lực coi trọng thực lực (theo lĩnh vực): tranh nhau bằng tỉ thí, ghế đã có người thì thách đấu. Thế lực còn lại: chỉ lên khi ghế trống, người đứng đầu tiến cử.
   - Trước khi tranh, đối thủ có thể bị cầu xin, mua chuộc, đe doạ, hãm hại; kẻ thật xấu cân lợi hại rồi mới ám toán (qua HQ.can + NHO.amSat).
   - Tranh chức ít sinh thù, trừ khi tính xấu. Người thua hiếm khi bỏ thế lực. */
(function () {
  'use strict';
  if (!window.TH || !window.XH || !window.QH || typeof NPCS === 'undefined' || !DATA.chuc_vu || /[?&]tc=0(&|$)/.test(location.search)) return;
  const T = window.TCHUC = { dem: {} };
  const CF = T.CF = {
    bat: true,
    thucLuc: ['dao_mon', 'ma_giao_sat_thu', 'man_toc', 'hai_tac_thuy_phi', 'linh_danh_thue', 'kiem_dao_phai', 'khat_cai_bang', 'phat_mon', 'tho_phi', 'ngu_thu', 'sat_thu_mat_dao', 'doc_co_vu', 'tu_hanh', 'lang_nhan', 'tieu_cuc'],
    utMax: 100, ut: [24, 18, 12], ghe: [1, 1, 2, 2], gheDuoi: 3,   // uy tín cần cho ghế đầu / nhì / còn lại; số người mỗi bậc
    cach: 6,                                                      // tháng giữa hai lần xét trong một thế lực
    thachTi: 0.9, hThua: 5, hXau: 25, hThuDoan: 10, boXs: 0.15,
    giaMua: 6, deTi: 1.3, hamUt: 6, hamLo: 0.35, amXau: 0.9, loiGhe: [1.0, 0.7, 0.45],
  };
  const dem = k => { T.dem[k] = (T.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['tchuc', TH.idx()].concat(a).join('|'));
  const w = (p, ...k) => Math.max(0, ...k.map(x => p.tag_w ? (p.tag_w[x] || 0) : ((p.tinh || []).includes(x) ? 1 : 0)));
  const song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const ban = p => (p.giam || 0) > S.ngay || p.bt > 0;
  const bac = p => L(p.k).indexOf(p.cv);
  const L = k => DATA.chuc_vu[k] || [];
  const lv = k => { const t = window.DATA_HE && DATA_HE.quan_he_tl && DATA_HE.quan_he_tl.tl[k]; return t ? t.lv : ''; };
  T.thucLuc = k => CF.thucLuc.includes(lv(k));
  const can = i => CF.ut[Math.min(i, CF.ut.length - 1)];
  const ghe = i => i < CF.ghe.length ? CF.ghe[i] : CF.gheDuoi;
  const xau = p => w(p, 'ta_ac') + w(p, 'tan_bao') + w(p, 'am_hiem');
  const muon = p => Math.max(0.1, Math.min(0.95, 0.4 + 0.4 * w(p, 'hieu_thang', 'tham', 'mo_cuong') + 0.2 * w(p, 'ai_ky', 'khinh_nguoi') - 0.25 * w(p, 'nhan_tu', 'co_doc', 'nhan_nai') + (window.CHH ? CHH.hs(p, 'chuc', 0) : 0)));
  const doi = (p, cv) => { p.cv = cv; if (window.TCG && TCG.thanPhan) p.tp = TCG.thanPhan({ cv, k: p.k, vo: p.vo }); };
  const hanCo = (a, b, v) => { const o = QH.cap(a, b); o.h = Math.max(0, Math.min(100, (o.h || 0) + v)); };
  const coiXau = (p, v) => { p.tieng = Math.min(100, (p.tieng || 0) + v); };
  const ke = (A, B, loai, node, ly) => { if (window.SU) SU.ghi(loai, A, B, node, ly ? { ly } : undefined); };
  const tin = (t, k, node) => { if (k === S.k && node !== S.node && typeof log === 'function') log(t, 'm'); if (window.ghiTin) ghiTin(t, node); };

  // ----- thủ đoạn trước khi tranh: trả true nếu đối thủ R rút / bị gạt -----
  const thuDoan = (A, R) => {
    const x = xau(A), kh = A.id + '>' + R.id, o = QH.cap(R, A), gia = window.SK ? Math.round(SK.luong(R) * CF.giaMua) : 0, mR = muon(R), sm = XH.sm(A) / Math.max(1e-9, XH.sm(R));
    // 139 G.12 bước 3: chọn thủ đoạn bằng CN (lợi: khả năng thành × giá ghế; hại: hạ mình, tốn bạc, lương tâm, mang tiếng); thất bại thì thử thủ đoạn kế
    const cx = { khoa: 'tc' + kh, mucTam: 0 }, GK = window.CN ? CN.G() * 3 : 45;
    const kq = [];
    const them = (id, ctx) => { const r = window.CN ? CN.xet(A, id, Object.assign({}, cx, ctx)) : null; if (r && r.diem != null && r.diem > 0 && rb('y' + id, kh) < 0.5) kq.push(r); };   // 0,5 = dịp ra tay như bản cũ
    if ((o.a || 0) >= 55 && mR < 0.5) them('tc_xin', { p: (o.a / 100) * (1 - mR) * 1.6, hm: 0.5 });
    if (gia > 0 && (A.bac || 0) >= gia * 1.5) them('tc_mua', { p: Math.max(0.05, 0.2 + 0.6 * w(R, 'tham') + ((R.bac || 0) < gia ? 0.2 : 0) - 0.5 * w(R, 'trong_nghia', 'chinh_truc', 'hieu_thang')), gia: gia / Math.max(1, SK.luong(A)), mucTam: 0.3 * GK });
    if (sm >= CF.deTi) them('tc_de', { p: Math.max(0.05, 0.25 + 0.6 * w(R, 'nhat_gan', 'so_hai') - 0.4 * w(R, 'dung_cam', 'hieu_thang')), mucTam: 0.5 * GK });
    them('tc_ham', { p: 0.4 * (1 - CF.hamLo), mucTam: 1.2 * GK });
    kq.sort((a, b) => b.diem - a.diem);
    for (const r of kq) {
      if (r.id === 'tc_xin') { if (window.NHO && NHO.on) NHO.on(A, R, 10, 'nhuong_chuc'); dem('cau_xin'); ke(A, R, 'cau_xin', A.node); return true; }
      if (r.id === 'tc_mua') {
        if (rb('mua', kh) < 0.2 + 0.6 * w(R, 'tham') + ((R.bac || 0) < gia ? 0.2 : 0) - 0.5 * w(R, 'trong_nghia', 'chinh_truc', 'hieu_thang')) { A.bac -= gia; R.bac = (R.bac || 0) + gia; dem('mua_chuoc'); ke(A, R, 'mua_chuoc', A.node); return true; }
        hanCo(R, A, CF.hThuDoan); coiXau(A, 3); dem('mua_hut'); continue; }
      if (r.id === 'tc_de') {
        hanCo(R, A, CF.hThuDoan + 5);
        if (rb('de', kh) < 0.25 + 0.6 * w(R, 'nhat_gan', 'so_hai') - 0.4 * w(R, 'dung_cam', 'hieu_thang')) { dem('de_doa'); ke(A, R, 'de_doa', A.node); return true; }
        coiXau(A, 4); dem('de_hut'); continue; }
      if (r.id === 'tc_ham') {
        if (rb('lo', kh) < CF.hamLo) { A.ut = Math.max(0, (A.ut || 0) - CF.hamUt * 2); coiXau(A, 8); hanCo(R, A, CF.hXau); dem('ham_lo'); }
        else { R.ut = Math.max(0, (R.ut || 0) - CF.hamUt); hanCo(R, A, CF.hThuDoan); dem('ham'); }
        ke(A, R, 'ham', A.node, 'tranh_chuc'); }
    }
    return false;
  };
  // ám toán: chỉ kẻ thật xấu, ham cao, cân thấy đáng — qua cổng ám sát sẵn có
  const amToan = (A, R, i) => {   // i = bậc ghế nhắm tới: ghế càng cao càng đáng
    if (!window.HQ || !HQ.can || !window.NHO || !NHO.amSat || xau(A) < CF.amXau || muon(A) < 0.4 || R.nham || A.tu) return false;
    if (rb('am', A.id + '>' + R.id) >= 0.5) return false; dem('am_can');
    const kq = HQ.can('muu', A, R, R.node, CF.loiGhe[Math.min(i, CF.loiGhe.length - 1)]); if (kq !== 'cho') { dem('am_' + kq); return false; }
    if (!NHO.amSat(A, R, 'tranh_chuc')) return false; dem('am_toan'); return true;
  };

  // ----- một lần xét trong một thế lực: ghế bậc i (đã đầy thì chỉ thế lực thực lực mới thách được) -----
  const xet = (k, ds) => {
    const thuc = T.thucLuc(k), theoBac = {}; ds.forEach(p => { const i = bac(p); if (i >= 0) (theoBac[i] || (theoBac[i] = [])).push(p); });
    const coBac = Object.keys(theoBac).map(Number).sort((a, b) => a - b);
    for (const j of coBac) {                                            // ưu tiên ghế cao trước
      if (j === 0) continue; const i = j - 1, giu = theoBac[i] || [], trong = giu.length < ghe(i);
      if (!trong && !thuc) {                                            // ghế đầy, không thách được: chỉ còn cách trừ người đang ngồi
        for (const p of theoBac[j]) if (!ban(p) && (p.ut || 0) >= can(i) && amToan(p, giu[Math.floor(rb('giu', p.id) * giu.length)], i)) return true;
        continue; }
      let ung = theoBac[j].filter(p => !ban(p) && (p.ut || 0) >= can(i) && rb('muon', p.id) < muon(p));
      if (!ung.length) continue;
      ung.sort((a, b) => (b.ut + XH.sm(b) / 50) - (a.ut + XH.sm(a) / 50)); ung = ung.slice(0, 3);
      let A = ung[0], doiThu = ung.slice(1);
      let H = null; if (!trong) { H = giu.slice().sort((a, b) => XH.sm(a) - XH.sm(b))[0]; if (!song(H) || ban(H) || XH.sm(A) < CF.thachTi * XH.sm(H)) continue; }
      // thủ đoạn: từng ứng viên nhắm người mạnh nhất còn lại
      for (const p of ung.slice()) {
        if (ung.length + (H ? 1 : 0) < 2 || !ung.includes(p)) continue;
        const R = ung.concat(H ? [H] : []).filter(q => q !== p).sort((a, b) => XH.sm(b) - XH.sm(a))[0];
        if (amToan(p, R, i)) return true;                                   // chờ kết quả ám toán, tháng này chưa xét
        if (thuDoan(p, R)) { if (R === H) { H = null; doi(R, L(k)[j]); doi(p, L(k)[i]); p.ut = 0; dem('len'); dem('nhuong'); tin(`${R.ten} nhường ghế ${L(k)[i]} cho ${p.ten}.`, k, p.node); return true; } ung = ung.filter(q => q !== R); }
      }
      A = ung[0]; if (!A) return false; doiThu = ung.slice(1);
      let thua = [];
      if (thuc) {
        for (const B of doiThu) { const thang = tiThi(A, B); thua.push(thang === A ? B : A); A = thang; }
        if (H) { const thang = tiThi(A, H); dem('thach'); if (window.BCP) BCP.thangNpc(thang, thang === A ? H : A); if (thang !== A) { thua.push(A); A.ut = Math.max(0, A.ut - CF.hamUt); ketThu(thua, H, k); return true; } thua.push(H); doi(H, L(k)[j]); }
      } else {
        const dau = ds.filter(XH.dau)[0];
        const diem = p => (p.ut || 0) + (dau && dau !== p ? ((o => (o.a || 0) - (o.h || 0))(QH.cap(dau, p))) / 2 : 0) + 2 * (p.nac || 0);
        ung.sort((a, b) => diem(b) - diem(a)); A = ung[0]; thua = ung.slice(1);
      }
      const cu = A.cv; doi(A, L(k)[i]); A.ut = 0; dem('len'); dem(thuc ? 'len_thuc' : 'len_cho'); ketThu(thua, A, k);
      if (window.SU) SU.ghi('tranh_chuc', A, thua[0] || A, A.node, { ly: thuc ? 'thuc_luc' : 'cho_trong' });
      tin(`${A.ten} từ ${cu} lên ${A.cv}${thua.length ? `, vượt qua ${thua.map(q => q.ten).join(', ')}` : ''}.`, k, A.node);
      return true;
    }
    return false;
  };
  const tiThi = (A, B) => { const a = XH.sm(A), b = XH.sm(B), t = rb('ti', A.id + '>' + B.id) < (window.ATG ? ATG.p(A, B) : a * a / (a * a + b * b)) ? A : B, l = t === A ? B : A; l.bt = Math.max(l.bt || 0, 1); dem('ti_thi'); return t; };
  // người thua: thù ít, tính xấu thì thù sâu; hiếm khi bỏ đi
  const ketThu = (thua, W, k) => { for (const p of thua) { if (!song(p)) continue; const ac = xau(p) + w(p, 'ai_ky', 'hay_ghet'); hanCo(p, W, ac >= 0.8 ? CF.hXau : CF.hThua);
      if (ac >= 0.8 && (QH.cap(p, W).h || 0) >= 50 && rb('bo', p.id) < CF.boXs) { tin(`${p.ten} bất mãn, bỏ đi.`, k, p.node); p.k = null; p.ut = 0; doi(p, 'Dân làng'); dem('bo_di'); } } };

  const thang = () => {
    const tl = {}; for (const p of NPCS) { if (!song(p) || !p.k || !L(p.k).length || bac(p) < 0) continue; (tl[p.k] || (tl[p.k] = [])).push(p); if (!ban(p) && !p.thatNghiep) p.ut = Math.min(CF.utMax, +((p.ut || 0) + 1 + 0.5 * w(p, 'can_cu')).toFixed(1)); }
    const so = S.tc || (S.tc = {}), t = TH.idx();
    for (const k in tl) { if (so[k] !== undefined && t - so[k] < CF.cach) continue; if (xet(k, tl[k])) so[k] = t; }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); thang(); return r; };
})();
