"""Tạo tổ hợp mặt (mày + mắt + mũi + miệng) trên 5 mặt, ghép đúng công thức của trang chỉnh (tỉ lệ theo bề rộng đầu x tỉ lệ chi tiết x tỉ lệ điểm gán, khoảng cách cặp, trọng tâm).
Lưu DB (combos + combo_items, draft) và ảnh combos/<id>.png + bảng combos/sheet_<n>.jpg.   Dùng: python t42_combo.py <số_tổ_hợp_mỗi_mặt> [seed]"""
import os, sys, json, random, numpy as np, psycopg
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/combos'; os.makedirs(OUT, exist_ok=True)
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
FEATS = ['brows', 'eyes', 'nose', 'mouth']       # thứ tự vẽ dưới -> trên
def load(cur):
    cur.execute("SELECT id, code, asset_id, head_top, chin, cx, head_w FROM faces ORDER BY id"); faces = [dict(zip(('id', 'code', 'asset', 'top', 'chin', 'cx', 'hw'), r)) for r in cur.fetchall()]
    cur.execute("SELECT path FROM image_assets WHERE id=%s", (faces[0]['asset'],))
    for f in faces:
        cur.execute("SELECT path FROM image_assets WHERE id=%s", (f['asset'],)); f['path'] = cur.fetchone()[0]
        cur.execute("SELECT face_location_type, x, y, props FROM face_slots WHERE face_id=%s", (f['id'],)); f['slots'] = {r[0]: dict(x=float(r[1]), y=float(r[2]), props=r[3] or {}) for r in cur.fetchall()}
    cur.execute("""SELECT d.id, d.face_location_type, d.name, d.w, d.h, d.anchor_x, d.anchor_y, d.props, c.path, s.path FROM details d
                   LEFT JOIN image_assets c ON c.id=d.core_asset_id LEFT JOIN image_assets s ON s.id=d.shade_asset_id WHERE d.status<>'rejected' AND d.face_location_type = ANY(%s) ORDER BY d.id""", (FEATS,))
    det = {t: [] for t in FEATS}
    for did, t, name, w, h, ax, ay, pr, core, shade in cur.fetchall():
        det[t].append(dict(id=did, name=name, w=w, h=h, ax=float(ax), ay=float(ay), props=pr or {}, core=core, shade=shade))
    return faces, det
def place(canvas, face, t, d):
    sl = face['slots'].get(t)
    if not sl: return
    pr = d['props']; s = (face['hw'] / pr['source_head_w'] if pr.get('source_head_w') else 1.0) * float(pr.get('scale', 1)) * float(sl['props'].get('scale', 1))
    L0, T0 = sl['x'] - d['ax'] * s, sl['y'] - d['ay'] * s; W, H = max(1, round(d['w'] * s)), max(1, round(d['h'] * s))
    gap = sl['props'].get('gap'); sides = pr.get('sides'); scx = pr.get('source_cx'); rx0 = (pr.get('rect_in_source') or [None])[0]
    for path in (d['shade'], d['core']):
        if not path: continue
        im = Image.open(os.path.join(D, path)).convert('RGBA').resize((W, H), Image.LANCZOS)
        if gap is not None and sides and scx is not None and rx0 is not None:       # cặp có khoảng cách riêng: tách đôi ở trục giữa rồi dạt ra / thu vào
            nat = abs(sides[1][0] - sides[0][0]) / 2 * s; dl = float(gap) - nat; lx = int(round((scx - rx0) * s))
            lx = min(max(lx, 0), W)
            if lx > 0: canvas.alpha_composite(im.crop((0, 0, lx, H)), (round(L0 - dl), round(T0)))
            if lx < W: canvas.alpha_composite(im.crop((lx, 0, W, H)), (round(L0 + dl + lx), round(T0)))
        else: canvas.alpha_composite(im, (round(L0), round(T0)))
def render(face, pick):
    cv = Image.open(os.path.join(D, face['path'])).convert('RGBA')
    for t in FEATS:
        if t in pick: place(cv, face, t, pick[t])
    x0, x1 = int(face['cx'] - 0.62 * face['hw']), int(face['cx'] + 0.62 * face['hw']); y0, y1 = int(face['top'] - 6), int(face['chin'] + 24)
    return cv.convert('RGB').crop((x0, y0, x1, y1))
if __name__ == '__main__':
    per = int(sys.argv[1]) if len(sys.argv) > 1 else 6; rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 7)
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        faces, det = load(cur); pools = {}
        for t in FEATS: L = det[t][:]; rnd.shuffle(L); pools[t] = L
        total = per * len(faces); cells = []; k = 0
        for fi in range(per):                      # xoay vòng qua các mặt để mỗi chi tiết xuất hiện ở nhiều mặt khác nhau
            for f in faces:
                pick = {t: pools[t][k % len(pools[t])] for t in FEATS}; k += 1
                cur.execute("INSERT INTO combos (face_id, name, status) VALUES (%s,%s,'draft') RETURNING id", (f['id'], f"Tổ hợp {f['code']} #{fi + 1}")); cid = cur.fetchone()[0]
                for t, d in pick.items(): cur.execute("INSERT INTO combo_items (combo_id, face_location_type, detail_id) VALUES (%s,%s,%s)", (cid, t, d['id']))
                im = render(f, pick); im.save(f'{OUT}/{cid}.png'); cells.append((cid, f['code'], im))
    w, h = max(c[2].width for c in cells), max(c[2].height for c in cells); cols = 5; rows = (len(cells) + cols - 1) // cols
    for part in range(0, len(cells), 20):
        sub = cells[part:part + 20]; sh = Image.new('RGB', (cols * (w + 4), ((len(sub) + cols - 1) // cols) * (h + 4)), 'white')
        for i, (cid, code, im) in enumerate(sub):
            sh.paste(im, ((i % cols) * (w + 4), (i // cols) * (h + 4))); ImageDraw.Draw(sh).text(((i % cols) * (w + 4) + 4, (i // cols) * (h + 4) + 2), f'#{cid} {code[:3]}', fill=(255, 0, 0))
        p = f'{OUT}/sheet_{part // 20 + 1}.jpg'; sh.save(p, quality=90); print(p)
    print('đã tạo', len(cells), 'tổ hợp')
