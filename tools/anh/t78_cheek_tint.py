"""MÁ MẶC ĐỊNH (cheek_tint): lớp màu da nhẹ ở hai má, luôn có trên mặt nhân vật để mặt bớt phẳng (khác cheek_blush là biểu cảm).
Vẽ bằng code (không dùng model: cần nhẹ, đối xứng, kiểm soát màu/độ đậm): 2 elip mờ + nhiễu loang như màu nước, nền trong suốt.
-> mark_lib/tint/<tên>.png, nạp DB loại cheek_tint (tầng 'S': ngay trên da, dưới chi tiết mặt). Chạy lại được."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
import t77_marks_db as M77
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/mark_lib/tint'; os.makedirs(OUT, exist_ok=True)
COL = {'hong': (226, 120, 130), 'dao': (236, 150, 125), 'san_ho': (232, 118, 100), 'mo': (238, 160, 100), 'do_nhat': (205, 90, 90), 'nau_am': (190, 120, 90),
       'tim_hong': (205, 125, 160), 'cam_dat': (200, 125, 80), 'oliu': (190, 150, 95), 'hong_lanh': (225, 130, 165)}
SHAPE = {'tron': (40, 32, 0, 0), 'oval_ngang': (52, 28, 0, 0), 'cheo': (50, 26, 0.45, 0), 'go_ma': (56, 22, 0.25, -6), 'dai_thap': (56, 24, -0.2, 8), 'rong': (62, 36, 0, 0), 'nho': (30, 24, 0, 0), 'doc': (34, 44, 0, 0)}
VAR = [('hong', 'tron', .30), ('hong', 'rong', .22), ('dao', 'oval_ngang', .30), ('dao', 'go_ma', .28), ('san_ho', 'tron', .28), ('san_ho', 'cheo', .30), ('mo', 'oval_ngang', .30), ('mo', 'rong', .22),
       ('do_nhat', 'tron', .22), ('do_nhat', 'nho', .30), ('nau_am', 'oval_ngang', .26), ('nau_am', 'rong', .22), ('tim_hong', 'tron', .24), ('tim_hong', 'go_ma', .26), ('cam_dat', 'oval_ngang', .26),
       ('cam_dat', 'cheo', .24), ('oliu', 'rong', .22), ('oliu', 'oval_ngang', .24), ('hong_lanh', 'dai_thap', .26), ('hong', 'doc', .28), ('dao', 'dai_thap', .30), ('san_ho', 'rong', .22),
       ('hong', 'cheo', .26), ('mo', 'go_ma', .28)]
DX = 72
def make(col, shape, amax, seed):
    rx, ry, ang, dy = SHAPE[shape]; rx, ry, dy = rx * 1.45, ry * 1.5, dy * 1.4; amax = min(0.85, amax * 2.1); rng = np.random.default_rng(seed); W, H = 2 * (DX + int(rx * 1.5)) + 8, int(2 * (ry * 1.5 + abs(dy))) + 16
    yy, xx = np.mgrid[0:H, 0:W].astype(float); cx0, cy0 = W / 2, H / 2; a = np.zeros((H, W))
    nz = ndi.gaussian_filter(rng.standard_normal((H, W)), 7); nz = 0.82 + 0.35 * nz / (np.abs(nz).max() + 1e-6)
    for sg in (-1, 1):
        px, py = xx - (cx0 + sg * DX), yy - (cy0 + dy); t = sg * ang; c, s = np.cos(t), np.sin(t)
        u, v = (px * c + py * s) / rx, (-px * s + py * c) / ry; r = np.sqrt(u * u + v * v); k = np.clip(1 - r, 0, 1); a = np.maximum(a, k ** 0.9)
    a = np.clip(a * nz * amax, 0, 1) * (0.97 + 0.03 * rng.random((H, W)))
    c = np.array(col, float)[None, None, :] * (1 - 0.18 * a[..., None] * 3) + 0; rgb = np.clip(c, 0, 255)
    return Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), 'RGBA'), {'left': [round(cx0 - DX, 1), round(cy0 + dy, 1)], 'right': [round(cx0 + DX, 1), round(cy0 + dy, 1)]}
def main():
    made = []
    for i, (cn, sn, am) in enumerate(VAR, 1):
        im, pts = make(COL[cn], sn, am, 70 + i); name = f'{cn}_{sn}_{i}'; im.save(f'{OUT}/{name}.png'); made.append((name, im, pts, cn, sn, am))
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("ALTER TABLE face_location_types DROP CONSTRAINT IF EXISTS face_location_types_category_check")
        cur.execute("ALTER TABLE face_location_types ADD CONSTRAINT face_location_types_category_check CHECK (category = ANY (ARRAY['feature','expression','accessory','hair','hairpt','accpt','skin','skinpt']))")
        cur.execute("DELETE FROM face_slots WHERE face_location_type IN ('cheek_tint','cheek_tint_2','cheek_tint_3')"); cur.execute("DELETE FROM face_location_types WHERE code IN ('cheek_tint_2','cheek_tint_3')")
        cur.execute("""INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES ('cheek_tint','Skin: má mặc định','skin',false,310,'Lớp skin: màu nhẹ ở hai má (không phải biểu cảm); căn bằng 2 điểm (má trái, má phải)',%s)
                       ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label, category='skin', description=EXCLUDED.description, props=EXCLUDED.props""", (json.dumps({'layer': 'S', 'skin': True}),))
        for code, lab, srt in (('skin_cheek_l', 'Skin: má trái', 311), ('skin_cheek_r', 'Skin: má phải', 312)):
            cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'skinpt',false,%s,%s,%s) ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label", (code, lab, srt, lab, json.dumps({'base': 'cheek_tint'})))
        cur.execute("SELECT id, cx, head_top, chin, head_w FROM faces ORDER BY id")
        for fid, cx, ht, chin, hw in cur.fetchall():
            for code, (x, y) in (('skin_cheek_l', (393 - DX, 290)), ('skin_cheek_r', (393 + DX, 290))):
                X, Y = M77.tmap(dict(cx=cx, top=ht, chin=chin, hw=hw), x, y)
                cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, code, round(float(X), 1), round(float(Y), 1), json.dumps({'estimated': True})))
        cur.execute("DELETE FROM details WHERE face_location_type='cheek_tint'"); n = 0
        for name, im, pts, cn, sn, am in made:
            src = f'mark_lib/tint/{name}.png'; ca = DB.asset(cur, src, 'detail_core'); mid = [(pts['left'][0] + pts['right'][0]) / 2, (pts['left'][1] + pts['right'][1]) / 2]
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('cheek_tint',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                        (f'Skin má: {cn} / {sn}', ca, im.width, im.height, mid[0], mid[1], json.dumps({'source': src, 'kind': 'cheek_tint', 'color': cn, 'shape': sn, 'layer': 'S', 'skin': True, 'pts': pts, 'default_layer': True}))); n += 1
        print('nap', n)
if __name__ == '__main__': main()
