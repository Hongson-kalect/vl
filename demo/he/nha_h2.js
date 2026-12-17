/* Nhà cửa bước H2 (the_gioi/132; người dùng 2026-12-17 "làm H2"). Nạp sau nha_cua.js. Tắt: ?nha2=0. Số tạm (NHA.CF2).
   - Thuế đất cố định theo nền; nợ → công trình ngừng; nợ lâu → thu nền (chỉ NPC; người chơi chỉ bị ngừng).
   - Nâng nhà mức 2 (nút cho phép) để xây: vườn (ra lương thực vào kho), xưởng (ra bạc, cần người có nghề), phòng gác.
   - Gia đinh ăn lương: người làm (cho vườn / xưởng; là việc làm thêm của người túng), hộ viện (cần phòng gác; chặn trộm, ám sát ở nhà).
   - Có nhà ở nút đang đứng thì chỉ mang ít bạc bên người: trộm chỉ lấy được trong tối đa mangThang tháng lương (xa_hoi.js).
   Dữ liệu: h.ct = { vuon, xuong, gac }, h.no, h.lam / h.vien = id NPC; NPC gia đinh có p.gdinh = id nhà. */
(function () {
  'use strict';
  const NHA = window.NHA;
  if (!NHA || !window.TH || /[?&]nha2=0(&|$)/.test(location.search)) return;
  const CF = NHA.CF2 = { thue: { thon: 5, tran: 15, thanh: 30, trung_tam: 30, the_gia: 15, hac_thi: 5, can_cu: 5 }, noThu: 12,
    nang: 1, ct: 0.5, mangThang: 2, vuonAn: 2, xuongLai: 1.6, luongVien: 1.5, tung: 3, duXay: 2, xsXay: 0.05, xsThue: 0.2, hvTrung: 0.6, hvYeu: 0.2 };   // nang / ct = phần của giá nhà
  const TEN = { vuon: 'Vườn', xuong: 'Xưởng', gac: 'Phòng gác' };
  const rb = (...a) => RNG.bam(['nha2', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const ds = () => (S.gd && S.gd.nha) || {};
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const chuNha = h => h.ds.filter(i => i === 'nc' || song(NPCS[i])).map(nguoi);
  const nghe = p => p && p.ng && Object.keys(p.ng).length > 0;
  const giaNang = () => Math.round(NHA.gia() * CF.nang), giaCT = () => Math.round(NHA.gia() * CF.ct);
  const thue = h => CF.thue[((DATA.dia_diem || {})[h.nut] || {}).khuon] || 5;
  const luong = (p, k) => Math.round(SK.luong(p) * (k === 'vien' ? CF.luongVien : 1));
  // trả tiền của nhà: kho trước, rồi tới người trong nhà
  const tra = (h, so) => {
    if (h.kho.bac + chuNha(h).reduce((a, p) => a + Math.max(0, p.bac || 0), 0) < so) return false;
    let con = so, x = Math.min(h.kho.bac, con); h.kho.bac -= x; con -= x;
    for (const p of chuNha(h)) { if (con <= 0) break; x = Math.min(Math.max(0, p.bac || 0), con); p.bac -= x; con -= x; }
    return true;
  };
  const thoi = (h, k) => { const p = NPCS[h[k]]; if (p) delete p.gdinh; delete h[k]; };
  const chay = h => !(h.no > 0);
  const thueNguoi = (id, h, k) => {
    const o = NPCS.filter(p => song(p) && p.node === h.nut && p.gdinh == null && !h.ds.includes(p.id) && !(window.HV && Object.values(S.hv || {}).some(c => c.id === p.id))
      && (p.bac || 0) < SK.luong(p) * CF.tung && (k === 'lam' ? !p.k : (p.nac || 1) >= 3));
    if (!o.length) return null;
    o.sort((a, b) => k === 'vien' ? (b.nac || 1) - (a.nac || 1) : (nghe(b) ? 1 : 0) - (nghe(a) ? 1 : 0));
    const p = o[0]; h[k] = p.id; p.gdinh = id; dem('thue_' + k); return p;
  };
  // mức lợi một tháng của công trình (người chơi và NPC như nhau)
  const lam = h => {
    const w = NPCS[h.lam]; if (!w || !chay(h)) return;
    if (h.ct.vuon) { h.kho.an += CF.vuonAn; dem('vuon_an', CF.vuonAn); }
    if (h.ct.xuong && (nghe(w) || chuNha(h).some(nghe))) { const c = Math.round(SK.luong(w) * CF.xuongLai); h.kho.bac += c; dem('xuong_bac', c); }
  };
  const motNha = (id, h) => {
    h.ct || (h.ct = {});
    const nc = h.ds.includes('nc');
    for (const k of ['lam', 'vien']) { if (h[k] == null) continue; const p = NPCS[h[k]];
      if (!song(p) || p.gdinh !== id) { if (p && p.gdinh === id) delete p.gdinh; delete h[k]; continue; }
      const l = luong(p, k); if (tra(h, l)) { p.bac = (p.bac || 0) + l; dem('luong_gd', l); } else { thoi(h, k); dem('nghi_viec'); if (nc) log(`${p.ten} nghỉ việc ở nhà bạn vì không được trả công.`, 'b'); } }
    const t = thue(h);
    const tong = t * ((h.no || 0) + 1);
    if (tra(h, tong)) { (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + tong; dem('thue_dat', tong); delete h.no; }
    else { const moiNo = (h.no || 0) < CF.noThu; h.no = Math.min(CF.noThu, (h.no || 0) + 1); dem('no_thue'); if (nc && moiNo && (h.no === 1 || h.no % 6 === 0)) log(`Nhà bạn đang nợ thuế đất ${h.no} tháng: công trình ngừng.`, 'b');
      if (h.no >= CF.noThu && !nc) { thoi(h, 'lam'); thoi(h, 'vien'); h.ds.forEach(i => { if (NPCS[i]) delete NPCS[i].nhaO; }); delete S.gd.nha[id]; dem('thu_nen'); return; } }
    lam(h);
    if (nc || !chay(h)) return;   // người chơi tự quyết; nhà đang nợ thì không xây thêm
    const vang = chuNha(h), co = h.kho.bac + vang.reduce((a, p) => a + (p.bac || 0), 0);
    if (!vang.some(p => p.node === h.nut)) return;
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2 && co >= giaNang() * CF.duXay && rb('nang', id) < CF.xsXay && tra(h, giaNang())) { h.muc = 2; dem('nang_nha'); }
    else if (h.muc >= 2 && co >= giaCT() * CF.duXay && rb('xay', id) < CF.xsXay) {
      const k = !h.ct.vuon ? 'vuon' : !h.ct.gac ? 'gac' : !h.ct.xuong && vang.some(nghe) ? 'xuong' : null;
      if (k && tra(h, giaCT())) { h.ct[k] = 1; dem('xay_' + k); } }
    if (rb('tim', id) < CF.xsThue) { if (h.lam == null && (h.ct.vuon || h.ct.xuong)) thueNguoi(id, h, 'lam'); else if (h.vien == null && h.ct.gac) thueNguoi(id, h, 'vien'); }
  };
  NHA.thang2 = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.nhaT === t) return; S.gd.nhaT = t;
    for (const [id, h] of Object.entries(ds())) motNha(id, h);
    for (const p of NPCS) if (p.gdinh != null && !ds()[p.gdinh]) delete p.gdinh;   // nhà không còn
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { NHA.thang2(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- trộm và ám sát ở nhà (xa_hoi.js) ----------
  // nhà của B ở đúng nút đang xảy ra chuyện
  const nhaTai = (B, node) => { const h = B && B.nhaO && ds()[B.nhaO]; return h && h.nut === node ? h : null; };
  // số bạc mang bên người (trộm ngoài đường chỉ lấy trong phần này)
  NHA.mang = (B, node) => (nhaTai(B, node) ? Math.min(B.bac || 0, SK.luong(B) * CF.mangThang) : B.bac || 0);
  // hộ viện chặn kẻ A nhắm vào B? Trả về hộ viện nếu chặn được
  NHA.chan = (A, B, node) => {
    const h = nhaTai(B, node); if (!h || !h.ct || !h.ct.gac || !chay(h)) return null;
    const g = NPCS[h.vien]; if (!song(g) || g === A || g.node !== node) return null;
    if (rb('chan', A.id, B.id) >= ((g.nac || 1) >= (A.nac || 1) ? CF.hvTrung : CF.hvYeu)) return null;
    dem('vien_chan'); return g;
  };

  // ---------- người chơi ----------
  const nha = () => S.nhaO && ds()[S.nhaO];
  const l0 = NHA.lam;
  NHA.lam = lenh => {
    const [k, x] = lenh.split(':'), h = nha();
    if (!['nang', 'xay', 'thue', 'thoi'].includes(k)) return l0(lenh);
    if (!h) return; h.ct || (h.ct = {});
    if (k === 'thoi') thoi(h, x);
    else if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b');
    else if (k === 'nang') { if (h.muc >= 2 || NHA.gioiHan(h.nut)[1] < 2 || S.bac < giaNang()) return log('Chưa nâng được nhà.', 'b'); S.bac -= giaNang(); h.muc = 2; log(`Nâng nhà lên mức 2 (−${giaNang()} bạc).`, 'm'); }
    else if (k === 'xay') { if (h.muc < 2 || h.ct[x] || S.bac < giaCT()) return log('Chưa xây được.', 'b'); S.bac -= giaCT(); h.ct[x] = 1; log(`Xây ${TEN[x].toLowerCase()} (−${giaCT()} bạc).`, 'm'); }
    else if (k === 'thue') { if (h[x] != null || (x === 'vien' ? !h.ct.gac : !(h.ct.vuon || h.ct.xuong))) return; const p = thueNguoi(S.nhaO, h, x); log(p ? `${p.ten} nhận ${x === 'lam' ? 'làm công' : 'làm hộ viện'} cho nhà bạn, công ${luong(p, x)} bạc mỗi tháng.` : 'Quanh đây chưa có ai cần việc này.', 'm'); }
    if (typeof render === 'function') render();
  };
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  const m0 = NHA.html;
  NHA.html = () => {
    let r = m0(); const h = nha(); if (!h) return r; h.ct || (h.ct = {});
    const tai = S.node === h.nut, ten = i => (NPCS[i] ? NPCS[i].ten : '?');
    r += `<div class="m" style="margin-top:6px">Thuế đất ${thue(h)} bạc/tháng${h.no ? ` · <b>đang nợ ${h.no} tháng, công trình ngừng</b>` : ''} · Công trình: ${Object.keys(h.ct).map(k => TEN[k]).join(', ') || 'chưa có'}</div>`;
    for (const k of ['lam', 'vien']) if (h[k] != null) r += `<div class="m">${k === 'lam' ? 'Người làm' : 'Hộ viện'}: ${ten(h[k])} (${luong(NPCS[h[k]], k)} bạc/tháng) ${nut('thoi:' + k, 'Cho nghỉ')}</div>`;
    if (!tai) return r;
    let b = '';
    if (h.muc < 2 && NHA.gioiHan(h.nut)[1] >= 2) b += nut('nang', `Nâng nhà mức 2 (${giaNang()})`);
    if (h.muc >= 2) b += ['vuon', 'xuong', 'gac'].filter(k => !h.ct[k]).map(k => nut('xay:' + k, `Xây ${TEN[k].toLowerCase()} (${giaCT()})`)).join('');
    if ((h.ct.vuon || h.ct.xuong) && h.lam == null) b += nut('thue:lam', 'Thuê người làm');
    if (h.ct.gac && h.vien == null) b += nut('thue:vien', 'Thuê hộ viện');
    return r + (b ? `<div class="row">${b}</div>` : '');
  };
})();
