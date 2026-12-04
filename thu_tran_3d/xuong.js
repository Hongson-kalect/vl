/* XƯƠNG — nhân vật 2D ghép mảnh, cử động bằng khớp xoay (the_gioi/108). Mảnh: xuong_manh.js (tools/thu/cat_xuong.py).
   Vẽ lên canvas 2D 900×900, quay mặt sang phải. Có hai thứ giả vật lý: vạt áo (lò xo theo gia tốc) và áo choàng (chuỗi điểm Verlet).
   Mọi góc: độ, 0 = sang phải, 90 = xuống. Mọi số: tạm. */
(function (root) {
  'use strict';
  const S = 0.5, GOC = { x: 388, y: 1105 }, NEO = { x: 430, y: 780 }, CO = 900;   // GOC: điểm giữa hai chân trên ảnh nguồn; NEO: chỗ đặt nó trên canvas
  const CAO = (GOC.y - 60) * S;                                                   // chiều cao người trên canvas
  const NGHI = { t1: 117, t2: 126.5, p1: 65, p2: 56 };                            // hướng các đoạn tay trong hình gốc
  // dáng: t1/t2 tay sau (trên, dưới) · p1/p2 tay cầm kiếm · k kiếm · than nghiêng thân · dau · dx, dy dời cả người · ct, cp bước chân (dx, nhấc)
  const D = (o) => Object.assign({ t1: 99, t2: 92, p1: 68, p2: 28, k: -14, than: 0, dau: 0, dx: 0, dy: 0, lun: 0, ct: 0, cpx: 0, nt: 0, np: 0, nga: 0 }, o || {});
  const KHOA = {
    chem: [[0, D()], [0.30, D({ p1: -62, p2: -108, k: -142, t1: 128, t2: 118, than: -9, dau: 4, dx: -22, lun: 10, ct: -18 })],
           [0.42, D({ p1: 14, p2: 10, k: 34, t1: 135, t2: 150, than: 15, dau: -7, dx: 52, lun: 24, ct: -50, cpx: 42, np: 14 })],
           [0.66, D({ p1: 52, p2: 46, k: 66, t1: 120, t2: 120, than: 11, dau: -5, dx: 44, lun: 18, ct: -44, cpx: 38 })], [1, D()]],
    trung: [[0, D()], [0.14, D({ than: -17, dau: -13, dx: -46, p1: 104, p2: 78, k: 52, t1: 138, t2: 150, lun: 8, cpx: -16 })], [0.5, D({ than: -8, dau: -4, dx: -34, p1: 88, p2: 55, k: 24, lun: 14 })], [1, D()]],
    nga: [[0, D()], [0.3, D({ than: -20, dau: -18, dx: -30, lun: 40, p1: 120, p2: 110, k: 95, t1: 140, t2: 160 })], [0.75, D({ nga: -86, dau: -10, p1: 150, p2: 170, k: 178, t1: 120, t2: 100, dx: -30 })], [1, D({ nga: -86, dau: -10, p1: 150, p2: 170, k: 178, t1: 120, t2: 100, dx: -30 })]],
  };
  const DAI = { tho: 3.2, di: 0.9, chem: 0.85, trung: 0.6, thu: 1, gong: 1, nga: 1.4 };
  const muot = x => x * x * (3 - 2 * x), tron = (a, b, f) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * f; return o; };
  function dang(ten, t) {                                     // t: giây tính từ lúc vào dáng
    if (KHOA[ten]) { const u = Math.min(1, t / DAI[ten]), K = KHOA[ten]; let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const [a, A] = K[i], [b, B] = K[i + 1]; return tron(A, B, muot(Math.max(0, Math.min(1, (u - a) / (b - a))))); }
    if (ten === 'di') { const p = t / DAI.di * Math.PI * 2, s = Math.sin(p), c = Math.cos(p); return D({ ct: 72 * s, cpx: -72 * s, nt: Math.max(0, c) * 38, np: Math.max(0, -c) * 38, dy: -Math.abs(c) * 16 + 7, than: 6, dau: -2, t1: 99 - 20 * s, t2: 92 - 28 * s, p1: 68 + 13 * s, p2: 28 + 12 * s, k: -14 + 9 * s }); }
    const tho = Math.sin(t / DAI.tho * Math.PI * 2);
    if (ten === 'thu') return D({ p1: 28, p2: -48, k: -84, t1: 62, t2: -8, than: -4, lun: 20 + tho * 2, ct: -26, cpx: 24 });
    if (ten === 'gong') return D({ p1: 118, p2: 40, k: 4, t1: 70, t2: 10, than: -6 + tho, lun: 30 + tho * 3, ct: -34, cpx: 32 });
    return D({ dy: tho * 1.5, lun: tho * 2.5, t1: 99 + tho * 1.8, t2: 92 + tho * 2.5, p1: 68 - tho * 1.5, p2: 28 - tho * 3, k: -14 - tho * 2, dau: tho * 0.8, than: tho * 0.4 });
  }

  function tao(o) {
    o = o || {}; const M = root.XUONG_MANH, anh = {}; let xong = 0;
    const cho = Promise.all(Object.keys(M).map(k => new Promise(r => { const i = new Image(); i.onload = () => { xong++; r(); }; i.onerror = r; i.src = M[k].anh; anh[k] = i; })));
    const cv = document.createElement('canvas'); cv.width = cv.height = CO; const x = cv.getContext('2d');
    let ten = 'tho', tt = 0, cur = D(), truocX = null, vx = 0, ax = 0, hem = 0, vhem = 0, gio = 0;
    const N = 9, DOT = 52, vai = Array.from({ length: N }, (_, i) => ({ x: -i * 6, y: i * DOT * 0.9, ox: -i * 6, oy: i * DOT * 0.9 }));

    const rad = d => d * Math.PI / 180;
    // vẽ mảnh trong hệ toạ độ ảnh nguồn: đặt khớp tại (kx, ky) rồi xoay
    function manh(k, kx, ky, goc, ve) {
      const m = M[k]; x.save(); x.translate(kx, ky); x.rotate(rad(goc)); x.translate(-m.khop[0], -m.khop[1]);
      if (ve) ve(m); else x.drawImage(anh[k], m.x, m.y, m.w, m.h); x.restore();
    }
    const quay = (px, py, cx, cy, d) => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c]; };
    function tay(a, b, dich1, dich2, kiem) {           // a: đoạn trên, b: đoạn dưới; dich: hướng tuyệt đối trong hệ thân
      const A = M[a], B = M[b], r1 = dich1 - NGHI[a.slice(-2)], r2 = dich2 - NGHI[b.slice(-2)], kh = quay(B.khop[0], B.khop[1], A.khop[0], A.khop[1], r1);
      const ban = quay(a === 'tay_p1' ? 618 : 128, 558, B.khop[0], B.khop[1], r2), bx = ban[0] - B.khop[0] + kh[0], by = ban[1] - B.khop[1] + kh[1];
      if (kiem != null) veKiem(bx, by, kiem);
      manh(b, kh[0], kh[1], r2); manh(a, A.khop[0], A.khop[1], r1);
    }
    function veKiem(px, py, goc) {
      x.save(); x.translate(px, py); x.rotate(rad(goc)); x.lineJoin = 'round'; x.strokeStyle = '#1d1a17'; x.lineWidth = 6;
      const hinh = (pts, mau) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = mau; x.fill(); x.stroke(); };
      hinh([[24, -11], [345, -8], [385, 1], [345, 10], [24, 11]], '#dfe3e6');
      x.lineWidth = 2.5; x.beginPath(); x.moveTo(30, 0); x.lineTo(355, 0); x.stroke(); x.lineWidth = 6;
      hinh([[10, -32], [26, -30], [26, 30], [10, 32]], '#c9862f'); hinh([[-62, -9], [10, -9], [10, 9], [-62, 9]], '#6b3f26'); hinh([[-80, -12], [-62, -12], [-62, 12], [-80, 12]], '#c9862f');
      x.restore();
    }
    function vayAo(d) {                                   // vạt áo cắt lát ngang, lát càng thấp càng văng theo
      const m = M.vay, im = anh.vay, n = 22, h = m.h / n, iw = im.width, ih = im.height, buoc = (d.cpx - d.ct) / 90;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n, v = u * u, rong = 1 + Math.min(0.2, Math.abs(buoc) * 0.17) * v + d.lun / 400 * v, lech = hem * v + (d.cpx + d.ct) * 0.45 * v;
        const w = m.w * rong, cx = m.x + m.w / 2 + lech, y = m.y + i * h * (1 - d.lun / m.h) + d.lun;
        x.drawImage(im, 0, i * ih / n, iw, ih / n + 0.6, cx - w / 2, y, w, h * (1 - d.lun / m.h) + 1.5);
      }
    }
    function chan(k, dx, nhac) {
      const m = M[k], hx = m.khop[0] - 12, hy = 700;
      x.strokeStyle = '#191614'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(m.khop[0] + dx - 4, m.khop[1] - nhac + 22); x.stroke();
      x.drawImage(anh[k], m.x + dx, m.y - nhac, m.w, m.h);
    }
    function aoChoang(dt, d) {
      const goc = quay(300, 248 + d.lun, 388, 478 + d.lun, d.than), nx = goc[0] + d.dx / S, ny = goc[1] + d.dy;
      const h = Math.min(1 / 40, dt || 1 / 60); gio += h;
      vai[0].ox = vai[0].x; vai[0].oy = vai[0].y; vai[0].x = nx; vai[0].y = ny;
      for (let i = 1; i < N; i++) {                         // Verlet: quán tính + trọng lực + gió nhẹ; vx của cả người đẩy vải ra sau
        const p = vai[i], dx = (p.x - p.ox) * 0.965, dy = (p.y - p.oy) * 0.965; p.ox = p.x; p.oy = p.y;
        p.x += dx + (-1150 - vx * 9 + Math.sin(gio * 3.1 + i * 0.7) * 520) * h * h; p.y += dy + 2100 * h * h;
      }
      for (let k = 0; k < 4; k++) for (let i = 1; i < N; i++) { const a = vai[i - 1], b = vai[i], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, f = (l - DOT * 1.55) / l; b.x -= dx * f; b.y -= dy * f; if (b.y > 1080) b.y = 1080; }
    }
    function veChoang() {
      const trai = [], phai = [];
      vai.forEach((p, i) => { const a = vai[Math.max(0, i - 1)], b = vai[Math.min(N - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, r = 52 + i * 13; trai.push([p.x - dy / l * r, p.y + dx / l * r]); phai.push([p.x + dy / l * r * 0.55, p.y - dx / l * r * 0.55]); });
      const ds = trai.concat(phai.reverse()); x.beginPath(); ds.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath();
      x.fillStyle = '#7d2f24'; x.fill(); x.strokeStyle = '#1d1a17'; x.lineWidth = 7; x.lineJoin = 'round'; x.stroke();
      x.strokeStyle = 'rgba(30,18,14,.45)'; x.lineWidth = 5; x.beginPath(); vai.forEach((p, i) => i ? x.lineTo(p.x - 12, p.y) : x.moveTo(p.x, p.y)); x.stroke();
    }

    function ve(muon, dt, c) {
      c = c || {}; if (muon !== ten) { ten = muon; tt = 0; } else tt += dt;
      const dich = dang(ten, c.t != null ? c.t : tt), f = Math.min(1, dt * (ten === 'chem' || ten === 'trung' ? 30 : 12)); cur = tron(cur, dich, c.cung ? 1 : f); const d = cur;
      const x0 = d.dx + (c.x || 0); if (truocX == null || dt <= 0) truocX = x0;
      if (dt > 0) { const v = Math.max(-60, Math.min(60, (x0 - truocX) / dt / 12)); ax = v - vx; vx = v; truocX = x0;
        const h = Math.min(0.033, dt); vhem += (-hem * 90 - vhem * 9 - ax * 55 - vx * 22) * h; hem = Math.max(-90, Math.min(90, hem + vhem * h)); }
      if (xong < Object.keys(M).length) return cv;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, CO, CO);
      x.translate(NEO.x - d.nga / 86 * 330, NEO.y - Math.abs(d.nga) / 86 * 170); x.rotate(rad(d.nga)); x.scale(S, S); x.translate(-GOC.x, -GOC.y);
      if (o.choang || c.choang) { if (dt > 0) aoChoang(dt, d); veChoang(); }
      x.translate(d.dx / S, d.dy);
      chan('chan_t', d.ct, d.nt); chan('chan_p', d.cpx, d.np);
      vayAo(d);
      x.save(); x.translate(388, 478 + d.lun); x.rotate(rad(d.than)); x.translate(-388, -478);
      tay('tay_t1', 'tay_t2', d.t1, d.t2);
      x.drawImage(anh.than, M.than.x, M.than.y, M.than.w, M.than.h);
      manh('dau', M.dau.khop[0], M.dau.khop[1], d.dau);
      tay('tay_p1', 'tay_p2', d.p1, d.p2, d.k);
      x.restore();
      return cv;
    }
    return { cv, cho, ve, get san() { return xong >= Object.keys(M).length; } };
  }
  root.XUONG = { tao, dang, DAI, CO, CAO, NEO };
})(window);
