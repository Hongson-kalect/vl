"""UI game: (6) hình đứng NPC có bóng chân + hoà tông nền theo độ xa, (7) tải trước icon/cảnh/hình, (8) tương tác theo loại NPC (vãng lai / giao dịch: 3-4 lựa chọn chính + Thêm; quan trọng / boss: nhiều bước theo chủ đề),
(9) lời dẫn lần đầu + HUD mở dần. Bản trước: backup/ban-truoc-screen-js/*_truoc_67.* ; chạy lại sẽ báo lỗi vì đã áp."""
import shutil
G = r'D:\Code\Game\game'; BK = r'D:\Code\Game\backup\ban-truoc-screen-js'
for f, t in (('map-ui.js', 'map-ui_truoc_67.js'), ('screen.js', 'screen_truoc_67.js'), ('vn-dialog.js', 'vn-dialog_truoc_67.js'), ('index.html', 'index_truoc_67.html')): shutil.copy(f'{G}\\{f}', f'{BK}\\{t}')
def rep(s, a, b, cnt=1):
    assert a in s, a[:100]
    return s.replace(a, b, cnt)
def rw(f, fn):
    p = f'{G}\\{f}'; s = open(p, encoding='utf8').read(); open(p, 'w', encoding='utf8').write(fn(s))

# ---------------- map-ui.js: (6) bóng chân + hoà tông ----------------
def f_map(s):
    s = rep(s, "  .tok.fig .figimg{display:block;height:calc(100cqh * var(--fh,.45));width:auto;max-width:none;position:static;filter:drop-shadow(0 5px 4px rgba(0,0,0,.4));transition:transform .12s}",
"""  .tok.fig .fw{position:relative;display:block}
  .tok.fig .fsh{position:absolute;left:50%;bottom:-2.5%;width:80%;height:9%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(20,14,8,.6),rgba(20,14,8,.28) 45%,transparent 72%);pointer-events:none}
  .tok.fig .figimg{display:block;height:calc(100cqh * var(--fh,.45));width:auto;max-width:none;position:static;filter:sepia(.1) saturate(calc(.96 - var(--hz,0) * .16)) brightness(calc(.97 + var(--hz,0) * .05)) contrast(calc(.97 - var(--hz,0) * .06)) drop-shadow(0 3px 3px rgba(0,0,0,.28));transition:transform .12s}""")
    s = rep(s, "style=\"left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--fh:${fh};z-index:${Math.round(y)}\" title=\"${C.esc(t.name + ' — ' + n.name + (role ? ' (' + role + ')' : ''))}\"><img class=\"figimg\" src=\"${C.esc(fg.f)}\" alt=\"\">",
               "style=\"left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--fh:${fh};--hz:${(1 - sp.t).toFixed(2)};z-index:${Math.round(y)}\" title=\"${C.esc(t.name + ' — ' + n.name + (role ? ' (' + role + ')' : ''))}\"><span class=\"fw\"><i class=\"fsh\"></i><img class=\"figimg\" src=\"${C.esc(fg.f)}\" alt=\"\"></span>")
    return s
rw('map-ui.js', f_map)

# ---------------- screen.js: (7) preload, (9) HUD mở dần ----------------
def f_screen(s):
    s = rep(s, "  const here = () => S.main.loc || 'nha';", """  const here = () => S.main.loc || 'nha';
  function preload() {      // tải trước icon, ảnh cảnh, ảnh bản đồ, hình đứng NPC (rải đều để không giật) -> hết cảnh ô trống lần mở đầu
    if (preload.done || !root.MAPDATA) return; preload.done = true; const u = new Set();
    Object.values(ICON).forEach(i => u.add(`art/icon/${i}.png`)); Object.values(ACTI).forEach(i => u.add(`art/icon/${i}.png`));
    Object.values(MAPDATA.INNER || {}).forEach(x => u.add(x)); Object.values(MAPDATA.MAPS || {}).forEach(m => m.bg && u.add(m.bg)); Object.values(root.FIGURES || {}).forEach(f => f && f.f && u.add(f.f));
    [...u].forEach((x, i) => setTimeout(() => { const im = new Image(); im.src = x; }, 40 * i));
  }
  if (typeof window !== 'undefined') setTimeout(preload, 400);""")
    s = rep(s, "    ensureCss(); if (!S || S.ended) return '';\n    const m = S.main, tNow", "    ensureCss(); if (!S || S.ended) return ''; if (root.VND && VND.introPending && VND.introPending()) return '';      // lời dẫn lần đầu: chưa hiện nút nào\n    const m = S.main, tNow")
    s = rep(s, "${b('actions', '⚔ Hành động', nAct)}${b('people', '👥 Người ở đây', nP)}${b('char', '👤 Hồ sơ')}${b('book', '📖 Sổ thiên cơ', knownNow())}${b('sim', '🔮 Mô phỏng', left)}${b('menu', '☰ Menu')}",
               "${b('actions', '⚔ Hành động', nAct)}${b('people', '👥 Người ở đây', nP)}${b('char', '👤 Hồ sơ')}${bookOn ? b('book', '📖 Sổ thiên cơ', knownNow()) : ''}${simOn ? b('sim', '🔮 Mô phỏng', left) : ''}${b('menu', '☰ Menu')}")
    s = rep(s, "    const top = '';", "    const top = '', bookOn = !vn || S.day > 1 || knownNow() > 0 || tNow > W.day.wake + 0.01, simOn = !vn || S.day > 1 || tNow > W.day.wake + 0.01;      // Sổ thiên cơ và Mô phỏng chỉ hiện khi đã bắt đầu chơi (làm một việc hoặc qua ngày)")
    return s
