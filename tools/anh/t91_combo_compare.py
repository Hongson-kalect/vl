"""So sánh tổ hợp mắt/mày/mũi/miệng (+ skin má) trên mặt base CŨ (base_pick) và MỚI (base_pick_v2, da đồng nhất ấm) -> char_lib/combo_compare.jpg (hàng trên cũ, dưới mới)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
import t47_hair_db as DB
import t87_compose as C
D = C.D
def render_head(cur, code, cidx, base_dir, tint=None, shade=True):
    f = C.load_face(cur, code); hh = f['chin'] - f['top']; base = Image.open(f"{D}/{base_dir}/{os.path.basename(f['path'])}").convert('RGBA'); cv = base.copy()
    if tint:
        pts = tint['p']['pts']; Lf, Rf = f['slots']['skin_cheek_l'], f['slots']['skin_cheek_r']; s2 = np.hypot(Rf[0] - Lf[0], Rf[1] - Lf[1]) / max(1, np.hypot(pts['right'][0] - pts['left'][0], pts['right'][1] - pts['left'][1]))
        C.paste(cv, C.img(tint['core']), (Lf[0] + Rf[0]) / 2 - (pts['left'][0] + pts['right'][0]) / 2 * s2, (Lf[1] + Rf[1]) / 2 - (pts['left'][1] + pts['right'][1]) / 2 * s2, tint['w'] * s2, tint['h'] * s2, 1.3)
    feats = C.feats_for(cur, code, cidx)
    for t in C.FEATS:
        if feats.get(t):
            d = dict(feats[t]);
            if not shade: d['shade'] = None
            C.draw_feature(cv, f, t, d)
    x0, x1 = int(f['cx'] - 0.75 * f['hw']), int(f['cx'] + 0.75 * f['hw']); return cv.convert('RGB').crop((x0, int(f['top'] - 0.05 * hh), x1, int(f['chin'] + 0.12 * hh)))
if __name__ == '__main__':
    cases = [('f01', 0), ('f02', 1), ('f03', 2), ('f04', 3), ('f08', 4), ('f03', 6), ('f01', 7), ('f02', 8)]; rows = []
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        tint = C.pick(cur, 'cheek_tint', '%hong / tron%')
        K = (239 / 221, 212 / 216, 189 / 208)
        for base_dir, sk in (('base_pick', None), ('base_pick_v2', None), ('base_pick_v2', K)):
            C.SHADE_K = sk; rows.append([render_head(cur, c, i, base_dir, tint) for c, i in cases])
    w, h = rows[0][0].size; sh = Image.new('RGB', (len(cases) * w, 3 * (h + 14)), (255, 255, 255))
    for r in range(3):
        for c in range(len(cases)): sh.paste(rows[r][c], (c * w, r * (h + 14)))
        ImageDraw.Draw(sh).text((4, r * (h + 14) + h), ['CU', 'MOI (da dong nhat)', 'MOI + bong chi tiet doi mau theo da'][r], fill=(150, 0, 0))
    os.makedirs(D + '/char_lib', exist_ok=True); sh.save(D + '/char_lib/combo_compare.jpg', quality=90); print(sh.size)
