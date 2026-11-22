"""Nạp 3 trang phục style đầu (outfit_lib/cut_hs/*__nu_hs) vào DB bằng logic t93 (CUT trỏ sang cut_hs), rồi sửa tên/đường dẫn."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg, t93_outfit_db as T, t47_hair_db as DB
T.CUT = T.D + '/outfit_lib/cut_hs'
T.main()
with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
    cur.execute("""UPDATE details SET name = '[Style đầu] ' || regexp_replace(name, ' \(thiếu niên\)$', ''),
        props = jsonb_set(jsonb_set(props, '{source}', to_jsonb(replace(props->>'source', 'cut4', 'cut_hs'))), '{tags,dang_nguoi}', '""')
        WHERE face_location_type='outfit'""")
    cur.execute("SELECT id, name, props->>'source' FROM details WHERE face_location_type='outfit'"); print(cur.fetchall())
