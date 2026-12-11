// Tuyệt chiêu vũ khí: bảng chiêu + hiệu ứng riêng, dùng chung cho tuyet_chieu.html và màn đấu.
// Hiệu ứng vẽ lên `g`, mặt đất ở `SAN`, hướng sang phải; cần he_chieu.js nạp trước.
const CHIEU = {
  kiem:   { ten: 'Thiên Cơ Kiếm Quyết', ds: ['kd_cheo_xuong', 'kd_hat', 'kd_xoay', 'kd_dam_giua'], gong: .8, mau: '120,215,255', toi: '6,16,38', so: 62, ket: 'mua_kiem' },
  dao:    { ten: 'Trảm Nhạc Đao', ds: ['dao_nhay_bo'], gong: 1.15, mau: '255,120,60', toi: '40,8,4', so: 320, ket: 'nui', gongLuc: .173 },
  thuong: { ten: 'Nhất Điểm Hàn Tinh', ds: ['thuong_lao'], gong: 1.3, mau: '190,225,255', toi: '2,4,14', so: 296, ket: 'han_tinh', toiMuc: .86, bong: true },
  gay:    { ten: 'Đại Khai Sơn Côn', ds: ['gay_xoay', 'gay_quet_giua', 'gay_nen_ca'], gong: .8, mau: '255,200,80', toi: '36,24,4', so: 96, ket: 'dia_chan' },
  chuy:   { ten: 'Lôi Công Chùy', ds: ['chuy_xoay', 'chuy_vung_ngang', 'chuy_nen_dau'], gong: .85, mau: '175,140,255', toi: '14,8,40', so: 104, ket: 'loi_giang' },
  doan:   { ten: 'Đoạt Mệnh Chủy', ds: ['doan_luot_chem', 'doan_dam_giua', 'doan_dam_cao', 'doan_dam_thap', 'doan_cheo_len'], gong: .55, mau: '255,70,90', toi: '30,2,10', so: 41, ket: 'huyet_anh', bong: true },
  quyen:  { ten: 'Bát Cực Quyền', ds: ['gd_dam_truoc', 'gd_dam_sau', 'gd_moc_len', 'gd_goi', 'gd_song_chuong'], gong: .7, mau: '255,225,140', toi: '30,18,6', so: 48, ket: 'bao_kinh' },
  cung:   { ten: 'Liên Châu Tiễn (tên tạm)', ds: ['cung_lien_chau', 'cung_nho_luc'], gong: .6, mau: '130,255,180', toi: '4,28,16', so: 58, ket: 'tien_quang', xa: 520 },
};
const TEN_NUT = { kiem: 'Kiếm', dao: 'Đao', thuong: 'Thương', gay: 'Côn', chuy: 'Chùy', doan: 'Đoản', quyen: 'Quyền', cung: 'Cung' };
// ghép chuỗi đòn rồi chèn đoạn gồng vào cuối nhịp lấy đà của đòn đầu → DONG['tc_<k>']
function dungTuyet(k, C, DONG, ghepCombo, tai) {
  const id = 'tc_' + k;
  ghepCombo(id, C.ten, C.ds);
  const M = DONG[id], m0 = C.gongLuc ?? DONG[C.ds[0]].moc[0], G = C.gong, doi = t => t > m0 + .004 ? t + G : t;
  const P = tai(id, m0);
  const i = M.k.findIndex(x => x[0] > m0 + .004);
  const truoc = M.k.slice(0, i).filter(x => x[0] < m0 - .004);
  M.k = [...truoc, [m0, { ...P }, 'tron'], [m0 + G, { ...P, dy: P.dy + 20, dx: P.dx - 12, sp: P.sp - 3 }, 'muot'], ...M.k.slice(i).map(([t, p, e, l]) => [t + G, p, e, l])];
  M.cham = M.cham.map(doi); M.doan = M.doan.map(d => ({ ...d, tu: doi(d.tu), den: doi(d.den) }));
  for (const ten of ['nenDs', 'tenDs', 'tayDs']) if (M[ten]) M[ten] = M[ten].map(n => Array.isArray(n) ? n.map(doi) : { ...n, ...(n.luc !== undefined ? { luc: doi(n.luc) } : {}), ...(n.tu !== undefined ? { tu: doi(n.tu), den: doi(n.den) } : {}) });
  if (M.quet) M.quet = M.quet.map(doi);
  M.run = [.12, m0 + G]; C.gongTu = m0; C.gongDen = m0 + G;
}

