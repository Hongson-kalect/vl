// Hiệu ứng hai chiêu kiếm khí (tách từ trang thử kk_opus.js / kk_sonnet.js, 2026-12-10). Động tác nằm ở dong_tac.json (DONG[ten].fx).
// Mỗi bộ vẽ trong toạ độ riêng: hiệu ứng = s * toạ độ xương + (x, y). KKFX.ve đổi sang màn hình trang gọi bằng ma trận M.
// Mốc thời gian hiệu ứng viết cứng theo động tác: kéo mốc trong trang dựng xương thì phải sửa T_HIT / T_BO / T_NO ở đây.
(() => {
let g = null, NVc = null, K = null;
const mauCache = {};
const kep = (v, a, b) => v < a ? a : v > b ? b : v;
const muotF = x => { x = kep(x, 0, 1); return x * x * (3 - 2 * x); };
const ra = x => 1 - (1 - kep(x, 0, 1)) ** 3;
const bam = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const phuKin = mau => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = mau; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); };
// mẫu chuôi / mũi / nắm tay theo thời gian (toạ độ xương), tính một lần mỗi chiêu
function mau(ten) {
  const khoa = JSON.stringify(DONG[ten].k);
  if (mauCache[ten] && mauCache[ten].khoa === khoa) return mauCache[ten];
  const ds = [], T = dai_dong(ten), cam = KHOP.gan.cam;
  for (let i = 0; i <= Math.ceil(T * 240); i++) {
    const p = tuThe(ten, Math.min(T, i / 240)), S = NVc.tinh(p, 0);
    ds.push({ nam: ap(S.G, ap(S.B.gan3, cam)), goc: ap(S.G, ap(S.B.kiem, [cam[0] + 46, cam[1]])), mui: S.mui, p });
  }
  return mauCache[ten] = { khoa, ds };
}
const lay = t => K.ds[kep(Math.round(t * 240), 0, K.ds.length - 1)];

