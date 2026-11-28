"""t232: TRANG CHỌN ẢNH (điểm bản đồ 51 nhóm, C0/C1 20, địa điểm bên trong 44) - chọn 1 trong 3 phương án mỗi nhóm.
Chạy: python t232_chon_anh.py   -> http://127.0.0.1:8767/   Lựa chọn lưu ở figure_lib/chon_anh.json (có thể đóng/mở lại, giữ nguyên)."""
import os, sys, json, re
from http.server import ThreadingHTTPServer as HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import unquote

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; SAVE = L + '/chon_anh.json'; PORT = int(os.environ.get('PORT', 8767))
KH = {'trung_tam': 'Kinh đô / trung tâm', 'thanh': 'Thành', 'tran': 'Trấn', 'thon': 'Thôn', 'tong_mon': 'Sơn môn / tông môn', 'the_gia': 'Thế gia', 'can_cu': 'Căn cứ', 'hac_thi': 'Hắc thị', 'cam_dia': 'Cấm địa'}
NU = {'dai_duc': 'Đại Dực', 'van_thuy': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'van_diep': 'Vạn Diệp', 'phu_hai': 'Phù Hải', 'vung_dem': 'Vùng đệm'}


LET = 'abcdefghijklmnopqrstuvwxyz'


def liet_ke(thumb_t, full_t):
    """Liệt kê mọi chữ phương án (a..z) có file thumb; theo thứ tự chữ cái."""
    return [a for a in LET if os.path.exists(L + thumb_t.format(a=a))]


def nhom(tab, key, ten, thumb_t, full_t, cat, **extra):
    """thumb_t/full_t: đường dẫn mẫu (tương đối figure_lib, có {a}); cat: True = thumb là ảnh cắt nền RGBA 512, False = ảnh nền webp 472 rộng."""
    vs = liet_ke(thumb_t, full_t)
    d = {'tab': tab, 'key': key, 'ten': ten, 'v': [{'k': a, 'thumb': thumb_t.format(a=a), 'full': full_t.format(a=a)} for a in vs], '_t': (thumb_t, full_t, cat)}
    d.update(extra); return d


def _thumb472(src, dst):
    from PIL import Image
    im = Image.open(src).convert('RGB'); im.thumbnail((472, 270), Image.LANCZOS); os.makedirs(os.path.dirname(dst), exist_ok=True); im.save(dst, quality=85)


def nhom_nen(tab, ten_tab):
    """Tab 'nennut'/'nenthelucl': ảnh nền lớn nen_lon/<nut|thelucl>/<khoá>.png (phương án a) + biến thể tải lên ở bien_the/<khoá>_<chữ>.png."""
    sub = 'nut' if tab == 'nennut' else 'thelucl'; D = f'{L}/nen_lon/{sub}'; R = f'/nen_lon/{sub}'; out = []
    if not os.path.isdir(D): return out
    for f in sorted(os.listdir(D)):
        if not f.endswith('.png'): continue
        k = f[:-4]; v = []
        a_t = f'{D}/thumb/{k}_a.webp'
        if not os.path.exists(a_t): _thumb472(f'{D}/{f}', a_t)
        v.append({'k': 'a', 'thumb': f'{R}/thumb/{k}_a.webp', 'full': f'{R}/{f}'})
        for c in LET[1:]:
            if os.path.exists(f'{D}/bien_the/{k}_{c}.png'):
                if not os.path.exists(f'{D}/thumb/{k}_{c}.webp'): _thumb472(f'{D}/bien_the/{k}_{c}.png', f'{D}/thumb/{k}_{c}.webp')
                v.append({'k': c, 'thumb': f'{R}/thumb/{k}_{c}.webp', 'full': f'{R}/bien_the/{k}_{c}.png'})
        out.append({'tab': tab, 'key': k, 'ten': f'{ten_tab} · {k}', 'v': v, '_t': None, 'wide': True})
    return out


