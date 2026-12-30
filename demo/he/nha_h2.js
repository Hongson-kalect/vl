/* Nhà cửa bước H2 (the_gioi/132; người dùng 2026-12-17 "làm H2"). Nạp sau nha_cua.js. Tắt: ?nha2=0. Số tạm (NHA.CF2).
   - KHÔNG thuế đất (chốt 2026-12-17); chỉ thuế kinh doanh cho xưởng, nhà trọ. Bán nhà được 75% vốn; nhà giữ nguyên hiện trạng.
   - H3: nhà trọ; chỗ ngủ ảnh hưởng tu luyện (ngủ ngoài: tu chậm, dễ bị trộm, xuống tinh thần).
   - Nâng nhà mức 2 (nút cho phép) để xây: vườn (ra lương thực vào kho), xưởng (ra bạc, cần người có nghề), phòng gác.
   - Gia đinh ăn lương: người làm (cho vườn / xưởng; là việc làm thêm của người túng), hộ viện (cần phòng gác; chặn trộm, ám sát ở nhà).
   - Có nhà ở nút đang đứng thì chỉ mang ít bạc bên người: trộm chỉ lấy được trong tối đa mangThang tháng lương (xa_hoi.js).
   Dữ liệu: h.ct = { vuon, xuong, gac, tro }, h.von, h.dong, h.khach, h.lam / h.vien = id NPC; NPC gia đinh có p.gdinh = id nhà. */
