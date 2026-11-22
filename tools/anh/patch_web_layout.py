"""Một lần: bố cục trang chỉnh (tools/anh/web/index.html): khung nhân vật CỐ ĐỊNH bên TRÁI, cao hết màn hình, zoom bên trong khung (Ctrl+lăn chuột / nút - + / Vừa khung; kéo chuột giữa để di chuyển);
danh sách mặt + hướng dẫn + xem nhiều mặt chuyển sang cột phải. Bản trước: backup/ban-truoc-screen-js/web_index_truoc_bo_cuc.html"""
import os, shutil, re
P = 'D:/Code/Game/tools/anh/web/index.html'; B = 'D:/Code/Game/backup/ban-truoc-screen-js/web_index_truoc_bo_cuc.html'
if not os.path.exists(B): shutil.copy(P, B)
s = open(P, encoding='utf-8').read()


def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b, 1)


# ---- CSS ----
sub("#stageWrap{overflow:auto;max-height:calc(100vh - 210px);border:1px solid var(--line);border-radius:8px;background:#e9e4dc}",
    "#stageWrap{overflow:auto;border:1px solid var(--line);border-radius:8px;background:#e9e4dc;flex:1;min-height:0}\n"
    "#stagePanel{position:sticky;top:calc(var(--hh,60px) + 12px);height:calc(100vh - var(--hh,60px) - 28px);display:flex;flex-direction:column;min-width:0}\n"
    ".stbar{display:flex;gap:8px;align-items:center;margin-bottom:6px;flex-wrap:wrap}.stbar input[type=range]{width:160px}\n"
    "@media(max-width:1100px){#stagePanel{position:static;height:auto}#stageWrap{max-height:75vh;flex:none}}\n"
    ".faces{max-height:190px;overflow:auto}.face{width:64px}.face img{height:62px}.face span{font-size:10px}")
# ---- HTML: bỏ ô zoom khỏi header ----
sub('  <label class="row">Phóng <input id="zoom" type="range" min="0.8" max="3" step="0.1" value="1.4"><span id="zoomv" class="small">1.4×</span></label>\n', '')
# ---- HTML: tách section trái ----
i = s.index('<section class="card">'); j = s.index('</section>', i) + len('</section>'); sec = s[i:j]
h2 = re.search(r'<h2>Khuôn mặt.*?</h2>', sec, re.S).group(0)
faces = '<div class="faces" id="faces"></div>'
hint = re.search(r'<p class="small">Chữ thập đỏ.*?</p>', sec, re.S).group(0)
multi = sec[sec.index('<div id="multiCard"'):sec.rindex('</section>')].rstrip()
assert faces in sec
left = ('<section class="card" id="stagePanel">\n'
        '    <div class="stbar"><b class="small" style="text-transform:uppercase">Khung nhân vật</b>'
        '<button id="zOut" title="Thu nhỏ">−</button><input id="zoom" type="range" min="0.3" max="4" step="0.05" value="1.4"><button id="zIn" title="Phóng to">+</button>'
        '<span id="zoomv" class="small">1.4×</span><button id="zFit" title="Vừa khung">Vừa khung</button>'
        '<span class="small">Ctrl + lăn chuột = zoom trong khung · kéo chuột giữa = di chuyển</span></div>\n'
        '    <div id="stageWrap"><div id="stage"></div></div>\n'
        '  </section>')
s = s[:i] + left + s[j:]
right_top = ('<div id="facesCard" style="margin-bottom:10px">' + h2 + '\n    ' + faces + '\n    ' + hint + '\n    ' + multi + '\n  </div>\n  ')
sub('<aside class="card">\n', '<aside class="card">\n  ' + right_top)

# ---- JS: zoom trong khung ----
sub("$('#zoom').oninput = () => { $('#zoomv').textContent = zoom().toFixed(1) + '×'; renderStage(); };", """const ZMIN = 0.3, ZMAX = 4;
function setZoom(z, ax, ay) {      // đặt zoom; (ax, ay) = điểm (toạ độ trong khung cuộn) giữ nguyên dưới con trỏ
  const wrap = $('#stageWrap'), z0 = zoom(); z = Math.round(Math.min(ZMAX, Math.max(ZMIN, z)) * 100) / 100; if (ax == null) { ax = wrap.clientWidth / 2; ay = wrap.clientHeight / 2; }
  const px = (ax + wrap.scrollLeft) / z0, py = (ay + wrap.scrollTop) / z0; $('#zoom').value = z; $('#zoomv').textContent = z.toFixed(2) + '×'; renderStage(); wrap.scrollLeft = px * z - ax; wrap.scrollTop = py * z - ay;
}
$('#zoom').oninput = () => setZoom(+$('#zoom').value);
$('#zIn').onclick = () => setZoom(zoom() * 1.15); $('#zOut').onclick = () => setZoom(zoom() / 1.15);
$('#zFit').onclick = () => { const wrap = $('#stageWrap'), SH = Math.max(face.height, outfitBottom(face) + 10); setZoom(Math.min((wrap.clientWidth - 6) / face.width, (wrap.clientHeight - 6) / SH)); $('#stageWrap').scrollLeft = 0; $('#stageWrap').scrollTop = 0; };
$('#stageWrap').addEventListener('wheel', e => {      // Ctrl/⌘ + lăn (hoặc chụm hai ngón trên touchpad) = zoom trong khung thay vì zoom cả trang
  if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); const r = $('#stageWrap').getBoundingClientRect(); setZoom(zoom() * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
{ let pan = null; const w = $('#stageWrap');      // kéo chuột giữa để di chuyển
  w.addEventListener('mousedown', e => { if (e.button !== 1) return; e.preventDefault(); pan = { x: e.clientX, y: e.clientY, l: w.scrollLeft, t: w.scrollTop }; });
  addEventListener('mousemove', e => { if (pan) { w.scrollLeft = pan.l - (e.clientX - pan.x); w.scrollTop = pan.t - (e.clientY - pan.y); } }); addEventListener('mouseup', () => { pan = null; }); }
const syncHeader = () => document.documentElement.style.setProperty('--hh', document.querySelector('header').offsetHeight + 'px'); addEventListener('resize', syncHeader); syncHeader(); setTimeout(syncHeader, 500);""")
open(P, 'w', encoding='utf-8').write(s)
print('ok')
