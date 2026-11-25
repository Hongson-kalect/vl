"""t246b: bộ ghép thử bằng Python (mô phỏng demo/ghep.js phần mày/mắt/mũi/miệng) để dựng bảng xem.
  compose(cur, face_code, {'eyes': id, 'brows': id, 'nose': id, 'mouth': id}, crop=True) -> PIL.Image (RGBA, cắt vùng mặt)"""
import os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB
D = DB.D
FEATS = ['brows', 'eyes', 'nose', 'mouth']
_cache = {}


def img(rel):
    if rel not in _cache: _cache[rel] = Image.open(os.path.join(D, rel)).convert('RGBA')
    return _cache[rel]


def face_info(cur, code):
    cur.execute("SELECT f.id,a.path,f.head_w FROM faces f JOIN image_assets a ON a.id=f.asset_id WHERE f.code=%s", (code,))
    fid, path, hw = cur.fetchone()
    cur.execute("SELECT face_location_type,x,y,props FROM face_slots WHERE face_id=%s", (fid,))
    return dict(path=path, hw=hw, slots={t: (x, y, p or {}) for t, x, y, p in cur.fetchall()})


def det_info(cur, did, shade_rel=None):
    cur.execute("""SELECT d.face_location_type,d.anchor_x,d.anchor_y,d.props,c.path,s.path FROM details d JOIN image_assets c ON c.id=d.core_asset_id
                   LEFT JOIN image_assets s ON s.id=d.shade_asset_id WHERE d.id=%s""", (did,))
    t, ax, ay, p, core, sh = cur.fetchone()
    return dict(t=t, ax=ax, ay=ay, p=p, core=core, sh=sh)


def put(cv, im, x, y):
    lay = Image.new('RGBA', cv.size, (0, 0, 0, 0)); lay.paste(im, (int(round(x)), int(round(y)))); cv.alpha_composite(lay)


def compose(cur, code, ids, crop=True, bg=None):
    f = face_info(cur, code); cv = img(f['path']).copy()
    for t in FEATS:
        if ids.get(t) is None or t not in f['slots']: continue
        d = det_info(cur, ids[t]); sx, sy, sp = f['slots'][t]; p = d['p']
        s = (f['hw'] / p['source_head_w'] if p.get('source_head_w') else 1) * (p.get('scale') or 1) * sp.get('scale', 1)
        L0 = sx - d['ax'] * s; T0 = sy - d['ay'] * s
        ims = [img(r) for r in (d['sh'], d['core']) if r]; gp = sp.get('gap')
        nat = abs(p['sides'][1][0] - p['sides'][0][0]) / 2 * s if p.get('sides') else None
        for im in ims:
            dw = im.width * s; dh = im.height * s
            if gp is not None and nat is not None and p.get('source_cx') is not None and p.get('rect_in_source'):
                dl = gp - nat; lx = (p['source_cx'] - p['rect_in_source'][0]) * s; cut = max(1, round(lx / s))
                a = im.crop((0, 0, cut, im.height)).resize((max(1, round(lx)), max(1, round(dh))), Image.LANCZOS)
                b = im.crop((cut, 0, im.width, im.height)).resize((max(1, round(dw - lx)), max(1, round(dh))), Image.LANCZOS)
                put(cv, a, L0 - dl, T0); put(cv, b, L0 + lx + dl, T0)
            else:
                put(cv, im.resize((max(1, round(dw)), max(1, round(dh))), Image.LANCZOS), L0, T0)
    if crop:
        cx = f['slots']['eyes'][0]; y0 = f['slots']['brows'][1] - 70; y1 = f['slots']['mouth'][1] + 60
        cv = cv.crop((int(cx - 150), int(y0), int(cx + 150), int(y1)))
    return cv