// ================= bổ nhẹ (bản Opus) =================
const NHE = (() => {
const T_HIT = .73, DUNG_HS = .05, W = 960, H = 720, muot = muotF;
const E = { s: .43 * .85, x: 261.9 * .85 - 180, y: 106.8 * .85 + 96 };
const sc = q => [q[0] * E.s + E.x, q[1] * E.s + E.y];
const DAT_Y = () => sc([0, DAT])[1];
const CHAM = () => sc(lay(T_HIT + .02).mui);
const chauX = t => { const p = lay(t).p; return sc([KHOP.chau[0] + p.dx + p.gx, DAT])[0]; };
  // tụ khí: hạt mực-lam xoáy vào lưỡi kiếm
  function veTuKhi(t, s) {
    const a = muot((t - .22) / .2) * (1 - muot((t - T_HIT + .02) / .04));
    if (a <= 0 || !s) return;
    const c = sc(s.c), m = sc(s.m);
    for (let i = 0; i < 46; i++) {
      const chu = .45, pha = (t / chu + bam(i)) % 1;      // mỗi hạt sống 0.45s rồi sinh lại
      const vi = bam(i + 7), r0 = 90 + 130 * bam(i + 3), g0 = bam(i + 11) * Math.PI * 2 + pha * 2.2;
      const dich = [c[0] + (m[0] - c[0]) * (.2 + .8 * vi), c[1] + (m[1] - c[1]) * (.2 + .8 * vi)];
      const r = r0 * (1 - ra(pha));
      const x = dich[0] + Math.cos(g0) * r, y = dich[1] + Math.sin(g0) * r * .8;
      const op = a * Math.sin(pha * Math.PI) * .85;
      g.strokeStyle = `rgba(40,110,130,${op})`; g.lineWidth = 1.2 + 1.8 * bam(i + 5);
      g.beginPath(); g.moveTo(x, y);
      g.lineTo(x + Math.cos(g0) * 14 * (1 - pha), y + Math.sin(g0) * 11 * (1 - pha)); g.stroke();
    }
    // lưỡi kiếm phát sáng
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const [lw, op] of [[22, .1], [11, .22], [4, .55]]) {
      g.strokeStyle = `rgba(120,220,235,${op * a})`; g.lineWidth = lw * (1 + .15 * Math.sin(t * 60)); g.lineCap = 'round';
      g.beginPath(); g.moveTo(...c); g.lineTo(...m); g.stroke();
    }
    g.restore();
    // vòng khí dưới chân
    const dat = DAT_Y(), cx = chauX(t);
    for (let j = 0; j < 2; j++) {
      const ph = ((t - .3) / .22 + j * .5) % 1;
      if (t < .3) continue;
      g.strokeStyle = `rgba(50,120,135,${.4 * a * (1 - ph)})`; g.lineWidth = 2;
      g.beginPath(); g.ellipse(cx, dat, 40 + 120 * ph, 8 + 18 * ph, 0, 0, 7); g.stroke();
    }
  }

  // vệt kiếm: dải nối mũi kiếm các mẫu vừa qua (chỉ khi bổ)
  function veVet(t) {
    const t1 = Math.min(t, T_HIT), t0 = Math.max(.635, t1 - .05);
    const mo = 1 - muot((t - T_HIT - DUNG_HS - .02) / .12);
    if (t1 <= .64 || mo <= 0) return;
    const ds = [];
    for (let s = t0; s <= t1 + 1e-6; s += 1 / 240) { const q = lay(s); if (q) ds.push({ c: q.nam, m: q.mui }); }
    if (ds.length < 2) return;
    const n = ds.length;
    for (const [trong, mauV, op] of [[.35, '30,40,48', .5], [.7, '90,190,210', .45], [.9, '255,255,255', .7]]) {
      g.fillStyle = `rgba(${mauV},${op * mo})`;
      g.beginPath();
      ds.forEach((q, i) => { const p = sc(q.m); g[i ? 'lineTo' : 'moveTo'](...p); });
      for (let i = n - 1; i >= 0; i--) {
        const q = ds[i], m = sc(q.m), c = sc(q.c), k = trong + (1 - trong) * (1 - i / (n - 1)) ** 2;  // đuôi vệt mảnh lại
        g.lineTo(m[0] + (c[0] - m[0]) * k * .42 * (i / (n - 1)), m[1] + (c[1] - m[1]) * k * .42 * (i / (n - 1)));
      }
      g.fill();
    }
  }

  // chạm: chớp sáng, sóng đất, nứt đất, bụi
  function veCham(t) {
    const u = t - T_HIT;
    if (u < 0) return;
    const dat = DAT_Y(), P = CHAM(), x0 = P[0];
    // nứt đất (vệt mực) toả ra trước
    const nu = ra(u / .08), mo = 1 - muot((u - .7) / .45);
    if (mo > 0) {
      g.strokeStyle = `rgba(35,30,26,${.8 * mo})`; g.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        let x = x0 - 10, y = dat + 2; const huong = (i < 4 ? 1 : -1), dai = (60 + 120 * bam(i + 40)) * nu * (huong > 0 ? 1.4 : .6);
        g.lineWidth = 3.2 - i * .3; g.beginPath(); g.moveTo(x, y);
        for (let j = 1; j <= 5; j++) { x += huong * dai / 5; y = dat + 2 + (bam(i * 9 + j) - .5) * 10 * (j / 5) + (i % 2 ? 4 : -1) * j / 5; g.lineTo(x, y); }
        g.stroke();
      }
    }
    // sóng chấn trên mặt đất
    for (let j = 0; j < 2; j++) {
      const v = (u - j * .05) / .35; if (v < 0 || v > 1) continue;
      g.strokeStyle = `rgba(60,50,40,${.55 * (1 - v)})`; g.lineWidth = 5 * (1 - v) + 1;
      g.beginPath(); g.ellipse(x0, dat, 30 + 260 * ra(v), 6 + 26 * ra(v), 0, 0, 7); g.stroke();
    }
    // bụi bắn
    for (let i = 0; i < 38; i++) {
      const tu = u - .01 * bam(i + 60); if (tu < 0 || tu > .9) continue;
      const goc = -Math.PI * (.05 + .9 * bam(i + 61)), v = 180 + 520 * bam(i + 62), gq = 900;
      const x = x0 + Math.cos(goc) * v * tu, y = dat + Math.sin(goc) * v * .55 * tu + .5 * gq * tu * tu;
      if (y > dat + 4) continue;
      const r = 3 + 9 * bam(i + 63) + 14 * tu;
      g.fillStyle = `rgba(120,104,82,${.5 * (1 - tu / .9)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    // chớp sáng
    if (u < .12) {
      const k = 1 - u / .12;
      const gr = g.createRadialGradient(P[0], P[1] - 20, 0, P[0], P[1] - 20, 220);
      gr.addColorStop(0, `rgba(255,255,250,${.95 * k})`); gr.addColorStop(.35, `rgba(170,235,245,${.45 * k})`); gr.addColorStop(1, 'rgba(170,235,245,0)');
      g.fillStyle = gr; g.fillRect(P[0] - 240, P[1] - 260, 480, 480);
      phuKin(`rgba(255,255,255,${.25 * k * k})`);
    }
  }

  // kiếm khí: lưỡi trăng dựng đứng trượt sát đất về phía trước, để lại vết cày + bụi
  function veKiemKhi(t) {
    const u = t - T_HIT - .015;
    if (u < 0) return;
    const dat = DAT_Y(), x0 = CHAM()[0] + 30;
    const di = Math.max(0, u - DUNG_HS + .015), v0 = 1700, x = x0 + v0 * di + 40 * ra(di / .05);   // thành hình trong lúc khựng rồi phóng đi
    const lon = .45 + .55 * ra(u / .06) + .15 * di, cao = 300 * lon, be = 58 * lon;
    const mo = kep(1 - (x - W) / 200, 0, 1);
    // vết cày trên đất
    const vm = 1 - muot((u - .5) / .5);
    if (vm > 0) {
      g.strokeStyle = `rgba(40,34,28,${.55 * vm})`; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x0, dat + 1); for (let xx = x0; xx < Math.min(x, W + 20); xx += 18) g.lineTo(xx, dat + 1 + (bam(xx) - .5) * 3); g.stroke();
      g.strokeStyle = `rgba(40,34,28,${.25 * vm})`; g.lineWidth = 8;
      g.beginPath(); g.moveTo(x0, dat + 3); g.lineTo(Math.min(x, W + 20), dat + 3); g.stroke();
    }
    // bụi tung dọc đường (sinh theo vị trí, sống 0.5s)
    for (let i = 0; i < 40; i++) {
      const xs = x0 + i * 26; if (xs > x) break;
      const ts = (xs - x0) / v0 + DUNG_HS, tu = u - ts; if (tu > .55) continue;
      const r = 6 + 14 * bam(i + 90) + 30 * tu, y = dat - 4 - (40 + 60 * bam(i + 91)) * ra(tu / .4);
      g.fillStyle = `rgba(128,112,90,${.35 * (1 - tu / .55)})`; g.beginPath(); g.arc(xs + 30 * tu, y, r, 0, 7); g.fill();
    }
    if (mo <= 0) return;
    const cy = dat - cao * .48;
    // vệt tàn phía sau
    for (let j = 5; j >= 1; j--) {
      const xx = x - j * 38 * lon, op = .14 * (1 - j / 6) * mo;
      trang(xx, cy, cao * (1 - j * .03), be * .8, `rgba(60,150,170,${op})`, `rgba(255,255,255,0)`);
    }
    // tia tốc độ
    g.strokeStyle = `rgba(40,90,105,${.5 * mo})`; g.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const yy = cy - cao * .45 + cao * .9 * bam(i + 120), l = 80 + 160 * bam(i + 121);
      g.beginPath(); g.moveTo(x - 30 - l, yy); g.lineTo(x - 30, yy); g.stroke();
    }
    g.save(); g.globalCompositeOperation = 'lighter';
    trang(x, cy, cao * 1.12, be * 1.6, `rgba(70,170,190,${.25 * mo})`, null);
    g.restore();
    trang(x, cy, cao, be, `rgba(26,48,58,${.85 * mo})`, null);                          // viền mực
    trang(x - be * .18, cy, cao * .93, be * .7, `rgba(150,230,240,${.95 * mo})`, null);
    trang(x - be * .3, cy, cao * .82, be * .38, `rgba(255,255,255,${mo})`, null);
  }
  // hình trăng lưỡi liềm: lồi về phải, cao h, bề dày giữa b
  function trang(x, y, h, b, mauTo) {
    g.fillStyle = mauTo;
    g.beginPath();
    g.moveTo(x - b * .9, y - h / 2);
    g.quadraticCurveTo(x + b * 1.6, y, x - b * .9, y + h / 2);
    g.quadraticCurveTo(x + b * .2, y, x - b * .9, y - h / 2);
    g.fill();
  }
return {
  E: () => E,
  sau(t) { const s = lay(Math.min(t, T_HIT)); veTuKhi(t, { c: s.nam, m: s.mui }); },
  truoc(t) { veVet(t); veCham(t); veKiemKhi(t); },
};
})();

// ================= gồng lực (bản Sonnet) =================
const MANH = (() => {
const T_TU = .66, T_BO = 1.80, T_NO = 1.935, DAT_Y = 660, em = muotF, ngau = bam;
let E = null;
const manC = q => [q[0] * E.s + E.x, q[1] * E.s + E.y];
const muc = t => em((t - T_TU) / (T_BO - T_TU - .1));
function kiem(t) { const s = lay(t); return { p: s.p, goc: manC(s.goc), mui: manC(s.mui), nam: manC(s.nam) }; }
function cham(x, y, r, mau, a) {                                       // đốm sáng mềm
  if (a <= 0 || r <= 0) return;
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${mau},${a})`); gr.addColorStop(1, `rgba(${mau},0)`);
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function net(ds, rong, mau, a) {
  g.strokeStyle = `rgba(${mau},${kep(a, 0, 1)})`; g.lineWidth = rong; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); ds.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke();
}

