"""Tóc sau THẢ XUỐNG: lấy ảnh khối đặc ở hair_lib/hang/, tách nền (kiểu bạc), cắt CUT=15% phía trên (phần nằm sau đầu), tính 4 toạ độ, nạp vào DB loại hair_back.
Chạy lại được (xoá tóc sau cũ rồi nạp lại). Dùng: python t55_hang_to_db.py"""
import os, sys, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t45_hair_combo as T
import t47_hair_db as DB
D = T.D; HL = T.HL; CUT = 0.15; FADE = 0.04
LAB = {'thang_dai': 'Thẳng dài', 'thang_vai': 'Thẳng ngang vai', 'uon_nhe': 'Uốn nhẹ', 'xoan': 'Xoăn', 'song_bong': 'Bồng sóng', 'tang': 'Tầng', 'tho_mong': 'Mỏng mượt', 'xoe_ngan': 'Ngắn xòe',
       'bay': 'Bay', 'day_cat_ngang': 'Dày cắt ngang', 'nhon_v': 'Đuôi chữ V', 'cong_cuoi': 'Đuôi cong vào'}
REF_HW, REF_HH, EAR = 216.0, 352.0, 0.55        # mặt tham chiếu (f01): bề rộng/cao đầu; nửa khoảng cách hai tai = EAR * bề rộng đầu
def cut_piece(path):
    im = T.cut_hair(path, 'back'); a = np.asarray(im).copy(); h = a.shape[0]; y0 = int(h * CUT); fh = max(1, int(h * FADE))
    a = a[y0:]; ramp = np.clip(np.arange(a.shape[0]) / fh, 0, 1)[:, None]; a[..., 3] = (a[..., 3] * ramp).astype(np.uint8)
    ys, xs = np.where(a[..., 3] > 12); return Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'RGBA')
def points(im):
    a = np.asarray(im)[..., 3] > 80; r = int(im.height * 0.06); xs = np.where(a[r])[0]; w6 = (xs.max() - xs.min()) if len(xs) > 1 else im.width; xc = (xs.max() + xs.min()) / 2 if len(xs) > 1 else im.width / 2
    s = REF_HW * 1.28 / max(w6, 1); top = -0.20 * REF_HH / s; bot = top + REF_HH / s; ey = top + 0.53 * REF_HH / s; dx = EAR * REF_HW / s
    return {'top': [xc, top], 'left': [xc - dx, ey], 'right': [xc + dx, ey], 'bottom': [xc, bot]}
if __name__ == '__main__':
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("DELETE FROM combo_items WHERE face_location_type='hair_back'"); cur.execute("DELETE FROM details WHERE face_location_type='hair_back'"); n = 0
        for k, lab in LAB.items():
            for i in (1, 2, 3):
                src = f'{HL}/hang/{k}_{i}.png'
                if not os.path.exists(src): continue
                rel = f'hair_lib/detail/b_{k}_{i}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
                im = cut_piece(src); im.save(os.path.join(D, rel)); pts = {a: [round(float(b[0]), 1), round(float(b[1]), 1)] for a, b in points(im).items()}
                ca = DB.asset(cur, rel, 'detail_core')
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('hair_back',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                            (f'Tóc thả: {lab} / {i}', ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'pts': pts, 'source': f'hair_lib/hang/{k}_{i}.png', 'hair_kind': 'back', 'style': k, 'cut_top': CUT}))); n += 1
        cur.execute("SELECT count(*) FROM details WHERE face_location_type='hair_back'"); print('đã nạp tóc sau:', n, cur.fetchone())
