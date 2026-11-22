"""Một lần: đưa hình đứng NPC vào game (map-ui.js token -> hình; screen.js avatar danh sách người; vn-dialog.js chân dung hộp thoại; index.html nạp figure-data.js) + thêm hệ số cỡ `sc` vào t115."""
import os, shutil
G = 'D:/Code/Game/game'; B = 'D:/Code/Game/backup/ban-truoc-screen-js'
for f, n in (('map-ui.js', 'map-ui_truoc_hinh.js'), ('screen.js', 'screen_truoc_hinh.js'), ('vn-dialog.js', 'vn-dialog_truoc_hinh.js'), ('index.html', 'index_truoc_hinh.html'), ('skin.css', 'skin_truoc_hinh.css')):
    if not os.path.exists(f'{B}/{n}'): shutil.copy(f'{G}/{f}', f'{B}/{n}')


def edit(p, pairs):
    s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (p, s.count(a), a[:80]); s = s.replace(a, b, 1)
    open(p, 'w', encoding='utf-8').write(s)


# --- t115: hệ số cỡ theo vai ---
edit('D:/Code/Game/tools/anh/t115_figures_cut.py', [
    ("CANVAS_H = 1152\n", "CANVAS_H = 1152\n# hệ số cỡ khi đặt lên cảnh (người đứng thẳng ~1.0): model vẽ mỗi người vừa khít khung nên người ngồi/ngồi xổm phải thu nhỏ lại\nSC = {'huyen_lenh': 0.74, 'y_su': 0.7, 'chuot': 0.58, 'vo_quan_chu': 0.92, 'boss': 1.1, 'ta_tap_hoa': 0.98, 'tho_ren': 0.98, 'hang_thit': 0.98, 'lao_ban_gao': 0.92, 'ba_lang': 0.9, 'cai_cai': 0.97, 'trieu_van_kim': 0.97,\n      'co_lan': 0.94, 'y_nu': 0.95, 'ba_sau': 0.93, 'lao_phuong': 0.95, 'tuu_lau': 0.97, 'de_tu': 1.0}\n"),
    ("'ar': round(im.width / im.height, 3), 'seed': sd}", "'ar': round(im.width / im.height, 3), 'sc': SC.get(nid, 1.0), 'seed': sd}")])
# --- index.html: nạp dữ liệu hình ---
edit(f'{G}/index.html', [('<script src="map-data.js"></script>', '<script src="figure-data.js"></script>\n<script src="map-data.js"></script>')])
# --- map-ui.js: token là hình đứng ---
edit(f'{G}/map-ui.js', [
    ("      return `<button class=\"tok\" data-mtalk=\"${id}\" style=\"left:${x}%;top:${y}%\" title=\"${C.esc(t.name + ' — ' + n.name)}\"><i style=\"background:${t.color}\">${C.esc(ini)}</i><span>${C.esc(nm)}</span></button>`;",
     """      const fg = root.FIGURES && root.FIGURES[id], lk = C.W.npcLook && C.W.npcLook[id], role = lk && C.W.roleNames ? C.W.roleNames[lk.role] : '';
      if (fg) {      // hình đứng vẽ riêng cho vai: cỡ theo hệ số sc, hàng sau nhỏ hơn một chút
        const fh = (0.5 * (fg.sc || 1) * (fg.h / 0.9) * (rowsN === 2 && r === 0 ? 0.86 : 1)).toFixed(3), z = rowsN === 2 ? (r ? 4 : 3) : 3;
        return `<button class="tok fig" data-mtalk="${id}" style="left:${x}%;top:${y}%;--fh:${fh};z-index:${z}" title="${C.esc(t.name + ' — ' + n.name + (role ? ' (' + role + ')' : ''))}"><img class="figimg" src="${C.esc(fg.f)}" alt=""><span class="fgl" style="border-bottom:3px solid ${t.color}">${C.esc(nm)}${role ? '<small>' + C.esc(role) + '</small>' : ''}</span></button>`;
      }
      return `<button class="tok" data-mtalk="${id}" style="left:${x}%;top:${y}%" title="${C.esc(t.name + ' — ' + n.name)}"><i style="background:${t.color}">${C.esc(ini)}</i><span>${C.esc(nm)}</span></button>`;"""),
    ("  .tok:hover:not(:disabled){border:0}", """  .tok:hover:not(:disabled){border:0}
  .mapscene{container-type:size}
  .tok.fig .figimg{display:block;height:calc(100cqh * var(--fh,.45));width:auto;max-width:none;position:static;filter:drop-shadow(0 5px 4px rgba(0,0,0,.4));transition:transform .12s}
  .tok.fig:hover .figimg{transform:translateY(-4px)}
  .tok.fig .fgl{display:flex;flex-direction:column;align-items:center;line-height:1.15;margin-top:2px;padding:1px 8px;background:rgba(255,253,248,.92);color:#2b2620;border-radius:4px;font-size:12px}
  .tok.fig .fgl small{font-size:10px;color:#7a6648}""")])
