"""Ghép TẠM tóc theo hướng mới (tóc trước phủ đỉnh đầu + tóc sau chỉ phần nhô ra) lên mặt đã có mày mắt mũi miệng -> hair_lib/split_preview.jpg
Tóc sau: co sao cho khoảng trống giữa (ở hàng giữa ảnh) = BACK_K * bề rộng đầu; đặt chỗ trống bắt đầu ở đỉnh đầu.  Tóc trước: bề rộng ngoài ở 20% chiều cao ảnh = FRONT_K * bề rộng đầu; mép trên tóc ở đỉnh đầu."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
import t45_hair_combo as T, t42_combo as C, t40_hair as H
D = C.D; HL = D + '/hair_lib'; BACK_K, FRONT_K = 1.22, 1.12
BACKS = {'bui2': 'back2/bui_2.png', 'xuoi2': 'back2/xuoi_2.png', 'bong1': 'back2/bong_1.png', 'hai2': 'back2/haibui_2.png', 'nua3': 'back2/nuabui_3.png', 'bong2': 'back2/bong_2.png'}
FRONTS = {'hotran1': 'front2/hotran_1.png', 'rem1': 'front2/rem_1.png', 'bang2': 'front2/bang_2.png', 'tm2': 'front2/toc_mai_2.png', 'tm1': 'front2/toc_mai_1.png', 'bang3': 'front2/bang_3.png'}
PAIRS = [('bui2', 'hotran1'), ('xuoi2', 'rem1'), ('bong1', 'bang2'), ('hai2', 'tm2'), ('nua3', 'tm1'), ('bong2', 'hotran1'), ('xuoi2', 'bang3'), ('bui2', 'rem1')]
def put(cv, im, s, x, y):
    r = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS); lay = Image.new('RGBA', cv.size, (0, 0, 0, 0)); lay.paste(r, (x, y), r); cv.alpha_composite(lay)
def back_layer(cv, im, face):
    wv, xc, ytop = T.void_info(im, 0.5); s = float(np.clip(face['hw'] * BACK_K / max(wv, 1), 0.2, 3)); put(cv, im, s, round(face['cx'] - xc * s), round(face['top'] - 0.02 * (face['chin'] - face['top']) - ytop * s))
def front_layer(cv, im, face):
    a = np.asarray(im)[..., 3] > 120; r = int(im.height * 0.2); xs = np.where(a[r])[0]; wo = (xs.max() - xs.min()) if len(xs) > 1 else im.width; xc = (xs.max() + xs.min()) / 2 if len(xs) > 1 else im.width / 2
    s = float(np.clip(face['hw'] * FRONT_K / max(wo, 1), 0.2, 3)); put(cv, im, s, round(face['cx'] - xc * s), round(face['top'] - 0.03 * (face['chin'] - face['top'])))
if __name__ == '__main__':
    with psycopg.connect(C.DSN) as con, con.cursor() as cur:
        faces, det = C.load(cur); cur.execute("SELECT id, face_id FROM combos ORDER BY id"); cmb = cur.fetchall()
        cur.execute("SELECT combo_id, face_location_type, detail_id FROM combo_items"); items = {}
        for cid, t, did in cur.fetchall(): items.setdefault(cid, {})[t] = did
    byid = {d['id']: d for t in det for d in det[t]}; fb = {f['id']: f for f in faces}; cells = []
    for i, (bk, fk) in enumerate(PAIRS):
        cid, fid = cmb[(i * 3 + 1) % len(cmb)]; face = fb[fid]; pick = {t: byid[d] for t, d in items[cid].items() if d in byid}
        base = Image.open(os.path.join(D, face['path'])).convert('RGB'); ba = Image.fromarray((H.body_alpha(base) * 255).astype(np.uint8)); paper = tuple(int(x) for x in np.median(np.asarray(base)[:6].reshape(-1, 3), 0))
        cv = Image.new('RGBA', base.size, paper + (255,)); back_layer(cv, T.cut_hair(f'{HL}/{BACKS[bk]}', 'back'), face)
        body = base.convert('RGBA'); body.putalpha(ba); C_ = Image.new('RGBA', base.size, (0, 0, 0, 0)); C_.alpha_composite(body)
        for t in C.FEATS:
            if t in pick: C.place(C_, face, t, pick[t])
        cv.alpha_composite(C_); front_layer(cv, T.cut_hair(f'{HL}/{FRONTS[fk]}', 'back'), face)
        x0, x1 = int(face['cx'] - 1.5 * face['hw']), int(face['cx'] + 1.5 * face['hw']); cells.append((f'{bk}+{fk} {face["code"][:3]}', cv.convert('RGB').crop((x0, 0, x1, base.height))))
    w, h = cells[0][1].size; cols = 4; rows = (len(cells) + cols - 1) // cols; sh = Image.new('RGB', (cols * (w + 4), rows * (h + 4)), 'white')
    for i, (lb, im) in enumerate(cells):
        sh.paste(im, ((i % cols) * (w + 4), (i // cols) * (h + 4))); ImageDraw.Draw(sh).text(((i % cols) * (w + 4) + 4, (i // cols) * (h + 4) + 2), lb, fill=(255, 0, 0))
    sh.save(HL + '/split_preview.jpg', quality=90); print(HL + '/split_preview.jpg')