// ---------- tụ khí
function tuKhiSau(t, K_) {
  const m = muc(t); if (m <= 0 || t > T_NO) return;
  const tam = manC([660 + K_.p.gx + K_.p.dx, 700 + K_.p.dy]), x = tam[0];
  g.save(); g.globalCompositeOperation = 'lighter';
  cham(x, tam[1], 190, '60,150,230', .3 * m);
  // lửa khí bốc quanh người
  for (let i = 0; i < 46; i++) {
    const pha = (t * (1.3 + ngau(i) * 1.1) + ngau(i + 7)) % 1, lech = (ngau(i + 3) - .5) * 210;
    const px = x + lech * (1 - pha * .55) + Math.sin(t * 9 + i) * 6, py = DAT_Y - pha * (170 + 210 * ngau(i + 5));
    net([[px, py], [px + Math.sin(t * 13 + i) * 4, py - 14 - 46 * m * ngau(i + 11)]], 1.5 + 4 * (1 - pha) * ngau(i + 13), i % 3 ? '80,175,255' : '200,240,255', m * .75 * Math.sin(Math.PI * pha));
  }
  // vòng khí dưới chân
  for (let i = 0; i < 3; i++) {
    const pha = (t * 1.7 + i / 3) % 1, r = 230 * (1 - pha) + 40;
    g.strokeStyle = `rgba(130,205,255,${.7 * m * pha})`; g.lineWidth = 2 + 3 * pha;
    g.beginPath(); g.ellipse(x, DAT_Y + 2, r, r * .15, 0, 0, 7); g.stroke();
  }
  g.restore();
}
function tuKhiTruoc(t, K_) {
  const m = muc(t);
  // đá vụn bay lơ lửng
  if (t > T_TU && t < T_BO + .12) for (let i = 0; i < 22; i++) {
    const pha = ((t - T_TU) * (.5 + .5 * ngau(i + 21)) + ngau(i + 22)) % 1;
    const x = manC([660, 0])[0] + (ngau(i + 23) - .5) * 360, y = DAT_Y - pha * (60 + 150 * ngau(i + 24)) * m, s = 2 + 5 * ngau(i + 25);
    g.save(); g.translate(x, y); g.rotate(t * 3 * (ngau(i) - .5) + i);
    g.fillStyle = `rgba(44,38,30,${m * Math.sin(Math.PI * pha)})`; g.fillRect(-s / 2, -s / 3, s, s * .66); g.restore();
  }
  const f = t < T_NO ? m : 1 - em((t - T_NO) / .5);
  if (f <= 0) return;
  const A = K_.goc, B = K_.mui, vx = B[0] - A[0], vy = B[1] - A[1], l = Math.hypot(vx, vy) || 1, nx = -vy / l, ny = vx / l;
  g.save(); g.globalCompositeOperation = 'lighter';
  // lưỡi kiếm phát sáng
  g.shadowColor = '#4fb4ff'; g.shadowBlur = 30 * f;
  net([A, B], 4 + 11 * f * (.85 + .15 * Math.sin(t * 40)), '70,150,235', .55 * f);
  net([A, B], 2 + 3 * f, '225,248,255', .85 * f);
  g.shadowBlur = 0;
  if (t < T_NO) {
    // khí từ bốn phía hút vào lưỡi kiếm
    for (let i = 0; i < 70; i++) {
      const toc = 1.7 + 1.6 * ngau(i + 31), pha = (t * toc + ngau(i + 32)) % 1, q = .12 + .88 * ngau(i + 33);
      const dich = [A[0] + vx * q, A[1] + vy * q], gc = ngau(i + 34) * 6.283 + pha * 1.1, r = (80 + 190 * ngau(i + 35)) * (1 - pha * pha);
      const r2 = r + 10 + 34 * pha;
      net([[dich[0] + Math.cos(gc) * r, dich[1] + Math.sin(gc) * r], [dich[0] + Math.cos(gc - .09) * r2, dich[1] + Math.sin(gc - .09) * r2]], 1 + 2.2 * pha, i % 4 ? '120,200,255' : '255,255,255', m * pha);
    }
    // điện quang bò dọc lưỡi
    const nhip = Math.floor(t * 26);
    for (let j = 0; j < 4; j++) {
      if (ngau(nhip * 7 + j) > m) continue;
      const ds = [];
      for (let i = 0; i <= 8; i++) { const q = i / 8, d = (ngau(nhip * 13 + j * 31 + i) - .5) * 38 * Math.sin(Math.PI * q); ds.push([A[0] + vx * q + nx * d, A[1] + vy * q + ny * d]); }
      net(ds, 1.6, '210,240,255', .9 * m);
    }
    // chớp sao báo đòn ngay trước khi bổ
    const s = 1 - Math.abs(t - (T_BO - .08)) / .09;
    if (s > 0) {
      cham(B[0], B[1], 90 * s, '190,230,255', s);
      net([[B[0] - 110 * s, B[1]], [B[0] + 110 * s, B[1]]], 3 * s, '255,255,255', s);
      net([[B[0], B[1] - 60 * s], [B[0], B[1] + 60 * s]], 2.5 * s, '255,255,255', s);
    }
  }
  g.restore();
}

