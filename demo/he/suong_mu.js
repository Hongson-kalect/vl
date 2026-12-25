/* Sương mù & khám phá (luồng mới bước 2; the_gioi/84 + KE-HOACH-LUONG-MOI.md). Trạng thái THEO NÚT, không theo pixel.
   S.sm = { idNút: 1 | 2 | 3 }   1 = Rumored (nghe đồn: biết tên, vị trí chỉ gần đúng, chưa rõ đường)
                                   2 = Discovered (biết vị trí + đường: nút kề nơi đã đến, hoặc đã thấy)
                                   3 = Visited (đã đặt chân)        — chỉ tăng, không giảm; chưa có trong S.sm = Unknown (0)
   Luật mở (số tạm, ghi trong SM_CF):
     · Đặt chân đến nút  → nút = Visited; mọi nút KỀ (ADJ) = Discovered.
     · Kinh đô (T1) cùng nước với nơi bắt đầu = Rumored từ đầu (ai cũng nghe tên).
     · Nghe tin có địa danh (themTin có node): xác suất CF.tinXs, chỉ nếu nút cách nơi đang đứng ≤ CF.tinBuoc bước → nút đó Rumored.
     · Nghe ngóng (BIET.nghe) → thêm 1 nút Unknown trong CF.dongBuoc bước thành Rumored (xác suất CF.dongXs).
   Chạy trong render() (idempotent, rẻ): đi đường, dịch chuyển, tải save đều tự cập nhật. Không đổi khi TG.ngam (bản sao mô phỏng).
   S.seen (cũ) vẫn được giữ = tập Visited để mã cũ chạy.
   Debug: ?mohet=1 hoặc SM.moHet(true) — hiển thị mọi nút như Visited (chỉ khi vẽ, không ghi vào S.sm).
   Mini-map: ô nhỏ góc trái khung chơi, đọc cùng nguồn dữ liệu; bấm để mở bản đồ lớn. */
