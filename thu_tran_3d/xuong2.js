// Bộ xương lưới cho nhân vật tách lớp bằng See-through (the_gioi/114). Lớp: xuong2/*.png (tools/thu/xuong2_lop.py).
// Toạ độ khung vuông 1280 của ảnh gốc; góc: độ, 0 = sang phải (trước mặt), 90 = xuống.
const KHOP = window.CH ? CH.KHOP : {          // đo tay trên ảnh k16
  chau: [660, 640], lung: [660, 570], co: [650, 240], duoi: [592, 135],
  gan: { vai: [545, 325], khuyu: [665, 433], co_tay: [825, 515], nam: [866, 532] },     // tay cầm kiếm (đã lật)
  xa:  { vai: [775, 328], khuyu: [868, 437], co_tay: [1020, 517], nam: [1062, 532] },
  cg:  { hang: [610, 650], goi: [530, 905], co_chan: [450, 1162] },     // gối nằm trên đường hông - cổ chân (chân nghỉ thẳng)
  cx:  { hang: [710, 650], goi: [776, 905], co_chan: [838, 1158] },
};
// khớp ngón (chỗ bàn chân gập) và đầu mũi chân, theo ảnh nghỉ
for (const [n, d] of [['cg', window.CH ? 0 : 12], ['cx', 0]]) {
  const K = KHOP[n], c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180);
  const q = (x, y) => [K.co_chan[0] + x * c - y * s, K.co_chan[1] + x * s + y * c];
  K.huong = [c, s]; const to = K.to || 1; K.ngon = q(58 * to, 66 * to); K.mui = q(145 * to, 66 * to);
}
const DAT = 1240;       // đường đất
const CO_TAY = [-30, 80];     // tầm gập cổ tay cầm kiếm (kiếm luôn vuông góc nắm tay, hướng kiếm do cổ tay lái)
const VAI_XA = window.CH ? CH.VAI_XA : [-28, 4];      // đặt vai tay xa lùi vào thân so với ảnh gốc

const CAT_HONG = .545;      // phần trên của hình mặt giữ lại khi ghép với chân bộ xương
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const goc = (a, b) => deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
const dai = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const kep = (v, a, b) => v < a ? a : v > b ? b : v;
const muot = t => { t = kep(t, 0, 1); return t * t * (3 - 2 * t); };

// ---------- ma trận: xoay r quanh điểm nghỉ n, đặt điểm đó về w
function mt(n, w, r, sx = 1) {
  const c = Math.cos(rad(r)), s = Math.sin(rad(r));
  return { a: c * sx, b: s * sx, c: -s, d: c, e: w[0] - (c * sx * n[0] - s * n[1]), f: w[1] - (s * sx * n[0] + c * n[1]), r };
}
// như mt nhưng co dọc trục xương (hướng nghỉ th0) còn k lần: giả như tay chĩa vào / ra màn hình
function mtCo(n, w, r, k, th0) {
  const c0 = Math.cos(rad(th0)), s0 = Math.sin(rad(th0)), c = Math.cos(rad(r)), s = Math.sin(rad(r));
  const q11 = 1 + (k - 1) * c0 * c0, q12 = (k - 1) * c0 * s0, q22 = 1 + (k - 1) * s0 * s0;
  const a = c * q11 - s * q12, b = s * q11 + c * q12, cc = c * q12 - s * q22, d = s * q12 + c * q22;
  return { a, b, c: cc, d, e: w[0] - (a * n[0] + cc * n[1]), f: w[1] - (b * n[0] + d * n[1]), r };
}
const ap = (M, p) => [M.a * p[0] + M.c * p[1] + M.e, M.b * p[0] + M.d * p[1] + M.f];