rw('screen.js', f_screen)

# ---------------- vn-dialog.js: (8) tương tác theo loại, (9) lời dẫn ----------------
def f_vn(s):
    s = rep(s, "badOpen = false, npage = 0, nkey = '', curEsc = null;", "badOpen = false, moreOpen = false, topic = null, lastTalk = null, npage = 0, nkey = '', curEsc = null;")
    s = rep(s, "    const base = { name: nm, color: T.color,", "    if (lastTalk !== talkFor) { lastTalk = talkFor; topic = null; moreOpen = false; badOpen = false; lockedOpen = false; infoOpen = false; }\n    const base = { name: nm, color: T.color,")
    s = rep(s, "const leave = () => { talkFor = null; talkSub = null; infoOpen = false; lockedOpen = false; badOpen = false; res = null; render(); };", "const leave = () => { talkFor = null; talkSub = null; infoOpen = false; lockedOpen = false; badOpen = false; moreOpen = false; topic = null; lastTalk = null; res = null; render(); };")
    a = s.index("      if (!infoOpen) {\n        const vis = mn.verbs"); b = s.index("      choices.push({ label: infoOpen ? '← Quay lại' : 'Xem thông tin'")
    new = '''      if (!infoOpen) {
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
'''
    s = s[:a] + new + s[b:]
    # (9) lời dẫn lần đầu
    s = rep(s, "  function end() {", """  /* ---------- lời dẫn lần đầu (ván mới): một hộp ngắn rồi mới mở HUD ---------- */
  const introPending = () => !!(root.SCREEN && SCREEN.vnOn() && S && S.main && !S.main.introDone && S.day === 1 && (S.t == null || S.t <= W.day.wake + 0.0001) && !S.ended);
  function intro() {
    const o0 = W.origins[S.main.origin], rk = W.realms[S.main.rk].name;
    const o = { name: 'Sáng đầu tiên', text: `Trời vừa hửng sáng ở Thanh Hà Thành. Bạn là ${o0.name}, cảnh giới ${rk}, trong người có ${Math.round(S.main.gold)} bạc.\\n\\nViệc đầu tiên: bấm một nơi trên bản đồ để đi tới đó. Ở mỗi nơi có người để trò chuyện và việc để làm, mỗi việc tốn thời gian trong ngày.\\n\\nThành nhỏ này có những kẻ mạnh hơn bạn nhiều. Đi chậm mà chắc.`,
      choices: [{ label: 'Bắt đầu', cls: 'primary', on: () => { S.main.introDone = true; persist(); render(); } }, { label: 'Xem cách chơi', cls: 'ghost', on: () => showHelp() }] };
    o.key = key('intro', o); return box(o);
  }
  function end() {""")
    s = rep(s, "{ pending, travel: () => travel(arg), notice: noticeDlg, end, talk, result: resultDlg }[kind]();", "{ pending, travel: () => travel(arg), notice: noticeDlg, end, talk, result: resultDlg, intro }[kind]();")
    s = rep(s, "root.VND = { show, start: startScreen, capture, ask, resultPending: () => !!lastRes };", "root.VND = { show, start: startScreen, capture, ask, introPending, resultPending: () => !!lastRes };")
    return s
rw('vn-dialog.js', f_vn)

# ---------------- index.html: móc lời dẫn ----------------
def f_idx(s):
    return rep(s, "else if (S.pending) showPending(); else if (rewindOpen) showRewind();", "else if (S.pending) showPending(); else if (window.VND && VND.introPending()) VND.show('intro'); else if (rewindOpen) showRewind();")
rw('index.html', f_idx)
print('ok')
