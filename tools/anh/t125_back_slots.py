"""Phụ kiện SAU LƯNG: loại trang sức (category accessory, tầng K = sau lưng, dưới tóc sau, props.body=true -> điểm thuộc THÂN, không co theo tỉ lệ đầu)
+ điểm gán mặc định trên mọi mặt base (nằm NGOÀI ảnh mặt, bên dưới điểm cổ; toạ độ theo điểm cổ outfit_neck và bề rộng đầu). Chạy lại được (không đè điểm đã chỉnh)."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg, t47_hair_db as DB
TYPES = [   # code, nhãn, sort, dy (đơn vị bề rộng đầu, tính từ điểm cổ xuống)
 ('acc_back_sword', 'Lưng: kiếm / đao', 400, 1.2), ('acc_back_spear', 'Lưng: thương / giáo / côn', 401, 1.2), ('acc_back_bow', 'Lưng: cung + ống tên', 402, 1.2),
 ('acc_back_cloak', 'Lưng: áo choàng', 403, 0.08), ('acc_back_tail', 'Lưng: đuôi', 404, 2.7), ('acc_back_pack', 'Lưng: gùi / bọc / ô / đàn', 405, 1.2)]
with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
    for code, lab, srt, dy in TYPES:
        cur.execute("""INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'accessory',false,%s,%s,%s)
                       ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label, category='accessory', props=EXCLUDED.props""", (code, lab, srt, lab + ' (sau lưng, thuộc thân)', json.dumps({'npts': 1, 'layer': 'K', 'body': True})))
    cur.execute("SELECT f.id, f.head_w, s.x, s.y FROM faces f JOIN face_slots s ON s.face_id=f.id AND s.face_location_type='outfit_neck'")
    n = 0
    for fid, hw, nx, ny in cur.fetchall():
        for code, lab, srt, dy in TYPES:
            cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, code, round(nx, 1), round(ny + dy * hw, 1), json.dumps({'estimated': True, 'body': True}))); n += cur.rowcount
    con.commit(); print('thêm điểm lưng', n)
