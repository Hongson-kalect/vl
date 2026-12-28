/* BDO — màn bản đồ ô (bước 4.2, the_gioi/173 O2). Luật ở he/di_theo_o.js (DIO); ở đây chỉ vẽ và nhận thao tác.
   Canvas 2D, chỉ vẽ ô trong khung; hình tạm: tô màu theo loại đất (BDO.MAU), nơi là hình đơn giản + tên. Người dùng 2026-12-24: chi tiết vẽ sau.
   Khung chơi (#u-khung) bị thu nhỏ theo màn hình, nên lớp này tự phóng ngược lại (1 / UI.k): mọi cỡ dưới đây là điểm ảnh thật, ô đủ to để chạm.
   Mở: nút trong bản đồ lớn (ui/ban_do_moi.js), hoặc BDO.mo(id nút). Đang ở ngoài nút thì màn này luôn mở, vì không có «nơi» nào để vẽ.
   Thao tác: chạm ô / nơi → đường dự kiến → «Đi»; chạm lại ô đang chọn = đi; kéo để xem; cuộn, chụm hoặc nút + − để đổi cỡ; phím mũi tên / WASD đi một ô; Enter đi / dừng. */
(function () {
  'use strict';
  if (!window.DIO || !window.UI || !UI.el || !UI.bd) return;
  const U = UI, OBD = window.OBD, esc = U.esc, t = (k, b) => LOI.t('o.' + k, b);
  const BDO = window.BDO = {}, CF = BDO.CF = { co: [20, 30, 40, 54], muc: innerHeight <= 500 ? 1 : 2, nhip: 150 };   // cỡ ô (điểm ảnh thật), mức đầu, nhịp tự đi (ms) (tạm)
  const MAU = BDO.MAU = { dong_bang: '#cfd6a0', thao_nguyen: '#b3cc86', rung: '#83ab6c', rung_ram: '#5b8a56', nui: '#a99c86', nui_tuyet: '#e2e8ea', nui_lua: '#a4695a', sa_mac: '#ecd692', hoang_mac: '#d8b985', dam_lay: '#7d9c93', ven_bien: '#e0d3a6', dao: '#cbd2a0', oc_dao: '#9cc27c', bang_nguyen: '#d5e4ea', ho: '#7fb4cc', hai: '#6d9fc0', san_ho: '#7fb0bb' };
  const NUOC = '#5d9cc4', TOI = '#2b2721', DUONG = { bo: ['#7a4a1f', []], thuy: ['#1f5f93', [7, 5]], deo: ['#4d4038', [2, 4]] };
  const DON = { T1: 'thanh', T2: 'thanh', KDB: 'thanh', T3: 'lang', T4: 'lang', VY: 'vy' };
  let mo = false, muc = -1 /* lấy CF.muc ở lần vẽ đầu */, cam = null, sel = null, kh = null, khAn = null /* đường an toàn, khi khác đường nhanh (4.4b) */, chay = 0, bao = '', kq = null /* chữ kết quả việc vừa làm: không tô đỏ */, cg = false, keo = null, raf = 0;

  // ---------- khung ----------
  const css = document.createElement('style');
  css.textContent = `#u-odo{position:absolute;left:0;right:0;top:46px;bottom:0;z-index:18;display:none;overflow:hidden;background:${TOI}}#u-odo.mo{display:block}
#u-khung.co-odo #u-ra,#u-khung.co-odo #u-hd,#u-khung.co-odo #sm_mini,#u-khung.co-odo #u-tc,#u-khung.co-odo #u-nk{display:none!important}
#u-odo .l{position:absolute;left:0;top:0;transform-origin:0 0;font-size:14px;line-height:1.35;color:#2a2016}
#u-odo canvas{position:absolute;left:0;top:0;touch-action:none;cursor:pointer;display:block}
#u-odo .cn{position:absolute;left:8px;top:8px;display:flex;gap:6px;flex-wrap:wrap}
#u-odo button{min-width:40px;min-height:40px;padding:4px 12px;font:inherit;font-size:15px;color:#2a2016;border:1px solid #5a4328;border-radius:6px;background:linear-gradient(#f9f0da,#e5d3a8);cursor:pointer}
#u-odo button.son{color:#fff6e6;border-color:#5a160c;background:linear-gradient(#c8492f,#8f2a19);font-weight:700}
#u-odo .tt{position:absolute;left:8px;bottom:8px;width:min(330px,46%);max-height:calc(100% - 64px);overflow:auto;box-sizing:border-box;padding:8px 12px;background:rgba(246,238,218,.95);border:1px solid #5a4328;border-radius:8px}
#u-odo .tt b{font-size:16px;color:#7a1f12}#u-odo .tt p{margin:2px 0}#u-odo .tt .canh{color:#a02a2a}#u-odo .tt .m{color:#5b4c36}#u-odo .tt .nut{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
#u-odo .l.thap .tt{font-size:13px;padding:5px 10px;width:min(290px,42%);max-height:calc(100% - 58px)}#u-odo .l.thap .tt b{font-size:14px}#u-odo .l.thap .tt button{font-size:13px;padding:2px 9px}#u-odo .l.thap .tt .nut{margin-top:4px;gap:4px}
#u-odo .cg{position:absolute;right:8px;top:8px;max-width:46%;max-height:calc(100% - 90px);overflow:auto;padding:8px 12px;background:rgba(246,238,218,.95);border:1px solid #5a4328;border-radius:8px;font-size:13px;columns:2;column-gap:14px}
#u-odo .cg div{display:flex;align-items:center;gap:6px;break-inside:avoid}#u-odo .cg i{width:14px;height:14px;border:1px solid #5a4328;flex:none}#u-odo .cg canvas{position:static;width:20px;height:20px;margin:0 -3px;cursor:default;flex:none}#u-odo button.mo{opacity:.55}#u-odo .tt.nhieu{width:min(400px,58%)}#u-odo .l.thap .tt.nhieu{width:min(400px,60%)}#u-odo .l.thap .cg{font-size:12px;line-height:1.2;columns:3;max-width:64%;max-height:calc(100% - 66px);padding:6px 10px}#u-odo .tt .kq{color:#1f5a2a;font-weight:600}#u-odo .cg u{width:16px;border-top:3px solid;flex:none}`;
  document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'u-odo'; el.innerHTML = '<div class="l"><canvas></canvas><div class="cn"></div><div class="cg" hidden></div><div class="tt"></div></div>'; U.el.khung.appendChild(el);
  const lop = el.querySelector('.l'), cv = el.querySelector('canvas'), cn = el.querySelector('.cn'), tt = el.querySelector('.tt'), hcg = el.querySelector('.cg');
  let W = 0, H = 0, dpr = 1;
  const co = () => CF.co[muc < 0 ? (muc = CF.muc) : muc];
  const dat = () => { const k = U.kui || U.k || 1, kh = U.el.khung, w = Math.round(kh.clientWidth * k), h = Math.round((kh.clientHeight - 46) * k), r = Math.min(2, window.devicePixelRatio || 1); lop.style.transform = `scale(${1 / k})`; lop.style.width = w + 'px'; lop.classList.toggle('thap', h < 460); lop.style.height = h + 'px'; if (w !== W || h !== H || r !== dpr) { W = w; H = h; dpr = r; cv.width = w * r; cv.height = h * r; cv.style.width = w + 'px'; cv.style.height = h + 'px'; } };

  // ---------- vẽ ----------
  const X = i => W / 2 + (OBD.cot(i) + 0.5 - cam.x) * co(), Y = i => H / 2 + (OBD.hang(i) + 0.5 - cam.y) * co();
  const veCho = () => { const o = DIO.o(); if (o != null) cam = { x: OBD.cot(o) + 0.5, y: OBD.hang(o) + 0.5 }; };
  const canhBiet = () => { const L = DIO.lop(), ra = []; for (const e of DATA.ban_do.canh) { if (!NODE[e.a] || !NODE[e.b]) continue; const c = OBD.chuoi(e.a, e.b); if (!c) continue; const b = SM.canh(e.a, e.b); let d = []; c.forEach((o, k) => { if (k && (b || (L[o] && L[c[k - 1]]))) { if (!d.length) d.push(c[k - 1]); d.push(o); } else if (d.length) { ra.push([DG.loai(e.a, e.b), d]); d = []; } }); if (d.length) ra.push([DG.loai(e.a, e.b), d]); } return ra; };
  const diaMau = i => MAU[OBD.dia(i).id] || '#bbb';
  // thứ ngoài nơi (4.4, he/o_chua.js): mỗi loại một dấu riêng, vẽ trong ô sáng cho nổi trên mọi màu đất (hình tạm)
  const DAU = BDO.DAU = { duoc: '#2f7a35', bao: '#7a3fa0', mo: '#4a5560', bai: '#8a5a2b', o: '#b3261e', kin: '#2b2440', bc: '#1f6fb5', '7a': '#0f8f86' }; if (window.YTO) DAU.ta = '#d0661a'; if (window.KHT) DAU.tl = '#8f1010';
  const dau = (g, l, x, y, r) => {
    const m = DAU[l]; g.save(); g.translate(x, y); g.lineJoin = 'round'; g.lineCap = 'round'; g.fillStyle = 'rgba(255,250,235,.94)'; g.strokeStyle = m; g.lineWidth = Math.max(1.5, r * 0.16); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = m; const k = r * 0.62, p = new Path2D(), d = (...a) => a.forEach((v, i) => p[i ? 'lineTo' : 'moveTo'](v[0] * k, v[1] * k)), tr = (a, b, c) => { p.moveTo(a * k + c * k, b * k); p.arc(a * k, b * k, c * k, 0, 7); };
    if (l === 'duoc') { p.moveTo(-0.8 * k, 0.8 * k); p.quadraticCurveTo(-1 * k, -0.9 * k, 0.9 * k, -0.9 * k); p.quadraticCurveTo(0.9 * k, 0.8 * k, -0.8 * k, 0.8 * k); g.fill(p); }
    else if (l === 'bao') { d([0, -1], [0.95, -0.2], [0, 1], [-0.95, -0.2], [0, -1]); g.fill(p); }
    else if (l === 'mo') { d([-0.75, 0.9], [0.45, -0.45]); p.moveTo(-0.35 * k, -0.95 * k); p.quadraticCurveTo(0.75 * k, -0.8 * k, 0.95 * k, 0.35 * k); g.lineWidth = r * 0.26; g.stroke(p); }
    else if (l === 'bai') { tr(0, 0.4, 0.5); tr(-0.72, -0.2, 0.24); tr(-0.27, -0.68, 0.25); tr(0.27, -0.68, 0.25); tr(0.72, -0.2, 0.24); g.fill(p); }
    else if (l === 'o') { d([-1, -0.65], [1, -0.65], [0.62, 0.95], [0.28, -0.1], [0, 0.45], [-0.28, -0.1], [-0.62, 0.95], [-1, -0.65]); g.fill(p); }
    else if (l === 'ta' || l === 'tl') { for (const d1 of [-0.6, 0, 0.6]) { p.moveTo((d1 + 0.3) * k, -0.9 * k); p.quadraticCurveTo((d1 + 0.25) * k, 0.2 * k, (d1 - 0.3) * k, 0.9 * k); } g.lineWidth = r * 0.24; g.stroke(p); }   // vết vuốt: tinh anh (4.4d)
    else if (l === 'kin') { p.moveTo(-0.7 * k, 0.9 * k); p.lineTo(-0.7 * k, -0.15 * k); p.arc(0, -0.15 * k, 0.7 * k, Math.PI, 0); p.lineTo(0.7 * k, 0.9 * k); p.closePath(); g.fill(p); }
    else if (l === 'bc') { g.lineWidth = r * 0.2; p.arc(0, 0, 0.9 * k, 0.4, 5.6); p.moveTo(0.42 * k, 0); p.arc(0, 0, 0.42 * k, 0, 4.6); g.stroke(p); }
    else { d([0, -1], [0.28, -0.3], [1, -0.25], [0.45, 0.2], [0.62, 0.95], [0, 0.5], [-0.62, 0.95], [-0.45, 0.2], [-1, -0.25], [-0.28, -0.3], [0, -1]); g.fill(p); }
    g.restore();
  };
  const dauLe = (g, kieu, x, y, r) => { g.save(); g.lineJoin = 'round'; g.lineWidth = Math.max(1.5, r * 0.4); g.strokeStyle = 'rgba(255,250,235,.95)'; g.fillStyle = kieu === 'khoang' ? DAU.mo : DAU.duoc; g.beginPath(); if (kieu === 'khoang') { g.moveTo(x - r, y + r * 0.7); g.lineTo(x - r * 0.4, y - r * 0.8); g.lineTo(x + r * 0.6, y - r * 0.6); g.lineTo(x + r, y + r * 0.7); g.closePath(); } else { g.moveTo(x, y + r); g.quadraticCurveTo(x - r * 1.6, y - r * 0.4, x, y - r); g.quadraticCurveTo(x + r * 1.6, y - r * 0.4, x, y + r); } g.stroke(); g.fill(); g.restore(); };
  // 4.5 (he/the_gioi_o.js): người đi đường, người đang săn / hái, giao chiến, dấu chân thú, sơn trại. Hình tạm, luật không nằm ở đây
  const HTG = BDO.HTG = {
    di: (g, x, y, r) => { g.save(); g.lineWidth = Math.max(1.5, r * 0.3); g.strokeStyle = '#fff6df'; g.fillStyle = '#34495e'; g.beginPath(); g.arc(x, y - r * 0.75, r * 0.45, 0, 7); g.stroke(); g.fill(); g.beginPath(); g.moveTo(x - r * 0.7, y + r * 0.9); g.quadraticCurveTo(x, y - r, x + r * 0.7, y + r * 0.9); g.closePath(); g.stroke(); g.fill(); g.restore(); },
    viec: (g, x, y, r) => { HTG.di(g, x, y, r); g.save(); g.strokeStyle = '#6b8e23'; g.lineWidth = Math.max(1.5, r * 0.28); g.beginPath(); g.moveTo(x + r * 0.75, y + r * 0.9); g.lineTo(x + r * 0.75, y - r * 0.9); g.stroke(); g.restore(); },
    danh: (g, x, y, r) => { g.save(); g.lineCap = 'round'; for (const [m, w] of [['#fff6df', 0.7], ['#b3261e', 0.34]]) { g.strokeStyle = m; g.lineWidth = Math.max(1.5, r * w); g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); } g.restore(); },
    thu: (g, x, y, r) => { g.save(); g.fillStyle = 'rgba(94,44,20,.85)'; g.beginPath(); for (const [a, b, c] of [[0, 0.4, 0.5], [-0.7, -0.15, 0.22], [-0.25, -0.6, 0.23], [0.25, -0.6, 0.23], [0.7, -0.15, 0.22]]) { g.moveTo(x + (a + c) * r, y + b * r); g.arc(x + a * r, y + b * r, c * r, 0, 7); } g.fill(); g.restore(); },
    trai: (g, x, y, r) => { g.save(); g.lineWidth = Math.max(1.5, r * 0.25); g.strokeStyle = '#2b2440'; g.fillStyle = '#8f1010'; g.beginPath(); g.moveTo(x - r * 0.6, y + r); g.lineTo(x - r * 0.6, y - r); g.stroke(); g.beginPath(); g.moveTo(x - r * 0.6, y - r); g.lineTo(x + r, y - r * 0.5); g.lineTo(x - r * 0.6, y); g.closePath(); g.fill(); g.restore(); },
  };
  const veNguoi = (g, trong, s) => {   // người cùng ô thì đứng lệch nhau, tối đa ba hình
    const O = new Map(); for (const x of TGO.ds()) if (TGO.thay(x) && trong(x.o)) O.has(x.o) ? O.get(x.o).push(x) : O.set(x.o, [x]);
    const r = Math.max(5, s * 0.2); for (const [o, L] of O) { L.slice(0, 3).forEach((x, i) => HTG[x.loai](g, X(o) + ((i + 0.5) / Math.min(3, L.length) - 0.5) * s * 0.75, Y(o) + s * 0.2, r)); if (L.some(x => x.danh)) HTG.danh(g, X(o) + s * 0.34, Y(o) - s * 0.34, Math.max(4, s * 0.13)); }
  };
  const noi = () => {   // nơi hiện được: đã biết thì có tên; mới nghe đồn thì chỗ gần đúng; nhìn thấy mà chưa biết là đâu thì «?»
    const L = DIO.lop(), ra = []; for (const n of DATA.ban_do.nut) { const o = DIO.nut(n.id); if (o == null) continue; const k = SM.tt(n.id); if (k >= 2 || n.id === S.node) ra.push({ n, o, k: 2 }); else if (L[o]) ra.push({ n, o, k: 0 }); else if (k === 1) { const p = SM.vt(n), i = OBD.tai(p.x, p.y); if (i >= 0) ra.push({ n, o: i, k: 1 }); } } return ra; };
  const hinh = (g, d, x, y, r) => { g.beginPath(); if (d === 'thanh') g.rect(x - r, y - r, 2 * r, 2 * r); else if (d === 'vy') { g.moveTo(x, y - r * 1.15); g.lineTo(x + r * 1.1, y + r * 0.8); g.lineTo(x - r * 1.1, y + r * 0.8); g.closePath(); } else g.arc(x, y, r, 0, 7); };
  // ô để trống cho tranh núi rừng: chỗ có đường, nơi (và quanh nơi), thứ ngoài nơi, chỗ đang đứng
  const choTranh = () => {
    const T = new Set(); for (const [, d] of canhBiet()) d.forEach(o => T.add(o));
    for (const z of noi()) { T.add(z.o); OBD.ke(z.o).forEach(j => T.add(j)); if (window.BDVE) { const [w, h] = BDVE.kho(z.n), c = OBD.cot(z.o), d = OBD.hang(z.o); for (let a = -Math.ceil(w / 2); a <= Math.ceil(w / 2); a++) for (let b = -Math.ceil(h / 2); b <= Math.ceil(h / 2); b++) T.add(OBD.so(c + a, d + b)); } }
    if (window.OCH) for (const x of OCH.ds()) if (OCH.thay(x)) T.add(x.o);
    const o = DIO.o(); if (o != null) T.add(o); return T;
  };
  const ve = () => {
    raf = 0; if (!el.classList.contains('mo')) return; if (!cam) veCho(); if (!cam) return;
    const g = cv.getContext('2d'), s = co(), L = DIO.lop(), o = DIO.o(); g.setTransform(dpr, 0, 0, dpr, 0, 0); const V = window.BDVE; const giay = document.documentElement.classList.contains('gd'); g.fillStyle = giay ? '#e6ddc6' : TOI; g.fillRect(0, 0, W, H);
    const c0 = Math.max(0, Math.floor(cam.x - W / 2 / s)), c1 = Math.min(OBD.w - 1, Math.floor(cam.x + W / 2 / s)), h0 = Math.max(0, Math.floor(cam.y - H / 2 / s)), h1 = Math.min(OBD.h - 1, Math.floor(cam.y + H / 2 / s)), ds = [];
    for (let h = h0; h <= h1; h++) for (let c = c0; c <= c1; c++) ds.push(OBD.so(c, h));
    const P = { W, H, s, ds, L, X, Y };
    if (V) { V.dat(g, P); P.tranh = choTranh(); V.cay(g, P); } else {
    for (const i of ds) { const x = X(i) - s / 2, y = Y(i) - s / 2; g.fillStyle = L[i] ? diaMau(i) : giay ? '#d8ceb4' : '#37322a'; g.fillRect(x + 0.5, y + 0.5, s - 1, s - 1); }
    // sông, hồ: nối các ô có nước cạnh nhau
    g.strokeStyle = NUOC; g.fillStyle = NUOC; g.lineWidth = s * 0.3; g.lineCap = 'round'; g.beginPath();
    const ho = i => OBD.dia(i).id === 'ho', bo = i => ho(i) || OBD.ke(i).some(ho) /* bờ hồ: mặt hồ đã tô màu, khỏi kẻ */, nc = i => i >= 0 && L[i] && (OBD.dia(i).nuoc || OBD.dia(i).id === 'ho');
    for (const i of ds) { if (!nc(i)) continue; const c = OBD.cot(i), h = OBD.hang(i), dg = OBD.so(c + 1, h), dn = OBD.so(c, h + 1), t2 = [dg, dn]; if (!nc(dg) && !nc(dn)) t2.push(OBD.so(c + 1, h + 1)); if (!nc(OBD.so(c - 1, h)) && !nc(dn)) t2.push(OBD.so(c - 1, h + 1)); if (!bo(i)) { g.moveTo(X(i), Y(i)); g.lineTo(X(i) + 0.1, Y(i)); } for (const j of t2) if (nc(j) && !(bo(i) && bo(j))) { g.moveTo(X(i), Y(i)); g.lineTo(X(j), Y(j)); } } g.stroke();
    // đã thấy mà nay ngoài tầm nhìn: tối bớt
    g.fillStyle = 'rgba(43,39,33,.38)'; for (const i of ds) if (L[i] === 1) g.fillRect(X(i) - s / 2, Y(i) - s / 2, s, s);
    }
    // đường
    if (V) V.duong(g, canhBiet(), P); else {
    g.lineJoin = 'round'; g.globalAlpha = 0.75; for (const [l, d] of canhBiet()) { const z = DUONG[l] || DUONG.bo; g.strokeStyle = L[d[0]] || L[d[d.length - 1]] ? z[0] : '#a58a5f'; g.lineWidth = Math.max(2, s * 0.09); g.setLineDash(z[1]); g.beginPath(); d.forEach((i, k) => (k ? g.lineTo(X(i), Y(i)) : g.moveTo(X(i), Y(i)))); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1; }
    if (V) V.tranhNoi(g, noi(), P);
    // thứ ngoài nơi
    if (window.OCH) for (const x of OCH.ds()) { const a = X(x.o), b = Y(x.o); if (a > -s && b > -s && a < W + s && b < H + s && OCH.thay(x) && (!window.BAI || BAI.du(x))) dau(g, x.loai, a, b, Math.max(8, Math.min(window.BDVE ? 13 : 99, s * 0.36))); }
    // chỗ hái lẻ (4.4c, he/hai_le.js): dấu nhỏ, chỉ khi ô trong tầm nhìn
    if (window.HL) for (const i of ds) if (L[i] === 2 && HL.thay(i)) dauLe(g, HL.tai(i).kieu, X(i), Y(i), Math.max(4, Math.min(window.BDVE ? 9 : 99, s * 0.17)));
    if (window.TGO) for (const x of TGO.dauThu()) if (L[x.o] === 2) HTG.thu(g, X(x.o) - s * 0.25, Y(x.o) - s * 0.25, Math.max(4, Math.min(window.BDVE ? 9 : 99, s * 0.15)));
    // đường dự kiến
    if (khAn && !chay) { g.lineCap = 'round'; for (const [m, w] of [['rgba(255,250,235,.95)', 7], ['#2f7a35', 4]]) { let p = o; g.lineWidth = w; g.strokeStyle = m; g.beginPath(); g.moveTo(X(p), Y(p)); for (const b of khAn.buoc) g.lineTo(X(b.o), Y(b.o)); g.stroke(); } }
    if (kh && kh.buoc && kh.buoc.length) { let p = o; for (const lp of [['rgba(255,250,235,.95)', 7], ['#c0281a', 4]]) { p = o; g.lineWidth = lp[1]; g.strokeStyle = lp[0]; g.lineCap = 'round'; for (const mu of [false, true]) { p = o; g.setLineDash(mu ? [2, 9] : []); g.beginPath(); for (const b of kh.buoc) { if (b.mo === mu) { g.moveTo(X(p), Y(p)); g.lineTo(X(b.o), Y(b.o)); } p = b.o; } g.stroke(); } } g.setLineDash([]); }
    if (sel != null) { g.strokeStyle = '#c0281a'; g.lineWidth = 3; g.strokeRect(X(sel) - s / 2 + 1.5, Y(sel) - s / 2 + 1.5, s - 3, s - 3); }
    // nơi + tên
    const f = Math.max(12, Math.min(15, s * 0.36)), r = Math.max(6, s * 0.27), da = [], N0 = noi().filter(z => { const x = X(z.o), y = Y(z.o); return x > -80 && y > -30 && x < W + 80 && y < H + 30; }).sort((a, b) => (b.n.id === S.node) - (a.n.id === S.node) || ({ T1: 0, T2: 1 }[a.n.tier] ?? 2) - ({ T1: 0, T2: 1 }[b.n.tier] ?? 2));
    for (const z of N0) { const x = X(z.o), y = Y(z.o), d = z.k === 2 ? DON[z.n.tier] || 'lang' : 'lang'; if (V && V.noi(g, z, x, y, s)) continue; g.lineWidth = 2; g.setLineDash(z.k === 1 ? [3, 3] : []); hinh(g, d, x, y, d === 'lang' ? r * 0.85 : r); g.fillStyle = z.k !== 2 ? '#8a7a62' : d === 'vy' ? '#a8321f' : '#3a2d1c'; g.fill(); g.strokeStyle = '#fff6df'; g.stroke(); g.setLineDash([]); if (z.k === 2 && window.TGO && TGO.trai(z.n.id)) HTG.trai(g, x + r, y - r, r * 0.7); da.push([x - r, y - r, x + r, y + r]); }
    g.font = `600 ${f}px system-ui,sans-serif`; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (const z of N0) { const ch = z.k === 2 ? (z.n.ten.length > 20 ? z.n.ten.slice(0, 19) + '…' : z.n.ten) : '?', w = g.measureText(ch).width, x = X(z.o), y = Y(z.o); const r1 = window.BDVE ? s * BDVE.kho(z.n)[1] / 2 : r; const cho = [[x - w / 2, y + r1 + f * 0.75], [x - w / 2, y - r - f * 0.75], [x + r + 5, y], [x - r - 5 - w, y]]; const q = cho.find(([a, b]) => !da.some(u => a < u[2] && a + w > u[0] && b - f / 2 < u[3] && b + f / 2 > u[1])); if (!q) continue; da.push([q[0], q[1] - f / 2, q[0] + w, q[1] + f / 2]); if (window.BDVE) BDVE.nhan(g, ch, q[0], q[1], w, f); else { g.lineWidth = 4; g.strokeStyle = 'rgba(255,248,230,.95)'; g.strokeText(ch, q[0], q[1]); g.fillStyle = '#1d1710'; g.fillText(ch, q[0], q[1]); } }
    if (window.BDVE) BDVE.nguoi(g, P); else if (window.TGO) { const V = new Set(ds); veNguoi(g, i => V.has(i), s); }
    // bạn
    if (window.BDVE && o != null) BDVE.ban(g, X(o), Y(o), s); else
    if (o != null) { const x = X(o), y = Y(o), b = Math.max(8, s * 0.3); g.lineWidth = 3; g.strokeStyle = '#fff'; g.fillStyle = '#e0531f'; g.beginPath(); g.arc(x, y - b * 0.9, b * 0.45, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - b * 0.75, y + b * 0.85); g.quadraticCurveTo(x, y - b * 1.1, x + b * 0.75, y + b * 0.85); g.closePath(); g.stroke(); g.fill(); }
  };
  const veSau = () => { if (!raf) raf = requestAnimationFrame(ve) || 0; }; BDO.veSau = veSau;
  BDO.veNgay = ve;

  // ---------- bảng chữ ----------
  const btn = (a, ch, c) => `<button data-o="${a}" class="${c || ''}">${esc(ch)}</button>`;
  const tl = g => Math.max(1, Math.round(TH.chi(g))), ten = id => (SM.tt(id) >= 1 || id === S.node ? NODE[id].ten : t('ui.noi_la'));
  const chuNguoi = L => L.slice(0, 4).map(x => `<p>${esc(TGO.chu(x))}</p>`).join('') + (L.length > 4 ? `<p class="m">${esc(LOI.t('tgo.con', { n: L.length - 4 }))}</p>` : '');
  const moTa = o => {
    const L = DIO.lop(), id = DIO.nutO(o), biet = id && (SM.tt(id) >= 2 || id === S.node); let h = '';
    const x = window.OCH && OCH.tai1(o), co = x && OCH.thay(x);
    if (!L[o] && !biet && !co) return `<b>${esc(t('ui.chua_biet'))}</b>`;
    if (co) h = `<b>${esc(OCH.ten(x))}</b>` + OCH.moTa(x).map(d => `<p class="${d.canh ? 'canh' : ''}">${esc(d.t)}</p>`).join('');
    else h = `<b>${esc(biet ? NODE[id].ten : id && L[o] ? t('ui.noi_la') : t('dia.' + OBD.dia(o).id))}</b>`; const m = [];
    if (id && biet && NODE[id].loai) m.push(NODE[id].loai); if (L[o]) { if (id || co) m.push(t('dia.' + OBD.dia(o).id)); if (OBD.dia(o).nuoc) m.push(t('ui.nuoc')); const l = OBD.loai(o); if (l && !id) m.push(t('ui.tren', { duong: DG.TEN[l] })); const da = !id && window.OCH && OCH.dat(o); if (da && SM.tt(da.n) >= 2) m.push(LOI.t('och.dat', { ten: FACT(da.k) }).replace(/\.$/, '')); }
    if (m.length) h += `<p class="m">${esc(m.join(' · '))}</p>`; const le = window.HL && HL.thay(o) && HL.tai(o); if (le) h += `<p class="kq">${esc(LOI.t('hl.co', { mon: HL.ten(le), n: le.n }))}</p>`; if (L[o] && window.DHN) DHN.chu(o).forEach(d => { h += `<p class="${d.canh ? 'canh' : 'm'}">${esc(d.t)}</p>`; });
    if (biet && NODE[id].tier === 'VY' && NODE[id].nac_khuyen_nghi > S.nac) h += `<p class="canh">${esc(t('ui.vuot', { ten: NODE[id].ten, nac: NODE[id].nac_khuyen_nghi }))}</p>`;
    if (window.TGO) { if (biet && TGO.trai(id)) h += `<p class="canh">${esc(LOI.t('tgo.trai'))}</p>`; h += chuNguoi(TGO.o(o)); const c = TGO.chuThu(o); if (c) h += `<p class="m">${esc(c)}</p>`; }
    if (biet && window.GCH) GCH.cut(id).forEach(c => { h += `<p class="m">${esc(c)}</p>`; });
    return h;
  };
  const chuChan = c => t('chan.' + c.loai, { a: c.a && ten(c.a), b: c.b && ten(c.b), phi: c.phi, vi: c.vi, ten: c.ten });
  const thuDay = () => { const x = window.OCH && DIO.ngoai() ? OCH.tai1(DIO.o()) : null; return x && OCH.thay(x) ? x : null; };   // đang đứng ngay ở một thứ
  const veTt = () => {
    const o = DIO.o(), ng = DIO.ngoai(), day = thuDay(); let h = '';
    const leDay = window.HL && ng && (sel == null || sel === o) && HL.thay(o) ? HL.tai(o) : null;
    if (sel != null && sel !== o) {
      h = moTa(sel); if (!kh || !kh.buoc) h += `<p class="canh">${esc(t('dung.khong_duong'))}</p>`;
      else { const can = tl(kh.gio), con = Math.floor(S.tam), mx0 = Math.max(1, mx('tam_luc')), n = Math.max(0, Math.ceil((TH.chi(kh.gio) - S.tam) / mx0 - 1e-9)); h += `<p>${esc(t(n ? 'ui.gio_thang' : 'ui.gio', { buoc: kh.buoc.length, can, con, n }))}</p>`; if (kh.mo) h += `<p class="m">${esc(t('ui.uoc'))}</p>`; }
      if (kh && kh.buoc && window.DHN) { DHN.dongUoc(kh.hao).forEach(c => { h += `<p class="canh">${esc(c)}</p>`; }); if (khAn) h += `<p class="kq">${esc(t('ui.an', { can: tl(khAn.gio) }))} ${esc(DHN.dongUoc(khAn.hao).join(' ') || t('ui.an_khong'))}</p>`; }
      if (kh && kh.buoc && window.GCH) { const c = GCH.baoDuong(kh); if (c) h += `<p class="canh">${esc(c)}</p>`; }
      if (kh) kh.chan.slice(0, 4).forEach(c => { h += `<p class="canh">${esc(chuChan(c))}</p>`; });
    } else if (day || leDay) h = moTa(o); else h = `<b>${esc(ng ? t('ui.ngoai') : t('ui.dang_o', { noi: NODE[S.node].ten }))}</b>` + (bao ? '' : `<p class="m">${esc(t('ui.goi_y'))}</p>`);
    const tim = window.YTO && ng && !chay && (sel == null || sel === o) ? YTO.chuTim(o) : null; if (tim) h += `<p class="m">${esc(tim.t)}</p>`;   // 4.4d
    const suy = window.KHT && ng && !chay && (sel == null || sel === o) ? KHT.nutSuy() : null; if (suy && (S.soThu || {}) && KHT.daSuy()) h += KHT.so_().slice(0, 3).map(z => `<p class="m">${esc(z)}</p>`).join('');   // 4.4e
    const nguoi = window.TGO && !chay ? TGO.viec(sel == null ? o : sel) : [];   // 4.5: người ở ô này
    if (window.TGO) { const q = TGO.dangTheo(); if (ng && !chay && (sel == null || sel === o) && !day && !leDay) h += chuNguoi(TGO.quanhDay()) + (TGO.chuThu(o) ? `<p class="m">${esc(TGO.chuThu(o))}</p>` : ''); if (q) h += `<p class="m">${esc(LOI.t('tgo.dang_theo', { ten: q.ten }))}</p>`; }
    if (bao) h += `<p class="${bao === kq ? 'kq' : 'canh'}">${esc(bao)}</p>`;
    let n = ''; if (chay) n += btn('dung', t('ui.dung'), 'son'); else {
      if (sel != null && sel !== o && kh && kh.buoc) n += btn('di', t(khAn ? 'ui.di_nhanh' : S.o_den === sel && ng ? 'ui.di_tiep' : 'ui.di'), 'son') + (khAn ? btn('di_an', t('ui.di_an')) : ''); if (day && (sel == null || sel === o)) OCH.viec(day).forEach(v => { n += `<button data-o="och:${v.k}" class="${v.off ? 'mo' : ''}" title="${esc(v.off)}">${esc(v.tl ? LOI.t('och.nut', { ten: v.nhan, tl: v.tl }) : v.nhan)}</button>`; });
      if (tim) n += `<button data-o="tim" class="${tim.off ? 'mo' : ''}" title="${esc(tim.off)}">${esc(tim.nut)}</button>`;
      if (suy) n += `<button data-o="suy" class="${suy.off ? 'mo' : ''}" title="${esc(suy.off)}">${esc(suy.nut)}</button>`;
      if (leDay) { const f = HL.off(leDay); n += `<button data-o="hai_le" class="${f ? 'mo' : ''}" title="${esc(f)}">${esc(LOI.t('och.nut', { ten: LOI.t('hl.v.hai'), tl: HL.tl() }))}</button>`; }
      nguoi.forEach(v => { n += `<button data-o="tgo:${v.k}:${v.id}">${esc(v.nhan)}</button>`; });
      if (het()) n += btn('thang', t('ui.sang_thang')); if (sel != null && sel !== o) n += btn('bo', t('ui.bo'));
      if (ng && DIO.nut(S.node) !== sel) n += btn('ve', t('ui.quay_ve', { noi: NODE[S.node].ten })); if (!ng && (sel == null || sel === o)) n += btn('dong', t('ui.vao')); }
    tt.classList.toggle('nhieu', n.includes('"och:')); tt.innerHTML = h + (n ? `<div class="nut">${n}</div>` : '');
    cn.innerHTML = `<button data-o="to" title="${esc(t('ui.phong'))}">＋</button><button data-o="nho" title="${esc(t('ui.thu'))}">－</button><button data-o="cho" title="${esc(t('ui.ve_cho'))}">⌖</button>${btn('tong', t('ui.tong'))}${btn('cg', t('ui.chu_giai'), cg ? 'son' : '')}${ng ? '' : `<button data-o="dong" title="${esc(t('ui.dong'))}">✕</button>`}`;
    hcg.hidden = !cg; if (cg) { const co1 = new Set(); for (let i = 0; i < OBD.w * OBD.h; i++) co1.add(OBD.dia(i).id); hcg.innerHTML = Object.keys(MAU).filter(k => co1.has(k)).map(k => `<div><i style="background:${MAU[k]}"></i>${esc(t('dia.' + k))}</div>`).join('') + `<div><u style="border-color:${NUOC}"></u>${esc(t('cg.song'))}</div>` + Object.keys(DUONG).map(k => `<div><u style="border-color:${DUONG[k][0]};border-top-style:${{ bo: 'solid', thuy: 'dashed', deo: 'dotted' }[k]}"></u>${esc(t('cg.' + k))}</div>`).join('') + `<div><i style="background:#3a2d1c"></i>${esc(t('cg.thanh'))}</div><div><i style="background:#3a2d1c;border-radius:50%"></i>${esc(t('cg.lang'))}</div><div><i style="border:0;border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:13px solid #a8321f;width:0;height:0"></i>${esc(t('cg.vy'))}</div>${window.HL ? ['duoc_lieu', 'khoang'].map(k => `<div><canvas width="40" height="40" data-le="${k}"></canvas>${esc(LOI.t('hl.cg.' + k))}</div>`).join('') : ''}${window.TGO ? Object.keys(HTG).map(k => `<div><canvas width="40" height="40" data-tg="${k}"></canvas>${esc(LOI.t('tgo.cg.' + k))}</div>`).join('') : ''}${window.OCH ? Object.keys(DAU).map(k => `<div><canvas width="40" height="40" data-dau="${k}"></canvas>${esc(LOI.t('och.cg.' + k))}</div>`).join('') : ''}<div><i style="background:#37322a"></i>${esc(t('cg.chua'))}</div><div><i style="background:#8f8f71"></i>${esc(t('cg.nho'))}</div>`; hcg.querySelectorAll('[data-tg]').forEach(c => { const g = c.getContext && c.getContext('2d'); if (g) HTG[c.dataset.tg](g, 20, 20, 12); }); hcg.querySelectorAll('[data-dau]').forEach(c => { const g = c.getContext && c.getContext('2d'); if (g) dau(g, c.dataset.dau, 20, 20, 17); }); hcg.querySelectorAll('[data-le]').forEach(c => { const g = c.getContext && c.getContext('2d'); if (g) dauLe(g, c.dataset.le, 20, 20, 10); }); }
  };
  const het = () => { if (!kh || !kh.buoc || !kh.buoc.length) return S.tam < 1; return !TH.du(kh.buoc[0].gio); };
  const tinhKh = () => { kh = sel != null && sel !== DIO.o() ? (S.o_den === sel ? DIO.lo() : DIO.tim(sel)) : null; khAn = DIO.timAn && !(S.o_an && S.o_den === sel) ? DIO.timAn(sel, kh) : null; };

  // ---------- đi ----------
  const LY = r => (r.ly === 'het' ? t('dung.het', { can: tl(r.gio), con: Math.floor(S.tam) }) : r.ly === 'khoa' || r.ly === 'gap' ? r.t || '' : ['khong_duong', 'sau', 'tac', 'lan_lui', 'xa'].includes(r.ly) ? t('dung.' + r.ly) : '');
  const theo = () => { const o = DIO.o(); if (!cam || o == null) return; const s = co(), lx = W / 2 / s - 3, ly = H / 2 / s - 2.5, x = OBD.cot(o) + 0.5, y = OBD.hang(o) + 0.5; cam.x = Math.max(x - Math.max(0, lx), Math.min(x + Math.max(0, lx), cam.x)); cam.y = Math.max(y - Math.max(0, ly), Math.min(y + Math.max(0, ly), cam.y)); };
  let hLuu = 0; const luu = () => { clearTimeout(hLuu); hLuu = setTimeout(() => { if (window.LUU && !(window.TG && TG.ngam) && !S.dang && !S.chet) LUU.save('auto'); }, 300); };   // game chỉ tự lưu khi qua ngày; dừng giữa đường thì cũng lưu để mở lại đúng ô
  const xong = r => {   // hết chuyến hoặc phải dừng
    chay = 0; luu(); bao = r ? r.dung || LY(r) : ''; const toi = !DIO.ngoai() && S.o_den == null; if (toi) { sel = null; kh = null; if (r && (r.ok || r.ly === 'xong')) mo = false; } if (typeof render === 'function') render();
  };
  const nhip = ma => {
    if (ma !== chay || !chay) return; const r = DIO.nhip(); cam = null; veCho();
    if (!r.ok || r.dung || S.o_den == null) return xong(r);
    if (S.o_den !== sel) sel = S.o_den;   // đuổi theo người đang đi: đích đổi theo họ
    kh = DIO.lo(); if (U.veTop) U.veTop(); veTt(); veSau(); setTimeout(() => nhip(ma), CF.nhip);
  };
  BDO.di = (o, an) => { if (o != null) sel = o; if (sel == null || sel === DIO.o()) return; bao = ''; const k = DIO.chan(); if (k) { bao = k; return veTt(); } if (S.o_den !== sel || an) DIO.dat(sel, an); khAn = null; if (U.st.ngan) U.ngan.dong(); chay = Date.now(); nhip(chay); };
  BDO.chon = o => { sel = o === DIO.o() ? null : o; bao = ''; tinhKh(); veTt(); veSau(); };
  BDO.dung = () => { if (chay) { chay = 0; luu(); bao = t('dung.tay'); if (typeof render === 'function') render(); } };
  BDO.motO = (dx, dy) => { if (chay) return BDO.dung(); const o = DIO.o(), j = OBD.so(OBD.cot(o) + dx, OBD.hang(o) + dy); if (j < 0) return; const r = DIO.buoc(j); if (r.ok) luu(); sel = S.o_den != null ? S.o_den : null; if (r.ok && S.o_den != null) DIO.dat(S.o_den, S.o_an); cam = null; veCho(); if (r.ok && r.nut) mo = false; bao = r.ok ? r.dung || '' : LY(r); if (typeof render === 'function') render(); };
  DIO.sauBuoc = r => { luu(); bao = r.ok ? r.dung || '' : LY(r); cam = null; if (r.ok && !r.dung && S.o_den != null) { sel = S.o_den; mo = true; chay = Date.now(); const ma = chay; setTimeout(() => nhip(ma), CF.nhip); } else if (r.ok && r.nut) mo = false; };   // qua trạm / cổng xong thì đi tiếp chuyến dở
  BDO.mo = id => { if (window.OCH) OCH.don(true); U.bd.dong(); if (U.st.ngan) U.ngan.dong(); mo = true; bao = ''; cam = null; sel = id != null ? DIO.nut(id) : S.o_den != null ? S.o_den : null; BDO.ve(); };
  BDO.dong = () => { if (DIO.ngoai()) return; mo = false; chay = 0; sel = null; kh = null; bao = ''; BDO.ve(); };
  BDO.dangMo = () => el.classList.contains('mo');
  BDO.ve = () => {
    const hien = !!S.node && !!S.hero && !S.chet && (mo || DIO.ngoai()), cu = BDO.dangMo(); el.classList.toggle('mo', hien); U.el.khung.classList.toggle(window.BDVE ? 'co-bdve' : 'co-odo', hien); if (!hien) return;
    dat(); if (!cu || !cam) { cam = null; veCho(); if (sel == null && S.o_den != null) sel = S.o_den; } if (sel === DIO.o()) sel = null; if (!chay) tinhKh(); veTt(); veSau();
  };

  // ---------- thao tác ----------
  el.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-o]'); if (!b) return; const a = b.dataset.o;
    if (a === 'to' || a === 'nho') phong(a === 'to' ? 1 : -1); else if (a === 'cho') { cam = null; veCho(); veSau(); } else if (a === 'tong') (window.BDVE ? BDVE.goc : U.bd.mo)(); else if (a === 'cg') { cg = !cg; veTt(); } else if (a === 'dong') BDO.dong();
    else if (a.startsWith('och:')) { const x = thuDay(); if (x) { const r = OCH.lam(x, a.slice(4)); bao = r.t || ''; kq = r.ok ? bao : null; if (r.vao) mo = false; else BDO.ve(); luu(); if (r.vao && typeof render === 'function') render(); } }
    else if (a.startsWith('tgo:')) { const [, k, i] = a.split(':'); if (k === 'gap') { bao = ''; if (TGO.gap(+i) && typeof render === 'function') render(); } else if (k === 'doi' || k === 'san') { bao = (k === 'doi' ? TGO.nhapDoi(+i) : TGO.sanDoi(+i)) || ''; kq = bao; BDO.ve(); luu(); } else { const o = k === 'theo' ? TGO.theo(+i) : TGO.cung(+i); if (o != null) BDO.di(o); else { bao = k === 'theo' ? LOI.t('tgo.mat_dau', { ten: NPCS[+i].ten }) : ''; BDO.ve(); } } }
    else if (a === 'suy') { const r = KHT.suy(); bao = r ? '' : bao; BDO.ve(); luu(); }
    else if (a === 'tim') { const r = YTO.tim(); bao = r.t || ''; kq = r.ok ? bao : null; BDO.ve(); luu(); }
    else if (a === 'hai_le') { const r = HL.hai(); bao = r.t || ''; kq = r.ok ? bao : null; BDO.ve(); luu(); }
    else if (a === 'di') BDO.di(); else if (a === 'di_an') BDO.di(null, true); else if (a === 'dung') BDO.dung(); else if (a === 'bo') { sel = null; kh = null; bao = ''; DIO.dat(null); BDO.ve(); } else if (a === 've') { sel = DIO.nut(S.node); BDO.di(); } else if (a === 'thang') { bao = ''; if (!S.dang) nghi(1); } });
  const phong = (d, x, y) => { const m = Math.max(0, Math.min(CF.co.length - 1, muc + d)); if (m === muc || !cam) return; if (x == null) { x = W / 2; y = H / 2; } const wx = cam.x + (x - W / 2) / co(), wy = cam.y + (y - H / 2) / co(); muc = m; cam.x = wx - (x - W / 2) / co(); cam.y = wy - (y - H / 2) / co(); veSau(); };
  const tai = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / (r.width || W), (e.clientY - r.top) * H / (r.height || H)]; };
  // ô ở điểm (x, y) trên khung: bấm vào khổ đất của một nơi thì tính là chính nơi đó (trừ khi trúng dấu một thứ)
  BDO.oTai = (x, y) => { let i = OBD.so(Math.floor(cam.x + (x - W / 2) / co()), Math.floor(cam.y + (y - H / 2) / co())); if (i >= 0 && window.BDVE && !(window.OCH && OCH.tai1(i) && OCH.thay(OCH.tai1(i)))) { const z = noi().find(z => z.k && BDVE.trongKho(i, z.o, z.n)); if (z) i = z.o; } return i; };
  BDO.diem = tai; BDO.khung = o => [X(o), Y(o), co()];
  BDO.cham = (x, y) => { const i = BDO.oTai(x, y); if (i < 0) return; if (chay) return BDO.dung(); bao = ''; if (i === sel && kh && kh.buoc) return BDO.di(); if (i === DIO.o()) { sel = null; kh = null; } else { sel = i; } BDO.ve(); };
  const pt = new Map(); let chum = 0;
  cv.addEventListener('pointerdown', e => { const p = tai(e); pt.set(e.pointerId, p); try { cv.setPointerCapture(e.pointerId); } catch (x) { } if (pt.size === 1) keo = { x: p[0], y: p[1], cx: cam.x, cy: cam.y, xa: false }; else { const [a, b] = [...pt.values()]; chum = Math.hypot(a[0] - b[0], a[1] - b[1]); if (keo) keo.xa = true; } });
  cv.addEventListener('pointermove', e => { if (!pt.has(e.pointerId)) return; const p = tai(e); pt.set(e.pointerId, p); if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > chum * 1.3 || d < chum / 1.3) { phong(d > chum ? 1 : -1, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); chum = d; } return; } if (!keo) return; const dx = p[0] - keo.x, dy = p[1] - keo.y; if (!keo.xa && Math.abs(dx) + Math.abs(dy) < 8) return; keo.xa = true; cam.x = Math.max(0, Math.min(OBD.w, keo.cx - dx / co())); cam.y = Math.max(0, Math.min(OBD.h, keo.cy - dy / co())); veSau(); });
  const tha = e => { const p = pt.get(e.pointerId); pt.delete(e.pointerId); if (e.type === 'pointerup' && p && keo && !keo.xa && !pt.size) BDO.cham(p[0], p[1]); if (!pt.size) keo = null; };
  cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
  cv.addEventListener('wheel', e => { e.preventDefault(); const now = Date.now(); if (now - (phong.t || 0) < 120) return; phong.t = now; const p = tai(e); phong(e.deltaY < 0 ? 1 : -1, p[0], p[1]); }, { passive: false });
  const PHIM = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
  window.addEventListener('keydown', e => {
    if (!BDO.dangMo() || U.st.bando || U.st.ngan || S.dang || S.ay || S.cong || S.dgCho || S.gchCho || (document.getElementById('u-cm') || { style: { display: 'none' } }).style.display !== 'none' || e.ctrlKey || e.metaKey || e.altKey || /^(input|select|textarea)$/i.test((e.target && e.target.tagName) || '')) return;
    const k = String(e.key).toLowerCase(), p = PHIM[k]; if (p) { e.preventDefault(); e.stopImmediatePropagation(); BDO.motO(p[0], p[1]); }
    else if (k === 'enter') { e.preventDefault(); e.stopImmediatePropagation(); chay ? BDO.dung() : BDO.di(); } else if (k === 'escape' && !DIO.ngoai()) { e.preventDefault(); e.stopImmediatePropagation(); BDO.dong(); }
  }, true);
  window.addEventListener('resize', () => setTimeout(BDO.ve, 0));
  // ngăn kéo mở lúc ở ngoài đường: mua bán, việc nhà của nút vừa rời thì không làm được
  U.el.ngan.addEventListener('click', e => { if (!DIO.ngoai()) return; const b = e.target.closest && e.target.closest('[data-bhm],[data-bhg],[data-sk],[data-ttr],[data-von],[data-hv],[data-dm],[data-dmak],[data-nha],[data-lay],[data-doi]'); if (b) { e.preventDefault(); e.stopImmediatePropagation(); log(t('khoa.ngoai'), 'b'); } }, true);

  // ---------- móc ----------
  const v0 = U.ve; U.ve = function () { const r = v0.apply(this, arguments); try { BDO.ve(); } catch (e) { console.error('UI.ve ban_do_o', e); } return r; };
  const d0 = U.di; U.di = function (to) { if (DIO.ngoai()) { BDO.mo(to); return BDO.di(); } mo = false; return d0.apply(this, arguments); };
  const x0 = U.bd.diXa; if (x0) U.bd.diXa = function (p) { if (DIO.ngoai()) { BDO.mo(p[p.length - 1]); return BDO.di(); } return x0.apply(this, arguments); };
  const n0 = U.tenNoi; U.tenNoi = () => (DIO.ngoai() ? esc(t('ui.ngoai')) : n0());
})();
