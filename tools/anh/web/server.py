"""Máy chủ nhỏ cho trang chỉnh toạ độ gán (mặt) và trọng tâm (chi tiết). Chỉ dùng thư viện chuẩn + psycopg.
Chạy: python web/server.py  ->  http://127.0.0.1:8765   (cần Postgres đang chạy: db/docker-compose.yml)"""
import os, sys, json, mimetypes, urllib.parse, subprocess, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import psycopg
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
env = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'db', '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
FILE_DIRS = ('base_pick/', 'part_lib/', 'feat_parts/', 'adult/', 'feat10/', 'hair_lib/', 'accessory_lib/', 'mark_lib/', 'base_pick_v2/', 'outfit_lib/', 'back_lib/')   # chỉ phục vụ ảnh trong các thư mục này

def q(sql, args=(), one=False, commit=False):
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        cur.execute(sql, args)
        if cur.description is None: return None
        cols = [c.name for c in cur.description]; rows = [dict(zip(cols, r)) for r in cur.fetchall()]
        return rows[0] if (one and rows) else (None if one else rows)

def faces():
    fs = q("""SELECT f.id, f.code, f.name, f.shape, f.head_top, f.chin, f.cx, f.head_w, a.path AS image, a.width, a.height, f.status, f.confirmed, f.head_scale, f.neck_side_w, f.age_group, f.gender
              FROM faces f LEFT JOIN image_assets a ON a.id = f.asset_id ORDER BY f.id""")
    sl = q("SELECT face_id, face_location_type, x, y, props FROM face_slots")
    for f in fs: f['slots'] = {s['face_location_type']: {'x': s['x'], 'y': s['y'], 'props': s['props']} for s in sl if s['face_id'] == f['id']}
    return fs

def face_location_types():
    return q("SELECT code, label, category, paired, sort, props->>'layer' AS layer, props->>'base' AS base, props->>'npts' AS npts, props->>'mark' AS mark, props->>'body' AS body FROM face_location_types ORDER BY sort")

def details(slot=None):
    sql = """SELECT d.id, d.face_location_type, d.name, d.w, d.h, d.anchor_x, d.anchor_y, d.source_face, d.status, d.expression, d.confirmed,
                    c.path AS core, s.path AS shade, d.props->'source_head_w' AS source_head_w, d.props->>'anchor_method' AS anchor_method,
                    d.props->'sides' AS sides, d.props->'source_cx' AS source_cx, d.props->'rect_in_source'->0 AS rect_x0, d.props->'scale' AS dscale, d.props->'pts' AS pts, d.props->>'layer' AS layer, d.props->'slots' AS slots, d.props->'opacity' AS opacity, d.props->'gioi_hop' AS gioi_hop, d.tags
             FROM details d LEFT JOIN image_assets c ON c.id = d.core_asset_id LEFT JOIN image_assets s ON s.id = d.shade_asset_id"""
    rows = q(sql + (" WHERE d.face_location_type = %s" if slot else "") + " ORDER BY d.face_location_type, d.id", (slot,) if slot else ())
    for r in rows:
        for k in ('source_head_w', 'source_cx', 'rect_x0', 'dscale', 'opacity'): r[k] = float(r[k]) if r[k] is not None else None
    return rows

CD_FILE = os.path.join(os.path.dirname(HERE), 'outfit_lib', 'ghep_mac_dinh.json')

REPO = os.path.dirname(os.path.dirname(ROOT))
DA_FILE = os.path.join(REPO, 'demo', 'chan_dung', 'da.json')
DA_MAC_DINH = {'da': ['#f7e8dc', '#f0d6bf', '#e3bd98', '#cf9f76', '#b57f58', '#96623f'], 'ten': ['Trắng sứ', 'Ngà', 'Vàng nhạt', 'Rám nắng', 'Nâu mật', 'Nâu đồng']}
AP = {'state': 'idle', 'code': None, 'log': '', 't0': 0, 't1': 0}      # idle | running | done | error
AP_LOCK = threading.Lock()

