"""t232: TRANG CHỌN ẢNH (điểm bản đồ 51 nhóm, C0/C1 20, địa điểm bên trong 44) - chọn 1 trong 3 phương án mỗi nhóm.
Chạy: python t232_chon_anh.py   -> http://127.0.0.1:8767/   Lựa chọn lưu ở figure_lib/chon_anh.json (có thể đóng/mở lại, giữ nguyên)."""
import os, sys, json, re
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import unquote

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; SAVE = L + '/chon_anh.json'; PORT = 8767
KH = {'trung_tam': 'Kinh đô / trung tâm', 'thanh': 'Thành', 'tran': 'Trấn', 'thon': 'Thôn', 'tong_mon': 'Sơn môn / tông môn', 'the_gia': 'Thế gia', 'can_cu': 'Căn cứ', 'hac_thi': 'Hắc thị', 'cam_dia': 'Cấm địa'}
NU = {'dai_duc': 'Đại Dực', 'van_thuy': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'van_diep': 'Vạn Diệp', 'phu_hai': 'Phù Hải', 'vung_dem': 'Vùng đệm'}


def du_lieu():
    g = []
    d = L + '/dia_diem/cat'
    nhom = {}
    for f in sorted(os.listdir(d)):
        m = re.match(r'(.+)_([abc])\.webp$', f)
        if m:
            kh0 = next(x for x in sorted(KH, key=len, reverse=True) if m.group(1).startswith(x + '_'))
            nhom.setdefault(m.group(1), []).append((m.group(2), f'/dia_diem/cat/{f}', f'/dia_diem/{kh0}/{f.replace(".webp", ".png")}'))
    for k, v in nhom.items():
        kh = next((x for x in sorted(KH, key=len, reverse=True) if k.startswith(x + '_')), k); nuoc = k[len(kh) + 1:]
        g.append({'tab': 'nut', 'key': k, 'ten': f'{KH.get(kh, kh)} - {NU.get(nuoc, nuoc)}', 'v': [{'k': a, 'thumb': t, 'full': fu} for a, t, fu in v]})
    man = json.load(open(L + '/the_luc_lon/manifest.json', encoding='utf-8'))
    for ma, ten in man.items():
        g.append({'tab': 'thelucl', 'key': ma, 'ten': f'{ma} {ten}', 'v': [{'k': a, 'thumb': f'/the_luc_lon/cat/{ma}_{a}.webp', 'full': f'/the_luc_lon/{ma}_{a}.png'} for a in 'abc']})
    dm = json.load(open(L + '/dia_diem_trong/manifest.json', encoding='utf-8'))
    for k, ten in dm.items():
        g.append({'tab': 'trong', 'key': k, 'ten': ten if isinstance(ten, str) else ten.get('ten', k), 'v': [{'k': a, 'thumb': f'/dia_diem_trong/cat/{k}_{a}.webp', 'full': f'/dia_diem_trong/{k}/{k}_{a}.png'} for a in 'abc']})
    nt = L + '/nen_trong/thumb'
    if os.path.isdir(nt):
        for k, ten in dm.items():
            vs = [a for a in 'abc' if os.path.exists(f'{nt}/{k}_{a}.webp')]
            ck = json.load(open(SAVE, encoding='utf-8')).get('trong:' + k, 'a') if os.path.exists(SAVE) else 'a'
            if vs: g.append({'tab': 'nentrong', 'key': k, 'ten': ten if isinstance(ten, str) else ten.get('ten', k), 'icon': f'/dia_diem_trong/cat/{k}_{ck}.webp', 'v': [{'k': a, 'thumb': f'/nen_trong/thumb/{k}_{a}.webp', 'full': f'/nen_trong/{k}_{a}.png'} for a in vs]})
    mh = L + '/vung_hoang_da/manifest.json'
    if os.path.exists(mh):
        M = json.load(open(mh, encoding='utf-8')); H = '/vung_hoang_da'
        def add(kind, key, ten, icon):
            vs = [a for a in 'abc' if os.path.exists(f'{L}{H}/' + ('cat/' if icon else 'scene/thumb/') + f'{kind}_{key}_{a}.webp')]
            if vs: g.append({'tab': 'hoangda', 'key': ('ghim_' if icon else 'nen_') + f'{kind}_{key}', 'ten': ten, 'v': [{'k': a, 'thumb': f'{H}/' + ('cat/' if icon else 'scene/thumb/') + f'{kind}_{key}_{a}.webp', 'full': f'{H}/' + ('icon/' if icon else 'scene/') + f'{kind}_{key}_{a}.png'} for a in vs]})
        for gp in M['icon_nhom']: add('vy', gp, 'Ghim vùng yêu thú · ' + gp, True)
        for vid, ten in M['vy_ten'].items(): add('vy', vid, 'Nền ' + vid + ' · ' + ten, False)
        for e in M['bicanh_sinh_thai']: add('bicanh', e, 'Ghim bí cảnh hang · ' + e, True); add('bicanh', e, 'Nền bí cảnh hang · ' + e, False)
        for e in M['ditich_sinh_thai']: add('ditich', e, 'Ghim di tích · ' + e, True); add('ditich', e, 'Nền di tích · ' + e, False)
    return g


