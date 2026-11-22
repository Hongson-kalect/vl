"""Tóc TRƯỚC: nạp các ảnh sạch (do tôi chọn) từ hair_lib/front_solid/ (và front_solid2/ nếu có) vào DB loại hair_front, tách nền kiểu bạc, 4 toạ độ:
top = đỉnh tóc (hạ xuống TOP_IN để vòm tóc nhô nhẹ qua đỉnh đầu), left/right = mép ngoài tóc ở hàng ngang tai (thụt vào SIDE_IN để tóc chùm qua tai), bottom = mép dưới mái ở giữa (khớp điểm giữa hai mày)."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t45_hair_combo as T
import t47_hair_db as DB
D = T.D; HL = T.HL; TOP_IN = 0.045; SIDE_IN = 0.10; EAR_ROW = 0.56
LAB = {'chia73': 'Rẽ lệch 7:3', 'mai_bong': 'Mái bồng', 'xoan_nhe': 'Xoăn nhẹ ôm mặt', 'mai_xeo_dai': 'Mái xéo dài', 'hotran2': 'Hở trán không mái', 'hotran': 'Hở trán ngôi giữa', 'bang_ngang': 'Mái ngang', 'rem': 'Mái rèm', 'thua': 'Mái thưa', 'ngan': 'Mái ngắn', 'lech': 'Mái lệch', 'chia_v': 'Mái chia chữ V', 'om_mat': 'Mái đầy ôm mặt'}
CLEAN = {'front_solid2': ['hotran_2', 'hotran_3', 'chia73_1', 'chia73_2', 'chia73_3', 'mai_bong_1', 'mai_bong_2', 'mai_bong_3', 'xoan_nhe_1', 'xoan_nhe_2', 'xoan_nhe_3', 'mai_xeo_dai_2', 'mai_xeo_dai_3'],
         'front_solid': ['hotran_1', 'bang_ngang_1', 'bang_ngang_2', 'bang_ngang_3', 'rem_1', 'rem_2', 'thua_1', 'ngan_1', 'lech_1', 'lech_2', 'chia_v_1', 'chia_v_2', 'chia_v_3', 'om_mat_1', 'om_mat_2', 'om_mat_3']}
def points(im):
    a = np.asarray(im)[..., 3] > 80; H, W = a.shape; ys = np.where(a.any(1))[0]; y0 = ys.min()
    r = int(H * EAR_ROW); xs = np.where(a[r])[0]; xl, xr = xs.min(), xs.max(); w = xr - xl; xc = (xl + xr) / 2
    cx = a[:, int(xc) - 4:int(xc) + 5].any(1); lim = int(H * 0.7); idx = np.where(cx[:lim])[0]; yb = (idx.max() + 1) if len(idx) else int(H * 0.5)
    return {'top': [xc, y0 + TOP_IN * H], 'left': [xl + SIDE_IN * w, r], 'right': [xr - SIDE_IN * w, r], 'bottom': [xc, float(yb)]}
if __name__ == '__main__':
    only = sys.argv[1:] or list(CLEAN)
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("DELETE FROM combo_items WHERE face_location_type='hair_front'"); cur.execute("DELETE FROM details WHERE face_location_type='hair_front'"); n = 0
        for folder, items in CLEAN.items():
            for it in items:
                style, num = it.rsplit('_', 1); style = 'hotran2' if (folder == 'front_solid2' and style == 'hotran') else style; src = f'{HL}/{folder}/{it}.png'
                if not os.path.exists(src): print('thiếu', src); continue
                rel = f'hair_lib/detail/f_{folder}_{it}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
                im = T.cut_hair(src, 'back'); im.save(os.path.join(D, rel)); pts = {a: [round(float(b[0]), 1), round(float(b[1]), 1)] for a, b in points(im).items()}
                ca = DB.asset(cur, rel, 'detail_core')
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('hair_front',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                            (f'Tóc trước: {LAB.get(style, style)} / {num}', ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'pts': pts, 'source': f'hair_lib/{folder}/{it}.png', 'hair_kind': 'front', 'style': style}))); n += 1
        cur.execute("SELECT count(*) FROM details WHERE face_location_type='hair_front'"); print('đã nạp tóc trước:', n, cur.fetchone())