def du_lieu():
    g = []
    d = L + '/dia_diem/cat'
    ks = {}
    for f in sorted(os.listdir(d)):
        m = re.match(r'(.+)_([a-z])\.webp$', f)
        if m: ks.setdefault(m.group(1), None)
    for k in ks:
        kh = next((x for x in sorted(KH, key=len, reverse=True) if k.startswith(x + '_')), k); nuoc = k[len(kh) + 1:]
        g.append(nhom('nut', k, f'{KH.get(kh, kh)} - {NU.get(nuoc, nuoc)}', f'/dia_diem/cat/{k}_{{a}}.webp', f'/dia_diem/{kh}/{k}_{{a}}.png', True))
    man = json.load(open(L + '/the_luc_lon/manifest.json', encoding='utf-8'))
    for ma, ten in man.items():
        g.append(nhom('thelucl', ma, f'{ma} {ten}', f'/the_luc_lon/cat/{ma}_{{a}}.webp', f'/the_luc_lon/{ma}_{{a}}.png', True))
    dm = json.load(open(L + '/dia_diem_trong/manifest.json', encoding='utf-8'))
    for k, ten in dm.items():
        g.append(nhom('trong', k, ten if isinstance(ten, str) else ten.get('ten', k), f'/dia_diem_trong/cat/{k}_{{a}}.webp', f'/dia_diem_trong/{k}/{k}_{{a}}.png', True))
    nt = L + '/nen_trong/thumb'
    if os.path.isdir(nt):
        ck = json.load(open(SAVE, encoding='utf-8')) if os.path.exists(SAVE) else {}
        for k, ten in dm.items():
            x = nhom('nentrong', k, ten if isinstance(ten, str) else ten.get('ten', k), f'/nen_trong/thumb/{k}_{{a}}.webp', f'/nen_trong/{k}_{{a}}.png', False, icon=f'/dia_diem_trong/cat/{k}_{ck.get("trong:" + k, "a")}.webp')
            if x['v']: g.append(x)
    for tab, ten_tab in (('nennut', 'Nền nút'), ('nenthelucl', 'Nền thế lực')):
        g.extend(nhom_nen(tab, ten_tab))
    mh = L + '/vung_hoang_da/manifest.json'
    if os.path.exists(mh):
        M = json.load(open(mh, encoding='utf-8')); H = '/vung_hoang_da'
        def add(kind, key, ten, icon):
            if icon: x = nhom('hoangda', f'ghim_{kind}_{key}', ten, f'{H}/cat/{kind}_{key}_{{a}}.webp', f'{H}/icon/{kind}_{key}_{{a}}.png', True)
            else: x = nhom('hoangda', f'nen_{kind}_{key}', ten, f'{H}/scene/thumb/{kind}_{key}_{{a}}.webp', f'{H}/scene/{kind}_{key}_{{a}}.png', False)
            if x['v']: g.append(x)
        for gp in M['icon_nhom']: add('vy', gp, 'Ghim vùng yêu thú · ' + gp, True)
        for vid, ten in M['vy_ten'].items(): add('vy', vid, 'Nền ' + vid + ' · ' + ten, False)
        for e in M['bicanh_sinh_thai']: add('bicanh', e, 'Ghim bí cảnh hang · ' + e, True); add('bicanh', e, 'Nền bí cảnh hang · ' + e, False)
        for e in M['ditich_sinh_thai']: add('ditich', e, 'Ghim di tích · ' + e, True); add('ditich', e, 'Nền di tích · ' + e, False)
    return g


def _cat_nen(im):
    """Ảnh icon tải lên -> RGBA đã cắt nền: có alpha thật thì giữ; viền gần magenta thì tách như t229; còn lại giữ nguyên."""
    import numpy as np
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        if np.asarray(im)[..., 3].min() < 250: return im
    rgb = im.convert('RGB'); a = np.asarray(rgb).astype(float)
    b = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    if np.sqrt(((np.median(b, 0) - np.array([255, 0, 255.])) ** 2).sum()) < 200:
        try:
            sys.path.insert(0, HERE); import t229_dia_diem_hinh as T; return T.tach_nen2(rgb)
        except Exception as e: print('không tách nền được:', e, flush=True)
    return rgb.convert('RGBA')