# --- screen.js: avatar là hình trong danh sách người ---
edit(f'{G}/screen.js', [("return `<div class=\"prow\"><div class=\"av\" style=\"background:${T.color}\">${esc(ini)}</div>",
     "const fg = window.FIGURES && window.FIGURES[id], lk = W.npcLook && W.npcLook[id], role = lk && W.roleNames ? W.roleNames[lk.role] : '';\n    return `<div class=\"prow\">${fg ? `<div class=\"av avf\" style=\"border-color:${T.color}\"><img src=\"${esc(fg.f)}\" alt=\"\"></div>` : `<div class=\"av\" style=\"background:${T.color}\">${esc(ini)}</div>`}"),
    ("<div class=\"nm\">${esc(n.name)}</div>\n      <div class=\"small mute\"><span class=\"chip\">${esc(T.name)}</span>", "<div class=\"nm\">${esc(n.name)}${role ? ` <span class=\"small mute\">· ${esc(role)}</span>` : ''}</div>\n      <div class=\"small mute\"><span class=\"chip\">${esc(T.name)}</span>")])
# --- vn-dialog.js: chân dung hộp thoại là hình ---
edit(f'{G}/vn-dialog.js', [("    m.innerHTML = `<div class=\"vnd\"><div class=\"vnd-in\">${o.ini ? `<div class=\"vnd-port\" style=\"background:${o.color || '#555'}\">${esc(o.ini)}</div>` : ''}",
     "    m.innerHTML = `<div class=\"vnd\"><div class=\"vnd-in\">${o.fig ? `<div class=\"vnd-port vnd-fig\" style=\"background:${o.color || '#555'}\"><img src=\"${esc(o.fig)}\" alt=\"\"></div>` : o.ini ? `<div class=\"vnd-port\" style=\"background:${o.color || '#555'}\">${esc(o.ini)}</div>` : ''}"),
    ("    const base = { name: nm, color: T.color, ini };", "    const base = { name: nm, color: T.color, ini, fig: root.FIGURES && root.FIGURES[talkFor] ? root.FIGURES[talkFor].f : null };")])
# --- CSS ---
with open(f'{G}/skin.css', 'a', encoding='utf-8') as f:
    f.write("""
/* hình đứng NPC làm chân dung */
.prow .av.avf { background:#e9dfc6; overflow:hidden; border:2px solid; width:48px; height:60px; border-radius:6px; flex:none; }
.prow .av.avf img { width:100%; height:100%; object-fit:cover; object-position:50% 12%; display:block; }
.vnd-port.vnd-fig { background:#e9dfc6; overflow:hidden; padding:0; width:110px; height:140px; }
.vnd-port.vnd-fig img { width:100%; height:100%; object-fit:cover; object-position:50% 8%; display:block; }
""")
print('ok')
