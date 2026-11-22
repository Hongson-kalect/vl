"""Xoá chi tiết khỏi DB theo nhãn trên bảng ảnh (mặt:số kiểu), cùng cách với nút Xoá của trang (file ảnh giữ nguyên).
Dùng: python t38_delete.py <loại> f01:18 f04:22 ..."""
import os, sys, json, psycopg
D = os.path.dirname(os.path.abspath(__file__)); part = sys.argv[1]
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
n = 0
with psycopg.connect(f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}") as c, c.cursor() as cur:
    for tag in sys.argv[2:]:
        f, k = tag.split(':'); lib = f"{f}\\_%\\_\\_{part}\\_{int(k) - 1:02d}"
        cur.execute("SELECT id, name, core_asset_id, shade_asset_id, source_face FROM details WHERE face_location_type=%s AND props->>'lib_name' LIKE %s", (part, lib))
        rows = cur.fetchall()
        if not rows: print('không thấy', tag); continue
        for did, name, ca, sa, sf in rows:
            cur.execute("DELETE FROM combo_items WHERE detail_id=%s", (did,)); cur.execute("DELETE FROM placements WHERE detail_id=%s", (did,))
            cur.execute("UPDATE details SET variant_of=NULL WHERE variant_of=%s", (did,)); cur.execute("DELETE FROM details WHERE id=%s", (did,))
            cur.execute("DELETE FROM image_assets WHERE id IN (%s,%s) AND NOT EXISTS (SELECT 1 FROM details WHERE core_asset_id=image_assets.id OR shade_asset_id=image_assets.id)", (ca, sa))
            cur.execute("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'delete', %s)", (str(did), json.dumps({'name': name, 'by': 'auto-review'}))); n += 1; print('xoá', name)
    print('đã xoá', n)
