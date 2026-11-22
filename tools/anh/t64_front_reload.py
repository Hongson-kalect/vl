"""XOÁ TOÀN BỘ tóc trong DB (hair_back + hair_front) rồi nạp danh sách ảnh tóc trước mới (tách nền kiểu bạc, 4 toạ độ như t57).
Danh sách: LIST bên dưới = (đường dẫn ảnh tương đối hair_lib, kiểu, nhãn). Chạy: python t64_front_reload.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
import t45_hair_combo as T
import t47_hair_db as DB
import t65_front_user as U
from t57_front_to_db import points
D = T.D; HL = T.HL
def load_list():
    p = os.path.join(D, 'hair_lib/front_list.json')
    return json.load(open(p, encoding='utf-8'))
if __name__ == '__main__':
    L = load_list()
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("DELETE FROM combo_items WHERE face_location_type IN ('hair_front','hair_back')")
        cur.execute("DELETE FROM details WHERE face_location_type IN ('hair_front','hair_back')"); n = 0
        for it in L:
            src = f"{HL}/{it['src']}"; key = it['src'].replace('/', '_').replace('.png', '')
            rel = f'hair_lib/detail/f_{key}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
            im = (U.cut_keep_highlights(src) if it['src'].startswith('front_user/') else T.cut_hair(src, 'back')); im.save(os.path.join(D, rel)); pts = {a: [round(float(b[0]), 1), round(float(b[1]), 1)] for a, b in points(im).items()}
            ca = DB.asset(cur, rel, 'detail_core')
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('hair_front',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                        (f"Tóc trước: {it['label']}", ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'pts': pts, 'source': f"hair_lib/{it['src']}", 'hair_kind': 'front', 'style': it['style']}))); n += 1
        cur.execute("SELECT face_location_type,count(*) FROM details WHERE face_location_type LIKE 'hair%%' GROUP BY 1"); print('nap', n, cur.fetchall())
