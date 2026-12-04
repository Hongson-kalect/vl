/* XƯƠNG — nhân vật 2D ghép mảnh, cử động bằng khớp xoay (the_gioi/108). Mảnh: xuong_manh.js (tools/thu/cat_xuong.py).
   Vẽ lên canvas 2D 900×900, quay mặt sang phải. Có hai thứ giả vật lý: vạt áo (lò xo theo gia tốc) và áo choàng (chuỗi điểm Verlet).
   Mọi góc: độ, 0 = sang phải, 90 = xuống. Mọi số: tạm. */
(function (root) {
  'use strict';
  const S = 0.5, GOC = { x: 385, y: 1100 }, NEO = { x: 430, y: 780 }, CO = 900;   // GOC: điểm giữa hai chân trên ảnh nguồn; NEO: chỗ đặt nó trên canvas
  const CAO = (GOC.y - 60) * S;                                                   // chiều cao người trên canvas
  const NGHI = { t1: 125, t2: 134, p1: 52, p2: -3 };                              // hướng các đoạn tay trong hình gốc
  const VAI = { p: [305, 290], t: [440, 300] }, BAN = { p: [662, 398], t: [90, 528] }; // vai gần (tay kiếm) / vai xa; tâm nắm tay trong ảnh
  const BUOC = 230, CHU_KY = BUOC / 0.6 * S, NHIP_TOI_DA = 2.2;                   // sải chân (ảnh nguồn); quãng một chu kỳ (px canvas); chu kỳ/giây tối đa
  // dáng: p1/p2 tay phải cầm kiếm (trên, dưới) · k kiếm · t1/t2 tay trái · than nghiêng thân · dau · dx, dy dời cả người · ct, cp bước chân (dx, nhấc) · nga góc đổ
  const D = (o) => Object.assign({ p1: 72, p2: 12, k: -32, t1: 84, t2: 48, than: 0, dau: 0, dx: 0, dy: 0, lun: 0, ct: 0, cpx: 0, nt: 0, np: 0, nga: 0 }, o || {});
  const KHOA = {
    chem: [[0, D()], [0.30, D({ p1: -132, p2: -78, k: -158, t1: 62, t2: 14, than: -9, dau: 4, dx: -22, lun: 10, ct: -18 })],
           [0.42, D({ p1: 22, p2: -2, k: 22, t1: 128, t2: 112, than: 15, dau: -7, dx: 52, lun: 24, ct: -50, cpx: 42, np: 14 })],
           [0.66, D({ p1: 62, p2: 38, k: 66, t1: 118, t2: 96, than: 11, dau: -5, dx: 44, lun: 18, ct: -44, cpx: 38 })], [1, D()]],
    trung: [[0, D()], [0.14, D({ than: -17, dau: -13, dx: -46, p1: 108, p2: 62, k: 24, t1: 52, t2: 4, lun: 8, cpx: -16 })], [0.5, D({ than: -8, dau: -4, dx: -34, p1: 92, p2: 38, k: -4, t1: 70, t2: 30, lun: 14 })], [1, D()]]
  };
  const DAI = { tho: 3.2, di: 0.9, chem: 0.85, trung: 0.6, thu: 1, gong: 1, nga: 1.9 };
  const kep = x => x < 0 ? 0 : x > 1 ? 1 : x, muot = x => x * x * (3 - 2 * x), tron = (a, b, f) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * f; return o; };
  // ngã: ba nhịp chồng lên nhau để không có chỗ đứng khựng — loạng choạng, đổ nhanh dần như rơi, chạm đất nảy nhẹ rồi buông tay
  function dangNga(t) {
    const a = 1 - Math.pow(1 - kep(t / 0.42), 2), u = kep((t - 0.18) / 0.82), r = Math.pow(u, 2.3), v = kep((t - 1.0) / 0.5), nay = Math.sin(v * Math.PI * 2) * Math.pow(1 - v, 2), z = muot(kep((t - 0.95) / 0.8)), g = muot(u);
    return D({ nga: -87 * r + (v > 0 ? Math.abs(nay) * 9 : 0), than: -17 * a + 17 * g - nay * 5, dau: -16 * a + 4 * g + 22 * Math.sin(v * Math.PI) * (1 - v) + 6 * z,
      dx: -34 * a * (1 - g), lun: 44 * a - 30 * g, p1: 72 + 46 * a - 130 * g + 138 * z, p2: 12 + 52 * a - 140 * g + 160 * z, k: -32 + 56 * a - 90 * g + 150 * z,
      t1: 84 - 34 * a + 20 * g + 20 * z, t2: 48 - 50 * a + 40 * g + 50 * z, ct: -20 * a + 20 * g, cpx: 34 * a - 14 * g, np: 46 * Math.sin(g * Math.PI), nt: 16 * Math.sin(g * Math.PI) });
  }
  function dang(ten, t) {                                     // t: giây tính từ lúc vào dáng
    if (ten === 'nga') return dangNga(t);
    if (KHOA[ten]) { const u = Math.min(1, t / DAI[ten]), K = KHOA[ten]; let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const [a, A] = K[i], [b, B] = K[i + 1]; return tron(A, B, muot(kep((u - a) / (b - a)))); }
    const tho = Math.sin(t / DAI.tho * Math.PI * 2);
    if (ten === 'thu') return D({ p1: 40, p2: -42, k: -94, t1: 66, t2: 8, than: -4, lun: 20 + tho * 2, ct: -26, cpx: 24 });
    if (ten === 'gong') return D({ p1: 128, p2: 44, k: -6, t1: 58, t2: 2, than: -6 + tho, lun: 30 + tho * 3, ct: -34, cpx: 32 });
    return D({ dy: tho * 1.5, lun: tho * 2.5, p1: 72 - tho * 1.5, p2: 12 - tho * 3, k: -32 - tho * 2, t1: 84 + tho * 1.8, t2: 48 + tho * 2.5, dau: tho * 0.8, than: tho * 0.4 });
  }
  // một bàn chân theo pha 0..1: 60% chu kỳ chống đất (trôi lùi đều bằng tốc độ người), 40% đưa lên trước
  function buocChan(p) {
    p -= Math.floor(p);
    if (p < 0.6) return { x: BUOC * (0.5 - p / 0.6), nhac: 0, xoay: 0 };
    const u = (p - 0.6) / 0.4, m = -(BUOC * 0.4 / 0.6), u2 = u * u, u3 = u2 * u;      // đường Hermite: vận tốc nối liền với đoạn chống đất
    const x = (2 * u3 - 3 * u2 + 1) * (-BUOC / 2) + (u3 - 2 * u2 + u) * m + (-2 * u3 + 3 * u2) * (BUOC / 2) + (u3 - u2) * m, s = Math.sin(u * Math.PI);
    return { x, nhac: 46 * s * s, xoay: 16 * Math.sin(u * Math.PI * 2) * s };
  }

  function tao(o) {
    o = o || {}; const M = root.XUONG_MANH, anh = {}; let xong = 0;
    const cho = Promise.all(Object.keys(M).map(k => new Promise(r => { const i = new Image(); i.onload = () => { xong++; r(); }; i.onerror = r; i.src = M[k].anh; anh[k] = i; })));
    const cv = document.createElement('canvas'); cv.width = cv.height = CO; const x = cv.getContext('2d');
    let ten = 'tho', tt = 0, cur = D(), truocX = null, vx = 0, ax = 0, hem = 0, vhem = 0, gio = 0, pha = 0, wDi = 0, roi = null, tayK = null;
    const N = 9, DOT = 45, vai = Array.from({ length: N }, (_, i) => ({ x: 290 - i * 14, y: 235 + i * DOT * 1.4, ox: 290 - i * 14, oy: 235 + i * DOT * 1.4 }));

    const rad = d => d * Math.PI / 180;
    // vẽ mảnh trong hệ toạ độ ảnh nguồn: đặt khớp tại (kx, ky) rồi xoay
    function manh(k, kx, ky, goc, ve) {
      const m = M[k]; x.save(); x.translate(kx, ky); x.rotate(rad(goc)); x.translate(-m.khop[0], -m.khop[1]);
      if (ve) ve(m); else x.drawImage(anh[k], m.x, m.y, m.w, m.h); x.restore();
    }
    const quay = (px, py, cx, cy, d) => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c]; };
    function tay(a, b, vaiGan, ban, dich1, dich2, kiem) {   // a: đoạn trên, b: đoạn dưới; dich: hướng tuyệt đối trong hệ thân
      const A = M[a], B = M[b], r1 = dich1 - NGHI[a.slice(-2)], r2 = dich2 - NGHI[b.slice(-2)];
      const kh = quay(vaiGan[0] + B.khop[0] - A.khop[0], vaiGan[1] + B.khop[1] - A.khop[1], vaiGan[0], vaiGan[1], r1);
      const nam = quay(ban[0] - B.khop[0] + kh[0], ban[1] - B.khop[1] + kh[1], kh[0], kh[1], r2);
      if (kiem != null) {                                  // kiếm vẽ trước cẳng tay để nắm đấm che chuôi
        const bx = nam[0] + Math.cos(rad(kiem)) * 28, by = nam[1] + Math.sin(rad(kiem)) * 28, T = x.getTransform(), q = T.transformPoint(new DOMPoint(bx, by));
        tayK = { x: q.x, y: q.y, a: kiem + Math.atan2(T.b, T.a) * 180 / Math.PI };
        if (!roi) veKiem(bx, by, kiem);
      }
      manh(b, kh[0], kh[1], r2); manh(a, vaiGan[0], vaiGan[1], r1);
    }
    function kiemRoi(dt) {                                 // kiếm tuột tay: rơi tự do; đầu chạm đất trước thì đổ quanh điểm chạm tới khi nằm ngang
      const san = NEO.y - 6, DAIK = 385 * S, thap = a => Math.max(0, Math.sin(rad(a)) * DAIK, -Math.sin(rad(a)) * 40);
      if (!roi.cham) { roi.vy += 1700 * dt; roi.x += roi.vx * dt; roi.y += roi.vy * dt; roi.a += roi.w * dt;
        if (roi.y + thap(roi.a) >= san) { roi.cham = true; roi.dich = Math.round(roi.a / 180) * 180; roi.w = 0; roi.y = san - thap(roi.a); } }
      else if (roi.a !== roi.dich) { const huong = Math.sign(roi.dich - roi.a); roi.w += huong * 900 * dt; roi.a += roi.w * dt; roi.x += Math.abs(roi.w) * dt * 0.12;
        if ((roi.dich - roi.a) * huong <= 0) { roi.a = roi.dich; if (Math.abs(roi.w) > 120) { roi.w *= -0.2; roi.a += roi.w * dt; } else roi.w = 0; }
        roi.y = san - thap(roi.a); }
      else roi.y = san;
      x.save(); x.setTransform(S, 0, 0, S, roi.x, roi.y); veKiem(0, 0, roi.a); x.restore();
    }
    function veKiem(px, py, goc) {
      x.save(); x.translate(px, py); x.rotate(rad(goc)); x.lineJoin = 'round'; x.strokeStyle = '#1d1a17'; x.lineWidth = 6;
      const hinh = (pts, mau) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = mau; x.fill(); x.stroke(); };
      hinh([[24, -11], [345, -8], [385, 1], [345, 10], [24, 11]], '#dfe3e6');
      x.lineWidth = 2.5; x.beginPath(); x.moveTo(30, 0); x.lineTo(355, 0); x.stroke(); x.lineWidth = 6;
      hinh([[10, -32], [26, -30], [26, 30], [10, 32]], '#c9862f'); hinh([[-62, -9], [10, -9], [10, 9], [-62, 9]], '#6b3f26'); hinh([[-80, -12], [-62, -12], [-62, 12], [-80, 12]], '#c9862f');
      x.restore();
    }
    function vayAo(d, xoe, day) {                          // vạt áo cắt lát ngang, lát càng thấp càng văng theo
      const m = M.vay, im = anh.vay, n = 22, h = m.h / n, iw = im.width, ih = im.height;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n, v = u * u, rong = 1 + xoe * 0.2 * v + d.lun / 400 * v, lech = (hem + day) * v;
        const w = m.w * rong, cx = m.x + m.w / 2 + lech, y = m.y + i * h * (1 - d.lun / m.h) + d.lun;
        x.drawImage(im, 0, i * ih / n, iw, ih / n + 0.6, cx - w / 2, y, w, h * (1 - d.lun / m.h) + 1.5);
      }
    }
    function chan(k, dx, nhac, xoay) {
      const m = M[k], cx = m.khop[0] + dx, cy = m.khop[1] - nhac;
      x.strokeStyle = '#191614'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(385 + dx * 0.25, 720); x.lineTo(cx - 4, cy + 22); x.stroke();
      manh(k, cx, cy, xoay);
    }
    function aoChoang(dt, d, nang) {
      const goc = quay(292, 238 + d.lun, 385, 478 + d.lun, d.than), nx = goc[0] + d.dx / S, ny = goc[1] + d.dy;
      const h = Math.min(1 / 40, dt || 1 / 60), th = rad(d.nga), xx = Math.sin(th), xy = Math.cos(th), doi = 1 - Math.min(1, Math.abs(d.nga) / 80), L = DOT * 1.55; gio += h;
      vai[0].ox = vai[0].x; vai[0].oy = vai[0].y; vai[0].x = nx; vai[0].y = ny;
      for (let i = 1; i < N; i++) {                         // Verlet: quán tính + trọng lực (luôn hướng xuống đất dù người đổ) + gió nhẹ
        const p = vai[i], dx = (p.x - p.ox) * 0.95, dy = (p.y - p.oy) * 0.95; p.ox = p.x; p.oy = p.y;
        const gx = (-620 - vx * 7 + Math.sin(gio * 3.1 + i * 0.7) * 300) * doi;
        p.x += dx + (gx + 2100 * xx) * h * h; p.y += dy + 2100 * xy * h * h;
      }
      const noi = (i, j, dai, chiDay, cung) => { const a = vai[i], b = vai[j], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; if (chiDay && l >= dai) return; const f = (l - dai) / l * cung; if (i) { a.x += dx * f / 2; a.y += dy * f / 2; b.x -= dx * f / 2; b.y -= dy * f / 2; } else { b.x -= dx * f; b.y -= dy * f; } };
      for (let k = 0; k < 5; k++) {
        for (let i = 0; i + 2 < N; i++) noi(i, i + 2, L * 1.9, true, 0.5);         // chống gập chữ chi
        for (let i = 1; i < N; i++) noi(i - 1, i, L, false, 1);
        for (let i = 1; i < N; i++) { const p = vai[i], du = (p.x - GOC.x) * xx + (p.y - GOC.y) * xy - (-20 - nang / S); if (du > 0) { p.x -= xx * du; p.y -= xy * du; p.ox += (p.x - p.ox) * 0.3; } }
      }
      const nam = Math.min(1, Math.max(0, (Math.abs(d.nga) / 87 - 0.55) / 0.4));     // người đã nằm: áo choàng trải dọc mặt đất về phía đầu
      if (nam > 0) { const san = -20 - nang / S, goi = (vai[0].x - GOC.x) * xx + (vai[0].y - GOC.y) * xy, keo = nam * Math.min(1, h * 9);
        for (let i = 1; i < N; i++) { const p = vai[i], ngang = i * L * 0.62, xuong = (san - goi) * Math.min(1, i / 2), tx = vai[0].x - xy * ngang + xx * xuong, ty = vai[0].y + xx * ngang + xy * xuong;
          p.x += (tx - p.x) * keo; p.y += (ty - p.y) * keo; p.ox += (p.x - p.ox) * keo; p.oy += (p.y - p.oy) * keo; } }
    }
    function veChoang(det) {
      const trai = [], phai = [];
      vai.forEach((p, i) => { const a = vai[Math.max(0, i - 1)], b = vai[Math.min(N - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, r = (50 + i * 12) * (1 - 0.72 * det); trai.push([p.x - dy / l * r, p.y + dx / l * r]); phai.push([p.x + dy / l * r * 0.55, p.y - dx / l * r * 0.55]); });
      const ds = trai.concat(phai.reverse()); x.beginPath(); ds.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath();
      x.fillStyle = '#7d2f24'; x.fill(); x.strokeStyle = '#1d1a17'; x.lineWidth = 7; x.lineJoin = 'round'; x.stroke();
      x.strokeStyle = 'rgba(30,18,14,.45)'; x.lineWidth = 5; x.beginPath(); vai.forEach((p, i) => i ? x.lineTo(p.x - 12, p.y) : x.moveTo(p.x, p.y)); x.stroke();
    }

    function ve(muon, dt, c) {
      c = c || {}; if (muon !== ten) { ten = muon; tt = 0; } else tt += dt;
      const t = c.t != null ? c.t : tt, dich = dang(ten, t), f = Math.min(1, dt * (ten === 'chem' || ten === 'trung' ? 30 : ten === 'nga' ? 22 : 12)); cur = tron(cur, dich, c.cung ? 1 : f); const d = cur;
      const x0 = c.x || 0; if (truocX == null || dt <= 0) truocX = x0;
      if (dt > 0) {
        let di = x0 - truocX; if (Math.abs(di) > 100) di = 0; truocX = x0;
        const v = Math.max(-60, Math.min(60, di / dt / 12)); ax = v - vx; vx += (v - vx) * Math.min(1, dt * 15);
        const toiDa = NHIP_TOI_DA * dt; pha += Math.max(-toiDa, Math.min(toiDa, di / CHU_KY));        // chân đi theo quãng đường nên không trượt
        wDi += ((ten === 'di' ? 1 : 0) - wDi) * Math.min(1, dt * 7);
        const h = Math.min(0.033, dt); vhem += (-hem * 90 - vhem * 11 - ax * 25 - vx * 18) * h; hem = Math.max(-70, Math.min(70, hem + vhem * h));
      }
      if (xong < Object.keys(M).length) return cv;
      // chân: trộn dáng đứng với chu kỳ bước (bước thì hai bàn chân quay quanh giữa thân)
      const A = buocChan(pha), B = buocChan(pha + 0.5), w = wDi, gT = GOC.x - M.chan_t.khop[0], gP = GOC.x - M.chan_p.khop[0];
      const ctx = d.ct * (1 - w) + (gT + A.x) * w, cpx = d.cpx * (1 - w) + (gP + B.x) * w, nt = d.nt * (1 - w) + A.nhac * w, np = d.np * (1 - w) + B.nhac * w;
      const nhun = -Math.cos((pha - 0.3) * Math.PI * 4) * 6 * w, vung = Math.cos(pha * Math.PI * 2) * w, xoe = Math.min(1, w * Math.abs(A.x - B.x) / BUOC * 0.9 + (1 - w) * Math.abs(d.cpx - d.ct) / 100), day = (A.nhac - B.nhac) * 0.3 * w + (1 - w) * (d.cpx + d.ct) * 0.45;
      const q = Math.min(1, Math.abs(d.nga) / 87), nang = 62 * q;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, CO, CO);
      x.translate(NEO.x + 150 * q * q, NEO.y - nang); x.rotate(rad(d.nga)); x.scale(S, S); x.translate(-GOC.x, -GOC.y);
      if (o.choang || c.choang) { if (dt > 0) aoChoang(dt, d, nang); veChoang(q * q); }
      x.translate(d.dx / S, d.dy + nhun);
      chan('chan_t', ctx, nt, A.xoay * w); chan('chan_p', cpx, np, B.xoay * w);
      const than = () => { x.translate(385, 478 + d.lun); x.rotate(rad(d.than + 4 * w)); x.translate(-385, -478); };
      x.save(); than(); tay('tay_t1', 'tay_t2', VAI.t, BAN.t, d.t1 + 24 * vung, d.t2 + 30 * vung); x.restore();
      vayAo(d, xoe, day);
      x.save(); than();
      x.drawImage(anh.than, M.than.x, M.than.y, M.than.w, M.than.h);
      manh('dau', M.dau.khop[0], M.dau.khop[1], d.dau);
      tay('tay_p1', 'tay_p2', VAI.p, BAN.p, d.p1 + 7 * vung, d.p2 + 6 * vung, d.k + 4 * vung);
      x.restore();
      if (ten !== 'nga') roi = null; else { if (!roi && t > 0.5 && tayK) roi = { x: tayK.x, y: tayK.y, a: tayK.a, vx: 70, vy: -110, w: 150 }; if (roi) kiemRoi(dt); }
      return cv;
    }
    return { cv, cho, ve, get san() { return xong >= Object.keys(M).length; } };
  }
  root.XUONG = { tao, dang, DAI, CO, CAO, NEO };
})(window);
