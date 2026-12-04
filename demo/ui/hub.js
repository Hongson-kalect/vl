/* Phố chính GHÉP LỚP (luồng mới bước 3; the_gioi/84 §4, 86): bãi trống -> đường -> ô đất -> icon.
   Tab 1 = địa điểm có `tab: 1` (ô cố định + ô thế lực, đã chia sẵn bởi t253 / t254) vẽ trên bản đồ; ô thế lực chưa có thế lực = "Đất trống".
   Tab 2 = ngoại vi / có điều kiện (`tab: 2`) hiện ở ngăn thẻ ngang (nút "Ngoại vi & nơi khác").
   Nền theo địa hình (ước theo nước / khuôn), đường vẽ SVG theo mạng cây từ phố chính, cây đá rải theo hạt của nút. Ảnh: anh_nen/hub_ghep/ (tools/anh/t252_nen_hub_ghep.py).
   Nút không có `tab1` (vùng yêu thú, khu sự kiện) vẫn dùng bản cũ ở ui/canh.js. Giao diện còn thô: chỉnh sau. */
(function () {
  'use strict';
  const CF = { w: 1280, h: 720, dir: 'anh_nen/hub_ghep/', trungTam: [50, 56] };          // tạm
  const HUB = window.HUB = { CF };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const han = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // ---------- hành động: nhóm hiển thị (the_gioi/85) ----------
  HUB.nhom = k => (window.HD_DD && HD_DD.nhom && HD_DD.nhom[k]) || 'co_ban';

  // ---------- nền địa hình (ước; chưa có địa hình theo khu) ----------
  const DH = { dai_duc: 'dong_bang', van_thuy: 'ven_song', thiet_lan: 'thao_nguyen', sa_da: 'sa_mac', tuyet_son: 'tuyet', van_diep: 'nhiet_doi', phu_hai: 'ven_bien' };
  HUB.diaHinh = (k, n) => { let d = DH[n.quoc_gia] || 'dong_bang'; if (k.khuon === 'tong_mon' && (d === 'dong_bang' || d === 'ven_song')) d = 'nui'; return d; };
  HUB.nen = (k, n) => { const d = HUB.diaHinh(k, n); return CF.dir + 'nen/' + d + '_' + (d === 'dong_bang' ? 1 + han(n.id) % 2 : 1) + '.webp'; };
  const DEC = {
    dong_bang: ['lieu', 'tre', 'dao', 'tung', 'bui_hoa', 'da_lon'], ven_song: ['lieu', 'lau_se_1', 'tre', 'bui_hoa', 'da_lon'], nui: ['tung', 'da_lon', 'cum_da', 'kho'],
    sa_mac: ['xuong_rong', 'kho', 'cum_da', 'da_lon'], tuyet: ['tung_tuyet', 'da_lon', 'cum_da'], nhiet_doi: ['chuoi', 'tre', 'bui_hoa', 'da_lon'],
    ven_bien: ['tung', 'da_lon', 'cum_da', 'lau_se_1'], thao_nguyen: ['co_cao', 'bui_hoa', 'cum_da']
  };
  const dec = (d, r) => { const t = DEC[d] || DEC.dong_bang, s = t[Math.floor(r() * t.length)]; return CF.dir + 'trang_tri/' + (/_\d$/.test(s) ? s : s + '_' + (1 + Math.floor(r() * 2))) + '.webp'; };

  // ---------- bố cục ô ----------
  HUB.ok = k => !!(k && k.tab1 && k.tab1.tong > 0);
  const plotW = n => n <= 6 ? 16 : n <= 8 ? 14.5 : n <= 12 ? 13 : n <= 16 ? 11 : 9.5;           // % bề rộng khung
  HUB.anchors = n => {
    const a = [], top = n <= 3 ? n : Math.ceil(n * 0.45), bot = n <= 3 ? 0 : Math.ceil(n * 0.32), mid = Math.max(0, n - top - bot);
    const row = (m, y, arc, x0, x1) => { for (let i = 0; i < m; i++) { const t = m === 1 ? 0.5 : i / (m - 1); a.push([x0 + (x1 - x0) * t, y - arc * Math.sin(Math.PI * t)]); } };
    const col = (m, xs, y0, y1) => { for (let i = 0; i < m; i++) { const c = i % xs.length, r = Math.floor(i / xs.length), nr = Math.ceil(m / xs.length); a.push([xs[c], nr === 1 ? (y0 + y1) / 2 : y0 + (y1 - y0) * r / (nr - 1)]); } };
    row(top, 26, 3, n > 14 ? 6 : 9, n > 14 ? 94 : 91);
    const L = Math.ceil(mid / 2), R = mid - L; col(L, L > 2 ? [8, 22] : [9], 40, 62); col(R, R > 2 ? [92, 78] : [91], 40, 62);
    row(bot, 77, -2, 19, 89);          // chừa góc trái dưới cho mini-map
    return a;
  };
  const lineKo = (x, y) => [x * CF.w / 100, y * CF.h / 100];
  HUB.duong = (pts, seed) => {                                  // mạng cây: mỗi ô nối vào điểm gần nhất của đường đã có
    const r = rng(seed), hub = lineKo(CF.trungTam[0], CF.trungTam[1]), nut = [hub], paths = [];
    pts.map((p, i) => [lineKo(p[0], p[1]), i]).sort((A, B) => Math.hypot(A[0][0] - hub[0], A[0][1] - hub[1]) - Math.hypot(B[0][0] - hub[0], B[0][1] - hub[1])).forEach(([p]) => {
      const g = nut.reduce((b, q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(b[0] - p[0], b[1] - p[1]) ? q : b, nut[0]);
      const mx = (g[0] + p[0]) / 2, my = (g[1] + p[1]) / 2, dx = p[0] - g[0], dy = p[1] - g[1], L = Math.hypot(dx, dy) || 1, off = (r() - 0.5) * 0.28 * L, cx = mx - dy / L * off, cy = my + dx / L * off;
      paths.push(`M${g[0].toFixed(0)} ${g[1].toFixed(0)}Q${cx.toFixed(0)} ${cy.toFixed(0)} ${p[0].toFixed(0)} ${(p[1] + 18).toFixed(0)}`);
      for (let t = 0.25; t < 1; t += 0.25) nut.push([(1 - t) * (1 - t) * g[0] + 2 * (1 - t) * t * cx + t * t * p[0], (1 - t) * (1 - t) * g[1] + 2 * (1 - t) * t * cy + t * t * p[1]]);
      nut.push([p[0], p[1] + 18]);
    });
    return { paths, nut, hub };
  };

  // ---------- vẽ ----------
  const kieuO = d => /^(cq|tl|tu)$/.test(d.nhom) ? 'nen_da' : 'san_lat';
  HUB.html = (cc, C) => {
    const NA = window.NenAPI, k = cc.k, n = cc.n, seed = han('hub|' + n.id), R = rng(seed);
    const t1 = k.dia_diem.filter(d => d.tab === 1 && ddLo(d)).sort((a, b) => a.o - b.o), nTr = k.tab1.o_trong;
    const tot = t1.length + nTr, A = HUB.anchors(tot), W = plotW(tot), iw = Math.round(W * CF.w / 100 * 0.78);
    const cells = A.map((p, i) => ({ p, d: t1[i] || null }));
    const rd = HUB.duong(A, seed), dh = HUB.diaHinh(k, n);
    let h = `<svg class="u-road" viewBox="0 0 ${CF.w} ${CF.h}" preserveAspectRatio="none"><defs><pattern id="hubRoad" patternUnits="userSpaceOnUse" width="300" height="300"><image href="${CF.dir}duong/duong_${dh === 'nui' || k.khuon === 'thanh' || k.khuon === 'trung_tam' ? 'da' : 'dat'}.webp" width="300" height="300"/></pattern>` +
      `<filter id="hubRough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${seed % 97}"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter></defs><g filter="url(#hubRough)" stroke-linecap="round" stroke-linejoin="round" fill="none">` +
      rd.paths.map(d => `<path d="${d}" stroke="rgba(70,58,46,.5)" stroke-width="34"/><path d="${d}" stroke="url(#hubRoad)" stroke-width="28"/><path d="${d}" stroke="rgba(240,230,205,.22)" stroke-width="28"/>`).join('') +
      `<ellipse cx="${rd.hub[0]}" cy="${rd.hub[1]}" rx="86" ry="46" fill="rgba(70,58,46,.5)"/><ellipse cx="${rd.hub[0]}" cy="${rd.hub[1]}" rx="80" ry="41" fill="url(#hubRoad)"/><ellipse cx="${rd.hub[0]}" cy="${rd.hub[1]}" rx="80" ry="41" fill="rgba(240,230,205,.22)"/></g></svg>`;
    // cây đá: tránh đường và ô
    const cam = rd.nut.concat(A.map(p => lineKo(p[0], p[1]))); const placed = [];
    for (let i = 0; i < 120 && placed.length < 26; i++) {
      const x = 3 + R() * 94, y = 15 + R() * 82, px = lineKo(x, y); if (cam.some(q => Math.hypot(q[0] - px[0], q[1] - px[1]) < 78) || placed.some(q => Math.hypot(q[0] - px[0], q[1] - px[1]) < 56)) continue;
      placed.push(px); const ds = dec(dh, R), cu = /da_lon|cum_da/.test(ds) ? 0.55 : 1; h += `<img class="u-dec" src="${ds}" alt="" draggable="false" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${((4.5 + R() * 3) * cu).toFixed(1)}%;z-index:${Math.round(y * 10)}">`;
    }
    cells.forEach(({ p, d }, i) => {
      const v = 1 + (han((d ? d.id : 'trong' + i) + n.id) % 2), kind = d ? kieuO(d) : 'dat_trong', z = Math.round(p[1] * 10);
      h += `<img class="u-plot" src="${CF.dir}o_dat/${kind}_${v}.webp" alt="" draggable="false" style="left:${p[0].toFixed(1)}%;top:${p[1].toFixed(1)}%;width:${W}%;z-index:${z}">`;
      if (!d) { h += `<span class="u-ptrong" style="left:${p[0].toFixed(1)}%;top:${(p[1] + 1.5).toFixed(1)}%;z-index:${z + 1}">Đất trống</span>`; return; }
      const src = NA.locIcon(d), q = ddQuyen(d), nn = NA.npcAt(d.id).length;
      h += `<button class="u-loc g${q.ok ? '' : ' lock'}${U_sua() ? ' sua' : ''}" data-dd="${esc(d.id)}" style="left:${p[0].toFixed(1)}%;top:${(p[1] - 1).toFixed(1)}%;width:${iw}px;z-index:${z + 5}" title="${q.ok ? '' : esc(q.lyDo.join('; '))}">${src ? `<img src="${src}" alt="" draggable="false">` : '<span class="nof">◈</span>'}<span class="lb">${q.ok ? '' : '🔒 '}${esc(d.ten)}</span>${nn ? `<i class="bg">${nn}</i>` : ''}</button>`;
    });
    // Tab 2
    const t2 = k.dia_diem.filter(d => d.tab !== 1 && ddLo(d) /* nơi thêm sau không gắn tab (tịnh thất ngoại thành, nhà của bạn) cũng vào đây */).sort((a, b) => (a.nhom || '').localeCompare(b.nhom || '') || a.ten.localeCompare(b.ten)), mo = !!(window.UI && UI.st.tab2);
    if (t2.length) h += `<button class="u-t2btn${mo ? ' on' : ''}" data-t2="1">Ngoại vi &amp; nơi khác · ${t2.length}</button>`;
    if (mo) {
      h += `<div class="u-t2"><div class="u-t2h"><b>Ngoại vi &amp; nơi khác</b> <span class="m">${t2.length} nơi — cuộn ngang</span><button data-t2="1" aria-label="Đóng">✕</button></div><div class="u-t2l">` +
        (t2.length ? t2.map(d => { const src = NA.locIcon(d), q = ddQuyen(d), nn = NA.npcAt(d.id).length; return `<button class="u-card${q.ok ? '' : ' lock'}" data-dd="${esc(d.id)}" title="${q.ok ? '' : esc(q.lyDo.join('; '))}">${src ? `<img src="${src}" alt="" draggable="false">` : '<span class="nof">◈</span>'}<b>${q.ok ? '' : '🔒 '}${esc(d.ten)}</b><small>${esc(q.ok ? (d.chuc_nang || '').slice(0, 46) : q.lyDo[0] || '')}</small>${nn ? `<i class="bg">${nn}</i>` : ''}</button>`; }).join('') : '<div class="m">Chưa biết thêm nơi nào quanh đây. Hỏi thăm / nghe ngóng để lộ nơi kín.</div>') + '</div></div>';
    }
    return h;
  };
  const U_sua = () => !!(window.UI && UI.st.sua);
})();