// ---------- vệt kiếm khi bổ
function vetKiem(t) {
  if (t < T_BO || t > T_NO + .2) return;
  const tat = 1 - em((t - T_NO - .02) / .18), cuoi = Math.min(t, T_NO + .02), dau = Math.max(T_BO, t - .2), N = 24, ds = [];
  if (cuoi <= dau) return;
  for (let i = 0; i <= N; i++) {
    const s = dau + (cuoi - dau) * i / N, K_ = kiem(s), q = .32;
    ds.push({ a: [K_.goc[0] + (K_.mui[0] - K_.goc[0]) * q, K_.goc[1] + (K_.mui[1] - K_.goc[1]) * q], b: [K_.mui[0] + (K_.mui[0] - K_.goc[0]) * .08, K_.mui[1] + (K_.mui[1] - K_.goc[1]) * .08], f: i / N });
  }
  g.save();
  for (let i = 1; i <= N; i++) {
    const u = ds[i - 1], v = ds[i];
    g.fillStyle = `rgba(90,175,255,${.75 * v.f * tat})`;
    g.beginPath(); g.moveTo(...u.a); g.lineTo(...u.b); g.lineTo(...v.b); g.lineTo(...v.a); g.fill();
  }
  g.globalCompositeOperation = 'lighter'; g.shadowColor = '#6cc4ff'; g.shadowBlur = 18;
  for (let i = 1; i <= N; i++) net([ds[i - 1].b, ds[i].b], 9 * ds[i].f, '235,250,255', ds[i].f * tat);
  g.restore();
}