(function () {
  const CF = { dongBuoc: 3, dongXs: 0.6, tinXs: 0.2, tinBuoc: 5, jitter: 1.6, reveal2: 0.6 };      // tạm
  window.SM_CF = CF;
  const hoi = k => (k === 1 ? 'nghe đồn' : k === 2 ? 'đã biết đường' : k === 3 ? 'đã đến' : 'chưa biết');
  let moHet = /[?&]mohet=1/.test(location.search); const DEBUG = /[?&](debug|mohet)=/.test(location.search);
  const ngam = () => !!(window.TG && TG.ngam);
  const han = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const SM = window.SM = { CF, hoi, DEBUG };
  SM.moHet = b => { if (b !== undefined) { moHet = !!b; if (window.render) render(); } return moHet; };
  SM.tt = id => moHet ? 3 : ((S.sm && S.sm[id]) || 0);
  SM.that = id => (S.sm && S.sm[id]) || 0;                                    // trạng thái thật (bỏ qua debug)
  SM.canh = (a, b) => { const x = SM.tt(a), y = SM.tt(b); return x >= 2 && y >= 2 && (x === 3 || y === 3); };
  SM.vt = n => {                                                              // vị trí vẽ: Rumored lệch nhẹ (cố định theo id)
    if (SM.tt(n.id) !== 1) return n; const h = han(n.id); const dx = ((h % 1000) / 1000 - 0.5) * 2 * CF.jitter, dy = (((h >> 10) % 1000) / 1000 - 0.5) * 2 * CF.jitter;
    return { x: n.x + dx, y: n.y + dy };
  };
  SM.reveal = () => Object.keys(NODE).map(id => ({ id, k: SM.tt(id) })).filter(o => o.k >= 2).map(o => ({ id: o.id, f: o.k === 3 ? 1 : CF.reveal2 }));
  SM.dem = () => { const c = { 1: 0, 2: 0, 3: 0 }; Object.values(S.sm || {}).forEach(k => c[k]++); return c; };

  function len(id) { return NODE[id] ? NODE[id].ten : id; }
  function nang(id, k) { S.sm = S.sm || {}; if ((S.sm[id] || 0) >= k) return false; S.sm[id] = k; if (k === 3) S.seen[id] = 1; return true; }
  SM.nghe = (id, nguon) => { if (ngam() || !NODE[id] || !S.sm || S.sm[id]) return false; nang(id, 1); if (typeof log === 'function') log(`Nghe đồn có nơi tên ${len(id)} (chưa rõ đường tới đó).`, 'm'); return true; };
  SM.gan = (a, b, max) => { const d = { [a]: 0 }, q = [a]; while (q.length) { const u = q.shift(); if (u === b) return true; if (d[u] >= max) continue; Object.keys(ADJ[u] || {}).forEach(v => { if (d[v] === undefined) { d[v] = d[u] + 1; q.push(v); } }); } return false; };
  SM.dong = node => {                                                          // nghe ngóng → đồn về một nút lạ lân cận
    if (ngam() || !S.sm || !NODE[node] || (typeof rnd === 'function' ? rnd() : Math.random()) > CF.dongXs) return false;
    const d = { [node]: 0 }, q = [node], cand = [];
    while (q.length) { const u = q.shift(); if (d[u] >= CF.dongBuoc) continue; Object.keys(ADJ[u] || {}).forEach(v => { if (d[v] === undefined) { d[v] = d[u] + 1; q.push(v); if (!S.sm[v] && NODE[v]) cand.push(v); } }); }
    if (!cand.length) return false; const id = cand[Math.floor((typeof rnd === 'function' ? rnd() : Math.random()) * cand.length)]; return SM.nghe(id, 'nghe_ngong');
  };
  SM.cap = () => {
    if (!S || !S.fog || !S.node || !NODE[S.node] || ngam()) return;
    if (!S.sm) {                                                               // ván mới / save cũ
      S.sm = {}; Object.keys(S.seen || {}).forEach(id => NODE[id] && (S.sm[id] = 3));
      DATA.ban_do.nut.forEach(n => { if (n.tier === 'T1' && n.quoc_gia === NODE[S.node].quoc_gia) nang(n.id, 1); });
    }
    const moi = nang(S.node, 3), thay = [];
    Object.keys(ADJ[S.node] || {}).forEach(v => { if (NODE[v] && nang(v, 2)) thay.push(len(v)); });
    if (moi && S.sm_ghi) log(`Lần đầu đặt chân đến ${len(S.node)}.`, 'm');
    if (thay.length && S.sm_ghi) log(`Từ đây nhìn thấy thêm: ${thay.slice(0, 5).join(', ')}${thay.length > 5 ? '…' : ''}.`, 'm');
    S.sm_ghi = true;                                                           // từ lần cập nhật thứ hai mới ghi log (tránh dội log khi bắt đầu / tải save)
    S.kp = Object.values(S.sm).filter(k => k === 3).length;
  };

  // ---------- mini-map ----------
  SM.mini = () => {
    const kh = document.getElementById('u-khung'); if (!kh || !S.fog || !S.node || !NODE[S.node]) return;
    let el = document.getElementById('sm_mini');
    if (!el) {
      const st = document.createElement('style'); st.textContent = '#sm_mini{position:absolute;left:14px;bottom:76px;width:150px;height:150px;z-index:30;border:2px solid #7a6a52;border-radius:12px;overflow:hidden;background:#0b0907;box-shadow:0 2px 10px #0009;cursor:pointer}#sm_mini svg{width:100%;height:100%;display:block}#sm_mini .t{position:absolute;left:0;right:0;top:0;font-size:11px;color:#e8dcc2;background:rgba(11,9,7,.6);padding:1px 6px}#sm_mini .dbg{position:absolute;right:3px;bottom:3px;font-size:10px;padding:1px 5px;border-radius:6px;border:1px solid #7a6a52;background:#2a2118;color:#e8dcc2;cursor:pointer}.node.rumor circle{fill:none;stroke:#8a7a62;stroke-dasharray:3 2}.node.rumor text.q{fill:#8a7a62;font-size:11px}'; document.head.appendChild(st);
      el = document.createElement('div'); el.id = 'sm_mini'; el.title = 'Bản đồ thế giới (bấm để mở)';
      el.onclick = e => { if (e.target.closest('.dbg')) { SM.moHet(!moHet); return; } if (window.UI && UI.bd && UI.bd.toggle) UI.bd.toggle(); };
      kh.appendChild(el);
    }
    if (S.dang || (window.UI && UI.st && UI.st.bando && !document.documentElement.classList.contains('gd'))) { el.style.display = 'none'; return; } el.style.display = '';   // đang có sự kiện: bản đồ nhỏ che nút của hộp sự kiện
    const ns = DATA.ban_do.nut, xs = ns.map(n => n.x), ys = ns.map(n => n.y); const x0 = Math.min(...xs) - 3, x1 = Math.max(...xs) + 3, y0 = Math.min(...ys) - 3, y1 = Math.max(...ys) + 3, sp = Math.max(x1 - x0, y1 - y0);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, X = x => 5 + (x - (cx - sp / 2)) / sp * 140, Y = y => 5 + (y - (cy - sp / 2)) / sp * 140;
    const rv = SM.reveal(); let h = `<defs><filter id="smb"><feGaussianBlur stdDeviation="3"/></filter><mask id="smm"><rect width="150" height="150" fill="#fff"/>${rv.map(o => `<circle cx="${X(NODE[o.id].x)}" cy="${Y(NODE[o.id].y)}" r="${9 * o.f}" fill="#000" filter="url(#smb)"/>`).join('')}</mask></defs>`;
    h += `<image href="anh_nen/ban_do_the_gioi.webp" x="${X(0)}" y="${Y(0)}" width="${X(100) - X(0)}" height="${Y(100) - Y(0)}" preserveAspectRatio="none"/><rect width="150" height="150" fill="#0b0907" fill-opacity=".8" mask="url(#smm)"/>`;
    ns.forEach(n => { const k = SM.tt(n.id); if (!k) return; const p = SM.vt(n), r = n.tier === 'T1' || n.tier === 'T2' ? 2.6 : n.tier === 'T4' ? 1.3 : 1.9; h += k === 1 ? `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${r + 0.5}" fill="none" stroke="#a89878" stroke-width=".8" stroke-dasharray="1.5 1"/>` : `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${r}" fill="${k === 3 ? '#e8c36a' : '#8a7a62'}"/>`; });
    const c = NODE[S.node]; h += `<circle cx="${X(c.x)}" cy="${Y(c.y)}" r="5" fill="none" stroke="#fff" stroke-width="1.4"/><circle cx="${X(c.x)}" cy="${Y(c.y)}" r="2.2" fill="#e0533a"/>`;
    const cnt = SM.dem(); el.innerHTML = `<svg viewBox="0 0 150 150">${h}</svg><div class="t">Đã đến ${cnt[3]} · biết ${cnt[2]} · đồn ${cnt[1]}</div>${DEBUG ? `<div class="dbg">${moHet ? 'Thật' : 'Mở hết'}</div>` : ''}`;
  };

  // ---------- móc vào hệ có sẵn ----------
  // render: ui/khung.js (giao diện mới) thay hẳn render → móc lại SM.moc() sau UI.khoi (xem index.html); móc 2 lần vẫn chỉ 1 lớp
  SM.moc = () => { if (typeof render !== 'function' || render.__sm) return; const g = render; const w = function () { SM.cap(); const r = g.apply(this, arguments); try { SM.mini(); } catch (e) { console.error('SM.mini', e); } return r; }; w.__sm = true; window.render = render = w; if (window.DEMO) DEMO.render = w; };
  SM.moc();
  if (typeof themTin === 'function') { const t0 = themTin; window.themTin = themTin = function (o) { const r = t0.apply(this, arguments); if (o && typeof o === 'object' && o.node && S.sm && NODE[o.node] && !S.sm[o.node] && !ngam() && (typeof rnd === 'function' ? rnd() : Math.random()) < CF.tinXs && SM.gan(S.node, o.node, CF.tinBuoc)) SM.nghe(o.node, 'tin'); return r; }; }
  if (window.BIET && BIET.nghe) { const b0 = BIET.nghe; BIET.nghe = function (node) { const r = b0.apply(this, arguments); if (S.sm) SM.dong(node || S.node); return r; }; }
})();
