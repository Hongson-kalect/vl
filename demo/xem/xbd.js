/* Trang XEM BẢN ĐỒ thế giới (độc lập với ván chơi; người dùng 2026-12-02): zoom vô cấp, thu nhỏ → hiện tên vùng / nước thay cho chữ và icon nhỏ,
   bấm vùng → phóng vào, bấm nút → «Vào nút» (animation) → Phố chính ghép lớp + Tab 2 + địa điểm + hành động + sự kiện (icon theo nguồn mở, ghi điều kiện nhỏ).
   Dữ liệu: data.js (DATA), data_vung.js (VUNG, tools/he/x06), data_hd_all.js (HD_ALL, tools/he/x03), data_noi_canh.js (NOI_CANH), ui/hub.js (HUB.anchors / duong / nen), nen.js (NenAPI). */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const NUT = DATA.ban_do.nut, CANH = DATA.ban_do.canh, NODE = Object.fromEntries(NUT.map(n => [n.id, n])), V = window.VUNG, HD = window.HD_ALL, NA = window.NenAPI, HUB = window.HUB, NEN2 = window.NEN2 || { vy: [], ghim: { nut: [], tl: [], vy: [] }, vy_nhom: {} };
  const VUNG = Object.fromEntries(V.vung.map(v => [v.id, v])), NUOC = V.quoc_gia;
  const MAU = { dai_duc: '#c0483a', van_thuy: '#3a7fb5', thiet_lan: '#7a7a7a', sa_da: '#d09a2e', tuyet_son: '#6aa7b5', van_diep: '#4f9a54', phu_hai: '#8a5aa8' };
  const TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, NUOC);
  const han = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const vungCua = id => VUNG[V.nut_vung[id]];

  // ================= BẢN ĐỒ =================
  const svg = $('#map'), el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a || {}) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
  const wd = el('g'), cam = { x: 50, y: 50, s: 1 }; let s0 = 1, sel = null;
  el('image', { href: 'anh_nen/ban_do_the_gioi.webp', x: 0, y: 0, width: 100, height: 100, preserveAspectRatio: 'none' }, wd);
  el('rect', { x: -50, y: -50, width: 200, height: 200, fill: '#efe6d0', 'fill-opacity': '.30', 'pointer-events': 'none' }, wd);
  const gReg = el('g', {}, wd), gEdge = el('g', { 'pointer-events': 'none' }, wd), gVy = el('g', { 'pointer-events': 'none' }, wd), gTN = el('g', { 'pointer-events': 'none' }, wd), gNode = el('g', {}, wd), gRegL = el('g', { 'pointer-events': 'none' }, wd);
  const hull = P => { const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; p.forEach(q => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }); p.slice().reverse().forEach(q => { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }); return lo.slice(0, -1).concat(up.slice(0, -1)); };
  const PAD = 2.6, regs = [], nuoc = {};
  V.vung.forEach(v => {
    const pts = v.nut.map(i => [NODE[i].x, NODE[i].y]), h = hull(pts), c = MAU[v.quoc_gia] || '#888';
    const d = h.length >= 3 ? 'M' + h.map(p => p.join(' ')).join('L') + 'Z' : 'M' + h.map(p => p.join(' ')).join('L') + 'L' + h[h.length - 1].join(' ');
    const g = el('g', { class: 'reg', 'data-v': v.id }, gReg), path = el('path', { d, fill: c, stroke: c, opacity: '.26' }, g);
    path.addEventListener('click', e => { if (moved) return; flyBox(v.bbox, 2.9); });
    const cx = v.nut.reduce((s, i) => s + NODE[i].x, 0) / v.nut.length, cy = v.nut.reduce((s, i) => s + NODE[i].y, 0) / v.nut.length;
    regs.push({ v, g, path, cx, cy, t: el('text', { class: 'rl', fill: c }, gRegL) }); regs[regs.length - 1].t.textContent = v.ten;
    (nuoc[v.quoc_gia] = nuoc[v.quoc_gia] || []).push([cx, cy]);
  });
  const qlab = Object.entries(nuoc).map(([q, a]) => { const t = el('text', { class: 'ql', fill: MAU[q] }, gRegL); t.textContent = (NUOC[q] || q).toUpperCase(); return { q, t, cx: a.reduce((s, p) => s + p[0], 0) / a.length, cy: a.reduce((s, p) => s + p[1], 0) / a.length }; });
  const edges = CANH.map(e => ({ e, l: el('line', { stroke: 'rgba(60,48,36,.55)' }, gEdge) }));
  // --- lớp tài nguyên (the_gioi/97): vòng = phạm vi, độ đậm = cường độ lớn nhất
  const TN = window.TAI_NGUYEN || null, TNC = { mo: ['#8a8f98', 'Mỏ'], vung_duoc: ['#4f9d5b', 'Vùng dược liệu'], dia_bao: ['#c9a227', 'Địa bảo'], bai_thu: ['#c9604f', 'Bãi yêu thú'] }; let tnOn = false;
  if (TN) { TN.diem.forEach(d => { const m = Math.max(...d.tai_nguyen.map(t => t.cuong_do)), c = TNC[d.loai][0]; d.__el = el('circle', { cx: d.x, cy: d.y, r: d.pham_vi, fill: c, 'fill-opacity': Math.min(d.loai === 'vung_duoc' ? 0.16 : 0.4, 0.05 + m * 0.12), stroke: c, 'stroke-opacity': .7, 'stroke-width': .25 }, gTN); }); TN.don_dien.forEach(d => { const n = NODE[d.nut]; if (n) el('circle', { cx: n.x, cy: n.y, r: d.pham_vi, fill: '#9bd36b', 'fill-opacity': .22, stroke: '#6aa84f', 'stroke-width': .2, 'stroke-dasharray': '.8 .6' }, gTN); }); gTN.style.display = 'none'; const bb = document.createElement('button'); bb.id = 'b_tn'; bb.textContent = 'Tài nguyên'; bb.title = 'Bật / tắt lớp tài nguyên (phạm vi + cường độ)'; $('#b_vung').after(bb); bb.onclick = () => { tnOn = !tnOn; gTN.style.display = tnOn ? '' : 'none'; bb.style.fontWeight = tnOn ? 'bold' : ''; }; }
  NUT.filter(n => n.tier === 'VY').forEach(n => { n.__vy = el('circle', { cx: n.x, cy: n.y, fill: 'rgba(201,96,79,.12)', stroke: 'rgba(201,96,79,.4)', 'stroke-dasharray': '3 3' }, gVy); });
  const RANK = { T1: 0, T2: 1, KDB: 2, VY: 2, T3: 3, T4: 4 }, PX = { T1: 6.5, T2: 5, KDB: 4.8, VY: 5, T3: 4, T4: 3 }, FS = { T1: 14, T2: 12.5, KDB: 12, VY: 12, T3: 11.5, T4: 10.5 };
  const ghimFile = n => {
    if (n.tier === 'VY') { const g = NEN2.vy_nhom[n.id]; return g && NEN2.ghim.vy.indexOf(g) >= 0 ? 'vy_' + g : null; }
    if (n.tang === 'C0' || n.tang === 'C1') { const t = (n.the_luc || []).find(x => /^C[01]-/.test(x) && NEN2.ghim.tl.indexOf(x) >= 0); if (t) return 'tl_' + t; }
    const dd = DATA.dia_diem[n.id], k = dd && (dd.khuon + '_' + n.quoc_gia); return k && NEN2.ghim.nut.indexOf(k) >= 0 ? 'nut_' + k : null;
  };
  const nodes = NUT.map(n => {
    const g = el('g', { class: 'n' + (n.tier === 'VY' ? ' vy' : ''), 'data-id': n.id }, gNode), hit = el('circle', { fill: 'transparent' }, g), ring = el('circle', { class: 'ring', 'stroke-width': 1.5 }, g), pt = el('circle', { class: 'pt', 'stroke-width': 1 }, g);
    const gf = ghimFile(n), im = gf ? el('image', { href: 'anh_nen/ghim/' + gf + '.webp', 'pointer-events': 'none' }, g) : null, tx = el('text', { class: 'nl' }, g); tx.textContent = n.ten.length > 18 ? n.ten.slice(0, 17) + '…' : n.ten;
    g.addEventListener('click', ev => { if (moved) return; ev.stopPropagation(); chon(n.id, true); });
    g.addEventListener('dblclick', ev => { ev.stopPropagation(); vaoNut(n.id); });
    return { n, g, hit, ring, pt, im, tx };
  });

  // ===== Vị trí người chơi + đường đi (CHỈ GHI để kiểm tra, không chặn; the_gioi/91 §8) =====
  const CFT = { tamMax: 100, tamKm: 0.35, batDau: 'NODE_01' };   // TẠM: tâm lực tối đa / tháng, tâm lực mỗi km (chưa chốt số)
  const KM = {}; CANH.forEach(e => { (KM[e.a] = KM[e.a] || {})[e.b] = e.km; (KM[e.b] = KM[e.b] || {})[e.a] = e.km; });
  const P = { node: NODE[CFT.batDau] ? CFT.batDau : NUT[0].id, thang: 1, tam: CFT.tamMax, nhat: [] };
  function duongNgan(a, b) {
    const d = { [a]: 0 }, pv = {}, xong = new Set();
    for (;;) { let u = null, du = Infinity; for (const i in d) if (!xong.has(i) && d[i] < du) { u = i; du = d[i]; } if (u == null || u === b) break; xong.add(u); for (const v in (KM[u] || {})) { const nd = du + KM[u][v]; if (d[v] == null || nd < d[v]) { d[v] = nd; pv[v] = u; } } }
    if (d[b] == null) return null; const path = [b]; while (path[0] !== a) path.unshift(pv[path[0]]); return { path, km: d[b] };
  }
  function chiPhi(km) { const C = km * CFT.tamKm; if (C <= P.tam) return { C, them: 0, tamSau: P.tam - C }; const R = C - P.tam, them = Math.ceil(R / CFT.tamMax); return { C, them, tamSau: them * CFT.tamMax - R }; }
  const gRoute = el('g', { 'pointer-events': 'none' }, wd), routeEl = el('polyline', { fill: 'none', stroke: '#a8321f', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gRoute); gRoute.style.display = 'none';
  const gMe = el('g', { 'pointer-events': 'none' }, wd), meP = el('circle', { class: 'mep', fill: 'rgba(168,50,31,.35)' }, gMe), meD = el('circle', { fill: '#a8321f', stroke: '#fff' }, gMe), meT = el('text', { class: 'nl', 'font-weight': '700' }, gMe); meT.textContent = 'Bạn';
  const hienDuong = path => { routeEl.setAttribute('points', path.map(i => NODE[i].x + ',' + NODE[i].y).join(' ')); gRoute.style.display = ''; draw(); };
  const xoaDuong = () => { gRoute.style.display = 'none'; };
  function hud() { const h = $('#hud'); if (h) { h.textContent = `📍 ${NODE[P.node].ten} · Tháng ${P.thang} · Tâm lực ${Math.round(P.tam)}/${CFT.tamMax} (thử nghiệm: chỉ ghi, không chặn)`; h.title = P.nhat.slice(0, 8).join('\n') || 'Chưa đi đâu'; } }
  function veMe(s, gk, gt) { const n = NODE[P.node], r = 6 * gk / s; meP.setAttribute('cx', n.x); meP.setAttribute('cy', n.y); meP.setAttribute('r', r * 2); meD.setAttribute('cx', n.x); meD.setAttribute('cy', n.y); meD.setAttribute('r', r); meD.setAttribute('stroke-width', 1.5 / s); meT.setAttribute('x', n.x + r + 3 / s); meT.setAttribute('y', n.y - r - 2 / s); meT.style.fontSize = 13 * gt / s + 'px'; meT.setAttribute('stroke-width', 3 / s); routeEl.setAttribute('stroke-width', 3.4 / s); routeEl.setAttribute('stroke-dasharray', `${9 / s} ${6 / s}`); }
  const W = () => svg.clientWidth, H = () => svg.clientHeight;
  function fit() { s0 = Math.min(W(), H()) / 100 * 1.02; if (!cam.k0) { cam.s = s0; cam.k0 = 1; } }
  const kz = () => cam.s / s0, toScr = (x, y) => [W() / 2 + (x - cam.x) * cam.s, H() / 2 + (y - cam.y) * cam.s];
  function draw() {
    const s = cam.s, k = kz(), gk = Math.min(3, Math.max(0.9, Math.pow(k, 0.55))), gt = Math.min(1.5, Math.max(1, Math.pow(k, 0.2))); wd.setAttribute('transform', `translate(${W() / 2 - cam.x * s},${H() / 2 - cam.y * s}) scale(${s})`);
    veMe(s, gk, gt);
    $('#lv').textContent = k < 1.8 ? 'Mức: vùng' : k < 4.5 ? 'Mức: nút lớn' : 'Mức: chi tiết';
    regs.forEach(r => {
      r.path.setAttribute('stroke-width', 2 * PAD); const op = k < 2.4 ? 0.26 : k < 3.8 ? 0.26 * (3.8 - k) / 1.4 : 0.0; r.path.setAttribute('opacity', op.toFixed(3)); r.g.style.pointerEvents = k < 2.4 ? 'auto' : 'none';
      const f = (k < 1.6 ? 21 : 24) / s; r.t.setAttribute('x', r.cx); r.t.setAttribute('y', r.cy); r.t.setAttribute('font-size', f); r.t.setAttribute('stroke-width', 3.5 / s); r.op = k < 1.2 ? 0 : k < 1.7 ? (k - 1.2) / 0.5 : k < 2.8 ? 1 : k < 3.8 ? (3.8 - k) / 1.0 : 0; r.t.style.opacity = r.op; r.t.style.display = r.op > 0.02 ? '' : 'none';
      r.t.style.fontSize = f + 'px';
    });
    qlab.forEach(q => { const f = 44 / s; q.t.setAttribute('x', q.cx); q.t.setAttribute('y', q.cy); q.t.setAttribute('stroke-width', 5 / s); q.t.style.fontSize = f + 'px'; q.t.style.opacity = k < 1.25 ? 0.88 : k < 1.75 ? 0.88 * (1.75 - k) / 0.5 : 0; q.t.style.display = k < 1.75 ? '' : 'none'; });
    { const us = []; regs.slice().sort((a, b) => b.v.so_nut - a.v.so_nut).forEach(r => { if (r.t.style.display === 'none') return; const [px, py] = toScr(r.cx, r.cy), w = r.v.ten.length * 24 * 0.56, h = 26, b0 = [px - w / 2, py - h / 2, px + w / 2, py + h / 2]; if (us.some(q => b0[0] < q[2] && b0[2] > q[0] && b0[1] < q[3] && b0[3] > q[1])) r.t.style.display = 'none'; else us.push(b0); }); }
    gEdge.style.display = k >= 1.8 ? '' : 'none'; if (k >= 1.8) edges.forEach(o => { const a = NODE[o.e.a], b = NODE[o.e.b]; if (!a || !b) return; o.l.setAttribute('x1', a.x); o.l.setAttribute('y1', a.y); o.l.setAttribute('x2', b.x); o.l.setAttribute('y2', b.y); o.l.setAttribute('stroke-width', 1.3 / s); });
    gVy.style.display = k >= 2.4 ? '' : 'none'; NUT.forEach(n => { if (n.__vy) n.__vy.setAttribute('r', (n.r || 3)); });
    // nút: mức hiển thị
    const lim = k < 1.3 ? -1 : k < 1.8 ? 0 : k < 2.8 ? 2 : k < 4.5 ? 3 : 4, ph = [];
    nodes.forEach(o => { const n = o.n, r = RANK[n.tier] == null ? 4 : RANK[n.tier]; o.vis = r <= lim || sel === n.id; o.g.style.display = o.vis ? '' : 'none'; if (!o.vis) return;
      const [px, py] = toScr(n.x, n.y); o.vis = px > -60 && py > -30 && px < W() + 60 && py < H() + 30; o.g.style.display = o.vis ? '' : 'none'; if (!o.vis) return;
      const rr = (PX[n.tier] || 4) * gk / s, big = o.im && k >= 2.2;
      o.hit.setAttribute('cx', n.x); o.hit.setAttribute('cy', n.y); o.hit.setAttribute('r', Math.max(12, (PX[n.tier] || 4) * gk + 6) / s);
      o.pt.setAttribute('cx', n.x); o.pt.setAttribute('cy', n.y); o.pt.setAttribute('r', rr); o.pt.setAttribute('stroke-width', 1 / s); o.pt.style.display = big ? 'none' : '';
      o.ring.setAttribute('cx', n.x); o.ring.setAttribute('cy', n.y); o.ring.setAttribute('r', rr + 5 / s); o.ring.setAttribute('stroke-width', 2 / s); o.ring.style.display = sel === n.id ? '' : 'none'; o.g.classList.toggle('sel', sel === n.id);
      if (o.im) { const z = (n.tier === 'T1' ? 34 : n.tier === 'T2' ? 28 : n.tier === 'VY' ? 28 : 22) * gk / s; o.im.setAttribute('x', n.x - z / 2); o.im.setAttribute('y', n.y - z / 2); o.im.setAttribute('width', z); o.im.setAttribute('height', z); o.im.style.display = big ? '' : 'none'; }
      o.tx.setAttribute('x', n.x + (big ? 18 * gk : 8 * gk) / s); o.tx.setAttribute('y', n.y + 3.5 * gt / s); o.tx.style.fontSize = (FS[n.tier] || 11) * gt / s + 'px'; o.tx.setAttribute('stroke-width', 3 / s);
      ph.push({ o, r, px, py }); });
    // nhãn: ưu tiên nút lớn, không chồng nhau
    const used = []; ph.sort((a, b) => a.r - b.r).forEach(({ o, px, py }) => { const n = o.n, w = Math.min(n.ten.length, 18) * (FS[n.tier] || 11) * gt * 0.56 + 6, h = (FS[n.tier] || 11) * gt + 3, x0 = px + 8 * gk, y0 = py - h / 2, ok = !used.some(q => x0 < q[2] && x0 + w > q[0] && y0 < q[3] && y0 + h > q[1]) || sel === n.id; o.tx.style.display = ok && k >= 1.8 ? '' : 'none'; if (ok) used.push([x0, y0, x0 + w, y0 + h]); });
  }
  let anim = null;
  function fly(x, y, kz1, ms) {
    if (anim) cancelAnimationFrame(anim); const a = { x: cam.x, y: cam.y, s: cam.s }, s1 = s0 * kz1, t0 = performance.now(); ms = ms == null ? 700 : ms;
    return new Promise(res => { const st = t => { const p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; cam.s = a.s * Math.pow(s1 / a.s, e); cam.x = a.x + (x - a.x) * e; cam.y = a.y + (y - a.y) * e; draw(); if (p < 1) anim = requestAnimationFrame(st); else { anim = null; res(); } }; anim = requestAnimationFrame(st); });
  }
  const flyBox = (bb, maxK) => { const w = Math.max(bb[2] - bb[0], 6) + 14, h = Math.max(bb[3] - bb[1], 6) + 14, k = Math.min(maxK || 6, Math.min(W() / (w * s0), H() / (h * s0))); return fly((bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2, Math.max(1, k)); };
  function zoomAt(f, sx, sy) { if (anim) { cancelAnimationFrame(anim); anim = null; } const wx = cam.x + (sx - W() / 2) / cam.s, wy = cam.y + (sy - H() / 2) / cam.s, ns = Math.max(s0 * 0.9, Math.min(s0 * 40, cam.s * f)); cam.s = ns; cam.x = wx - (sx - W() / 2) / ns; cam.y = wy - (sy - H() / 2) / ns; draw(); }
  // kéo / chụm
  let moved = false; const ptrs = new Map(); let drag = null, pinch = null;
  svg.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = false; if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) }; drag = null; } });
  svg.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2 && pinch) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt(d / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch.d = d; moved = true; return; }
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) { if (!moved) { try { svg.setPointerCapture(e.pointerId); } catch (x) { } } moved = true; svg.classList.add('keo'); if (anim) { cancelAnimationFrame(anim); anim = null; } } if (moved) { cam.x = drag.cx - dx / cam.s; cam.y = drag.cy - dy / cam.s; draw(); } }
  });
  const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; svg.classList.remove('keo'); setTimeout(() => moved = false, 0); } };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); }, { passive: false });
  svg.addEventListener('click', () => { if (!moved && sel) { /* bấm nền: giữ chọn */ } });
  $('#b_in').onclick = () => zoomAt(1.6, W() / 2, H() / 2); $('#b_out').onclick = () => zoomAt(1 / 1.6, W() / 2, H() / 2); $('#b_fit').onclick = () => fly(50, 50, 1, 600);
  addEventListener('resize', () => { fit(); draw(); });

  // ================= TÌM + DANH SÁCH VÙNG =================
  const dl = $('#dl_tim'); NUT.slice().sort((a, b) => (RANK[a.tier] || 9) - (RANK[b.tier] || 9)).forEach(n => { const o = document.createElement('option'); o.value = `${n.ten} — ${TENQ[n.quoc_gia] || ''}`; dl.appendChild(o); }); V.vung.forEach(v => { const o = document.createElement('option'); o.value = `${v.ten} — vùng`; dl.appendChild(o); });
  $('#tim').addEventListener('change', e => { const t = e.target.value; const n = NUT.find(n => `${n.ten} — ${TENQ[n.quoc_gia] || ''}` === t), v = V.vung.find(v => `${v.ten} — vùng` === t); if (n) chon(n.id, true); else if (v) flyBox(v.bbox, 2.9); e.target.blur(); });
  const vl = $('#vlist'); vl.innerHTML = Object.keys(NUOC).map(q => `<h5 style="color:${MAU[q]}">${esc(NUOC[q])}</h5>` + V.vung.filter(v => v.quoc_gia === q).map(v => `<button data-v="${v.id}">${esc(v.ten)} <span class="m">· ${v.so_nut} nút</span></button>`).join('')).join('');
  vl.onclick = e => { const b = e.target.closest('[data-v]'); if (b) { flyBox(VUNG[b.dataset.v].bbox, 2.9); vl.hidden = true; } };
  $('#b_vung').onclick = () => vl.hidden = !vl.hidden;

  // ================= PANEL NÚT =================
  const TIER = { T1: 'Trung tâm (T1)', T2: 'Thành (T2)', T3: 'Trấn (T3)', T4: 'Thôn / bến / trại (T4)', KDB: 'Căn cứ / cấm địa', VY: 'Vùng yêu thú' };
  const FACT = k => (DATA.thu_the_luc[k] && DATA.thu_the_luc[k].ten) || k;
  function chon(id, bay) { sel = id; const n = NODE[id]; if (bay) fly(n.x, n.y, Math.max(kz(), n.tier === 'T4' ? 5 : 4), 650); draw(); panelNut(id); }
  function di(id) { const r = duongNgan(P.node, id); if (!r) return; const c = chiPhi(r.km), a = NODE[P.node].ten; P.thang += c.them; P.tam = c.tamSau; P.nhat.unshift(`${a} → ${NODE[id].ten}: ${Math.round(r.km)} km, ${Math.round(c.C)} tâm lực${c.them ? ', +' + c.them + ' tháng' : ''}`); P.node = id; hud(); fly(NODE[id].x, NODE[id].y, Math.max(kz(), 3.2), 700); draw(); panelNut(id); }
  function tnHtml(id) {
    const c = TN && TN.cho[id]; if (!c) return ''; const L = (a, f) => a.map(f).join(', ');
    return `<details class="kv"><summary><b>Sản vật &amp; chợ</b> · sản xuất ${c.n_san_xuat} · bán ${c.n_ban}</summary>` +
      (c.san_xuat.length ? `<div><b>Sản xuất:</b> ${esc(L(c.san_xuat.slice(0, 10), s => s.ten + ' ' + s.cuong_do))}</div>` : '') +
      (c.ban.length ? `<div><b>Bán:</b> ${esc(L(c.ban, b => b.ten + (b.nguon === 'nhap' ? ' ←' + NODE[b.tu].ten + ' ' + b.km + 'km' : '')))}</div>` : '') +
      (c.thieu.length ? `<div><b>Thiếu:</b> ${esc(L(c.thieu, x => x.ten))}</div>` : '') +
      (c.xuat.length ? `<div><b>Xuất đi:</b> ${esc(L(c.xuat, x => x.ten + ' →' + x.n_nut + ' nút'))}</div>` : '') +
      (c.vu_khi.length ? `<div><b>Vũ khí đặc sản:</b> ${esc(L(c.vu_khi, v => v.loai + ' ' + v.muc))}${c.huong_cong_phap.length ? ' · hướng công pháp: ' + esc(c.huong_cong_phap.join(', ')) : ''}</div>` : '') + `</details>`;
  }
  function panelNut(id) {
    const n = NODE[id], v = vungCua(id), kd = DATA.dia_diem[id], p = $('#info'); let RT = '';
    if (id !== P.node) { const r = duongNgan(P.node, id); if (r) { const c = chiPhi(r.km); RT = `<div class="kv rt"><b>Từ vị trí bạn (${esc(NODE[P.node].ten)}):</b> ${Math.round(r.km)} km · ${r.path.length - 1} chặng · tâm lực ≈ ${Math.round(c.C)} (tạm)${c.them ? ` · <b>+${c.them} tháng</b> (mỗi tháng thêm tiêu hết tâm lực để đi đường)` : ' · trong tháng này'}<div class="m">Đi theo đường cạnh ngắn nhất, không phải đường chim bay. Chỉ ghi để kiểm tra, không chặn.</div></div><button class="vao di" data-di="1">Đi tới đây ▸ (ghi thời gian)</button><button class="nut" data-dat="1" style="width:100%;margin-top:5px">Đặt vị trí ở đây (miễn phí)</button>`; hienDuong(r.path); } else { RT = '<div class="kv m">Không có đường nối tới nút này.</div>'; xoaDuong(); } } else { RT = '<div class="kv m">📍 Bạn đang đứng ở đây.</div>'; xoaDuong(); } const adj = Object.keys(CANH.reduce((a, e) => { if (e.a === id) a[e.b] = 1; if (e.b === id) a[e.a] = 1; return a; }, {})).filter(i => NODE[i]);
    p.innerHTML = `<button class="x" aria-label="Đóng">✕</button><h3>${esc(n.ten)}</h3><div class="m">${esc(TIER[n.tier] || n.tier)} · ${esc(TENQ[n.quoc_gia] || '')}${v ? ' · ' + esc(v.ten) : ''}</div>` +
      (n.loai ? `<div class="kv"><b>Loại:</b> ${esc(n.loai)}${n.tang && n.tang !== '—' ? ' · tầng ' + esc(n.tang) : ''}</div>` : '') + ((n.moi_truong || []).length ? `<div class="kv"><b>Môi trường:</b> ${esc(n.moi_truong.join(', '))}</div>` : '') +
      ((n.the_luc || []).length ? `<div class="kv"><b>Thế lực:</b> ${esc(n.the_luc.slice(0, 5).map(FACT).join(', '))}${n.the_luc.length > 5 ? '…' : ''}</div>` : '') +
      (n.tuong_tac ? `<div class="kv m">${esc(n.tuong_tac.slice(0, 220))}${n.tuong_tac.length > 220 ? '…' : ''}</div>` : '') +
      (n.tier === 'VY' ? `<div class="kv"><b>Bậc ${n.bac || '?'}</b> · nên từ nấc ${n.nac_khuyen_nghi || '?'}${(n.loai_thu || []).length ? '<br>' + esc(n.loai_thu.map(t => t.ten).join(', ')) : ''}</div>` : '') +
      (kd && kd.tab1 ? `<div class="kv"><b>Địa điểm:</b> ${kd.tab1.tong} ô trên bản đồ (Tab 1) · ${kd.dia_diem.filter(d => d.tab === 2).length} ngoại vi / có điều kiện (Tab 2)</div>` : '') +
      (adj.length ? `<div class="kv"><b>Nút kề (${adj.length}):</b></div><div class="chips">${adj.map(i => `<button data-g="${i}">${esc(NODE[i].ten)}</button>`).join('')}</div>` : '') +
      tnHtml(id) + RT + `<button class="vao" data-vao="1">Vào nút ▸ (xem địa điểm, hành động)</button>`;
    p.hidden = false; p.querySelector('.x').onclick = () => { sel = null; p.hidden = true; xoaDuong(); draw(); };
    const bd = p.querySelector('[data-di]'); if (bd) bd.onclick = () => di(id); const bt = p.querySelector('[data-dat]'); if (bt) bt.onclick = () => { P.node = id; P.nhat.unshift('Đặt vị trí tại ' + NODE[id].ten + ' (miễn phí)'); hud(); draw(); panelNut(id); };
    p.querySelectorAll('[data-g]').forEach(b => b.onclick = () => chon(b.dataset.g, true)); p.querySelector('[data-vao]').onclick = () => vaoNut(id);
  }

  // ================= CẢNH NÚT =================
  const TU = { bat_ky: 'bất kỳ', vat_giau: 'vật giấu', muc_tieu: 'mục tiêu', cai_trang: 'cải trang', cong_phap_an_than: 'công pháp ẩn thân', vat_la: 'vật lạ', san_pham_che_tac: 'sản phẩm chế tác', nguyen_lieu: 'nguyên liệu', cong_thuc: 'công thức', trang_bi: 'trang bị', bang_chung: 'bằng chứng', nguoi_bi_bat: 'người bị bắt', ke_co_toi: 'kẻ có tội', dia_diem_kin: 'địa điểm kín', dai_hoi: 'đại hội', dich_benh: 'dịch bệnh', thon_bi_tan_cong: 'thôn bị tấn công', dau_gia: 'đấu giá', co_dai_thuong: 'có đại thương', thang_tran_manh_hon: 'thắng trận mạnh hơn' };
  const vi = a => a == null ? '' : TU[a] || String(a).replace(/_/g, ' ');
  const dkText = (() => {
    const L = { khi_huyet: 'khí huyết', noi_cong: 'nội công', the_luc: 'thể lực', tam_luc: 'tâm lực', bac: 'bạc', hp: 'khí huyết' };
    const R = [[/^bac>=chi$/, 'đủ bạc'], [/^thanh_vien$/, 'là thành viên thế lực chủ'], [/^chuc_vu>=(.+)$/, 'chức vụ cấp ≤ $1'], [/^hc>=N$/, 'hảo cảm đủ ngưỡng'], [/^th<=(.+)$/, 'thù hận ≤ $1'], [/^th<=N$/, 'thù hận thấp'], [/^quen$/, 'người quen / giới thiệu'], [/^ky_nang_chu_tam$/, 'đã chú tâm một kĩ năng'],
      [/^(the_luc|khi_huyet|noi_cong|tam_luc)([<>]=?)(\d+)%$/, (m, a, o, b) => `${L[a]} ${o.replace('>=', '≥').replace('<=', '≤')} ${b}%`], [/^co_vat:(.+)$/, (m, a) => 'có ' + vi(a)], [/^co_manh_moi:(.+)$/, (m, a) => 'biết manh mối: ' + vi(a)],
      [/^npc_co_mat:(.+)$/, (m, a) => 'NPC «' + vi(a) + '» có mặt'], [/^su_kien:(.+)$/, (m, a) => 'đang có sự kiện «' + vi(a) + '»'], [/^the_gioi:(.+)$/, (m, a) => 'thế giới: ' + vi(a)], [/^gio:ban_dem$/, 'ban đêm'], [/^bi_thuong$/, 'đang bị thương'],
      [/^canh_gioi>=(.+)$/, 'cảnh giới ≥ $1'], [/^danh_vong>=(.+)$/, 'danh vọng ≥ $1'], [/^cong_hien>=chi$/, 'đủ cống hiến'], [/^truy_na>0$/, 'đang bị truy nã'], [/^lo_noi_kin$/, 'đã lộ nơi kín'], [/^bi_chan_o_cong$/, 'đang bị chặn ở cổng']];
    const one = t => { t = t.trim(); for (const [re, to] of R) { if (re.test(t)) return t.replace(re, to); } return t.replace(/_/g, ' '); };
    return t => String(t).split(' | ').map(one).join(' hoặc ');
  })();
  const IC = { luon: ['●', 'Luôn có'], dieu_kien: ['🔑', 'Cần điều kiện'], thoi_gian: ['⏳', 'Theo thời gian'], su_kien: ['⚡', 'Khi có sự kiện'], bi_mat: ['👁', 'Bí mật (cần phát hiện)'] };
  const TT = { co: ['đã chạy trong game', 's-co'], re: ['chỉ hiển thị', 's-re'], kiem: ['cần kiểm', 's-kiem'], de_sau: ['để sau', 's-de_sau'] };
  const QUYEN = { cong_khai: 'công khai', thanh_vien: 'thành viên', chuc_vu: 'cần chức vụ', quen: 'cần quen biết', tra_phi: 'trả phí', thu_han: 'thù hận ≤ ngưỡng', canh_gioi: 'giới hạn cảnh giới', khong_gioi_han: '' };
  const quyen = q => String(q || 'cong_khai').split(/[|+]/).map(t => QUYEN[t] == null ? t : QUYEN[t]).filter(Boolean).join(' / ');
  const khop = (d, t) => { const ex = [d.dong_vai].concat(d.gop || []).filter(Boolean); return t[0] === '~' ? (d.id.indexOf(t.slice(1)) >= 0 || ex.some(x => x.indexOf(t.slice(1)) >= 0)) : (d.id === t || (t === 'van_phong_the_luc' && d.id.indexOf('vp:') === 0) || d.id.replace(/^dt:/, '') === t || ex.indexOf(t) >= 0); };
  const lvNut = n => (n.the_luc || []).map(k => DATA.thu_the_luc[k] && DATA.thu_the_luc[k].linh_vuc).filter(Boolean);
  const envOk = (khu, n) => { if (!khu) return true; const a = x => [].concat(x || []);
    if (khu.moi_truong && !a(khu.moi_truong).some(t => (n.moi_truong || []).indexOf(t) >= 0)) return false; if (khu.dia_tang && a(khu.dia_tang).indexOf(n.tier) < 0) return false;
    if (khu.loai_nut && a(khu.loai_nut).indexOf(n.loai) < 0) return false; if (khu.linh_vuc && !a(khu.linh_vuc).some(t => lvNut(n).indexOf(t) >= 0)) return false; if (khu.vung_yeu_thu && n.tier !== 'VY') return false; return true; };
  const KH = { vao_khu: 'khi vào khu', moi_ngay: 'mỗi ngày', duong_di: 'khi đi đường', sau_tran: 'sau trận', dang_bi_thuong: 'khi đang bị thương' };
  const evRow = (e, loai) => { const cs = (e.dieu_kien_chi_so || []).map(c => { if (c.chi_so == null) return c.tag ? 'có dấu ấn «' + vi(c.tag) + '»' : c.dau_an ? 'có một trong các dấu ấn: ' + [].concat(c.dau_an).map(vi).join(', ') : JSON.stringify(c); const nm = ({ khi_huyet: 'khí huyết', noi_cong: 'nội công', the_luc: 'thể lực', tam_luc: 'tâm lực' })[c.chi_so] || vi(c.chi_so); return c.so_sanh === '==' && (c.gia_tri === 1 || c.gia_tri === true) ? nm : `${nm} ${c.so_sanh} ${c.don_vi === 'ti_le' ? Math.round(c.gia_tri * 100) + '%' : c.gia_tri}`; });
    const dk = [KH[e.kich_hoat] ? 'kích hoạt ' + KH[e.kich_hoat] : '', e.xac_suat != null ? 'xác suất ' + Math.round(e.xac_suat * 1000) / 10 + '%' : '', e.nac ? 'nấc ' + e.nac[0] + '–' + e.nac[1] : '', cs.length ? 'khi ' + cs.join(', ') : '', e.cooldown_ngay ? 'hồi ' + e.cooldown_ngay + ' ngày' : '', e.thanh_vien === 'chi_thanh_vien' ? 'chỉ thành viên' : ''].filter(Boolean).join(' · ');
    return `<div class="row"><div class="ic i-su_kien" title="Sự kiện">⚡</div><div class="tx"><b>${esc(e.ten)}</b><span class="st s-re">${esc(loai)}</span><div class="dk">${esc(dk)}</div></div></div>`; };
  function suKien(nid, n, d) {
    const out = [], kd = d ? d.id.replace(/^dt:c\d+_[^_]+_/, '').replace(/^dt:/, '') : null;
    if (d) { DATA.su_kien.forEach(e => { if (e.dd_vao === d.id && e.khu && (e.khu.noi || []).indexOf(nid) >= 0) out.push(evRow(e, 'nội bộ thế lực')); }); }
    DATA.lap_lai.concat(DATA.chuoi_chung).forEach(e => { const dl = e.dd_loai; if (d ? (dl && (dl.indexOf(d.id) >= 0 || dl.indexOf(kd) >= 0 || dl.indexOf(d.dong_vai) >= 0 || (d.gop || []).some(g => dl.indexOf(g) >= 0)) && envOk(e.khu, n)) : (!dl && envOk(e.khu, n))) out.push(evRow(e, e.loai === 'chuoi_chung' ? 'chuỗi' : 'lặp lại')); });
    if (!d) DATA.su_kien.forEach(e => { if (!e.dd_vao && e.khu && (e.khu.noi || []).indexOf(nid) >= 0) out.push(evRow(e, 'nội bộ thế lực')); });
    return out;
  }
  const hdRow = a => { const ic = IC[a.nguon_mo] || IC.luon, tt = TT[a.tt] || TT.re, mo = a.mo.map(dkText), lam = a.lam.map(dkText);
    return `<div class="row"><div class="ic i-${a.nguon_mo}" title="${esc(ic[1])}">${ic[0]}</div><div class="tx"><b>${esc(a.ten)}</b><span class="st ${tt[1]}">${tt[0]}</span><div class="dk">${mo.length ? 'Mở khoá: ' + esc(mo.join('; ')) + '<br>' : ''}${lam.length ? 'Làm được khi: ' + esc(lam.join('; ')) : ''}${!mo.length && !lam.length ? '<i>không cần điều kiện</i>' : ''}</div></div></div>`; };
  const hdAt = d => HD.hd.filter(a => a.noi.some(t => khop(d, t)));
  const legend = `<div class="lg">${Object.entries(IC).map(([k, v]) => `<span><i class="i-${k}">${v[0]}</i>${v[1]}</span>`).join('')}</div>`;
  const subNoi = d => { const k = d.the_luc || d.id.slice(3), t = DATA.thu_the_luc[k], NC = window.NOI_CANH; if (!t || !NC) return ''; let m = NC.linh_vuc[t.linh_vuc]; if (t.linh_vuc === 'kiem_dao_phai' && NC.vo_quan_tang.indexOf(t.tang) >= 0) m = 'vo_quan'; const M = NC.mau[m]; if (!M) return '';
    const one = s => `<div class="sub"><b>${esc(s.ten)}</b> <span class="m">· ${esc(quyen(s.quyen_vao))}${s.hien === 'an' ? ' · ẩn' : ''}</span><div class="ac">${s.hanh_dong.map(a => `${a.nhom === 'dieu_kien' ? '🔑' : '●'} ${esc(a.ten)}`).join(' · ')}</div></div>`;
    return `<h4>Bên trong ${esc(FACT(k))} — ${esc(M.ten)}</h4><div class="m">Tab ngang:</div>${M.co_ban.map(one).join('')}<div class="m">Bổ sung:</div>${M.bo_sung.map(one).join('')}`; };
  let SC = null;   // trạng thái cảnh
  const htmlLoc = (nid, d) => {
    const n = NODE[nid], kd = DATA.dia_diem[nid];
    if (!d) {
      const sk = suKien(nid, n, null);
      return `<h3>${esc(n.ten)}</h3><div class="m">${esc(TIER[n.tier] || '')} · ${esc(TENQ[n.quoc_gia] || '')}</div>` + (kd && kd.tab1 ? `<div class="kv">Bấm một ô trên bản đồ hoặc thẻ ở dưới để xem địa điểm, hành động và sự kiện.<br><b>${kd.tab1.tong}</b> ô Tab 1 · <b>${kd.dia_diem.filter(x => x.tab === 2).length}</b> ngoại vi / có điều kiện.</div>` : '<div class="kv m">Nút này không có địa điểm con (vùng yêu thú / khu sự kiện).</div>') + legend +
        `<h4>Sự kiện chung của nút (${sk.length})</h4>${sk.slice(0, 40).join('') || '<div class="m">Không có sự kiện gắn riêng cho nút này.</div>'}${sk.length > 40 ? `<div class="m">… và ${sk.length - 40} sự kiện nữa</div>` : ''}`;
    }
    const sk = suKien(nid, n, d), as = hdAt(d), co = as.filter(a => a.nhom !== 'dieu_kien'), dk = as.filter(a => a.nhom === 'dieu_kien');
    return `<button class="x" id="p_x" aria-label="Bỏ chọn">✕</button><h3>${esc(d.ten)}</h3><div class="m">${d.tab === 1 ? 'Ô ' + d.o + ' (Tab 1)' : 'Ngoại vi (Tab 2)'} · ${esc(quyen(d.quyen_vao))}${d.hien === 'an' ? ' · <b>ẩn</b> (lộ khi mua tin / dò hỏi)' : d.hien === 'lo_khoa' ? ' · khoá ban đầu' : ''}</div>` +
      (d.chuc_nang ? `<div class="kv">${esc(d.chuc_nang)}</div>` : '') + ((d.npc_cs || d.npc) ? `<div class="kv"><b>NPC quầy:</b> ${esc(typeof (d.npc_cs || d.npc) === 'string' ? (d.npc_cs || d.npc) : ((d.npc_cs || d.npc).chuc_vu || ''))}</div>` : '') + legend +
      `<h4>Hành động có thể có (${as.length})</h4>` + (co.length ? '<div class="m">Cơ bản</div>' + co.map(hdRow).join('') : '') + (dk.length ? '<div class="m" style="margin-top:6px">Cần điều kiện</div>' + dk.map(hdRow).join('') : '') + (as.length ? '' : '<div class="m">Loại địa điểm này chưa có hành động riêng trong bảng (85).</div>') +
      `<h4>Sự kiện có thể xảy ra (${sk.length})</h4>${sk.join('') || '<div class="m">Chưa có sự kiện gắn với nơi này.</div>'}` + (d.id.indexOf('vp:') === 0 ? subNoi(d) : '');
  };
  const panelLoc = (nid, d) => { const pn = $('#scene .pn'); if (!pn) return; pn.innerHTML = htmlLoc(nid, d); const x = $('#p_x'); if (x) x.onclick = () => chonLoc(null); };
  function icon(d) { return NA.locIcon(d); }
  function dang(h, im, w, x, y, z, ex) { return `<img class="${im}" src="${h}" alt="" draggable="false" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${w}%;z-index:${z}${ex || ''}">`; }
  const DEC = { dong_bang: ['lieu', 'tre', 'dao', 'tung', 'bui_hoa', 'da_lon'], ven_song: ['lieu', 'lau_se_1', 'tre', 'bui_hoa', 'da_lon'], nui: ['tung', 'da_lon', 'cum_da', 'kho'], sa_mac: ['xuong_rong', 'kho', 'cum_da', 'da_lon'], tuyet: ['tung_tuyet', 'da_lon', 'cum_da'], nhiet_doi: ['chuoi', 'tre', 'bui_hoa', 'da_lon'], ven_bien: ['tung', 'da_lon', 'cum_da', 'lau_se_1'], thao_nguyen: ['co_cao', 'bui_hoa', 'cum_da'] };
  function hubHtml(nid) {
    const n = NODE[nid], kd = DATA.dia_diem[nid], CF = HUB.CF, seed = han('hub|' + nid), R = rng(seed);
    const t1 = kd.dia_diem.filter(d => d.tab === 1).sort((a, b) => a.o - b.o), nTr = kd.tab1.o_trong, tot = t1.length + nTr, A = HUB.anchors(tot), Wp = tot <= 6 ? 16 : tot <= 8 ? 14.5 : tot <= 12 ? 13 : tot <= 16 ? 11 : 9.5, cells = A.map((p, i) => ({ p, d: t1[i] || null }));
    const rd = HUB.duong(A, seed), dh = HUB.diaHinh(kd, n), road = dh === 'nui' || kd.khuon === 'thanh' || kd.khuon === 'trung_tam' ? 'da' : 'dat'; let h = '';
    h += `<svg class="rd" viewBox="0 0 ${CF.w} ${CF.h}" preserveAspectRatio="none"><defs><pattern id="hubRoad" patternUnits="userSpaceOnUse" width="300" height="300"><image href="${CF.dir}duong/duong_${road}.webp" width="300" height="300"/></pattern><filter id="hubRough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${seed % 97}"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter></defs><g filter="url(#hubRough)" stroke-linecap="round" stroke-linejoin="round" fill="none">` +
      rd.paths.map(d => `<path d="${d}" stroke="rgba(70,58,46,.5)" stroke-width="34"/><path d="${d}" stroke="url(#hubRoad)" stroke-width="28"/><path d="${d}" stroke="rgba(240,230,205,.22)" stroke-width="28"/>`).join('') +
      `<ellipse cx="${rd.hub[0]}" cy="${rd.hub[1]}" rx="86" ry="46" fill="rgba(70,58,46,.5)"/><ellipse cx="${rd.hub[0]}" cy="${rd.hub[1]}" rx="80" ry="41" fill="url(#hubRoad)"/></g></svg>`;
    const cam2 = rd.nut.concat(A.map(p => [p[0] * CF.w / 100, p[1] * CF.h / 100])), placed = [], pool = DEC[dh] || DEC.dong_bang;
    for (let i = 0; i < 120 && placed.length < 26; i++) { const x = 3 + R() * 94, y = 15 + R() * 82, px = [x * CF.w / 100, y * CF.h / 100]; if (cam2.some(q => Math.hypot(q[0] - px[0], q[1] - px[1]) < 78) || placed.some(q => Math.hypot(q[0] - px[0], q[1] - px[1]) < 56)) continue; placed.push(px); const s = pool[Math.floor(R() * pool.length)], f = /_\d$/.test(s) ? s : s + '_' + (1 + Math.floor(R() * 2)), cu = /da_lon|cum_da/.test(s) ? 0.55 : 1; h += dang(CF.dir + 'trang_tri/' + f + '.webp', 'dec', ((4.5 + R() * 3) * cu).toFixed(1), x, y, Math.round(y * 10)); }
    cells.forEach(({ p, d }, i) => {
      const kind = d ? (/^(cq|tl|tu)$/.test(d.nhom) ? 'nen_da' : 'san_lat') : 'dat_trong', v = 1 + (han((d ? d.id : 'trong' + i) + nid) % 2), z = Math.round(p[1] * 10); h += dang(CF.dir + 'o_dat/' + kind + '_' + v + '.webp', 'plot', Wp, p[0], p[1], z);
      if (!d) { h += `<span class="tr" style="left:${p[0].toFixed(1)}%;top:${(p[1] + 1.5).toFixed(1)}%;z-index:${z + 1}">Đất trống (ô thế lực)</span>`; return; }
      const src = icon(d), iw = Wp * 0.78; h += `<button class="loc" data-d="${esc(d.id)}" style="left:${p[0].toFixed(1)}%;top:${(p[1] - 1).toFixed(1)}%;width:${iw}%;z-index:${z + 5}">${src ? `<img src="${src}" alt="" draggable="false">` : '<span class="nof">◈</span>'}<span class="lb">${esc(d.ten)}</span></button>`;
    });
    return { h, bg: HUB.nen(kd, n), pos: Object.fromEntries(cells.filter(c => c.d).map(c => [c.d.id, c.p])) };
  }
  function vaoNut(id) {
    const n = NODE[id], kd = DATA.dia_diem[id]; $('#info').hidden = true; $('#vlist').hidden = true; sel = id;
    fly(n.x, n.y, 7, 650).then(() => {
      const [sx, sy] = toScr(n.x, n.y), sc = $('#scene'); sc.hidden = false; sc.style.transformOrigin = sx + 'px ' + sy + 'px';
      SC = { id, loc: null, inLoc: false };
      const hub = kd && kd.tab1 ? hubHtml(id) : null, t2 = kd && kd.tab1 ? kd.dia_diem.filter(d => d.tab === 2) : [];
      const vyImg = n.tier === 'VY' && NEN2.vy.indexOf(n.id) >= 0 ? 'anh_nen/vy/' + n.id + '.webp' : null;
      sc.innerHTML = `<div class="sh"><button class="nut" id="s_ra">◂ Ra bản đồ</button><b>${esc(n.ten)}</b><span class="m">${esc(TENQ[n.quoc_gia] || '')} · ${esc(TIER[n.tier] || '')}</span></div><div class="sb"><div class="stg"><div class="hubwrap"><div class="hub" id="hubv" style="background-image:url('${hub ? hub.bg : (vyImg || '')}')">${hub ? hub.h : '<div class="tt" style="position:absolute;left:14px;top:12px;background:rgba(244,239,228,.9);padding:4px 10px;border-radius:8px">Nút này không có Phố chính (chỉ có thông tin)</div>'}</div><div class="inner" id="inr"></div></div>` +
        (t2.length ? `<div class="t2h"><b>Ngoại vi &amp; nơi khác</b> · ${t2.length} (kể cả nơi ẩn, hiển thị đủ để xem)</div><div class="t2">${t2.map(d => { const src = icon(d); return `<div class="card" data-d="${esc(d.id)}">${src ? `<img src="${src}" alt="" draggable="false">` : '<span class="nof">◈</span>'}<b>${esc(d.ten)}</b><small>${esc(quyen(d.quyen_vao))}${d.hien === 'an' ? ' · ẩn' : ''}</small></div>`; }).join('')}</div>` : '') + `</div><div class="pn"></div></div>`;
      sc.animate([{ transform: 'scale(.08)', opacity: 0, filter: 'blur(14px)' }, { transform: 'scale(1)', opacity: 1, filter: 'blur(0)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
      SC.pos = hub ? hub.pos : {}; panelLoc(id, null);
      $('#s_ra').onclick = raNut; sc.querySelectorAll('[data-d]').forEach(b => b.onclick = ev => { ev.stopPropagation(); chonLoc(b.dataset.d, true); });
    });
  }
  function chonLoc(did, vao) {
    if (!SC) return; const kd = DATA.dia_diem[SC.id], d = did && kd.dia_diem.find(x => x.id === did);
    document.querySelectorAll('#scene .loc, #scene .card').forEach(b => b.classList.toggle('sel', !!d && b.dataset.d === did));
    if (SC.inLoc && vao && d && d.id === SC.loc) return; if (SC.inLoc && (!vao || (d && d.id !== SC.loc))) { if (vao && d) snapLoc(); else thoatLoc(); } SC.loc = d ? d.id : null; panelLoc(SC.id, d || null); if (d && vao) vaoLoc(d);
  }
  function vaoLoc(d) {
    const hv = $('#hubv'), inr = $('#inr'), r = NA.locScene(d), p = SC.pos && SC.pos[d.id] || [50, 55]; SC.inLoc = true;
    inr.style.backgroundImage = r ? `url('anh_nen/${r.tab}/${r.key}.webp')` : 'linear-gradient(#e9dfc8,#cbbd9a)'; inr.innerHTML = `<div class="tt"><b>${esc(d.ten)}</b> <span class="m">(bên trong) · bấm ô khác hoặc ✕ để ra</span></div>`; inr.style.display = 'block'; hv.style.transformOrigin = p[0] + '% ' + p[1] + '%';
    hv.animate([{ transform: 'scale(1)', filter: 'blur(0)', opacity: 1 }, { transform: 'scale(2.6)', filter: 'blur(7px)', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'forwards' });
    inr.animate([{ transform: 'scale(1.35)', opacity: 0, filter: 'blur(8px)' }, { transform: 'scale(1)', opacity: 1, filter: 'blur(0)' }], { duration: 560, easing: 'ease-out', fill: 'forwards' });
  }
  function snapLoc() {   // chuyển thẳng từ địa điểm này sang địa điểm khác: huỷ animation ngay (không đảo ngược, tránh màn hình đen)
    const hv = $('#hubv'), inr = $('#inr'); if (!hv || !inr) return; hv.getAnimations().forEach(a => a.cancel()); inr.getAnimations().forEach(a => a.cancel()); inr.style.display = 'none'; SC.inLoc = false;
  }
  function thoatLoc() {
    const hv = $('#hubv'), inr = $('#inr'); if (!SC || !SC.inLoc) return; SC.inLoc = false;
    hv.getAnimations().forEach(a => { a.reverse(); a.onfinish = () => a.cancel(); }); inr.getAnimations().forEach(a => { a.reverse(); a.onfinish = () => { a.cancel(); if (!SC || !SC.inLoc) inr.style.display = 'none'; }; });
  }
  async function raNut() {
    const sc = $('#scene'); if (!sc || sc.hidden) return; SC = null; const a = sc.animate([{ transform: 'scale(1)', opacity: 1, filter: 'blur(0)' }, { transform: 'scale(.08)', opacity: 0, filter: 'blur(14px)' }], { duration: 520, easing: 'cubic-bezier(.6,0,.8,.4)' });
    await a.finished.catch(() => { }); sc.hidden = true; sc.innerHTML = ''; fly(NODE[sel].x, NODE[sel].y, 3.4, 600); if (sel) panelNut(sel);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (SC && SC.inLoc) chonLoc(null); else if (SC) raNut(); else if (!$('#vlist').hidden) $('#vlist').hidden = true; } });
  $('#b_me').onclick = () => { fly(NODE[P.node].x, NODE[P.node].y, Math.max(kz(), 4), 700); };
  $('#b_reset').onclick = () => { P.thang = 1; P.tam = CFT.tamMax; P.nhat.length = 0; hud(); };
  hud(); fit(); cam.s = s0; draw();
  window.XBD = { P, duongNgan, chiPhi, di, test: () => { const r = { nut: 0, dd: 0, loi: [] }; NUT.forEach(n => { const kd = DATA.dia_diem[n.id]; try { htmlLoc(n.id, null); r.nut++; if (kd && kd.tab1) { hubHtml(n.id); kd.dia_diem.forEach(d => { htmlLoc(n.id, d); r.dd++; }); } } catch (e) { r.loi.push(n.id + ': ' + e.message); } }); return r; }, fly, chon, vaoNut, chonLoc, raNut, cam, regs, nodes, V, draw, kz };
})();
