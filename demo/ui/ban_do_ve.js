/* BDVE — vẽ bản đồ ô bằng tranh (bộ hình của mẫu giao diện, xem/truyen/trong_v_*): nền giấy, núi rừng theo địa hình 7a, sông, đường lượn,
   làng trấn thành theo vị trí ô. Đồng thời đặt bản đồ ô làm bản đồ chính (nút «Toàn cảnh» vẫn mở bản đồ lớn). Người dùng 2026-12-27.
   Chỉ vẽ; luật đi ở he/di_theo_o.js, màn ở ui/ban_do_o.js. Chỉ giao diện mới; ?bdo=cu về ô màu cũ; bot giữ bản đồ lớn. */
(function () {
  const BDO = window.BDO, U = window.UI, OBD = window.OBD;
  if (!BDO || !OBD || !U || !document.documentElement.classList.contains('gd') || /[?&](bot=|bdo=cu)/.test(location.search)) return;
  const V = window.BDVE = {};
  const ANH = {}, anh = k => { let i = ANH[k]; if (!i) { i = ANH[k] = new Image(); i.onload = () => BDO.veSau && BDO.veSau(); i.src = 'xem/truyen/trong_v_' + k + '.webp'; } return i; };
  const ve1 = (g, k, x, y, w, a) => { const i = anh(k); if (!i.complete || !i.naturalWidth) return; const h = w * i.naturalHeight / i.naturalWidth; g.globalAlpha = a == null ? 1 : a; g.drawImage(i, x - w / 2, y - h, w, h); g.globalAlpha = 1; };
  const bam = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  // màu đất nhạt phủ lên giấy
  const NEN = { dong_bang: '#c9d09c', thao_nguyen: '#bccd90', rung: '#9fba8c', rung_ram: '#86a77c', nui: '#bfb59c', nui_tuyet: '#e9eeee', nui_lua: '#bd9486', sa_mac: '#e8d596', hoang_mac: '#d9c092', dam_lay: '#96ada2', ven_bien: '#e3d9b4', dao: '#cdd3a8', oc_dao: '#abc98a', bang_nguyen: '#e4ecef', ho: '#a9c3c5' };
  // hình đứng trên ô: [xác suất cộng dồn, hình, bề ngang theo cỡ ô]
  const CAY = {
    nui: [[0.5, 'nui', 1.6], [0.62, 'cum_da_1', 0.75]], nui_tuyet: [[0.6, 'nui', 1.6]], nui_lua: [[0.55, 'nui', 1.5]],
    rung_ram: [[0.82, 'rung', 1.25]], rung: [[0.5, 'rung', 1.15], [0.68, 'tung_1', 0.75]], thao_nguyen: [[0.22, 'co', 0.65]], dong_bang: [[0.07, 'tung_1', 0.65], [0.13, 'tre_2', 0.65], [0.26, 'co', 0.6]],
    sa_mac: [[0.1, 'cum_da_1', 0.6]], hoang_mac: [[0.18, 'cum_da_1', 0.65]], dam_lay: [[0.4, 'co', 0.7]], ven_bien: [[0.12, 'co', 0.6]], dao: [[0.2, 'tung_1', 0.7]], oc_dao: [[0.3, 'tre_2', 0.7]]
  };
  const SUONG = '#8d8f8a';   // chưa thấy: phủ xám kín ô như Quỷ Cốc Bát Hoang (người dùng 2026-12-27, thay «vẽ nhạt» của 190)

  V.dat = (g, p) => {
    const { W, H, s, ds, L, X, Y } = p;
    g.fillStyle = SUONG; g.fillRect(0, 0, W, H);
    for (const i of ds) {
      if (!L[i]) continue; const x = X(i) - s / 2, y = Y(i) - s / 2;
      g.fillStyle = '#e4e3d2'; g.fillRect(x, y, s + 0.6, s + 0.6); g.globalAlpha = 0.6; g.fillStyle = NEN[OBD.dia(i).id] || '#c9ccb0'; g.fillRect(x, y, s + 0.6, s + 0.6); g.globalAlpha = 1;
      if (L[i] === 1) { g.fillStyle = 'rgba(96,98,94,.5)'; g.fillRect(x, y, s + 0.6, s + 0.6); }
    }
    g.strokeStyle = 'rgba(40,38,30,.16)'; g.lineWidth = 1; g.beginPath();
    for (const i of ds) { const x = X(i) - s / 2, y = Y(i) - s / 2; g.moveTo(x, y + s); g.lineTo(x, y); g.lineTo(x + s, y); } g.stroke();
    // sông: nối các ô nước kề nhau, ba lớp nét
    const ho = i => OBD.dia(i).id === 'ho', bo = i => ho(i) || OBD.ke(i).some(ho), nc = i => i >= 0 && L[i] && (OBD.dia(i).nuoc || ho(i)), P = new Path2D();
    for (const i of ds) { if (!nc(i)) continue; const c = OBD.cot(i), h = OBD.hang(i), dg = OBD.so(c + 1, h), dn = OBD.so(c, h + 1), t = [dg, dn]; if (!nc(dg) && !nc(dn)) t.push(OBD.so(c + 1, h + 1)); if (!nc(OBD.so(c - 1, h)) && !nc(dn)) t.push(OBD.so(c - 1, h + 1)); for (const j of t) if (nc(j) && !(bo(i) && bo(j))) { P.moveTo(X(i), Y(i)); P.lineTo(X(j), Y(j)); } }
    g.lineCap = g.lineJoin = 'round';
    for (const [m, w] of [['#7f9aa0', 0.66], ['#9db7bb', 0.52], ['#bdd0ce', 0.2]]) { g.strokeStyle = m; g.lineWidth = s * w; g.stroke(P); }
  };
  // núi, rừng, cỏ: chừa chỗ có nơi, đường, dấu
  V.cay = (g, p) => {
    const { ds, L, X, Y, s, tranh } = p;
    for (const i of ds) {
      if (!L[i] || tranh.has(i)) continue; const d = OBD.dia(i); if (d.nuoc || d.id === 'ho') continue;
      const c = OBD.cot(i), h = OBD.hang(i), r = bam(c, h), hang = (CAY[d.id] || []).find(z => r < z[0]); if (!hang) continue;
      const q = bam(c * 7, h * 3), k = hang[1] === 'nui' ? 'nui' + (1 + Math.floor(q * 3)) : hang[1] === 'rung' ? 'rung' + (1 + Math.floor(q * 2)) : hang[1];
      ve1(g, k, X(i) + (q - 0.5) * s * 0.35, Y(i) + s * 0.45, s * hang[2] * (0.85 + bam(h, c) * 0.3), L[i] === 2 ? 0.92 : 0.55);
    }
  };
  V.duong = (g, canh, p) => {
    const { L, X, Y, s } = p;
    g.lineCap = g.lineJoin = 'round';
    for (const [l, d] of canh) {
      const P = new Path2D(); P.moveTo(X(d[0]), Y(d[0]));
      for (let k = 1; k < d.length - 1; k++) P.quadraticCurveTo(X(d[k]), Y(d[k]), (X(d[k]) + X(d[k + 1])) / 2, (Y(d[k]) + Y(d[k + 1])) / 2);
      P.lineTo(X(d[d.length - 1]), Y(d[d.length - 1]));
      g.globalAlpha = L[d[0]] || L[d[d.length - 1]] ? 1 : 0.45; g.setLineDash([]);
      if (l === 'thuy') { g.setLineDash([7, 6]); g.strokeStyle = '#2f6f8f'; g.lineWidth = Math.max(2, s * 0.08); g.stroke(P); }
      else { g.strokeStyle = '#8d7b5a'; g.lineWidth = Math.max(3, s * 0.2); g.stroke(P); g.strokeStyle = '#e4d6b2'; g.lineWidth = Math.max(2, s * 0.13); g.stroke(P); if (l === 'deo') { g.setLineDash([2, 6]); g.strokeStyle = '#6d5a44'; g.lineWidth = 2; g.stroke(P); } }
    }
    g.setLineDash([]); g.globalAlpha = 1;
  };
  // tranh và khổ đất (ô ngang × ô cao) của một nơi theo cỡ thế lực; nơi có người ở nhỏ nhất 4 × 3, nơi hoang, trại, căn cứ ngầm nhỏ hơn
  // (người dùng 2026-12-27; số tạm). ?noi=thang (chính diện), ?noi=cao (chính diện nhìn từ trên): bộ tranh để so
  const CO = { T1: [8, 6], T2: [7, 5], KDB: [6, 4], T3: [5, 4], T4: [4, 3], VY: [2, 2] }, TRAI = [3, 2];
  const BO = (/[?&]noi=(thang|cao)/.exec(location.search) || [0, 'cheo'])[1];
  const anhNoi = k => { const q = BO + '_' + k; let i = ANH[q]; if (!i) { i = ANH[q] = new Image(); i.onload = () => BDO.veSau && BDO.veSau(); i.src = 'ui/noi/' + q + '.webp'; } return i; };
  const kieu = n => [/trại/i.test(n.ten) ? 'trai' : /^(T1|T2|KDB)$/.test(n.tier) ? 'thanh' : n.tier === 'T3' ? 'tran' : n.tier === 'VY' ? (/mộ|miếu|tự|cổ/i.test(n.ten) ? 'mieu' : 'hang') : 'thon', /trại/i.test(n.ten) || n.tier === 'KDB' ? TRAI : CO[n.tier] || CO.T4];
  V.kho = n => kieu(n)[1];
  // tranh nơi vẽ sau đường, trước các dấu (mỏ, thảo dược) để dấu không bị che; nơi phía trên vẽ trước
  V.tranhNoi = (g, ds, p) => {
    const { X, Y, s } = p;
    for (const z of ds.filter(z => z.k).sort((a, b) => Y(a.o) - Y(b.o))) {
      const [k, [w, h]] = kieu(z.n), i = anhNoi(k); if (!i.complete || !i.naturalWidth) continue;
      const ngang = s * Math.min(w * 1.2, Math.max(w, h * i.naturalWidth / i.naturalHeight)), cao = ngang * i.naturalHeight / i.naturalWidth;
      g.globalAlpha = z.k === 2 ? 1 : 0.45; g.drawImage(i, X(z.o) - ngang / 2, Y(z.o) + s * h / 2 - cao, ngang, cao); g.globalAlpha = 1;
    }
  };
  V.noi = (g, z) => !!z.k;
  // ô nằm trong khổ đất của một nơi
  V.trongKho = (o, goc, n) => { const [w, h] = V.kho(n), dc = OBD.cot(o) - OBD.cot(goc), dh = OBD.hang(o) - OBD.hang(goc); return Math.abs(dc) <= w / 2 && Math.abs(dh) <= h / 2; };
  // người chơi: hình thử của mẫu, cao một ô rưỡi; người khác chỉ hiện chấm số (người dùng 2026-12-27)
  V.ban = (g, x, y, s) => {
    const id = !DIO.ngoai() && S.node, n = id && DATA.ban_do.nut.find(u => u.id === id), [w, h] = n ? V.kho(n) : [0, 0];
    if (!n) { g.strokeStyle = '#a8321f'; g.lineWidth = 2; g.strokeRect(x - s / 2 + 1, y - s / 2 + 1, s - 2, s - 2); }
    const i = anh(S.hero && S.hero.gioi === 'nu' ? 'tay_khong.nu.dung_im' : 'kiem.nam.dung_im'); if (!i.complete || !i.naturalWidth) return;
    const cao = s * 1.5, ngang = cao * i.naturalWidth / i.naturalHeight;   // đang trong một nơi: đứng ở góc phải dưới, khỏi che phố
    g.drawImage(i, x + w * s * 0.36 - ngang / 2, y + (n ? h * s * 0.45 : s * 0.46) - cao, ngang, cao);
  };
  // chấm số người (người dùng): nhỏ, mờ; viền xanh có người quen, đỏ có kẻ thù (cả hai thì đỏ)
  const QUEN = 20, THU = 50, VIEN = { ban: '#3f8f3a', thu: '#c0291a' };   // như gd_pho.js (tạm)
  const cham = (g, x, y, n, qh, s) => {
    const r = Math.max(8, Math.min(12, s * 0.11)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = 'rgba(42,34,25,.72)'; g.fill();
    g.lineWidth = qh ? 2.4 : 1; g.strokeStyle = VIEN[qh] || 'rgba(233,220,188,.7)'; g.stroke();
    g.fillStyle = '#f4eedd'; g.font = `700 ${Math.round(r * 1.15)}px Cambria,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x, y + 0.5); g.textAlign = 'start';
  };
  // người theo ô: ai đang ngoài đường (TGO) và người ở trong các nơi đang nhìn thấy
  V.theoO = L => {
    const O = new Map(), them = (o, p) => (O.has(o) ? O.get(o) : O.set(o, []).get(o)).push(p), ngoai = new Set(), danh = new Set();
    if (window.TGO) for (const x of TGO.ds()) { ngoai.add(x.p.id); if (TGO.thay(x)) { them(x.o, x.p); if (x.danh) danh.add(x.o); } }
    const noi = new Map(); for (const n of DATA.ban_do.nut) { const o = DIO.nut(n.id); if (o != null && (L[o] === 2 || n.id === S.node)) noi.set(n.id, o); }
    for (const p of NPCS) if (p && !p.chet && !ngoai.has(p.id) && noi.has(p.node)) them(noi.get(p.node), p);
    return { O, danh, noi: new Set(noi.values()) };
  };
  V.nguoi = (g, p) => {
    const { L, X, Y, s, ds } = p, T = V.theoO(L), thay = new Set(ds);
    const nut = new Map(); for (const z of DATA.ban_do.nut) { const o = DIO.nut(z.id); if (o != null) nut.set(o, z); }
    for (const [o, ng] of T.O) {
      if (!thay.has(o)) continue;
      const qh = ng.some(z => (z.th || 0) >= THU) ? 'thu' : ng.some(z => (z.hc || 0) >= QUEN) ? 'ban' : '';
      const n = T.noi.has(o) && nut.get(o), [w, h] = n ? V.kho(n) : [0, 0];
      cham(g, X(o) - (n ? w * s * 0.38 : 0), Y(o) + (n ? -h * s * 0.3 : s * 0.1), String(ng.length), qh, s);
      if (T.danh.has(o) && BDO.HTG) BDO.HTG.danh(g, X(o) + s * 0.34, Y(o) - s * 0.34, Math.max(5, Math.min(10, s * 0.14)));
    }
    V.dai();
  };

  // nhãn tên nơi: hộp giấy trắng viền mực
  V.nhan = (g, ch, x, y, w, f) => { g.fillStyle = 'rgba(253,250,240,.95)'; g.strokeStyle = '#3a2e1d'; g.lineWidth = 1; g.beginPath(); g.roundRect(x - 6, y - f * 0.75, w + 12, f * 1.5, 5); g.fill(); g.stroke(); g.fillStyle = '#231b10'; g.fillText(ch, x, y + 1); };

  // mức mặc định phóng gần như Quỷ Cốc Bát Hoang: màn cao khoảng chín ô (người dùng 2026-12-27; số tạm)
  BDO.CF.co = [24, 34, 48, 68, 92, 120];
  BDO.CF.muc = BDO.CF.co.reduce((m, v, i, a) => (Math.abs(v - innerHeight / 9) < Math.abs(a[m] - innerHeight / 9) ? i : m), 0);

  // ---------- bản đồ ô là bản đồ chính ----------
  // người quanh đây: đang ở trong nơi thì là người của nơi, đang ngoài đường thì người cùng ô và ô kề
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const quanh = () => (DIO.ngoai() ? (window.TGO ? TGO.quanhDay().map(x => x.p) : []) : NPCS.filter(p => p && !p.chet && p.node === S.node))
    .sort((a, b) => ((b.th || 0) >= THU) - ((a.th || 0) >= THU) || (b.hc || 0) - (a.hc || 0)).slice(0, 30);
  // cảnh giới chỉ ghi khi sổ tay đã biết, như hồ sơ
  const cg = p => { const c = window.STY && STY.ve(p).cg; return c && window.CG ? CG.nhan(c.v).split(/ [-–·] /)[0] : ''; };
  let hopDai = null, khoaDai = null;
  V.dai = () => {
    const goc = document.querySelector('#u-odo .l'); if (!goc) return;
    if (!hopDai) {
      hopDai = document.createElement('div'); hopDai.className = 'quanh'; hopDai.setAttribute('aria-label', 'Người quanh đây'); goc.appendChild(hopDai);
      hopDai.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); hopDai.scrollLeft += e.deltaY + e.deltaX; }, { passive: false });
      hopDai.addEventListener('pointerdown', e => e.stopPropagation());
      hopDai.onclick = e => {
        e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const id = +b.dataset.ng;
        if (DIO.ngoai()) { const x = TGO.quanhDay().find(z => z.p.id === id); if (x) BDO.chon(x.o); return; }
        BDO.dong(); if (window.GDPHO) GDPHO.gap(id);
      };
    }
    const ds = quanh(), khoa = ds.map(p => [p.id, cg(p), (p.hc || 0) >= QUEN, (p.th || 0) >= THU].join(':')).join();
    if (khoa === khoaDai) return; khoaDai = khoa;
    hopDai.innerHTML = ds.map(p => `<button data-ng="${p.id}" data-qh="${(p.th || 0) >= THU ? 'thu' : (p.hc || 0) >= QUEN ? 'ban' : ''}" title="${esc(p.ten + (p.cv ? ' · ' + p.cv : ''))}"><span class="mm">${window.cdFull ? `<span class="cdp" data-cd="${p.id}" data-k="bust"></span>` : ''}</span><b><span>${esc(p.ten)}</span><i>${esc(cg(p))}</i></b></button>`).join('');
  };

  V.goc = U.bd.mo.bind(U.bd);
  U.bd.mo = id => BDO.mo(id);
  const css = document.createElement('style');
  // HUD của màn chính đè lên bản đồ (chân dung, ba thanh, hàng nút góc), ô tin dời sang phải
  css.textContent = `
html.gd #u-khung.co-bdve #u-odo{top:0}
html.gd #u-khung.co-bdve :is(#u-ra,#u-hd,#u-tc,#u-nk){display:none!important}
html.gd.qc #u-khung.co-bdve #qc-to [data-qc=hd]{display:none}
html.gd #u-khung.co-bdve #u-top .chips{display:none}
html.gd #u-khung.co-bdve #u-top{background:none;border:0;box-shadow:none;pointer-events:none}
html.gd #u-khung.co-bdve #sm_mini{display:block!important;left:auto;bottom:auto;right:8px;top:8px;width:96px;height:96px;z-index:41}
html.gd #u-khung.co-bdve #gd-noi{display:none}
html.gd.qc #u-khung.co-bdve #u-odo .cn{left:176px}
html.gd #u-khung.co-bdve #u-odo .tt{left:auto;bottom:auto;right:8px;top:114px;width:min(270px,30%);max-height:calc(100% - 250px)}
html.gd #u-khung.co-bdve #u-odo .cg{right:112px}
#u-odo .quanh{position:absolute;left:50%;top:6px;transform:translateX(-50%);display:flex;gap:4px;max-width:min(560px,calc(100% - 560px));overflow-x:auto;scrollbar-width:none;padding:4px;background:rgba(38,32,24,.82);border-radius:8px}
#u-odo .quanh:empty{display:none}
html.gd #u-khung #u-odo .quanh button{flex:none;width:76px;height:96px;min-width:0;padding:0;border:1px solid #e9dcbc88;border-radius:4px;background:#e9e9df;position:relative;overflow:hidden}
html.gd #u-khung #u-odo .quanh button[data-qh=ban]{border:2px solid #3f8f3a}
html.gd #u-khung #u-odo .quanh button[data-qh=thu]{border:2px solid #c0291a}
#u-odo .quanh .mm{position:absolute;left:0;right:0;top:0;height:68px}
#u-odo .quanh .mm>*{display:block;width:100%;height:100%}
#u-odo .quanh b{position:absolute;left:0;right:0;bottom:0;height:24px;font:600 9.5px/1.2 Alegreya,serif;color:#f4eedd;background:#231b10;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
#u-odo .quanh b :is(span,i){display:block;width:100%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#u-odo .quanh b i{font-style:normal;font-weight:400;font-size:8.5px;color:#e8c46a}
@media(max-height:500px){#u-odo .quanh{display:none}}`;
  document.head.appendChild(css);
})();
