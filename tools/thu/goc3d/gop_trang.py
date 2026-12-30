# Gộp xem_dong_tac.html + mã + nhân vật thành MỘT file mở được trên điện thoại (three.js vẫn lấy từ mạng): python tools/thu/goc3d/gop_trang.py ra.html
import base64, json, os, re, sys
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'thu_tran_3d'); doc = lambda f: open(os.path.join(G, f), encoding='utf-8').read()
b64 = lambda f: base64.b64encode(open(os.path.join(G, f), 'rb').read()).decode()
def ten(s): return re.sub(r"from '\./((?:goc|tp)_\w+)\.js'", r"from '\1'", s)
MA = ['goc_vai', 'goc_khop', 'goc_tay', 'goc_nv', 'tp_vai', 'goc_xuong', 'goc_nga', 'goc_di', 'goc_can', 'goc_quyen', 'goc_tranh', 'goc_2d', 'goc_kiem', 'goc_vet']; ban_do = {}
for m in MA:
    s = ten(doc(m + '.js'))
    if m == 'goc_2d': c = "await (await fetch('dong_that/don_2d.json')).json()"; assert s.count(c) == 1; s = s.replace(c, json.dumps(json.loads(doc('dong_that/don_2d.json')), ensure_ascii=False))
    if m == 'goc_nga': c = 'await (await fetch(`dong_that/${k}.json`)).json()'; assert s.count(c) == 1; s = s.replace(c, '(' + json.dumps({k: json.loads(doc('dong_that/%s.json' % k)) for k in ('ual_van', 'ual_day')}, separators=(',', ':')) + ')[k]')
    if m == 'goc_quyen': c = "await (await fetch('dong_that/quyen.json')).json()"; assert s.count(c) == 1; s = s.replace(c, doc('dong_that/quyen.json'))
    if m == 'goc_di': c = "await (await fetch('dong_that/di_kiem.json')).json()"; assert s.count(c) == 1; s = s.replace(c, doc('dong_that/di_kiem.json'))
    assert not re.search(r"from '\./|fetch\('", s), m; ban_do[m] = 'data:text/javascript;base64,' + base64.b64encode(s.encode()).decode()
h = ten(doc('xem_dong_tac.html')); a = '{ "imports": { '; assert h.count(a) == 1; h = h.replace(a, a + ''.join('%s: %s, ' % (json.dumps(k), json.dumps(v)) for k, v in ban_do.items()))
a = 'than: `nv/goc_${ai}.glb`'; assert h.count(a) == 1; h = h.replace(a, 'than: NHAN_VAT[ai]'); a = '`nv/tp_${can}_${m.ai}.glb`'; assert h.count(a) == 1; h = h.replace(a, 'NHAN_VAT[can + m.ai]')
h = h.replace('<script type="importmap">', '<script>const NHAN_VAT = %s;</script>\n<script type="importmap">' % json.dumps({i: 'data:model/gltf-binary;base64,' + b64(f) for i, f in [('nam', 'nv/goc_nam.glb'), ('nu', 'nv/goc_nu.glb'), ('truong_baonam', 'nv/tp_truong_bao_nam.glb'), ('truong_baonu', 'nv/tp_truong_bao_nu.glb')]}), 1)
open(sys.argv[1], 'w', encoding='utf-8').write(h); print(os.path.getsize(sys.argv[1]) // 1024, 'KB')
