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
  const CF = NHA.CF2 = { thueKD: { vuon: { tran: 8, thanh: 12, trung_tam: 12 }, xuong: { tran: 25, thanh: 40, trung_tam: 40 }, tro: { tran: 20, thanh: 30, trung_tam: 30 } }, loThang: 3, moLai: 0.05,
    phiTro: 12, phiDiem: 20, phongMuc: 2, khachMin: 3, tu: { nha: 1.1, ke: 1, tro: 1, diem: 1, ngoai: 0.85 }, tmNgoai: 0.25, tromNgoai: 0.15, xsBan: 0.05,
    nang: 1, ct: 0.5, xetSau: 6, choThue: 12, haiNho: 12, trom: { xs: 0.05, lay: 0.3, tag: 0.35 }, luongGD: 0.34, tamTuyen: 2, mangThang: 2, vuonAn: 2, xuongLai: 1.6, luongVien: 1.5, tung: 3, duXay: 2, xsXay: 0.05, xsThue: 0.2, hvTrung: 0.85, hvYeu: 0.45, gacThem: 0.1, soPhuc: 2, hauPct: 0.15, hauToiDa: 3 };   // nang / ct = phần của giá nhà
  const TEN = { vuon: 'Vườn', xuong: 'Xưởng', gac: 'Phòng gác', tro: 'Nhà trọ' };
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
  const luong = (p, k) => Math.round(SK.luong(p) * (k === 'vien' ? CF.luongVien : CF.luongGD));   // người làm / hầu: ăn ở tại nhà, công một phần
  // trả tiền của nhà: kho trước, rồi tới người trong nhà
  const tra = (h, so) => {
    if (h.kho.bac + chuNha(h).reduce((a, p) => a + Math.max(0, p.bac || 0), 0) < so) return false;
    let con = so, x = Math.min(h.kho.bac, con); h.kho.bac -= x; con -= x;
    for (const p of chuNha(h)) { if (con <= 0) break; x = Math.min(Math.max(0, p.bac || 0), con); p.bac -= x; con -= x; }
    return true;
  };
  const thoi = (h, k) => { const p = NPCS[h[k]]; if (p) delete p.gdinh; delete h[k]; if (h.theo === k) delete h.theo; };
  const chay = (h, k) => !(h.dong && h.dong[k]);   // cơ sở kinh doanh đóng vì lỗ
  const quanhNut = n => { let o = [n], lop = [n]; for (let k = 0; k < CF.tamTuyen; k++) { lop = [...new Set(lop.flatMap(x => Object.keys(ADJ[x] || {})))].filter(x => !o.includes(x)); o = o.concat(lop); } return o; };
  /* Cho nghỉ (chốt 2026-12-17): trả đủ lương tháng đó. Không đủ tiền thì chưa cho nghỉ được. */
  const sa = (h, k) => {
    const p = NPCS[h[k]]; if (!p) { thoi(h, k); return true; }
    const l = luong(p, k); if (!tra(h, l)) return false;
    p.bac = (p.bac || 0) + l; thoi(h, k); (h.choT || (h.choT = {}))[k] = TH.idx() + CF.choThue; dem('sa_' + k); return true;
  };
  // người hầu: tối đa theo mức nhà (1–3)
  const HAU = ['hau', 'hau2', 'hau3'], soHau = h => Math.min(CF.hauToiDa, h.muc || 1), coHau = h => HAU.filter(k => h[k] != null);
  NHA.HAU = HAU;
  const thueNguoi = (id, h, k) => {
    const gan = new Set(quanhNut(h.nut));
    const o = NPCS.filter(p => song(p) && gan.has(p.node) && p.gdinh == null && !h.ds.includes(p.id) && !(window.HV && Object.values(S.hv || {}).some(c => c.id === p.id))
      && (p.bac || 0) < SK.luong(p) * CF.tung && (k === 'vien' ? (p.nac || 1) >= 3 : !p.k));
    if (!o.length) return null;
    o.sort((a, b) => (a.node === h.nut ? 0 : 1) - (b.node === h.nut ? 0 : 1) || (k === 'vien' ? (b.nac || 1) - (a.nac || 1) : (nghe(b) ? 1 : 0) - (nghe(a) ? 1 : 0)));
    const p = o[0]; h[k] = p.id; p.gdinh = id; p.node = h.nut; p.nha = h.nut; (h.tThue || (h.tThue = {}))[k] = TH.idx(); if (k === 'lam') h.thuKy = 0; dem('thue_' + k); return p;
  };
  /* Công trình một tháng. Tự dùng (vườn → kho, gác) không đóng thuế. Bán ra ngoài (xưởng, nhà trọ) đóng thuế cố định theo loại × nơi;
     lỗ liền loThang tháng thì đóng cửa. */
  const soKhach = h => h.khach || 0;
  const kinhDoanh = (id, h, k) => {
    if (!h.ct[k] || !chay(h, k)) return;
    if (k === 'vuon') { if (!h.giuKho && NPCS[h.lam] && tra(h, thue(h, k))) { (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + thue(h, k); dem('thue_kd', thue(h, k)); } return; }   /* vườn: thu theo lô ở vuon.js, không đóng vì lỗ */
    const w = NPCS[h.lam], coNguoi = w || chuNha(h).some(p => p.node === h.nut);
    let thu = 0;
    if (k === 'xuong') thu = w && (nghe(w) || chuNha(h).some(nghe)) ? Math.round(SK.luong(w) * CF.xuongLai) : 0;
    else thu = coNguoi ? soKhach(h) * CF.phiTro : 0;
    const chi = thue(h, k) + (w ? luong(w, 'lam') / Math.max(1, ['vuon', 'xuong', 'tro'].filter(x => h.ct[x] && chay(h, x)).length) : 0);
    h.kho.bac += thu; h.thuKy = (h.thuKy || 0) + thu; dem('thu_' + k, thu);
    const t = thue(h, k); if (tra(h, t)) { (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + t; dem('thue_kd', t); }
    const lo = h.lo || (h.lo = {}); lo[k] = thu < chi ? (lo[k] || 0) + 1 : 0;
    if (lo[k] >= CF.loThang) { (h.dong || (h.dong = {}))[k] = 1; lo[k] = 0; dem('dong_' + k); if (h.ds.includes('nc')) log(`${TEN[k]} nhà bạn lỗ mấy tháng liền, đành đóng cửa.`, 'b'); }
  };
  const motNha = (id, h) => {
    h.ct || (h.ct = {}); delete h.no;
    if (!h.ds.length) { for (const k of ['lam', 'vien', ...HAU]) if (h[k] != null) thoi(h, k); return; }   // nhà bỏ trống
    const nc = h.ds.includes('nc');
    for (const k of ['lam', 'vien', ...HAU]) { if (h[k] == null) continue; const p = NPCS[h[k]];
      if (!song(p) || p.gdinh !== id) { if (p && p.gdinh === id) delete p.gdinh; delete h[k]; continue; }
      if (h.kho.an > 0) h.kho.an--;   // cơm nhà
      const l = luong(p, k); if (tra(h, l)) { p.bac = (p.bac || 0) + l; dem('luong_gd', l); } else { thoi(h, k); dem('nghi_viec'); if (nc) log(`${p.ten} nghỉ việc ở nhà bạn vì không được trả công.`, 'b'); } }
    kinhDoanh(id, h, 'vuon');
    kinhDoanh(id, h, 'xuong'); kinhDoanh(id, h, 'tro');
    if (nc) return;   // người chơi tự quyết
    for (const k in h.dong || {}) if (rb('molai', id, k) < CF.moLai) delete h.dong[k];
    const vang = chuNha(h), co = h.kho.bac + vang.reduce((a, p) => a + (p.bac || 0), 0);
    // không còn ai quê ở đây, cũng không ai đang ở: bán, nhà giữ nguyên hiện trạng
    if (vang.length && !vang.some(p => p.node === h.nut || (p.nha || p.node) === h.nut) && rb('ban', id) < CF.xsBan) { ban(h, vang[0]); return; }
    if (!vang.some(p => p.node === h.nut)) return;
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2 && co >= giaNang() * CF.duXay && rb('nang', id) < CF.xsXay && tra(h, giaNang())) { h.von = NHA.von(h) + giaNang(); h.muc = 2; dem('nang_nha'); }
    else if (h.muc >= 2 && co >= giaCT() * CF.duXay && rb('xay', id) < CF.xsXay) {
      const k = !h.ct.tro && (khachCho[h.nut] || 0) >= CF.khachMin ? 'tro' : !h.ct.vuon ? 'vuon' : !h.ct.gac ? 'gac' : !h.ct.xuong && vang.some(nghe) ? 'xuong' : null;
      if (k && tra(h, giaCT())) { h.von = NHA.von(h) + giaCT(); h.ct[k] = 1; dem('xay_' + k); } }
    /* NPC cân lợi hại mỗi quý: người làm không sinh đủ công, hộ viện lâu không ai đụng tới (mà nhà không dư), nhà túng thì thôi người hầu. */
    const t = TH.idx(), du = co >= NHA.gia() * CF.duXay, biHai = h.biHai != null && t - h.biHai < CF.haiNho;
    const lau = k => h[k] != null && t - ((h.tThue || {})[k] || 0) >= CF.xetSau;
    if (t % 3 === 0) {
      if (lau('lam') && t - (h.tThue.lam || 0) >= CF.xetSau) { if ((h.thuKy || 0) < luong(NPCS[h.lam], 'lam') * CF.xetSau) sa(h, 'lam'); else h.tThue.lam = t; h.thuKy = 0; }
      if (lau('vien') && !biHai && !du) sa(h, 'vien');
      for (const k of HAU) if (lau(k) && co < NHA.gia()) { sa(h, k); break; }
    }
    const nen = k => !(h.choT && h.choT[k] > t);
    if (rb('tim', id) < CF.xsThue) { if (h.lam == null && nen('lam') && ['vuon', 'xuong', 'tro'].some(k => h.ct[k] && chay(h, k))) thueNguoi(id, h, 'lam'); else if (h.vien == null && nen('vien') && (biHai || du)) thueNguoi(id, h, 'vien'); else if (du && coHau(h).length < soHau(h)) { const k = HAU.find(z => h[z] == null); if (nen(k)) thueNguoi(id, h, k); } }
  };
  // bán nhà: nhận banLai (75%) vốn, nhà thành bỏ trống và giữ nguyên
  const ban = (h, nguoiNhan) => {
    const g = Math.round(NHA.von(h) * NHA.CF.banLai), id = Object.keys(ds()).find(k => ds()[k] === h);
    for (const k of ['lam', 'vien', ...HAU]) if (h[k] != null && !sa(h, k)) thoi(h, k);
    const bac = h.kho.bac; h.kho.bac = 0;
    h.ds.forEach(i => { const p = nguoi(i); if (p && p.nhaO === id) delete p.nhaO; });
    nguoiNhan.bac = (nguoiNhan.bac || 0) + g + bac; NHA.trongNha(h); dem('ban_nha'); return g;
  };
  /* Chỗ ngủ tháng này: nhà mình > tá túc người thân > nhà trọ (rẻ) / khách điếm > ngủ ngoài. Ghi p.oDau. */
  let khachCho = {};
  const choNgu = () => {
    khachCho = {};
    const tro = {}; for (const h of Object.values(ds())) { h.khach = 0; if (h.ds.length && h.ct && h.ct.tro && chay(h, 'tro') && (NPCS[h.lam] || chuNha(h).some(p => p.node === h.nut))) (tro[h.nut] = tro[h.nut] || []).push(h); }
    const coNha = (p, node) => { const h = p.nhaO && ds()[p.nhaO]; return h && h.nut === node; };
    for (const p of NPCS) {
      if (!song(p)) continue;
      if (coNha(p, p.node)) p.oDau = 'nha';
      else if ((p.dl != null || p.gd || p.ho) && GD.than(p).some(z => !z.q.chet && coNha(z.q, p.node))) p.oDau = 'ke';
      else {
        khachCho[p.node] = (khachCho[p.node] || 0) + 1;
        const h = (tro[p.node] || []).find(x => x.khach < x.muc * CF.phongMuc);
        if (h && (p.bac || 0) >= CF.phiTro * CF.duXay) { p.bac -= CF.phiTro; h.khach++; p.oDau = 'tro'; dem('o_tro'); }   // tiền phòng vào sổ nhà trọ qua kinhDoanh
        else if ((p.bac || 0) >= CF.phiDiem * CF.duXay) { p.bac -= CF.phiDiem; (S.quy || (S.quy = {}))[p.node] = (S.quy[p.node] || 0) + CF.phiDiem; p.oDau = 'diem'; dem('o_diem'); }
        else { p.oDau = 'ngoai'; dem('o_ngoai'); if (rb('tm', p.id) < CF.tmNgoai) p.tm = Math.min(3, (p.tm || 0) + 1); }
      }
    }
  };
  if (window.NHQ && NHQ.buoi) { const b0 = NHQ.buoi; NHQ.buoi = p => b0(p) * (CF.tu[p.oDau] || 1); }
  NHA.thang2 = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.nhaT === t) return; S.gd.nhaT = t;
    dan();
    choNgu();
    for (const [id, h] of Object.entries(ds())) motNha(id, h);
    NHA.tromNC();
    for (const p of NPCS) if (p.gdinh != null && !ds()[p.gdinh]) delete p.gdinh;   // nhà không còn
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { NHA.thang2(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  /* Người hầu (chốt 2026-12-17, một mức chung): ở nhà mỗi người +hauPct tu luyện, chia đều cho người trong nhà; đi cùng (người chơi, một người)
     thì mọi việc tốn ít tinh lực đi hauPct. */
  const theoNC = () => { const h = S.nhaO && ds()[S.nhaO]; const p = h && h.theo && NPCS[h[h.theo]]; return song(p) ? p : null; };
  const thuongHau = (h, node) => { const n = coHau(h).filter(k => h.theo !== k && song(NPCS[h[k]]) && NPCS[h[k]].node === h.nut).length; return node === h.nut && n ? 1 + CF.hauPct * n / Math.max(1, chuNha(h).length) : 1; };
  NHA.heTam = () => (theoNC() ? 1 - CF.hauPct : 1);   // tinh lực tiêu hao của người chơi
  if (window.NHQ && NHQ.buoi) { const b0 = NHQ.buoi; NHQ.buoi = p => { const h = p.nhaO && ds()[p.nhaO]; return b0(p) * (h ? thuongHau(h, p.node) : 1); }; }
  if (TH.chi) { const c0 = TH.chi; TH.chi = h => c0(h) * NHA.heTam(); }
  if (TH.chuyenTam) { const c1 = TH.chuyenTam; TH.chuyenTam = ai => { const h = ai === S && S.nhaO && ds()[S.nhaO]; return c1(ai) * (h ? thuongHau(h, S.node) : 1); }; }
  const dan = () => { const p = theoNC(); if (p) p.node = S.node; };
  // ---------- trộm và ám sát ở nhà (xa_hoi.js) ----------
  // xác suất hộ viện chặn được: kẻ kém từ soPhuc nấc thì không dám; có phòng gác thì thêm
  const xsChan = (g, nac, h) => ((g.nac || 1) - (nac || 1) >= CF.soPhuc ? 1 : Math.min(0.95, ((g.nac || 1) >= (nac || 1) ? CF.hvTrung : CF.hvYeu) + (h.ct && h.ct.gac ? CF.gacThem : 0)));
  // nhà của B ở đúng nút đang xảy ra chuyện
  const nhaTai = (B, node) => { const h = B && B.nhaO && ds()[B.nhaO]; return h && h.nut === node ? h : null; };
  // số bạc mang bên người (trộm ngoài đường chỉ lấy trong phần này)
  NHA.mang = (B, node) => (nhaTai(B, node) ? Math.min(B.bac || 0, SK.luong(B) * CF.mangThang) : B.bac || 0);
  // hộ viện chặn kẻ A nhắm vào B? Trả về hộ viện nếu chặn được
  NHA.chan = (A, B, node) => {
    const h = nhaTai(B, node); if (!h) return null; h.biHai = TH.idx();     const g = NPCS[h.vien]; if (!song(g) || g === A || g.node !== node) return null;
    if (rb('chan', A.id, B.id) >= xsChan(g, A.nac, h)) return null;
    dem('vien_chan'); return g;
  };

  // ---------- người chơi ----------
  const vienNC = () => { const h = S.nhaO && ds()[S.nhaO]; if (!h || h.nut !== S.node) return null; h.biHai = TH.idx(); const g = NPCS[h.vien]; return song(g) && g.node === S.node ? g : null; };
  // bị gây sự ở nhà: hộ viện đỡ trước (ho_ve.js gọi)
  NHA.vienDo = (ten, nac) => {
    const g = vienNC(); if (!g) return false;
    if (RNG.bam(['vien', S.ngay, ten].join('|')) < xsChan(g, nac, ds()[S.nhaO])) { log(`${g.ten}, hộ viện nhà bạn, chặn ${ten} ngoài cửa.`, 'g'); dem('vien_do_nc'); return true; }
    g.bt = Math.max(g.bt || 0, 2); log(`${g.ten} không cản nổi ${ten}.`, 'b'); return false;
  };
  NHA.tromNC = () => {
    if (!S.hero || S.chet || (S.bac || 0) < SK.luong(S) * 2 || rb('trom_nc') >= CF.trom.xs) return;
    const ke = NPCS.filter(p => song(p) && p.node === S.node && p.gdinh == null && Math.max((p.tag_w || {}).tham || 0, (p.tag_w || {}).am_hiem || 0) >= CF.trom.tag && (p.bac || 0) < SK.luong(p) * CF.tung);
    if (!ke.length) return; const A = ke[Math.floor(rb('trom_ai') * ke.length)];
    const g = NHA.chan(A, { id: 'nc', nhaO: S.nhaO, nac: S.nac }, S.node);
    if (g) { log(`${g.ten} bắt được ${A.ten} lẻn vào nhà bạn trộm.`, 'g'); if (window.XH && XH.bat) XH.bat(A, 'trom', S.node, 2); return; }
    if (rb('trom_duoc') >= Math.max(0.15, Math.min(0.85, 0.55 + 0.1 * ((A.nac || 0) - (S.nac || 0))))) { log(`Bạn bắt gặp ${A.ten} đang thò tay vào hành lý; kẻ đó bỏ chạy.`, 'm'); return; }
    const so = Math.round(NHA.mang(S, S.node) * CF.trom.lay); if (so <= 0) return; S.bac -= so; A.bac = (A.bac || 0) + so; dem('nc_mat', so);
    log(`Bạn mất ${so} bạc${rb('trom_biet') < 0.4 ? `, nhìn dáng thì là ${A.ten}` : ', không rõ kẻ nào lấy'}.`, 'b');
  };
  const nha = () => S.nhaO && ds()[S.nhaO];
  const l0 = NHA.lam;
  NHA.lam = lenh => {
    const [k, x] = lenh.split(':'), h = nha();
    if (!['nang', 'xay', 'thue', 'thoi', 'ban', 'mo', 'theo'].includes(k)) return l0(lenh);
    if (!h) return; h.ct || (h.ct = {});
    if (k === 'thoi') { if (!sa(h, x)) return log('Không đủ bạc trả lương tháng này, chưa cho nghỉ được.', 'b'); log('Trả đủ lương tháng rồi cho nghỉ.', 'm'); }
    else if (k === 'theo') { if (x === 'o') { const p = theoNC(); if (p) p.node = h.nut; delete h.theo; } else if (S.node !== h.nut) return log('Về tới nhà mới dẫn người đi được.', 'b'); else h.theo = x; dan(); }
    else if (k === 'mo') { if (h.dong) delete h.dong[x]; if (h.lo) h.lo[x] = 0; }
    else if (k === 'ban') {   // bán được từ xa (qua nha môn / người môi giới): nhận 75% vốn
      const cu = S.nha, g = ban(h, S); S.nha = '_ban';
      if (cu && DATA.dia_diem[cu]) { const l = DATA.dia_diem[cu].dia_diem, i = l.findIndex(d => d.id === 'nha_rieng'); if (i >= 0) l.splice(i, 1); }
      log(`Bạn bán căn nhà, nhận lại ${g} bạc cùng bạc trong kho.`, 'm'); }
    else if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b');
    else if (k === 'nang') { if (h.muc >= 2 || NHA.gioiHan(h.nut)[1] < 2 || S.bac < giaNang()) return log('Chưa nâng được nhà.', 'b'); S.bac -= giaNang(); h.von = NHA.von(h) + giaNang(); h.muc = 2; log(`Nâng nhà lên mức 2 (−${giaNang()} bạc).`, 'm'); }
    else if (k === 'xay') { if (h.muc < 2 || h.ct[x] || S.bac < giaCT()) return log('Chưa xây được.', 'b'); S.bac -= giaCT(); h.von = NHA.von(h) + giaCT(); h.ct[x] = 1; log(`Xây ${TEN[x].toLowerCase()} (−${giaCT()} bạc).`, 'm'); }
    else if (k === 'thue') { if (h[x] != null || (x.startsWith('hau') ? HAU.indexOf(x) >= soHau(h) : x === 'lam' && !(h.ct.vuon || h.ct.xuong || h.ct.tro))) return; const p = thueNguoi(S.nhaO, h, x); log(p ? `${p.ten} nhận ${x === 'lam' ? 'làm công' : x.startsWith('hau') ? 'làm người hầu' : 'làm hộ viện'} cho nhà bạn, công ${luong(p, x)} bạc mỗi tháng.` : 'Quanh đây chưa có ai cần việc này.', 'm'); }
    if (typeof render === 'function') render();
  };
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  const m0 = NHA.html;
  NHA.html = () => {
    let r = m0(); const h = nha(); if (!h) return r; h.ct || (h.ct = {});
    const tai = S.node === h.nut, ten = i => (NPCS[i] ? NPCS[i].ten : '?');
    r += `<div class="m" style="margin-top:6px">Vốn đã bỏ ${NHA.von(h)} · Công trình: ${Object.keys(h.ct).map(k => TEN[k] + (chay(h, k) ? '' : ' (đóng cửa)')).join(', ') || 'chưa có'}</div>`;
    for (const k of ['xuong', 'tro']) if (h.ct[k]) r += `<div class="m">${TEN[k]}: thuế kinh doanh ${thue(h, k)} bạc/tháng${k === 'tro' ? ` · ${h.khach || 0}/${h.muc * CF.phongMuc} phòng có khách` : ''} ${chay(h, k) ? '' : nut('mo:' + k, 'Mở lại')}</div>`;
    for (const k of ['lam', 'vien', ...HAU]) if (h[k] != null) r += `<div class="m">${k === 'lam' ? 'Người làm' : k.startsWith('hau') ? 'Người hầu' : 'Hộ viện'}: ${ten(h[k])} (${luong(NPCS[h[k]], k)} bạc/tháng) ${k.startsWith('hau') ? (h.theo === k ? '<b>đang đi cùng</b> ' + nut('theo:o', 'Cho về nhà') : tai && !h.theo ? nut('theo:' + k, 'Dẫn đi cùng') : '') : ''} ${nut('thoi:' + k, `Cho nghỉ (trả ${luong(NPCS[h[k]], k)})`)}</div>`;
    r += `<div class="row">${nut('ban', `Bán nhà (${Math.round(NHA.von(h) * NHA.CF.banLai)})`)}</div>`;
    if (!tai) return r;
    let b = '';
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2) b += nut('nang', `Nâng nhà mức 2 (${giaNang()})`);
    if (h.muc >= 2) b += ['tro', 'vuon', 'xuong', 'gac'].filter(k => !h.ct[k]).map(k => nut('xay:' + k, `Xây ${TEN[k].toLowerCase()} (${giaCT()})`)).join('');
    if ((h.ct.vuon || h.ct.xuong || h.ct.tro) && h.lam == null) b += nut('thue:lam', 'Thuê người làm');
    if (h.vien == null) b += nut('thue:vien', 'Thuê hộ viện');
    if (coHau(h).length < soHau(h)) b += nut('thue:' + HAU.find(k => h[k] == null), `Thuê người hầu (${coHau(h).length}/${soHau(h)})`);
    return r + (b ? `<div class="row">${b}</div>` : '');
  };
})();
