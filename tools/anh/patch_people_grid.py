"""Một lần: (1) NPC trong cảnh không đè lên menu (khung cảnh là một stacking context); (2) ngăn Người ở đây = lưới ảnh ngang có wrap, hảo cảm ở góc trái, bấm vào mới hiện chi tiết."""
import os, shutil
G = 'D:/Code/Game/game'; B = 'D:/Code/Game/backup/ban-truoc-screen-js'
for f, n in (('screen.js', 'screen_truoc_luoi.js'), ('map-ui.js', 'map-ui_truoc_luoi.js')):
    if not os.path.exists(f'{B}/{n}'): shutil.copy(f'{G}/{f}', f'{B}/{n}')


def edit(p, pairs):
    s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (p, s.count(a), a[:80]); s = s.replace(a, b, 1)
    open(p, 'w', encoding='utf-8').write(s)


edit(f'{G}/map-ui.js', [("  .mapscene{container-type:size}", "  .mapscene{container-type:size;isolation:isolate;z-index:0}      /* stacking context riêng: z-index của NPC chỉ có nghĩa trong khung cảnh, không đè lên HUD/ngăn kéo/hộp thoại */")])

s = open(f'{G}/screen.js', encoding='utf-8').read()
i = s.index("  function peopleRow(id) {"); j = s.index("  function charPanel() {")
new = r'''  let peopleSel = null;
  const TORD = ['boss', 'quantrong', 'giaodich', 'vanglai'], affCls = a => a >= 25 ? 'good' : a <= -25 ? 'bad' : '';
  function pcard(id) {      // thẻ ảnh: hảo cảm ở góc trái trên
    const n = S.npcs[id], T = MAPDATA.TIERS[MAPDATA.tierOf(W, id)], fg = window.FIGURES && window.FIGURES[id], aff = Math.round(n.aff), nm = n.name.replace(/\(.*\)/, '').trim(), ini = Array.from(nm.split(' ').pop())[0] || '?';
    return `<button class="pcard" data-psel="${id}" title="${esc(n.name)}" style="border-color:${T.color}"><span class="paff ${affCls(aff)}">${aff}</span>${fg ? `<img src="${esc(fg.f)}" alt="">` : `<i style="background:${T.color}">${esc(ini)}</i>`}</button>`;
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
    const list = ids.slice().sort((a, b) => ord(a) - ord(b) || S.npcs[a].name.localeCompare(S.npcs[b].name, 'vi'));
    let o = `<div class="small mute" style="margin-bottom:8px">${esc(loc.name)}${loc.out ? ' (ngoài thành)' : ''}</div>` + (list.length ? `<div class="pgrid">${list.map(pcard).join('')}</div>` : '<div class="small mute">Không có ai quanh đây lúc này.</div>');
    const others = Object.values(S.npcs).filter(n => n.alive && W.routes[n.id] && !ids.includes(n.id) && (n.fac !== 'trai' || S.main.joined)).sort((a, b) => b.aff - a.aff);
    if (others.length) o += `<details style="margin-top:14px"><summary class="small mute">Người ở nơi khác (${others.length})</summary><div class="pgrid" style="margin-top:8px">${others.map(n => pcard(n.id)).join('')}</div></details>`;
    return o;
  }
'''
s = s[:i] + new + s[j:]


def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b, 1)


sub(".prow .pi{flex:1;min-width:0} .prow .pi .nm{font-weight:600}", """.prow .pi{flex:1;min-width:0} .prow .pi .nm{font-weight:600}
  .pgrid{display:flex;flex-wrap:wrap;gap:10px}
  .pcard{position:relative;width:84px;height:112px;padding:0;overflow:hidden;border:3px solid var(--line);border-radius:6px;background:#e9dfc6}
  .pcard img{width:100%;height:100%;object-fit:cover;object-position:50% 10%;display:block;pointer-events:none}
  .pcard i{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font:700 30px system-ui;color:#fff;font-style:normal}
  .pcard .paff{position:absolute;left:0;top:0;z-index:1;min-width:26px;padding:1px 6px;font:700 12px/18px system-ui;background:rgba(40,32,22,.85);color:#f1e6cb;border-bottom-right-radius:6px}
  .pcard .paff.good{background:#3b6a34;color:#fff}.pcard .paff.bad{background:#a02a2a;color:#fff}
  .pcard:hover{border-color:var(--accent)!important;transform:translateY(-2px)}
  .pdet{display:flex;gap:14px;margin-top:10px;align-items:flex-start}.pdet .pimg{flex:none;width:150px;height:210px;border:3px solid var(--line);border-radius:6px;overflow:hidden;background:#e9dfc6}.pdet .pimg img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}.pdet .ptx{flex:1;min-width:0}""")
# bind: chọn thẻ + mở lại ngăn người thì về danh sách
sub("      drawer = (d && drawer === d) ? null : d; render();\n    });", "      if (d === 'people' && drawer !== 'people') peopleSel = null;\n      drawer = (d && drawer === d) ? null : d; render();\n    });\n    document.querySelectorAll('[data-psel]').forEach(b => b.onclick = () => { peopleSel = b.dataset.psel || null; render(); });")
open(f'{G}/screen.js', 'w', encoding='utf-8').write(s); print('ok')