def chay_ap_dung():
    try:
        r = subprocess.run([sys.executable, os.path.join(ROOT, 't243_xuat_chan_dung.py')], cwd=REPO, capture_output=True, timeout=600, env=dict(os.environ, PYTHONIOENCODING='utf-8'))
        out = (r.stdout + r.stderr).decode('utf8', 'replace'); AP.update(code=r.returncode, log=out[-2000:], state='done' if r.returncode == 0 else 'error')
    except Exception as e: AP.update(code=-1, log=f'{type(e).__name__}: {e}', state='error')
    AP['t1'] = time.time()

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def send(self, code, body, ctype='application/json'):
        if not isinstance(body, (bytes, bytearray)): body = json.dumps(body, ensure_ascii=False, default=float).encode('utf8')
        self.send_response(code); self.send_header('Content-Type', ctype + ('; charset=utf-8' if ctype.startswith('text') or ctype == 'application/json' else ''))
        self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        u = urllib.parse.urlparse(self.path); p = urllib.parse.unquote(u.path); qs = urllib.parse.parse_qs(u.query)
        try:
            if p in ('/', '/index.html'): return self.send(200, open(os.path.join(HERE, 'index.html'), 'rb').read(), 'text/html')
            if p == '/api/da': return self.send(200, json.load(open(DA_FILE, encoding='utf8')) if os.path.isfile(DA_FILE) else DA_MAC_DINH)
            if p == '/api/ap_dung': return self.send(200, AP)
            if p == '/api/faces': return self.send(200, faces())
            if p == '/api/face_location_types': return self.send(200, face_location_types())
            if p == '/api/compose_defaults': return self.send(200, json.load(open(CD_FILE, encoding='utf8')) if os.path.isfile(CD_FILE) else {})
            if p == '/api/details': return self.send(200, details((qs.get('slot') or [None])[0]))
            if p.startswith('/files/'):
                rel = p[7:]
                if not rel.startswith(FILE_DIRS) or '..' in rel: return self.send(403, {'error': 'forbidden'})
                fp = os.path.join(ROOT, rel)
                if not os.path.isfile(fp): return self.send(404, {'error': 'not found'})
                return self.send(200, open(fp, 'rb').read(), mimetypes.guess_type(fp)[0] or 'application/octet-stream')
            self.send(404, {'error': 'not found'})
        except Exception as e: self.send(500, {'error': str(e)})
    def do_POST(self):
        p = urllib.parse.urlparse(self.path).path
        try:
            d = json.loads(self.rfile.read(int(self.headers.get('Content-Length') or 0)) or b'{}')
            if p == '/api/ap_dung':            # chạy t243 ở luồng nền; GET /api/ap_dung hỏi trạng thái
                with AP_LOCK:
                    if AP['state'] == 'running': return self.send(409, AP)
                    AP.update(state='running', code=None, log='', t0=time.time(), t1=0)
                threading.Thread(target=chay_ap_dung, daemon=True).start()
                return self.send(200, AP)
            if p == '/api/da':                 # lưu bảng tông da cho game
                da, ten = d.get('da'), d.get('ten')
                if not (isinstance(da, list) and isinstance(ten, list) and len(da) == len(ten) == 6 and all(isinstance(c, str) and len(c) == 7 and c[0] == '#' and int(c[1:], 16) >= 0 for c in da)): return self.send(400, {'error': 'cần da[6] mã #rrggbb và ten[6]'})
                out = {'da': [c.lower() for c in da], 'ten': [str(t) for t in ten]}
                os.makedirs(os.path.dirname(DA_FILE), exist_ok=True)
                json.dump(out, open(DA_FILE, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
                return self.send(200, out)
            if p == '/api/compose_defaults':   # lưu tham số ghép chung (cổ áo / cổ mặt) làm mặc định cho web + gói xuất game
                keys = ('outfitLift', 'outfitFade', 'outfitFadeT', 'neckLen', 'neckFade', 'outfitOver')
                out = {k: float(d[k]) for k in keys if k in d}
                os.makedirs(os.path.dirname(CD_FILE), exist_ok=True)
                json.dump(out, open(CD_FILE, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
                return self.send(200, out)
            if p == '/api/face_slot':          # lưu vị trí điểm gán (chữ thập đỏ) trên mặt
                x, y = round(float(d['x']), 1), round(float(d['y']), 1)
                old = q("SELECT x, y, props FROM face_slots WHERE face_id=%s AND face_location_type=%s", (d['face_id'], d['face_location_type']), one=True)
                props = dict((old or {}).get('props') or {}); props.pop('estimated', None); props['edited'] = True
                if 'gap' in d:                  # nửa khoảng cách giữa hai bên của cặp (mắt, mày...) trên mặt này; null = tự nhiên
                    if d['gap'] is None: props.pop('gap', None)
                    else: props['gap'] = round(float(d['gap']), 1)
                if 'scale' in d:                # hệ số tỉ lệ chi tiết trên mặt này (1 = theo bề rộng đầu); null = bỏ
                    if d['scale'] is None: props.pop('scale', None)
                    else: props['scale'] = round(float(d['scale']), 3)
                q("""INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s)
                     ON CONFLICT (face_id, face_location_type) DO UPDATE SET x=EXCLUDED.x, y=EXCLUDED.y, props=EXCLUDED.props""", (d['face_id'], d['face_location_type'], x, y, json.dumps(props)))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('face_slot', %s, 'set', %s)", (f"{d['face_id']}/{d['face_location_type']}", json.dumps({'old': old, 'new': [x, y], 'gap': props.get('gap'), 'scale': props.get('scale')}, default=float)))
                return self.send(200, {'ok': True, 'x': x, 'y': y, 'props': props})
            if p == '/api/face_neck_w':        # bề rộng (nửa) vùng cổ áo được làm mờ, đơn vị bề rộng đầu, riêng từng mặt; hai bên giữ đặc; 0 = mờ cả bề ngang
                v = max(0.0, min(1.5, float(d['w']))); q("UPDATE faces SET neck_side_w=%s WHERE id=%s", (round(v, 3), d['id']))
                return self.send(200, {'ok': True, 'w': round(v, 3)})
            if p == '/api/face_scale':         # tỉ lệ ĐẦU tổng thể (đầu + skin + chi tiết mặt + tóc + trang sức) khi ghép với trang phục; 1 = nguyên
                v = max(0.3, min(1.5, float(d['scale']))); old = q("SELECT head_scale FROM faces WHERE id=%s", (d['id'],), one=True)
                q("UPDATE faces SET head_scale=%s WHERE id=%s", (round(v, 3), d['id'])); q("INSERT INTO history (entity, entity_id, action, data) VALUES ('face', %s, 'head_scale', %s)", (str(d['id']), json.dumps({'old': old, 'new': v}, default=float)))
                return self.send(200, {'ok': True, 'scale': round(v, 3)})
            if p == '/api/detail_anchor':      # lưu trọng tâm (chữ thập xanh) của chi tiết
                x, y = round(float(d['anchor_x']), 1), round(float(d['anchor_y']), 1)
                old = q("SELECT anchor_x, anchor_y FROM details WHERE id=%s", (d['id'],), one=True)
                q("UPDATE details SET anchor_x=%s, anchor_y=%s, props = props || jsonb_build_object('anchor_method','user') WHERE id=%s", (x, y, d['id']))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'anchor', %s)", (str(d['id']), json.dumps({'old': old, 'new': [x, y]}, default=float)))
                return self.send(200, {'ok': True, 'anchor_x': x, 'anchor_y': y})
            if p == '/api/detail_gioi_hop':     # chi tiết (mắt/mày/mũi/miệng) hợp giới nào: mảng 'nam'/'nu'; null = hợp cả hai (bỏ khoá)
                g = d.get('gioi_hop')
                if g is None: q("UPDATE details SET props = props - 'gioi_hop' WHERE id=%s", (d['id'],))
                else: q("UPDATE details SET props = props || jsonb_build_object('gioi_hop', %s::jsonb) WHERE id=%s", (json.dumps([x for x in g if x in ('nam', 'nu')]), d['id']))
                return self.send(200, {'ok': True, 'gioi_hop': g})
            if p == '/api/detail_scale':       # tỉ lệ riêng của chi tiết (nhân thêm khi dán lên mặt); null = bỏ
                v = d.get('scale'); old = q("SELECT props->'scale' AS s FROM details WHERE id=%s", (d['id'],), one=True)
                if v is None: q("UPDATE details SET props = props - 'scale' WHERE id=%s", (d['id'],))
                else: v = round(float(v), 3); q("UPDATE details SET props = props || jsonb_build_object('scale', %s::float) WHERE id=%s", (v, d['id']))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'scale', %s)", (str(d['id']), json.dumps({'old': old, 'new': v}, default=float)))
                return self.send(200, {'ok': True, 'scale': v})
            if p == '/api/detail_pts':         # lưu 4 toạ độ (top/left/right/bottom) của chi tiết tóc; trọng tâm = điểm top
                pts = {k: [round(float(d['pts'][k][0]), 1), round(float(d['pts'][k][1]), 1)] for k in ('top', 'left', 'right', 'bottom') if k in d['pts']}
                anc = pts['top'] if 'top' in pts else [(pts['left'][0] + pts['right'][0]) / 2, (pts['left'][1] + pts['right'][1]) / 2]
                old = q("SELECT props->'pts' AS p FROM details WHERE id=%s", (d['id'],), one=True)
                q("UPDATE details SET anchor_x=%s, anchor_y=%s, props = props || jsonb_build_object('pts', %s::jsonb, 'anchor_method', 'user') WHERE id=%s", (anc[0], anc[1], json.dumps(pts), d['id']))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'pts', %s)", (str(d['id']), json.dumps({'old': old, 'new': pts}, default=str)))
                return self.send(200, {'ok': True, 'pts': pts})
            if p == '/api/detail_layer':       # tầng của trang sức: A trước tóc trước, B sau tóc trước (trên mặt), C sau nhân vật trước tóc sau, D sau tóc sau
                if d['layer'] not in ('A', 'B', 'C', 'D', 'K'): return self.send(400, {'error': 'layer'})
                q("UPDATE details SET props = props || jsonb_build_object('layer', %s::text) WHERE id=%s", (d['layer'], d['id'])); return self.send(200, {'ok': True})
            if p == '/api/detail_opacity':      # độ trong suốt của lớp skin (0.05..1); 1 = bỏ
                v = max(0.05, min(1.0, float(d['opacity']))); q("UPDATE details SET props = props || jsonb_build_object('opacity', %s::float) WHERE id=%s", (round(v, 3), d['id'])); return self.send(200, {'ok': True, 'opacity': round(v, 3)})
            if p == '/api/outfit_cut':          # CẮT THẬT ảnh trang phục (trên/dưới, px): ghi file + asset mới, dời lại 4 điểm; giữ bản gốc ở props.source_full
                from PIL import Image; import hashlib
                row = q("SELECT d.id, d.w, d.h, d.props, a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.id=%s AND d.face_location_type='outfit'", (d['id'],), one=True)
                if not row: return self.send(404, {'error': 'không có trang phục'})
                top = max(0, int(d['top'])); bottom = min(int(row['h']), int(d['bottom']))
                if bottom - top < 50: return self.send(200, {'error': 'vùng giữ lại quá nhỏ'})
                pr = row['props']; ver = int(pr.get('cut_ver', 0)) + 1; im = Image.open(os.path.join(ROOT, row['path'])).convert('RGBA').crop((0, top, int(row['w']), bottom))
                rel = f"outfit_lib/detail/{pr.get('style')}__{pr.get('pose')}__nu/core_v{ver}.webp"; os.makedirs(os.path.join(ROOT, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(ROOT, rel), 'WEBP', quality=90, alpha_quality=90, method=6); data = open(os.path.join(ROOT, rel), 'rb').read()
                a = q("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'detail_core',%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width, height=EXCLUDED.height, sha256=EXCLUDED.sha256 RETURNING id", (rel, im.width, im.height, len(data), hashlib.sha256(data).hexdigest()), one=True) or {}
                pts = {k: [v[0], round(v[1] - top, 1)] for k, v in (pr.get('pts') or {}).items()}; src_full = pr.get('source_full') or row['path']
                q("UPDATE details SET core_asset_id=%s, w=%s, h=%s, anchor_x=%s, anchor_y=%s, props = props || %s::jsonb WHERE id=%s", (a.get('id'), im.width, im.height, pts.get('top', [0, 0])[0], pts.get('top', [0, 0])[1],
                  json.dumps({'pts': pts, 'source_full': src_full, 'cut_ver': ver, 'cut_top': int(pr.get('cut_top', 0)) + top, 'cut_bottom': int(pr.get('cut_bottom', 0)) + (int(row['h']) - bottom)}), d['id']))
                return self.send(200, {'ok': True, 'detail': [x for x in details() if x['id'] == d['id']][0]})
            if p == '/api/detail_slots':       # điểm gán trên mặt của trang sức: danh sách số điểm (1..N) mà món này được vẽ tại đó
                sl = sorted({int(v) for v in d['slots'] if 1 <= int(v) <= 12}) or [1]
                q("UPDATE details SET props = props || jsonb_build_object('slots', %s::jsonb) WHERE id=%s", (json.dumps(sl), d['id'])); return self.send(200, {'ok': True, 'slots': sl})
            if p == '/api/detail_status':
                if d['status'] not in ('pending', 'approved', 'rejected'): return self.send(400, {'error': 'status'})
                q("UPDATE details SET status=%s, reviewed_at=now() WHERE id=%s", (d['status'], d['id'])); return self.send(200, {'ok': True})
            if p == '/api/confirm':            # đặt cờ đã chốt / chưa chỉnh cho mặt hoặc chi tiết
                tbl = {'face': 'faces', 'detail': 'details'}[d['kind']]; c = bool(d['confirmed'])
                q(f"UPDATE {tbl} SET confirmed=%s, confirmed_at=CASE WHEN %s THEN now() END WHERE id=%s", (c, c, d['id']))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES (%s, %s, 'confirm', %s)", (d['kind'], str(d['id']), json.dumps({'confirmed': c})))
                return self.send(200, {'ok': True, 'confirmed': c})
            if p == '/api/delete_detail':      # xoá chi tiết (DB); file ảnh giữ nguyên trong thư mục
                row = q("SELECT id, name, face_location_type, core_asset_id, shade_asset_id, source_face FROM details WHERE id=%s", (d['id'],), one=True)
                if not row: return self.send(404, {'error': 'không có chi tiết'})
                q("DELETE FROM combo_items WHERE detail_id=%s", (d['id'],)); q("DELETE FROM placements WHERE detail_id=%s", (d['id'],))
                q("UPDATE details SET variant_of=NULL WHERE variant_of=%s", (d['id'],)); q("DELETE FROM details WHERE id=%s", (d['id'],))
                q("DELETE FROM image_assets WHERE id IN (%s,%s) AND NOT EXISTS (SELECT 1 FROM details WHERE core_asset_id=image_assets.id OR shade_asset_id=image_assets.id)", (row['core_asset_id'], row['shade_asset_id']))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'delete', %s)", (str(d['id']), json.dumps(row, default=str)))
                return self.send(200, {'ok': True})
            if p == '/api/delete_face':        # xoá mặt + điểm gán + chỉnh riêng + tổ hợp (cascade); file ảnh giữ nguyên
                row = q("SELECT id, code, asset_id FROM faces WHERE id=%s", (d['id'],), one=True)
                if not row: return self.send(404, {'error': 'không có mặt'})
                q("DELETE FROM faces WHERE id=%s", (d['id'],))
                q("DELETE FROM image_assets WHERE id=%s AND NOT EXISTS (SELECT 1 FROM faces WHERE asset_id=image_assets.id)", (row['asset_id'],))
                q("INSERT INTO history (entity, entity_id, action, data) VALUES ('face', %s, 'delete', %s)", (str(d['id']), json.dumps(row, default=str)))
                return self.send(200, {'ok': True})
            self.send(404, {'error': 'not found'})
        except Exception as e: self.send(500, {'error': str(e)})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8765)); print(f'http://127.0.0.1:{port}'); ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