// ---------- tư thế -> ma trận từng xương
function xuong(p, phu) {
  const B = {};
  const P = [KHOP.chau[0] + p.dx, KHOP.chau[1] + p.dy];
  B.chau = mt(KHOP.chau, P, p.than);
  B.lung = mt(KHOP.lung, ap(B.chau, KHOP.lung), p.than + p.sp, 1 + .085 * p.xoay);     // xoay: vặn thân giả bằng co / nở ngang
  B.vatB = mt(KHOP.lung, ap(B.chau, KHOP.lung), B.chau.r + phu.vat);                   // mép vạt áo đung đưa
  B.dau = mt(KHOP.co, ap(B.lung, KHOP.co), p.than + p.sp + p.hd);
  B.duoi = mt(KHOP.duoi, ap(B.dau, KHOP.duoi), B.dau.r + phu.duoi);
  for (const [ten, u, f0, w] of [['gan', p.au, p.af, kep(p.sw + 90 + p.aw, ...CO_TAY)], ['xa', p.bu, p.bf, p.bw]]) {    // sw: hướng kiếm MUỐN so với cẳng tay
    const K = KHOP[ten], gap = ((u - f0) % 360 + 540) % 360 - 180;     // khuỷu chỉ gập về phía trước, 0..155 độ
    const f = f0 + gap - kep(gap, ten === 'xa' ? -(p.kn || 0) : 0, 155);      // kn: tay tự do được giơ khuỷu lên (khuỷu đưa ra ngoài mặt phẳng)
    const lui = window.CH && CH.vai_lui ? CH.vai_lui * muot((u - 105) / 45) : 0;
    const benXa = ten === (phu.doi ? 'gan' : 'xa'), nho = ten === 'xa' ? p.vn || 0 : 0;      // đảo tay thuận: tay kiếm (gan) đứng ở vai xa
    const dat = benXa ? [K.vai[0] + VAI_XA[0] - lui, K.vai[1] + VAI_XA[1] - nho] : [K.vai[0], K.vai[1] - nho];
    const kU = (ten === 'gan' ? p.ku : p.bku) ?? 1, kF = (ten === 'gan' ? p.kf : p.bkf) ?? 1;      // co dãn bắp / cẳng tay
    const M1 = mtCo(K.vai, ap(B.lung, dat), u - goc(K.vai, K.khuyu), kU, goc(K.vai, K.khuyu));
    const M2 = mtCo(K.khuyu, ap(M1, K.khuyu), f - goc(K.khuyu, K.co_tay), kF, goc(K.khuyu, K.co_tay));
    const M3 = mt(K.co_tay, ap(M2, K.co_tay), M2.r + w);
    B[ten + '1'] = M1; B[ten + '2'] = M2; B[ten + '3'] = M3;
  }
  for (const [ten, tx, ty, ta, k1, k2, tn] of [['cg', p.nx, p.ny, p.na, p.nk1 ?? 1, p.nk2 ?? 1, p.nt || 0], ['cx', p.xx, p.xy, p.xa, p.xk1 ?? 1, p.xk2 ?? 1, p.xt || 0]]) {   // k1, k2: co dãn đùi / ống; tn: gập mũi chân
    const K = KHOP[ten], H = ap(B.chau, [K.hang[0] + (ten === 'cg' ? 1 : -1) * (p.hep || 0) + (ten === 'cg' ? p.hg || 0 : 0), K.hang[1]]), a = dai(K.hang, K.goi) * k1, b = dai(K.goi, K.co_chan) * k2;
    const T = [tx, ty + (ten === 'cx' && window.CH ? CH.ha_cx || 0 : 0)], L = a + b, thuc = dai(H, T), nen = goc(H, T);
    // gần hết tầm thì duỗi dần cho thẳng (không bật phắt: ngưỡng cứng làm gối giật hơn 25° trong một khung)
    const r = thuc / L, duoi = r > .93;
    const d = duoi ? L * (Math.min(r, .997) + (.997 - Math.min(r, .997)) * muot((r - .93) / .06) * (1 - (p.mem || 0))) : Math.max(thuc, Math.abs(a - b) + 1);
    const du = duoi ? Math.min(thuc, 1.04 * L) - d : 0, ux = Math.cos(rad(nen)), uy = Math.sin(rad(nen));
    const al = deg(Math.acos(kep((a * a + d * d - b * b) / (2 * a * d), -1, 1)));
    const M1 = mtCo(K.hang, H, nen - al - goc(K.hang, K.goi), k1, goc(K.hang, K.goi));      // gối gập về phía trước
    const G0 = ap(M1, K.goi), G = [G0[0] + ux * du * .5, G0[1] + uy * du * .5];
    const C = [H[0] + (d + du) * ux, H[1] + (d + du) * uy];
    const M2 = mtCo(K.goi, G, goc(G, C) - goc(K.goi, K.co_chan), k2, goc(K.goi, K.co_chan));
    B[ten + '1'] = M1; B[ten + '2'] = M2; B[ten + '3'] = mt(K.co_chan, C, ta + (K.ban || 0));
    B[ten + '4'] = mt(K.ngon, ap(B[ten + '3'], K.ngon), B[ten + '3'].r + tn);
  }
  return B;
}

