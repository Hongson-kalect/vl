"""Vẽ chữ thập: ĐỎ = vị trí đích trên khuôn mặt, XANH LÁ = trọng tâm khối mực của chi tiết đo lại trên ảnh ghép. Kèm file chỉnh tay theo từng mặt.
adult/adjust.json: {"base": {"eyes": [dx, dy], "nose": [dx, dy], "mouth": [dx, dy]}, ...} (px trên mặt nhận, dương = sang phải / xuống). Chạy: python t16_cross.py"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
sys.argv = [sys.argv[0]]
import t15_landmark as T15
import t14_pair as T14
import t13_centroid as T13
D = os.path.dirname(__file__); A = os.path.join(D, 'adult')
NAMES = T15.NAMES; LM = T15.LM; LAY = T15.LAY; LMK = T15.LMK; J = T15.J; PC = T14.PC; face = T15.face
ADJ = os.path.join(A, 'adjust.json')
if not os.path.exists(ADJ): json.dump({n: dict(eyes=[0, 0], nose=[0, 0], mouth=[0, 0]) for n in NAMES}, open(ADJ, 'w'), indent=1)
AD = json.load(open(ADJ))
T14.P.update(eyes=J['eyes'], eye_spread=J['eye_spread'], eye_dy=J['eye_dy'])
def tgt(n):
    a = AD[n]; return dict(eyes=(J['eyes'][0] + a['eyes'][0], J['eyes'][1] + J['eye_dy'] + a['eyes'][1]),
                           nose=(J['nose_tip'][0] + a['nose'][0], J['nose_tip'][1] + J['nose_dy'] + a['nose'][1]),
                           mouth=(J['mouth_mid'][0] + a['mouth'][0], J['mouth_mid'][1] + J['mouth_dy'] + a['mouth'][1]))
def placed(n, canvas):
    """Đặt riêng từng chi tiết (lõi mực) lên khung `canvas` theo toạ độ đích đã chỉnh; trả về ảnh từng chi tiết."""
    m = LM[n]; f = J['head_w'] / m['head_w']; k = LMK[n]; Ls = LAY[n]; t = tgt(n); out = {}
    im = canvas.copy(); T14.P['eyes'] = [t['eyes'][0], t['eyes'][1]]; T14.P['eye_dy'] = 0; T14.put_pair(im, Ls['eyes_core'], n, f); out['eyes'] = im
    im = canvas.copy(); ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; nx, ny = k['nose_tip']; T15.put(im, Ls['nose_core'], (int(nx - 56), int(ey - 8), int(nx + 56), int(ny + 44)), (nx, ny), t['nose'], f); out['nose'] = im
    im = canvas.copy(); mx, my = k['mouth_mid']; T15.put(im, Ls['mouth_core'], (int(mx - 62), int(my - 34), int(mx + 62), int(my + 40)), (mx, my), t['mouth'], f); out['mouth'] = im
    return out
def cross(d, p, col, S, CR, r=18):
    X = (p[0] - CR[0]) * S; Y = (p[1] - CR[1]) * S; d.line([X - r, Y, X + r, Y], fill=col, width=1); d.line([X, Y - r, X, Y + r], fill=col, width=1)
if __name__ == '__main__':
    blank = Image.new('RGBA', face.size, (0, 0, 0, 0)); CR = (240, 200, 535, 400); S = 2; w, h = (CR[2] - CR[0]) * S, (CR[3] - CR[1]) * S
    tiles = []; rep = {}
    for n in NAMES:
        P = placed(n, blank); t = tgt(n); full = face.copy()
        for k in ('eyes', 'nose', 'mouth'): full.alpha_composite(P[k])
        im = full.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS); d = ImageDraw.Draw(im); rep[n] = {}
        for k in ('eyes', 'nose', 'mouth'):
            c = T13.centroid(P[k]); cross(d, t[k], (230, 0, 0), S, CR, 22); cross(d, c, (0, 170, 0), S, CR, 14)
            rep[n][k] = [round(c[0] - t[k][0], 1), round(c[1] - t[k][1], 1)]
        d.text((4, 3), n, fill=(0, 0, 220)); tiles.append(im)
    cols = 2; rows = 4; sh = Image.new('RGB', (w * cols, (h + 16) * rows), (252, 250, 245)); dd = ImageDraw.Draw(sh)
    for i, (n, t) in enumerate(zip(NAMES, tiles)):
        x, y = (i % cols) * w, (i // cols) * (h + 16); sh.paste(t, (x, y))
        r = rep[n]; dd.text((x + 4, y + h + 2), 'xanh - do (px): mat %s | mui %s | mieng %s' % (tuple(r['eyes']), tuple(r['nose']), tuple(r['mouth'])), fill=(0, 0, 0))
    sh.save(os.path.join(A, 'f9_cross.jpg'), quality=90); json.dump(rep, open(os.path.join(A, 'f9_offsets.json'), 'w'), indent=1)
    print(json.dumps(rep))
