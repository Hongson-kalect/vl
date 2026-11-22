"""Một lần: đổi giao diện mô phỏng (chữ chạy dần, mới ở trên, ẩn số cảnh/thanh tiến trình, bỏ qua/tới việc quan trọng, hỏi hủy khi đóng, chỉ ghi Sổ thiên cơ khi Hoàn thành). Áp lên game/screen.js, vn-dialog.js, index.html."""
import os, shutil
G = 'D:/Code/Game/game'; B = 'D:/Code/Game/backup/ban-truoc-screen-js'
for f, n in (('screen.js', 'screen_truoc_sim.js'), ('vn-dialog.js', 'vn-dialog_truoc_sim.js'), ('index.html', 'index_truoc_sim.html')):
    if not os.path.exists(f'{B}/{n}'): shutil.copy(f'{G}/{f}', f'{B}/{n}')
NL = chr(92) + 'n'


def edit(p, pairs):
    s = open(f'{G}/{p}', encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (p, s.count(a), a[:80]); s = s.replace(a, b, 1)
    open(f'{G}/{p}', 'w', encoding='utf-8').write(s)


edit('index.html', [("  if ($('btnSim')) $('btnSim').onclick = () => {\n", "  if ($('btnSim')) $('btnSim').onclick = () => {\n    if (window.SCREEN) SCREEN.simBefore();\n")])
edit('vn-dialog.js', [("root.VND = { show, start: startScreen, capture, resultPending: () => !!lastRes };", """function ask(o) { const d = { name: o.name || 'Xác nhận', text: o.text, choices: o.choices }; d.key = 'ask' + Date.now(); lastKey = ''; return box(d); }      // hộp hỏi trong khung (không dùng confirm của trình duyệt)
  root.VND = { show, start: startScreen, capture, ask, resultPending: () => !!lastRes };""")])

s = open(f'{G}/screen.js', encoding='utf-8').read()
i = s.index("  /* ---------- mô phỏng: cấu hình -> từng cảnh -> kết quả ---------- */"); j = s.index("  /* ---------- móc vào index.html ---------- */")
new = r'''  /* ---------- mô phỏng: cấu hình -> chữ chạy dần (mới ở trên) -> Hoàn thành (ghi vào Sổ thiên cơ) -> kết quả/phần thưởng ---------- */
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
    VND.ask({ name: 'Hủy mô phỏng', text: 'Hủy mô phỏng lần này?NLKết quả sẽ bị xóa và không ghi vào Sổ thiên cơ. Chi phí đã trả không được hoàn lại.', choices: [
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

'''.replace('NL', NL)
s = s[:i] + new + s[j:]


def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b, 1)


sub("""    document.querySelectorAll('[data-drawer]').forEach(b => b.onclick = () => { const d = b.dataset.drawer || null; drawer = (d && drawer === d) ? null : d; if (drawer === 'sim' && simMode === 'cfg' && false) simMode = 'cfg'; render(); });""", """    document.querySelectorAll('[data-drawer]').forEach(b => b.onclick = () => {
      const d = b.dataset.drawer || null;
      if (drawer === 'sim' && simActive()) { askCancel(() => { drawer = (d && d !== 'sim') ? d : null; render(); }); return; }      // đang xem mô phỏng chưa hoàn thành: hỏi hủy
      drawer = (d && drawer === d) ? null : d; render();
    });""")
a = s[s.index("    document.querySelectorAll('[data-simstep]').forEach(b => b.onclick = () => {"):s.index("    document.querySelectorAll('[data-vnact]')")]
s = s.replace(a, """    document.querySelectorAll('[data-simstep]').forEach(b => b.onclick = () => {
      const k = b.dataset.simstep;
      if (k === 'cfg') simMode = 'cfg'; else if (k === 'result') simMode = 'result'; else if (k === 'play0') { simMode = 'play'; simShown = 0; simCur = 0; simPause = 0; }
      else if (k === 'done') { simCommit(); simMode = 'result'; }
      render();
    });
""", 1)
sub("    if (!root._screenEsc) { root._screenEsc = true; document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer && !document.querySelector('.modal .box')) { drawer = null; render(); } }); }",
    "    if (drawer === 'sim' && simMode === 'play') simTicker();\n    if (!root._screenEsc) { root._screenEsc = true; document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer && !document.querySelector('.modal .box, .vnd')) { if (drawer === 'sim' && simActive()) askCancel(() => { drawer = null; render(); }); else { drawer = null; render(); } } }); }")
sub("root.SCREEN = { vnOn, vnHtml, hud, html, adjustPanes, bind, simStart,", "root.SCREEN = { vnOn, vnHtml, hud, html, adjustPanes, bind, simStart, simBefore,")
sub("  .simnav{display:flex;gap:6px;flex-wrap:wrap}.simnav .grow{flex:1}", "  .simnav{display:flex;gap:6px;flex-wrap:wrap}.simnav .grow{flex:1}\n  .simlog{max-height:none}.simline{padding:8px 4px;border-bottom:1px dashed var(--line)}.simline .when{font-size:12px;color:var(--mute);margin-bottom:2px}.simline .tx{font-size:16px;line-height:1.55}.simline.imp .tx{font-weight:700}#simcur{border-bottom-color:var(--accent)}")
open(f'{G}/screen.js', 'w', encoding='utf-8').write(s)
print('ok')