def tai_len(tab, key, data):
    from PIL import Image
    import base64, io
    gp = next((x for x in du_lieu() if x['tab'] == tab and x['key'] == key), None)
    if not gp: return {'ok': False, 'loi': 'không có nhóm ' + str(tab) + ':' + str(key)}
    m = re.match(r'data:image/(png|jpeg|jpg|webp);base64,(.+)$', data, re.S)
    if not m: return {'ok': False, 'loi': 'chỉ nhận png/jpg/webp'}
    im = Image.open(io.BytesIO(base64.b64decode(m.group(2)))); im.load()
    if gp['_t'] is None:      # tab nền lớn: cắt giữa về 16:9, lưu bien_the/<khoá>_<chữ>.png
        sub = 'nut' if tab == 'nennut' else 'thelucl'; D = f'{L}/nen_lon/{sub}'
        c = next((x for x in LET[1:] if not os.path.exists(f'{D}/bien_the/{key}_{x}.png')), None)
        if not c: return {'ok': False, 'loi': 'hết chữ phương án'}
        rgb = im.convert('RGB'); w, h = rgb.size
        if w * 9 != h * 16:
            if w * 9 > h * 16: nw = round(h * 16 / 9); x0 = (w - nw) // 2; rgb = rgb.crop((x0, 0, x0 + nw, h))
            else: nh = round(w * 9 / 16); y0 = (h - nh) // 2; rgb = rgb.crop((0, y0, w, y0 + nh))
        fp = f'{D}/bien_the/{key}_{c}.png'; os.makedirs(os.path.dirname(fp), exist_ok=True); rgb.save(fp)
        _thumb472(fp, f'{D}/thumb/{key}_{c}.webp')
        return {'ok': True, 'k': c, 'full': fp}
    thumb_t, full_t, cat = gp['_t']
    used = {a for a in LET if os.path.exists(L + thumb_t.format(a=a)) or os.path.exists(L + full_t.format(a=a))}
    a = next((c for c in LET if c not in used), None)
    if not a: return {'ok': False, 'loi': 'hết chữ phương án'}
    fp, tp = L + full_t.format(a=a), L + thumb_t.format(a=a)
    os.makedirs(os.path.dirname(fp), exist_ok=True); os.makedirs(os.path.dirname(tp), exist_ok=True)
    if cat:
        rgba = _cat_nen(im)
        flat = Image.new('RGB', rgba.size, (255, 0, 255)); flat.paste(rgba, mask=rgba.split()[3]); flat.save(fp)
        bb = rgba.getbbox() or (0, 0) + rgba.size; t = rgba.crop(bb); k = 512 / max(t.size)
        t.resize((max(1, int(t.width * k)), max(1, int(t.height * k))), Image.LANCZOS).save(tp, quality=90)
    else:
        rgb = im.convert('RGB'); rgb.save(fp); t = rgb.copy(); t.thumbnail((472, 270), Image.LANCZOS); t.save(tp, quality=85)
    return {'ok': True, 'k': a, 'full': fp, 'thumb': tp}


