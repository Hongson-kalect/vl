/* KHU — thành chia khu (the_gioi/106 §2): mỗi khu là một cảnh 2D riêng, đổi khu không tốn tinh lực.
   Chỉ tác động nút có `DATA.dia_diem[nút].khu` (cấu hình ở dd/dai_duc.js). Nơi `gan_vao` không có ô trên phố: vào từ nơi chủ.
   Nạp sau ui/*.js và he/cong_chan.js, trước UI.khoi(). Giao diện còn thô. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.HUB || !window.UI) return;
  const KHU = window.KHU = {};
  const esc = s => UI.esc(s);
  const dsKhu = () => (ddKhu().khu || null);
  KHU.cur = () => {                                   // khu đang đứng: theo địa điểm đang ở, không thì khu chọn gần nhất
    const k = dsKhu(); if (!k) return null; S.khu_o = S.khu_o || {};
    const d = S.dd !== 'hub' && ddKhu().dia_diem.find(x => x.id === S.dd); if (d && d.khu) S.khu_o[S.node] = d.khu;
    return S.khu_o[S.node] || k[0].id;
  };
  KHU.chon = id => { if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; } (S.khu_o = S.khu_o || {})[S.node] = id; UI.canh.sig = ''; UI.ve(); };
  const trenPho = d => !d.gan_vao && ddLo(d);
  const noiTrong = (kid) => ddKhu().dia_diem.filter(d => trenPho(d) && (d.khu || dsKhu()[dsKhu().length - 1].id) === kid);   // nơi thêm lúc chơi (tịnh thất, nhà) vào khu cuối
  const buocDd = () => { if (!S.dang || typeof evCua !== 'function') return null; const ev = evCua(S.dang), s = ev && (ev.buoc || []).find(b => b.id === S.dang.step); return s && s.dd; };
  const quen = ids => NPCS.some(p => p.node === S.node && !p.vo && !p.chet && ids.includes(npcLoc(p)) && /tin_can|than_thien/.test(thaiDo(p)));

  // ---------- cửa gắn vào dịch vụ: không bắt khai báo "lần đầu"; thù hận, truy nã, ẩn thân… vẫn chặn như cũ ----------
  if (window.CC) {
    const chan0 = CC.chanDd;
    CC.chanDd = function (id) {
      const d = ddKhu().dia_diem.find(x => x.id === id), la = d && (d.gan_vao || Object.values(ddKhu().gan || {}).includes(id)), g = la && CC.congDd(S.node, id);   // cả nơi chủ (y quán là văn phòng Đan Minh)
      if (g && CC.lyDo(g, 'vao').every(x => x === 'lan_dau')) (S.da_qua = S.da_qua || {})[g.key] = S.ngay;
      return chan0.apply(this, arguments);
    };
  }

  // ---------- phố của một khu ----------
  const html0 = HUB.html;
  HUB.html = (cc, C) => {
    if (!cc.k.khu) return html0(cc, C);
    const kid = KHU.cur(), ds = noiTrong(kid).map((d, i) => Object.assign({}, d, { tab: 1, o: i }));
    const k = Object.assign({}, cc.k, { dia_diem: ds, tab1: { o_trong: 0, tong: ds.length } });
    const a0 = HUB.anchors; HUB.anchors = oKhu;
    try { return html0(Object.assign({}, cc, { k, n: Object.assign({}, cc.n, { id: cc.n.id + '#' + kid }) }), C); } finally { HUB.anchors = a0; }
  };
  const oKhu = n => {                                 // khu ít nơi: 2 hàng, chừa thanh khu (trên) và bản đồ nhỏ (trái dưới)
    const tren = Math.ceil(n / 2), hang = (m, y, x0, x1) => Array.from({ length: m }, (_, i) => { const t = m === 1 ? 0.5 : i / (m - 1); return [x0 + (x1 - x0) * t, y - 3 * Math.sin(Math.PI * t)]; });
    return hang(tren, 34, 17, 83).concat(hang(n - tren, 70, 27, 80));
  };

  // ---------- thanh khu + cửa thế lực trong nơi chủ ----------
  const css = document.createElement('style');
  css.textContent = '#u-khu{position:absolute;left:50%;top:56px;transform:translateX(-50%);display:flex;gap:6px;z-index:5;white-space:nowrap}#u-khu[hidden]{display:none}' +
    '#u-khu button{background:rgba(244,239,228,.95);border:2px solid #7a6a52;border-radius:12px;padding:5px 14px;font-size:14px;color:#2b2620;cursor:pointer}#u-khu button.on{background:#e0a458;font-weight:700}#u-khu i{font-style:normal;color:#9b2d20;margin-left:5px}#u-khu span{align-self:center;background:rgba(43,38,32,.8);color:#f1e6cd;border-radius:8px;padding:3px 9px;font-size:12.5px}';
  document.head.appendChild(css);
  const bar = document.createElement('div'); bar.id = 'u-khu'; bar.hidden = true; UI.el.khung.insertBefore(bar, UI.el.canh.nextSibling);
  bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.khu) KHU.chon(b.dataset.khu); else if (b.dataset.vao) ddDi(b.dataset.vao); };
  const ve0 = UI.canh.ve;
  UI.canh.ve = function () {
    const r = ve0.apply(this, arguments); const k = dsKhu(); let h = '';
    if (k && (S.dd === 'hub' || !S.dd)) {
      const cur = KHU.cur(), sk = buocDd();
      h = k.map(x => { const ids = ddKhu().dia_diem.filter(d => d.khu === x.id && ddLo(d)).map(d => d.id); return `<button data-khu="${x.id}" class="${x.id === cur ? 'on' : ''}">${esc(x.ten)}${sk && ids.includes(sk) ? '<i title="Sự kiện đang diễn ra">❖</i>' : ''}${quen(ids) ? '<i title="Có người quen">♥</i>' : ''}</button>`; }).join('');
    } else if (k) {
      const d = ddKhu().dia_diem.find(x => x.id === S.dd), host = d && (d.gan_vao || d.id);
      const con = d ? ddKhu().dia_diem.filter(x => x.gan_vao === host && x.id !== d.id && ddLo(x)) : [];
      if (d && (con.length || d.gan_vao)) h = '<span>Thế lực ở đây</span>' + (d.gan_vao ? `<button data-vao="${esc(host)}">⟵ ${esc(ddTen(host))}</button>` : '') + con.map(x => `<button data-vao="${esc(x.id)}">${esc(x.the_luc ? FACT(x.the_luc) : x.ten)}</button>`).join('');
    }
    bar.hidden = !h; if (bar.dataset.h !== h) { bar.dataset.h = h; bar.innerHTML = h; }
    return r;
  };
})();
