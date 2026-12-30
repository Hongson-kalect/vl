/* Bản đồ mới trong game (người dùng 2026-12-02: "áp bản đồ mới vào game, giữ các chức năng test bật tắt").
   Thay UI.bd.ve (ui/ngan_keo.js) bằng bản của trang xem (xem/xbd.js): zoom vô cấp + kéo + chụm, 19 vùng chia 7 nước, mức hiển thị theo zoom,
   đường ngắn nhất + km nhiều chặng, vị trí người chơi. Giữ luật game: sương mù theo nút (SM.tt / SM.vt / SM.canh / SM.reveal), đi bằng U.di (theo giờ).
   THỬ NGHIỆM (tắt mặc định, nút 🛠 hoặc ?debug=1 / ?mohet=1; nhớ trong localStorage 'thanhha_test'): mở hết sương mù, lớp tài nguyên, số liệu debug, dịch chuyển tức thì.
   Muốn quay lại bản đồ cũ: thêm ?bdcu=1 vào địa chỉ. */
(function () {
  'use strict';
  if (!window.UI || !UI.bd || !window.VUNG || /[?&]bdcu=1/.test(location.search)) return;
  const U = UI, B = U.bd, esc = U.esc, V = window.VUNG, NS = 'http://www.w3.org/2000/svg';
  const VUNGI = Object.fromEntries(V.vung.map(v => [v.id, v])), TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, V.quoc_gia);
  const MAU = { dai_duc: '#c0483a', van_thuy: '#3a7fb5', thiet_lan: '#7a7a7a', sa_da: '#d09a2e', tuyet_son: '#6aa7b5', van_diep: '#4f9a54', phu_hai: '#8a5aa8' };
  const RANK = { T1: 0, T2: 1, KDB: 2, VY: 2, T3: 3, T4: 4 }, PX = { T1: 6.5, T2: 5, KDB: 4.8, VY: 5, T3: 4, T4: 3 }, FS = { T1: 14, T2: 12.5, KDB: 12, VY: 12, T3: 11.5, T4: 10.5 };
  const TNC = { mo: ['#8a8f98', 'Mỏ'], vung_duoc: ['#4f9d5b', 'Vùng dược liệu'], dia_bao: ['#c9a227', 'Địa bảo'], bai_thu: ['#c9604f', 'Bãi yêu thú'] };
  const BAC = [['#5d8f3e', 'bậc 0'], ['#d1a12a', 'bậc 1'], ['#cc6a24', 'bậc 2'], ['#8f1f1f', 'bậc 3 trở lên']];   // màu vùng thú theo bậc
  const mauVy = n => BAC[Math.max(0, Math.min(3, n.bac || 0))][0];
  const sucVy = n => { const k = n.nac_khuyen_nghi || 0, thieu = k - S.nac; return thieu <= 0 ? ['#3f6f2a', 'vừa sức'] : thieu <= 2 ? ['#a05a10', 'hơi quá sức'] : ['#a02a2a', 'rất nguy hiểm']; };
  const KEY = 'thanhha_test';
  const test = () => { if (window.SM && SM.DEBUG) return true; try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const datTest = b => { try { localStorage.setItem(KEY, b ? '1' : '0'); } catch (e) { } };
  const M = B.moi = { cam: null, sel: null, tn: false, bay: false };   // trạng thái giữ qua các lần vẽ lại
  const tt = n => window.SM ? SM.tt(n.id) : (S.seen[n.id] ? 3 : 2), vt = n => window.SM ? SM.vt(n) : n;
  const canh = (a, b) => window.SM ? SM.canh(a, b) : true;

  // đường ngắn nhất theo cạnh đã biết (nhiều chặng)
  function duong(a, b) {
    const d = { [a]: 0 }, pv = {}, xong = new Set();
    for (;;) { let u = null, du = Infinity; for (const i in d) if (!xong.has(i) && d[i] < du) { u = i; du = d[i]; } if (u == null || u === b) break; xong.add(u);
      for (const v in (ADJ[u] || {})) { if (!canh(u, v)) continue; const nd = du + ADJ[u][v]; if (d[v] == null || nd < d[v]) { d[v] = nd; pv[v] = u; } } }
    if (d[b] == null) return null; const path = [b]; while (path[0] !== a) path.unshift(pv[path[0]]); return { path, km: d[b] };
  }
  B.diXa = path => {   // đi lần lượt từng chặng bằng U.di (mỗi chặng tính giờ, sự kiện giữa đường sẽ dừng chuỗi)
    let i = 1; const buoc = () => { if (i >= path.length || S.dang) return; const to = path[i]; if (S.node !== path[i - 1]) return; U.di(to); i++; setTimeout(() => { if (S.node === to) buoc(); }, 1500); }; buoc();
  };

  B.ve = () => {
    if (window.SM) setTimeout(SM.mini, 0);
    const root = U.el.bando; if (!U.st.bando) { root.classList.remove('mo'); return; }
    const NUT = DATA.ban_do.nut, CANH = DATA.ban_do.canh, T = test(), ngO = !!(window.DIO && DIO.ngoai()), cur = ngO ? OBD.td(DIO.o()) : NODE[S.node];   // 4.2: đang ở ô hoang thì dấu «bạn» đứng đúng ô
    if (S.fog && S.seen) S.seen[S.node] = 1;
    root.innerHTML = `<div class="scrim"></div><div class="bd bm"><svg class="bm-svg"></svg>
      <div class="bt"><button data-a="fit" title="Toàn cảnh">⌂</button><button data-a="in">＋</button><button data-a="out">－</button><button data-a="me" title="Về chỗ bạn đứng">⌖</button><button data-a="test" class="${T ? 'on' : ''}" title="Chế độ thử nghiệm">🛠</button>${T ? `<button data-a="fog">${window.SM && SM.moHet() ? 'Sương mù: tắt' : 'Sương mù: bật'}</button><button data-a="tn" class="${M.tn ? 'on' : ''}">Tài nguyên</button>` : ''}${window.BDO ? `<button data-a="odo">${esc(LOI.t('o.ui.ten'))}</button>` : ''}<span class="lv m"></span></div>
      <button class="dong" aria-label="Đóng">✕</button><div class="bm-cg u-giay"></div></div><div class="tin u-giay" hidden></div>`;
    root.classList.add('mo');
    const svg = root.querySelector('svg'), bd = root.querySelector('.bd'), tin = root.querySelector('.tin');
    const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a || {}) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
    const NHO = NUT.length <= 60;   // bản đồ ít nút (bản thử Đại Dực): chấm nào đã biết cũng vẽ ở mọi mức zoom
    const cg = root.querySelector('.bm-cg');
    const veCg = () => { if (M.cg == null) M.cg = window.innerWidth > 700 && window.innerHeight > 500; const ch = (m, t, c) => `<div><i class="${c || ''}" style="background:${m}"></i>${t}</div>`;
      cg.innerHTML = `<b data-cg="1">Chú giải ${M.cg ? '▾' : '▸'}</b>` + (M.cg ? ch('#e0a458', 'Bạn đang ở đây') + ch('#3a3128', 'Thành, sơn môn (chấm to)', 'to') + ch('#3a3128', 'Trấn, làng (chấm nhỏ)', 'nho') + '<div><i style="background:#c9b48a;border-color:#3a3128;border-style:dashed"></i>??? nơi nghe đồn</div><div class="de">Vùng yêu thú</div>' + BAC.map(b => ch(b[0], b[1])).join('') + '<div><u style="border-color:#2c8fd6"></u>đường từ chỗ bạn</div><div><u style="border-color:#a8321f"></u>đường tới nơi chọn</div>' : ''); };
    cg.onclick = e => { if (e.target.closest('[data-cg]')) { M.cg = !M.cg; veCg(); } }; veCg();
    const wd = el('g'), W = () => svg.clientWidth || 600, H = () => svg.clientHeight || 600, s0 = () => Math.min(W(), H()) / 100 * 1.02;
    if (!M.cam) M.cam = { x: cur.x, y: cur.y, s: s0() * (innerHeight <= 500 ? 2.4 : 3.2) };
    const cam = M.cam, kz = () => cam.s / s0();
    el('image', { href: 'anh_nen/ban_do_the_gioi.webp', x: 0, y: 0, width: 100, height: 100, preserveAspectRatio: 'none', style: 'filter:saturate(.55) contrast(.7) brightness(1.12)' }, wd);
    el('rect', { x: -60, y: -60, width: 220, height: 220, fill: '#efe6d0', 'fill-opacity': '.38', 'pointer-events': 'none' }, wd);
    const gReg = el('g', { 'pointer-events': 'none' }, wd), gEdge = el('g', { 'pointer-events': 'none' }, wd), gVy = el('g', { 'pointer-events': 'none' }, wd), gTN = el('g', { 'pointer-events': 'none' }, wd);
    // sương mù (toạ độ thế giới)
    if (S.fog && !(window.SM && SM.moHet())) { const rr = 7; el('defs', {}, wd).innerHTML = `<filter id="bmblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${rr * 0.35}"/></filter><mask id="bmmask" maskUnits="userSpaceOnUse" x="-60" y="-60" width="220" height="220"><rect x="-60" y="-60" width="220" height="220" fill="#fff"/>${(window.SM ? SM.reveal() : Object.keys(S.seen).filter(id => NODE[id]).map(id => ({ id, f: 1 }))).map(({ id, f }) => `<circle cx="${NODE[id].x}" cy="${NODE[id].y}" r="${(id === S.node ? rr * 1.15 : rr) * f}" fill="#000" filter="url(#bmblur)"/>`).join('')}</mask>`; el('rect', { x: -60, y: -60, width: 220, height: 220, fill: '#0b0907', 'fill-opacity': '.74', mask: 'url(#bmmask)', 'pointer-events': 'none' }, wd); }
    const gNode = el('g', {}, wd), gRoute = el('g', { 'pointer-events': 'none' }, wd), gMe = el('g', { 'pointer-events': 'none' }, wd), gLab = el('g', { 'pointer-events': 'none' }, wd);
    // vùng: hull các nút đã biết
    const hull = P => { const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; p.forEach(q => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }); p.slice().reverse().forEach(q => { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }); return lo.slice(0, -1).concat(up.slice(0, -1)); };
    const regs = []; V.vung.forEach(v => { const ns = v.nut.map(i => NODE[i]).filter(n => n && tt(n) >= 2); if (!ns.length) return; const c = NHO ? '#8a7650' : MAU[v.quoc_gia] || '#888', h = hull(ns.map(n => [n.x, n.y])), d = h.length >= 3 ? 'M' + h.map(p => p.join(' ')).join('L') + 'Z' : 'M' + h.map(p => p.join(' ')).join('L') + 'L' + h[h.length - 1].join(' ');
      const path = el('path', { d, fill: c, stroke: c, 'stroke-linejoin': 'round' }, gReg), t = el('text', { class: 'bm-rl', fill: c }, gLab); t.textContent = v.ten; regs.push({ v, path, t, cx: ns.reduce((s, n) => s + n.x, 0) / ns.length, cy: ns.reduce((s, n) => s + n.y, 0) / ns.length }); });
    const edges = CANH.filter(e => NODE[e.a] && NODE[e.b] && canh(e.a, e.b)).map(e => ({ e, l: el('line', { stroke: 'rgba(60,48,36,.55)' }, gEdge) }));
    NUT.filter(n => n.tier === 'VY' && tt(n) >= 2).forEach(n => { n.__bmvy = el('circle', { cx: n.x, cy: n.y, r: n.r || 3, fill: mauVy(n), 'fill-opacity': .14, stroke: mauVy(n), 'stroke-opacity': .6, 'stroke-dasharray': '3 3' }, gVy); });
    if (T && M.tn && window.TN) TN.diem.forEach(d => { const c = TNC[d.l]; if (!c) return; el('circle', { cx: d.x, cy: d.y, r: d.r, fill: c[0], 'fill-opacity': d.l === 'vung_duoc' ? 0.16 : 0.38, stroke: c[0], 'stroke-width': 0.25 }, gTN); });
    const nodes = NUT.filter(n => tt(n) >= 1).map(n => { const p = vt(n), k = tt(n), g = el('g', { class: 'bm-n', 'data-id': n.id }, gNode), hit = el('circle', { fill: 'transparent' }, g), pt = el('circle', { fill: n.tier === 'VY' ? mauVy(n) : '#3a3128', stroke: n.tier === 'VY' ? '#2a2018' : '#7a6a52', opacity: k === 3 ? 1 : k === 2 ? .8 : .5 }, g), tx = el('text', { class: 'bm-nl' }, gLab); const nhan = k === 1 ? '???' : (n.ten.length > 18 ? n.ten.slice(0, 17) + '…' : n.ten); tx.textContent = nhan; if (k === 1) pt.setAttribute('stroke-dasharray', '2 2');
      g.addEventListener('click', ev => { if (moved) return; ev.stopPropagation(); chon(n.id); }); return { n, p, k, g, hit, pt, tx, nhan }; });
    const routeEl = el('polyline', { fill: 'none', stroke: '#a8321f', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gRoute);
    const meP = el('circle', { fill: 'rgba(168,50,31,.35)' }, gMe), meD = el('circle', { fill: '#e0a458', stroke: '#fff' }, gMe);
    const lv = root.querySelector('.lv');
    function draw() {
      const s = cam.s, k = kz(), gk = Math.min(3, Math.max(0.9, Math.pow(k, 0.55))), gt = Math.min(1.5, Math.max(1, Math.pow(k, 0.2)));
      wd.setAttribute('transform', `translate(${W() / 2 - cam.x * s},${H() / 2 - cam.y * s}) scale(${s})`); lv.textContent = k < 1.8 ? 'vùng' : k < 4.5 ? 'trấn thành' : 'chi tiết';
      regs.forEach(r => { r.path.setAttribute('stroke-width', 5.2); r.path.setAttribute('opacity', (k < 2.4 ? 0.26 : k < 3.8 ? 0.26 * (3.8 - k) / 1.4 : 0).toFixed(3)); r.t.setAttribute('x', r.cx); r.t.setAttribute('y', r.cy); r.t.style.fontSize = (k < 1.6 ? 21 : 24) / s + 'px'; r.t.setAttribute('stroke-width', 3.5 / s); r.t.style.display = k >= 1.2 && k < (NHO ? 2 : 2.8) ? '' : 'none'; });
      gVy.style.display = k >= (NHO ? 1.2 : 2.4) ? '' : 'none'; routeEl.setAttribute('stroke-width', 3 / s);
      const lim = NHO ? 9 : k < 1.3 ? -1 : k < 1.8 ? 0 : k < 2.8 ? 2 : k < 4.5 ? 3 : 4, ph = [];
      nodes.forEach(o => { const n = o.n, r = RANK[n.tier] == null ? 4 : RANK[n.tier], here = n.id === S.node; o.vis = r <= lim || M.sel === n.id || here; const [px, py] = [W() / 2 + (o.p.x - cam.x) * s, H() / 2 + (o.p.y - cam.y) * s]; const trongKhung = px > -60 && py > -30 && px < W() + 60 && py < H() + 30; o.g.style.display = o.vis && trongKhung ? '' : 'none'; o.tx.style.display = 'none'; if (!o.vis || !trongKhung) return;
        const rr = (PX[n.tier] || 4) * gk / s; o.hit.setAttribute('cx', o.p.x); o.hit.setAttribute('cy', o.p.y); o.hit.setAttribute('r', Math.max(12, (PX[n.tier] || 4) * gk + 6) / s); o.pt.setAttribute('cx', o.p.x); o.pt.setAttribute('cy', o.p.y); o.pt.setAttribute('r', rr); o.pt.setAttribute('stroke-width', (M.sel === n.id ? 2.5 : 1) / s);
        o.tx.textContent = n.tier === 'VY' && o.k > 1 && k >= 2.8 ? `${o.nhan} (nấc ${n.nac_khuyen_nghi}+)` : o.nhan;
        o.tx.style.fontSize = (FS[n.tier] || 11) * gt / s + 'px'; o.tx.setAttribute('stroke-width', 3 / s); ph.push({ o, r, px, py }); });
      // đường: chỉ vẽ khi hai đầu đều đang hiện (không còn đường đứt vào khoảng trống)
      const hien = new Set(nodes.filter(o => o.vis).map(o => o.n.id)), coDuong = k >= (NHO ? 0 : 1.8);
      gEdge.style.display = coDuong ? '' : 'none'; if (coDuong) edges.forEach(o => { const a = vt(NODE[o.e.a]), b = vt(NODE[o.e.b]), adj = o.e.a === S.node || o.e.b === S.node; o.l.style.display = hien.has(o.e.a) && hien.has(o.e.b) ? '' : 'none'; o.l.setAttribute('x1', a.x); o.l.setAttribute('y1', a.y); o.l.setAttribute('x2', b.x); o.l.setAttribute('y2', b.y); o.l.setAttribute('stroke-width', (adj ? 2.2 : 1) / s); o.l.setAttribute('stroke', adj ? '#2c8fd6' : 'rgba(60,48,36,.55)'); });
      // tên nơi: thử bên phải, trái, dưới, trên; tránh đè tên khác và chấm khác
      const used = ph.map(q => [q.px - 4, q.py - 4, q.px + 4, q.py + 4, q.o]);
      const cham = (q, o) => used.some(u => u[4] !== o && q[0] < u[2] && q[2] > u[0] && q[1] < u[3] && q[3] > u[1]);
      if (NHO) regs.forEach(r => { if (r.t.style.display === 'none') return; const x = W() / 2 + (r.cx - cam.x) * s, y = H() / 2 + (r.cy - cam.y) * s, w = r.v.ten.length * 6; used.push([x - w, y - 18, x + w, y + 6, r]); });
      ph.sort((a, b) => (a.o.n.id === S.node ? -1 : 0) - (b.o.n.id === S.node ? -1 : 0) || (a.o.n.id === M.sel ? -1 : 0) - (b.o.n.id === M.sel ? -1 : 0) || a.r - b.r).forEach(({ o, px, py }) => {
        const n = o.n, co = (FS[n.tier] || 11) * gt, w = o.tx.textContent.length * co * 0.54 + 4, h = co + 3, d = (PX[n.tier] || 4) * gk + 3;
        const cho = [['start', d, 0], ['end', -d, 0], ['middle', 0, d + h / 2], ['middle', 0, -d - h / 2]].map(([neo, dx, dy]) => { const x0 = px + dx - (neo === 'start' ? 0 : neo === 'end' ? w : w / 2), y0 = py + dy - h / 2; return { neo, dx, dy, q: [x0, y0, x0 + w, y0 + h, o] }; });
        const trong = c => c.q[0] >= 0 && c.q[2] <= W() && c.q[1] >= 0 && c.q[3] <= H();
        const c = cho.find(c => trong(c) && !cham(c.q, o)) || (n.id === S.node || M.sel === n.id ? cho.find(trong) || cho[0] : null); if (!c) return;
        used.push(c.q); o.tx.style.textAnchor = c.neo; o.tx.setAttribute('x', o.p.x + c.dx / s); o.tx.setAttribute('y', o.p.y + (c.dy + co * 0.34) / s); o.tx.style.display = ''; });
      const r = 6 * gk / s; meP.setAttribute('cx', cur.x); meP.setAttribute('cy', cur.y); meP.setAttribute('r', r * 2); meD.setAttribute('cx', cur.x); meD.setAttribute('cy', cur.y); meD.setAttribute('r', r); meD.setAttribute('stroke-width', 1.5 / s);
    }
    // đường tới nút đang chọn
    function veDuong() { const sel = M.sel && NODE[M.sel], r = sel && sel.id !== S.node ? duong(S.node, sel.id) : null; routeEl.setAttribute('points', r ? r.path.map(i => vt(NODE[i]).x + ',' + vt(NODE[i]).y).join(' ') : ''); return r; }
    function chon(id) {
      M.sel = id; const n = NODE[id], k = tt(n), r = veDuong(), v = VUNGI[V.nut_vung[id]], T2 = test(); draw();
      let h = `<b>${esc(k === 1 ? 'Nơi nghe đồn' : n.ten)}</b>`;
      if (k <= 1) h += `<span class="m">Nghe đồn — chưa rõ đường tới đó. Hãy đi tới nơi kề bên hoặc hỏi thăm thêm.</span>`;
      else {
        h += `<span class="m">${esc(n.loai || (n.tier === 'VY' ? 'Vùng yêu thú' : ''))}${n.tier === 'VY' ? ' · bậc ' + n.bac + ' · nên từ nấc ' + n.nac_khuyen_nghi : ''} · ${esc(TENQ[n.quoc_gia] || '')}${v ? ' · ' + esc(v.ten) : ''}</span>`;
        if ((n.moi_truong || []).length) h += `<span class="m">Địa hình: ${n.moi_truong.map(x => esc(x === 'sông' && n.song ? `sông (${n.song})` : x)).join(', ')}${(n.dia_hinh || []).length ? ' · gần đây: ' + n.dia_hinh.map(d => `${esc(d.ten)} (${d.km} km)`).join(', ') : ''}</span>`;   // 7a (the_gioi/162)
        if (window.SHU) h += SHU.tom(id); else if ((n.the_luc || []).length) h += `<span class="m">${n.the_luc.slice(0, 3).map(x => esc(FACT(x))).join(', ') + (n.the_luc.length > 3 ? '…' : '')}</span>`;
        if (ngO) h += `<button class="u-btn son" data-odi="1">${esc(LOI.t('o.ui.mo'))}</button>`;
        else if (id === S.node) h += '<span class="m"><b>Bạn đang ở đây.</b></span>';
        else if (r) h += `<span class="m">Đường đi: ${r.km} km · ${r.path.length - 1} chặng${window.DG ? ' · ' + [...new Set(r.path.slice(1).map((b, i) => DG.TEN[DG.loai(r.path[i], b)]))].join(', ') : ''} · ${chuDuong(window.DG ? r.path.slice(1).reduce((s, b, i) => s + DG.kmDi(r.path[i], b), 0) : r.km)}${n.tier === 'VY' ? ` · <b style="color:${sucVy(n)[0]}">${sucVy(n)[1]}</b>` : ''}</span><button class="u-btn son" data-bmgo="1">${r.path.length > 2 ? 'Đi tới đây (' + (r.path.length - 1) + ' chặng)' : 'Đi tới đây'}</button>`;
        else h += '<span class="m">Chưa có đường đã biết tới đó.</span>';
        if (window.DHN && r && !ngO && id !== S.node) { const c = DHN.cau(r.path); if (c) h += `<span class="m"><b style="color:#a8321f">${esc(c)}</b></span>`; }   // 4.4b: đèo hiểm
        if (window.GCH) { if (r && !ngO && id !== S.node) { const c = r.path.slice(1).map((b, i) => GCH.cau(r.path[i], b)).find(Boolean); if (c) h += `<span class="m"><b style="color:#a8321f">${esc(c)}</b></span>`; } GCH.cut(id).forEach(c => { h += `<span class="m">${esc(c)}</span>`; }); }   // 4.3: báo trước, biên cụt
        if (!ngO && id !== S.node && window.BDO) h += ` <button class="u-btn" data-odi="1">${esc(LOI.t('o.ui.mo'))}</button>`;
      }
      if (T2) { const tnp = window.TN ? TN.diem.filter(d => d.n === id) : []; h += `<span class="m bm-dbg">[thử nghiệm] ${esc(id)} · (${n.x}, ${n.y}) · ${esc(n.tier)} · sương mù ${window.SM ? SM.that(id) : '—'}${tnp.length ? '<br>điểm tài nguyên: ' + tnp.map(d => (TNC[d.l] || [0, d.l])[1] + ' [' + d.nl.slice(0, 3).map(t => (TN.nl[t[0]] || {}).t).join(', ') + ']').join('; ') : ''}</span>${id !== S.node ? '<button class="u-btn" data-tp="1">Dịch chuyển tới đây (thử nghiệm)</button>' : ''}`; }
      tin.hidden = false; tin.innerHTML = h;
      const od = tin.querySelector('[data-odi]'); if (od) od.onclick = () => BDO.mo(id);
      const g = tin.querySelector('[data-bmgo]'); if (g) g.onclick = () => { if (r.path.length === 2) U.di(id); else { B.dong(); B.diXa(r.path); } };
      const tp = tin.querySelector('[data-tp]'); if (tp) tp.onclick = () => { S.node = id; S.dd = 'hub'; S.npc = null; S.npcMsg = ''; if (window.log) log(`(Thử nghiệm) Dịch chuyển tới ${n.ten}.`, 'a'); M.cam = { x: n.x, y: n.y, s: cam.s }; render(); B.ve(); };
    }
    // kéo / chụm / cuộn
    let moved = false; const ptrs = new Map(); let drag = null, pinch = null;
    const zoomAt = (f, sx, sy) => { const rc = svg.getBoundingClientRect(), px = sx - rc.left, py = sy - rc.top, wx = cam.x + (px - W() / 2) / cam.s, wy = cam.y + (py - H() / 2) / cam.s, ns = Math.max(s0() * 0.9, Math.min(s0() * 14, cam.s * f)); cam.s = ns; cam.x = wx - (px - W() / 2) / ns; cam.y = wy - (py - H() / 2) / ns; draw(); };
    svg.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = false; if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y }; else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) }; } });
    svg.addEventListener('pointermove', e => { if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptrs.size === 2 && pinch) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt(d / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch.d = d; moved = true; return; }
      if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) { if (!moved) { try { svg.setPointerCapture(e.pointerId); } catch (x) { } } moved = true; cam.x = drag.cx - dx / cam.s; cam.y = drag.cy - dy / cam.s; draw(); } } });
    const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; setTimeout(() => moved = false, 0); } };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); }, { passive: false });
    // nút
    root.querySelector('.scrim').onclick = B.dong; root.querySelector('.dong').onclick = B.dong;
    const rc = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    root.querySelector('.bt').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
      if (a === 'in') zoomAt(1.6, ...rc()); else if (a === 'out') zoomAt(1 / 1.6, ...rc()); else if (a === 'fit') { const P = nodes.map(o => o.p), x = P.map(p => p.x), y = P.map(p => p.y), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y); cam.x = (x0 + x1) / 2; cam.y = (y0 + y1) / 2; cam.s = Math.max(s0() * 0.9, Math.min(s0() * 6, (W() - 150) / Math.max(1, x1 - x0), (H() - 110) / Math.max(1, y1 - y0))); draw(); } else if (a === 'me') { cam.x = cur.x; cam.y = cur.y; cam.s = Math.max(cam.s, s0() * 3); draw(); }
      else if (a === 'odo') BDO.mo(M.sel && tt(NODE[M.sel]) >= 2 ? M.sel : null);
      else if (a === 'test') { datTest(!test()); B.ve(); } else if (a === 'fog') { SM.moHet(!SM.moHet()); B.ve(); } else if (a === 'tn') { M.tn = !M.tn; B.ve(); } };
    draw(); if (M.sel && NODE[M.sel] && tt(NODE[M.sel]) >= 1) chon(M.sel);
  };
  // đóng thì quên nút đang chọn (lần mở sau về chỗ đứng); camera giữ lại
  const dong0 = B.dong; B.dong = () => { M.sel = null; M.cam = null; return dong0(); };
  const FACT = k => (DATA.thu_the_luc[k] && DATA.thu_the_luc[k].ten) || k;
  const css = document.createElement('style'); css.textContent = `
#u-bando .bd.bm{width:min(94vw,860px);height:min(90vh,860px);margin:0;left:50%;top:50%;transform:translate(-50%,-50%)}
#u-bando .bm-svg{cursor:grab;touch-action:none}#u-bando .bm-n{cursor:pointer}
#u-bando .bm-rl,#u-bando .bm-nl{font-family:inherit;paint-order:stroke;stroke:rgba(244,239,228,.88);stroke-linejoin:round;pointer-events:none;font-weight:700;text-anchor:middle}
#u-bando .bm-nl{fill:#1d1710;text-anchor:start;font-weight:600}
#u-bando .bt{flex-wrap:wrap;max-width:75%}#u-bando .bt .lv{align-self:center;font-size:12px;margin-left:4px}#u-bando .bt button.on{background:linear-gradient(#e8c98a,#d3a95b)}
#u-bando .bm-dbg{font-size:11px;color:#6a5a3a}
#u-bando .bm-cg{position:absolute;left:8px;bottom:8px;padding:6px 10px;font-size:12px;line-height:1.5;max-height:70%;overflow:auto}#u-bando .bm-cg b{cursor:pointer;display:block}
#u-bando .bm-cg div{display:flex;align-items:center;gap:6px}#u-bando .bm-cg div.de{font-weight:700;margin-top:2px}
#u-bando .bm-cg i{width:9px;height:9px;border-radius:50%;border:1px solid #2a2018;flex:none;margin:0 2px}#u-bando .bm-cg i.to{width:13px;height:13px;margin:0}#u-bando .bm-cg i.nho{width:7px;height:7px;margin:0 3px}
#u-bando .bm-cg u{width:13px;border-top:2px solid;flex:none}`; document.head.appendChild(css);
})();