// ---------- trọng số lưới
function chuoi(ten, J, r) {            // 3 đốt liền nhau, uốn mềm quanh hai khớp giữa/cuối
  const tia = (a, b) => { const l = dai(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const pg = (a, j, b) => { const u = tia(a, j), v = tia(j, b); return tia([0, 0], [u[0] + v[0], u[1] + v[1]]); };
  const d1 = pg(J[0], J[1], J[2]), d2 = pg(J[1], J[2], J[3]);
  return (x, y) => {
    const t1 = muot(((x - J[1][0]) * d1[0] + (y - J[1][1]) * d1[1]) / (2 * r[0]) + .5);
    const t2 = muot(((x - J[2][0]) * d2[0] + (y - J[2][1]) * d2[1]) / (2 * r[1]) + .5);
    return { [ten + '1']: 1 - t1, [ten + '2']: t1 * (1 - t2), [ten + '3']: t1 * t2 };
  };
}
function chan(ten) {
  const K = KHOP[ten], mui = [K.co_chan[0] + 20, K.co_chan[1] + 60];
  const f = chuoi(ten, [K.hang, K.goi, K.co_chan, mui], [55, 24]);
  return (x, y) => {
    const w = f(x, y), h = muot((K.hang[1] + 45 - y) / 70);      // phần trên hông đi theo xương chậu
    for (const k in w) w[k] *= 1 - h;
    const m = muot(((x - K.ngon[0]) * K.huong[0] + (y - K.ngon[1]) * K.huong[1]) / 36 + .5) * muot((y - K.co_chan[1]) / 30);   // phần trước khớp ngón
    w[ten + '4'] = w[ten + '3'] * m; w[ten + '3'] *= 1 - m;
    w.chau = h; return w;
  };
}
const tay = ten => { const K = KHOP[ten]; return chuoi(ten, [K.vai, K.khuyu, K.co_tay, K.nam], [34, 14]); };
const TRONG = {
  duoi_toc: (x, y) => { const t = muot((y - 140) / 60); return { dau: 1 - t, duoi: t }; },
  tay_xa: tay('xa'), tay_gan: tay('gan'), chan_xa: chan('cx'), chan_gan: chan('cg'),
  co: (x, y) => { const t = muot((265 - y) / 70); return { lung: 1 - t, dau: t }; },
  than: (x, y) => { const t = muot((605 - y) / 110); return { chau: 1 - t, lung: t }; },
  vat: (x, y) => {                                              // vạt áo bám hông, mép dưới theo đùi
    const k = muot((y - 585) / 170) * .8, ph = muot((x - 660) / 120 + .5), len = muot((575 - y) / 40);
    const bay = muot((y - 590) / 150) * .55, g = (1 - len) * (1 - bay);
    const [trai, phai] = window.CH ? ['cx1', 'cg1'] : ['cg1', 'cx1'];     // nhìn ngang: chân xa là hình chân sau (bên trái ảnh)
    return { chau: (1 - k) * g, lung: len, [trai]: k * (1 - ph) * g, [phai]: k * ph * g, vatB: bay * (1 - len) };
  },
  dau: () => ({ dau: 1 }), co_tren: null,
};
TRONG.co_tren = TRONG.co;
TRONG.tay_xa_mo = TRONG.tay_xa;                       // tay tự do xoè bàn (p.xoe)
const THU_TU = ['duoi_toc', 'tay_xa', 'chan_xa', 'chan_gan', 'co', 'than', 'co_tren', 'vat', 'dau', 'kiem', 'tay_gan'];

// ---------- miếng đũng quần: lấp khoảng trống giữa hai đùi khi dang chân rộng (vẽ sau cả hai chân)
const DANG = [[590, 642], [694, 642], [706, 790], [652, 752], [574, 786]];
TRONG.dang = (x, y) => { const t = muot((y - 655) / 90), x_ = muot((x - 606) / 84); const [trai, phai] = window.CH ? ['cx1', 'cg1'] : ['cg1', 'cx1']; return { chau: 1 - t, [trai]: t * (1 - x_), [phai]: t * x_ }; };
function veDang() {
  const c = document.createElement('canvas'); c.width = 160; c.height = 176;
  const g = c.getContext('2d'); g.translate(-562, -630); g.lineJoin = 'round';
  g.beginPath(); DANG.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fillStyle = '#454446'; g.fill();
  g.beginPath(); g.moveTo(706, 790); g.lineTo(652, 752); g.lineTo(574, 786); g.strokeStyle = '#17120f'; g.lineWidth = 5; g.stroke();
  return c;
}

// ---------- kiếm (vẽ bằng code, cán nằm ngang, tâm nắm tại (60,30))
const KIEM = { w: 460, h: 60, tam: [60, 30], mui: 452 };
function veKiem() {
  const c = document.createElement('canvas'); c.width = KIEM.w; c.height = KIEM.h;
  const g = c.getContext('2d'); g.lineJoin = 'round'; g.strokeStyle = '#17120f'; g.lineWidth = 3;
  const hinh = (mau, ds) => { g.beginPath(); ds.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fillStyle = mau; g.fill(); g.stroke(); };
  hinh('#3a261c', [[18, 23], [92, 23], [92, 37], [18, 37]]);                                   // cán
  g.lineWidth = 2; for (let x = 26; x < 90; x += 11) { g.beginPath(); g.moveTo(x, 23); g.lineTo(x + 7, 37); g.stroke(); }
  g.lineWidth = 3;
  hinh('#8a6a35', [[6, 24], [18, 19], [18, 41], [6, 36]]);                                     // chuôi
  hinh('#8a6a35', [[90, 9], [102, 12], [106, 30], [102, 48], [90, 51], [95, 30]]);             // đốc
  hinh('#c9d0d4', [[104, 21], [428, 23], [452, 30], [428, 37], [104, 39]]);                    // lưỡi
  g.strokeStyle = '#6d777e'; g.lineWidth = 2; g.beginPath(); g.moveTo(108, 30); g.lineTo(436, 30); g.stroke();
  return c;
}

// ---------- WebGL
function Ve(canvas) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true });
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,t;uniform vec4 k;varying vec2 v;void main(){v=t;gl_Position=vec4(p*k.xy+k.zw,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float nhay,toi,mo;void main(){vec4 c=texture2D(s,v);c.rgb*=toi;c.rgb=mix(c.rgb,vec3(c.a),nhay);gl_FragColor=c*mo;}'));
  gl.linkProgram(pr); gl.useProgram(pr);
  const aP = gl.getAttribLocation(pr, 'p'), aT = gl.getAttribLocation(pr, 't');
  const U = n => gl.getUniformLocation(pr, n), uK = U('k'), uN = U('nhay'), uT = U('toi'), uM = U('mo');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  function tex(img) {                                   // đệm lên luỹ thừa 2 để dùng mipmap (thu nhỏ không rỗ)
    const mu = n => 2 ** Math.ceil(Math.log2(n)), c = document.createElement('canvas');
    c.width = mu(img.width); c.height = mu(img.height); c.getContext('2d').drawImage(img, 0, 0);
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { t, sx: img.width / c.width, sy: img.height / c.height };
  }
  function luoi(img, x0, y0, buoc, trong) {
    const T = tex(img), w = img.width, h = img.height, nx = Math.max(1, Math.ceil(w / buoc)), ny = Math.max(1, Math.ceil(h / buoc));
    const goc_ = [], uv = [], ts = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + w * i / nx, y = y0 + h * j / ny;
      goc_.push([x, y]); uv.push(i / nx * T.sx, j / ny * T.sy);
      ts.push(Object.entries(trong(x, y)).filter(e => e[1] > .001));
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const bUv = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bUv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    const bI = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { T, goc: goc_, ts, n: idx.length, bUv, bI, bP: gl.createBuffer(), xy: new Float32Array(goc_.length * 2) };
  }
  function veLuoi(m, B, G) {
    for (let i = 0; i < m.goc.length; i++) {
      const p = m.goc[i]; let x = 0, y = 0;
      for (const [k, w] of m.ts[i]) { const M = B[k]; x += w * (M.a * p[0] + M.c * p[1] + M.e); y += w * (M.b * p[0] + M.d * p[1] + M.f); }
      if (G) { const q = ap(G, [x, y]); x = q[0]; y = q[1]; }
      m.xy[2 * i] = x; m.xy[2 * i + 1] = y;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, m.bP); gl.bufferData(gl.ARRAY_BUFFER, m.xy, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.bUv); gl.enableVertexAttribArray(aT); gl.vertexAttribPointer(aT, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.bI); gl.bindTexture(gl.TEXTURE_2D, m.T.t);
    gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0);
  }
  return {
    gl, luoi, veLuoi,
    bat(xem, giu) {                                     // xem = {s, ox, oy, lat}: màn = (lat ? -x : x)*s + o; giu: không xoá (vẽ thêm người)
      gl.viewport(0, 0, canvas.width, canvas.height); if (!giu) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      gl.uniform4f(uK, 2 * xem.s * (xem.lat ? -1 : 1) / canvas.width, -2 * xem.s / canvas.height, 2 * xem.ox / canvas.width - 1, 1 - 2 * xem.oy / canvas.height);
    },
    kieu(nhay, toi, mo) { gl.uniform1f(uN, nhay); gl.uniform1f(uT, toi); gl.uniform1f(uM, mo); },
  };
}

