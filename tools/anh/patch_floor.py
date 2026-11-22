"""Một lần: chỗ đứng hợp lý + cỡ nhỏ dần theo chiều sâu cho hình NPC trong cảnh bên trong (map-data.js FLOOR, map-ui.js place())."""
import os, shutil, re
G = 'D:/Code/Game/game'; B = 'D:/Code/Game/backup/ban-truoc-screen-js'
for f, n in (('map-data.js', 'map-data_truoc_floor.js'), ('map-ui.js', 'map-ui_truoc_floor.js')):
    if not os.path.exists(f'{B}/{n}'): shutil.copy(f'{G}/{f}', f'{B}/{n}')

# ---- map-data.js: vùng sàn từng cảnh ----
s = open(f'{G}/map-data.js', encoding='utf-8').read()
a = "  function tierOf(W, id)"
assert s.count(a) == 1
floor = """  // VÙNG SÀN từng cảnh bên trong (toạ độ % khung cảnh): y0 = mép xa (gần đường chân trời của sàn), y1 = mép gần; xa = [x trái, x phải] ở mép xa, xb = ở mép gần (hẹp dần về phía xa theo phối cảnh).
  // NPC đứng trong vùng này; càng xa (y nhỏ) hình càng nhỏ, hình gần che hình xa.
  const FLOOR_DEFAULT = { y0: 72, y1: 95, xa: [22, 78], xb: [8, 92] };
  const FLOOR = {
    nha: { y0: 68, y1: 95, xa: [14, 86], xb: [8, 92] }, cho: { y0: 62, y1: 95, xa: [40, 60], xb: [16, 86] }, tuu_lau: { y0: 68, y1: 95, xa: [34, 66], xb: [10, 90] },
    y_quan: { y0: 70, y1: 95, xa: [10, 58], xb: [6, 66] }, vo_quan: { y0: 64, y1: 95, xa: [24, 76], xb: [6, 94] }, lo_ren: { y0: 74, y1: 95, xa: [22, 60], xb: [10, 88] },
    nha_mon: { y0: 72, y1: 95, xa: [20, 80], xb: [8, 92] }, trieu_phu: { y0: 72, y1: 95, xa: [18, 82], xb: [6, 94] }, mieu: { y0: 78, y1: 96, xa: [16, 84], xb: [8, 92] },
    cong_thanh: { y0: 62, y1: 96, xa: [34, 66], xb: [14, 86] }, rung: { y0: 72, y1: 96, xa: [26, 74], xb: [8, 92] }, mo: { y0: 72, y1: 96, xa: [32, 68], xb: [10, 90] }, trai: { y0: 74, y1: 96, xa: [24, 76], xb: [8, 92] }
  };
"""
s = s.replace(a, floor + a, 1)
a2 = "root.MAPDATA = { INNER, MAPS, TIERS, tierOf, unlocked, touch };"
assert s.count(a2) == 1
s = s.replace(a2, "root.MAPDATA = { INNER, MAPS, TIERS, tierOf, unlocked, touch, FLOOR, FLOOR_DEFAULT };")
open(f'{G}/map-data.js', 'w', encoding='utf-8').write(s)

# ---- map-ui.js: xếp theo vùng sàn ----
m = open(f'{G}/map-ui.js', encoding='utf-8').read()
i = m.index("    const per = shown.length > 5"); j = m.index("    }).join('');", i) + len("    }).join('');")
new = r"""    const rowsN = shown.length <= 3 ? 1 : shown.length <= 7 ? 2 : 3, F = (D.FLOOR && D.FLOOR[here]) || D.FLOOR_DEFAULT, sorted = shown.slice().sort(), rowsArr = Array.from({ length: rowsN }, () => []);
    sorted.forEach((id, i) => rowsArr[i % rowsN].push(id));      // hàng 0 = xa; ổn định theo id nên vị trí không nhảy khi vẽ lại
    const spots = {}; rowsArr.forEach((arr, r) => {
      const t = rowsN === 1 ? 0.6 : 0.12 + 0.83 * r / (rowsN - 1), y = F.y0 + (F.y1 - F.y0) * t, xa = F.xa[0] + (F.xb[0] - F.xa[0]) * t, xb = F.xa[1] + (F.xb[1] - F.xa[1]) * t;
      arr.forEach((id, k) => { spots[id] = { x: xa + (xb - xa) * (k + 0.5) / arr.length, y, t }; });
    });
    const toks = shown.map(id => {
      const n = S.npcs[id], t = T[D.tierOf(C.W, id)], sp = spots[id], x = sp.x, y = sp.y;
      const nm = n.name.replace(/\(.*\)/, '').trim(), ini = Array.from(nm.split(' ').pop())[0] || '?';
      const fg = root.FIGURES && root.FIGURES[id], lk = C.W.npcLook && C.W.npcLook[id], role = lk && C.W.roleNames ? C.W.roleNames[lk.role] : '';
      if (fg) {      // hình đứng: cỡ nhỏ dần về phía xa (phối cảnh) x hệ số vai; hình gần đè lên hình xa
        const fh = ((0.2 + 0.14 * sp.t) * (fg.sc || 1) * (fg.h / 0.9)).toFixed(3);
        return `<button class="tok fig" data-mtalk="${id}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--fh:${fh};z-index:${Math.round(y)}" title="${C.esc(t.name + ' — ' + n.name + (role ? ' (' + role + ')' : ''))}"><img class="figimg" src="${C.esc(fg.f)}" alt=""><span class="fgl" style="border-bottom:3px solid ${t.color}">${C.esc(nm)}${role ? '<small>' + C.esc(role) + '</small>' : ''}</span></button>`;
      }
      return `<button class="tok" data-mtalk="${id}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;z-index:${Math.round(y)}" title="${C.esc(t.name + ' — ' + n.name)}"><i style="background:${t.color}">${C.esc(ini)}</i><span>${C.esc(nm)}</span></button>`;
    }).join('');"""
m = m[:i] + new + m[j:]
open(f'{G}/map-ui.js', 'w', encoding='utf-8').write(m); print('ok')
