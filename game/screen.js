// CƠ CHẾ MÀN HÌNH MỘT TRANG (giai đoạn 1, chưa làm đẹp): thanh HUD trong khung bản đồ + ngăn kéo (drawer) mở ngay trên màn hình.
// Ngăn kéo: actions (nút Hành động), people (người ở khu vực), char (hồ sơ nhân vật), book (Sổ thiên cơ), sim (UI mô phỏng: cấu hình -> xem từng cảnh -> kết quả/phần thưởng).
// Dùng lại hàm dựng HTML và xử lý sẵn có của index.html (actRow, charHtml, knownBookHtml, simTabHtml...), chỉ thêm lớp mở/đóng và dựng cảnh mô phỏng.
// Móc vào index.html: MAPUI.init({ hud }), render() { SCREEN.adjustPanes, SCREEN.html }, bindAll() { SCREEN.bind }, nút chạy mô phỏng { SCREEN.simStart }.
(function (root) {
  let drawer = null, simMode = 'cfg', simStep = 0;      // simMode: cfg (chọn hướng) | play (xem từng cảnh) | result (kết quả + phần thưởng)
  const TITLES = { actions: '⚔ Hành động', people: '👥 Người ở khu vực này', char: '👤 Hồ sơ nhân vật', book: '📖 Sổ thiên cơ', sim: '🔮 Mô phỏng', menu: '☰ Menu', market: '📈 Thị trường', world: '🏯 Thế giới', rel: '🤝 Quan hệ', log: '📜 Nhật ký' };
  const CSS = `
  .hud{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line);background:var(--panel2,transparent)}
  .hud .st{font-size:12px;color:var(--mute);margin-right:auto;display:flex;flex-wrap:wrap;gap:4px 10px}
  .hud .st b{color:inherit}
  .hud button{min-height:0;padding:5px 10px}
  .hud button .n{display:inline-block;min-width:16px;margin-left:4px;padding:0 4px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-size:11px;text-align:center}
  .hud button.on{border-color:var(--accent)}
  .drw{position:fixed;top:0;right:0;bottom:0;width:min(560px,100vw);z-index:20;background:var(--panel);border-left:1px solid var(--line);box-shadow:-6px 0 18px rgba(0,0,0,.35);overflow:auto;padding:0 12px 80px}
  .drw .dh{position:sticky;top:0;z-index:2;background:var(--panel);display:flex;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);margin-bottom:8px}
  .drw .dh b{margin-right:auto;font-size:16px}
  .prow{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
  .prow .av{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px;border:2px solid rgba(0,0,0,.3)}
  .prow .pi{flex:1;min-width:0} .prow .pi .nm{font-weight:600}
  .pgrid{display:flex;flex-wrap:wrap;gap:10px}
  .pcard{position:relative;width:84px;height:112px;padding:0;overflow:hidden;border:3px solid var(--line);border-radius:6px;background:#e9dfc6}
  .pcard img{width:100%;height:100%;object-fit:cover;object-position:50% 10%;display:block;pointer-events:none}
  .pcard i{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font:700 30px system-ui;color:#fff;font-style:normal}
  .pcard .paff{position:absolute;left:0;top:0;z-index:1;min-width:26px;padding:1px 6px;font:700 12px/18px system-ui;background:rgba(40,32,22,.85);color:#f1e6cb;border-bottom-right-radius:6px}
  .pcard .paff.good{background:#3b6a34;color:#fff}.pcard .paff.bad{background:#a02a2a;color:#fff}
  .pcard:hover{border-color:var(--accent)!important;transform:translateY(-2px)}
  .pdet{display:flex;gap:14px;margin-top:10px;align-items:flex-start}.pdet .pimg{flex:none;width:150px;height:210px;border:3px solid var(--line);border-radius:6px;overflow:hidden;background:#e9dfc6}.pdet .pimg img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}.pdet .ptx{flex:1;min-width:0}
  .simscene{border:1px solid var(--line);border-radius:12px;padding:14px;margin:8px 0;min-height:120px;background:var(--panel2,transparent)}
  .simscene.imp{border-color:var(--accent)}
  .simscene .when{font-size:12px;color:var(--mute);margin-bottom:6px}
  .simscene .tx{font-size:16px;line-height:1.5}
  .simprog{height:5px;border-radius:3px;background:var(--line);overflow:hidden;margin:6px 0}
  .simprog i{display:block;height:100%;background:var(--accent)}
  .simnav{display:flex;gap:6px;flex-wrap:wrap}.simnav .grow{flex:1}
  .simlog{max-height:none}.simline{padding:8px 4px;border-bottom:1px dashed var(--line)}.simline .when{font-size:12px;color:var(--mute);margin-bottom:2px}.simline .tx{font-size:16px;line-height:1.55}.simline.imp .tx{font-weight:700}#simcur{border-bottom-color:var(--accent)}
  body.vn{padding-bottom:0;overflow:hidden;background:#14110e}
  body.vn #chat,body.vn .navM{display:none!important}
  #vn{position:fixed;inset:0;display:flex;flex-direction:column;background:#14110e}
  #vn .mapcard{flex:1;min-height:0;display:flex;flex-direction:column;border:0;border-radius:0;margin:0;background:#14110e;overflow:hidden}
  #vn .mapscene{flex:none;margin:0 auto}
  #vn .mapnav,#vn .mapleg,#vn [data-mbig]{display:none}
  #vn .mapbar{padding:4px 10px}
  .hudtop .top{position:static;box-shadow:none;border:0;padding:4px 10px;background:transparent}
  body.vn .tip,body.vn .tipb{display:none!important}
  :root{--sx:0px;--sy:0px;--sw:100vw;--sh:100vh}
  body.vn .drw{left:calc(var(--sx) + var(--sw) - max(calc(var(--sw) * .54), min(var(--sw), 420px)));top:var(--sy);right:auto;bottom:auto;width:max(calc(var(--sw) * .54), min(var(--sw), 420px));height:var(--sh);box-shadow:-6px 0 14px rgba(0,0,0,.35)}
  body.vn .modal{inset:auto;left:var(--sx);top:var(--sy);width:var(--sw);height:var(--sh);padding:10px}
  body.vn .toast{top:calc(var(--sy) + 8px)}
  body.vn .modal .box{max-height:calc(var(--sh) - 24px)}
  /* hàng nút HUD: chuyển vào góc trên trái của khung bản đồ, chỉ còn icon + số báo */
  #vn .hud{position:fixed;left:calc(var(--sx) + 8px);top:calc(var(--sy) + 8px);z-index:6;background:transparent;border:0;padding:0;gap:8px;flex-wrap:nowrap}
  #vn .hud .lb{display:none}
  #vn .hud button{position:relative;padding:0;border:0;background:transparent;min-width:0}
  #vn .hud button .ic{width:42px;height:42px;margin:0;border-radius:10px;box-shadow:0 0 0 1px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.4)}
  #vn .hud button.on .ic{box-shadow:0 0 0 2px var(--accent),0 2px 6px rgba(0,0,0,.4)}
  #vn .hud button .n{position:absolute;top:-6px;right:-6px;margin:0;min-width:18px;font-size:11px;line-height:18px;box-shadow:0 0 0 1px rgba(0,0,0,.4)}
  #vn .hud button:hover .ic{transform:translateY(-1px)}
  .hud button .ic,.drw .dh .ic{width:32px;height:32px;border-radius:8px;object-fit:cover;vertical-align:middle;margin-right:6px;background:#e9dfc6;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
  .hud button{display:inline-flex;align-items:center}
  .drw .dh b{display:flex;align-items:center}
  .toast{position:fixed;top:92px;left:50%;transform:translateX(-50%);z-index:19;max-width:min(92vw,640px);background:var(--panel);border:1px solid var(--accent);border-radius:10px;padding:8px 14px;box-shadow:var(--shadow);pointer-events:none}
  .menuitem{display:block;width:100%;text-align:left;margin:6px 0;padding:12px 14px}
  .vst{display:inline-flex;align-items:center;gap:5px;font-size:13px;margin-right:14px;color:var(--ink);white-space:nowrap}
  .vst .lbl{font-size:11px;color:var(--mute)} .vst .mini{width:64px;height:7px;flex:none}
  .vst.bad{color:var(--bad)} .vst.warn{color:var(--warn)} .vst.good{color:var(--good)}
  .statbox{border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:8px 0 12px;background:var(--panel2,transparent)}
  .srow{display:flex;align-items:center;gap:10px;margin:5px 0}.srow .lbl{width:68px;flex:none;font-size:13px;color:var(--mute)}.srow .mini{flex:1;width:auto;height:10px}.srow b{min-width:52px;text-align:right}
  .pcard{width:92px;height:124px}
  .pcard .pcap{position:absolute;left:0;right:0;bottom:0;padding:16px 3px 3px;background:linear-gradient(transparent,rgba(30,22,12,.9));color:#fff;text-align:center;line-height:1.15;font-size:12px;pointer-events:none}
  .pcard .pcap b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pcard .pcap small{display:block;font-size:10px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
  let cssDone = false;
  function ensureCss() { if (cssDone) return; cssDone = true; const s = document.createElement('style'); s.id = 'screen-css'; s.textContent = CSS; document.head.appendChild(s); }

  const ICON = { actions: 'hanh_dong', people: 'nguoi', char: 'ho_so', book: 'so_thien_co', sim: 'mo_phong', menu: 'menu', market: 'cho', world: 'the_gioi', rel: 'quan_he', log: 'nhat_ky' };
  const ACTI = { luyen_cong: 'tu_luyen', tu_hoc: 'tu_luyen', tham_ngo: 'tu_luyen', quen_cong_phap: 'tu_luyen', thinh_giao: 'tu_luyen', dieu_tuc: 'nghi', qua_dem: 'nghi', dot_pha: 'dot_pha', dung_dan: 'dan', cam_vu_khi: 'vu_khi', noi_chuyen: 'quan_he',
    lam_thue: 'lam_viec', ho_tong: 'lam_viec', buon_hang: 'lam_viec', giup_viec: 'lam_viec', mua_dan: 'mua_ban', mua_bi_tich: 'mua_ban', ghe_cho: 'mua_ban', thu_thach: 'vo', hoc_vo: 'vo', ti_thi: 'vo', day_vo: 'vo',
    tap_kich_trai: 'trai', quy_phuc: 'trai', hoc_cong_trai: 'trai', tham_trai: 'trai', phu_y: 'y', tri_benh: 'y', ket_duyen: 'y', tho_ren: 'ren', ren_vu_khi: 'ren', khach_lo_ren: 'ren', doi_loai: 'ren', dao_mo: 'mo', san_thu: 'san',
    xin_an: 'mieu', cai_bang: 'mieu', tim_kho: 'mieu', hoi_lo: 'quan', tham_nha_mon: 'quan', nhap_nha_mon: 'quan', tuan_tra: 'quan', canh_bao: 'quan', vach_tran: 'quan', quyen_gop: 'quan',
    nghe_ngong: 'tin', ban_tin: 'tin', dieu_tra: 'tin', gap_go: 'tin', vay_bac: 'tin', tra_no: 'tin', ket_giao: 'quan_he', ket_nghia: 'quan_he', bai_su: 'quan_he', hoc_thay: 'quan_he', du_yen: 'yen', roi_thanh: 'cong' };
  const aic = id => `<img class="aic" src="art/icon/${ACTI[id] || 'vo'}.png" alt="" onerror="this.remove()">`;
  const ico = id => ICON[id] ? `<img class="ic" src="art/icon/${ICON[id]}.png" alt="" onerror="this.remove()">` : '';
  const here = () => S.main.loc || 'nha';
  function preload() {      // tải trước icon, ảnh cảnh, ảnh bản đồ, hình đứng NPC (rải đều để không giật) -> hết cảnh ô trống lần mở đầu
    if (preload.done || !root.MAPDATA) return; preload.done = true; const u = new Set();
    Object.values(ICON).forEach(i => u.add(`art/icon/${i}.png`)); Object.values(ACTI).forEach(i => u.add(`art/icon/${i}.png`));
    Object.values(MAPDATA.INNER || {}).forEach(x => u.add(x)); Object.values(MAPDATA.MAPS || {}).forEach(m => m.bg && u.add(m.bg)); Object.values(root.FIGURES || {}).forEach(f => f && f.f && u.add(f.f));
    [...u].forEach((x, i) => setTimeout(() => { const im = new Image(); im.src = x; }, 40 * i));
  }
  if (typeof window !== 'undefined') setTimeout(preload, 400);
  function actionList() {      // việc làm được ở nơi đang đứng (cùng luật lọc với thẻ "Việc ở đây" của tab Hôm nay)
    const all = E.listActions(S), h = here();
    const items = all.filter(it => !it.rest && it.loc === h && !E.A[it.id].npcArg && it.id !== 'noi_chuyen' && it.id !== 'dung_dan'), groups = {};
    for (const it of items) (groups[it.id] = groups[it.id] || { id: it.id, base: E.A[it.id].name, items: [] }).items.push(it);
    const G = Object.values(groups).map(g => { if (g.items.length > 8) { const ok = g.items.filter(i => !i.why); g = Object.assign({}, g, { items: ok.length ? ok : g.items.slice(0, 1) }); } return g; });
    return { all, rest: all.filter(it => it.rest), G };
  }
  const peopleIds = () => E.peopleHere(S);
  const knownNow = () => Object.values(S.main.known || {}).filter(v => (v.st || 'now') === 'now').length;

  const vnOn = () => { try { return localStorage.getItem('ui_vn') !== '0'; } catch (e) { return true; } };
  function setVn(v) { try { localStorage.setItem('ui_vn', v ? '1' : '0'); } catch (e) {} drawer = null; render(); }
  function hud() {
    ensureCss(); if (!S || S.ended) return ''; if (root.VND && VND.introPending && VND.introPending()) return '';      // lời dẫn lần đầu: chưa hiện nút nào
    const m = S.main, tNow = S.t == null ? 6 : S.t, L = actionList(), nAct = L.G.filter(g => g.items.some(i => !i.why)).length, nP = peopleIds().length, left = W.maxSimsPerDay - m.simsToday, vn = vnOn();
    const b = (id, label, n) => `<button class="sm ${drawer === id ? 'on' : ''}" data-drawer="${id}" title="${esc(label.replace(/^\S+\s/, ''))}">${ico(id)}<span class="lb">${label}</span>${n != null ? `<span class="n">${n}</span>` : ''}</button>`;
    const top = '', bookOn = !vn || S.day > 1 || knownNow() > 0 || tNow > W.day.wake + 0.01, simOn = !vn || S.day > 1 || tNow > W.day.wake + 0.01;      // Sổ thiên cơ và Mô phỏng chỉ hiện khi đã bắt đầu chơi (làm một việc hoặc qua ngày)
    const st = vn ? '<span style="margin-right:auto"></span>' : `<span class="st"><span>Ngày <b>${S.day}</b> · <b>${E.fmtClock(tNow)}</b></span><span>${esc(LNAME(here()))}</span><span>Bạc <b>${Math.round(m.gold)}</b></span><span>HP <b>${Math.round(m.hp)}</b></span></span>`;
    return `${top}<div class="hud">${st}${b('actions', '⚔ Hành động', nAct)}${b('people', '👥 Người ở đây', nP)}${b('char', '👤 Hồ sơ')}${bookOn ? b('book', '📖 Sổ thiên cơ', knownNow()) : ''}${simOn ? b('sim', '🔮 Mô phỏng', left) : ''}${b('menu', '☰ Menu')}${vn ? '' : '<button class="sm" data-vnact="vnon">⛶ Toàn màn hình</button>'}</div>`;
  }
  function statusHtml() {      // thanh trạng thái gọn (một hàng, nằm trong thanh bản đồ): ngày giờ, HP, bạc, và chỉ các cảnh báo; chi tiết khác ở Hồ sơ / Menu
    if (!S || S.ended) return ''; const m = S.main, st = E.mainStats(S), tNow = S.t == null ? 6 : S.t, ch = [];
    if (m.cond !== 'khoe') ch.push(`<span class="vst ${m.cond === 'benh' ? 'bad' : 'good'}">${esc(W.condNames[m.cond])}</span>`);
    if ((m.notice || 0) >= 20) ch.push(`<span class="vst ${m.notice >= 50 ? 'bad' : 'warn'}">Bị để ý ${Math.round(m.notice)}</span>`);
    if ((m.debt || 0) > 0) ch.push(`<span class="vst warn">Nợ ${m.debt}</span>`);
    if (m.hungry > 0) ch.push(`<span class="vst bad">Đói ${m.hungry} ngày</span>`);
    if (E.bodyNow(m) < E.bodyMax(m) * 0.2) ch.push('<span class="vst warn">Thể lực thấp</span>'); if (E.mindNow(m) < E.mindMax(m) * 0.2) ch.push('<span class="vst warn">Tâm lực thấp</span>');
    const hp = Math.min(100, m.hp / st.maxhp * 100);
    return `<span class="vst">Ngày <b>${S.day}</b> · <b>${E.fmtClock(tNow)}</b></span><span class="vst" title="HP ${Math.round(m.hp)}/${Math.round(st.maxhp)}"><span class="lbl">HP</span><span class="mini"><i style="width:${hp}%"></i></span><b>${Math.round(m.hp)}</b></span><span class="vst">Bạc <b>${Math.round(m.gold)}</b></span>${ch.join('')}`;
  }
  function statRows() {      // chỉ số chi tiết (trước đây nằm trên thanh trạng thái)
    const m = S.main, st = E.mainStats(S), dao = E.daoOf(m), bar = (lab, pct, txt, col) => `<div class="srow"><span class="lbl">${lab}</span><span class="mini"><i style="width:${Math.max(0, Math.min(100, pct))}%;${col ? 'background:' + col : ''}"></i></span><b>${txt}</b></div>`;
    return `<div class="statbox"><div class="srow"><span class="lbl">Cảnh giới</span><b style="text-align:left">${esc(realm(m.rk))}${m.rk < W.cap ? ' · ' + E.SUBN[m.sub || 0] : ''}</b></div><div class="srow"><span class="lbl">Lực chiến</span><b style="text-align:left">${E.battlePower(S)}</b></div>`
      + bar('HP', m.hp / st.maxhp * 100, `${Math.round(m.hp)}/${Math.round(st.maxhp)}`) + bar('Thể lực', E.bodyNow(m) / E.bodyMax(m) * 100, Math.round(E.bodyNow(m)), 'var(--warn)') + bar('Tâm lực', E.mindNow(m) / E.mindMax(m) * 100, Math.round(E.mindNow(m)), 'var(--info)') + bar('Đạo tâm', dao, Math.round(dao), dao < 30 ? 'var(--bad)' : 'var(--good)')
      + '</div>';
  }
  function vnHtml() {      // chế độ toàn màn hình: chỉ còn khung bản đồ (kèm HUD) + ngăn kéo + thông báo nhanh
    ensureCss();
    return `<div id="vn">${MAPUI.html(S)}${flash ? `<div class="toast">${esc(flash)}</div>` : ''}${html()}</div>`;
  }
  function fit() {      // co khung cảnh vừa phần còn lại của màn hình, giữ nguyên tỉ lệ ảnh
    const card = document.querySelector('#vn .mapcard'), sc = card && card.querySelector('.mapscene'); if (!sc) return;
    const ar = (sc.style.getPropertyValue('--ar') || '16/9').split('/').map(Number), r = (ar[0] || 16) / (ar[1] || 9);
    let used = 0; [...card.children].forEach(c => { if (c !== sc && c.offsetParent !== null) used += c.getBoundingClientRect().height; });
    const aw = card.clientWidth, ah = Math.max(160, card.clientHeight - used); let w = aw, h = w / r; if (h > ah) { h = ah; w = h * r; }
    sc.style.aspectRatio = 'auto'; sc.style.width = Math.floor(w) + 'px'; sc.style.height = Math.floor(h) + 'px';
    const r2 = sc.getBoundingClientRect(), rs = document.documentElement.style; rs.setProperty('--sx', Math.round(r2.left) + 'px'); rs.setProperty('--sy', Math.round(r2.top) + 'px'); rs.setProperty('--sw', Math.round(r2.width) + 'px'); rs.setProperty('--sh', Math.round(r2.height) + 'px');      // khung tương tác: mọi ngăn kéo, hộp thoại, thông báo nằm trong vùng này
  }

  /* ---------- các ngăn kéo ---------- */
  const clean = t => String(t).replace(/\s*\((làm được[^)]*|sang ngày mới)\)/g, '');      // bỏ chú thích hướng dẫn trong tên việc
  function whyShort(it, tNow) { return it.why || (!it.rest && tNow + it.h > 24 + 1e-6 ? 'Không đủ giờ' : null); }
  function rowOne(name, it, tNow) {     // một việc: tên + nút Làm (không chip tiêu hao, không gợi ý)
    const why = whyShort(it, tNow);
    return `<div class="act">${aic(it.id)}<span class="nm">${esc(clean(name))}</span>${it.qty ? '<input class="qty" type="number" min="1" value="1">' : ''}<button class="sm ${why ? '' : 'primary'}" data-act="${it.id}" ${why ? `disabled title="${esc(why)}"` : ''}>Làm</button></div>`;
  }
  function rowSel(g, tNow) {
    const cur = g.items.find(i => String(i.arg) === String(sel[g.id])) || g.items.find(i => !i.why) || g.items[0], why = whyShort(cur, tNow);
    const opts = g.items.map(i => `<option value="${esc(i.arg)}" ${i === cur ? 'selected' : ''}>${esc(i.name.slice(g.base.length + 3))}</option>`).join('');
    return `<div class="act">${aic(cur.id)}<span class="nm">${esc(clean(g.base))}</span><select data-sel="${g.id}">${opts}</select>${cur.qty ? '<input class="qty" type="number" min="1" value="1">' : ''}<button class="sm ${why ? '' : 'primary'}" data-act="${cur.id}" data-arg="${esc(cur.arg)}" ${why ? `disabled title="${esc(why)}"` : ''}>Làm</button></div>`;
  }
  function actionsPanel() {
    const tNow = S.t == null ? 6 : S.t, { rest, G } = actionList();
    let o = G.length ? '<div class="acts" style="padding:0">' + G.map(g => g.items[0].arg == null ? rowOne(g.base, g.items[0], tNow) : rowSel(g, tNow)).join('') + '</div>' : '<div class="small mute">Không có việc gì làm ở đây.</div>';
    if (rest.length) o += `<h3 style="margin:12px 0 4px">Nghỉ ngơi</h3><div class="acts" style="padding:0">` + rest.map(it => rowOne(it.name, it, tNow)).join('') + '</div>';
    return o;
  }
  let peopleSel = null;
  const TORD = ['boss', 'quantrong', 'giaodich', 'vanglai'], affCls = a => a >= 25 ? 'good' : a <= -25 ? 'bad' : '';
  function pcard(id) {      // thẻ ảnh: ♥ hảo cảm ở góc trái trên, tên + vai ở đáy thẻ (thiếu hình thì dùng chữ cái, không để thẻ trống)
    const n = S.npcs[id], T = MAPDATA.TIERS[MAPDATA.tierOf(W, id)], fg = window.FIGURES && window.FIGURES[id], aff = Math.round(n.aff), nm = n.name.replace(/\(.*\)/, '').trim(), ini = Array.from(nm.split(' ').pop())[0] || '?', lk = W.npcLook && W.npcLook[id], role = lk && W.roleNames ? W.roleNames[lk.role] : '';
    return `<button class="pcard" data-psel="${id}" title="${esc(n.name)} — hảo cảm ${aff}" style="border-color:${T.color}"><span class="paff ${affCls(aff)}">♥ ${aff}</span>${fg ? `<img src="${esc(fg.f)}" alt="">` : `<i style="background:${T.color}">${esc(ini)}</i>`}<span class="pcap"><b>${esc(nm)}</b>${role ? `<small>${esc(role)}</small>` : ''}</span></button>`;
  }
  function peopleDetail(id) {
    const n = S.npcs[id], m = S.main, T = MAPDATA.TIERS[MAPDATA.tierOf(W, id)], seen = (m.seen || {})[id], kin = m.rel && m.rel[id], aff = Math.round(n.aff), fg = window.FIGURES && window.FIGURES[id], lk = W.npcLook && W.npcLook[id], role = lk && W.roleNames ? W.roleNames[lk.role] : '';
    return `<button class="sm" data-psel="">← Danh sách</button>
      <div class="pdet"><div class="pimg" style="border-color:${T.color}">${fg ? `<img src="${esc(fg.f)}" alt="">` : ''}</div>
      <div class="ptx"><h3 style="margin:0 0 4px !important;border:0 !important">${esc(n.name)}</h3>${role ? `<div class="small mute">${esc(role)}</div>` : ''}
        <div style="margin:8px 0"><span class="chip">${esc(T.name)}</span> <span class="chip">${seen ? esc(W.realms[seen.rk].name) : 'chưa rõ cảnh giới'}</span>${kin ? ' <span class="chip good">' + esc(W.relTypes[kin].name) + '</span>' : ''}</div>
        <div class="small">Hảo cảm <b class="${affCls(aff)}">${aff}</b></div>
        <button class="primary" style="margin-top:12px;width:100%" data-talk="${id}">Tương tác</button></div></div>`;
  }
  function peoplePanel() {
    E.socEnsure(S); if (peopleSel && S.npcs[peopleSel]) return peopleDetail(peopleSel);
    const h = here(), ids = peopleIds(), loc = W.locations.find(l => l.id === h), ord = id => TORD.indexOf(MAPDATA.tierOf(W, id)) * 1000;
    const list = ids.slice().sort((a, b) => ord(a) - ord(b) || Math.abs(S.npcs[b].aff) - Math.abs(S.npcs[a].aff) || S.npcs[a].name.localeCompare(S.npcs[b].name, 'vi'));
    let o = `<div class="small mute" style="margin-bottom:8px">${esc(loc.name)}${loc.out ? ' (ngoài thành)' : ''}</div>` + (list.length ? `<div class="pgrid">${list.map(pcard).join('')}</div>` : '<div class="small mute">Không có ai quanh đây lúc này.</div>');
    const others = Object.values(S.npcs).filter(n => n.alive && W.routes[n.id] && !ids.includes(n.id) && (n.fac !== 'trai' || S.main.joined)).sort((a, b) => b.aff - a.aff);
    if (others.length) o += `<details style="margin-top:14px"><summary class="small mute">Người ở nơi khác (${others.length})</summary><div class="pgrid" style="margin-top:8px">${others.map(n => pcard(n.id)).join('')}</div></details>`;
    return o;
  }
  function charPanel() {
    const m = S.main, o = W.origins[m.origin];
    const head = `<div class="prow"><div class="av" style="background:#3a5a8a">${esc(Array.from(o.name)[0] || '?')}</div><div class="pi"><div class="nm">Nhân vật chính</div><div class="small mute"><span class="chip">${esc(o.name)}</span> <span class="chip">${esc(W.realms[m.rk].name)}</span> <span class="chip">Bạc ${Math.round(m.gold)}</span></div></div></div>`;
    return head + statRows() + stanceHtml() + charHtml() + packHtml();
  }
  function bookPanel() { return infoBoxHtml('event', 'Tin thế giới') + knownBookHtml(); }
  function menuPanel() { return [['market', 'Thị trường'], ['world', 'Thế giới'], ['rel', 'Quan hệ'], ['log', 'Nhật ký']].map(([d, l]) => `<button class="menuitem" data-drawer="${d}"><img class="mic" src="art/icon/${ICON[d]}.png" alt="" onerror="this.remove()">${l}</button>`).join('') + `<hr style="border:0;border-top:1px solid var(--line);margin:10px 0"><button class="menuitem" data-vnact="help">? Cách chơi</button><button class="menuitem" data-vnact="rew">↶ Nghịch chuyển (còn ${S.rewind ? S.rewind.left : 0})</button><button class="menuitem" data-vnact="new">✦ Ván mới</button><button class="menuitem" data-vnact="vnoff">🗂 Giao diện cũ (tab, thẻ chữ)</button>`; }

  /* ---------- mô phỏng: cấu hình -> chữ chạy dần (mới ở trên) -> Hoàn thành (ghi vào Sổ thiên cơ) -> kết quả/phần thưởng ---------- */
  let simShown = 0, simCur = 0, simTimer = null, simPause = 0, simBeforeSnap = null, simPending = null;
  const clone = o => JSON.parse(JSON.stringify(o === undefined ? null : o));
  function simBefore() { simBeforeSnap = S && S.main ? { known: clone(S.main.known), log: clone(S.main.simLog || []) } : null; }
  function simStart() {      // vừa chạy xong: gỡ tin MỚI khỏi sổ (chưa ghi) cho tới khi bấm Hoàn thành; chi phí (bạc, lượt, đạo tâm...) đã trả rồi
    if (drawer === 'sim' && lastSim && simBeforeSnap) {
      simPending = { known: S.main.known, log: S.main.simLog }; S.main.known = simBeforeSnap.known; S.main.simLog = simBeforeSnap.log;
      simMode = 'play'; simShown = 0; simCur = 0; simPause = 0;
    }
  }
  const simActive = () => !!simPending && simMode === 'play';
  function simCommit() { if (!simPending) return; S.main.known = simPending.known; S.main.simLog = simPending.log; simPending = null; saveSlot('Sau mô phỏng'); persist(); }
  function simCancel() { simPending = null; clearInterval(simTimer); lastSim = null; simMode = 'cfg'; flash = 'Đã hủy mô phỏng lần này. Kết quả không được ghi vào Sổ thiên cơ.'; persist(); }
  function askCancel(after) {
    VND.ask({ name: 'Hủy mô phỏng', text: 'Hủy mô phỏng lần này?\nKết quả sẽ bị xóa và không ghi vào Sổ thiên cơ. Chi phí đã trả không được hoàn lại.', choices: [
      { label: 'Hủy mô phỏng', cls: 'primary', on: () => { simCancel(); $('modal').innerHTML = ''; after(); } },
      { label: 'Tiếp tục xem', cls: 'ghost', on: () => { $('modal').innerHTML = ''; } }] });
  }
  function simLine(n, text, id) {
    const d = document.createElement('div'); d.className = 'simline' + (n.imp ? ' imp' : ''); if (id) d.id = id;
    d.innerHTML = `<div class="when">Ngày ${n.rel + 1} · ${n.h != null ? E.fmtClock(n.h) : ''}${n.loc ? ' · ' + esc(LNAME(n.loc)) : ''}</div><div class="tx"></div>`; d.querySelector('.tx').textContent = text; return d;
  }
  function simTicker() {
    clearInterval(simTimer); const log = document.getElementById('simlog'); if (!log || simMode !== 'play' || !lastSim) return;
    const notes = lastSim.notes; log.innerHTML = ''; for (let i = 0; i < simShown; i++) log.prepend(simLine(notes[i], notes[i].t));
    const done = document.getElementById('simDone'), finish = () => { clearInterval(simTimer); if (done) done.style.display = 'block'; };
    if (simShown >= notes.length) { finish(); return; }
    let last = performance.now(), acc = 0;
    simTimer = setInterval(() => {
      const now = performance.now(), dt = now - last; last = now; if (simMode !== 'play' || !document.getElementById('simlog')) { clearInterval(simTimer); return; }
      if (simShown >= notes.length) { finish(); return; }
      if (simPause > 0) { simPause -= dt; return; }
      const n = notes[simShown]; let el = document.getElementById('simcur'); if (!el) { el = simLine(n, '', 'simcur'); log.prepend(el); }
      acc += dt * 0.045; const add = Math.floor(acc); acc -= add; simCur = Math.min(n.t.length, simCur + add); el.querySelector('.tx').textContent = n.t.slice(0, simCur);
      if (simCur >= n.t.length) { el.removeAttribute('id'); simShown++; simCur = 0; simPause = 450; if (simShown >= notes.length) finish(); }
    }, 40);
    log.onclick = () => { const n = notes[simShown]; if (n) simCur = n.t.length; };      // bấm vào chữ để hiện hết dòng đang chạy
  }
  function simPanel() {
    if (simMode !== 'cfg' && !lastSim) simMode = 'cfg';
    if (simMode === 'cfg') { const ls = lastSim; lastSim = null; const h = simTabHtml(); lastSim = ls; return h + (ls ? `<div class="simnav" style="margin-top:10px"><button data-simstep="play0">▶ Xem lại cảnh lần vừa rồi</button><button data-simstep="result">Kết quả và phần thưởng</button></div>` : ''); }
    if (simMode === 'result') return `<div class="simnav" style="margin-bottom:8px"><button data-simstep="play0">▶ Xem lại cảnh</button><button data-simstep="cfg">⚙ Cấu hình mô phỏng</button></div>` + simResultHtml(lastSim);
    const r = lastSim, empty = !r.notes.length;
    return `<div class="small mute" style="margin-bottom:6px">Mô phỏng ${esc((W.planList.find(p => p.id === r.plan) || { name: r.plan }).name)}</div>
      <div id="simDone" style="display:${empty ? 'block' : 'none'};margin-bottom:10px"><button class="primary" style="width:100%" data-simstep="done">Hoàn thành mô phỏng</button></div>
      <div id="simlog" class="simlog">${empty ? '<div class="simline"><div class="tx">Không có sự kiện đáng kể, bạn chủ yếu luyện công.</div></div>' : ''}</div>`;
  }

  /* ---------- móc vào index.html ---------- */
  function html() {
    ensureCss(); if (!S || S.ended || !drawer) return '';
    const body = { actions: actionsPanel, people: peoplePanel, char: charPanel, book: bookPanel, sim: simPanel, menu: menuPanel, market: () => marketHtml(), world: () => worldHtml('info') + defHtml(), rel: () => worldHtml('rel'), log: () => logHtml() }[drawer]();
    return `<div class="drw" id="drawer"><div class="dh"><b>${ico(drawer)}${TITLES[drawer].replace(/^\S+\s/, ICON[drawer] ? '' : '$&')}</b><button class="sm" data-drawer="">✕ Đóng</button></div>${body}</div>`;
  }
  function adjustPanes(panes) { if (drawer === 'char') panes.char = ''; if (drawer === 'sim') panes.sim = ''; }   // tránh trùng id (btnSim, autoPot...) với ngăn kéo
  function bind() {
    document.querySelectorAll('[data-drawer]').forEach(b => b.onclick = () => {
      const d = b.dataset.drawer || null;
      if (drawer === 'sim' && simActive()) { askCancel(() => { drawer = (d && d !== 'sim') ? d : null; render(); }); return; }      // đang xem mô phỏng chưa hoàn thành: hỏi hủy
      if (d === 'people' && drawer !== 'people') peopleSel = null;
      drawer = (d && drawer === d) ? null : d; render();
    });
    document.querySelectorAll('[data-psel]').forEach(b => b.onclick = () => { peopleSel = b.dataset.psel || null; render(); });
    document.querySelectorAll('[data-simstep]').forEach(b => b.onclick = () => {
      const k = b.dataset.simstep;
      if (k === 'cfg') simMode = 'cfg'; else if (k === 'result') simMode = 'result'; else if (k === 'play0') { simMode = 'play'; simShown = 0; simCur = 0; simPause = 0; }
      else if (k === 'done') { simCommit(); simMode = 'result'; }
      render();
    });
    document.querySelectorAll('[data-vnact]').forEach(b => b.onclick = () => { const k = b.dataset.vnact; if (k === 'vnoff') setVn(false); else if (k === 'vnon') setVn(true);
      else if (k === 'help') showHelp(); else if (k === 'rew') { drawer = null; rewindOpen = true; render(); }
      else if (k === 'new') VND.ask({ name: 'Ván mới', text: 'Bỏ ván hiện tại và chọn xuất thân mới?', choices: [{ label: 'Bỏ ván, chơi mới', cls: 'primary', on: () => { $('modal').innerHTML = ''; drawer = null; S = null; clearSaved(); render(); } }, { label: 'Ở lại', cls: 'ghost', on: () => { $('modal').innerHTML = ''; } }] }); });
    if (vnOn()) { fit(); if (!root._screenFit) { root._screenFit = true; addEventListener('resize', () => { if (vnOn()) fit(); }); } }
    if (drawer === 'sim' && simMode === 'play') simTicker();
    if (!root._screenEsc) { root._screenEsc = true; document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer && !document.querySelector('.modal .box, .vnd')) { if (drawer === 'sim' && simActive()) askCancel(() => { drawer = null; render(); }); else { drawer = null; render(); } } }); }
  }
  root.SCREEN = { vnOn, vnHtml, hud, status: statusHtml, html, adjustPanes, bind, simStart, simBefore, open: d => { drawer = d; render(); }, state: () => ({ drawer, simMode, simStep }) };
})(typeof window !== 'undefined' ? window : globalThis);