// ---------- vệt hư hoá (nét nhoè tốc độ): các nét trắng thẳng song song, gốc ở bàn tay (0, giữa), đuôi chạy theo +x
const VET = { w: 240, h: 150 };
function veVetHu() {
  const c = document.createElement('canvas'); c.width = VET.w; c.height = VET.h; const g = c.getContext('2d'); g.lineCap = 'round';
  const rn = j => { const x = Math.sin(j * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, M = 17;
  for (let m = 0; m < M; m++) {
    const r = m / (M - 1) * 2 - 1, y = VET.h / 2 + r * 60, l = VET.w * (.4 + .6 * rn(m + 1)) * (1 - .3 * Math.abs(r)), x0 = 6 + 8 * rn(m + 3);
    const gr = g.createLinearGradient(x0, 0, x0 + l, 0); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    const gd = g.createLinearGradient(x0, 0, x0 + l, 0); gd.addColorStop(0, 'rgba(30,30,40,.3)'); gd.addColorStop(1, 'rgba(30,30,40,0)');
    g.strokeStyle = gd; g.lineWidth = 14 + 4 * rn(m + 5); g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + l, y); g.stroke();
    g.strokeStyle = gr; g.lineWidth = 6 + 6 * rn(m + 5); g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + l, y); g.stroke();
  }
  return c;
}

