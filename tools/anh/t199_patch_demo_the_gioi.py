"""t199: một lần — vá demo.js cho thế giới 7 nước: (1) điều kiện quốc gia của sự kiện theo nước của khu đang đứng; (2) bản đồ: xem gần (theo vị trí) / toàn cảnh;
(3) tiêu đề bản đồ động; (4) chi tiết vùng yêu thú (nguyên liệu, cơ duyên, dấu hiệu). Chạy lại an toàn."""
P = r'D:\Code\Game\demo\demo.js'
s = open(P, encoding='utf8').read()
if 'mapAll' in s:
    print('đã vá'); raise SystemExit

def rep(old, new, count=1):
    global s
    assert old in s, old[:90]
    s = s.replace(old, new, count)

rep("if (k.quoc_gia && !k.quoc_gia.includes('dai_chu')) return false;", "if (k.quoc_gia && !k.quoc_gia.includes(n.quoc_gia || 'dai_chu')) return false;")

# bản đồ gần / toàn cảnh
a = s.index("function drawMap() {")
b = s.index("\n}\n", a) + 3   # chỉ thay đúng hàm drawMap (không đụng các hàm chèn trước drawHere)
old = s[a:b]
new = '''function drawMap() {
  const all = !!S.mapAll; const cur = NODE[S.node]; const nds0 = DATA.ban_do.nut;
  let x0, x1, y0, y1;
  if (all) { const xs = nds0.map(n => n.x), ys = nds0.map(n => n.y); x0 = Math.min(...xs) - 4; x1 = Math.max(...xs) + 4; y0 = Math.min(...ys) - 4; y1 = Math.max(...ys) + 4; }
  else { const R = 15; x0 = cur.x - R; x1 = cur.x + R; y0 = cur.y - R * 0.89; y1 = cur.y + R * 0.89; }
  const sx = x => 20 + (x - x0) / (x1 - x0) * 360, sy = y => 20 + (y - y0) / (y1 - y0) * 320; let h = '';
  const vis = n => n.x >= x0 - 1 && n.x <= x1 + 1 && n.y >= y0 - 1 && n.y <= y1 + 1;
  const nds = nds0.filter(vis);
  DATA.ban_do.canh.forEach(e => { const a = NODE[e.a], b = NODE[e.b]; if (!a || !b || !(vis(a) || vis(b))) return; const adj = (e.a === S.node || e.b === S.node); h += `<line class="edge${adj ? ' adj' : ''}" x1="${sx(a.x)}" y1="${sy(a.y)}" x2="${sx(b.x)}" y2="${sy(b.y)}"/>`; });
  nds.forEach(n => { if (n.tier === 'VY') h += `<circle class="vyr" cx="${sx(n.x)}" cy="${sy(n.y)}" r="${(n.r || 3) * 360 / (x1 - x0)}"/>`; });
  nds.forEach(n => { const here = n.id === S.node, adj = !!(ADJ[S.node] && ADJ[S.node][n.id]); const nho = all ? (n.tier === 'T3' || n.tier === 'T4' || n.tier === 'T2') : (n.tier === 'T4'); h += `<g class="node${here ? ' here' : ''}${adj ? ' adj' : ''}${n.tier === 'VY' ? ' vy' : ''}" data-id="${n.id}"><circle cx="${sx(n.x)}" cy="${sy(n.y)}" r="${here ? 9 : n.tier === 'T4' ? (all ? 2.2 : 3.5) : n.tier === 'T3' ? (all ? 3 : 5) : (all ? 4 : 7)}"/>${nho && !here && !adj ? '' : `<text x="${sx(n.x) + 10}" y="${sy(n.y) + 3}">${n.ten.length > 16 ? n.ten.slice(0, 15) + '…' : n.ten}</text>`}</g>`; });
  h += `<text id="map_toggle" x="8" y="13" style="fill:var(--acc);font-size:10px;cursor:pointer">[ ${all ? 'Xem gần' : 'Toàn cảnh'} ]</text>`;
  $('#map').innerHTML = h; const tg = $('#map_toggle'); if (tg) tg.onclick = () => { S.mapAll = !S.mapAll; drawMap(); };
  const tt = $('#maptitle'); if (tt) tt.textContent = `Bản đồ (${nds0.length} khu${all ? ', toàn cảnh' : ', quanh ' + cur.ten})`;
  document.querySelectorAll('.node').forEach(g => g.onclick = () => { if (ADJ[S.node][g.dataset.id]) di(g.dataset.id); });
}
'''
s = s.replace(old, new)

# chi tiết vùng yêu thú
rep("${(n.loai_thu || []).map(t => `<b>${t.ten}</b> (bậc ${t.bac}): ${t.canh_bao}`).join('<br>')}</p>`",
    "${(n.loai_thu || []).map(t => `<b>${t.ten}</b> (bậc ${t.bac}, tương đương nấc ${t.nac}): ${t.canh_bao}<br><span class=\"m\">Nguyên liệu: ${t.nguyen_lieu}</span>`).join('<br>')}${n.co_duyen ? `<br><span class=\"m\">Tin đồn cơ duyên: ${n.co_duyen}</span>` : ''}</p>`")
open(P, 'w', encoding='utf8').write(s)
H = r'D:\Code\Game\demo\index.html'
t = open(H, encoding='utf8').read()
t = t.replace('<h3>Bản đồ Đại Dực (56 khu)</h3>', '<h3 id="maptitle">Bản đồ</h3>').replace('<h3>Bản đồ Đại Dực (12 nút)</h3>', '<h3 id="maptitle">Bản đồ</h3>')
t = t.replace('<title>Ván bài chính - Demo Đại Dực</title>', '<title>Ván bài chính - Demo thế giới 7 nước</title>').replace('Demo lát cắt dọc: Đại Dực', 'Demo thế giới 7 nước')
open(H, 'w', encoding='utf8').write(t)
print('đã vá demo.js + index.html')
