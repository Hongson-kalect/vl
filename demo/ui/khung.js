/* Giao diện point & click: khung 16:9, thanh trạng thái, nút góc, nhật ký góc, toast, phím tắt, nối vào logic cũ.
   Chỉ chạy khi window.UI_MOI (mặc định; ?ui=cu giữ bản cũ). Logic game (demo.js) giữ nguyên; ở đây chỉ thay phần vẽ:
   render() -> UI.ve(); log() -> thêm toast. Các file kèm: canh.js (cảnh/vật/NPC/bản đồ), hoi_thoai.js, ngan_keo.js. */
(function () {
  'use strict';
  if (!window.UI_MOI) return;
  const U = window.UI = { st: { ngan: null, bando: false, evAn: false, sua: false, pop: null }, el: {}, im: false };
  const E = (tag, id, cls, parent) => { const e = document.createElement(tag); if (id) e.id = id; if (cls) e.className = cls; (parent || U.el.khung).appendChild(e); return e; };
  const plain = t => String(t == null ? '' : t).replace(/<[^>]*>/g, '');
  U.plain = plain;
  U.esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  // ---------- khung ----------
  const vo = E('div', 'u-vo', '', document.body); const kh = U.el.khung = E('div', 'u-khung', '', vo);
  U.el.canh = E('div', 'u-canh'); E('div', '', 'u-vien');
  U.el.top = E('div', 'u-top'); U.el.nk = E('div', 'u-nk'); U.el.goc = E('div', 'u-goc');
  U.el.ra = E('button', 'u-ra'); U.el.hd = E('button', 'u-hd'); U.el.pill = E('button', 'u-evpill');
  U.el.hoi = E('div', 'u-hoi'); U.el.ngan = E('div', 'u-ngan'); U.el.bando = E('div', 'u-bando'); U.el.pop = E('div', 'u-pop', 'u-giay');
  U.el.sua = E('div', 'u-sua', 'u-giay'); U.el.toast = E('div', 'u-toast'); U.el.cc = E('div', 'u-cc');
  const xoay = E('div', 'u-xoay', '', document.body); xoay.textContent = 'Xoay ngang màn hình để chơi.';
  function fit() { const k = Math.min(innerWidth / 1280, innerHeight / 720); kh.style.transform = 'scale(' + k + ')'; kh.classList.toggle('nho', k < 0.7); U.k = k; }
  addEventListener('resize', fit); fit();

  // ---------- thanh trạng thái ----------
  const GIO = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  U.gioTen = () => GIO[Math.floor(((S.gio || 0) + 7) % 24 / 2) % 12];     // ngày bắt đầu lúc giờ Mão (5h)
  U.tenNoi = () => { const n = NODE[S.node]; let t = n.ten; if (S.dd && S.dd !== 'hub' && ddKhu().dia_diem.some(d => d.id === S.dd)) t += ' <i>· ' + U.esc(ddTen(S.dd)) + '</i>'; else if (n.tier !== 'VY') t += ' <i>· phố chính</i>'; return t; };
  function veTop() {
    const hp = Math.round(100 * S.hp / mx('khi_huyet')), chips = [];
    S.thuong.forEach(t => chips.push(`<span class="u-chip tt">${TT.TEN[t.bac] || t.bac} · ${TT.con(t)} th</span>`));
    if (S.tac_nghen && S.tac_nghen.ngay > 0) chips.push(`<span class="u-chip tt">Tắc nghẽn kinh mạch (${soThang(S.tac_nghen.ngay)} tháng)</span>`);
    if (S.tag.includes('an_than')) chips.push('<span class="u-chip t tt">Ẩn thân</span>');
    Object.keys(S.thanh_vien || {}).forEach(k => chips.push(`<span class="u-chip v">${U.esc(FACT(k))}</span>`));
    if (S.dang) chips.push('<span class="u-chip v">Đang có sự kiện</span>');
    if (window.DP && S.dp && !S.dang && !DP.chan().length) chips.push('<button class="u-chip v" id="dp_bao" data-u="hs" data-tab="canh_gioi" style="cursor:pointer;width:auto;height:auto;font-size:12px">⚡ Có thể đột phá</button>');
    if (window.THT && THT.bat && !S.dang && TUH.choNguong()) chips.push(`<button class="u-chip v" data-u="tht" style="cursor:pointer;width:auto;height:auto;font-size:12px">${LOI.t('tht.nut.vuot')}</button>`);
    if (window.CM && CM.soCho()) chips.push(`<button class="u-chip v" data-u="cm" style="cursor:pointer;width:auto;height:auto;font-size:12px">${LOI.t('cm.nut.mo', { n: CM.soCho() })}</button>`);
    U.el.top.innerHTML = `<button data-u="menu" title="Menu (Esc)">☰</button><span class="ten">${U.tenNoi()}</span><span class="gt">${TH.tenLich()}</span><button class="u-chip v tinh" data-u="sang_thang" title="Tinh lực (còn/tối đa). Bấm: Sang tháng — dư hoá nội công, hồi đầy" style="cursor:pointer">✦ ${Math.round(S.tam)}/${mx('tam_luc')} ⏭</button>` +
      `<button class="hp" data-u="hs" title="Hồ sơ (C)">♥ <span class="bar"><i style="width:${hp}%;${hp < 35 ? 'background:#c9604f' : ''}"></i></span> ${S.hp}/${mx('khi_huyet')}</button><span class="bac">◆ ${S.bac}</span><span class="chips">${chips.join('')}</span>`;
  }
  U.el.top.onclick = e => { const b = e.target.closest('[data-u]'); if (b && b.dataset.u === 'sang_thang') { if (!S.dang) { nghi(1); } return; } if (b && b.dataset.u === 'tht') return THT.moi(); if (b && b.dataset.u === 'cm') return CM.moHop(); if (b) { if (b.dataset.tab) U.st.tabHs = b.dataset.tab; U.mo(b.dataset.u); } };
  const GOC = [['bd', '🗺', 'Bản đồ (M)'], ['so', '📖', 'Sổ thiên cơ (J)'], ['hs', '👤', 'Hồ sơ (C)'], ['tui', '🎒', 'Túi (I)'], ['mp', '⏳', 'Mô phỏng (T)'], ['kn', '☯', 'Kĩ năng (K)']];
  U.el.goc.innerHTML = GOC.map(g => `<button class="u-gb" data-u="${g[0]}" data-tip="${g[2]}" aria-label="${g[2]}">${g[1]}</button>`).join('');
  U.el.goc.onclick = e => { const b = e.target.closest('[data-u]'); if (b) U.mo(b.dataset.u); };
  U.mo = k => { if (k === 'bd') return U.bd.toggle(); if (U.st.ngan === k) return U.ngan.dong(); U.bd.dong(); U.ngan.mo(k); };
  function veGoc() { U.el.goc.querySelectorAll('.u-gb').forEach(b => b.classList.toggle('on', b.dataset.u === U.st.ngan || (b.dataset.u === 'bd' && U.st.bando))); }
  U.el.ra.onclick = () => { if (S.dd !== 'hub') ddDi('hub'); else U.bd.mo(); };
  function veRa() { const kk = ddKhu(); const trong = S.dd !== 'hub' && kk.dia_diem.length; const ten = trong ? (NODE[S.node].tier === 'VY' ? '⟵ Ra ngoài vùng' : '⟵ Ra phố') : '⟵ Ra bản đồ', x = document.documentElement.classList.contains('gd');   // mọi nút trở lại là ✕
    U.el.ra.textContent = x ? '✕' : ten; U.el.ra.title = ten; U.el.ra.setAttribute('aria-label', ten); U.el.ra.classList.toggle('thoat', x); }

  // ---------- nhật ký góc ----------
  function veNk() { U.el.nk.innerHTML = S.log.slice(0, 5).map((l, i) => `<p class="${l.c}" style="opacity:${1 - i * 0.16}"><span class="m">[${l.n}]</span> ${U.esc(plain(l.t)).slice(0, 120)}</p>`).join(''); }
  U.el.nk.onclick = () => { U.st.tabSo = 'nk'; U.mo('so'); };

  // ---------- toast ----------
  U.toast = (t, c) => {
    if (U.im || c === 'm') return; const m = plain(t); if (!m) return; const d = document.createElement('div'); d.className = 'u-ts ' + (c || ''); d.textContent = m; U.el.toast.appendChild(d);
    while (U.el.toast.children.length > 4) U.el.toast.firstChild.remove();
    setTimeout(() => d.classList.add('ra'), c === 'm' ? 2600 : 4200); setTimeout(() => d.remove(), c === 'm' ? 3100 : 4700);
  };

  // ---------- chuyển cảnh / đi đường ----------
  U.di = to => {
    if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
    const km = ADJ[S.node] && ADJ[S.node][to]; if (!km) return; const n = chuDuong(window.DG ? DG.kmDi(S.node, to) : km);
    U.bd.dong(); U.el.cc.innerHTML = `<div>Đi ${U.esc(NODE[S.node].ten)} → ${U.esc(NODE[to].ten)}</div><div style="font-size:19px;color:#d9c9a2">${km} km · ${n} đường…</div><div class="tg"><i></i></div>`; U.el.cc.classList.add('mo');
    requestAnimationFrame(() => requestAnimationFrame(() => { const i = U.el.cc.querySelector('i'); if (i) i.style.width = '100%'; }));
    setTimeout(() => { try { di(to); } finally { U.el.cc.classList.remove('mo'); } }, 1150);
  };

  // ---------- phím ----------
  U.dongHet = () => {   // Esc: đóng lớp trên cùng
    if (U.st.pop) return U.canh.dongPop();
    if (U.st.sua && U.canh.suaPick) return U.canh.suaPick(null);
    if (U.st.bando) return U.bd.dong();
    if (U.st.ngan) return U.ngan.dong();
    if (U.hoi.dangMo()) return U.hoi.dong();
    if (!U.st.menuTop) { U.mo('menu'); }
  };
  addEventListener('keydown', e => {
    if (document.getElementById('start') && getComputedStyle(document.getElementById('start')).display !== 'none') return;
    if (/^(input|select|textarea)$/i.test((e.target.tagName || ''))) return; if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase(), mp = { m: 'bd', j: 'so', c: 'hs', i: 'tui', t: 'mp', k: 'kn' };
    if (k === 'escape') { e.preventDefault(); U.dongHet(); } else if (mp[k]) { e.preventDefault(); U.mo(mp[k]); }
    else if (k === 'arrowleft') U.canh.keo(-1); else if (k === 'arrowright') U.canh.keo(1);
  });

  U.veTop = veTop;
  // ---------- vẽ ----------
  U.ve = () => {
    ['veTop', 'canh', 'hoi', 'ngan', 'bd', 'nk', 'tht', 'cm'].forEach(k => {
      try { if (k === 'veTop') { veTop(); veRa(); veNk(); veGoc(); } else if (k === 'nk') { } else if (U[k] && U[k].ve) U[k].ve(); } catch (er) { console.error('UI.ve', k, er); }
    });
  };
  // nối vào logic cũ: thay render(), log(); #ev chuyển vào hộp thoại
  U.khoi = () => {
    const render0 = render; window.render = render = function () { try { renderEv(); } catch (e) { console.error(e); } U.ve(); };
    if (window.DEMO) DEMO.render = render;
    const log0 = log; window.log = log = function (t, c) { const r = log0.apply(this, arguments); try { U.toast(t, c); veNk(); } catch (e) { } return r; };
    window.drawMap = drawMap = function () { }; window.drawHere = drawHere = function () { }; window.drawNpc = drawNpc = function () { };
    window.drawSt = drawSt = function () { }; window.drawPn = drawPn = function () { }; window.drawSim = drawSim = function () { }; if ('drawScene' in window) window.drawScene = function () { };
    const lm = document.getElementById('luu_msg'); if (lm) new MutationObserver(() => { if (lm.textContent) U.toast(lm.textContent, 'a'); }).observe(lm, { childList: true, characterData: true, subtree: true });
    U.hoi.khoi && U.hoi.khoi(); render();
  };
})();
