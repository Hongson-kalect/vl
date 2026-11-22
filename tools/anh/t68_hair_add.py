"""THÊM (không xoá cái đã có) tóc vào DB:
  python t68_hair_add.py front 9 10 11 12 13      # ảnh front_user/hair<k>.png -> hair_front (tách nền giữ bóng đỉnh đầu + trâm màu)
  python t68_hair_add.py back                      # toàn bộ tóc sau back_d (26 kiểu x 3) -> hair_back (tóc thả cắt 15% trên, tóc cột cao giữ nguyên)
Bỏ qua ảnh đã có (so props.source) nên chạy lại an toàn và không đè toạ độ người dùng đã chỉnh."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t45_hair_combo as T
import t47_hair_db as DB
import t65_front_user as U
import t57_front_to_db as F57
import t55_hang_to_db as B55
import t67_back_d as B67
D = T.D; HL = T.HL
LABF = {9: 'Hở trán mái ngang ngắn', 10: 'Rẽ lệch phủ một bên', 11: 'Búi cao có trâm', 12: 'Búi cao dải nâu', 13: 'Búi cao mềm'}
LABB = {'thang_dai': 'Thẳng dài', 'thang_vai': 'Thẳng ngang vai', 'thang_lung': 'Thẳng tới lưng', 'uon_nhe': 'Uốn nhẹ', 'xoan_lon': 'Xoăn lọn', 'xoan_to': 'Xoăn to', 'song_bong': 'Xoã bồng', 'tang': 'Tầng', 'bay': 'Bay',
        'xoe_ngan': 'Ngắn xoè', 'bob': 'Bob', 'bob_dai': 'Bob dài', 'thua_mong': 'Mỏng mượt', 'nhon_v': 'Đuôi chữ V', 'cong_cuoi': 'Đuôi cong vào', 'roi_boi': 'Xõa rối', 'cot_thap': 'Buộc thấp dải vải', 'nua_buoc': 'Nửa buộc',
        'duoi_thap': 'Đuôi ngựa thấp', 'bim_mot': 'Một bím', 'hai_bim': 'Hai bím', 'duoi_ngua_cao': 'Đuôi ngựa cao', 'duoi_ngua_lech': 'Đuôi ngựa lệch', 'hai_duoi_cao': 'Hai đuôi cao', 'duoi_ngua_dai': 'Đuôi ngựa dài', 'khoi_cao': 'Búi cao buộc trâm'}
def crop(im):
    a = np.asarray(im); ys, xs = np.where(a[..., 3] > 12); return Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'RGBA')
def back_points(im, group):
    a = np.asarray(im)[..., 3] > 80; r = int(im.height * (0.06 if group == 'tha' else 0.40)); xs = np.where(a[r])[0]; w6 = (xs.max() - xs.min()) if len(xs) > 1 else im.width; xc = (xs.max() + xs.min()) / 2 if len(xs) > 1 else im.width / 2
    s = B55.REF_HW * 1.28 / max(w6, 1); top = -0.20 * B55.REF_HH / s; bot = top + B55.REF_HH / s; ey = top + 0.53 * B55.REF_HH / s; dx = B55.EAR * B55.REF_HW / s
    if group != 'tha': top = 0.0     # tóc cột cao: đỉnh = đỉnh ảnh
    return {'top': [xc, top], 'left': [xc - dx, ey], 'right': [xc + dx, ey], 'bottom': [xc, bot]}
def exists(cur, src): cur.execute("SELECT 1 FROM details WHERE props->>'source'=%s", (src,)); return cur.fetchone() is not None
def insert(cur, typ, name, rel, im, pts, props):
    ca = DB.asset(cur, rel, 'detail_core')
    cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES (%s,%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                (typ, name, ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({**props, 'pts': {a: [round(float(b[0]), 1), round(float(b[1]), 1)] for a, b in pts.items()}})))
if __name__ == '__main__':
    mode = sys.argv[1]; n = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        if mode == 'front':
            for k in map(int, sys.argv[2:]):
                srcrel = f'hair_lib/front_user/hair{k}.png'
                if exists(cur, srcrel): print('đã có', srcrel); continue
                rel = f'hair_lib/detail/f_front_user_hair{k}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
                im = U.cut_keep_highlights(os.path.join(D, srcrel)); im.save(os.path.join(D, rel))
                insert(cur, 'hair_front', f'Tóc trước: {LABF.get(k, "Tóc")} (Gemini {k})', rel, im, F57.points(im), {'source': srcrel, 'hair_kind': 'front', 'style': f'user{k}'}); n += 1
        else:
            for k, (grp, _) in B67.S.items():
                for i in (1, 2, 3):
                    srcrel = f'hair_lib/back_d/{k}_{i}.png'
                    if not os.path.exists(os.path.join(D, srcrel)) or exists(cur, srcrel): continue
                    rel = f'hair_lib/detail/b_{k}_{i}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
                    im = crop(B67.cut_img(os.path.join(D, srcrel), grp)); im.save(os.path.join(D, rel))
                    insert(cur, 'hair_back', f'Tóc sau: {LABB[k]} / {i}', rel, im, back_points(im, grp), {'source': srcrel, 'hair_kind': 'back', 'style': k, 'group': grp, 'cut_top': 0.15 if grp == 'tha' else 0}); n += 1
        cur.execute("SELECT face_location_type,count(*) FROM details WHERE face_location_type LIKE 'hair%%' GROUP BY 1"); print('nap them', n, cur.fetchall())
