"""Ghép nhân vật hoàn chỉnh bằng Python (cùng logic web/index.html): tóc sau + trang phục (cắt, phóng, khớp cổ, chỉnh màu cổ) + mặt (đầu) + skin má + mắt/mày/mũi/miệng + tóc trước.
Dùng: python t87_compose.py  -> char_lib/<tên>.png + char_lib/sheet.jpg"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
import t47_hair_db as DB
from skin_color import recolor_skin
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/char_lib'; os.makedirs(OUT, exist_ok=True); FEATS = ['brows', 'eyes', 'nose', 'mouth']
def q(cur, sql, a=()): cur.execute(sql, a); cols = [c.name for c in cur.description]; return [dict(zip(cols, r)) for r in cur.fetchall()]
DET_SQL = """SELECT d.id, d.face_location_type t, d.name, d.w, d.h, d.anchor_x, d.anchor_y, c.path core, s.path shade, d.props p FROM details d LEFT JOIN image_assets c ON c.id=d.core_asset_id LEFT JOIN image_assets s ON s.id=d.shade_asset_id"""
BASE_DIR = 'base_pick_v2'      # mặt base da đồng nhất #f7e8dc (t90_base_skin.py)
def load_face(cur, code):
    f = q(cur, "SELECT f.id, f.code, f.head_top top, f.chin, f.cx, f.head_w hw, a.path FROM faces f JOIN image_assets a ON a.id=f.asset_id WHERE f.code LIKE %s", (code + '%',))[0]
    f['path'] = f['path'].replace('base_pick/', BASE_DIR + '/'); f['slots'] = {r['face_location_type']: (r['x'], r['y'], r['props']) for r in q(cur, "SELECT face_location_type, x, y, props FROM face_slots WHERE face_id=%s", (f['id'],))}; return f
SHADE_K = None      # (r,g,b) hệ số nhân cho lớp bóng của chi tiết khi đổi màu da base
def img(path, k=None):
    im = Image.open(os.path.join(D, path)).convert('RGBA')
    if k is not None: a = np.asarray(im).astype(float); a[..., :3] = np.clip(a[..., :3] * np.array(k), 0, 255); im = Image.fromarray(a.astype(np.uint8), 'RGBA')
    return im
def paste(cv, im, x, y, w, h, opacity=1.0):
    r = im.resize((max(1, round(w)), max(1, round(h))), Image.LANCZOS)
    if opacity != 1: a = np.asarray(r).copy(); a[..., 3] = np.clip(a[..., 3] * opacity, 0, 255).astype(np.uint8); r = Image.fromarray(a, 'RGBA')
    lay = Image.new('RGBA', cv.size, (0, 0, 0, 0)); lay.paste(r, (round(x), round(y)), r); cv.alpha_composite(lay)
def hair_fit(d, f, kind):
    pts = d['p']['pts']; S = f['slots']; P = lambda k: S['hair_back_bottom' if (k == 'bottom' and kind == 'back') else 'brow_furrow' if k == 'bottom' else 'hair_' + k]; T, L, R, B = P('top'), P('left'), P('right'), P('bottom')
    sx = (R[0] - L[0]) / max(1, pts['right'][0] - pts['left'][0]); sy = (B[1] - T[1]) / max(1, pts['bottom'][1] - pts['top'][1]); return sx, sy, L[0] - pts['left'][0] * sx, T[1] - pts['top'][1] * sy
def draw_feature(cv, f, t, d):
    S = f['slots']; p = d['p']; x, y, pr = S[t]; a = (d['anchor_x'], d['anchor_y']); s = (f['hw'] / p['source_head_w'] if p.get('source_head_w') else 1) * (p.get('scale') or 1) * ((pr or {}).get('scale') or 1)
    L0, T0 = x - a[0] * s, y - a[1] * s; w, h = d['w'] * s, d['h'] * s; gp = (pr or {}).get('gap'); sides = p.get('sides'); nat = abs(sides[1][0] - sides[0][0]) / 2 * s if sides else None
    def one(left, clip=None):
        for path in ([d['shade']] if d['shade'] else []) + [d['core']]:
            im = img(path)
            if clip: a_ = np.asarray(im).copy(); cx = int(clip[1] / s) if False else None
            paste(cv, im, left, T0, w, h)
    if gp is not None and nat is not None and p.get('source_cx') is not None and p.get('rect_in_source'):       # cặp có khoảng cách riêng: tách đôi tại trục giữa
        dl = gp - nat; lx = (p['source_cx'] - p['rect_in_source'][0]) * s
        for path in ([d['shade']] if d['shade'] else []) + [d['core']]:
            im = img(path, SHADE_K if path == d['shade'] else None); r = im.resize((max(1, round(w)), max(1, round(h))), Image.LANCZOS); k = int(round(lx)); arr = np.asarray(r)
            for part, off in ((arr[:, :k], -dl), (arr[:, k:], dl)):
                if part.shape[1] == 0: continue
                lay = Image.new('RGBA', cv.size, (0, 0, 0, 0)); lay.paste(Image.fromarray(part, 'RGBA'), (round(L0 + off + (0 if off < 0 else k)), round(T0))); cv.alpha_composite(lay)
    else: one(L0)
def head_cut(face, ba_img, chin_y, hh):
    """Chỉ giữ ĐẦU (tới cằm + một chút): mép dưới mờ."""
    a = np.asarray(ba_img).copy(); H = a.shape[0]; yv = np.arange(H)[:, None]; y1 = chin_y + 0.05 * hh; a[..., 3] = (a[..., 3] * np.clip((y1 - yv) / 14.0, 0, 1)).astype(np.uint8); return Image.fromarray(a, 'RGBA')
def compose(cur, spec):
    f = load_face(cur, spec['face']); hh = f['chin'] - f['top']; base = img(f['path']); cutp = f['path'].replace('.png', '_cut.png'); basecut = img(cutp)
    paper = tuple(int(v) for v in np.median(np.asarray(base.convert('RGB'))[:6].reshape(-1, 3), 0))
    # thân gốc: đo đường vai + bề rộng vai của thân base để đặt trang phục
    al = np.asarray(basecut)[..., 3] > 40; wid = al.sum(1).astype(float); y_ch = int(f['chin']); rows = np.arange(y_ch, min(al.shape[0], y_ch + int(0.9 * hh))); wmax = wid[rows].max(); ysh = next((int(y) for y in rows if wid[y] >= 0.6 * wmax), y_ch + int(0.25 * hh))
    cloth = Image.open(f"{D}/outfit_lib/{spec.get('cloth_dir', 'cut3')}/{spec['cloth']}.png").convert('RGBA'); cj = json.load(open(f"{D}/outfit_lib/{spec.get('cloth_dir', 'cut3')}/{spec['cloth']}.json")); mk = Image.open(f"{D}/outfit_lib/{spec.get('cloth_dir', 'cut3')}/{spec['cloth']}_skin.png")
    face_col = spec.get('neck_color') or '#%02x%02x%02x' % tuple(int(v) for v in np.median(np.asarray(base.convert('RGB'))[int(f['top'] + 0.30 * hh):int(f['top'] + 0.40 * hh), int(f['cx'] - 30):int(f['cx'] + 30)].reshape(-1, 3), 0))
    cloth = recolor_skin(cloth, mk, face_col, strength=spec.get('neck_strength', 1.0), light=spec.get('neck_light', 0.0))
    s = spec.get('zoom', 1.0) * wmax / cj['shoulder_w']; cw, ch = cloth.width * s, cloth.height * s
    cx0 = f['cx'] - cj['neck'][0] * s; cy0 = ysh - cj['src_shoulder_y'] * s - spec.get('neck_up', 0.10) * hh      # nâng lên để mép trên cổ nấp sau hàm
    H = int(max(base.height, cy0 + ch)) + 10; W = base.width
    cv = Image.new('RGBA', (W, H), paper + (255,))
    if spec.get('back'):
        d = spec['_back']; sx, sy, x, y = hair_fit(d, f, 'back'); paste(cv, img(d['core']), x, y, d['w'] * sx, d['h'] * sy)
    paste(cv, cloth, cx0, cy0, cw, ch)
    head = head_cut(f, basecut, f['chin'], hh); lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); lay.alpha_composite(head); cv.alpha_composite(lay)
    if spec.get('_tint'):
        d = spec['_tint']; pts = d['p']['pts']; Lf, Rf = f['slots']['skin_cheek_l'], f['slots']['skin_cheek_r']; s2 = np.hypot(Rf[0] - Lf[0], Rf[1] - Lf[1]) / max(1, np.hypot(pts['right'][0] - pts['left'][0], pts['right'][1] - pts['left'][1]))
        x = (Lf[0] + Rf[0]) / 2 - (pts['left'][0] + pts['right'][0]) / 2 * s2; y = (Lf[1] + Rf[1]) / 2 - (pts['left'][1] + pts['right'][1]) / 2 * s2; paste(cv, img(d['core']), x, y, d['w'] * s2, d['h'] * s2, d['p'].get('opacity', 1.0) * spec.get('tint_opacity', 1.3))
    for t in FEATS:
        if spec['_feats'].get(t): draw_feature(cv, f, t, spec['_feats'][t])
    if spec.get('front'):
        d = spec['_front']; sx, sy, x, y = hair_fit(d, f, 'front'); paste(cv, img(d['core']), x, y, d['w'] * sx, d['h'] * sy)
    yb = int(min(H, f['chin'] + spec.get('crop_hh', 1.8) * hh)); cv = cv.crop((0, 0, W, yb)); H = yb
    x0 = int(f['cx'] - 1.9 * wmax / 2 * max(1, spec.get('zoom', 1.0))); x1 = int(f['cx'] + 1.9 * wmax / 2 * max(1, spec.get('zoom', 1.0))); return cv.convert('RGB').crop((max(0, x0), 0, min(W, x1), H)), face_col
def pick(cur, t, like):
    r = q(cur, DET_SQL + " WHERE d.face_location_type=%s AND d.name LIKE %s ORDER BY d.id LIMIT 1", (t, like)); return r[0] if r else None
def feats_for(cur, face_code, idx):
    f = load_face(cur, face_code); cmb = q(cur, "SELECT id FROM combos WHERE face_id=%s ORDER BY id", (f['id'],))
    if not cmb: return {}
    cid = cmb[idx % len(cmb)]['id']; items = q(cur, "SELECT face_location_type t, detail_id FROM combo_items WHERE combo_id=%s", (cid,)); out = {}
    for it in items:
        if it['t'] in FEATS: out[it['t']] = q(cur, DET_SQL + " WHERE d.id=%s", (it['detail_id'],))[0]
    return out
RECIPES = [
 dict(name='tieu_thu', face='f03', combo=0, cloth='ds3a__chap_tay__nu', back='Tóc sau: Uốn nhẹ / 1', front='%Hở trán tóc mai dài%', tint='%dao / go_ma%'),
 dict(name='nho_sinh', face='f02', combo=1, cloth='ds4a__tay_sau_lung__nu', back='Tóc sau: Đuôi ngựa cao / 1', front='%Hở trán ngôi giữa (Gemini)%', tint='%san_ho / cheo%'),
 dict(name='tieu_nhi', face='f01', combo=2, cloth='ds2a__chap_tay__nu', back='Tóc sau: Một bím / 1', front='%Rẽ lệch 7:3%', tint='%san_ho / tron%'),
 dict(name='thuong_nhan', face='f04', combo=3, cloth='ds2b__cam_quan__nu', back='Tóc sau: Thẳng ngang vai / 1', front='%Hở trán vuốt gọn%', tint='%dao / oval_ngang%'),
 dict(name='tho_ren', face='f08', combo=4, cloth='ds1b__hai_tay_chong_eo__nu', back='Tóc sau: Bob / 1', front='%Mái xéo dài%', tint='%mo / oval_ngang%'),
 dict(name='phu_nhan', face='f03', combo=5, cloth='ds3b__chap_tay__nu', back='Tóc sau: Búi cao buộc trâm / 1', front='%Hiệp nữ vuốt ra sau%', tint='%san_ho / tron%'),
]
if __name__ == '__main__':
    only = sys.argv[1:]; cells = []
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for r in RECIPES:
            if only and r['name'] not in only: continue
            spec = dict(r); spec['_back'] = pick(cur, 'hair_back', r['back']); spec['_front'] = pick(cur, 'hair_front', r['front']); spec['_tint'] = pick(cur, 'cheek_tint', r['tint']); spec['_feats'] = feats_for(cur, r['face'], r['combo'])
            miss = [k for k in ('_back', '_front', '_tint') if not spec[k]]; print(r['name'], 'thiếu' if miss else 'ok', miss)
            if miss: continue
            im, col = compose(cur, spec); im.save(f"{OUT}/{r['name']}.png"); cells.append((r['name'], im)); print('  màu cổ ->', col, im.size)
    if cells:
        h = max(c[1].height for c in cells); w = max(c[1].width for c in cells); sh = Image.new('RGB', (len(cells) * (w + 6), h + 16), (240, 236, 228))
        for i, (n, im) in enumerate(cells): sh.paste(im, (i * (w + 6), 14)); ImageDraw.Draw(sh).text((i * (w + 6) + 4, 1), n, fill=(150, 0, 0))
        sh.save(OUT + '/sheet.jpg', quality=90)