// ---------- kiếm khí: trăng khuyết dựng đứng lao tới
const xKhi = tau => 600 + 1000 * tau - 260 * tau * tau;
function trang(x, y, R, day, mau, a) {                                // lưỡi liềm lồi về trước
  g.fillStyle = `rgba(${mau},${kep(a, 0, 1)})`;
  g.beginPath();
  g.moveTo(x - R * .62, y - R);
  g.bezierCurveTo(x + R * .22, y - R * .72, x + R * .34, y + R * .5, x - R * .46, y + R * .93);
  g.bezierCurveTo(x + R * .34 - day, y + R * .4, x + R * .22 - day, y - R * .56, x - R * .62, y - R);
  g.fill();
}
function kiemKhi(t) {
  const tau = t - T_NO; if (tau < 0 || tau > .9) return;
  const x = xKhi(tau), R = 105 + 105 * ra(tau / .22), y = DAT_Y - R * .9, mo = 1 - em((tau - .52) / .25);
  g.save();
  // bóng đậm phía sau cho khối khí tách khỏi nền
  for (let i = 5; i >= 1; i--) { const tr = tau - i * .028; if (tr > 0) trang(xKhi(tr), y, R * (1 - i * .07), R * .3, '45,110,200', .3 * mo * (1 - i / 6)); }
  g.shadowColor = '#2d8cff'; g.shadowBlur = 36;
  trang(x + 6, y, R * 1.06, R * .66, '50,135,235', .9 * mo);
  g.globalCompositeOperation = 'lighter';
  trang(x + 4, y, R, R * .44, '110,200,255', .85 * mo);
  g.shadowBlur = 14;
  trang(x + 6, y, R * .94, R * .2, '255,255,255', mo);
  g.shadowBlur = 0;
  // tia gió kéo phía sau
  for (let i = 0; i < 26; i++) {
    const yy = y + (ngau(i + 61) - .5) * R * 1.9, pha = (tau * (4 + 3 * ngau(i + 62)) + ngau(i + 63)) % 1;
    const x1 = x - 20 - pha * 190, dai = (40 + 130 * ngau(i + 64)) * (1 - pha);
    if (x1 > 500) net([[x1, yy], [Math.max(500, x1 - dai), yy]], 1 + 3 * ngau(i + 65), i % 3 ? '140,210,255' : '255,255,255', .75 * mo * (1 - pha));
  }
  g.restore();
}

