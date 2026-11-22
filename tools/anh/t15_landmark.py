"""Neo bộ phận theo điểm mốc giải phẫu: mũi = chóp mũi (giữa hai lỗ mũi), miệng = trung điểm hai khoé môi; mắt = cặp song song như trước.
Chạy: python t15_landmark.py -> adult/landmark_check.jpg (kiểm điểm trên mặt nguồn), adult/f8_sheet.jpg, adult/faceless3.anchors.json"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.argv = [sys.argv[0]]
import t14_pair as T14
import t13_centroid as T13
import t12_anchor as T12
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
NAMES = T12.NAMES; LM = T12.LM; LAY = T12.LAY; face = T12.face; CEN = T13.CEN; PC = T14.PC; P14 = T14.P
AJ = os.path.join(A, 'faceless3.anchors.json')

def nose_tip(n):
    """Chóp mũi = điểm giữa hai lỗ mũi: trung điểm hai cụm nét lỗ mũi (hai cụm lớn nhất, trái/phải trục); nếu dính liền thì lấy giữa cụm, y ở 40% từ trên xuống."""
    a = np.asarray(LAY[n]['nose_core'])[..., 3].astype(float) / 255; m = a > 0.3
    lab, k = ndi.label(m); cx = LM[n]['cx']
    comps = []
    for i in range(1, k + 1):
        ys, xs = np.where(lab == i)
        if len(ys) >= 20: comps.append((len(ys), xs.mean(), ys.mean(), xs.min(), xs.max(), ys.min(), ys.max()))
    L = [c for c in comps if c[1] < cx - 3]; R = [c for c in comps if c[1] > cx + 3]
    if L and R:
        l = max(L); r = max(R); return ((l[1] + r[1]) / 2, (l[2] + r[2]) / 2), 'hai lỗ mũi'
    ys, xs = np.where(m); return (float(xs.mean()), float(ys.min() + 0.4 * (ys.max() - ys.min()))), 'dính liền'
def mouth_corners(n):
    """Khoé môi: hai đầu trái/phải của nét môi; điểm = trung bình y các điểm mực trong 5px ở mỗi đầu."""
    a = np.asarray(LAY[n]['mouth_core'])[..., 3].astype(float) / 255; ys, xs = np.where(a > 0.6)       # chỉ lấy nét mực đậm, bỏ vệt mờ kéo dài hai bên
    x0, x1 = float(np.percentile(xs, 1.5)), float(np.percentile(xs, 98.5))
    cl = (x0 + 2, float(ys[xs <= x0 + 6].mean())); cr = (x1 - 2, float(ys[xs >= x1 - 6].mean()))
    return cl, cr
LMK = {}
for n in NAMES:
    tip, how = nose_tip(n); cl, cr = mouth_corners(n); mid = ((cl[0] + cr[0]) / 2, (cl[1] + cr[1]) / 2)
    LMK[n] = dict(nose_tip=[round(tip[0], 1), round(tip[1], 1)], nose_how=how, mouth_corner_L=[round(cl[0], 1), round(cl[1], 1)], mouth_corner_R=[round(cr[0], 1), round(cr[1], 1)], mouth_mid=[round(mid[0], 1), round(mid[1], 1)], mouth_w=round(float(cr[0] - cl[0]), 1))
json.dump(LMK, open(OUT + '/landmarks2.json', 'w'), indent=1)
# ---------- đích: giữ vị trí tổng thể cũ (đáy mũi / tâm môi nhìn thấy), chuyển sang điểm mốc mới ----------
Wt = P14['head_w']
if not os.path.exists(AJ):
    f = {n: Wt / LM[n]['head_w'] for n in NAMES}
    dn = np.mean([[(LMK[n]['nose_tip'][i] - LM[n]['nose_bottom'][i]) * f[n] for i in (0, 1)] for n in NAMES], 0)
    dm = np.mean([[(LMK[n]['mouth_mid'][i] - LM[n]['mouth'][i]) * f[n] for i in (0, 1)] for n in NAMES], 0)
    J = dict(head_w=Wt, cx=P14['cx'], eyes=P14['eyes'], eye_spread=0, eye_dy=0,
             nose_tip=[round(P14['nhin_thay_muc_tieu']['day_mui'][0] + float(dn[0]), 1), round(P14['nhin_thay_muc_tieu']['day_mui'][1] + float(dn[1]), 1)],
             mouth_mid=[round(P14['nhin_thay_muc_tieu']['tam_moi'][0] + float(dm[0]), 1), round(P14['nhin_thay_muc_tieu']['tam_moi'][1] + float(dm[1]), 1)],
             nose_dy=0, mouth_dy=0, ghi_chu='nose_tip = chop mui giua hai lo mui; mouth_mid = trung diem hai khoe moi; eyes = trong tam cap mat. Sua tay duoc.')
    json.dump(J, open(AJ, 'w'), indent=1)
J = json.load(open(AJ))
def put(im, layer, box, c_src, c_tgt, f):
    c = layer.crop(box); w, h = max(1, int(round(c.width * f))), max(1, int(round(c.height * f))); c = c.resize((w, h), Image.LANCZOS)
    im.alpha_composite(c, (int(round(c_tgt[0] - (c_src[0] - box[0]) * f)), int(round(c_tgt[1] - (c_src[1] - box[1]) * f))))
def compose(n, detail=False, blush=False):
    m = LM[n]; f = J['head_w'] / m['head_w']; im = face.copy(); Ls = LAY[n]; k = LMK[n]
    T14.P.update(eyes=J['eyes'], eye_spread=J['eye_spread'], eye_dy=J['eye_dy'])
    if blush:
        import t9_layers2 as T9; pink, grey = T9.make_extras(n)
        sx = PC[n][0]; sy = (PC[n][1] + k['mouth_mid'][1]) / 2; tx = J['eyes'][0]; ty = (J['eyes'][1] + J['mouth_mid'][1]) / 2
        box = (int(sx - 170), int(sy - 90), int(sx + 170), int(sy + 110)); cr = pink.crop(box); cr = cr.resize((int(cr.width * f), int(cr.height * f)), Image.LANCZOS)
        im.alpha_composite(cr, (int(round(tx - (sx - box[0]) * f)), int(round(ty - (sy - box[1]) * f))))
    if detail: T14.put_pair(im, Ls['eyes_shade'], n, f)
    T14.put_pair(im, Ls['eyes_core'], n, f)
    ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; nx, ny = k['nose_tip']; nbox = (int(nx - 56), int(ey - 8), int(nx + 56), int(ny + 44)); tn = (J['nose_tip'][0], J['nose_tip'][1] + J['nose_dy'])
    if detail: put(im, Ls['nose_shade'], nbox, (nx, ny), tn, f)
    put(im, Ls['nose_core'], nbox, (nx, ny), tn, f)
    mx, my = k['mouth_mid']; mbox = (int(mx - 62), int(my - 34), int(mx + 62), int(my + 40)); tm = (J['mouth_mid'][0], J['mouth_mid'][1] + J['mouth_dy'])
    if detail: put(im, Ls['mouth_shade'], mbox, (mx, my), tm, f)
    put(im, Ls['mouth_core'], mbox, (mx, my), tm, f)
    return im
if __name__ == '__main__':
    # --- kiểm tra điểm mốc trên mặt nguồn ---
    tiles = []
    for n in NAMES:
        src = Image.open(T12.SRC + '\\' + n + '.png').convert('RGB'); k = LMK[n]; cx = LM[n]['cx']
        CR = (285, 290, 485, 440); im = src.crop(CR).resize(((CR[2] - CR[0]) * 3, (CR[3] - CR[1]) * 3), Image.LANCZOS); d = ImageDraw.Draw(im)
        def pt(p, col, r=5): X = (p[0] - CR[0]) * 3; Y = (p[1] - CR[1]) * 3; d.ellipse([X - r, Y - r, X + r, Y + r], outline=col, width=2); d.line([X - 12, Y, X + 12, Y], fill=col); d.line([X, Y - 12, X, Y + 12], fill=col)
        pt(k['nose_tip'], (0, 170, 0)); pt(k['mouth_corner_L'], (0, 0, 255), 4); pt(k['mouth_corner_R'], (0, 0, 255), 4); pt(k['mouth_mid'], (255, 0, 0))
        d.text((4, 3), n + '  mui:' + k['nose_how'], fill=(200, 0, 0)); tiles.append(im)
    w, h = tiles[0].size; s = Image.new('RGB', (w * 4, h * 2))
    for i, t in enumerate(tiles): s.paste(t, ((i % 4) * w, (i // 4) * h))
    s.save(os.path.join(A, 'landmark_check.jpg'), quality=88)
    # --- gán ---
    CR = (225, 45, 545, 450); w = 230; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 8, 18 + h * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
    for i, n in enumerate(NAMES):
        d.text((i * w + 4, 3), n, fill=(180, 0, 0))
        for r, kw in enumerate((dict(), dict(detail=True, blush=True))):
            im = compose(n, **kw); im.convert('RGB').save(os.path.join(A, 'f8_%d_%s.png' % (r, n)))
            sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), (i * w, 18 + r * h))
    sh.save(os.path.join(A, 'f8_sheet.jpg'), quality=90); print(json.dumps(J)); print({n: (LMK[n]['nose_how'], LMK[n]['mouth_w']) for n in NAMES})
