// Hiệu ứng 10 hệ cho công pháp (chieu_thu.html). Mỗi hệ khai:
//   ten · toi: màu nền tối khi gồng 'r,g,b' · bayLau: giây từ phóng tới trúng · loc(sau): bộ lọc màu lên địch
//   tu(a, px, py, sc)           tụ khí ở lòng tay (a: 0→1)
//   bay(u, A, B, sc)            hình bay từ tay A tới địch B (u: 0→1)
//   no(u, bung, B, sc)          va chạm (u: 0→1 trong .55 s; bung = u nới nhanh rồi chậm)
//   dau(sau, ex, sc)            dấu trạng thái trên địch (sau: giây kể từ lúc trúng; ex: giữa người địch)
// Vẽ bằng g (canvas toàn cục), SAN = y mặt đất.
const kepH = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ng = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
// đốm mềm: lõi → giữa → viền trong suốt
function dom(x, y, r, a, mau) {
  if (r <= .5 || a <= 0) return;
  const m = g.createRadialGradient(x, y, 0, x, y, r);
  m.addColorStop(0, `rgba(${mau[0]},${kepH(a)})`); m.addColorStop(.32, `rgba(${mau[1]},${kepH(a * .9)})`); m.addColorStop(.66, `rgba(${mau[2]},${kepH(a * .55)})`); m.addColorStop(1, `rgba(${mau[2]},0)`);
  g.fillStyle = m; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
const LUA = ['255,244,200', '255,178,40', '225,70,10'], NUOC = ['235,250,255', '90,180,235', '20,90,170'], SET = ['255,255,255', '190,150,255', '100,60,220'],
  BANG = ['255,255,255', '180,230,255', '90,170,220'], GIO = ['245,255,245', '170,235,195', '70,160,120'], DAT_ = ['255,230,180', '170,125,70', '90,60,35'],
  MOC = ['230,255,190', '110,190,60', '40,100,30'], QUANG = ['255,255,255', '255,236,150', '230,180,40'], AM = ['150,90,190', '50,20,70', '8,2,14'], KINH = ['255,255,255', '215,225,235', '150,165,185'];
const sang = f => { g.save(); g.globalCompositeOperation = 'lighter'; f(); g.restore(); };
// vụn văng ra từ một điểm
function vang(B, bung, u, n, tam, mau, to = 1) {
  for (let i = 0; i < n; i++) { const q = ng(i + 2) * 6.283, v = tam * (.35 + ng(i + 7)); dom(B[0] + Math.cos(q) * v * bung, B[1] + Math.sin(q) * v * bung * .8 + 120 * u * u, (6 + 15 * ng(i + 17)) * (1 - u) * to, 1 - u, mau); }
}
// tụ chung: hạt xoáy vào, cầu lớn dần
function tuChung(a, px, py, sc, mau, co = 1) {
  for (let i = 0; i < 34; i++) { const u = (sc * (1.3 + ng(i) * 1.2) + ng(i + 5)) % 1, q = ng(i + 9) * 6.283 + u * 2.6, r = (1 - u) * (50 + 90 * ng(i + 13)); dom(px + Math.cos(q) * r, py + Math.sin(q) * r * .75, 3 + 6 * u, a * u, mau); }
  const R = (10 + 30 * a) * (1 + .09 * Math.sin(sc * 47)) * co; dom(px, py, R * 2.3, .55, mau); dom(px, py, R, 1, mau);
}
function vongNo(B, bung, u, mau, to = 220) { g.strokeStyle = `rgba(${mau},${1 - u})`; g.lineWidth = 12 * (1 - u) + 1; g.beginPath(); g.arc(B[0], B[1], 30 + to * bung, 0, 7); g.stroke(); }
const giua = (A, B, u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
// tia sét gấp khúc
function tia(A, B, hat, lech, day, mau) {
  g.beginPath(); g.moveTo(A[0], A[1]);
  for (let i = 1; i < 11; i++) { const [x, y] = giua(A, B, i / 11); g.lineTo(x + (ng(hat + i) - .5) * lech, y + (ng(hat + i + 40) - .5) * lech * 1.6); }
  g.lineTo(B[0], B[1]);
  g.lineJoin = 'round'; g.strokeStyle = `rgba(${mau},.55)`; g.lineWidth = day * 3; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = day; g.stroke();
}
// mảnh nhọn (băng, đá): đáy tại (x, y), chĩa theo góc q
function nhon(x, y, q, dai, rong, to, vien) {
  g.save(); g.translate(x, y); g.rotate(q); g.beginPath(); g.moveTo(dai, 0); g.lineTo(dai * .18, rong / 2); g.lineTo(0, 0); g.lineTo(dai * .18, -rong / 2); g.closePath();
  g.fillStyle = to; g.fill(); g.strokeStyle = vien; g.lineWidth = 1.5; g.stroke(); g.restore();
}
// lưỡi gió hình trăng
function luoi(x, y, R, a, mau, nghieng = 0) {
  g.save(); g.translate(x, y); g.rotate(nghieng); g.beginPath(); g.arc(-R * .6, 0, R, -1.05, 1.05); g.arc(-R * 1.05, 0, R * 1.18, .8, -.8, true); g.closePath();
  g.fillStyle = `rgba(${mau},${a})`; g.fill(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 2; g.stroke(); g.restore();
}

const HE = {
  hoa: {
    ten: 'Hỏa', cp: 'Hỏa Diễm Chưởng', tt: 'Thiêu đốt', toi: '28,12,8', bayLau: .26, mau: '#ffb02e', vien: '#3a1206', quang: '255,120,20',
    loc: s => s < 1.2 ? `sepia(${.7 * (1 - s / 1.2)}) saturate(2.2) hue-rotate(-25deg)` : '',
    tu: (a, px, py, sc) => sang(() => tuChung(a, px, py, sc, LUA)),
    bay: (u, A, B, sc) => sang(() => { const v = Math.pow(u, 1.35); for (let i = 14; i >= 1; i--) { const [x, y] = giua(A, B, Math.max(0, v - i * .035)); dom(x, y + Math.sin(i * 1.7 + sc * 40) * i * .9, 40 - i * 2.1, .6 * (1 - i / 15), LUA); }
      const [x, y] = giua(A, B, v); dom(x, y, 76, .8, LUA); dom(x, y, 38, 1, LUA); dom(x + 8, y, 18, 1, LUA); }),
    no: (u, bung, B) => sang(() => { dom(B[0], B[1], 60 + 150 * bung, (1 - u) * .95, LUA); vang(B, bung, u, 52, 260, LUA); vongNo(B, bung, u, '255,200,110'); }),
    dau: (s, ex, sc) => { if (s < .08 || s > 1.5) return; const a = .85 * kepH((1.5 - s) / .6);
      for (let i = 0; i < 34; i++) { const u = (sc * (1.1 + ng(i + 3) * .9) + ng(i)) % 1; dom(ex + (ng(i + 11) - .5) * 85 * (1 - u * .5) + Math.sin(sc * 9 + i) * 5, SAN - 90 - u * 175 * (.6 + ng(i + 21) * .6), (1 - u) * (9 + ng(i + 31) * 13), a * (1 - u * u), LUA); } },
  },
  thuy: {
    ten: 'Thủy', cp: 'Lưu Thủy Chưởng', tt: 'Thấm ướt', toi: '6,18,36', bayLau: .3, mau: '#7fd0ff', vien: '#0a2a4a', quang: '60,160,255',
    loc: s => s < 1.4 ? `sepia(.8) hue-rotate(165deg) saturate(${1.8 - s * .5})` : '',
    tu: (a, px, py, sc) => { for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(120,200,250,${.8 * a})`; g.lineWidth = 5 - k; g.beginPath(); g.ellipse(px, py, (62 - k * 13) * (.4 + .6 * a), (24 - k * 4) * (.4 + .6 * a), sc * (5 + k * 2) + k * 2, 0, 4.6); g.stroke(); } sang(() => tuChung(a * .8, px, py, sc, NUOC, .8)); },
    bay: (u, A, B, sc) => { const [x, y] = giua(A, B, u), h = 40 + 105 * u;
      for (let i = 4; i >= 0; i--) { const [qx] = giua(A, B, Math.max(0, u - i * .09)); luoi(qx, y + Math.sin(sc * 25 + i) * 5, h * (1 - i * .12), .85 - i * .16, i % 2 ? '60,140,215' : '130,205,250'); }
      for (let i = 0; i < 22; i++) dom(x - ng(i) * 120, y + (ng(i + 5) - .5) * h * 1.6, 4 + 6 * ng(i + 9), .9, NUOC); },
    no: (u, bung, B) => { vongNo(B, bung, u, '170,220,255', 170); dom(B[0], B[1], 50 + 120 * bung, (1 - u) * .8, NUOC);
      for (let i = 0; i < 60; i++) { const q = -3.14 * ng(i), v = 110 + 230 * ng(i + 3), x = B[0] + Math.cos(q) * v * bung, y = B[1] + Math.sin(q) * v * bung + 380 * u * u; g.fillStyle = `rgba(150,210,250,${1 - u})`; g.beginPath(); g.ellipse(x, Math.min(y, SAN), 3 + 4 * ng(i + 8), 5 + 7 * ng(i + 8), Math.cos(q) * .5, 0, 7); g.fill(); } },
    dau: (s, ex, sc) => { if (s > 1.6) return; const a = kepH((1.6 - s) / .5);
      for (let i = 0; i < 16; i++) { const u = (sc * (1.2 + ng(i)) + ng(i + 4)) % 1; g.fillStyle = `rgba(110,185,240,${a * (1 - u * .4)})`; g.beginPath(); g.ellipse(ex + (ng(i + 11) - .5) * 80, SAN - 250 + u * 250, 2.5, 7, 0, 0, 7); g.fill(); }
      g.fillStyle = `rgba(90,170,230,${.45 * a})`; g.beginPath(); g.ellipse(ex, SAN + 3, 55 + 30 * kepH(s), 7, 0, 0, 7); g.fill(); },
  },
  loi: {
    ten: 'Lôi', cp: 'Dẫn Lôi', tt: 'Tê liệt', toi: '12,6,34', bayLau: .09, mau: '#d9c4ff', vien: '#24104a', quang: '170,110,255',
    loc: s => s < 1.3 ? (Math.floor(s * 22) % 3 === 0 ? 'brightness(2.4) saturate(.2)' : 'sepia(.5) hue-rotate(220deg) saturate(1.6)') : '',
    run: s => s < 1.1 ? Math.sin(s * 160) * 4 : 0,
    tu: (a, px, py, sc) => sang(() => { tuChung(a, px, py, sc, SET, .75); const h = Math.floor(sc * 24); for (let i = 0; i < 6; i++) { const q = ng(h + i * 7) * 6.283, r = (30 + 75 * ng(h + i)) * a; tia([px, py], [px + Math.cos(q) * r, py + Math.sin(q) * r], h * 3 + i * 17, 26, 1.6 * a + .4, '170,120,255'); } }),
    bay: (u, A, B, sc) => sang(() => { const h = Math.floor(sc * 60); tia(A, B, h, 46, 5.5, '170,120,255'); tia(A, B, h + 91, 90, 2.2, '140,100,255'); tia(A, B, h + 177, 120, 1.4, '120,90,240'); dom(B[0], B[1], 80, .9, SET); dom(A[0], A[1], 55, .9, SET); }),
    no: (u, bung, B, sc) => sang(() => { const h = Math.floor(sc * 30);
      if (u < .6) { tia([B[0] + 30, -20], [B[0], B[1] - 20], h, 70, 7 * (1 - u), '190,150,255'); for (let i = 0; i < 9; i++) { const q = i * .7 + ng(h) * 2, r = 70 + 170 * bung * ng(h + i + 3); tia(B, [B[0] + Math.cos(q) * r, B[1] + Math.sin(q) * r], h + i * 13, 34, 2.4 * (1 - u), '160,110,255'); } }
      dom(B[0], B[1], 70 + 90 * bung, 1 - u, SET); vang(B, bung, u, 20, 230, SET, .7); }),
    dau: (s, ex, sc) => { if (s > 1.3) return; const h = Math.floor(sc * 16); sang(() => { for (let i = 0; i < 4; i++) { const x = ex + (ng(h + i) - .5) * 70, y = SAN - 40 - ng(h + i + 9) * 220; tia([x, y], [x + (ng(h + i + 3) - .5) * 70, y + (ng(h + i + 5) - .5) * 70], h + i, 20, 1.5, '180,130,255'); } }); },
  },
  bang: {
    ten: 'Băng', cp: 'Hàn Sương Chưởng', tt: 'Đóng băng', toi: '10,26,42', bayLau: .24, mau: '#cdf1ff', vien: '#0d3550', quang: '150,220,255', dong: 1.25,
    loc: s => s < 1.35 ? 'sepia(1) hue-rotate(160deg) saturate(1.9) brightness(1.25)' : '',
    tu: (a, px, py, sc) => { sang(() => tuChung(a, px, py, sc, BANG, .7)); for (let i = 0; i < 7; i++) { const q = sc * 3 + i * .9; nhon(px + Math.cos(q) * 40 * a, py + Math.sin(q) * 28 * a, q, 26 * a, 11 * a, 'rgba(200,238,255,.9)', '#5aa8d0'); } },
    bay: (u, A, B) => { for (let i = 0; i < 9; i++) { const v = kepH(u * 1.35 - i * .045), [x, y] = giua(A, [B[0], B[1] + (ng(i + 3) - .5) * 110], v); if (v <= 0) continue;
        dom(x - 30, y, 36, .55, BANG); nhon(x - 60, y, Math.atan2(B[1] - A[1], B[0] - A[0]) + (ng(i) - .5) * .15, 90 - i * 3, 24, 'rgba(215,244,255,.95)', '#4c9cc8'); } },
    no: (u, bung, B) => { dom(B[0], B[1], 60 + 130 * bung, (1 - u) * .85, BANG); for (let i = 0; i < 18; i++) { const q = ng(i + 4) * 6.283, r = 40 + 190 * bung * (.4 + ng(i)); g.globalAlpha = 1 - u; nhon(B[0] + Math.cos(q) * r, B[1] + Math.sin(q) * r + 90 * u * u, q, 36 * (1 - u * .5), 13, '#dcf4ff', '#4c9cc8'); g.globalAlpha = 1; } },
    dau: (s, ex) => { if (s < .08) return; const tan = s - 1.35, a = tan < 0 ? kepH((s - .08) / .15) : kepH(1 - tan / .3); if (a <= 0) return;
      g.save(); g.globalAlpha = a;
      for (let i = 0; i < 11; i++) { const x = ex + (i - 5) * 15 + (ng(i) - .5) * 14, cao = (70 + 150 * ng(i + 6) * (1 - Math.abs(i - 5) / 7)) * kepH((s - .08) / .2); nhon(x, SAN + 2 + (tan > 0 ? tan * 60 : 0), -1.5708 + (i - 5) * .09, cao, 24, 'rgba(190,232,255,.5)', 'rgba(90,170,220,.9)'); }
      if (tan > 0) for (let i = 0; i < 20; i++) { const q = ng(i) * 6.283, r = 40 + tan * 420 * ng(i + 2); nhon(ex + Math.cos(q) * r, SAN - 140 + Math.sin(q) * r, q, 22, 9, '#dcf4ff', '#4c9cc8'); }
      g.restore(); },
  },
  phong: {
    ten: 'Phong', cp: 'Phong Nhận Chưởng', tt: 'Rách da', toi: '8,28,22', bayLau: .18, mau: '#b9f5d4', vien: '#0e3a28', quang: '110,230,170', nhat: 4,
    loc: s => s < .8 ? 'sepia(.5) hue-rotate(95deg)' : '',
    tu: (a, px, py, sc) => { for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(200,250,225,${(.85 - k * .13) * a})`; g.lineWidth = 4 - k * .5; g.beginPath(); g.ellipse(px, py + (k - 2) * 9 * a, (22 + k * 11) * a, (7 + k * 3) * a, Math.sin(sc * 3 + k) * .3, sc * (14 - k) + k, sc * (14 - k) + k + 4); g.stroke(); } sang(() => tuChung(a * .5, px, py, sc, GIO, .55)); },
    bay: (u, A, B, sc) => { for (let i = 0; i < 4; i++) { const v = kepH(u * 1.5 - i * .17); if (v <= 0 || v >= 1) continue; const [x, y] = giua(A, [B[0], B[1] + [-70, 40, -15, 80][i]], v); luoi(x, y, 62, .85, '175,240,205', [-.35, .25, -.05, .4][i]);
        g.strokeStyle = 'rgba(190,245,215,.5)'; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - 30, y - 30 + k * 30); g.lineTo(x - 130 - 40 * ng(i + k), y - 30 + k * 30); g.stroke(); } } },
    no: (u, bung, B) => { for (let i = 0; i < 4; i++) { const v = kepH((u - i * .13) / .3); if (v <= 0 || v >= 1) continue; const q = [-.7, .6, -.15, 1.1][i], d = 150 * (1 - Math.pow(1 - v, 3));
        g.strokeStyle = `rgba(235,255,245,${1 - v})`; g.lineWidth = 11 * (1 - v) + 1; g.beginPath(); g.moveTo(B[0] - Math.cos(q) * d, B[1] - Math.sin(q) * d); g.lineTo(B[0] + Math.cos(q) * d, B[1] + Math.sin(q) * d); g.stroke(); dom(B[0], B[1] + (i - 1.5) * 25, 55, 1 - v, GIO); }
      vang(B, bung, u, 24, 210, GIO, .6); },
    dau: (s, ex) => { if (s < .12 || s > 1.4) return; const a = kepH((1.4 - s) / .5);
      for (let i = 0; i < 5; i++) { const x = ex + (ng(i) - .5) * 60, y = SAN - 230 + i * 38; g.strokeStyle = `rgba(185,20,20,${a})`; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x - 17, y - 7); g.lineTo(x + 17, y + 7); g.stroke();
        const u = kepH((s - .12 - i * .08) / .5); g.fillStyle = `rgba(185,20,20,${a * (1 - u)})`; g.beginPath(); g.arc(x + 20 * u, y + 80 * u * u, 4, 0, 7); g.fill(); } },
  },
  tho: {
    ten: 'Thổ', cp: 'Hoàng Thổ Chưởng', tt: 'Choáng, nứt giáp', toi: '34,22,10', bayLau: .36, mau: '#e8c27a', vien: '#33200b', quang: '200,150,70',
    loc: s => s < 1.3 ? 'sepia(.7) brightness(.95)' : '',
    tu: (a, px, py, sc) => { for (let i = 0; i < 12; i++) { const u = (sc * .8 + ng(i)) % 1, x = 230 + (ng(i + 3) - .5) * 220; nhon(x, SAN - u * 130 * a, sc * 3 + i, 10 + 12 * ng(i + 5), 11, `rgba(125,95,60,${a * (1 - u * .5)})`, `rgba(60,42,22,${a})`); } sang(() => tuChung(a, px, py, sc, DAT_, .7)); },
    bay: (u, A, B) => { const x0 = A[0] + 20, n = 9;                    // đá trồi dọc mặt đất chạy tới chân địch
      for (let i = 0; i < n; i++) { const v = i / (n - 1), tre = u - v * .82; if (tre <= 0) continue; const cao = (50 + 130 * v) * kepH(tre / .14), x = x0 + (B[0] - x0) * v;
        nhon(x - 9, SAN + 3, -1.75, cao * .7, 26, '#7d6240', '#3d2c18'); nhon(x + 8, SAN + 3, -1.42, cao, 32, '#9a7a4e', '#3d2c18');
        for (let k = 0; k < 4; k++) dom(x + (ng(i * 7 + k) - .5) * 50, SAN - 8 - 60 * kepH(tre / .2) * ng(i + k), 14, .6 * (1 - tre), ['200,175,135', '170,140,100', '120,95,65']); } },
    no: (u, bung, B) => { g.save(); g.globalAlpha = kepH(2 - u * 2); for (let i = 0; i < 6; i++) nhon(B[0] - 60 + i * 24, SAN + 3, -1.5708 + (i - 2.5) * .2, (110 + 130 * ng(i)) * kepH(u * 6), 40, i % 2 ? '#9a7a4e' : '#7d6240', '#3d2c18'); g.restore();
      for (let i = 0; i < 30; i++) { const q = -3.14 * ng(i + 3), v = 100 + 240 * ng(i + 6); nhon(B[0] + Math.cos(q) * v * bung, SAN - 60 + Math.sin(q) * v * bung + 330 * u * u, i + u * 9, 18 * (1 - u * .4), 14, `rgba(125,98,64,${1 - u})`, `rgba(60,42,22,${1 - u})`); }
      g.strokeStyle = `rgba(80,58,34,${1 - u * .6})`; g.lineWidth = 3; for (let i = 0; i < 8; i++) { let x = B[0] + (i - 3.5) * 30, y = SAN + 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { x += (ng(i * 9 + k) - .5) * 34; y += 6 + 8 * ng(i + k); g.lineTo(x, y); } g.stroke(); } },
    dau: (s, ex, sc) => { if (s < .2 || s > 1.7) return; const a = kepH((1.7 - s) / .3);           // sao quay trên đầu
      for (let i = 0; i < 3; i++) { const q = sc * 6 + i * 2.1, x = ex + Math.cos(q) * 42, y = SAN - 300 + Math.sin(q) * 11; g.save(); g.translate(x, y); g.rotate(sc * 4); g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 4.5 : 11, p = k * .628; g.lineTo(Math.cos(p) * r, Math.sin(p) * r); } g.closePath(); g.fillStyle = `rgba(255,205,60,${a})`; g.fill(); g.strokeStyle = `rgba(90,60,0,${a})`; g.lineWidth = 1.5; g.stroke(); g.restore(); } },
  },
  moc: {
    ten: 'Mộc', cp: 'Thanh Đằng', tt: 'Trói, trúng độc', toi: '8,24,8', bayLau: .36, mau: '#a8e86a', vien: '#173a08', quang: '110,200,50',
    loc: s => s < 1.5 ? `sepia(.6) hue-rotate(55deg) saturate(1.7)` : '',
    tu: (a, px, py, sc) => { sang(() => tuChung(a * .8, px, py, sc, MOC, .7)); for (let i = 0; i < 9; i++) { const q = sc * 4 + i * .7, r = (14 + i * 6) * a; g.save(); g.translate(px + Math.cos(q) * r, py + Math.sin(q) * r * .7); g.rotate(q + 1.5); g.fillStyle = `rgba(95,170,50,${a})`; g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, 7); g.fill(); g.restore(); } },
    bay: (u, A, B, sc) => { const x0 = A[0] + 20;
      for (let d = 0; d < 3; d++) { g.beginPath(); let c_ = [x0, SAN]; for (let i = 0; i <= 40 * u; i++) { const v = i / 40; c_ = [x0 + (B[0] - x0) * v, SAN - 4 - Math.abs(Math.sin(v * (11 + d * 3) + d * 2)) * (20 + 40 * v) - d * 4]; i ? g.lineTo(c_[0], c_[1]) : g.moveTo(c_[0], c_[1]); }
        g.strokeStyle = ['#355c1c', '#4e8228', '#2c4a18'][d]; g.lineWidth = 8 - d * 2; g.lineCap = 'round'; g.stroke(); dom(c_[0], c_[1], 22, .8, MOC); } },
    no: (u, bung, B) => { dom(B[0], B[1], 50 + 110 * bung, (1 - u) * .7, MOC); for (let i = 0; i < 28; i++) { const q = ng(i) * 6.283, r = 30 + 190 * bung * ng(i + 2); g.save(); g.translate(B[0] + Math.cos(q) * r, B[1] + Math.sin(q) * r + 100 * u * u); g.rotate(q + u * 8); g.fillStyle = `rgba(90,165,45,${1 - u})`; g.beginPath(); g.ellipse(0, 0, 11, 5, 0, 0, 7); g.fill(); g.restore(); } },
    dau: (s, ex, sc) => { if (s > 1.6) return; const a = kepH((1.6 - s) / .3), moc_ = kepH(s / .3);
      g.save(); g.globalAlpha = a; g.lineCap = 'round';
      for (let d = 0; d < 2; d++) { g.beginPath(); for (let i = 0; i <= 60 * moc_; i++) { const v = i / 60, q = v * 22 + d * 3.14, x = ex + Math.cos(q) * (36 - 12 * v), y = SAN - v * 200 + Math.sin(q) * 8; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = d ? '#4e8228' : '#2f5218'; g.lineWidth = 6; g.stroke(); }
      for (let i = 0; i < 9; i++) { const u = (sc * .9 + ng(i)) % 1; g.fillStyle = `rgba(130,70,170,${.85 * (1 - u)})`; g.beginPath(); g.arc(ex + (ng(i + 7) - .5) * 70, SAN - 150 - u * 150, 3 + 6 * u, 0, 7); g.fill(); }
      g.restore(); },
  },
  quang: {
    ten: 'Quang', cp: 'Thánh Quang', tt: 'Chói mắt', toi: '26,20,4', bayLau: .1, mau: '#fff0a8', vien: '#5a4000', quang: '255,225,110',
    loc: s => s < 1.2 ? `brightness(${1 + 1.1 * (1 - s / 1.2)}) sepia(.4)` : '',
    tu: (a, px, py, sc) => sang(() => { g.save(); g.translate(px, py); g.rotate(sc * 1.4); for (let i = 0; i < 10; i++) { g.rotate(.628); g.fillStyle = `rgba(255,232,140,${.5 * a})`; g.beginPath(); g.moveTo(0, 0); g.lineTo((70 + 40 * ng(i)) * a, -4); g.lineTo((70 + 40 * ng(i)) * a, 4); g.fill(); } g.restore(); tuChung(a, px, py, sc, QUANG, .85); }),
    bay: (u, A, B, sc) => sang(() => { const E = giua(A, [B[0] + 20, B[1]], kepH(u * 1.4));
      for (const [d, mau] of [[62, 'rgba(255,215,80,.35)'], [34, 'rgba(255,235,150,.75)'], [14, '#fff']]) { g.strokeStyle = mau; g.lineWidth = d * (1 + .1 * Math.sin(sc * 80)); g.lineCap = 'round'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(E[0], E[1]); g.stroke(); }
      dom(A[0], A[1], 62, .9, QUANG); dom(E[0], E[1], 80, .95, QUANG); }),
    no: (u, bung, B) => sang(() => { dom(B[0], B[1], 80 + 160 * bung, 1 - u, QUANG); for (let i = 0; i < 12; i++) { const q = i * .524 + u * .4, r = 60 + 260 * bung; g.strokeStyle = `rgba(255,240,170,${1 - u})`; g.lineWidth = 7 * (1 - u); g.beginPath(); g.moveTo(B[0] + Math.cos(q) * 30, B[1] + Math.sin(q) * 30); g.lineTo(B[0] + Math.cos(q) * r, B[1] + Math.sin(q) * r); g.stroke(); }
      g.fillStyle = `rgba(255,245,200,${.7 * (1 - u)})`; g.fillRect(B[0] - 26 * (1 - u), -20, 52 * (1 - u), SAN + 20); }),
    dau: (s, ex, sc) => { if (s < .1 || s > 1.3) return; const a = kepH((1.3 - s) / .4); sang(() => { for (let i = 0; i < 6; i++) { const q = sc * 5 + i * 1.05, x = ex + Math.cos(q) * 34, y = SAN - 272 + Math.sin(q) * 10; dom(x, y, 13, a, QUANG); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 11, y); g.lineTo(x + 11, y); g.moveTo(x, y - 11); g.lineTo(x, y + 11); g.stroke(); } }); },
  },
  am: {
    ten: 'Ám', cp: 'Ám Ảnh', tt: 'Mù mắt', toi: '10,2,18', bayLau: .32, mau: '#d3a8f0', vien: '#14021f', quang: '130,50,190', nenToi: .72,
    loc: s => s < 1.4 ? `brightness(${.3 + .7 * kepH(s / 1.4)}) sepia(.6) hue-rotate(230deg)` : '',
    tu: (a, px, py, sc) => { for (let i = 0; i < 26; i++) { const u = (sc * (.9 + ng(i)) + ng(i + 5)) % 1, q = ng(i + 9) * 6.283 - u * 3, r = (1 - u) * (60 + 80 * ng(i + 13)); dom(px + Math.cos(q) * r, py + Math.sin(q) * r * .75, 8 + 12 * u, a * u, AM); }
      g.strokeStyle = `rgba(180,90,230,${.8 * a})`; g.lineWidth = 3; g.beginPath(); g.arc(px, py, Math.max(1, 30 * a + 3 * Math.sin(sc * 30)), 0, 7); g.stroke(); dom(px, py, 12 + 32 * a, 1, AM); },
    bay: (u, A, B, sc) => { const v = u * u * .5 + u * .5; for (let i = 13; i >= 0; i--) { const [x, y] = giua(A, B, Math.max(0, v - i * .04)); dom(x + Math.sin(i * 2.1 + sc * 18) * i * 2, y + Math.cos(i * 1.3 + sc * 15) * i * 2.4, 52 - i * 2, .85 * (1 - i / 15), AM); }
      const [x, y] = giua(A, B, v); g.strokeStyle = 'rgba(200,110,255,.9)'; g.lineWidth = 3.5; g.beginPath(); g.arc(x, y, 34, sc * 20, sc * 20 + 4.4); g.stroke(); },
    no: (u, bung, B) => { for (let i = 0; i < 30; i++) { const q = ng(i + 1) * 6.283, r = 150 * bung * ng(i + 4); dom(B[0] + Math.cos(q) * r, B[1] + Math.sin(q) * r, 28 + 50 * bung * ng(i), (1 - u) * .9, AM); } vongNo(B, bung, u, '170,80,220', 190); },
    dau: (s, ex, sc) => { if (s < .08 || s > 1.5) return; const a = kepH((1.5 - s) / .4); for (let i = 0; i < 12; i++) { const q = sc * 2.4 + i * .53; dom(ex + Math.cos(q) * 30, SAN - 255 + Math.sin(q * 1.7) * 14, 20 + 8 * ng(i), .8 * a, AM); } },
  },
  vo: {
    ten: 'Vô', cp: 'Phá Khí Chưởng', tt: 'Xuyên giáp', toi: '16,18,22', bayLau: .2, mau: '#eef3ff', vien: '#232a36', quang: '220,230,255',
    loc: () => '',
    tu: (a, px, py, sc) => { for (let k = 0; k < 3; k++) { const u = (sc * 2.2 + k / 3) % 1; g.strokeStyle = `rgba(230,238,250,${a * u * .8})`; g.lineWidth = 2 + 3 * u; g.beginPath(); g.arc(px, py, (1 - u) * 85 + 8, 0, 7); g.stroke(); } sang(() => tuChung(a * .55, px, py, sc, KINH, .65)); },
    bay: (u, A, B) => { for (let i = 0; i < 5; i++) { const v = kepH(u * 1.3 - i * .09); if (v <= 0) continue; const [x, y] = giua(A, B, v), h = (26 + 70 * v) * (1 - i * .08);
        g.strokeStyle = `rgba(250,252,255,${.95 - i * .17})`; g.lineWidth = 9 - i * 1.4; g.beginPath(); g.ellipse(x, y, h * .34, h, 0, -1.7, 1.7); g.stroke(); g.fillStyle = `rgba(220,230,245,${.12})`; g.beginPath(); g.ellipse(x - 8, y, h * .3, h * .9, 0, 0, 7); g.fill(); } },
    no: (u, bung, B) => { for (let k = 0; k < 3; k++) { const v = kepH((u - k * .12) / .6); if (v > 0 && v < 1) vongNo(B, 1 - Math.pow(1 - v, 3), v, '245,248,255', 200); }
      for (let i = 0; i < 14; i++) { const x = B[0] + 20 + 260 * bung * (.4 + ng(i)), y = B[1] + (ng(i + 5) - .5) * 90 * (1 + u); g.strokeStyle = `rgba(250,252,255,${1 - u})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 50 * (1 - u), y); g.lineTo(x, y); g.stroke(); } },
    dau: () => {},
  },
};

// một tên công pháp mẫu cho mỗi hệ × dạng thi triển (lấy từ du_lieu/ky_nang_pho_bien.json)
const TEN_CP = {"hoa": {"Chưởng": "Hỏa Diễm Chưởng", "Ấn": "Liệt Diễm Ấn"}, "thuy": {"Chưởng": "Lưu Thủy Chưởng", "Ấn": "Cuồng Lan Ấn"}, "loi": {"Chỉ": "Dẫn Lôi Chỉ", "Ấn": "Kinh Lôi Ấn"}, "am": {"Chỉ": "Ám Ảnh Chỉ", "Ấn": "Huyền Ám Ấn"}, "quang": {"Chỉ": "Thánh Quang Chỉ", "Ấn": "Phá Tà Quang Ấn"}, "phong": {"Chưởng": "Phong Nhận Chưởng", "Ấn": "Toàn Phong Ấn"}, "bang": {"Chưởng": "Hàn Sương Chưởng", "Ấn": "Băng Tinh Ấn", "Chỉ": "Huyền Băng Chỉ"}, "tho": {"Chưởng": "Hoàng Thổ Chưởng", "Ấn": "Địa Chấn Ấn"}, "moc": {"Chỉ": "Thanh Đằng Chỉ", "Ấn": "Cổ Mộc Ấn", "Chưởng": "Trúc Hải Chưởng"}, "vo": {"Chưởng": "Phá Khí Chưởng", "Chỉ": "Liệt Không Chỉ", "Ấn": "Toái Khí Ấn"}};
const DANG_TD = { cp_chuong_hai: 'Chưởng', cp_chuong_mot: 'Chưởng', cp_an: 'Ấn', cp_chi: 'Chỉ' };
function anPhap(x, y, r, a, sc, H) {                                    // vòng trận đồ nhìn nghiêng (elip dẹt về phía địch)
  if (a <= 0 || r < 4) return;
  g.save(); g.translate(x, y); g.scale(.42, 1);
  const m = g.createRadialGradient(0, 0, 0, 0, 0, r); m.addColorStop(0, `rgba(${H.quang},${.1 * a})`); m.addColorStop(1, `rgba(${H.quang},${.45 * a})`);
  g.fillStyle = m; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  for (const [k, d] of [[1, 6], [.74, 2.5], [.34, 3]]) { g.strokeStyle = `rgba(${H.quang},${a})`; g.lineWidth = d; g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); }
  g.rotate(sc * 2.2); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 3.5;
  for (let i = 0; i < 8; i++) { g.rotate(.785); for (let k = 0; k < 3; k++) { const rr = r * (.79 + k * .07); g.beginPath(); g.moveTo(rr, -r * .13); if ((i >> k) & 1) g.lineTo(rr, r * .13); else { g.lineTo(rr, -r * .03); g.moveTo(rr, r * .03); g.lineTo(rr, r * .13); } g.stroke(); } }
  g.rotate(-sc * 5); g.strokeStyle = `rgba(255,255,255,${a * .8})`; g.lineWidth = 2.5; g.beginPath();
  for (let i = 0; i <= 4; i++) { const q = i * 1.5708 * 1; g.lineTo(Math.cos(q) * r * .55, Math.sin(q) * r * .55); } g.stroke();
  g.restore();
}
