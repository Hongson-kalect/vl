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
  const mo = l => (l === 2 ? 1 : l ? 0.62 : 0.22);   // trong tầm / đã thấy / chưa tới (190 §4.0a: vẽ nhạt, không phủ tối)

  V.dat = (g, p) => {
    const { W, H, s, ds, L, X, Y } = p;
    g.fillStyle = '#d3d3bb'; g.fillRect(0, 0, W, H);
    for (const i of ds) { if (!L[i]) continue; g.globalAlpha = L[i] === 2 ? 0.75 : 0.4; g.fillStyle = NEN[OBD.dia(i).id] || '#c9ccb0'; g.fillRect(X(i) - s / 2, Y(i) - s / 2, s + 0.6, s + 0.6); }
    g.globalAlpha = 1;
    g.strokeStyle = 'rgba(74,64,44,.13)'; g.lineWidth = 1; g.beginPath();
    for (const i of ds) { const x = X(i) - s / 2, y = Y(i) - s / 2; g.moveTo(x, y + s); g.lineTo(x, y); g.lineTo(x + s, y); } g.stroke();
    // sông: nối các ô nước kề nhau, ba lớp nét
    const ho = i => OBD.dia(i).id === 'ho', bo = i => ho(i) || OBD.ke(i).some(ho), nc = i => i >= 0 && (OBD.dia(i).nuoc || ho(i)), P = new Path2D();
    for (const i of ds) { if (!nc(i)) continue; const c = OBD.cot(i), h = OBD.hang(i), dg = OBD.so(c + 1, h), dn = OBD.so(c, h + 1), t = [dg, dn]; if (!nc(dg) && !nc(dn)) t.push(OBD.so(c + 1, h + 1)); if (!nc(OBD.so(c - 1, h)) && !nc(dn)) t.push(OBD.so(c - 1, h + 1)); for (const j of t) if (nc(j) && !(bo(i) && bo(j))) { P.moveTo(X(i), Y(i)); P.lineTo(X(j), Y(j)); } }
    g.lineCap = g.lineJoin = 'round';
    for (const [m, w] of [['#7f9aa0', 0.66], ['#9db7bb', 0.52], ['#bdd0ce', 0.2]]) { g.strokeStyle = m; g.lineWidth = s * w; g.stroke(P); }
  };
  // núi, rừng, cỏ: chừa chỗ có nơi, đường, dấu
  V.cay = (g, p) => {
    const { ds, L, X, Y, s, tranh } = p;
    for (const i of ds) {
      if (tranh.has(i)) continue; const d = OBD.dia(i); if (d.nuoc || d.id === 'ho') continue;
      const c = OBD.cot(i), h = OBD.hang(i), r = bam(c, h), hang = (CAY[d.id] || []).find(z => r < z[0]); if (!hang) continue;
      const q = bam(c * 7, h * 3), k = hang[1] === 'nui' ? 'nui' + (1 + Math.floor(q * 3)) : hang[1] === 'rung' ? 'rung' + (1 + Math.floor(q * 2)) : hang[1];
      ve1(g, k, X(i) + (q - 0.5) * s * 0.35, Y(i) + s * 0.45, s * hang[2] * (0.85 + bam(h, c) * 0.3), mo(L[i]) * 0.92);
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
  // tranh và bề ngang (theo cỡ ô) của một nơi
  const kieu = n => (/trại/i.test(n.ten) ? ['trai', 1.9] : /^(T1|T2|KDB)$/.test(n.tier) ? ['thanh', 3.1] : n.tier === 'T3' ? ['tran', 2.5] : n.tier === 'VY' ? [/mộ|miếu|tự|cổ/i.test(n.ten) ? 'mieu' : 'hang', 1.5] : ['thon', 2.1]);
  V.noi = (g, z, x, y, s) => { if (!z.k) return false; const [k, w] = kieu(z.n); ve1(g, k, x, y + s * 0.55, s * w, z.k === 2 ? 1 : 0.45); return true; };
  // hình người: cả người ghép từ chân dung của chính họ (ghep2 'toan'), dựng một lần rồi giữ
  const HINH = new Map();
  const hinh = p => {
    const k = String(p.id); let c = HINH.get(k);
    if (c === undefined && window.Ghep2 && window.NpcCD) {
      HINH.set(k, c = null); if (!p.cd) NpcCD.gan(p);
      Ghep2.ve(p, 'toan').then(cv => { HINH.set(k, cv); BDO.veSau(); }).catch(() => {});
    }
    return c;
  };
  const veHinh = (g, p, x, chan, h) => { const c = p && hinh(p); if (c) { const w = h * c.width / c.height; g.drawImage(c, x - w / 2, chan - h, w, h); } return !!c; };
  V.ban = (g, x, y, s) => {
    g.strokeStyle = '#a8321f'; g.lineWidth = 2; g.strokeRect(x - s / 2 + 1, y - s / 2 + 1, s - 2, s - 2);
    const oNoi = window.DIO && !DIO.ngoai();   // đang ở trong một nơi: đứng lệch sang phải, khỏi che làng
    veHinh(g, typeof S !== 'undefined' && S.hero, x + (oNoi ? s * 0.75 : 0), y + s * 0.46, s * 1.25);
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
    const { L, X, Y, s, ds } = p, T = V.theoO(L), thay = new Set(ds), toi = DIO.o();
    for (const [o, ng] of T.O) {
      if (!thay.has(o)) continue;
      const quen = ng.filter(z => (z.hc || 0) >= QUEN || (z.th || 0) >= THU).sort((a, b) => (b.nac || 0) - (a.nac || 0)), qh = ng.some(z => (z.th || 0) >= THU) ? 'thu' : quen.length ? 'ban' : '';
      const oNoi = T.noi.has(o), x = X(o) - (oNoi || o === toi ? s * 0.62 : 0), y = Y(o);
      // có người quen: vẽ người cảnh giới cao nhất trong số đó, còn lại ghi số
      if (quen.length && veHinh(g, quen[0], x, y + s * 0.42, s * 1.1)) { if (ng.length > 1) cham(g, x - s * 0.3, y - s * 0.5, '+' + (ng.length - 1), qh, s); }
      else cham(g, x, oNoi ? y - s * 0.42 : y + s * 0.1, String(ng.length), qh, s);
      if (T.danh.has(o) && BDO.HTG) BDO.HTG.danh(g, X(o) + s * 0.34, y - s * 0.34, Math.max(5, Math.min(10, s * 0.14)));
    }
  };
  // nhãn tên nơi: hộp giấy trắng viền mực
  V.nhan = (g, ch, x, y, w, f) => { g.fillStyle = 'rgba(253,250,240,.95)'; g.strokeStyle = '#3a2e1d'; g.lineWidth = 1; g.beginPath(); g.roundRect(x - 6, y - f * 0.75, w + 12, f * 1.5, 5); g.fill(); g.stroke(); g.fillStyle = '#231b10'; g.fillText(ch, x, y + 1); };

  // mức mặc định phóng gần như Quỷ Cốc Bát Hoang: màn cao khoảng chín ô (người dùng 2026-12-27; số tạm)
  BDO.CF.co = [24, 34, 48, 68, 92, 120];
  BDO.CF.muc = BDO.CF.co.reduce((m, v, i, a) => (Math.abs(v - innerHeight / 9) < Math.abs(a[m] - innerHeight / 9) ? i : m), 0);

  // ---------- bản đồ ô là bản đồ chính ----------
  V.goc = U.bd.mo.bind(U.bd);
  U.bd.mo = id => BDO.mo(id);
  const css = document.createElement('style');
  css.textContent = 'html.gd.qc #u-odo .cn{left:84px}';   // chừa nút «Nhật ký» ở góc trên
  document.head.appendChild(css);
})();