// ---------- HAI TAY CẦM KIẾM: tay xa nắm cùng cán, giải ngược mỗi khung. p.hai > 0: lùi p.hai đơn vị phía đốc; < 0: nắm phía trước (côn, thương)
function giaiHaiTay(p0, nam) {
  const p = { ...p0 }, KG = KHOP.gan, KX = KHOP.xa, phu0 = { vat: 0, duoi: 0, doi: false }, cheo = a => ((a % 360) + 540) % 360 - 180;
  let B = xuong(p, phu0);
  const M = B.gan3, nm = ap(M, nam), a = goc(KG.khuyu, KG.co_tay) + M.r - 90;      // a: hướng lưỡi
  const lui = Math.sign(p.hai) * Math.max(36, Math.abs(p.hai)), T = [nm[0] - lui * Math.cos(rad(a)), nm[1] - lui * Math.sin(rad(a))];
  const coTay = dai(KX.co_tay, KX.nam), L1 = dai(KX.vai, KX.khuyu), L2 = dai(KX.khuyu, KX.co_tay), g2 = goc(KX.khuyu, KX.co_tay), gh = goc(KX.co_tay, KX.nam);
  let R3 = a + 90 - g2;
  for (let n = 0; n < 12; n++) {
    const W = [T[0] - coTay * Math.cos(rad(gh + R3)), T[1] - coTay * Math.sin(rad(gh + R3))];
    B = xuong(p, phu0);
    const S = ap(B.xa1, KX.vai);
    let d = dai(S, W);
    const kd = kep(d / ((L1 + L2) * .995), 1, 1.14), l1 = L1 * kd, l2 = L2 * kd; p.bku = kd; p.bkf = kd;      // với không tới: duỗi tay xa chút ít
    d = Math.max(Math.min(d, (l1 + l2) * .999), Math.abs(l1 - l2) + 1);
    const nen = goc(S, W), al = deg(Math.acos(kep((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)));
    let tot = null;
    for (const sg of [1, -1]) {                        // khuỷu gập đúng chiều
      const u = nen + sg * al, Kh = [S[0] + l1 * Math.cos(rad(u)), S[1] + l1 * Math.sin(rad(u))], f = goc(Kh, W), gap = cheo(u - f), ok = gap >= 0 && gap <= 155;
      if (!tot || (ok && !tot.ok)) tot = { u, f, ok };
    }
    p.bu = cheo(tot.u); p.bf = p.bu + cheo(tot.f - p.bu);
    p.bw = kep(cheo(R3 - (p.bf - g2)), -88, 88);
    R3 = p.bf - g2 + p.bw;
  }
  const w = Math.min(1, Math.abs(p0.hai) / 36);                   // đang chuyển từ một tay sang hai tay thì pha dần
  if (w < 1) for (const k of ['bu', 'bf', 'bw']) p[k] = p0[k] + cheo(p[k] - p0[k]) * w;
  p.kn = 0; p.vn = 0; p.xoe = 0;
  return p;
}

// ---------- nhân vật
async function taoNhanVat(ve, thu_muc = window.CH ? CH.thu_muc : 'xuong2/') {
  const nap = s => new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => loi(s); i.src = s; });
  const L = {};
  for (const [ten, [x, y]] of Object.entries(LOP))
    L[ten] = ve.luoi(await nap(thu_muc + ten + '.png'), x, y, ten.startsWith('chan') || ten.startsWith('tay') || ten === 'vat' ? 12 : 20, TRONG[ten]);
  const nam = KHOP.gan.cam || [KHOP.gan.co_tay[0] + 30, KHOP.gan.co_tay[1] + 9];            // tâm nắm tay cầm kiếm
  L.vet = ve.luoi(veVetHu(), nam[0], nam[1] - VET.h / 2, 240, () => ({ vet: 1 }));      // vệt hư hoá: gắn vào bàn tay như kiếm (B.vet)
  if (window.CH) L.dang = ve.luoi(veDang(), 562, 630, 14, TRONG.dang);
  L.kiem = ve.luoi(veKiem(), nam[0] - KIEM.tam[0], nam[1] - KIEM.tam[1], 460, () => ({ kiem: 1 }));
  for (const [k, V] of Object.entries(window.VU_KHI || {}))      // vũ khí khác (xuong2n/vu_khi.js): chọn bằng NV.vuKhi
    L['vk_' + k] = ve.luoi(V.ve(), nam[0] - V.tam[0], nam[1] - V.tam[1], V.w, () => ({ kiem: 1 }));
  const hinhVK = k => k && L['vk_' + k] ? window.VU_KHI[k] : KIEM;
  {                                                     // riêng bàn tay xa (cắt sau cổ tay): vẽ đè lên thân khi cầm kiếm hai tay
    const [x, y] = LOP.tay_xa, im = await nap(thu_muc + 'tay_xa.png'), c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const g = c.getContext('2d'), K = KHOP.xa, l = dai(K.khuyu, K.co_tay), u = [(K.co_tay[0] - K.khuyu[0]) / l, (K.co_tay[1] - K.khuyu[1]) / l];
    const o = [K.co_tay[0] - x - 18 * u[0], K.co_tay[1] - y - 18 * u[1]], q = (n, d) => [o[0] - u[1] * n + u[0] * d, o[1] + u[0] * n + u[1] * d];
    g.beginPath(); [q(-900, 0), q(900, 0), q(900, 900), q(-900, 900)].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.clip(); g.drawImage(im, 0, 0);
    L.tay_xa_nam = ve.luoi(c, x, y, 12, TRONG.tay_xa);
  }
  const phu = { duoi: 0, v: 0, x: null, vat: 0, vv: 0, doi: false };
  // mặt trước / sau lưng (một hình liền, tools/thu/xuong2n_mat.py) cho chiêu xoay; thư mục không có thì thôi
  const MAT = {};
  if (window.CH && thu_muc === CH.thu_muc) for (const [t, truc, tay, gocK] of [['truoc', 429, [38, 282], 180], ['sau', 433, [829, 280], 0], ['ba_phan', 429, [20, 266], 180], ['ba_phan_sau', 431, [20, 266], 0]]) {
    try {
      const im = await nap(thu_muc + 'mat_' + t + '.png'), c = document.createElement('canvas'); c.width = im.width; c.height = Math.round(im.height * CAT_HONG);
      c.getContext('2d').drawImage(im, 0, 0);       // nửa trên (tới vạt áo): đi kèm chân của bộ xương khi vừa đi vừa xoay
      const th = document.createElement('canvas'); th.width = c.width; th.height = c.height;      // chỉ thân + đầu (bỏ hai tay dang ngang)
      th.getContext('2d').drawImage(im, truc - 145, 0, 290, c.height, truc - 145, 0, 290, c.height);
      MAT[t] = { than: ve.luoi(th, 0, 0, 2000, () => ({ mat: 1 })), luoi: ve.luoi(im, 0, 0, 2000, () => ({ mat: 1 })), tren: ve.luoi(c, 0, 0, 2000, () => ({ mat: 1 })), cao: im.height, truc, tay, gocK };
    } catch (e) { }
  }
  // HOẠT ẢNH GHI ĐÈ: chuỗi khung render từ model 3D (render_de.html) thay cả người ở đoạn xoay sâu trục Z; khung nào cũng neo ở hông giữa ảnh 1024 px (320 px/m)
  const DE = {};
  if (window.CH && thu_muc === CH.thu_muc) for (const [ten, m] of Object.entries((window.CH && CH.de_ds) || {})) {
    const n = m.n || m;
    try { DE[ten] = []; DE[ten].sz = m.sz || 1024; for (let i = 0; i < n; i++) { const im = await nap(thu_muc + 'de/' + ten + '_' + String(i).padStart(2, '0') + '.png'); DE[ten].push(ve.luoi(im, 0, 0, 2000, () => ({ mat: 1 }))); } } catch (e) { delete DE[ten]; }
  }
  // đầu quay chính diện / quay lưng: cắt phần đầu của hai hình mặt, đặt theo xương đầu (cằm hình mặt → cằm bản ngang)
  const DAU = {};
  if (window.CH && thu_muc === CH.thu_muc) for (const [t, truc, cao] of [['truoc', 429, 146], ['sau', 433, 168]]) {
    try {
      const im = await nap(thu_muc + 'mat_' + t + '.png'), c = document.createElement('canvas'); c.width = 150; c.height = cao;
      c.getContext('2d').drawImage(im, truc - 75, 0, 150, cao, 0, 0, 150, cao);
      DAU[t] = ve.luoi(c, 0, 0, 2000, () => ({ mat: 1 }));
    } catch (e) { }
  }
  const dauKhac = (luoi, B, G) => {
    const D = B.dau, k = 1.36, tx = 648 - k * 75, ty = 232 - k * 139;
    ve.veLuoi(luoi, { mat: { a: D.a * k, b: D.b * k, c: D.c * k, d: D.d * k, e: D.a * tx + D.c * ty + D.e, f: D.b * tx + D.d * ty + D.f } }, G);
  };
  // chân "xoay ngang" (cắt từ mặt trước / sau, tools/thu/xuong2n_chan.py): khớp [háng, gối, cổ chân] theo toạ độ ảnh mặt
  const NGANG = {};
  if (window.CH && thu_muc === CH.thu_muc) for (const [t, x0, J] of [['sau', 310, [[388, 525], [394, 740], [409, 928]]], ['truoc', 439, [[486, 525], [486, 740], [480, 928]]]]) {
    try {
      const im = await nap(thu_muc + 'chan_ngang_' + t + '.png');
      const trong = (x, y) => { const a = muot((y - 740) / 80 + .5), b = muot((y - 915) / 34 + .5); return { a: 1 - a, b: a * (1 - b), c: a * b }; };
      NGANG[t] = { luoi: ve.luoi(im, x0, 505, 12, trong), J };
    } catch (e) { }
  }
  // đưa đoạn p0→p1 của ảnh về đoạn q0→q1 của xương: co theo chiều dài, bề ngang giữ tỉ lệ k
  const doan = (p0, p1, q0, q1, k) => {
    const l0 = dai(p0, p1), l1 = dai(q0, q1), e = [(p1[0] - p0[0]) / l0, (p1[1] - p0[1]) / l0], f = [(q1[0] - q0[0]) / l1, (q1[1] - q0[1]) / l1], s = l1 / l0;
    const M = { a: s * f[0] * e[0] + k * f[1] * e[1], c: s * f[0] * e[1] - k * f[1] * e[0], b: s * f[1] * e[0] - k * f[0] * e[1], d: s * f[1] * e[1] + k * f[0] * e[0] };
    M.e = q0[0] - M.a * p0[0] - M.c * p0[1]; M.f = q0[1] - M.b * p0[0] - M.d * p0[1]; return M;
  };
  const chanNgang = (A, B, G, nhac, n) => {           // thay chân n ('cg' = chân sau khi thủ, 'cx' = chân trước); ủng giữ đế phẳng
    const q0 = ap(B[n + '1'], KHOP[n].hang), q1 = ap(B[n + '2'], KHOP[n].goi), q2 = ap(B[n + '3'], KHOP[n].co_chan), co = A.J[2], kx = 1.6, ky = 1.2;     // ủng nhìn trước / sau hẹp hơn nên nới ngang
    q2[1] += nhac + 14;                               // +14: đế chạm vạch đất; gót đang kiễng ở bản ngang: ủng xoay vẫn đặt phẳng xuống đất
    ve.veLuoi(A.luoi, { a: doan(A.J[0], A.J[1], q0, q1, 1.38), b: doan(A.J[1], A.J[2], q1, q2, 1.55), c: { a: kx, b: 0, c: 0, d: ky, e: q2[0] - kx * co[0], f: q2[1] - ky * co[1] } }, G);
  };
  return {
    nam,
    chanNgang: null,                                    // null | 'sau' (thấy gót) | 'truoc' (thấy mũi)
    set doiTay(v) { phu.doi = v; },                  // true: cầm kiếm bằng tay phía xa (người quay trái vẫn thuận tay phải)
    // dt giây; trả về ma trận xương (đã gồm kiếm) + ma trận toàn thân G
    tinh(p, dt) {
      if (Math.abs(p.hai) > .5) p = giaiHaiTay(p, nam);
      const x = p.gx + p.dx;                           // đuôi tóc: lò xo theo vận tốc ngang
      const vx = phu.x === null || !dt ? 0 : kep((x - phu.x) / dt, -2500, 2500); phu.x = x;
      if (dt) {
        const dich = kep(vx * .03, -55, 55); phu.v += ((dich - phu.duoi) * 90 - phu.v * 9) * dt; phu.duoi = kep(phu.duoi + phu.v * dt, -70, 70);
        phu.vv += ((kep(vx * .012, -16, 16) - phu.vat) * 140 - phu.vv * 11) * dt; phu.vat = kep(phu.vat + phu.vv * dt, -22, 22);
      }
      const B = xuong(p, phu);
      const M = B.gan3, w = ap(M, nam);
      const gocNghi = goc(KHOP.gan.khuyu, KHOP.gan.co_tay);
      B.kiem = mt(nam, w, gocNghi + M.r - 90, (p.ngan ?? 1) * ((window.CH && CH.kiem_dai) || 1));   // ngan < 1: kiếm chĩa vào / ra màn hình nên ngắn lại          // chuôi nằm ngang trong nắm tay: lưỡi vuông góc, chĩa phía ngón cái
      B.vet = mt(nam, w, p.vg ?? 180, (p.vl ?? 1) * ((p.hu || 0) > .02 ? 1 : 0));          // góc + dài vệt theo tham số pose
      const tam = [KHOP.chau[0] + p.dx, DAT];
      const nang = (window.CH && CH.nang || 0) * Math.max(0, Math.cos(rad(p.gr)));      // nằm thì không nhấc
      const G = mt(tam, [tam[0] + p.gx, tam[1] + p.gy - nang], p.gr);
      const nen = p.nen ?? 1;                             // xoay giả quanh trục thân: bóp ngang TRƯỚC khi nghiêng cả người (gr)
      if (nen !== 1) { G.e += G.a * tam[0] * (1 - nen); G.f += G.b * tam[0] * (1 - nen); G.a *= nen; G.b *= nen; }
      // chân sau chỉ xoay ngang khi nó ĐANG TRỤ và ở PHÍA SAU: sát đất, người không nhảy / không nghiêng, hai chân đủ doãng
      const chanSau = p.ny > 1115 && Math.abs(p.gy) < 12 && Math.abs(p.gr) < 8 && p.xx - p.nx > 190;
      return { B, G, hai: p.hai || 0, hu: p.hu || 0, chanSau, nhacSau: p.ny > 1115 ? 1148 - p.ny : 0, nhacTruoc: p.xy > 1115 ? 1148 - p.xy : 0, truc: tam[0], dinh: 36 + p.dy, xoe: p.xoe || 0, dai: hinhVK(this.vuKhi).mui - hinhVK(this.vuKhi).tam[0], mui: ap(G, ap(B.kiem, [nam[0] + hinhVK(this.vuKhi).mui - hinhVK(this.vuKhi).tam[0], nam[1]])), giua: ap(G, ap(B.kiem, [nam[0] + (hinhVK(this.vuKhi).mui - hinhVK(this.vuKhi).tam[0]) * .38, nam[1]])) };
    },
    coMat: t => !!MAT[t] || (t.startsWith('tt:') && !!MAT[t.slice(3)]) || (t.startsWith('de:') && !!DE[t.slice(3)]),
    veDe(S, ten, i, o) {                                 // hông của khung neo vào điểm hông của bộ xương (đã qua G: nghiêng / bay)
      const f = DE[ten][Math.max(0, Math.min(DE[ten].length - 1, i | 0))], G = S.G, k = 2.26, hx = S.truc, hy = 664;
      const X = G.a * hx + G.c * hy + G.e, Y = G.b * hx + G.d * hy + G.f;
      if (o.w < 1) this.ve(S, { kiem: true, nhay: o.nhay, mo: 1 - o.w });      // đầu / cuối đoạn: hoà dần từ bộ xương sang khung
      ve.kieu(o.nhay || 0, 1, o.w === undefined ? 1 : o.w);
      ve.veLuoi(f, { mat: { a: k, b: 0, c: 0, d: k, e: X - k * DE[ten].sz / 2, f: Y - k * DE[ten].sz / 2 } }, { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
    },
    veMat(S, t, rong, o) {
      if (t.startsWith('tt:')) {                    // xoay lấy đà: tay nào ra phía người xem thì vẽ đè lên thân
        const A = MAT[t.slice(3)], k = (1228 - S.dinh) / A.cao, M = { a: k * rong, b: 0, c: 0, d: k, e: S.truc - k * rong * A.truc, f: S.dinh };
        const { c, s } = XOAY_NHIN, kx = (c < 0 ? -1 : 1) * Math.max(.4, Math.abs(c)), G = S.G;
        const tay = (ds, lech) => { const x = S.truc * (1 - kx) + lech; this.ve({ ...S, G: { a: G.a * kx, b: G.b * kx, c: G.c, d: G.d, e: G.e + G.a * x, f: G.f + G.b * x } }, { ...o, chi: new Set(ds) }); };
        const cam = () => tay(['kiem', 'tay_gan'], -s * 85), kia = () => tay(['tay_xa_mo', 'tay_xa'], s * 85);
        const kc = (c < 0 ? -1 : 1) * Math.max(.6, Math.abs(c)), xc = S.truc * (1 - kc);      // chân xoay theo thân
        this.ve({ ...S, G: { a: G.a * kc, b: G.b * kc, c: G.c, d: G.d, e: G.e + G.a * xc, f: G.f + G.b * xc } }, { ...o, chiChan: true, kiem: false });
        (s < 0 ? kia : cam)();
        ve.kieu(o.nhay || 0, 1, 1); ve.veLuoi(A.than, { mat: M }, S.G);
        (s < 0 ? cam : kia)();
        return;
      }
      if (t.startsWith('de:')) return this.veDe(S, t.slice(3), o.khung, o);                              // thay cả người bằng hình mặt trước / sau, theo đúng độ nghiêng G
      const A = MAT[t], k = (1228 - S.dinh) / A.cao, M = { a: k * rong, b: 0, c: 0, d: k, e: S.truc - k * rong * A.truc, f: S.dinh };
      const B = { mat: M, kiem: mt(nam, ap(M, A.tay), rong < 0 ? 180 - A.gocK : A.gocK, CH.kiem_dai || 1) };      // rong < 0: hình lật gương quanh trục thân
      if (o.chan) this.ve(S, { ...o, chiChan: true, kiem: false });           // chân của bộ xương, thân trên lấy từ hình
      ve.kieu(o.nhay || 0, 1, 1);
      if (o.kiem) ve.veLuoi(L.kiem, B, S.G);
      ve.veLuoi(o.chan ? A.tren : A.luoi, B, S.G);
    },
    ve(S, o) {
      const lop = S.lop || {};                         // lớp đặt theo mốc (lopTai); không đặt = mặc định
      const xoayChan = lop.chan_sau ? NGANG[lop.chan_sau] : S.chanSau && NGANG[this.chanNgang], xoayTruoc = NGANG[lop.chan_truoc], dau2 = DAU[lop.dau];
      let B = S.B, thu_tu = THU_TU;
      if (phu.doi) {                                     // lớp tay xa đi theo xương tay kiếm, lớp tay gần theo tay tự do
        B = { ...S.B };
        for (const i of [1, 2, 3]) { B['xa' + i] = S.B['gan' + i]; B['gan' + i] = S.B['xa' + i]; }
        thu_tu = ['duoi_toc', 'kiem', 'tay_xa', 'chan_xa', 'chan_gan', 'co', 'than', 'co_tren', 'vat', 'dau', 'tay_gan'];
      }
      const dao = !!window.CH;                          // bản ngang, mọi động tác: chân 'cx' đè lên chân 'cg' (người dùng chốt theo thế Đứng)
      const TAY_HU = new Set(['tay_xa', 'tay_xa_mo', 'tay_gan', 'kiem']);
      for (let t of thu_tu) {
        if (t === 'vet') continue;
        if (t === 'kiem' && Math.abs(S.hai) > .5 && !o.chi && !o.chiChan && !o.chiTay) { ve.kieu(o.nhay || 0, .88, o.mo === undefined ? 1 : o.mo); ve.veLuoi(L.tay_xa_nam, B, S.G); }
        if (t === 'kiem' && !o.kiem) continue;
        if (o.chiTay && !TAY_HU.has(t)) continue;
        if (o.chiChan && t !== 'chan_xa' && t !== 'chan_gan') continue;
        if (o.chi && !o.chi.has(t)) continue;
        if (dao && (t === 'chan_xa' || t === 'chan_gan')) {
          if (t === 'chan_gan') continue;
          if (L.dang) { ve.kieu(o.nhay || 0, 1, o.mo === undefined ? 1 : o.mo); ve.veLuoi(L.dang, B, S.G); }
          for (const [c, toi] of [['chan_gan', .8], ['chan_xa', 1]]) {
            ve.kieu(o.nhay || 0, toi, o.mo === undefined ? 1 : o.mo);
            if (c === 'chan_gan' && xoayChan) chanNgang(xoayChan, B, S.G, S.nhacSau, 'cg');
            else if (c === 'chan_xa' && xoayTruoc) chanNgang(xoayTruoc, B, S.G, S.nhacTruoc, 'cx');
            else ve.veLuoi(L[c], B, S.G);
          }
          continue;
        }
        if (t === 'chan_xa' && L.dang) { ve.kieu(o.nhay || 0, 1, o.mo === undefined ? 1 : o.mo); ve.veLuoi(L.dang, B, S.G); }
        if (t === 'tay_xa' && (lop.tay ? lop.tay === 'mo' : S.xoe > .5) && L.tay_xa_mo) t = 'tay_xa_mo';
        if (dau2 && t === 'duoi_toc') continue;
        if (dau2 && t === 'dau') { ve.kieu(o.nhay || 0, 1, o.mo === undefined ? 1 : o.mo); dauKhac(dau2, B, S.G); continue; }
        ve.kieu(o.nhay || 0, (t === 'tay_xa' || t === 'chan_xa') ? .8 : t === 'tay_xa_mo' ? .9 : 1, (o.mo === undefined ? 1 : o.mo) * (TAY_HU.has(t) ? 1 - .6 * (S.hu || 0) : 1));   // bên xa tối hơn
        ve.veLuoi(t === 'kiem' && L['vk_' + this.vuKhi] || L[t], B, S.G);
      }
      if ((S.hu || 0) > .02 && !o.chiChan && !o.chiTay && !o.chi) { ve.kieu(o.nhay || 0, 1, (o.mo === undefined ? 1 : o.mo) * Math.min(1, S.hu)); ve.veLuoi(L.vet, B, S.G); }
    },
  };
}
