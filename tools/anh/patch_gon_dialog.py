"""Gọn hộp thoại NPC (game/vn-dialog.js): nhóm lựa chọn, chi phí xuống dòng nhỏ, Rời đi cố định + Esc, hộp không chặn HUD. Bản trước: backup/ban-truoc-screen-js/vn-dialog_truoc_gon.js"""
import sys
def rep(s, a, b, cnt=1):
    assert a in s, a[:90]
    return s.replace(a, b, cnt)
p = r'D:\Code\Game\game\vn-dialog.js'; s = open(p, encoding='utf8').read()
s = rep(s, "  .vnd-choices .opt.primary{text-align:center}", """  .vnd-choices .opt.primary{text-align:center}
  .vnd.pass{background:transparent;pointer-events:none}.vnd.pass .vnd-in{pointer-events:auto}
  .vnd-in{position:relative}
  .vclose{position:absolute;top:8px;right:10px;min-height:0;padding:3px 12px;z-index:2}
  .vh{grid-column:1/-1;font-size:12px;letter-spacing:.14em;color:var(--mute);margin:8px 0 0;padding-bottom:2px;border-bottom:1px solid var(--line)}
  .vh:first-child{margin-top:0}
  .vmeta{display:block;font-size:11px;color:var(--mute);margin-top:2px;font-weight:400}""")
s = rep(s, "let lastKey = '', timer = null, res = null, infoOpen = false, lockedOpen = false, npage = 0, nkey = '';", "let lastKey = '', timer = null, res = null, infoOpen = false, lockedOpen = false, badOpen = false, npage = 0, nkey = '', curEsc = null;")
a = s.index("  function box(o) {"); b = s.index("  const key = (k, o) =>")
newbox = r'''  function box(o) {      // o: { name, color, ini, fig, text, choices:[{label, meta, on, cls, disabled, note} | {head}], key, pass, close:{label,on}, esc }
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
'''
s = s[:a] + newbox + s[b:]
s = rep(s, "if (res && res.for === talkFor) { const o = Object.assign({ text: res.text, choices: [{ label: 'Tiếp tục', cls: 'primary', on: () => { res = null; render(); } }] }, base);",
        "if (res && res.for === talkFor) { const go = () => { res = null; render(); }; const o = Object.assign({ text: res.text, esc: go, pass: true, choices: [{ label: 'Tiếp tục', cls: 'primary', on: go }] }, base);")
a = s.index("    if (!choices.length) {\n      const isDis"); b = s.index("    const o = Object.assign({ text, choices }, base); o.key = key('k'")
newv = r'''    const leave = () => { talkFor = null; talkSub = null; infoOpen = false; lockedOpen = false; badOpen = false; res = null; render(); };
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
        const vis = mn.verbs.filter(v => lockedOpen || !isDis(v)), by = g => vis.filter(v => (GRP[v.id] || 'chat') === g);
        for (const g of ['chat', 'trade']) { const L = by(g); if (L.length) { choices.push({ head: GN[g] }); L.forEach(v => choices.push(mk(v))); } }
        const bad = by('bad'); if (bad.length) { if (badOpen) { choices.push({ head: GN.bad }); bad.forEach(v => choices.push(mk(v))); } else choices.push({ label: `${GN.bad} (${bad.length}) ▸`, cls: 'ghost', on: () => { badOpen = true; render(); } }); }
        if (nLocked) choices.push({ label: lockedOpen ? 'Ẩn việc chưa làm được' : `Việc chưa làm được (${nLocked})`, cls: 'ghost', on: () => { lockedOpen = !lockedOpen; render(); } });
      }
      choices.push({ label: infoOpen ? '← Quay lại' : 'Xem thông tin', cls: 'ghost', on: () => { infoOpen = !infoOpen; render(); } });
    }
'''
s = s[:a] + newv + s[b:]
s = rep(s, "const o = Object.assign({ text, choices }, base); o.key = key('k'", "const o = Object.assign({ text, choices, pass: true, close: { label: 'Rời đi', on: leave } }, base); o.key = key('k'")
open(p, 'w', encoding='utf8').write(s); print('ok')