(function () {
  'use strict';
  const NHA = window.NHA;
  if (!NHA || !window.TH || /[?&]nha2=0(&|$)/.test(location.search)) return;
  const CF = NHA.CF2 = { thueKD: { trai: { tran: 6, thanh: 10, trung_tam: 10 }, vuon: { tran: 8, thanh: 12, trung_tam: 12 }, xuong: { tran: 25, thanh: 40, trung_tam: 40 }, tro: { tran: 20, thanh: 30, trung_tam: 30 } }, loThang: 3, moLai: 0.05,
    haoNgoai: 1.1, tromNgoaiX: 2.5, tromNgoaiBac: 0.3, tromDotNhap: 0.35, khoTro: 0.15, khoNha: 0.25, mBuoc: 0.25, mTran: 2.5, mTuSi: 1.5, nacThue: 8, giaPhong: 120, phongThemMax: 8, xsPhong: 0.3, phiTro: 15, phiRieng: 60, pRieng: 0.5, phiDiem: 20, phongMuc: 4, khachMin: 3, tu: { nha: 1.1, ke: 1, nho: 1, tro: 1, diem: 1, chuong: 0.95, ngoai: 0.85 }, tmNgoai: 0.25, tromNgoai: 0.15, xsBan: 0.05,
    nang: 1, ct: 0.5, xetSau: 6, duCong: 1, hoanVon: 24, xsXayLai: 0.25, muaDu: 2, choThue: 12, haiNho: 12, trom: { xs: 0.05, lay: 0.3, tag: 0.35 }, luongGD: 0.34, luongNc: 0.65 /* người chơi làm công cho nhà người ta: ngang việc thuê ở quán, tiệm */, xuongMax: 3, luongNha: 0.6, tamTuyen: 2, mangThang: 2, vuonAn: 2, xuongLai: 0.9, suc: { xuong: { thanh: 3, trung_tam: 3, tran: 2 }, vuonDan: 40 }, mu: 1.5, luongVien: 1.5, tung: 3, duXay: 1.5, xsXay: 0.05, xsThue: 0.3, hvTrung: 0.85, hvYeu: 0.45, gacThem: 0.1, soPhuc: 2, boViec: { nguong: 0.6, gan: 0.35 }, giauMax: 3, giauMoc: 12, hauToiDa: 3, matDinh: 0.3, hauTran: 0.4, suPct: 0.15, suHoc: 3, luongSu: 0.3, giaTu: 4, luongTT: 0.6, ttRui: 0.5, ttChet: 0.15 };   // nang / ct = phần của giá nhà
  const TEN = { vuon: 'Vườn', xuong: 'Xưởng', gac: 'Phòng gác', tro: 'Nhà trọ', trai: 'Trại' };
  const loai = nut => ((DATA.dia_diem || {})[nut] || {}).khuon;
  const rb = (...a) => RNG.bam(['nha2', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const ds = () => (S.gd && S.gd.nha) || {};
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const chuNha = h => h.ds.filter(i => i === 'nc' || song(NPCS[i])).map(nguoi);
  const nghe = p => p && p.ng && Object.keys(p.ng).length > 0;
  const giaNang = () => Math.round(NHA.gia() * CF.nang), giaCT = () => Math.round(NHA.gia() * CF.ct);
  const thue = (h, k) => CF.thueKD[k][loai(h.nut)] || CF.thueKD[k].tran;
  // người của nhà (hoặc người nhà của chủ nhà) làm công trả thấp hơn
  const nguoiNha = p => { const h = ds()[p.gdinh]; return !!(h && window.GD && h.ds.some(i => i !== 'nc' && NPCS[i] && GD.nguoiNha(NPCS[i], p))); };
  const luong0 = (p, k) => Math.round(SK.luong(p) * (p === S ? CF.luongNc : 1) * (k === 'vien' ? CF.luongVien : k === 'su' ? CF.luongSu : k === 'tt' ? CF.luongTT : CF.luongGD));   // người làm / hầu: ăn ở tại nhà, công một phần
  // công chào động: h.cong[k] = hệ số công đã thoả thuận lúc thuê (≥ 1); m truyền vào khi còn đang chào (chưa thuê)
  const luong = (p, k, m) => { const hh = p && p.gdinh != null ? ds()[p.gdinh] : null; if (m == null) m = (hh && hh.cong && hh.cong[k]) || 1; return Math.round(m * (nguoiNha(p) ? CF.luongNha : 1) * luong0(p, k)); };
  // trả tiền của nhà: kho trước, rồi tới người trong nhà
  const tra = (h, so) => {
    if (h.kho.bac + chuNha(h).reduce((a, p) => a + Math.max(0, p.bac || 0), 0) < so) return false;
    let con = so, x = Math.min(h.kho.bac, con); h.kho.bac -= x; con -= x;
    for (const p of chuNha(h)) { if (con <= 0) break; x = Math.min(Math.max(0, p.bac || 0), con); p.bac -= x; con -= x; }
    return true;
  };
  NHA.saThai = (h, k) => sa(h, k);   // vuon.js (thử: hết giống lâu thì cho nghỉ)
  const thoi = (h, k) => { const p = NPCS[h[k]]; if (p) delete p.gdinh; delete h[k]; if (h.cong) delete h.cong[k]; };
  const chay = (h, k) => !(h.dong && h.dong[k]);   // cơ sở kinh doanh đóng vì lỗ
  const quanhNut = n => { let o = [n], lop = [n]; for (let k = 0; k < CF.tamTuyen; k++) { lop = [...new Set(lop.flatMap(x => Object.keys(ADJ[x] || {})))].filter(x => !o.includes(x)); o = o.concat(lop); } return o; };
  /* Cho nghỉ (chốt 2026-12-17): trả đủ lương tháng đó. Không đủ tiền thì chưa cho nghỉ được. */
  const sa = (h, k) => {
    const p = NPCS[h[k]]; if (!p) { thoi(h, k); return true; }
    const l = luong(p, k); if (!tra(h, l)) return false;
    p.bac = (p.bac || 0) + l; thoi(h, k); (h.choT || (h.choT = {}))[k] = TH.idx() + CF.choThue; dem('sa_' + k); return true;
  };
  NHA.tra = (h, so) => tra(h, so);
  // người hầu: tối đa theo mức nhà (1–3)
  const HAU = ['hau', 'hau2', 'hau3'], soHau = h => Math.min(CF.hauToiDa, h.muc || 1), coHau = h => HAU.filter(k => h[k] != null);
  NHA.HAU = HAU;
  // N14c (nguoi_quen.js): người chơi nhận một NPC làm hầu theo lời xin; chỗ trống, công, tiện ích
  NHA.hauTrong = h => HAU.find((k, i) => h[k] == null && i < soHau(h)) || null;
  NHA.luong = luong;
  NHA.tb = { quanh: n => quanhNut(n), chonHoc: (h, su) => chonHoc(h, su), dem: k => dem(k) };   // thue_bang.js
  NHA.thueTay = (id, h, k, p, m) => { m = m || 1; h[k] = p.id; p.gdinh = id; if (!window.CC || !CC.npcDi || CC.npcDi(p, h.nut)) p.node = h.nut; p.nha = h.nut; (h.tThue || (h.tThue = {}))[k] = TH.idx(); (h.cong || (h.cong = {}))[k] = m; dem('thue_' + k); return p; };
  const okQ = (h, loai, gia) => !window.QN || QN.duyet(h, loai, gia);   // quyền nhà (quyen_nha.js): người nhà đề xuất, gia chủ duyệt
  NHA.giaCT = () => giaCT(); NHA.giaNang = () => giaNang();
  const thueNguoi = (id, h, k, dang) => {
    if (!okQ(h, 'thue_' + k, 0)) return null;
    if (window.TBANG) return TBANG.chu(id, h, k, dang, o => { const kn = p => (p !== S && h.ds.some(i => i !== 'nc' && NPCS[i] && window.GD && GD.nguoiNha(NPCS[i], p))) ? 0 : 1;
      if (/^(su)$/.test(k)) o.sort((a, b) => chonHoc(h, b).length - chonHoc(h, a).length); else if (k === 'tt' || k === 'vien') o.sort((a, b) => (b.nac || 1) - (a.nac || 1)); else o.sort((a, b) => (nghe(b) ? 1 : 0) - (nghe(a) ? 1 : 0));
      return o.sort((a, b) => kn(a) - kn(b)); });
    const gan = new Set(quanhNut(h.nut)), m = (h.mCong && h.mCong[k]) || 1;   // công chào: tăng dần khi chưa ai nhận, giảm khi chào quá giá trị
    const o = NPCS.filter(p => song(p) && gan.has(p.node) && !p.di && p.gdinh == null && !h.ds.includes(p.id) && !(window.HV && Object.values(S.hv || {}).some(c => c.id === p.id))
      && (p.bac || 0) < SK.luong(p) * CF.tung * m && (k === 'vien' ? (p.nac || 1) >= 3 : k === 'su' ? chonHoc(h, p).length > 0 : (!p.k || (m >= CF.mTuSi && (p.nac || 1) <= CF.nacThue))));   // phàm nhân nhận ngay; có công pháp chỉ khi công chào ≥ mTuSi và nấc ≤ nacThue
    const kin = p => h.ds.some(i => i !== 'nc' && NPCS[i] && window.GD && GD.nguoiNha(NPCS[i], p)) ? 0 : 1;   // người nhà của chủ nhà đứng đầu
    if (k === 'tt') o.sort((a, b) => (b.nac || 1) - (a.nac || 1));
    if (!o.length) { (h.mCong || (h.mCong = {}))[k] = Math.min(CF.mTran, m + CF.mBuoc); if (m < CF.mTran) dem('chao_tang'); return null; }
    if (k === 'su') o.sort((a, b) => chonHoc(h, b).length - chonHoc(h, a).length || (a.nac || 1) - (b.nac || 1));
    else if (k !== 'tt') o.sort((a, b) => (a.node === h.nut ? 0 : 1) - (b.node === h.nut ? 0 : 1) || (k === 'vien' ? (b.nac || 1) - (a.nac || 1) : (nghe(b) ? 1 : 0) - (nghe(a) ? 1 : 0)));
    o.sort((a, b) => kin(a) - kin(b));   // sort ổn định: giữ thứ tự cũ trong từng nhóm
    const p = o[0]; if (dang && !dang(p, m)) { (h.mCong || (h.mCong = {}))[k] = Math.max(1, m - CF.mBuoc); return null; } if (h.mCong) delete h.mCong[k]; (h.cong || (h.cong = {}))[k] = m; if (kin(p) === 0) dem('thue_nguoi_nha'); h[k] = p.id; p.gdinh = id; if (!window.CC || !CC.npcDi || CC.npcDi(p, h.nut)) p.node = h.nut; p.nha = h.nut; (h.tThue || (h.tThue = {}))[k] = TH.idx(); if (k === 'lam') h.thuKy = 0; dem('thue_' + k); return p;
  };
  /* Công trình một tháng. Tự dùng (vườn → kho, gác) không đóng thuế. Bán ra ngoài (xưởng, nhà trọ) đóng thuế cố định theo loại × nơi;
     lỗ liền loThang tháng thì đóng cửa. */
  const capPhong = h => (h.muc || 1) * CF.phongMuc + (h.phong || 0);   // chỗ trọ: theo mức nhà + phòng xây thêm
  NHA.capPhong = capPhong;
  const soKhach = h => h.khach || 0;
  // nhiều xưởng (2026-12-18): mỗi xưởng cần một thợ; thợ = người làm thuê + người nhà có nghề đang ở nhà
  const nX = h => (h.ct && h.ct.xuong ? (typeof h.ct.xuong === 'number' ? h.ct.xuong : 1) : 0);
  const lao = h => { const w = NPCS[h.lam], ng = chuNha(h).filter(p => p.node === h.nut && nghe(p)).length; return w && (nghe(w) || ng) ? 1 + ng : 0; };
  const duXuong = h => Math.min(CF.xuongMax, lao(h));
  NHA.nX = nX; NHA.duXuong = duXuong;
  const kinhDoanh = (id, h, k) => {
    if (!h.ct[k] || !chay(h, k)) return;
    if (k === 'vuon') { if (!h.giuKho && (h.o || []).some(Boolean) && tra(h, thue(h, k))) { (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + thue(h, k); dem('thue_kd', thue(h, k)); } return; }   /* vườn: thu theo lô ở vuon.js, không đóng vì lỗ */
    const w = NPCS[h.lam], coNguoi = w || chuNha(h).some(p => p.node === h.nut);
    let thu = 0;
    if (k === 'xuong') thu = w && (nghe(w) || chuNha(h).some(nghe)) ? Math.round(SK.luong(w) * CF.xuongLai * canh(h, k) * Math.max(1, Math.min(nX(h), lao(h)))) : 0;
    else thu = coNguoi ? soKhach(h) * CF.phiTro + (h.rieng || []).length * (CF.phiRieng - CF.phiTro) : 0;   // phòng riêng có hầu: thu thêm
    const chi = thue(h, k) * (k === 'xuong' ? Math.max(1, nX(h)) : 1) + (w ? luong(w, 'lam') / Math.max(1, ['vuon', 'xuong', 'tro', 'trai'].filter(x => h.ct[x] && chay(h, x)).length) : 0);
    h.kho.bac += thu; h.thuKy = (h.thuKy || 0) + thu; dem('thu_' + k, thu);
    const t = thue(h, k) * (k === 'xuong' ? Math.max(1, nX(h)) : 1); if (tra(h, t)) { (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + t; dem('thue_kd', t); }
    const lo = h.lo || (h.lo = {}); lo[k] = thu < chi ? (lo[k] || 0) + 1 : 0;
    if (lo[k] >= CF.loThang) { (h.dong || (h.dong = {}))[k] = 1; lo[k] = 0; dem('dong_' + k); if (h.ds.includes('nc')) log(`${TEN[k]} nhà bạn lỗ mấy tháng liền, đành đóng cửa.`, 'b'); }
  };
  /* Ước lãi một tháng của một cơ sở (đã trừ thuế, chưa trừ công). tho: có người làm. */
  const coNha = h => chuNha(h).some(p => p.node === h.nut);
  const congTho = h => SK.luong(chuNha(h)[0] || { nac: 1 }) * CF.luongGD;
  /* Cạnh tranh: cùng loại vượt sức chợ thì thu mỗi cơ sở giảm (sức / số)^mu. Xưởng tính theo nút, vườn theo nước. Nhà trọ tự chia khách, trại xem luong_thuc.js. */
  const quoc = n => (NODE[n] || {}).quoc_gia;
  let danQ = null, danT = null, danO = null;   // danO: khôi phục / nạp dựng NPCS mới → bỏ bảng đếm cũ
  const danVung = q => { if (danT !== TH.idx() || danO !== NPCS[0]) { danT = TH.idx(); danO = NPCS[0]; danQ = {}; NPCS.forEach(p => { const z = !p.vo && !p.chet && quoc(p.node); if (z) danQ[z] = (danQ[z] || 0) + 1; }); } return danQ[q] || 0; };
  const canh = (h, k) => {
    if (k !== 'xuong' && k !== 'vuon') return 1;
    const cung = x => (k === 'xuong' ? x.nut === h.nut : quoc(x.nut) === quoc(h.nut));
    const n = (k === 'xuong' ? Math.max(1, nX(h)) : 1) + Object.values(ds()).filter(x => x !== h && x.ds.length && x.ct && x.ct[k] && chay(x, k) && cung(x)).reduce((a, x) => a + (k === 'xuong' ? nX(x) : 1), 0);
    const suc = k === 'xuong' ? CF.suc.xuong[loai(h.nut)] || 1 : Math.max(2, Math.round(danVung(quoc(h.nut)) / CF.suc.vuonDan));
    const b0 = n <= suc ? 1 : Math.pow(suc / n, CF.mu);
    return NHA.heCanh ? NHA.heCanh(h, k, b0) : b0;   // hợp tác / bị hãm: canh_tranh.js
  };
  NHA.canh = canh;
  const uoc = (h, k, tho) => {
    if (k === 'trai') return window.LT ? LT.uoc(h, tho ? LT.CF.tho : 1).lai : 0;
    if (!tho && k !== 'vuon' && !coNha(h)) return 0;
    if (k === 'tro') { const khac = Object.values(ds()).reduce((a, x) => a + (x !== h && x.nut === h.nut && x.ct && x.ct.tro && chay(x, 'tro') ? capPhong(x) : 0), 0);
      return Math.max(0, Math.min((khachCho[h.nut] || 0) - khac, capPhong(h))) * CF.phiTro - thue(h, k); }
    if (k === 'vuon') return window.VUON && VUON.uocLai ? VUON.uocLai(h, tho, canh(h, k)) - thue(h, k) : 0;
    const w = NPCS[h.lam]; return tho && w && (nghe(w) || chuNha(h).some(nghe)) ? SK.luong(w) * CF.xuongLai * canh(h, k) - thue(h, k) : 0;   // xưởng chỉ tính khi đã có người làm
  };
  // người làm thêm được bao nhiêu lãi mỗi tháng so với chủ tự trông
  const loiTho = h => ['vuon', 'xuong', 'tro', 'trai'].filter(k => h.ct[k] && chay(h, k)).reduce((a, k) => a + Math.max(0, uoc(h, k, true) - (coNha(h) ? uoc(h, k, false) : 0)), 0);
  NHA.uoc = uoc;
  const motNha = (id, h) => {
    h.ct || (h.ct = {}); delete h.no;
    if (!h.ds.length) { for (const k of ['lam', 'vien', ...HAU, 'su', 'tt']) if (h[k] != null) thoi(h, k); return; }   // nhà bỏ trống
    const nc = h.ds.includes('nc');
    for (const k in (h.xin || {})) if (h.xin[k].t < TH.idx()) giaiXin(h, k, 'khong');   // không trả lời thì coi như không trả
    for (const k of ['lam', 'vien', ...HAU, 'su', 'tt']) { if (h[k] == null) continue; const p = NPCS[h[k]];
      if (!song(p) || p.gdinh !== id) { if (p && p.gdinh === id) delete p.gdinh; delete h[k]; continue; }
      if (h.kho.an > 0) h.kho.an--;   // cơm nhà
      if (HAU.includes(k) && !lamViec(p)) { hauThuong(id, h, k, p, nc); continue; }
      const l = luong(p, k); if (tra(h, l)) { p.bac = (p.bac || 0) + l; dem('luong_gd', l); } else { thoi(h, k); dem('nghi_viec'); if (nc) log(`${p.ten} nghỉ việc ở nhà bạn vì không được trả công.`, 'b'); } }
    for (const k of ['lam', 'vien', ...HAU, 'su']) if (h[k] != null && (!window.CC || !CC.npcDi || CC.npcDi(NPCS[h[k]], h.nut))) NPCS[h[k]].node = h.nut;   // gia đinh ở lại nhà
    if (ttCua(h)) {
      if (!nc && !chuTT(h)) { const c = chonTT(h); if (c) h.ttChu = c.id; }
      const c = chuTT(h), tt = ttCua(h);
      if (c) {
        tt.node = c === S ? S.node : c.node;
        const dau = c === S ? !!(window.TT && TT.bac && TT.bac() >= 0) : c.bt > 0;
        if (dau && !h.ttDau && rb('ttrui', id) < CF.ttRui) {
          if (rb('ttchet', id) < CF.ttChet && window.KT && KT.choChet) { if (nc) log(`${tt.ten}, tuỳ tùng của bạn, chết vì đỡ đòn.`, 'b'); dem('tt_chet'); thoi(h, 'tt'); KT.choChet(tt, 'tuy_tung'); }
          else { tt.bt = Math.max(tt.bt || 0, 3); dem('tt_thuong'); if (nc) log(`${tt.ten}, tuỳ tùng của bạn, bị thương theo.`, 'b'); }
        }
        h.ttDau = dau;
      }
    }
    if (!nc && suCua(h)) h.hoc = chonHoc(h, suCua(h)).map(p => (p === S ? 'nc' : p.id));
    kinhDoanh(id, h, 'vuon');
    kinhDoanh(id, h, 'xuong'); kinhDoanh(id, h, 'tro');
    if (nc) return;   // người chơi tự quyết
    const quyetNha = (hd, a, cx, cu) => window.CN && CN.hd[hd] && !(window.CF_GD && CF_GD.cu) ? CN.xet(a, hd, Object.assign(cx, { khoa: cx.khoa + '|' + TH.idx() })).diem > 0 : cu();   // 139 G.12 bước 3: bán / nâng nhà tự cân nhắc (CN), bản cũ là xúc xắc
    for (const k in h.dong || {}) if (rb('molai', id, k) < CF.moLai) delete h.dong[k];
    const vang = chuNha(h), co = h.kho.bac + vang.reduce((a, p) => a + (p.bac || 0), 0);
    // không còn ai quê ở đây, cũng không ai đang ở: bán, nhà giữ nguyên hiện trạng
    if (vang.length && !vang.some(p => p.node === h.nut || (p.nha || p.node) === h.nut) && rb('ban', id) < CF.xsBan && quyetNha('ban_nha', vang[0], { von: NHA.von(h), co, khoa: 'b' + id }, () => true)) { ban(h, vang[0]); return; }
    if (!vang.some(p => p.node === h.nut)) return;
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2 && co >= giaNang() * CF.duXay && rb('nang', id) < CF.xsXay && quyetNha('nang_nha', vang[0], { gia: giaNang(), co, khoa: 'n' + id }, () => true) && okQ(h, 'nang', giaNang()) && tra(h, giaNang())) { h.von = NHA.von(h) + giaNang(); h.muc = 2; dem('nang_nha'); }
    // thêm phòng trọ khi khách đầy mà vẫn còn người cần chỗ: mỗi phòng thu phiTro/tháng, hoàn vốn trong hoanVon tháng
    if (h.ct.tro && chay(h, 'tro') && h.khach >= capPhong(h) && (khachCho[h.nut] || 0) > h.khach && (h.phong || 0) < CF.phongThemMax && CF.phiTro * CF.hoanVon >= CF.giaPhong
      && co >= CF.giaPhong * CF.duXay && rb('phong', id) < CF.xsPhong && okQ(h, 'xay', CF.giaPhong) && tra(h, CF.giaPhong)) { h.phong = (h.phong || 0) + 1; h.von = NHA.von(h) + CF.giaPhong; dem('them_phong'); }
    /* Xây theo lời lỗ (2026-12-17): chọn cơ sở ước lãi nhất, chỉ xây khi lãi × hoanVon tháng bù được vốn. */
    if (rb('xay', id) < CF.xsXayLai) { let best = null;
      for (const k of ['trai', 'tro', 'vuon', 'xuong']) { const them = k === 'xuong' && nX(h) > 0 && nX(h) < duXuong(h); if ((h.ct[k] && !them) || (k === 'trai' ? !window.LT : h.muc < 2)) continue;
        const gia = k === 'trai' ? LT.CF.trai : giaCT(); if (co < gia * CF.duXay) continue;
        const lai = them ? SK.luong(NPCS[h.lam]) * CF.xuongLai * canh(h, 'xuong') - thue(h, 'xuong') : Math.max(coNha(h) ? uoc(h, k, false) : 0, uoc(h, k, true) - (h.lam != null ? 0 : congTho(h))); if (lai * CF.hoanVon >= gia && (!best || lai / gia > best.r)) best = { k, gia, r: lai / gia }; }
      if (best && okQ(h, 'xay_' + best.k, best.gia) && tra(h, best.gia)) { h.von = NHA.von(h) + best.gia; h.ct[best.k] = best.k === 'xuong' ? nX(h) + 1 : 1; dem('xay_' + best.k); if (best.k === 'xuong' && nX(h) > 1) dem('xuong_them'); } }
    if (h.muc >= 2 && !h.ct.gac && co >= giaCT() * CF.duXay && rb('gac', id) < CF.xsXay && okQ(h, 'gac', giaCT()) && tra(h, giaCT())) { h.von = NHA.von(h) + giaCT(); h.ct.gac = 1; dem('xay_gac'); }
    /* NPC cân lợi hại mỗi quý: người làm không sinh đủ công, hộ viện lâu không ai đụng tới (mà nhà không dư), nhà túng thì thôi người hầu. */
    const t = TH.idx(), du = co >= NHA.gia() * CF.duXay, biHai = h.biHai != null && t - h.biHai < CF.haiNho;
    const lau = k => h[k] != null && t - ((h.tThue || {})[k] || 0) >= CF.xetSau;
    if (t % 3 === 0) {
      // người làm chỉ bị xét sau khi qua trọn lứa dài nhất đang trồng (cây lâu năm không bị cắt giữa chừng)
      const ky = Math.max(CF.xetSau, h.nong && window.LT ? LT.CF.nha[h.nong.mon].thang + 3 : 0, ...(h.o || []).map(o => (o && window.VUON && window.TN && TN.nl[o.id] ? VUON.CF.tg[TN.nl[o.id].d] + 3 : 0)));
      if (h.lam != null && t - ((h.tThue || {}).lam || 0) >= ky) { if ((h.thuKy || 0) < luong(NPCS[h.lam], 'lam') * ky * CF.duCong) sa(h, 'lam'); else h.tThue.lam = t; h.thuKy = 0; }
      if (lau('vien') && !biHai && !du) sa(h, 'vien');
      for (const k of HAU) if (lau(k) && (co < NHA.gia() || giaHau(h, hauCua(h)) - giaHau(h, hauCua(h).filter(p => p !== NPCS[h[k]])) < luong(NPCS[h[k]], k))) { sa(h, k); break; }
      if (lau('tt') && (co < NHA.gia() || giaTT(h, NPCS[h.tt]) < luong(NPCS[h.tt], 'tt'))) sa(h, 'tt');
      if (lau('su') && (co < NHA.gia() || giaSu(h, NPCS[h.su]) < luong(NPCS[h.su], 'su'))) sa(h, 'su');
    }
    const nen = k => !(h.choT && h.choT[k] > t);
    if (rb('tim', id) < CF.xsThue || (window.TBANG && TBANG.co(id))) { if (h.lam == null && h.nc !== 'lam' && nen('lam') && loiTho(h) > congTho(h)) thueNguoi(id, h, 'lam', (p, m) => loiTho(h) > luong(p, 'lam', m)); else if (h.vien == null && nen('vien') && (biHai || du)) thueNguoi(id, h, 'vien'); else { const k = HAU.find(z => h[z] == null); if (du && coHau(h).length + (h.nc === 'hau' ? 1 : 0) < soHau(h) && nen(k) && thueNguoi(id, h, k, (p, m) => giaHau(h, hauCua(h).concat(p)) - giaHau(h, hauCua(h)) + giaRieng(h) >= luong(p, k, m))) return; if (du && h.tt == null && nen('tt') && thueNguoi(id, h, 'tt', (p, m) => giaTT(h, p) >= luong(p, 'tt', m))) return; if (du && h.su == null && nen('su')) thueNguoi(id, h, 'su', (p, m) => giaSu(h, p) >= luong(p, 'su', m)); } }
  };
  // bán nhà: nhận banLai (75%) vốn, nhà thành bỏ trống và giữ nguyên
  const ban = (h, nguoiNhan) => {
    const g = Math.round(NHA.von(h) * NHA.CF.banLai), id = Object.keys(ds()).find(k => ds()[k] === h);
    for (const k of ['lam', 'vien', ...HAU, 'su', 'tt']) if (h[k] != null && !sa(h, k)) thoi(h, k);
    const bac = h.kho.bac; h.kho.bac = 0;
    h.ds.forEach(i => { const p = nguoi(i); if (p && p.nhaO === id) delete p.nhaO; });
    nguoiNhan.bac = (nguoiNhan.bac || 0) + g + bac; NHA.trongNha(h); dem('ban_nha'); return g;
  };
  /* Chỗ ngủ tháng này: nhà mình > tá túc người thân > nhà trọ (rẻ) / khách điếm > ngủ ngoài. Ghi p.oDau. */
  let khachCho = {}, hetPhong = null;
  const choNgu = () => {
    khachCho = {}; if (window.THI) THI.dauNgu();
    const tro = {}; for (const h of Object.values(ds())) { h.khachCu = h.khach || 0; h.khach = 0; h.rieng = []; if (h.ds.length && h.ct && h.ct.tro && chay(h, 'tro') && (NPCS[h.lam] || chuNha(h).some(p => p.node === h.nut))) (tro[h.nut] = tro[h.nut] || []).push(h); }
    const chuTai = window.DEN && DEN.chuTai ? DEN.chuTai() : {};   // B7d: chủ mở cửa theo nút (nha_den.js)
    const coNha = (p, node) => { const h = p.nhaO && ds()[p.nhaO]; return h && h.nut === node; };
    for (const p of NPCS) {
      if (!song(p)) continue;
      if (coNha(p, p.node)) p.oDau = 'nha';
      else if ((p.dl != null || p.gd || p.ho) && GD.than(p).some(z => !z.q.chet && coNha(z.q, p.node))) p.oDau = 'ke';
      else if (window.DEN && DEN.oNho && DEN.oNho(p, chuTai)) p.oDau = 'nho';   // B7d: ở nhờ người mời (hết hạn / chủ bực / hết lương thì đi)
      else {
        khachCho[p.node] = (khachCho[p.node] || 0) + 1;
        const h = (tro[p.node] || []).find(x => x.khach < capPhong(x));
        if (h && (p.bac || 0) >= CF.phiTro * CF.duXay) {   // tiền phòng vào sổ nhà trọ qua kinhDoanh
          // phòng riêng có hầu: trọ có hầu đang làm thì khách chọn nếu phần hầu chia cho mình (giảm hao tinh lực, quy ra bạc) đáng hơn tiền phòng thêm
          const hc = hauCua(h), x1 = hc.length ? phan(hc, coMat(h).concat([{}])) : 0;
          if (x1 > 0 && (p.bac || 0) >= CF.phiRieng * CF.duXay && x1 * SK.luong(p) * CF.giaTu >= CF.phiRieng - CF.phiTro) { p.bac -= CF.phiRieng; h.khach++; h.rieng.push(p.id); p.troH = Object.keys(ds()).find(k => ds()[k] === h); p.oDau = 'rieng'; dem('o_tro_rieng'); }
          else { p.bac -= CF.phiTro; h.khach++; p.oDau = 'tro'; dem('o_tro'); }
        }
        else if ((p.bac || 0) >= CF.phiDiem * CF.duXay && window.THI && (hetPhong = THI.ngu(p, CF.phiDiem))) p.oDau = hetPhong;   // quán hết phòng: tinh_hinh.js
        else if ((p.bac || 0) >= CF.phiDiem * CF.duXay) { p.bac -= CF.phiDiem; (S.quy || (S.quy = {}))[p.node] = (S.quy[p.node] || 0) + CF.phiDiem; p.oDau = 'diem'; dem('o_diem'); }
        else { p.oDau = 'ngoai'; dem('o_ngoai'); if (rb('tm', p.id) < CF.tmNgoai) p.tm = Math.min(3, (p.tm || 0) + 1); }
      }
    }
  };
  if (window.NHQ && NHQ.buoi) { const b0 = NHQ.buoi; NHQ.buoi = p => b0(p) * (CF.tu[p.oDau] || 1); }
  NHA.thang2 = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.nhaT === t) return; S.gd.nhaT = t;
    choNgu();
    if (window.TBANG) TBANG.thang();
    for (const [id, h] of Object.entries(ds())) motNha(id, h);
    luongNC();
    NHA.tromNC();
    for (const p of NPCS) if (p.gdinh != null && p.gdinh !== 'dat' && !ds()[p.gdinh]) delete p.gdinh;   // nhà không còn
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { NHA.thang2(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  /* Gia đinh (chốt 2026-12-17): ai đi làm (NPC hay người chơi) cũng mất matDinh tinh lực của mình. Người hầu trả phần đó cho cả nhà: ai cũng tăng cùng một
     tỉ lệ = tổng tinh lực người hầu bỏ ra / tổng tinh lực cả nhà, trần hauTran. Gia sư: suPct tu luyện cho tối đa suHoc người được gán (phải thấp nấc hơn). */
  const T = p => 1;   // tinh lực tháng bằng nhau cho mọi người (24 giờ): mỗi người một phần như nhau
  // người hầu chỉ đỡ việc khi THỰC SỰ làm: NPC không bị thương; người chơi đã bấm «Làm việc» tháng này (−matDinh tinh lực một lần)
  // cờ «làm việc» chốt MỘT lần đầu tháng (lần hỏi đầu tiên trong tháng, sau khi thương đã trừ): hầu bị thương đầu tháng thì cả tháng không làm (không đỡ việc, không công),
  // khỏi giữa tháng cũng tính từ tháng sau; bị thương giữa tháng vẫn làm hết tháng. Người chơi: chủ động bấm «Làm việc» (không làm được khi bị thương).
  const dauNC = () => !!(window.TT && TT.bac && TT.bac() >= 0);
  const lamViec = p => { if (p === S) return !!(S.lamThue && S.lamThue.th === TH.idx()); const t = TH.idx(); if (p.lvTh !== t) { p.lvTh = t; p.lv = !(p.bt > 0); } return p.lv; };
  const chon = (p, tag, boi) => { if (window.CNG && !(window.CF_GD && CF_GD.cu)) { const cx = CNG.chon(p, tag, boi); if (cx !== undefined) return cx; } let n = 0; const w = Object.assign({ gd_nen: 1 }, p.tag_w || {}); return CHON.chon({ ds: Object.keys(boi), w, x: {}, ct: CHON.CT, boi, r: () => rb('hau', p.id, tag, n++) }); };
  const chuNPC = h => { const i = h.ds.find(z => z !== 'nc' && song(NPCS[z])); return i == null ? null : NPCS[i]; };
  const bond = (a, b, da, dh) => { if (!window.QH || !a || !b) return; const o = QH.cap(a, b); o.a = Math.max(0, Math.min(100, o.a + (da || 0))); o.h = Math.max(0, Math.min(100, o.h + (dh || 0))); };
  const tangHc = (p, d) => { p.hc = (p.hc || 0) + d; };
  // người hầu bị thương đầu tháng: chủ NPC tự chọn (an ủi + trả đủ / cho nghỉ không công / quát); chủ là người chơi thì hầu xin nghỉ, người chơi chọn mức trả
  const giaiXin = (h, k, mode) => {
    const x = h.xin && h.xin[k]; if (!x) return true; const p = NPCS[h[k]]; if (!p || p.id !== x.id) { delete h.xin[k]; return true; }
    const l = luong(p, k), so = mode === 'du' ? l : mode === 'nua' ? Math.round(l / 2) : 0;
    if (so && !tra(h, so)) { log('Không đủ bạc trả công.', 'b'); return false; }
    delete h.xin[k]; p.bac = (p.bac || 0) + so; tangHc(p, mode === 'du' ? 4 : mode === 'nua' ? 1 : -3); dem('hau_thuong_' + mode);
    log(`${p.ten} dưỡng thương: ${so ? `bạn trả ${so} bạc` : 'bạn không trả công'}.`, 'm'); return true;
  };
  const hauThuong = (id, h, k, p, nc) => {
    if (nc) { const x = h.xin || (h.xin = {}); if (!x[k]) { x[k] = { id: p.id, t: TH.idx() }; log(`${p.ten} (người hầu) bị thương, xin nghỉ dưỡng thương — xem bảng nhà để trả công.`, 'b'); } return; }
    const chu = chuNPC(h); if (!chu) return;
    const l = luong(p, k), c = chon(chu, 'hth' + p.id, { gd_an_ui_hau: 1, gd_cho_hau_nghi: 0.8, gd_quat_hau: 0.4 });
    if (c === 'gd_an_ui_hau' && tra(h, l)) { p.bac = (p.bac || 0) + l; bond(p, chu, 10, 0); dem('hau_an_ui', l); }
    else if (c === 'gd_quat_hau') { bond(p, chu, -8, 8); dem('hau_bi_quat'); const o = QH.cap(p, chu); if (o.h >= 60) { thoi(h, k); dem('nghi_viec'); } }
    else { bond(p, chu, -3, 0); dem('hau_nghi_khong_cong'); }
  };
  const oNha = (p, h) => (p === S ? S.node : p.node) === h.nut;
  const hauCua = h => HAU.map(k => NPCS[h[k]]).filter(p => song(p) && p.node === h.nut && lamViec(p)).concat(h.nc === 'hau' && S.node === h.nut && lamViec(S) ? [S] : []);
  const coMat = h => chuNha(h).filter(p => oNha(p, h)).concat(window.DEN && DEN.khachNho ? DEN.khachNho(h) : [], (h.rieng || []).map(i => NPCS[i]).filter(q => song(q) && q.node === h.nut), (h.rieng || []).includes('nc') && S.node === h.nut ? [S] : []);   // B7h: khách ở nhờ cũng chia phần hầu   // ai rời nút thì không hưởng và không tính vào mẫu số
  const phan = (ds_, nha_) => (nha_.length ? Math.min(CF.hauTran, CF.matDinh * ds_.reduce((a, p) => a + T(p), 0) / nha_.reduce((a, p) => a + T(p), 0)) : 0);
  const phanHau = h => (h ? phan(hauCua(h), coMat(h)) : 0);
  // tuỳ tùng: theo một người được gán, đi đâu cũng theo; đang bị thương thì không đỡ được gì
  const ttCua = h => (h && song(NPCS[h.tt]) ? NPCS[h.tt] : null);
  const chuTT = h => (h && h.ttChu != null && h.ds.includes(h.ttChu) ? nguoi(h.ttChu) : null);
  const phanTT = (chu_, tt) => (chu_ && tt && !(tt.bt > 0) ? Math.min(CF.hauTran, CF.matDinh * T(tt) / T(chu_)) : 0);
  // phần tinh lực được thêm của một người trong nhà (hầu + tuỳ tùng, chung một trần)
  const them = p => {
    let h = p === S ? S.nhaO && ds()[S.nhaO] : p.nhaO && ds()[p.nhaO]; if (p !== S && p.oDau === 'nho' && window.DEN && DEN.nhaChu) h = DEN.nhaChu(p) || h; if (p !== S && p.oDau === 'rieng' && p.troH != null && ds()[p.troH]) h = ds()[p.troH]; if (p === S && S.troThue && S.troThue.rieng && S.troThue.t === TH.idx() && ds()[S.troThue.nha] && ds()[S.troThue.nha].nut === S.node) h = ds()[S.troThue.nha];   // người chơi thuê phòng riêng có hầu tháng này
    if (!h) return 0;
    return Math.min(CF.hauTran, (oNha(p, h) ? phanHau(h) : 0) + (chuTT(h) === p ? phanTT(p, ttCua(h)) : 0));
  };
  const suCua = h => (h && song(NPCS[h.su]) ? NPCS[h.su] : null);
  const hocCua = (h, su) => { su = su || suCua(h); return su ? (h.hoc || []).filter(i => h.ds.includes(i)).map(nguoi).filter(p => (p.nac || 0) < (su.nac || 1)).slice(0, CF.suHoc) : []; };
  const chonHoc = (h, su) => chuNha(h).filter(p => (p.nac || 0) < (su.nac || 1)).sort((a, b) => (b.nac || 0) - (a.nac || 0)).slice(0, CF.suHoc);
  // giá trị một tháng tính ra bạc: tỉ lệ tu thêm × thu nhập của người được hưởng (NPC xét lúc người hầu ở nhà)
  const giaHau = (h, ds_) => { const n = coMat(h), x = phan(ds_, n); return n.filter(p => chuNha(h).includes(p)).reduce((a, p) => a + x * SK.luong(p) * CF.giaTu, 0); };
  // B7h: thêm k khách ở nhờ thì chủ mất bao nhiêu (bạc/tháng, do phần hầu loãng đi) và mỗi khách được tỉ lệ bao nhiêu
  NHA.hauNho = (h, k) => { const hc = hauCua(h), n = coMat(h), x0 = phan(hc, n), x1 = phan(hc, n.concat(Array.from({ length: k || 1 }, () => ({})))); return { mat: n.reduce((a, p) => a + (x0 - x1) * SK.luong(p) * CF.giaTu, 0), loi: x1 }; };
  // nhà trọ chưa có hầu: hầu đầu tiên mở được phòng riêng → thu thêm (ước theo số khách tháng trước, tối đa phongMuc, pRieng khách chọn riêng)
  const giaRieng = h => (h.ct && h.ct.tro && chay(h, 'tro') && !hauCua(h).length ? Math.min(h.khachCu || 0, capPhong(h)) * CF.pRieng * (CF.phiRieng - CF.phiTro) : 0);
  NHA.giaRieng = giaRieng;
  const giaSu = (h, su) => chonHoc(h, su).reduce((a, p) => a + CF.suPct * SK.luong(p) * CF.giaTu, 0);
  const chonTT = h => chuNha(h).filter(p => p !== S).sort((a, b) => (b.nac || 0) - (a.nac || 0))[0];
  const giaTT = (h, tt) => { const c = chuTT(h) || chonTT(h); return c ? phanTT(c, tt) * SK.luong(c) * CF.giaTu : 0; };
  const heNha = () => S.nhaO && ds()[S.nhaO];
  const heSu = p => { const h = p.nhaO && ds()[p.nhaO]; return h && hocCua(h).includes(p) ? 1 + CF.suPct : 1; };
  const heTu = () => 1 + them(S);   // hầu / tuỳ tùng làm hao mỗi việc còn 1/(1+phần) = F/(F+H); làm việc cho nhà khác là một lần trừ tinh lực (nút «Làm việc»)
  // chỗ ngủ của người chơi tháng này: 'nha' (nhà mình ở nút này), 'tro' / 'rieng' (đã thuê), không thì 'ngoai'
  const choNC = () => { if (window.GCH && window.DIO && DIO.ngoai() && (S.o.gd || S.o.ngu === TH.idx())) return 'ngoai';   /* 4.3: đã ngủ ngoài đường từ đầu tháng */ const h = S.nhaO && ds()[S.nhaO]; if (h && h.nut === S.node) return 'nha'; const r = S.troThue, z = r && r.t === TH.idx() && ds()[r.nha]; return z && z.nut === S.node ? (r.rieng ? 'rieng' : 'tro') : 'ngoai'; };
  NHA.choNC = choNC;
  NHA.heTam = () => 1 / heTu() * (choNC() === 'ngoai' ? CF.haoNgoai : 1);
  if (window.NHQ && NHQ.buoi) { const b0 = NHQ.buoi; NHQ.buoi = p => b0(p) * heSu(p); }   // gia sư
  /* NPC cũng có 24 giờ tinh lực/tháng (nhu_cau.js): đi làm gia đinh thì còn 70 %, được người hầu / tuỳ tùng đỡ thì nhiều giờ hơn → làm được nhiều việc hơn. */
  // NPC: trục tháng luôn 24 giờ như mọi người; hầu / tuỳ tùng làm MỖI VIỆC tốn ít giờ hơn, gia đinh đang làm việc tốn nhiều hơn (nhu_cau.js nhân thời lượng đoạn với NKH.hao)
  NHA.hao = p => (p.gdinh != null && lamViec(p) ? 1 / (1 - CF.matDinh) : 1) / (1 + them(p)) * (p.oDau === 'ngoai' ? CF.haoNgoai : 1);   // không có chỗ ngủ: hao tinh lực thêm 10 %
  if (window.NKH) NKH.hao = NHA.hao;
  // tuỳ tùng đứng cùng nút với chủ
  const theoChu = () => { for (const h of Object.values(ds())) { const tt = ttCua(h), c = chuTT(h); if (tt && c) tt.node = c === S ? S.node : c.node; } };
  if (window.ngayQua) { const n0 = window.ngayQua; window.ngayQua = function () { const r = n0.apply(this, arguments); theoChu(); return r; }; }
  if (TH.chi) { const c0 = TH.chi; TH.chi = h => c0(h) * NHA.heTam(); }
  if (TH.chuyenTam) { const c1 = TH.chuyenTam; TH.chuyenTam = ai => c1(ai) * (ai === S ? heTu() : 1); }
  if (window.DP && DP.cong) { const d0 = DP.cong; DP.cong = function (buoi) { return d0.call(this, buoi * heSu(S)); }; }
  // người chơi đi làm gia đinh cho nhà khác: nhận công hằng tháng
  const thoiLam = ly => { const v = S.lamThue; if (!v) return; const h = ds()[v.nha]; if (h) delete h.nc; delete S.lamThue; if (ly) log(ly, 'm'); };
  const luongNC = () => {
    const v = S.lamThue; if (!v) return; const h = ds()[v.nha];
    if (!h || !chuNha(h).length || h.nc !== v.k) return thoiLam('Nhà bạn đang làm không còn thuê nữa.');
    const l = luong(S, v.k), t = TH.idx(), chu = chuNPC(h);
    if (dauNC()) {   // bị thương đầu tháng: chủ tự chọn an ủi + trả đủ / cho nghỉ không công / quát
      const c = chu ? chon(chu, 'nc' + t, { gd_an_ui_hau: 1, gd_cho_hau_nghi: 0.8, gd_quat_hau: 0.4 }) : 'gd_cho_hau_nghi';
      if (c === 'gd_an_ui_hau' && tra(h, l)) { S.bac += l; dem('nc_cong', l); tangHc(chu, 3); log(`${chu.ten} đến thăm bạn bị thương, an ủi và vẫn trả đủ ${l} bạc công.`, 'm'); }
      else if (c === 'gd_quat_hau') { tangHc(chu, -5); log(`${chu.ten} quát bạn bị thương mà chẳng làm được gì, tháng này không có công.`, 'b'); }
      else log(`${chu ? chu.ten : 'Chủ nhà'} cho bạn nghỉ dưỡng thương, tháng này không có công.`, 'm');
      return;
    }
    if (v.th !== t - 1 && v.t0 !== t - 1) return log('Tháng trước bạn không làm việc cho nhà, nên không có công.', 'b');   // chưa bấm «Làm việc» thì không đỡ việc, không công
    if (!tra(h, l)) return thoiLam('Chủ nhà không trả nổi công, bạn nghỉ việc.'); S.bac += l; dem('nc_cong', l);
  };
  // ---------- trộm và ám sát ở nhà (xa_hoi.js) ----------
  // xác suất hộ viện chặn được: kẻ kém từ soPhuc nấc thì không dám; có phòng gác thì thêm
  const xsChan = (g, nac, h) => ((g.nac || 1) - (nac || 1) >= CF.soPhuc ? 1 : Math.min(0.95, ((g.nac || 1) >= (nac || 1) ? CF.hvTrung : CF.hvYeu) + (h.ct && h.ct.gac ? CF.gacThem : 0)));
  // nhà của B ở đúng nút đang xảy ra chuyện
  const nhaTai = (B, node) => { const h = B && B.nhaO && ds()[B.nhaO]; return h && h.nut === node ? h : null; };
  // số bạc mang bên người (trộm ngoài đường chỉ lấy trong phần này)
  NHA.mang = (B, node) => (nhaTai(B, node) ? Math.min(B.bac || 0, SK.luong(B) * CF.mangThang) : B.bac || 0);
  // mức thèm muốn theo của cải: 1 (thường) tới giauMax (giàu gấp giauMoc tháng lương trở lên)
  NHA.giau = p => Math.max(1, Math.min(CF.giauMax, (p.bac || 0) / (SK.luong(p) * CF.giauMoc)));
  // sức theo chỉ số (xa_hoi.js); kẻ không rõ mặt thì chỉ có nấc
  const sucNg = p => (window.XH && XH.sm && p && NPCS[p.id] === p ? XH.sm(p) : window.NV ? NV.boi((p && p.nac) || 1) : (p && p.nac) || 1);
  // có sự cố ở nhà: người cùng nút nghe thấy, người trong nhà và họ hàng được báo
  const baoTin = (h, node, t) => {
    const biet = new Set(h.ds.filter(i => i !== 'nc'));
    if (window.GD) for (const i of [...biet]) { const q = NPCS[i]; if (q) GD.than(q).forEach(x => { if (x.q && x.q.id != null && !x.q.chet && x.q.id !== 'nc') biet.add(x.q.id); }); }
    if (!window.TL) { if (h.ds.includes('nc')) log(t, 'b'); return; }
    const id = TL.tao({ t, node, nong: 0.3, loai: 'su_co', biet: [...biet] });
    const cuaNC = h.ds.includes('nc') || (window.GD && GD.than(S).some(x => x.q && h.ds.includes(x.q.id)));
    if (cuaNC && node !== S.node) TL.nghe(id, 'quen');
  };
  /* Hộ viện đã thấy kẻ A: kém hẳn thì kẻ đó tự lui; không thì hộ viện cân sức, thấy quá yếu thế thì bỏ việc, còn lại thì đánh. Trả true nếu nhà được giữ. */
  const doiDau = (h, g, A, node) => {
    const ai = A.ten || 'một kẻ lạ', nha_ = h.ds.includes('nc') ? 'nhà bạn' : `nhà ${(NPCS[h.ds[0]] || {}).ten || '?'}`;
    if ((g.nac || 1) - (A.nac || 1) >= CF.soPhuc) { baoTin(h, node, `${g.ten}, hộ viện ${nha_}, chặn cửa; ${ai} biết không địch nổi, lui mất.`); return true; }
    const w = g.tag_w || {}, sg = sucNg(g), sa_ = sucNg(A);
    if (sg / Math.max(1, sa_) < CF.boViec.nguong - CF.boViec.gan * Math.max(w.hieu_thang || 0, w.trong_nghia || 0, w.chinh_truc || 0)) {
      thoi(h, 'vien'); (h.choT || (h.choT = {})).vien = TH.idx() + CF.choThue; dem('vien_bo'); baoTin(h, node, `${g.ten} thấy ${ai} quá mạnh, bỏ luôn việc hộ viện ở ${nha_}.`); return false;
    }
    if (window.ATG && NPCS[A.id] === A ? rb('vd1', g.id, A.id) < ATG.p(g, A) : sg * (0.6 + 0.8 * rb('vd1', g.id, A.id || ai)) > sa_ * (0.6 + 0.8 * rb('vd2', A.id || ai, g.id))) {
      if (NPCS[A.id] === A) A.bt = Math.max(A.bt || 0, 3); dem('vien_thang'); baoTin(h, node, `${g.ten}, hộ viện ${nha_}, đánh lui ${ai}.`); return true; }
    g.bt = Math.max(g.bt || 0, 3); dem('vien_thua'); baoTin(h, node, `${g.ten} giao đấu với ${ai} ở ${nha_} và bị đánh bại.`); return false;
  };
  // kẻ A lẻn vào nhà B? Trả về hộ viện nếu hộ viện phát hiện và giữ được nhà
  NHA.chan = (A, B, node) => {
    const h = nhaTai(B, node); if (!h) return null; h.biHai = TH.idx();
    const g = NPCS[h.vien]; if (!song(g) || g === A || g.node !== node) return null;
    if ((g.nac || 1) - (A.nac || 1) < CF.soPhuc && rb('chan', A.id, B.id) >= xsChan(g, A.nac, h)) return null;   // lẻn lọt
    dem('vien_chan'); return doiDau(h, g, A, node) ? g : null;
  };

  // ---------- người chơi ----------
  const vienNC = () => { const h = S.nhaO && ds()[S.nhaO]; if (!h || h.nut !== S.node) return null; h.biHai = TH.idx(); const g = NPCS[h.vien]; return song(g) && g.node === S.node ? g : null; };
  // kẻ tới tận cửa gây sự: hộ viện luôn báo cho chủ, rồi đánh hoặc bỏ việc (ho_ve.js gọi)
  NHA.vienDo = (ten, nac) => {
    const g = vienNC(); if (!g) return false;
    log(`${g.ten} báo: ${ten} đang đòi vào nhà.`, 'm');
    const ok = doiDau(ds()[S.nhaO], g, { ten, nac }, S.node); if (ok) dem('vien_do_nc'); return ok;
  };
  NHA.tromNC = () => {
    const cho = choNC(), kin = cho === 'ngoai' ? CF.tromNgoaiX : cho === 'nha' ? CF.tromDotNhap : CF.tromDotNhap;   // ngủ ngoài dễ bị nhắm; có chỗ ngủ thì kẻ trộm phải chủ động đột nhập
    if (!S.hero || S.chet || (S.bac || 0) < SK.luong(S) * 2 || rb('trom_nc') >= CF.trom.xs * NHA.giau(S) * kin) return;
    const ke = NPCS.filter(p => song(p) && p.node === S.node && p.gdinh == null && Math.max((p.tag_w || {}).tham || 0, (p.tag_w || {}).am_hiem || 0) >= CF.trom.tag && (p.bac || 0) < SK.luong(p) * CF.tung);
    if (!ke.length) return; const A = ke[Math.floor(rb('trom_ai') * ke.length)];
    const g = NHA.chan(A, { id: 'nc', nhaO: S.nhaO, nac: S.nac }, S.node);
    if (g) { log(`${g.ten} bắt được ${A.ten} lẻn vào nhà bạn trộm.`, 'g'); if (window.XH && XH.bat) XH.bat(A, 'trom', S.node, 2); return; }
    if (rb('trom_duoc') >= Math.max(0.15, Math.min(0.85, 0.55 + 0.1 * ((A.nac || 0) - (S.nac || 0)) + (cho === 'ngoai' ? CF.tromNgoai : -(cho === 'nha' ? CF.khoNha : CF.khoTro))))) { log(`Bạn bắt gặp ${A.ten} đang thò tay vào hành lý; kẻ đó bỏ chạy.`, 'm'); return; }
    const so = Math.round(NHA.mang(S, S.node) * CF.trom.lay); if (so <= 0) return; S.bac -= so; A.bac = (A.bac || 0) + so; dem('nc_mat', so);
    log(`Bạn mất ${so} bạc${rb('trom_biet') < 0.4 ? `, nhìn dáng thì là ${A.ten}` : ', không rõ kẻ nào lấy'}.`, 'b');
  };
  const nha = () => S.nhaO && ds()[S.nhaO];
  const l0 = NHA.lam;
  NHA.lam = lenh => {
    const [k, x] = lenh.split(':'), h = nha();
    if (!['nang', 'xay', 'thue', 'thoi', 'ban', 'mo', 'hoc', 'ttchu', 'xin_lam', 'xin_hau', 'nghilam', 'lamviec', 'xin_du', 'xin_nua', 'xin_khong', 'thue_tro', 'thue_rieng'].includes(k)) return l0(lenh);
    if (k === 'thue_tro' || k === 'thue_rieng') { const z = ds()[x], rg = k === 'thue_rieng', phi = rg ? CF.phiRieng : CF.phiTro, t = TH.idx(); if (!z || !troMo(z)) return;
      if (S.troThue && S.troThue.t === t) return log('Tháng này bạn đã thuê phòng rồi.', 'b');
      if (rg && !hauCua(z).length) return log('Nhà trọ này chưa có hầu làm việc, chưa có phòng riêng.', 'b');
      if (S.bac < phi) return log(`Không đủ bạc thuê phòng (${phi}).`, 'b');
      S.bac -= phi; z.kho.bac += phi; z.khach = (z.khach || 0) + 1; if (rg) (z.rieng || (z.rieng = [])).push('nc'); S.troThue = { nha: x, t, rieng: rg }; dem(rg ? 'nc_tro_rieng' : 'nc_tro');
      log(`Bạn thuê ${rg ? 'phòng riêng có hầu' : 'phòng trọ'} tháng này (−${phi} bạc)${rg ? `: bớt ${Math.round((1 - 1 / (1 + them(S))) * 100)}% hao tinh lực` : ''}.`, 'm'); if (typeof render === 'function') render(); return; }
    if (k === 'lamviec') { if (!S.lamThue || S.lamThue.th === TH.idx()) return; if (window.THUE && THUE.daLam()) return log(LOI.t('thue.khoa.da_lam') + '.', 'b'); if (dauNC()) return log('Bạn đang bị thương, không làm việc được.', 'b'); const c = Math.round(CF.matDinh * mx('tam_luc')); if (S.tam < c) return log('Không đủ tinh lực để làm việc tháng này.', 'b'); S.tam -= c; S.lamThue.th = TH.idx(); log(`Bạn làm việc cho nhà (−${c} tinh lực).`, 'm'); if (typeof render === 'function') render(); return; }
    if (['xin_du', 'xin_nua', 'xin_khong'].includes(k) && h) { if (giaiXin(h, x, k.slice(4)) && typeof render === 'function') render(); return; }
    if (k === 'nghilam') { thoiLam('Bạn xin nghỉ việc.'); if (typeof render === 'function') render(); return; }
    if (k === 'xin_lam' || k === 'xin_hau') { const z = ds()[x], v = k.slice(4); if (!z || S.lamThue || z.nut !== S.node || z.nc) return; z.nc = v; S.lamThue = { nha: x, k: v, t0: TH.idx() }; log(`Bạn nhận ${v === 'lam' ? 'trông vườn' : 'làm người hầu'} cho nhà ${(NPCS[z.ds[0]] || {}).ten || '?'}: công ${luong(S, v)} bạc/tháng, tinh lực còn ${Math.round((1 - CF.matDinh) * 100)}%.`, 'm'); if (typeof render === 'function') render(); return; }
    if (!h) return; h.ct || (h.ct = {});
    if (k === 'ttchu') { h.ttChu = x === 'nc' ? 'nc' : +x; theoChu(); if (typeof render === 'function') render(); return; }
    if (k === 'hoc') { const i = x === 'nc' ? 'nc' : +x, a = h.hoc || (h.hoc = []), j = a.indexOf(i); if (j >= 0) a.splice(j, 1); else if (a.length < CF.suHoc) a.push(i); if (typeof render === 'function') render(); return; }
    if (k === 'thoi') { if (!sa(h, x)) return log('Không đủ bạc trả lương tháng này, chưa cho nghỉ được.', 'b'); log('Trả đủ lương tháng rồi cho nghỉ.', 'm'); }
    else if (k === 'mo') { if (h.dong) delete h.dong[x]; if (h.lo) h.lo[x] = 0; }
    else if (k === 'ban') {   // bán được từ xa (qua nha môn / người môi giới): nhận 75% vốn
      const cu = S.nha, g = ban(h, S); S.nha = '_ban';
      if (cu && DATA.dia_diem[cu]) { const l = DATA.dia_diem[cu].dia_diem, i = l.findIndex(d => d.id === 'nha_rieng'); if (i >= 0) l.splice(i, 1); }
      log(`Bạn bán căn nhà, nhận lại ${g} bạc cùng bạc trong kho.`, 'm'); }
    else if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b');
    else if (k === 'nang') { if (h.muc >= 2 || NHA.gioiHan(h.nut)[1] < 2 || S.bac < giaNang()) return log('Chưa nâng được nhà.', 'b'); S.bac -= giaNang(); h.von = NHA.von(h) + giaNang(); h.muc = 2; log(`Nâng nhà lên mức 2 (−${giaNang()} bạc).`, 'm'); }
    else if (k === 'xay') { if (h.muc < 2 || (h.ct[x] && !(x === 'xuong' && nX(h) < duXuong(h))) || S.bac < giaCT()) return log('Chưa xây được.', 'b'); S.bac -= giaCT(); h.von = NHA.von(h) + giaCT(); h.ct[x] = x === 'xuong' ? nX(h) + 1 : 1; log(`Xây ${TEN[x].toLowerCase()} (−${giaCT()} bạc).`, 'm'); }
    else if (k === 'thue') { if (h[x] != null || (x.startsWith('hau') ? HAU.indexOf(x) >= soHau(h) : x === 'lam' && !(h.ct.vuon || h.ct.xuong || h.ct.tro))) return; const p = thueNguoi(S.nhaO, h, x); log(p ? `${p.ten} nhận ${x === 'lam' ? 'làm công' : x === 'su' ? 'làm gia sư' : x === 'tt' ? 'làm tuỳ tùng' : x.startsWith('hau') ? 'làm người hầu' : 'làm hộ viện'} cho nhà bạn, công ${luong(p, x)} bạc mỗi tháng.` : 'Quanh đây chưa có ai cần việc này.', 'm'); }
    if (typeof render === 'function') render();
  };
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  // nhà trọ người chơi thuê được: đang chạy, có người trông (chủ / người làm) tại nút, còn phòng, bạn chưa thuê tháng này
  const troMo = z => !!(z && z.nut === S.node && z.ct && z.ct.tro && chay(z, 'tro') && z.ds.length && !z.ds.includes('nc') && (NPCS[z.lam] || chuNha(z).some(p => p.node === z.nut)) && (z.khach || 0) < capPhong(z));
  const troNC = () => {
    const t = TH.idx(); if (S.troThue && S.troThue.t === t) { const z = ds()[S.troThue.nha]; return z && z.nut === S.node ? `<div class="m" style="margin-top:6px">Bạn đang thuê ${S.troThue.rieng ? 'phòng riêng có hầu' : 'phòng trọ'} tháng này.</div>` : ''; }
    const o = [];
    for (const [id, z] of Object.entries(ds())) {
      if (!troMo(z)) continue;
      const hc = hauCua(z), x1 = hc.length ? phan(hc, coMat(z).concat([S])) : 0, gt = Math.round(x1 * SK.luong(S) * CF.giaTu), chu_ = (NPCS[z.ds[0]] || {}).ten || '?';
      o.push(nut('thue_tro:' + id, `Phòng trọ nhà ${chu_} (${CF.phiTro}/tháng · hết hao thêm ${Math.round((CF.haoNgoai - 1) * 100)}%, ít bị trộm)`));
      if (x1 > 0) o.push(nut('thue_rieng:' + id, `Phòng riêng có hầu (${CF.phiRieng}/tháng · bớt ${Math.round((1 - 1 / (1 + x1)) * 100)}% hao tinh lực, đáng ~${gt} bạc${gt >= CF.phiRieng - CF.phiTro ? '' : ' — không lời'})`));
    }
    return o.length ? `<div class="m" style="margin-top:6px">Thuê chỗ ngủ tháng này${choNC() === 'ngoai' ? ` — hiện đang ngủ ngoài: hao tinh lực +${Math.round((CF.haoNgoai - 1) * 100)}%, dễ bị trộm` : ''}</div><div class="row">${o.slice(0, 4).join('')}</div>` : '';
  };
  const m0 = NHA.html;
  const viecNC = () => {
    if (S.lamThue) { const z = ds()[S.lamThue.nha]; return `<div class="m" style="margin-top:6px">Bạn đang ${S.lamThue.k === 'lam' ? 'trông vườn' : 'làm người hầu'} cho nhà ${(z && (NPCS[z.ds[0]] || {}).ten) || '?'} (${luong(S, S.lamThue.k)} bạc/tháng). ${S.lamThue.th === TH.idx() ? 'Tháng này đã làm việc.' : dauNC() ? 'Bị thương, tháng này không làm được.' : nut('lamviec', `Làm việc tháng này (−${Math.round(CF.matDinh * 100)}% tinh lực)`)} ${S.lamThue.k === 'hau' && S.lamThue.th !== TH.idx() ? '<small>Chưa làm thì không đỡ việc cho nhà.</small>' : ''} ${nut('nghilam', 'Nghỉ việc')}</div>`; }
    const o = [];
    for (const [id, z] of Object.entries(ds())) {
      if (z.nut !== S.node || z.nc || z.ds.includes('nc') || !chuNha(z).length) continue;
      const chu_ = (NPCS[z.ds[0]] || {}).ten || '?', du = z.kho.bac + chuNha(z).reduce((a, p) => a + (p.bac || 0), 0);
      if (du < luong(S, 'lam') * 3) continue;
      if (z.ct && z.ct.vuon && z.lam == null) o.push(nut('xin_lam:' + id, `Trông vườn nhà ${chu_} (${luong(S, 'lam')}/tháng)`));
      if (coHau(z).length < soHau(z)) o.push(nut('xin_hau:' + id, `Làm người hầu nhà ${chu_} (${luong(S, 'hau')}/tháng)`));
    }
    return o.length ? `<div class="m" style="margin-top:6px">Xin làm gia đinh (mỗi tháng làm việc tốn ${Math.round(CF.matDinh * 100)}% tinh lực)</div><div class="row">${o.slice(0, 4).join('')}</div>` : '';
  };
  NHA.html = () => {
    let r = m0() + viecNC() + troNC(); const h = nha(); if (!h) return r; h.ct || (h.ct = {});
    const tai = S.node === h.nut, ten = i => (NPCS[i] ? NPCS[i].ten : '?');
    r += `<div class="m" style="margin-top:6px">Trị giá nhà ${NHA.von(h)} · Công trình: ${Object.keys(h.ct).map(k => TEN[k] + (chay(h, k) ? '' : ' (đóng cửa)')).join(', ') || 'chưa có'}</div>`;
    for (const k of ['xuong', 'tro']) if (h.ct[k]) r += `<div class="m">${TEN[k]}${k === 'xuong' && nX(h) > 1 ? ' ×' + nX(h) : ''}: thuế kinh doanh ${thue(h, k) * (k === 'xuong' ? nX(h) : 1)} bạc/tháng${k === 'tro' ? ` · ${h.khach || 0}/${capPhong(h)} phòng có khách` : ''} ${chay(h, k) ? '' : nut('mo:' + k, 'Mở lại')}</div>`;
    for (const k of ['lam', 'vien', ...HAU, 'su', 'tt']) if (h[k] != null) r += `<div class="m">${k === 'lam' ? 'Người làm' : k === 'su' ? 'Gia sư' : k === 'tt' ? 'Tuỳ tùng' : k.startsWith('hau') ? 'Người hầu' : 'Hộ viện'}: ${ten(h[k])} (${luong(NPCS[h[k]], k)} bạc/tháng) ${nut('thoi:' + k, `Cho nghỉ (trả ${luong(NPCS[h[k]], k)})`)}${HAU.includes(k) && NPCS[h[k]].lvTh === TH.idx() && !NPCS[h[k]].lv ? ' <span class="m">(bị thương, tháng này không làm)</span>' : ''}</div>${h.xin && h.xin[k] ? `<div class="row">${nut('xin_du:' + k, `Trả đủ ${luong(NPCS[h[k]], k)}`)}${nut('xin_nua:' + k, `Trả nửa ${Math.round(luong(NPCS[h[k]], k) / 2)}`)}${nut('xin_khong:' + k, 'Không trả')}</div>` : ''}`;
    if (ttCua(h)) { const c = chuTT(h); r += `<div class="m">Tuỳ tùng đi theo ${c ? (c === S ? 'bạn' : c.ten) : 'chưa ai'}${c ? ` (+${Math.round(phanTT(c, ttCua(h)) * 100)}% tinh lực)` : ''}:</div><div class="row">${chuNha(h).map(p => nut('ttchu:' + (p === S ? 'nc' : p.id), `${c === p ? '✓ ' : ''}${p === S ? 'Bạn' : p.ten}`)).join('')}</div>`; }
    if (hauCua(h).length) r += `<div class="m">Người hầu đang làm việc: người ở nhà bớt ${Math.round((1 - 1 / (1 + phanHau(h))) * 100)}% hao tinh lực${phanHau(h) >= CF.hauTran ? ' (chạm trần)' : ''}.</div>`;
    if (suCua(h)) { const su = suCua(h), day = hocCua(h); r += `<div class="m">Gia sư dạy ${day.length}/${CF.suHoc} người (+${Math.round(CF.suPct * 100)}% tu luyện):</div><div class="row">${chuNha(h).filter(p => (p.nac || 0) < (su.nac || 1)).map(p => nut('hoc:' + (p === S ? 'nc' : p.id), `${day.includes(p) ? '✓ ' : ''}${p === S ? 'Bạn' : p.ten}`)).join('') || 'không ai thấp nấc hơn gia sư'}</div>`; }
    r += `<div class="row">${nut('ban', `Bán nhà (${Math.round(NHA.von(h) * NHA.CF.banLai)})`)}</div>`;
    if (!tai) return r;
    let b = '';
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2) b += nut('nang', `Nâng nhà mức 2 (${giaNang()})`);
    if (h.muc >= 2) b += ['tro', 'vuon', 'xuong', 'gac'].filter(k => !h.ct[k] || (k === 'xuong' && nX(h) < duXuong(h))).map(k => nut('xay:' + k, `Xây ${h.ct[k] ? 'thêm ' : ''}${TEN[k].toLowerCase()} (${giaCT()})`)).join('');
    if ((h.ct.vuon || h.ct.xuong || h.ct.tro) && h.lam == null) b += nut('thue:lam', 'Thuê người làm');
    if (h.vien == null) b += nut('thue:vien', 'Thuê hộ viện');
    if (h.su == null) b += nut('thue:su', 'Thuê gia sư');
    if (h.tt == null) b += nut('thue:tt', 'Thuê tuỳ tùng');
    if (coHau(h).length < soHau(h)) b += nut('thue:' + HAU.find(k => h[k] == null), `Thuê người hầu (${coHau(h).length}/${soHau(h)})`);
    return r + (b ? `<div class="row">${b}</div>` : '');
  };
})();
