"""Tóc sau KHỐI ĐẶC kiểu thả xuống: cắt bỏ phần trên (phần nằm sau đầu), giữ phần buông xuống, rồi ghép tạm với tóc trước (front2) lên mặt -> hair_lib/backcut_preview.jpg
CUT = tỉ lệ chiều cao bị cắt ở trên; FADE = vùng làm mờ mép cắt; TOP_AT = vị trí mép cắt trên mặt (tỉ lệ từ đỉnh đầu); W_K = bề rộng tóc ở mép cắt so với bề rộng đầu."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
import t45_hair_combo as T, t42_combo as C, t40_hair as H, t49_hair_split_combo as S
D = C.D; HL = D + '/hair_lib'
def cut_top(path, cut, fade):
    im = T.cut_hair(path, 'back'); a = np.asarray(im).copy(); h = a.shape[0]; y0 = int(h * cut); fh = max(1, int(h * fade))
    a = a[y0:]; ramp = np.clip(np.arange(a.shape[0]) / fh, 0, 1)[:, None]; a[..., 3] = (a[..., 3] * ramp).astype(np.uint8)
    ys, xs = np.where(a[..., 3] > 12); return Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'RGBA')
def place_cut(cv, im, face, top_at=0.42, w_k=1.28):
    a = np.asarray(im)[..., 3] > 80; r = int(im.height * 0.06); xs = np.where(a[r])[0]; wo = (xs.max() - xs.min()) if len(xs) > 1 else im.width; xc = (xs.max() + xs.min()) / 2 if len(xs) > 1 else im.width / 2
    s = float(np.clip(face['hw'] * w_k / max(wo, 1), 0.2, 3)); hh = face['chin'] - face['top']; S.put(cv, im, s, round(face['cx'] - xc * s), round(face['top'] + top_at * hh))
BACKS = [('layer_2', .30), ('sheet_1', .30), ('rear_2', .28), ('layer_1', .26), ('sheet_2', .30), ('layer_3', .30)]
FRONTS = ['hotran_1', 'rem_1', 'bang_2', 'toc_mai_2', 'hotran_1', 'rem_1']
if __name__ == '__main__':
    with psycopg.connect(C.DSN) as con, con.cursor() as cur:
        faces, det = C.load(cur); cur.execute("SELECT id, face_id FROM combos ORDER BY id"); cmb = cur.fetchall()
        cur.execute("SELECT combo_id, face_location_type, detail_id FROM combo_items"); items = {}
        for cid, t, did in cur.fetchall(): items.setdefault(cid, {})[t] = did
    byid = {d['id']: d for t in det for d in det[t]}; fb = {f['id']: f for f in faces}; cells = []
    for i, ((bn, cut), fn) in enumerate(zip(BACKS, FRONTS)):
        cid, fid = cmb[(i * 5 + 2) % len(cmb)]; face = fb[fid]; pick = {t: byid[d] for t, d in items[cid].items() if d in byid}
        base = Image.open(os.path.join(D, face['path'])).convert('RGB'); ba = Image.fromarray((H.body_alpha(base) * 255).astype(np.uint8)); paper = tuple(int(x) for x in np.median(np.asarray(base)[:6].reshape(-1, 3), 0))
        cv = Image.new('RGBA', base.size, paper + (255,)); place_cut(cv, cut_top(f'{HL}/back_solid/{bn}.png', cut, 0.07), face)
        body = base.convert('RGBA'); body.putalpha(ba); C_ = Image.new('RGBA', base.size, (0, 0, 0, 0)); C_.alpha_composite(body)
        for t in C.FEATS:
            if t in pick: C.place(C_, face, t, pick[t])
        cv.alpha_composite(C_); S.front_layer(cv, T.cut_hair(f'{HL}/front2/{fn}.png', 'back'), face)
        x0, x1 = int(face['cx'] - 1.6 * face['hw']), int(face['cx'] + 1.6 * face['hw']); cells.append((f'{bn} cắt {int(cut*100)}% + {fn} {face["code"][:3]}', cv.convert('RGB').crop((x0, 0, x1, base.height))))
    w, h = cells[0][1].size; cols = 3; rows = (len(cells) + cols - 1) // cols; sh = Image.new('RGB', (cols * (w + 4), rows * (h + 4)), 'white')
    for i, (lb, im) in enumerate(cells):
        sh.paste(im, ((i % cols) * (w + 4), (i // cols) * (h + 4))); ImageDraw.Draw(sh).text(((i % cols) * (w + 4) + 4, (i // cols) * (h + 4) + 2), lb, fill=(255, 0, 0))
    sh.save(HL + '/backcut_preview.jpg', quality=90); print(HL + '/backcut_preview.jpg')
