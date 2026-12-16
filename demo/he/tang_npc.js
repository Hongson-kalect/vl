/* TNG — tầng NPC nông theo khoảng cách người chơi (the_gioi/126 §13). BẢN THỬ, tắt mặc định; bật bằng ?tang=1 (hoặc TNG.CF.bat = true).
   - NPC ở nút cách người chơi > CF.gan bước chỉ mô phỏng mỗi CF.quy tháng (kế hoạch + hệ quả gộp F tháng; quan hệ cặp / gây chuyện theo nút gộp so × F ngày).
   - "Lan": NPC xa mà có quan hệ đủ mạnh với NPC gần (hảo cảm ≥ CF.chamA hoặc thù ≥ CF.chamH) thì chạy theo nhịp tháng; hết liên quan thì quay về quý.
   - Nút xa chứa người bị chạm cũng chạy theo tháng (cặp xét theo nút).
   Mỗi lần chạy lại người xa dùng F = số tháng đã bỏ qua, nên không mất tháng nào, chỉ đổi độ chi tiết. */
(function () {
  'use strict';
  if (!window.NKH || !window.QH || !window.TH || typeof NPCS === 'undefined') return;
  const CF = { bat: /[?&]tang=1(&|$)/.test(location.search), nen: /[?&]nen=1(&|$)/.test(location.search), gan: 2, quy: 3, chamA: 45, chamH: 40, nganSach: 6 };   // nen: phần xa vào hàng đợi, chạy ngầm trong tháng sau; nganSach: ms mỗi lần bơm
  const TNG = window.TNG = { CF, last: {}, nlast: {}, hoan: {}, dem: { thang: 0, quy: 0, cham: 0, nut: 0 }, q: [], fg: { ms: 0, max: 0, n: 0 }, bg: { ms: 0, max: 0, jobs: 0, backlog: 0 } };
  const idx = () => TH.idx();
  const hs = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
  // nút gần: BFS theo ADJ từ nút người chơi
  const nutGan = () => { const d = { [S.node]: 0 }, q = [S.node]; while (q.length) { const u = q.shift(); if (d[u] >= CF.gan) continue; Object.keys(ADJ[u] || {}).forEach(v => { if (d[v] == null) { d[v] = d[u] + 1; q.push(v); } }); } return d; };
  // NPC xa bị "chạm" bởi NPC gần
  const bi = () => { const gan = nutGan(), ids = new Set(), b = S.bond || {};
    for (const k in b) { const o = b[k]; if (o.a < CF.chamA && o.h < CF.chamH) continue; const [x, y] = k.split('>').map(Number), X = NPCS[x], Y = NPCS[y]; if (!X || !Y || X.chet || Y.chet) continue;
      const gx = gan[X.node] != null, gy = gan[Y.node] != null; if (gx && !gy) ids.add(Y.id); else if (gy && !gx) ids.add(X.id); }
    return { gan, ids }; };
  const den = (node, ctx) => ((idx() + hs(node)) % CF.quy) === 0;
  const orig = NKH.thang;
  // ---------- hàng đợi chạy ngầm ----------
  // Việc xa chạy với S.ngay đặt về mốc lúc xếp hàng, nên idx() / hạt ngẫu nhiên giống hệt chạy ngay; chỉ khác là các trạng thái khác đã tiến thêm vài ngày.
  const vaoMoc = (ng, f) => { const g = S.ngay; S.ngay = ng; try { return f(); } finally { S.ngay = g; } };
  const xep = (f) => { const ng = S.ngay; TNG.q.push(() => vaoMoc(ng, f)); TNG.bg.backlog = Math.max(TNG.bg.backlog, TNG.q.length); };
  TNG.bom = ms => {
    const t0 = performance.now();
    while (TNG.q.length && performance.now() - t0 < ms) { const j = TNG.q.shift(), t = performance.now(); try { j(); } catch (e) { console.error(e); } const d = performance.now() - t; TNG.bg.ms += d; TNG.bg.jobs++; if (d > TNG.bg.max) TNG.bg.max = d; }
  };
  const fg = t0 => { const d = performance.now() - t0; TNG.fg.ms += d; TNG.fg.n++; if (d > TNG.fg.max) TNG.fg.max = d; };
  // bơm mỗi ngày qua (người chơi đang chơi tháng mới); ngoài ra bơm khi rảnh
  const nq = window.ngayQua; window.ngayQua = ngayQua = function () { const r = nq.apply(this, arguments); if (CF.bat && CF.nen && TNG.q.length && !TNG._bom) { TNG._bom = 1; try { TNG.bom(CF.nganSach); } finally { TNG._bom = 0; } } return r; };
  if (typeof setInterval === 'function') setInterval(() => { if (CF.bat && CF.nen && TNG.q.length && !TNG._bom) { TNG._bom = 1; try { TNG.bom(CF.nganSach); } finally { TNG._bom = 0; } } }, 60);

  const moi = function (sel, F) {
    if (!CF.bat || sel) return orig(sel, F);
    const T0 = performance.now(), ctx = bi(), t = idx(), gan = {}, xa = {};   // F → [id]; xa: F → { nút: Set }
    const nutCham = new Set(); NPCS.forEach(p => { if (!p.chet && ctx.ids.has(p.id)) nutCham.add(p.node); });
    TNG.ctx = ctx; TNG.nutCham = nutCham;
    for (const p of NPCS) {
      if (p.vo || p.chet) continue;
      const g = ctx.gan[p.node] != null, cham = ctx.ids.has(p.id) || nutCham.has(p.node), dung = g || cham || den(p.node, ctx);
      if (TNG.last[p.id] == null) TNG.last[p.id] = t - 1;
      if (!dung) { TNG.hoan[p.id] = t; continue; }
      const f = Math.max(1, t - TNG.last[p.id]); TNG.last[p.id] = t;
      TNG.dem[g ? 'thang' : cham ? 'cham' : 'quy']++;
      if (g || cham || !CF.nen) { delete TNG.hoan[p.id]; (gan[f] = gan[f] || []).push(p.id); }
      else { TNG.hoan[p.id] = 'cho'; ((xa[f] = xa[f] || {})[p.node] = (xa[f][p.node] || [])).push(p.id); }
    }
    Object.keys(gan).forEach(f => { const s = new Set(gan[f]); orig(p => s.has(p.id), +f); });
    Object.keys(xa).forEach(f => Object.keys(xa[f]).forEach(nd => { const ids = xa[f][nd], s = new Set(ids); xep(() => { orig(p => s.has(p.id), +f); ids.forEach(id => { if (TNG.hoan[id] === 'cho') delete TNG.hoan[id]; }); if (window.SK) SK.bu(ids); }); }));
    fg(T0);
  };
  NKH.thang = moi; TH.npcThang = moi;
  NKH.hoan = p => CF.bat && (TNG.hoan[p.id] === 'cho' || TNG.hoan[p.id] === idx());
  // quan hệ cặp / gây chuyện theo nút. Nút xa: GÂY CHUYỆN vẫn theo mốc tháng (F kỳ 30 ngày liên tiếp, S.ngay lùi về đúng mốc), chỉ KẾ HOẠCH NPC gộp quý.
  QH.chiaKy = (g, so, gop, can) => {
    if (!CF.bat) { gop(g, so); can(so); return; }
    const T0 = performance.now(), ctx = TNG.ctx || bi(), t = idx(), cham = TNG.nutCham || new Set(), thang = {}, xa = {}, xaNut = new Set();
    Object.keys(g).forEach(nd => {
      if (TNG.nlast[nd] == null) TNG.nlast[nd] = t - 1;
      if (ctx.gan[nd] != null || cham.has(nd)) { thang[nd] = g[nd]; TNG.nlast[nd] = t; return; }
      xaNut.add(nd);
      if (!den(nd, ctx)) return;
      const f = Math.max(1, t - TNG.nlast[nd]); TNG.nlast[nd] = t; (xa[f] = xa[f] || {})[nd] = g[nd]; TNG.dem.nut++;
    });
    // hảo cảm / thù của cặp ở cả hai nút xa: phai tính trong vòng gặp của kỳ xa, không phai ở đây
    gop(thang, so, k => { const [x, y] = k.split('>').map(Number), X = NPCS[x], Y = NPCS[y]; return !!(X && Y && xaNut.has(X.node) && xaNut.has(Y.node)); });
    const ng0 = S.ngay;
    const chayXa = (f, nd) => { for (let i = 0; i < f; i++) { S.ngay = ng0 - (f - 1 - i) * so; try { gop({ [nd]: xa[f][nd] }, so, true); } finally { S.ngay = ng0; } } };
    Object.keys(xa).forEach(f => { f = +f; Object.keys(xa[f]).forEach(nd => { if (CF.nen) xep(() => { chayXa(f, nd); }); else chayXa(f, nd); }); });
    can(so); fg(T0);
  };
})();