function kiem_(x, y, q, dai_, a, mau) {                                 // bóng kiếm khí
  g.save(); g.translate(x, y); g.rotate(q);
  g.fillStyle = `rgba(${mau},${a * .45})`; g.beginPath(); g.moveTo(dai_ * .62, 0); g.lineTo(dai_ * .3, 9); g.lineTo(-dai_ * .38, 7); g.lineTo(-dai_ * .38, -7); g.lineTo(dai_ * .3, -9); g.closePath(); g.fill();
  g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.moveTo(-dai_ * .38, -15); g.lineTo(-dai_ * .38, 15); g.moveTo(-dai_ * .38, 0); g.lineTo(-dai_ * .6, 0); g.lineWidth = 3.5; g.stroke(); g.restore();
}
// hiệu ứng RIÊNG: truoc(a, v, ...) lúc gồng; ket(sau, ...) từ lúc đòn kết chạm
const RIENG = {
  mua_kiem: {
    gong: (a, ta, X, sc, C) => { for (let i = 0; i < 11; i++) { const q = -3.14 + i * .314, r = 150 + 20 * Math.sin(sc * 3 + i), hien = kep(a * 12 - i); if (hien) kiem_(ta + Math.cos(q) * r, SAN - 190 + Math.sin(q) * r * .9, q + 3.14 * 0, 74, hien, C.mau); } },
    ket: (s_, goc_, ta, sc, C, ex) => { for (let i = 0; i < 16; i++) { const u = kep((s_ + .06 - i * .018) / .16), x1 = ex + (ng(i) - .5) * 110, y1 = SAN - 40 - ng(i + 3) * 190, x = x1 - 230 * (1 - u), y = y1 - 420 * (1 - u);
        if (u > 0 && s_ < .9) kiem_(x, y, 1.07, 96, kep((.9 - s_) / .3), C.mau); } },
  },
  nui: {
    gong: (a, ta, X, sc, C) => sang(() => { for (let i = 0; i < 26; i++) { const u = (sc * (1 + ng(i)) + ng(i + 4)) % 1; dom(ta + (ng(i + 9) - .5) * 130 * (1 - u * .4), SAN - u * 260, 12 * (1 - u), a, LUA); } }),
    ket: (s_, ex, ta, sc, C) => {
      if (s_ < .5) { const u = s_ / .5; luoiLon(ex - 30 + 40 * u, SAN - 190, 250 + 60 * u, 1 - u, C.mau, 1.35); }
      if (s_ < 1.1) { const u = s_ / 1.1; g.strokeStyle = `rgba(70,35,15,${1 - u * u})`; g.lineWidth = 5; for (let i = 0; i < 12; i++) { let x = ex + (i - 5.5) * 38, y = SAN + 1; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (ng(i * 9 + k) - .5) * 44; y += 6 + 10 * ng(i + k); g.lineTo(x, y); } g.stroke(); }
        for (let i = 0; i < 30; i++) { const q = -3.14 * ng(i + 3), v = 140 + 300 * ng(i + 6), b = 1 - Math.pow(1 - kep(s_ / .8), 3); nhon(ex + Math.cos(q) * v * b, Math.min(SAN, SAN - 30 + Math.sin(q) * v * b + 380 * u * u), i + u * 11, 24 * (1 - u * .4), 18, `rgba(115,85,55,${1 - u})`, `rgba(50,32,16,${1 - u})`); }
        sang(() => dom(ex, SAN - 40, 90 + 220 * kep(s_ / .3), kep(1 - s_ / .5), LUA)); } },
  },
  han_tinh: {
    gong: (a, ta, X, sc, C, mui) => sang(() => { const r = (6 + 34 * a * a) * (1 + .2 * Math.sin(sc * 40)); dom(mui[0], mui[1], r * 1.6, a, BANG); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(mui[0] - r * 2.4, mui[1]); g.lineTo(mui[0] + r * 2.4, mui[1]); g.moveTo(mui[0], mui[1] - r * 2.4); g.lineTo(mui[0], mui[1] + r * 2.4); g.stroke(); }),
    ket: (s_, ex, ta, sc, C) => sang(() => { const y = SAN - 175;
        if (s_ < .55) { const u = s_ / .55; for (const [d, a_] of [[46, .25], [18, .7], [6, 1]]) { g.strokeStyle = `rgba(200,230,255,${a_ * (1 - u)})`; g.lineWidth = d * (1 - u * .7); g.beginPath(); g.moveTo(ta - 40, y); g.lineTo(ex + 330, y); g.stroke(); }
          dom(ex, y, 60 + 150 * u, 1 - u, BANG); for (let i = 0; i < 8; i++) { const q = i * .785 + .39, r = 40 + 220 * (1 - Math.pow(1 - u, 3)); g.strokeStyle = `rgba(255,255,255,${1 - u})`; g.lineWidth = 4 * (1 - u); g.beginPath(); g.moveTo(ex, y); g.lineTo(ex + Math.cos(q) * r, y + Math.sin(q) * r * (i % 2 ? .45 : 1)); g.stroke(); } } }),
  },
  dia_chan: {
    gong: (a, ta, X, sc, C) => { for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(${C.mau},${(.8 - k * .2) * a})`; g.lineWidth = 6 - k; g.beginPath(); g.ellipse(ta, SAN - 130 + k * 36, 90 + k * 14, 22 + k * 5, 0, sc * 9 + k * 2, sc * 9 + k * 2 + 4.5); g.stroke(); } },
    ket: (s_, ex, ta, sc, C) => { if (s_ > .9) return; const u = s_ / .9, b = 1 - Math.pow(1 - kep(s_ / .6), 3);
        for (const h of [-1, 1]) for (let i = 0; i < 6; i++) { const v = (i + 1) / 6; if (b < v * .8) continue; nhon(ex + h * v * 260, SAN + 3, -1.5708 + h * .25, (150 - i * 18) * kep((b - v * .8) * 8) * (1 - kep((u - .6) / .4)), 34, '#a8844c', '#4a3416'); }
        g.strokeStyle = `rgba(${C.mau},${1 - u})`; g.lineWidth = 14 * (1 - u); g.beginPath(); g.ellipse(ex, SAN, 60 + 420 * b, 14 + 70 * b, 0, 0, 7); g.stroke(); sang(() => dom(ex, SAN - 60, 80 + 140 * b, 1 - u, DAT_)); },
  },
  loi_giang: {
    gong: (a, ta, X, sc, C, mui) => sang(() => { const h = Math.floor(sc * 22); for (let i = 0; i < 7; i++) { const q = ng(h + i * 7) * 6.283, r = (30 + 80 * ng(h + i)) * a; tia(mui, [mui[0] + Math.cos(q) * r, mui[1] + Math.sin(q) * r], h * 3 + i * 17, 28, 1.8 * a, '170,120,255'); }
        if (a > .5 && h % 4 === 0) tia([mui[0] + (ng(h) - .5) * 120, -20], mui, h, 60, 3, '170,120,255'); }),
    ket: (s_, ex, ta, sc) => sang(() => { if (s_ > .8) return; const u = s_ / .8, h = Math.floor(sc * 26);
        if (s_ < .5) for (let i = 0; i < 4; i++) tia([ex + (ng(h + i * 11) - .5) * 260, -30], [ex + (i - 1.5) * 60, SAN - (i % 2) * 90], h + i * 31, 80, 9 * (1 - u), '185,145,255');
        for (let i = 0; i < 10; i++) { const q = -3.14 * (i / 9), r = 60 + 280 * kep(s_ / .3); tia([ex, SAN - 6], [ex + Math.cos(q) * r, SAN - 6 + Math.sin(q) * r * .3], h + i, 30, 2.6 * (1 - u), '160,110,255'); }
        dom(ex, SAN - 90, 90 + 200 * kep(s_ / .3), 1 - u, SET); }),
  },
  huyet_anh: {
    gong: (a, ta, X, sc) => { for (let i = 0; i < 22; i++) { const u = (sc * (.8 + ng(i)) + ng(i + 5)) % 1; dom(ta + (ng(i + 9) - .5) * 130, SAN - 20 - u * 230, 20 * (1 - u) + 4, .6 * a * u, ['120,10,30', '70,0,16', '20,0,6']); } },
    ket: (s_, ex) => { if (s_ > .9) return; for (let i = 0; i < 9; i++) { const v = kep((s_ - i * .035) / .12); if (!v) continue; const q = ng(i + 2) * 3.14, y = SAN - 170 + (ng(i + 8) - .5) * 130, d = 150 * v, a = kep((.9 - s_) / .35);
          g.strokeStyle = `rgba(210,15,40,${a})`; g.lineWidth = 9; g.beginPath(); g.moveTo(ex - Math.cos(q) * d, y - Math.sin(q) * d); g.lineTo(ex + Math.cos(q) * d, y + Math.sin(q) * d); g.stroke(); g.strokeStyle = `rgba(255,235,235,${a})`; g.lineWidth = 2.5; g.stroke(); } },
  },
  bao_kinh: {
    gong: (a, ta, X, sc, C) => { for (let k = 0; k < 3; k++) { const u = (sc * 1.8 + k / 3) % 1; g.strokeStyle = `rgba(${C.mau},${a * u})`; g.lineWidth = 2 + 4 * u; g.beginPath(); g.ellipse(ta, SAN - 150, (1 - u) * 130 + 20, (1 - u) * 165 + 30, 0, 0, 7); g.stroke(); } },
    ket: (s_, ex, ta, sc, C) => { if (s_ > .7) return; const u = s_ / .7; for (let k = 0; k < 3; k++) { const v = kep((u - k * .12) / .6); if (v > 0 && v < 1) vongNo([ex, SAN - 180], 1 - Math.pow(1 - v, 3), v, C.mau, 260); }
        sang(() => { dom(ex, SAN - 180, 70 + 170 * kep(s_ / .25), 1 - u, QUANG); vang([ex, SAN - 180], 1 - Math.pow(1 - u, 3), u, 40, 300, QUANG); }); },
  },
  tien_quang: {
    gong: (a, ta, X, sc, C, mui) => sang(() => { tuChung(a * .8, mui[0] - 40, mui[1], sc, MOC, .5); }),
    ket: (s_, ex, ta, sc, C) => sang(() => { const y = SAN - 185;
        for (let i = 0; i < 12; i++) { const u = kep((s_ + .1 - i * .025) / .14); if (u <= 0 || u >= 1) continue; const x = ta + 60 + (ex - ta - 60) * u, yy = y + (ng(i) - .5) * 120 * u; g.strokeStyle = `rgba(190,255,210,.9)`; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 80, yy - (ng(i) - .5) * 30); g.lineTo(x, yy); g.stroke(); dom(x, yy, 16, 1, MOC); }
        if (s_ < .6) { const u = s_ / .6; dom(ex, y, 60 + 150 * u, 1 - u, MOC); vongNo([ex, y], 1 - Math.pow(1 - u, 3), u, C.mau); } }),
  },
};
function luoiLon(x, y, R, a, mau, nghieng) {                            // nguyệt trảm khổng lồ
  g.save(); g.translate(x, y); g.rotate(nghieng); g.beginPath(); g.arc(-R * .5, 0, R, -1.15, 1.15); g.arc(-R * .86, 0, R * 1.12, .9, -.9, true); g.closePath();
  g.fillStyle = `rgba(${mau},${a * .85})`; g.fill(); g.strokeStyle = `rgba(255,245,220,${a})`; g.lineWidth = 6; g.stroke(); g.restore();
}