def ap_dung():
    import subprocess
    root = os.path.abspath(HERE + '/../..'); out = []; ma = 0
    env = dict(os.environ, PYTHONIOENCODING='utf-8')
    for sc in ('t236_xuat_nen_demo.py', 't239_xuat_ghim_demo.py'):
        r = subprocess.run([sys.executable, 'tools/anh/' + sc], cwd=root, env=env, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=900)
        out.append(f'$ {sc} -> mã {r.returncode}\n' + '\n'.join(((r.stdout or '') + (r.stderr or '')).strip().splitlines()[-12:]))
        if r.returncode: ma = r.returncode; break
    return {'ok': ma == 0, 'ma': ma, 'log': '\n\n'.join(out)}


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
<header><button class="tab" data-t="nut">Điểm bản đồ</button><button class="tab" data-t="thelucl">Thế lực C0/C1</button><button class="tab" data-t="nennut">Nền nút</button><button class="tab" data-t="nenthelucl">Nền thế lực C0/C1</button><button class="tab" data-t="trong">Địa điểm bên trong</button><button class="tab" data-t="nentrong">Nền cảnh bên trong</button><button class="tab" data-t="hoangda">Vùng hoang dã &amp; bí cảnh</button><button class="tab" id="chua">Chỉ hiện chưa chọn</button><button class="tab" id="apd" style="background:var(--acc);color:#fff;border-color:var(--acc)">Áp dụng vào demo</button><span class="cnt" id="cnt"></span></header>
<pre id="kq" class="hint" style="white-space:pre-wrap;display:none"></pre>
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
    const up=document.createElement('label');up.style.cssText='display:inline-block;margin-top:6px;cursor:pointer;font-size:13px;border:1px solid var(--line);border-radius:8px;padding:4px 10px';up.innerHTML='<span>+ Tải ảnh lên</span><input type="file" accept="image/png,image/jpeg,image/webp" hidden>';
    up.querySelector('input').onchange=async(ev)=>{const f=ev.target.files[0];if(!f)return;const data=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});
      const sp=up.querySelector('span');sp.textContent='Đang tải...';const j=await (await fetch('/api/upload',{method:'POST',body:JSON.stringify({tab:g.tab,key:g.key,data})})).json();
      if(!j.ok){alert('Lỗi: '+j.loi);sp.textContent='+ Tải ảnh lên';return}
      D=await (await fetch('/api/data')).json();render()};e.appendChild(up);
    const un=e.querySelector('.un');if(un)un.onclick=async(ev)=>{ev.preventDefault();delete S[g.tab+':'+g.key];await fetch('/api/chon',{method:'POST',body:JSON.stringify(S)});render()};
    m.appendChild(e)}
  const all=D.filter(g=>S[g.tab+':'+g.key]).length;$('#cnt').textContent=`Tab này: ${n}/${tot} · Tổng: ${all}/${D.length}`}
document.querySelectorAll('button.tab[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});$('#chua').onclick=()=>{chi=!chi;render()};
$('#apd').onclick=async()=>{const k=$('#kq');k.style.display='block';k.textContent='Đang áp dụng (có thể mất vài chục giây)...';
  try{const j=await (await fetch('/api/ap_dung',{method:'POST',body:'{}'})).json();k.textContent=(j.ok?'Đã áp dụng — tải lại demo bằng Ctrl+F5\n\n':'LỖI (mã '+j.ma+')\n\n')+j.log}catch(e){k.textContent='Lỗi: '+e}};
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
        elif p == '/api/data': self._j([{k: v for k, v in x.items() if k != '_t'} for x in du_lieu()])
        elif p == '/api/chon': self._j(json.load(open(SAVE, encoding='utf-8')) if os.path.exists(SAVE) else {})
        else: super().do_GET()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_POST(self):
        n = int(self.headers.get('Content-Length', 0)); d = json.loads(self.rfile.read(n) or b'{}'); p = self.path.split('?')[0]
        if p == '/api/upload':
            try: return self._j(tai_len(d.get('tab'), d.get('key'), d.get('data', '')))
            except Exception as e: return self._j({'ok': False, 'loi': str(e)})
        if p == '/api/ap_dung':
            try: return self._j(ap_dung())
            except Exception as e: return self._j({'ok': False, 'ma': -1, 'log': str(e)})
        json.dump(d, open(SAVE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); self._j({'ok': True})


if __name__ == '__main__':
    print('http://127.0.0.1:%d/' % PORT, flush=True); HTTPServer(('127.0.0.1', PORT), H).serve_forever()
