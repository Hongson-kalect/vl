// HỘP THOẠI KIỂU VISUAL NOVEL (cơ chế, chưa làm đẹp): thay các hộp chữ giữa màn hình bằng một hộp ở đáy màn hình, nằm trên cảnh bản đồ.
// Có: tên người nói + chân dung giữ chỗ (chữ cái, màu theo loại NPC), chữ hiện dần (bấm vào chữ để hiện hết), nút lựa chọn.
// Dùng cho: nói chuyện/tương tác NPC (có kết quả sau mỗi lựa chọn), chuyện xảy ra (S.pending), thông báo (qua ngày/đột phá), đi đường, kết thúc.
// Chỉ bật khi chế độ toàn màn hình (SCREEN.vnOn()). Móc: các hàm showTalk/showPending/showNotice/showTravel/showEnd trong index.html gọi VND.show(kind, arg) trước.
(function (root) {
  let lastKey = '', timer = null, res = null, infoOpen = false, lockedOpen = false, badOpen = false, moreOpen = false, topic = null, lastTalk = null, npage = 0, nkey = '', curEsc = null;
  const CSS = `
  .vnd{position:fixed;inset:0;z-index:30;display:flex;align-items:flex-end;background:rgba(0,0,0,.28)}
  body.vn .vnd{inset:auto;left:var(--sx,0px);top:var(--sy,0px);width:var(--sw,100vw);height:var(--sh,100vh)}
  .vnd-in{width:calc(100% - 16px);margin:0 auto 8px;display:flex;gap:14px;background:var(--panel);border:1px solid var(--accent);border-radius:16px;padding:14px 16px;box-shadow:0 -6px 24px rgba(0,0,0,.45);max-height:calc(var(--sh,100vh) * .6)}
  .vnd-port{flex:none;width:92px;height:124px;border-radius:12px 12px 6px 6px;border:2px solid rgba(0,0,0,.35);color:#fff;font:700 44px/124px system-ui;text-align:center;align-self:flex-end}
  .vnd-main{flex:1;min-width:0;display:flex;flex-direction:column;overflow:auto}
  .vnd-name{align-self:flex-start;background:var(--accent);color:var(--accent-ink);border-radius:8px;padding:1px 12px;font-weight:700;margin-bottom:6px}
  .vnd-text{white-space:pre-wrap;font-size:16px;line-height:1.6;min-height:56px;cursor:pointer}
  .vnd-choices{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px;margin-top:10px}
  .vnd-choices .opt{margin:0;padding:9px 12px;text-align:left}
  .vnd-choices .opt.primary{text-align:center}
  .vnd.pass{background:transparent;pointer-events:none}.vnd.pass .vnd-in{pointer-events:auto}
  .vnd-in{position:relative}
  .vclose{position:absolute;top:8px;right:10px;min-height:0;padding:3px 12px;z-index:2}
  .vh{grid-column:1/-1;font-size:12px;letter-spacing:.14em;color:var(--mute);margin:8px 0 0;padding-bottom:2px;border-bottom:1px solid var(--line)}
  .vh:first-child{margin-top:0}
  .vmeta{display:block;font-size:11px;color:var(--mute);margin-top:2px;font-weight:400}
  @media (max-width:560px){.vnd-port{display:none}}
  .vntitle{position:fixed;inset:0;background:#14110e url(art/bg_world.png) center/cover;display:flex;flex-direction:column;align-items:center;padding-top:9vh}
  .vntitle:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(20,17,14,.15),rgba(20,17,14,.7))}
  .vntitle .ttl{position:relative;text-align:center;color:#f4ecd8;text-shadow:0 2px 8px rgba(0,0,0,.7)}
  .vntitle h1{font-size:clamp(34px,7vw,72px);letter-spacing:.08em;margin:0}
  .vntitle p{margin:8px 16px 0;font-size:clamp(13px,2vw,18px);opacity:.9}`;
  let cssDone = false;
  function css() { if (cssDone) return; cssDone = true; const s = document.createElement('style'); s.id = 'vnd-css'; s.textContent = CSS; document.head.appendChild(s); }
  const tierOf = id => (MAPDATA.TIERS[MAPDATA.tierOf(W, id)] || { color: '#8b8579', name: '' });

  function box(o) {      // o: { name, color, ini, fig, text, choices:[{label, meta, on, cls, disabled, note} | {head}], key, pass, close:{label,on}, esc }
    css(); const m = $('modal'); curEsc = o.esc || (o.close && o.close.on) || null;
    const chs = o.choices.map((c, i) => c.head ? `<div class="vh">${esc(c.head)}</div>` : `<button class="opt ${c.cls || ''}" data-vc="${i}" ${c.disabled ? 'disabled' : ''}>${esc(c.label)}${c.meta ? `<span class="vmeta">${esc(c.meta)}</span>` : ''}${c.note ? `<div class="why">${esc(c.note)}</div>` : ''}</button>`).join('');
    m.innerHTML = `<div class="vnd${o.pass ? ' pass' : ''}"><div class="vnd-in">${o.close ? `<button class="vclose" data-vclose="1" title="Esc">✕ ${esc(o.close.label)}</button>` : ''}${o.fig ? `<div class="vnd-port vnd-fig" style="background:${o.color || '#555'}"><img src="${esc(o.fig)}" alt=""></div>` : o.ini ? `<div class="vnd-port" style="background:${o.color || '#555'}">${esc(o.ini)}</div>` : ''}<div class="vnd-main">${o.name ? `<div class="vnd-name">${esc(o.name)}</div>` : ''}<div class="vnd-text" id="vndText"></div><div class="vnd-choices" id="vndCh" style="visibility:hidden">${chs}</div></div></div></div>`;
    m.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => o.choices[+b.dataset.vc].on());
    const cb = m.querySelector('[data-vclose]'); if (cb) cb.onclick = o.close.on;
    const el = $('vndText'), ch = $('vndCh'), full = () => { clearInterval(timer); el.textContent = o.text; ch.style.visibility = 'visible'; };
    clearInterval(timer);
    if (o.key === lastKey) { full(); return true; }
    lastKey = o.key; const t0 = performance.now(); el.textContent = ''; timer = setInterval(() => { const i = Math.floor((performance.now() - t0) / 8); el.textContent = o.text.slice(0, i); if (i >= o.text.length) { clearInterval(timer); ch.style.visibility = 'visible'; } }, 16);
    m.querySelector('.vnd-in').onclick = e => { if (!e.target.closest('button')) full(); };
    return true;
  }
  if (typeof document !== 'undefined') document.addEventListener('keydown', e => { if (e.key === 'Escape' && curEsc && document.querySelector('#modal .vnd')) { e.preventDefault(); curEsc(); } });
  const key = (k, o) => k + '|' + (o.name || '') + '|' + o.text.length + '|' + o.text.slice(0, 48);

  function pending() { const p = S.pending, o = { name: 'Có chuyện xảy ra', text: p.text, choices: p.options.map(x => ({ label: x.label, on: () => pend(x.id) })) }; o.key = key('p', o); return box(o); }
  function travel(to) {
    const m = S.main, tr = E.travelInfo(S, to), t = S.t == null ? 6 : S.t, from = m.loc || 'nha', fh = E.fmtH, ck = E.fmtClock;
    const walkWhy = t + tr.h > 24 ? 'không đủ giờ trong ngày' : null, rideWhy = t + tr.rideH > 24 ? 'không đủ giờ trong ngày' : m.gold < tr.cost ? 'thiếu ' + tr.cost + ' bạc' : null;
    const o = { text: `Đến ${LNAME(to)}, từ ${LNAME(from)} khoảng ${tr.d.toFixed(1)} km. Bây giờ ${ck(t)}.`, choices: [
      { label: `Đi bộ — ${fh(tr.h)}, tới lúc ${ck(t + tr.h)}`, cls: 'primary', disabled: !!walkWhy, note: walkWhy, on: () => doTravel(to, false) },
      { label: `Xe ngựa — ${fh(tr.rideH)}, ${tr.cost} bạc, tới lúc ${ck(t + tr.rideH)}`, disabled: !!rideWhy, note: rideWhy, on: () => doTravel(to, true) },
      { label: 'Thôi, ở lại đây', cls: 'ghost', on: () => { travelFor = null; render(); } }] };
    o.key = key('t', o); return box(o);
  }
  function noticeDlg() {
    const n = notice, pages = [];
    let first = n.title + (n.sum ? '\nCả ngày: ' + n.sum : '') + (n.table ? '\n' + n.table.map(r => r[0] + ': ' + r[1]).join('\n') : ''); pages.push(first);
    const L = n.lines.map(l => (l.kind === 'world' ? '! ' : '• ') + l.t); for (let i = 0; i < L.length; i += 3) pages.push(L.slice(i, i + 3).join('\n'));
    const k = n.title + '|' + n.lines.length; if (k !== nkey) { nkey = k; npage = 0; } const last = npage >= pages.length - 1;
    const o = { name: 'Thông báo', text: pages[Math.min(npage, pages.length - 1)], choices: [last ? { label: 'Tiếp tục', cls: 'primary', on: () => { notice = null; render(); } } : { label: 'Tiếp ▶', cls: 'primary', on: () => { npage++; render(); } }] };
    o.key = key('n' + npage, o); return box(o);
  }
  /* ---------- lời dẫn lần đầu (ván mới): một hộp ngắn rồi mới mở HUD ---------- */
  const introPending = () => !!(root.SCREEN && SCREEN.vnOn() && S && S.main && !S.main.introDone && S.day === 1 && (S.t == null || S.t <= W.day.wake + 0.0001) && !S.ended);
  function intro() {
    const o0 = W.origins[S.main.origin], rk = W.realms[S.main.rk].name;
    const o = { name: 'Sáng đầu tiên', text: `Trời vừa hửng sáng ở Thanh Hà Thành. Bạn là ${o0.name}, cảnh giới ${rk}, trong người có ${Math.round(S.main.gold)} bạc.\n\nViệc đầu tiên: bấm một nơi trên bản đồ để đi tới đó. Ở mỗi nơi có người để trò chuyện và việc để làm, mỗi việc tốn thời gian trong ngày.\n\nThành nhỏ này có những kẻ mạnh hơn bạn nhiều. Đi chậm mà chắc.`,
      choices: [{ label: 'Bắt đầu', cls: 'primary', on: () => { S.main.introDone = true; persist(); render(); } }, { label: 'Xem cách chơi', cls: 'ghost', on: () => showHelp() }] };
    o.key = key('intro', o); return box(o);
  }
  function end() {
    const e = S.ended, o = { name: 'Kết cục', text: e.title + '\n\n' + e.desc, choices: [{ label: 'Ván mới', cls: 'primary', on: () => { S = null; clearSaved(); render(); } }, { label: `↶ Nghịch chuyển (còn ${S.rewind ? S.rewind.left : 0})`, on: () => { rewindOpen = true; render(); } }] };
    o.key = key('e', o); return box(o);
  }

  /* ---------- kết quả sau một hành động: tiêu hao + thu được + diễn biến ---------- */
  let lastRes = null;
  const BADUP = { 'Bị để ý': 1, 'Nợ': 1 };
  function capture(i) {      // i: { label, d0, t0, mind0, body0, snap0 } chụp trước hành động; gọi ngay sau khi engine xử lý xong
    const m = S.main, tNow = S.t == null ? 6 : S.t, cost = [], gain = [], f1 = v => sg(Math.round(v * 10) / 10);
    if (S.day > i.d0) cost.push('qua đêm'); else if (tNow - i.t0 > 0.01) cost.push(E.fmtH(tNow - i.t0));
    const dm = E.mindNow(m) - i.mind0, db = E.bodyNow(m) - i.body0;
    if (Math.abs(dm) >= 0.5) (dm < 0 ? cost : gain).push('tâm lực ' + f1(dm)); if (Math.abs(db) >= 0.5) (db < 0 ? cost : gain).push('thể lực ' + f1(db));
    for (const x of diffList(i.snap0, snapStats())) { const bad = BADUP[x[0]] || x[2] ? x[1] > 0 : x[1] < 0; (bad ? cost : gain).push(x[0] + ' ' + f1(x[1])); }
    const rp = S.report, lines = ((rp && rp.lines) || []).filter(l => l.kind !== 'flavor' && l.kind !== 'upkeep').map(l => l.t);
    lastRes = { label: i.label, cost, gain, lines };
    if (notice && /^Có chuyện đáng chú ý/.test(notice.title)) notice = null;      // thông báo chỉ lặp lại kết quả
  }
  const resText = (r, withLabel) => (withLabel ? 'Đã làm: ' + r.label + '\n' : '') + (r.cost.length ? 'Tiêu hao: ' + r.cost.join(' · ') + '\n' : '') + (r.gain.length ? 'Thu được: ' + r.gain.join(' · ') + '\n' : '') + (r.lines.length ? '\n' + r.lines.join('\n') : '');
  function resultDlg() { const o = { name: 'Kết quả', text: resText(lastRes, true).trim() || 'Xong.', choices: [{ label: 'Tiếp tục', cls: 'primary', on: () => { lastRes = null; render(); } }] }; o.key = key('res', o); return box(o); }

  /* ---------- nói chuyện / tương tác NPC ---------- */
  function talk() {
    const mn = E.interactMenu(S, talkFor); if (!mn) { talkFor = null; $('modal').innerHTML = ''; return true; }
    const I = mn.info, n = S.npcs[talkFor], T = tierOf(talkFor), nm = I.name, ini = Array.from(nm.replace(/\(.*\)/, '').trim().split(' ').pop())[0] || '?', seen = (S.main.seen || {})[talkFor], fh = E.fmtH;
    if (lastTalk !== talkFor) { lastTalk = talkFor; topic = null; moreOpen = false; badOpen = false; lockedOpen = false; infoOpen = false; }
    const base = { name: nm, color: T.color, ini, fig: root.FIGURES && root.FIGURES[talkFor] ? root.FIGURES[talkFor].f : null };
    if (res && res.for === talkFor) { const go = () => { res = null; render(); }; const o = Object.assign({ text: res.text, esc: go, pass: true, choices: [{ label: 'Tiếp tục', cls: 'primary', on: go }] }, base); o.key = key('r', o); return box(o); }
    const fac = I.lv >= 1 ? W.factions.find(f => f.id === n.fac).name : 'chưa rõ thế lực', realmT = seen ? W.realms[seen.rk].name : 'chưa rõ cảnh giới';
    const mood = I.aff >= 60 ? 'rất thân thiết với bạn' : I.aff >= 25 ? 'thân thiện với bạn' : I.aff <= -25 ? 'có địch ý với bạn' : 'còn xa lạ với bạn';
    let text;
    if (infoOpen) {
      text = `${nm} — ${fac} · ${realmT}\nHảo cảm ${I.aff} · Tin tưởng ${I.trust} · Sợ bạn ${I.fear}` + (I.lv >= 2 ? ` · Đạo tâm ${I.dao}` : '');
      if (I.mem.length) text += '\nHọ còn nhớ: ' + I.mem.map(x => 'ngày ' + x.d + ' ' + x.k).join('; ');
      if (I.prefs.length) text += '\nSở thích bạn đã thấy: ' + I.prefs.map(([k, v]) => E.itemName(k) + (v > 0 ? ' (thích)' : v < 0 ? ' (ghét)' : '')).join(', ');
      text += I.chest ? (I.chest.full ? `\nRương đồ: ${I.chest.gold} bạc, ` + (Object.entries(I.chest.items).map(([k, v]) => E.itemName(k) + ' ×' + v).join(', ') || 'không có vật phẩm') : `\nNhà họ ${I.chest.vague}.`) : '';
    } else {
      text = `${nm} (${fac}, ${realmT}) ${mood}.`; if (I.need) text += `\nHọ đang cần: ${I.need}`; if (I.secret) text += `\nBí mật bạn biết: ${I.secret}`;
    }
    const choices = [];
    if (talkSub && !infoOpen) {
      const v = mn.verbs.find(x => x.id === talkSub);
      if (v && v.sub) { text = `${nm}: ${v.label}`; v.sub.forEach(x => choices.push({ label: x.label, disabled: !!x.why, note: x.why, on: () => { talkSub = null; act(v.act, x.arg); after(); } })); choices.push({ label: '← Quay lại', cls: 'ghost', on: () => { talkSub = null; render(); } }); }
    }
    const leave = () => { talkFor = null; talkSub = null; infoOpen = false; lockedOpen = false; badOpen = false; moreOpen = false; topic = null; lastTalk = null; res = null; render(); };
    if (!choices.length) {
      // gom lựa chọn thành 3 nhóm; chi phí / giờ / rủi ro đi xuống dòng nhỏ dưới tên nút, không nhét vào tên
      const GRP = { phiem: 'chat', bimat: 'chat', ket_giao: 'chat', ket_nghia: 'chat', bai_su: 'chat', ket_duyen: 'chat', hoc_thay: 'chat', titthi: 'chat', mua_ban: 'trade', tang: 'trade', ban_tin: 'trade', xin: 'trade', giup_viec: 'trade', dieu_tra: 'trade', che: 'bad', trom: 'bad', tancong: 'bad' };
      const GN = { chat: 'Trò chuyện', trade: 'Giao dịch', bad: 'Hành vi xấu' };
      const isDis = v => !v.sub && !!v.why, nLocked = mn.verbs.filter(isDis).length;
      const mk = v => {
        const hasSub = !!v.sub, dis = !hasSub && !!v.why, mm = v.label.match(/^(.*?)\s*\(([^()]*)\)\s*$/), lab = mm ? mm[1] : v.label, meta = [mm ? mm[2] : '', v.h ? fh(v.h) : '', v.risk === 2 ? 'sinh tử' : v.risk ? 'rủi ro' : ''].filter(Boolean).join(' · ');
        return { label: lab, meta, disabled: dis, note: dis ? v.why : '', cls: v.risk ? 'ghost' : '', on: () => {
          if (hasSub) { talkSub = v.id; render(); return; }
          if (v.risk === 2 && !confirm('Ra tay sinh tử với ' + nm + '? Thua là chết, thắng có thể kéo theo thù hận của người thân và thế lực của họ.')) return;
          if (v.risk === 3 && !confirm('Chế giễu làm họ ngã lòng nhưng cũng dễ khiến họ nổi giận ra tay, mất thiện cảm và để lại tiếng xấu. Vẫn làm?')) return;
          if (v.risk === 1 && !confirm('Trộm cắp có thể bị bắt quả tang, mất thiện cảm và bị đánh. Vẫn làm?')) return;
          talkSub = null; act(v.act, v.arg); after();
        } };
      };
      if (!infoOpen) {
        // loại NPC quyết định độ dày của menu: vãng lai / giao dịch = 3-4 việc chính + "Thêm"; quan trọng / boss = chọn chủ đề trước rồi mới ra việc cụ thể
        const tier = MAPDATA.tierOf(W, talkFor), MAIN = { vanglai: ['phiem', 'tang', 'xin', 'mua_ban'], giaodich: ['mua_ban', 'phiem', 'tang', 'ban_tin'] }[tier];
        const vis = mn.verbs.filter(v => lockedOpen || !isDis(v)), by = g => vis.filter(v => (GRP[v.id] || 'chat') === g);
        const groups = list => { for (const g of list) { const L = by(g); if (!L.length) continue; if (g === 'bad' && MAIN && !badOpen) { choices.push({ label: `${GN.bad} (${L.length}) ▸`, cls: 'ghost', on: () => { badOpen = true; render(); } }); continue; } if (list.length > 1) choices.push({ head: GN[g] }); L.forEach(v => choices.push(mk(v))); } };
        if (MAIN && !moreOpen) {
          const picks = MAIN.map(id => vis.find(v => v.id === id)).filter(Boolean); picks.forEach(v => choices.push(mk(v)));
          const rest = vis.length - picks.length; if (rest > 0) choices.push({ label: `Thêm (${rest}) ▸`, cls: 'ghost', on: () => { moreOpen = true; render(); } });
        } else if (!MAIN && !topic) {
          for (const g of ['chat', 'trade', 'bad']) { const n_ = by(g).length; if (n_) choices.push({ label: `${GN[g]} (${n_}) ▸`, cls: g === 'bad' ? 'ghost' : '', on: () => { topic = g; render(); } }); }
        } else {
          groups(MAIN ? ['chat', 'trade', 'bad'] : [topic]);
          if (MAIN) choices.push({ label: 'Ít hơn ▴', cls: 'ghost', on: () => { moreOpen = false; badOpen = false; render(); } }); else choices.push({ label: '← Chọn chủ đề khác', cls: 'ghost', on: () => { topic = null; render(); } });
          if (nLocked) choices.push({ label: lockedOpen ? 'Ẩn việc chưa làm được' : `Việc chưa làm được (${nLocked})`, cls: 'ghost', on: () => { lockedOpen = !lockedOpen; render(); } });
        }
      }
      choices.push({ label: infoOpen ? '← Quay lại' : 'Xem thông tin', cls: 'ghost', on: () => { infoOpen = !infoOpen; render(); } });
    }
    const o = Object.assign({ text, choices, pass: true, close: { label: 'Rời đi', on: leave } }, base); o.key = key('k' + (talkSub || '') + (infoOpen ? 'i' : ''), o); return box(o);
  }
  function after() {      // sau một lựa chọn tương tác: hiện kết quả như lời dẫn rồi mới về menu
    if (!talkFor) return; const rp = S.report, lines = ((rp && rp.lines) || []).filter(l => l.kind !== 'flavor').map(l => l.t);
    res = { for: talkFor, text: (lastRes ? resText(lastRes, false).trim() : lines.join('\n')) || 'Xong.' }; lastRes = null;
    if (notice && /^Có chuyện đáng chú ý/.test(notice.title)) notice = null;      // thông báo chỉ lặp lại kết quả vừa hiện
    render();
  }

  /* ---------- màn bắt đầu: menu -> chọn xuất thân (độ khó) -> chi tiết -> bắt đầu ---------- */
  let st = { step: 'menu', origin: null, plan: 0 };
  function startScreen() {
    if (!root.SCREEN || !SCREEN.vnOn()) return false;
    css(); const saved = loadSaved(), ok = saved && saved.S && !saved.S.ended;
    $('app').innerHTML = `<div class="vntitle"><div class="ttl"><h1>Thanh Hà Thành</h1><p>Mô phỏng nhân sinh thời võ lâm</p></div></div>`;
    const back = { label: '← Quay lại', cls: 'ghost', on: () => { st.step = st.step === 'detail' ? 'origin' : 'menu'; renderStart(); } };
    let o;
    if (st.step === 'origin') {
      o = { name: 'Xuất thân', text: 'Bạn là ai? Xuất thân cũng quyết định độ khó của ván.', choices: Object.entries(W.origins).map(([id, x]) => ({ label: `${x.name} — ${x.diff}`, note: x.desc, on: () => { st.origin = id; st.step = 'detail'; renderStart(); } })).concat([back]) };
    } else if (st.step === 'detail') {
      const x = W.origins[st.origin], pl = W.planList[st.plan % W.planList.length];
      const text = `${x.name} — độ khó ${x.diff}
${x.desc}
${W.realms[x.rk].name}${x.rk < W.cap ? ' (' + E.SUBN[x.sub || 0] + ')' : ''} · ${x.gold} bạc · ${W.weaponTypes[x.wt]}
Công pháp: ${x.skills.map(k => W.skills[k].name).join(', ')}

Hướng đi mặc định của mô phỏng: ${pl.name} — ${pl.desc}`;
      o = { name: 'Xuất thân', text, choices: [{ label: 'Bắt đầu', cls: 'primary', on: () => { st.step = 'menu'; start(st.origin, pl.id); } }, { label: 'Đổi hướng mô phỏng ▶', cls: 'ghost', on: () => { st.plan = (st.plan + 1) % W.planList.length; renderStart(); } }, back] };
    } else {
      const ch = [];
      if (ok) ch.push({ label: `Tiếp tục — ngày ${saved.S.day}, ${W.origins[saved.S.main.origin].name}`, cls: 'primary', on: () => { S = saved.S; slots = saved.slots || []; if (!S.rewind) S.rewind = { left: W.origins[S.main.origin].rewinds != null ? W.origins[S.main.origin].rewinds : 3, used: 0 }; lastSim = null; flash = ''; tab = 'today'; render(); } });
      ch.push({ label: 'Ván mới', cls: ok ? '' : 'primary', on: () => { st.step = 'origin'; renderStart(); } }, { label: 'Cách chơi', cls: 'ghost', on: () => showHelp() });
      o = { name: 'Thanh Hà Thành', text: 'Thành nhỏ trong vùng núi. Người mạnh nhất thành là huyện lệnh bát phẩm; ngoài núi có sơn tặc do trại chủ bát phẩm cầm đầu. Trả bạc để nhìn trước tương lai, rồi sống thật trong hiện tại.', choices: ch };
    }
    o.key = key('s' + st.step + st.plan, o); box(o); return true;
  }
  function show(kind, arg) {
    if (!root.SCREEN || !SCREEN.vnOn() || !S) return false;
    return { pending, travel: () => travel(arg), notice: noticeDlg, end, talk, result: resultDlg, intro }[kind]();
  }
  function ask(o) { const d = { name: o.name || 'Xác nhận', text: o.text, choices: o.choices }; d.key = 'ask' + Date.now(); lastKey = ''; return box(d); }      // hộp hỏi trong khung (không dùng confirm của trình duyệt)
  root.VND = { show, start: startScreen, capture, ask, introPending, resultPending: () => !!lastRes };
})(typeof window !== 'undefined' ? window : globalThis);