// ---------- chấn đất: rãnh nứt chạy theo kiếm khí, đá văng, bụi
function ranh(t) {
  const tau = t - T_NO; if (tau < 0) return;
  const a = 1 - em((t - 2.9) / .45), toi_ = Math.min(980, xKhi(Math.min(tau, .9))), x0 = 515;
  const tren = [], duoi = [];
  for (let x = x0, i = 0; x <= toi_; x += 17, i++) {
    const h = (3 + 9 * ngau(i + 70)) * (1 - (x - x0) / 700), y = DAT_Y + 7 + (ngau(i + 71) - .5) * 9;
    tren.push([x, y - h * .5]); duoi.push([x, y + h * .5]);
  }
  if (tren.length < 2) return;
  g.fillStyle = `rgba(18,14,10,${.9 * a})`; g.beginPath(); [...tren, ...duoi.reverse()].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.fill();
  g.save(); g.globalCompositeOperation = 'lighter';
  const nong = 1 - em(tau / .8);
  net(tren, 2.5, '90,180,255', nong * .9);
  g.restore();
  for (let i = 0; i < 12; i++) {                                       // nhánh nứt quanh điểm chém
    const gc = (i % 2 ? 0 : Math.PI) + (ngau(i + 81) - .5) * .5, l = (40 + 110 * ngau(i + 82)) * ra(tau / .1);
    const ds = [[560, DAT_Y + 6]];
    for (let j = 1; j <= 4; j++) ds.push([560 + Math.cos(gc) * l * j / 4, DAT_Y + 6 + (i % 5) * 7 * j / 4 + (ngau(i * 9 + j) - .5) * 8]);
    net(ds, 2.2, '20,16,10', .8 * a);
  }
}
function da(t) {
  const tau = t - T_NO; if (tau < 0 || tau > 1.1) return;
  for (let i = 0; i < 42; i++) {
    const tre = i < 22 ? 0 : (i - 22) * .02, s = tau - tre; if (s < 0) continue;
    const x0 = i < 22 ? 560 : xKhi(tre) - 20, vx = (ngau(i + 91) - .38) * (i < 22 ? 520 : 240), vy = -(150 + 460 * ngau(i + 92));
    const x = x0 + vx * s, y = DAT_Y + vy * s + 800 * s * s, c = 3 + 8 * ngau(i + 93) ** 2;
    if (y > DAT_Y + 14) continue;
    g.save(); g.translate(x, y); g.rotate(s * 14 * (ngau(i + 94) - .5));
    g.fillStyle = '#3a332a'; g.beginPath(); g.moveTo(-c, c * .3); g.lineTo(-c * .2, -c * .7); g.lineTo(c, -c * .1); g.lineTo(c * .3, c * .6); g.fill(); g.restore();
  }
}
function bui(t) {
  const tau = t - T_NO; if (tau < 0) return;
  for (let i = 0; i < 60; i++) {
    const tai = i < 28, tre = tai ? 0 : (i - 28) * .015, s = tau - tre; if (s < 0) continue;
    const doi = .55 + .7 * ngau(i + 101); if (s > doi) continue;
    const huong = tai ? (ngau(i + 102) - .45) * 2 : -.15 - .5 * ngau(i + 102);
    const x0 = tai ? 560 + (ngau(i + 105) - .5) * 130 : Math.min(970, xKhi(tre) - 30), x = x0 + huong * (tai ? 220 : 90) * ra(s / doi);
    const y = DAT_Y - 6 - (10 + 55 * ngau(i + 103)) * ra(s / doi);
    cham(x, y, 12 + 40 * ngau(i + 104) * (.4 + ra(s / doi)), '196,182,154', .5 * (1 - s / doi));
  }
  // bụi quét khi hạ tấn
  const s0 = t - .3; if (s0 > 0 && s0 < .5) for (let i = 0; i < 10; i++) cham(manC([660, 0])[0] + (i - 4.5) * 22 * (1 + s0 * 2), DAT_Y - 5, 10 + 24 * s0, '196,182,154', .35 * (1 - s0 * 2));
}
function noChop(t) {
  const tau = t - T_NO; if (tau < 0 || tau > .5) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  const f = 1 - tau / .28;
  if (f > 0) {
    cham(560, DAT_Y - 40, 120 + 330 * ra(tau / .2), '170,220,255', .85 * f);
    for (let i = 0; i < 18; i++) {                                     // tia nổ
      const gc = -Math.PI * (.04 + .92 * ngau(i + 111)), r1 = 30 + 260 * ra(tau / .2) * (.4 + ngau(i + 112)), r0 = r1 * (.35 + tau * 2);
      net([[560 + Math.cos(gc) * r0, DAT_Y + Math.sin(gc) * r0], [560 + Math.cos(gc) * r1, DAT_Y + Math.sin(gc) * r1]], 4 * f, '235,250,255', f);
    }
  }
  g.strokeStyle = `rgba(215,240,255,${.8 * (1 - tau / .5)})`; g.lineWidth = 7 * (1 - tau / .5);
  g.beginPath(); g.ellipse(560, DAT_Y + 3, 40 + 420 * ra(tau / .5), 8 + 56 * ra(tau / .5), 0, 0, 7); g.stroke();
  g.restore();
  if (tau < .05) phuKin(`rgba(240,250,255,${.65 * (1 - tau / .05)})`);
}
return {
  E: () => E || (E = { s: .4, x: 300 - 660 * .4, y: 660 - DAT * .4 }),
  sau(t) {
    const toi = muc(t) * (1 - em((t - 2.35) / .7)) * (t < T_NO ? .45 : .32);      // trời tối lại khi tụ lực
    if (toi > .01) phuKin(`rgba(8,14,30,${toi})`);
    const K_ = kiem(t); ranh(t); tuKhiSau(t, K_); vetKiem(t);
  },
  truoc(t) { const K_ = kiem(t); tuKhiTruoc(t, K_); noChop(t); kiemKhi(t); da(t); bui(t); },
};
})();

window.KKFX = {
  // lop: 'sau' (sau lưng nhân vật) | 'truoc'; M = {a, d, e, f}: toạ độ xương của chiêu (gx tính từ 0) → màn hình
  ve(ctx, lop, NV, ten, t, M) {
    const D = DONG[ten]; if (!D || !D.fx) return;
    g = ctx; NVc = NV; K = mau(ten);
    const B = D.fx === 'nhe' ? NHE : MANH, e = B.E();
    g.save();
    g.setTransform(M.a / e.s, 0, 0, M.d / e.s, M.e - M.a * e.x / e.s, M.f - M.d * e.y / e.s);
    B[lop](t);
    g.restore();
  },
};
})();
