"""Cặp mắt đi song song (một khối) + hiệu chỉnh toạ độ đích bằng số đo trên 8 mặt nguồn.
- Mắt: một cặp (hai mắt + mày) neo bằng trọng tâm của cả cặp. Tuỳ chọn: eye_spread (giãn hai mắt ra, px trên mặt nhận), eye_dy (kéo lên/xuống).
- Hiệu chỉnh: đích "nhìn thấy" (giữa hai lòng đen, đáy mũi, tâm môi) là chuẩn; trọng tâm đích = chuẩn - trung bình độ lệch (điểm nhìn thấy - trọng tâm) của các mặt nguồn.
Chạy: python t14_pair.py   -> adult/faceless3.pair.json, f7_sheet.jpg"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
sys.argv = [sys.argv[0]]
import t13_centroid as T13
import t12_anchor as T12
import t9_layers2 as T9
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
NAMES = T12.NAMES; LM = T12.LM; LAY = T12.LAY; face = T12.face; TL0 = T12.TL; CEN = T13.CEN
PJ = os.path.join(A, 'faceless3.pair.json')
def pair_window(n):
    m = LM[n]; ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; return (int(m['eye_L'][0] - 62), int(ey - 58), int(m['eye_R'][0] + 62), int(ey + 44))
PC = {}   # trọng tâm cặp mắt của từng nguồn
for n in NAMES:
    c_ = T13.centroid(LAY[n]['eyes_core'], pair_window(n)); PC[n] = (LM[n]['cx'], c_[1])      # ngang: trục giữa mặt (cặp mắt đối xứng); dọc: trọng tâm mực
def vis(n):
    m = LM[n]; return dict(eyes=((m['eye_L'][0] + m['eye_R'][0]) / 2, (m['eye_L'][1] + m['eye_R'][1]) / 2), nose=tuple(m['nose_bottom']), mouth=tuple(m['mouth']))
def cen(n): return dict(eyes=PC[n], nose=CEN[n]['nose'], mouth=CEN[n]['mouth'])
# ---------- hiệu chỉnh ----------
want = dict(eyes=((TL0['eye_L'][0] + TL0['eye_R'][0]) / 2, TL0['eye_L'][1]), nose=tuple(TL0['nose_bottom']), mouth=tuple(TL0['mouth']))
Wt = TL0['head_w']
if not os.path.exists(PJ):
    off = {k: np.mean([[(vis(n)[k][i] - cen(n)[k][i]) * Wt / LM[n]['head_w'] for i in (0, 1)] for n in NAMES], 0) for k in want}
    P = dict(head_top=TL0['head_top'], chin=TL0['chin'], cx=TL0['cx'], head_w=Wt,
             eyes=[round(float(want['eyes'][0] - off['eyes'][0]), 1), round(float(want['eyes'][1] - off['eyes'][1]), 1)],
             nose=[round(float(want['nose'][0] - off['nose'][0]), 1), round(float(want['nose'][1] - off['nose'][1]), 1)],
             mouth=[round(float(want['mouth'][0] - off['mouth'][0]), 1), round(float(want['mouth'][1] - off['mouth'][1]), 1)],
             eye_spread=0, eye_dy=0, nose_dy=0, mouth_dy=0,
             nhin_thay_muc_tieu=dict(giua_hai_long_den=list(map(float, want['eyes'])), day_mui=list(map(float, want['nose'])), tam_moi=list(map(float, want['mouth']))),
             ghi_chu='eyes/nose/mouth = TRONG TAM bo phan can dat; *_dy keo len(-)/xuong(+); eye_spread gian hai mat (px). Sua tay duoc.')
    json.dump(P, open(PJ, 'w'), indent=1)
P = json.load(open(PJ))
# ---------- đặt ----------
def put(im, layer, box, c_src, c_tgt, f):
    c = layer.crop(box); w, h = max(1, int(round(c.width * f))), max(1, int(round(c.height * f))); c = c.resize((w, h), Image.LANCZOS)
    im.alpha_composite(c, (int(round(c_tgt[0] - (c_src[0] - box[0]) * f)), int(round(c_tgt[1] - (c_src[1] - box[1]) * f))))
def put_pair(im, layer, n, f):
    """Cặp mắt đi song song; eye_spread > 0 thì hai nửa tách ra đối xứng (mỗi bên eye_spread/2)."""
    box = pair_window(n); c = PC[n]; ty = P['eyes'][1] + P['eye_dy']; tx = P['eyes'][0]; sp = P['eye_spread']
    if not sp: put(im, layer, box, c, (tx, ty), f); return
    cx = LM[n]['cx']; l = (box[0], box[1], int(cx), box[3]); r = (int(cx), box[1], box[2], box[3])
    put(im, layer, l, c, (tx - sp / 2, ty), f); put(im, layer, r, c, (tx + sp / 2, ty), f)
def compose(n, detail=False, blush=False):
    m = LM[n]; f = P['head_w'] / m['head_w']; im = face.copy(); Ls = LAY[n]; c = cen(n)
    if blush:
        pink, grey = T9.make_extras(n)
        sx = c['eyes'][0]; sy = (c['eyes'][1] + c['mouth'][1]) / 2; tx = P['eyes'][0]; ty = (P['eyes'][1] + P['mouth'][1]) / 2
        box = (int(sx - 170), int(sy - 90), int(sx + 170), int(sy + 110)); cr = pink.crop(box); cr = cr.resize((int(cr.width * f), int(cr.height * f)), Image.LANCZOS)
        im.alpha_composite(cr, (int(round(tx - (sx - box[0]) * f)), int(round(ty - (sy - box[1]) * f))))
    if detail: put_pair(im, Ls['eyes_shade'], n, f)
    put_pair(im, Ls['eyes_core'], n, f)
    ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; nx, ny = c['nose']; nbox = (int(nx - 56), int(ey - 8), int(nx + 56), int(ny + 40)); tn = (P['nose'][0], P['nose'][1] + P['nose_dy'])
    if detail: put(im, Ls['nose_shade'], nbox, c['nose'], tn, f)
    put(im, Ls['nose_core'], nbox, c['nose'], tn, f)
    mx, my = c['mouth']; mbox = (int(mx - 62), int(my - 32), int(mx + 62), int(my + 36)); tm = (P['mouth'][0], P['mouth'][1] + P['mouth_dy'])
    if detail: put(im, Ls['mouth_shade'], mbox, c['mouth'], tm, f)
    put(im, Ls['mouth_core'], mbox, c['mouth'], tm, f)
    return im
def landed(n):
    """Điểm nhìn thấy của từng bộ phận sau khi đặt (để đo độ đều giữa các mặt)."""
    f = P['head_w'] / LM[n]['head_w']; v = vis(n); c = cen(n); out = {}
    tg = dict(eyes=(P['eyes'][0], P['eyes'][1] + P['eye_dy']), nose=(P['nose'][0], P['nose'][1] + P['nose_dy']), mouth=(P['mouth'][0], P['mouth'][1] + P['mouth_dy']))
    for k in v: out[k] = (tg[k][0] + (v[k][0] - c[k][0]) * f, tg[k][1] + (v[k][1] - c[k][1]) * f)
    return out
if __name__ == '__main__':
    L = {n: landed(n) for n in NAMES}; rep = {}
    for k in ('eyes', 'nose', 'mouth'):
        a = np.array([L[n][k] for n in NAMES]); rep[k] = dict(muc_tieu=[round(float(x), 1) for x in want[k]], trung_binh=[round(float(x), 1) for x in a.mean(0)], lech_chuan_px=[round(float(x), 1) for x in a.std(0)])
    json.dump(rep, open(os.path.join(A, 'pair_report.json'), 'w'), indent=1); print(json.dumps(rep))
    CR = (225, 45, 545, 450); w = 230; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 9, 18 + h * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
    t = face.convert('RGB'); dd = ImageDraw.Draw(t)
    for k, col in (('eyes', (220, 0, 0)), ('nose', (0, 140, 0)), ('mouth', (0, 0, 220))):
        x, y = want[k]; dd.ellipse([x - 5, y - 5, x + 5, y + 5], outline=col, width=2); dd.line([x - 14, y, x + 14, y], fill=col); dd.line([x, y - 14, x, y + 14], fill=col)
    sh.paste(t.crop(CR).resize((w, h), Image.LANCZOS), (0, 18)); d.text((4, 3), 'dich nhin thay', fill=(0, 0, 200))
    for i, n in enumerate(NAMES):
        d.text(((i + 1) * w + 4, 3), n, fill=(180, 0, 0))
        for r, kw in enumerate((dict(), dict(detail=True, blush=True))):
            im = compose(n, **kw); im.convert('RGB').save(os.path.join(A, 'f7_%d_%s.png' % (r, n)))
            sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), ((i + 1) * w, 18 + r * h))
    sh.save(os.path.join(A, 'f7_sheet.jpg'), quality=90)
