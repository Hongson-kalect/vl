/* Ngăn kéo bên phải (Hồ sơ, Túi, Sổ thiên cơ, Mô phỏng, Menu) + bản đồ thế giới (lớp phủ mờ).
   Nội dung lấy từ các khung cũ của demo.js (drawSt, drawPn, drawSim) nhưng dựng lại thành bảng; gọi lại đúng các hàm logic cũ. */
(function () {
  'use strict';
  if (!window.UI) return;
  const U = window.UI, N = U.ngan = {}, B = U.bd = {}, esc = U.esc, plain = U.plain;
  U.st.tabHs = 'chi_so'; U.them = U.them || {}; if (window.DP && DP.dangKy) DP.dangKy(U); if (window.HTR && HTR.dangKy) HTR.dangKy(U); if (window.CTC && CTC.dangKy) CTC.dangKy(U); if (window.TLC && TLC.dangKy) TLC.dangKy(U); if (window.NVB && NVB.dangKy) NVB.dangKy(U); U.st.tabSo = 'nk'; U.st.loc = 'all';
  const TIT = { hs: 'Hồ sơ', tui: 'Túi', so: 'Sổ thiên cơ', mp: 'Mô phỏng', menu: 'Menu' };

  N.mo = k => { xemTin(); U.st.ngan = k; if (S.npc !== null && S.npc !== undefined) { S.npc = null; } U.canh.dongPop(); N.ve(); U.hoi.ve(); U.ve(); };
  const xemTin = () => { if (U.st.ngan === 'so' && U.st.tabSo === 'tin' && window.tinDaXem) tinDaXem(); };
  N.dong = () => { xemTin(); U.st.ngan = null; N.ve(); U.hoi.ve(); U.ve(); };

  const bar = (k, cl) => `<div class="stat"><span>${STATN[k]}</span><div class="bar"><i style="width:${Math.round(100 * S[cur(k)] / mx(k))}%;background:${cl}"></i></div><span>${Math.floor(S[cur(k)])}/${mx(k)}</span></div>`;
  const the = (list, on, att) => `<div class="the">${list.map(t => `<span class="${on === t[0] ? 'on' : ''}" ${att}="${t[0]}">${t[1]}</span>`).join('')}</div>`;

  function nd(k) {
    if (k === 'canh_gioi' && window.MK) return MK.html(); if (k === 'dao_tu' && window.DP) return DP.htmlDaoTu();
    if (k === 'chi_so' && window.NV) return NV.htmlChiSo(); if (k === 'tu_chat' && window.NV) return NV.htmlTuChat();
    if (k === 'dau_an') return S.dau_an.slice().reverse().map(d => { const c = DATA.cuc_tinh[d.ma]; return `<div style="margin:4px 0"><span class="tag ${c === 'nhan_hau' ? 'hero' : c === 'tan_nhan' ? 'bad' : ''}">${c ? ({ nhan_hau: 'ân nghĩa', tan_nhan: 'tội', phuc_tap: 'quyết định lớn' })[c] : 'thường'}</span> <span class="m">${mocThang(d.ngay)}</span> ${esc(d.mo_ta || d.ma.replace(/_/g, ' '))}</div>`; }).join('') + `<p class="m">Tag ẩn: ${S.tag.map(t => `<span class="tag cx">${esc(t)}</span>`).join('') || '—'}</p>` || '<span class="m">Chưa có dấu ấn.</span>';
    if (k === 'danh') { const r = repScore(); return Object.keys(r).map(x => `<div>${esc(FACT(x))}: <b style="color:${r[x] > 0 ? '#3b6a34' : '#a02a2a'}">${r[x] > 0 ? 'anh hùng' : r[x] < 0 ? 'tội đồ' : 'trung tính'}</b> <span class="m">(${r[x]})</span></div>`).join('') || '<span class="m">Chưa có danh tiếng. Dấu ấn hạng nặng sẽ hiện ở đây; NPC của thế lực đó nhận ra bạn khi gặp lại.</span>'; }
    if (k === 'nha') return window.NHA ? NHA.html() : '<span class="m">—</span>';
    if (k === 'gp') return window.GD ? GD.htmlNC() : '<span class="m">—</span>';
    if (k === 'qh') {
      let h = Object.keys(S.qh).map(x => `<div>${esc(FACT(x))}: hảo cảm <b>${S.qh[x].hc}</b>, thù hận <b>${S.qh[x].th}</b>${S.ch[x] ? ', cống hiến ' + S.ch[x] : ''}</div>`).join('') || '<span class="m">Chưa có quan hệ với thế lực nào.</span>';
      h += '<h3>Người đã biết bạn</h3>' + (NPCS.filter(p => !p.vo && (p.hc || p.th || nhanRaNpc(p))).map(p => { const td = TD[thaiDo(p)]; return `<div>${esc(p.ten)} <span class="m">${esc(p.cv)} @${esc(NODE[p.node].ten)}</span> <span class="tag ${td[1]}">${esc(td[0])}</span>${window.STY ? '<div style="font-size:13px">' + STY.dongNguoi(p) + '</div>' : ''}</div>`; }).join('') || '<span class="m">Chưa NPC nào biết bạn. Làm việc trong khu vực, rồi tin sẽ lan.</span>'); return h;
    }
    if (k === 'nk') {
      const F = { su: /sự kiện|cơ duyên|Bước|tìm thấy|nhận/i, gd: /mua|bán|trả|nộp|bạc|biếu|bồi thường|thuê/i, cd: /trận|chiến|thắng|thua|phục kích|đấu|ra tay|bị thương|đánh/i };
      const L = S.log.filter(l => U.st.loc === 'all' || F[U.st.loc].test(plain(l.t)));
      return the([['all', 'Tất cả'], ['su', 'Sự kiện'], ['gd', 'Giao dịch'], ['cd', 'Chiến đấu']], U.st.loc, 'data-loc') + '<div class="log">' + (L.map(l => `<p class="${l.c}"><span class="m">[${mocThang(l.n)}]</span> ${esc(plain(l.t))}</p>`).join('') || '<span class="m">Chưa có.</span>') + '</div>';
    }
    if (k === 'tin') {
      const NG = { chung_kien: 'chứng kiến', nghe_ngong: 'nghe ngóng', npc: 'NPC kể', mua_tin: 'mua tin', nguoi_quen: 'người quen báo', khat: 'Khất Hành Bang', thien_nhi: 'Thiên Nhĩ Các', su_kien: 'sự kiện', mo_phong: 'mô phỏng', khac: '' };
      const loc = window.STY ? U.st.locTin || 'all' : 'all';
      const h = (window.STY ? the(STY.nhanLoc(), loc, 'data-lt') : '') + ((window.STY ? STY.locTin(tinHien(), loc) : tinHien()).map(t => {
        if (typeof t === 'string') t = { t, ngay: S.ngay, nguon: 'khac', st: 'cu' };
        const sty = t.st === 'sai' ? 'text-decoration:line-through;text-decoration-color:#a8321f;color:#a8321f' : t.st === 'qua' ? 'text-decoration:line-through;opacity:.6' : '';
        return `<p style="margin:4px 0;font-size:13px"><span class="m">[${mocThang(t.ngay)}${NG[t.nguon] ? ' · ' + NG[t.nguon] : ''}]</span> ${t.st === 'moi' ? '<span class="u-chip">MỚI</span> ' : ''}${t.st === 'sai' ? '<span class="u-chip t">SAI</span> ' : ''}<span style="${sty}">${esc(plain(t.t))}</span></p>`;
      }).join('') || (loc !== 'all' ? `<span class="m">${esc(LOI.t('st.loc.trong'))}</span>` : '<span class="m">Chưa có tin (chạy mô phỏng để NPC hoạt động).</span>'));
      return h;   // 'mới' → 'cũ' khi rời tab Tin / đóng ngăn (N.dong, đổi tab), để chip MỚI còn thấy lúc đang xem
    }
    if (k === 'st' && window.STY) return STY.html();
    if (k === 'viec') return (S.dang ? `<div><b style="color:#7a1f12">Đang diễn ra:</b> ${esc(evDang().ten)}</div>` : '') + (S.viec.slice().reverse().map(v => `<div style="margin:3px 0"><span class="m">${mocThang(v.ngay)}</span> ${esc(plain(v.mo_ta || v.ma))}</div>`).join('') || '<span class="m">Chưa có việc nào đáng ghi.</span>');
    return '';
  }
  function hs() {
    const heroCd = S.hero && window.cdFull ? cdFull(S.hero) : '';
    let h = `<div class="hs"><div class="cd">${heroCd}</div><div><div style="font-size:18px;font-weight:700;color:#7a1f12">${esc(S.vai || 'Nhân vật')}</div><div class="m">${window.CG ? CG.nhan(S.nac) : "nấc " + S.nac} · ${mocThang(S.ngay)} · bạc ${S.bac} · khí vận ${S.khi_van}</div>${bar('khi_huyet', '#6fb26f')}${window.MK && !MK.co('noi_luc') ? '' : bar('noi_cong', '#4f93c9')}${bar('tam_luc', '#9a6ac9')}<div class="m">Công ${Math.round(atk())} · Thủ ${Math.round(def())}</div></div></div>`;
    if (window.MD) h += MD.html();
    if (window.TP) h += TP.htmlNC();
    if (window.TIM) h += TIM.html();
    if (window.DV) h += DV.html();
    h += '<div>' + (S.thuong.map(t => `<span class="tag bad">${TT.nhan(t)}</span>`).join('') + S.buff.map(b => `<span class="tag ${b.ti_le > 0 ? 'hero' : 'bad'}">${STATN[b.chi_so]} ${b.ti_le > 0 ? '+' : ''}${Math.round(b.ti_le * 100)}% (${b.het - S.ngay}n)</span>`).join('') || '<span class="m">Không có thương tích, không có hiệu ứng.</span>') + '</div>';
    const p1 = h.length;
    h += `<div class="row" style="margin-top:8px">${/[?&](dev|dp)=1/.test(location.search) ? '<button class="u-btn" id="b_dp">Đột phá thử (+1 nấc)</button>' : ''}${window.CY ? `<span class="m" style="margin-right:4px">Thể hiện:</span>${[-1, 0, 1, 2].map(d => `<button class="u-btn${CY.eff() === d ? ' son' : ''}" data-the="${d}" title="${['Thu liễm: che tiến bộ nhỏ; tu luyện chậm hơn, trả công theo cảnh giới người ta thấy; giấu lâu người quen nghi', 'Bình thường', 'Phát lực: người yếu hơn nể sợ, công hậu hơn, dọa lui dễ hơn; bị để ý hơn, tốn sức hơn', 'Uy áp: như phát lực nhưng mạnh hơn; kẻ thù thuê người mạnh hơn'][d + 1]}">${CY.TEN[d]}</button>`).join('')}${CY.an() ? `<span class="m"> (người ngoài thấy ${window.CG ? CG.nhan(CY.loNac()) : 'nấc ' + CY.loNac()})</span>` : ''}` : ''}${false ? `<button class="u-btn" id="b_tl" title="Thu liễm: tiến bộ nhỏ không ai thấy, sang đại cảnh giới còn chút động tĩnh; tu luyện chậm hơn, trả công theo cảnh giới người ta thấy, giấu lâu người quen nghi; bỏ thu liễm hoặc đánh toàn lực thì lộ">${CY.an() ? `Bỏ thu liễm (người ngoài thấy ${window.CG ? CG.nhan(CY.loNac()) : 'nấc ' + CY.loNac()})` : 'Thu liễm khí tức'}</button>` : ''}<button class="u-btn" id="b_at">${S.tag.includes('an_than') ? 'Bỏ ẩn thân' : 'Mặc đồ ẩn thân (-20%)'}</button><select id="s_tv"><option value="">Không thuộc thế lực</option><option value="C0-02"${S.thanh_vien['C0-02'] ? ' selected' : ''}>Thành viên Triều Đình</option><option value="C0-01"${S.thanh_vien['C0-01'] ? ' selected' : ''}>Thành viên Huyền Ảnh Vệ</option></select></div>`;
    const p2 = h.length;
    h += '<h3>Quan hệ & dấu ấn</h3>' + the([['chi_so', 'Chỉ số'], ['canh_gioi', 'Cảnh giới'], ['tu_chat', 'Tư chất'], ['dau_an', 'Dấu ấn'], ['danh', 'Danh tiếng'], ['qh', 'Quan hệ'], ['gp', 'Gia phả'], ['nha', 'Nhà']], U.st.tabHs, 'data-hs') + `<div>${nd(U.st.tabHs)}</div>`;
    return window.GDN && GDN.ho ? GDN.ho(h.slice(p1, p2), h.slice(p2)) : h;
  }
  function tui() {
    const ks = Object.keys(S.tui);
    if (window.GDN && window.HTR) return GDN.tui(k => k === 'Thuốc cầm máu' ? `<button class="u-btn" data-use="${esc(k)}">Dùng (+30% khí huyết)</button>` : '');
    return `<div class="qty"><span>◆ Bạc</span><b>${window.LO ? LO.tien(S.bac) : S.bac}</b></div>` + (window.HTR ? HTR.htmlTb() + '<h3>Trong túi</h3>' + HTR.htmlTui(k => k === 'Thuốc cầm máu' ? `<button class="u-btn" data-use="${esc(k)}">Dùng (+30% khí huyết)</button>` : '') : '') + (window.HTR ? '' : ks.map(k => `<div class="qty"><span>${esc(k)} <b>x${slTui(k)}</b></span>${k === 'Thuốc cầm máu' ? `<button class="u-btn" data-use="${esc(k)}">Dùng (+30% khí huyết)</button>` : (window.HTR && HTR.nutVat(k)) || '<span class="m">vật phẩm</span>'}</div>`).join('') || '<p class="m">Túi trống.</p>');
  }
  // giao diện mới (người dùng 2026-12-27): Sổ thiên cơ tách ra. Nút «Nhật ký» = nhật ký + tin tức; «Việc đã làm», «Sổ tay» nằm trong menu chính
  function so() {
    if (document.documentElement.classList.contains('gd')) {
      const t = U.st.tabSo;
      if (t === 'viec') return (window.HNC ? HNC.html() : '') + (window.NTD ? NTD.html() : '') + nd('viec');
      if (t === 'st' && window.STY) return nd('st');
      if (t !== 'tin') U.st.tabSo = 'nk';
      return the([['nk', 'Nhật ký'], ['tin', 'Tin tức']], U.st.tabSo, 'data-ts') + `<div>${nd(U.st.tabSo)}</div>`;
    }
    return (U.st.tabSo === 'viec' ? (window.HNC ? HNC.html() : '') + (window.NTD ? NTD.html() : '') : '') + the([['nk', 'Nhật ký'], ['tin', 'Tin tức'], ['viec', 'Việc đã làm']].concat([['dao_tu', 'Đạo tu']]).concat(window.STY ? [['st', LOI.t('st.the')]] : []), U.st.tabSo, 'data-ts') + `<div>${nd(U.st.tabSo)}</div>`;
  }
  function mp() { return window.SH && SH.html ? SH.html() : '<p class="m">Chưa nạp hệ mô phỏng.</p>'; }
  function menu() {
    const slot = s => { const i = LUU.info(s); return i ? (i.bad ? i.bad : mocThang(i.ngay)) : 'trống'; };
    let h = '<h3>Lưu / Tải</h3>' + ['auto', '1', '2'].map(s => `<div class="o3"><span><b>${s === 'auto' ? 'Tự lưu' : 'Ô ' + s}</b> <span class="m">· ${slot(s)}</span></span>${s === 'auto' ? '<span></span>' : `<button class="u-btn" data-sv="${s}">Lưu</button>`}<button class="u-btn" data-ld="${s}">Tải</button></div>`).join('');
    h += '<h3>Ván chơi</h3><div class="row"><button class="u-btn" id="m_moi">Ván mới</button><button class="u-btn" id="m_sua">Sửa vị trí vật</button><a class="u-btn" href="?ui=cu" style="text-decoration:none">Giao diện cũ</a></div><div class="m">Ván mới: quay về màn bắt đầu (ván hiện tại vẫn nằm trong ô tự lưu).</div>';
    h += '<h3>Cách chơi</h3><div style="font-size:13.5px;line-height:1.55"><p style="margin:3px 0">• Bấm vào <b>địa điểm</b> trên cảnh khu để vào; bấm <b>người</b> để nói chuyện; bấm <b>vật phát sáng</b> (lò rèn, quầy, giường…) để làm việc.</p><p style="margin:3px 0">• Cảnh bên trong rộng hơn màn hình: kéo ngang, dùng nút mũi tên hoặc phím ← →.</p><p style="margin:3px 0">• <b>M</b> bản đồ · <b>J</b> sổ thiên cơ · <b>C</b> hồ sơ · <b>I</b> túi · <b>T</b> mô phỏng · <b>Esc</b> đóng.</p></div>';
    if (window.HEN) h += `<h3>Người tìm tới</h3><div class="row"><button class="u-btn" data-hn="-1">−</button><span>chờ tối đa <b>${HEN.n()}</b> người</span><button class="u-btn" data-hn="1">+</button></div><p class="m">Quá số này thì người kém thân nhất không gặp được bạn.</p>`;
    h += '<h3>Âm lượng</h3><div class="row"><input type="range" disabled value="60"><span class="m">(chưa có âm thanh)</span></div>';
    return h;
  }
  N.ve = () => {
    const k = U.st.ngan, el = U.el.ngan; if (!k) { el.classList.remove('mo'); return; }
    const X = U.them[k], body = ({ hs, tui, so, mp, menu }[k] || (() => X ? X.ve() : ''))();
    if (!el.classList.contains('mo') || el.dataset.k !== k || !el.querySelector('.nd b')) { el.innerHTML = '<div class="scrim"></div><div class="hop u-giay"><div class="nd"><b></b><button class="u-btn" aria-label="Đóng">✕</button></div><div class="nt"></div></div>'; el.dataset.k = k; el.querySelector('.scrim').onclick = N.dong; el.querySelector('.nd button').onclick = N.dong; }
    el.classList.add('mo'); el.querySelector('.nd b').textContent = TIT[k] || (X && X.tit) || k; const nt = el.querySelector('.nt'), sc = nt.scrollTop; nt.innerHTML = body; nt.scrollTop = sc; if (U.veTop) U.veTop();   // nút trong ngăn đổi bạc / tinh lực mà không gọi render() → thanh trên vẫn đúng
    const on = (sel, f) => nt.querySelectorAll(sel).forEach(f);
    on('[data-giao]', e => e.onclick = () => { NTD.giao(+e.dataset.giao); N.ve(); });
    on('[data-hn]', e => e.onclick = () => { HEN.datN(HEN.n() + +e.dataset.hn); N.ve(); });
    on('[data-nha]', e => e.onclick = () => { NHA.lam(e.dataset.nha); N.ve(); });
    on('[data-hs]', e => e.onclick = () => { U.st.tabHs = e.dataset.hs; N.ve(); }); on('[data-ts]', e => e.onclick = () => { xemTin(); U.st.tabSo = e.dataset.ts; N.ve(); }); on('[data-loc]', e => e.onclick = () => { U.st.loc = e.dataset.loc; N.ve(); }); on('[data-lt]', e => e.onclick = () => { U.st.locTin = e.dataset.lt; N.ve(); });
    on('[data-use]', e => e.onclick = () => dung(e.dataset.use)); if (window.SH && SH.gan && k === 'mp') SH.gan(nt);
    if (X && X.gan) X.gan(nt); if (window.HTR && k === 'tui') HTR.gan(nt);
    const q = s => nt.querySelector(s), mu = q('#mu'); if (mu) mu.oninput = e => { S.mult = +e.target.value; q('#mv').textContent = 'x' + S.mult; };
    if (window.DP && DP.gan) DP.gan(nt);
    on('[data-the]', e => e.onclick = () => { CY.datTheHien(+e.dataset.the); N.ve(); render(); });   // G6.1
    if (q('#b_at')) { if (q('#b_dp')) q('#b_dp').onclick = dotPha; q('#b_at').onclick = () => { S.tag = S.tag.includes('an_than') ? S.tag.filter(x => x !== 'an_than') : S.tag.concat('an_than'); log(S.tag.includes('an_than') ? 'Mặc đồ ẩn thân: NPC không nhận ra bạn, chỉ số -20%.' : 'Bỏ ẩn thân.', 'a'); render(); }; q('#s_tv').onchange = e => { S.thanh_vien = {}; if (e.target.value) S.thanh_vien[e.target.value] = true; render(); }; }
    on('[data-sv]', e => e.onclick = () => { LUU.save(e.dataset.sv); N.ve(); }); on('[data-ld]', e => e.onclick = () => { if (LUU.load(e.dataset.ld)) { U.st.ngan = null; } N.ve(); U.ve(); });
    if (q('#m_moi')) { q('#m_moi').onclick = () => { if (confirm('Quay về màn bắt đầu? (Ván hiện tại vẫn nằm trong ô tự lưu.)')) { try { LUU.save('auto'); } catch (e) { } LUU.xong().finally(() => location.reload()); } }; q('#m_sua').onclick = () => { N.dong(); U.canh.suaBat(true); }; }
  };

  // ---------- bản đồ thế giới ----------
  B.mo = () => { if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ trước khi mở bản đồ.', 'b'); U.st.evAn = false; U.hoi.ve(); return; } U.st.ngan = null; N.ve(); U.st.bando = true; U.st.bdSel = null; B.ve(); U.hoi.ve(); U.ve(); };
  B.dong = () => { if (!U.st.bando) return; U.st.bando = false; B.ve(); U.hoi.ve(); U.ve(); };
  B.toggle = () => U.st.bando ? B.dong() : B.mo();
  B.ve = () => {
    if (window.SM) setTimeout(SM.mini, 0);
    const el = U.el.bando; if (!U.st.bando) { el.classList.remove('mo'); return; }
    const all = !!S.mapAll, cur = NODE[S.node], nds0 = DATA.ban_do.nut; let x0, x1, y0, y1;
    if (all) { const xs = nds0.map(n => n.x), ys = nds0.map(n => n.y); x0 = Math.min(...xs) - 4; x1 = Math.max(...xs) + 4; y0 = Math.min(...ys) - 4; y1 = Math.max(...ys) + 4; const sp = Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; x0 = cx - sp / 2; x1 = cx + sp / 2; y0 = cy - sp / 2; y1 = cy + sp / 2; }
    else { const R = S.zoomR || 15; x0 = cur.x - R; x1 = cur.x + R; y0 = cur.y - R; y1 = cur.y + R; }
    const sx = x => 10 + (x - x0) / (x1 - x0) * 380, sy = y => 10 + (y - y0) / (y1 - y0) * 380, vis = n => n.x >= x0 - 1 && n.x <= x1 + 1 && n.y >= y0 - 1 && n.y <= y1 + 1, nds = nds0.filter(n => vis(n) && (!window.SM || SM.tt(n.id) >= 1)), ttn = n => window.SM ? SM.tt(n.id) : (S.seen[n.id] ? 3 : 2), P = n => window.SM ? SM.vt(n) : n; let h = '';
    h += `<image href="anh_nen/ban_do_the_gioi.webp" x="${sx(0)}" y="${sy(0)}" width="${sx(100) - sx(0)}" height="${sy(100) - sy(0)}" preserveAspectRatio="none"/><rect x="0" y="0" width="400" height="400" fill="#efe6d0" fill-opacity=".42" style="pointer-events:none"/>`;
    if (S.fog) { S.seen[S.node] = 1; const rr = 7 * 380 / (x1 - x0); h += `<defs><filter id="fogblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${rr * 0.35}"/></filter><mask id="fogmask"><rect x="0" y="0" width="400" height="400" fill="#fff"/>${(window.SM ? SM.reveal() : Object.keys(S.seen).filter(id => NODE[id]).map(id => ({ id, f: 1 }))).map(({ id, f }) => `<circle cx="${sx(NODE[id].x)}" cy="${sy(NODE[id].y)}" r="${(id === S.node ? rr * 1.15 : rr) * f}" fill="#000" filter="url(#fogblur)"/>`).join('')}</mask></defs><rect x="0" y="0" width="400" height="400" fill="#0b0907" fill-opacity=".74" mask="url(#fogmask)" style="pointer-events:none"/>`; }
    DATA.ban_do.canh.forEach(e => { const a = NODE[e.a], b = NODE[e.b]; if (!a || !b || !(vis(a) || vis(b))) return; if (window.SM && !SM.canh(e.a, e.b)) return; const adj = (e.a === S.node || e.b === S.node); h += `<line class="edge${adj ? ' adj' : ''}" x1="${sx(a.x)}" y1="${sy(a.y)}" x2="${sx(b.x)}" y2="${sy(b.y)}"/>`; });
    nds.forEach(n => { if (n.tier === 'VY' && ttn(n) >= 2) h += `<circle class="vyr" cx="${sx(n.x)}" cy="${sy(n.y)}" r="${(n.r || 3) * 380 / (x1 - x0)}"/>`; });
    // nhãn: chỉ nơi quan trọng (đang đứng, kề, đang chọn, thành lớn); không chồng lên nhau (nơi quan trọng xếp trước)
    const placed = [], ut = n => n.id === S.node ? 0 : (ADJ[S.node] && ADJ[S.node][n.id]) ? 1 : U.st.bdSel === n.id ? 0 : ({ T1: 2, T2: 3, KDB: 3, T3: all ? 9 : 4, VY: all ? 9 : 5, T4: 9 })[n.tier] || 9;
    const okLab = n => { const u = ut(n); if (u >= 9) return false; if (S.fog && !S.seen[n.id] && u > 1) return false; const tx = sx(n.x) + 10, ty = sy(n.y) + 3, w = Math.min(n.ten.length, 16) * 4.4 + 4, r = [tx - 2, ty - 8, tx + w, ty + 3]; if (u > 1 && placed.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) return false; placed.push(r); return true; };
    const labOn = new Set(nds.slice().sort((a, b) => ut(a) - ut(b)).filter(okLab).map(n => n.id));
    nds.forEach(n => { const here = n.id === S.node, adj = !!(ADJ[S.node] && ADJ[S.node][n.id]), nho = !labOn.has(n.id);
      h += `<g class="node${S.fog && ttn(n) < 3 && !here ? (ttn(n) === 1 ? ' unseen rumor' : ' unseen') : ''}${here ? ' here' : ''}${adj ? ' adj' : ''}${n.tier === 'VY' ? ' vy' : ''}" data-id="${n.id}"><circle cx="${sx(P(n).x)}" cy="${sy(P(n).y)}" r="${here ? 9 : n.tier === 'T4' ? (all ? 2.2 : 3.5) : n.tier === 'T3' ? (all ? 3 : 5) : (all ? 4 : 7)}"/>${window.mapGhim && ttn(n) >= 2 ? mapGhim(n, sx(P(n).x), sy(P(n).y), all, here) : ''}${ttn(n) === 1 ? `<text class="q" x="${sx(P(n).x) + 9}" y="${sy(P(n).y) + 4}">?</text>` : ''}${nho ? '' : `<text x="${sx(P(n).x) + 10}" y="${sy(P(n).y) + 3}">${esc(n.ten.length > 16 ? n.ten.slice(0, 15) + '…' : n.ten)}</text>`}</g>`; });
    el.innerHTML = `<div class="scrim"></div><div class="bd"><svg viewBox="0 0 400 400">${h}</svg><div class="bt"><button data-t="1">${all ? 'Xem gần' : 'Toàn cảnh'}</button>${window.SM && SM.DEBUG ? `<button data-m="1">${SM.moHet() ? 'Sương mù: tắt' : 'Sương mù: bật'}</button>` : ''}</div><button class="dong" aria-label="Đóng">✕</button></div><div class="tin u-giay" hidden></div>`;
    el.classList.add('mo'); el.querySelector('.scrim').onclick = B.dong; el.querySelector('.dong').onclick = B.dong; el.querySelector('[data-t]').onclick = () => { S.mapAll = !S.mapAll; B.ve(); }; const dm = el.querySelector('[data-m]'); if (dm) dm.onclick = () => { SM.moHet(!SM.moHet()); B.ve(); };
    el.querySelectorAll('.node').forEach(g => g.onclick = () => { U.st.bdSel = g.dataset.id; B.ve(); });
    const sel = U.st.bdSel && NODE[U.st.bdSel]; if (sel) {
      const t = el.querySelector('.tin'), km = ADJ[S.node] && ADJ[S.node][sel.id], here = sel.id === S.node; t.hidden = false;
      t.innerHTML = `<b>${esc(sel.ten)}</b><span class="m">${esc(sel.loai || (sel.tier === 'VY' ? 'Vùng yêu thú' : ''))}${sel.tier === 'VY' ? ' · bậc ' + sel.bac + ' · nên từ nấc ' + sel.nac_khuyen_nghi : ''}</span>` +
        (window.SHU ? SHU.tom(sel.id) : (sel.the_luc || []).length ? `<span class="m">${sel.the_luc.slice(0, 3).map(k => esc(FACT(k))).join(', ') + (sel.the_luc.length > 3 ? '…' : '')}</span>` : '') +
        (here ? '<span class="m"><b>Bạn đang ở đây.</b></span>' : km ? `<span class="m">Đường đi: ${km} km · ${chuDuong(window.DG ? DG.kmDi(S.node, sel.id) : km)}${sel.tier === 'VY' ? ' · <b style="color:#a02a2a">nguy hiểm</b>' : ''}</span><button class="u-btn son" data-go="${sel.id}">Đi tới đây</button>` : '<span class="m">Không có đường đi thẳng từ chỗ bạn. Hãy đi qua nơi kề bên.</span>');
      if (window.SM && SM.tt(sel.id) < 2) t.innerHTML = `<b>${esc(sel.ten)}</b><span class="m">Nghe đồn — chưa rõ đường tới đó. Hãy đi tới nơi kề bên hoặc hỏi thăm thêm.</span>`;
      const g = t.querySelector('[data-go]'); if (g) g.onclick = () => U.di(g.dataset.go);
    }
  };
  addEventListener('keydown', e => { /* mũi tên trong khung bản đồ không cần */ });
})();