PAGE = r'''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chọn ảnh địa điểm</title>
<style>
:root{--bg:#f4efe4;--card:#fffdf7;--ink:#2b2620;--mut:#7a7165;--acc:#9c2f2f;--line:#d9cfbb}
@media(prefers-color-scheme:dark){:root{--bg:#1e1b17;--card:#2a2621;--ink:#ece4d4;--mut:#a39a8a;--acc:#e07a6a;--line:#453e35}}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.4 "Segoe UI",system-ui,sans-serif}
header{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
button.tab{border:1px solid var(--line);background:var(--card);color:var(--ink);padding:6px 12px;border-radius:8px;cursor:pointer;font:inherit}
button.tab.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.cnt{margin-left:auto;color:var(--mut)}
main{padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.g{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px}
.g h3{margin:0 0 8px;font-size:15px;display:flex;justify-content:space-between;gap:8px}
.g.done h3 span.ok{color:var(--acc)}
.r{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.v{position:relative;border:2px solid transparent;border-radius:8px;cursor:pointer;background:#e8dfcc;aspect-ratio:1}
@media(prefers-color-scheme:dark){.v{background:#3a342b}}
.v img{width:100%;height:100%;object-fit:contain;display:block}
.v.sel{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc) inset}
.v b{position:absolute;left:4px;top:2px;font-size:12px;background:rgba(0,0,0,.55);color:#fff;border-radius:4px;padding:0 5px}
.ic{height:46px;width:46px;object-fit:contain;background:#e8dfcc;border-radius:6px;border:1px solid var(--line)}.g h3 .ti{display:flex;align-items:center;gap:8px}
.hint{color:var(--mut);font-size:13px;padding:0 16px}
</style></head><body>
<header><button class="tab" data-t="nut">Điểm bản đồ</button><button class="tab" data-t="thelucl">Thế lực C0/C1</button><button class="tab" data-t="trong">Địa điểm bên trong</button><button class="tab" data-t="nentrong">Nền cảnh bên trong</button><button class="tab" data-t="hoangda">Vùng hoang dã &amp; bí cảnh</button><button class="tab" id="chua">Chỉ hiện chưa chọn</button><span class="cnt" id="cnt"></span></header>
<p class="hint">Bấm vào ảnh để chọn (lưu ngay). Bấm đúp để xem ảnh gốc to. Chọn xong báo mình.</p>
<main id="m"></main>
<script>
let D=[],S={},tab='nut',chi=false;
const $=s=>document.querySelector(s);
async function init(){D=await (await fetch('/api/data')).json();S=await (await fetch('/api/chon')).json();render()}
function render(){
  document.querySelectorAll('button.tab[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));$('#chua').classList.toggle('on',chi);
  const m=$('#m');m.innerHTML='';let n=0,tot=0;
  for(const g of D){ if(g.tab!==tab) continue; tot++; const ch=S[g.tab+':'+g.key]; if(ch)n++; if(chi&&ch) continue;
    const e=document.createElement('div');e.className='g'+(ch?' done':'');
    e.innerHTML=`<h3><span class="ti">${g.icon?`<img class="ic" src="${g.icon}" title="icon gốc (ảnh nhỏ đã chọn)">`:''}${g.ten}</span><span class="ok">${ch?'✓ '+ch+' <a href="#" class="un" title="bỏ chọn">✕</a>':''}</span></h3><div class="r"></div>`;
    for(const v of g.v){const d=document.createElement('div');d.className='v'+(ch===v.k?' sel':'');d.innerHTML=`<img loading="lazy" src="${v.thumb}"><b>${v.k}</b>`;
      d.onclick=async()=>{if(S[g.tab+':'+g.key]===v.k)delete S[g.tab+':'+g.key];else S[g.tab+':'+g.key]=v.k;await fetch('/api/chon',{method:'POST',body:JSON.stringify(S)});render()};
      d.ondblclick=()=>window.open(v.full,'_blank');e.querySelector('.r').appendChild(d)}
    const un=e.querySelector('.un');if(un)un.onclick=async(ev)=>{ev.preventDefault();delete S[g.tab+':'+g.key];await fetch('/api/chon',{method:'POST',body:JSON.stringify(S)});render()};
    m.appendChild(e)}
  const all=D.filter(g=>S[g.tab+':'+g.key]).length;$('#cnt').textContent=`Tab này: ${n}/${tot} · Tổng: ${all}/${D.length}`}
document.querySelectorAll('button.tab[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});$('#chua').onclick=()=>{chi=!chi;render()};
init();
</script></body></html>'''


class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=L, **k)
    def log_message(self, *a): pass
    def _j(self, o):
        b = json.dumps(o, ensure_ascii=False).encode('utf-8'); self.send_response(200); self.send_header('Content-Type', 'application/json; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        p = unquote(self.path.split('?')[0])
        if p == '/': b = PAGE.encode('utf-8'); self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
        elif p == '/api/data': self._j(du_lieu())
        elif p == '/api/chon': self._j(json.load(open(SAVE, encoding='utf-8')) if os.path.exists(SAVE) else {})
        else: super().do_GET()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_POST(self):
        n = int(self.headers.get('Content-Length', 0)); d = json.loads(self.rfile.read(n) or b'{}')
        json.dump(d, open(SAVE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); self._j({'ok': True})


if __name__ == '__main__':
    print('http://127.0.0.1:%d/' % PORT, flush=True); HTTPServer(('127.0.0.1', PORT), H).serve_forever()
