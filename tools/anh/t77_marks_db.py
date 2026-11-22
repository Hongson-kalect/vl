"""Trang trí mặt -> DB. Loại: sweat, anger_vein_forehead, anger_vein_chin, forehead_wrinkle, nasolabial, eye_bag, cheek_blush, brow_furrow (có sẵn) + face_scar, face_freckles, face_mole, face_mustache, face_beard (mới).
Mỗi loại có nhiều điểm gán đánh số (điểm 1 = mã gốc, 2.. = <mã>_k, category accpt) ước lượng trên mọi mặt từ toạ độ mặt f03; chi tiết = lớp đã tách (mark_lib/<loại>_<n>_layer.png), trọng tâm = tâm vùng vẽ,
điểm gán mặc định = điểm gần nhất với chỗ đã vẽ. Tầng 'M' (trên da, dưới trang sức). Chạy lại được (bỏ qua mẫu đã nạp). Dùng: python t77_marks_db.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
from PIL import Image
import t47_hair_db as DB
import t75_marks as M
D = M.D; OUT = M.OUT
CODE = {'scar': 'face_scar', 'freckles': 'face_freckles', 'mole': 'face_mole', 'sweat': 'sweat', 'anger_vein_forehead': 'anger_vein_forehead', 'anger_vein_cheek': 'anger_vein_chin', 'forehead_wrinkle': 'forehead_wrinkle',
        'nasolabial': 'nasolabial', 'eye_bag': 'eye_bag', 'cheek_blush': 'cheek_blush', 'brow_furrow': 'brow_furrow', 'mustache': 'face_mustache', 'beard': 'face_beard'}
LABEL = {'face_scar': 'Sẹo', 'face_freckles': 'Tàn nhang', 'face_mole': 'Nốt ruồi', 'face_mustache': 'Râu trên', 'face_beard': 'Râu dưới'}
KEEP = {   # tự duyệt (xem bảng mark_lib/sheet_*.jpg)
 'scar': [1, 2, 5, 7, 8], 'freckles': [5, 6, 7, 8], 'mole': [1, 2, 3, 7, 8], 'sweat': [1, 2, 3, 4, 6, 8], 'anger_vein_forehead': [1, 2, 5, 7, 8], 'anger_vein_cheek': [1, 2, 3, 4, 5],
 'forehead_wrinkle': [1, 2, 4, 5], 'nasolabial': [1, 4, 6, 7, 8], 'eye_bag': [1, 2, 5, 7], 'cheek_blush': [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14], 'brow_furrow': [2, 3, 5, 8],
 'mustache': [1, 2, 3, 4, 5], 'beard': [1, 4, 5, 6, 8]}
PTS = {   # toạ độ trên f03 (768x560); điểm 1 trùng nghĩa với điểm gốc đã có
 'cheek_blush': [(324, 288), (462, 288), (393, 290)], 'sweat': [(468, 175), (335, 270), (425, 132), (385, 125), (308, 175), (470, 285)], 'anger_vein_forehead': [(331, 130), (452, 128), (385, 125)],
 'anger_vein_chin': [(424, 396), (458, 300), (335, 300), (393, 300), (340, 395)], 'forehead_wrinkle': [(385, 145)], 'nasolabial': [(352, 330), (436, 330), (393, 336)], 'eye_bag': [(343, 265), (445, 265), (393, 267)],
 'brow_furrow': [(385, 214)], 'face_mole': [(420, 392), (447, 268), (330, 255), (340, 303), (425, 347), (385, 160)], 'face_scar': [(336, 292), (345, 238), (420, 285), (405, 390), (455, 295), (440, 238), (340, 130)],
 'face_freckles': [(393, 290), (393, 275)], 'face_mustache': [(393, 340)], 'face_beard': [(393, 398), (393, 392), (393, 378)]}
REF = dict(cx=385.0, top=64.0, chin=420.0, hw=218.0)
def tmap(f, x, y): return f['cx'] + (x - REF['cx']) * f['hw'] / REF['hw'], f['top'] + (y - REF['top']) * (f['chin'] - f['top']) / (REF['chin'] - REF['top'])
def main():
    n = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for code, label in LABEL.items():
            cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'expression',false,%s,%s,'{}') ON CONFLICT (code) DO NOTHING", (code, label + ' 1', 300 + list(LABEL).index(code) * 10, f'Điểm gán {label} số 1'))
        for code, pts in PTS.items():
            cur.execute("UPDATE face_location_types SET props = props || %s WHERE code=%s", (json.dumps({'mark': True, 'layer': 'M', 'npts': len(pts)}), code))
            cur.execute("SELECT label, sort FROM face_location_types WHERE code=%s", (code,)); lab, sort = cur.fetchone(); base = lab.rsplit(' ', 1)[0] if lab.endswith(' 1') else lab
            for k in range(2, len(pts) + 1):
                cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'accpt',false,%s,%s,%s) ON CONFLICT (code) DO NOTHING", (f'{code}_{k}', f'{base} {k}', sort + k - 1, f'Điểm gán {base} số {k}', json.dumps({'base': code, 'n': k, 'layer': 'M'})))
        cur.execute("SELECT id, cx, head_top, chin, head_w FROM faces ORDER BY id")
        for fid, cx, ht, chin, hw in cur.fetchall():
            f = dict(cx=cx, top=ht, chin=chin, hw=hw)
            for code, pts in PTS.items():
                for k, (x, y) in enumerate(pts, 1):
                    c = code if k == 1 else f'{code}_{k}'; X, Y = tmap(f, x, y)
                    cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, c, round(float(X), 1), round(float(Y), 1), json.dumps({'estimated': True})))
        for kind, idxs in KEEP.items():
            code = CODE[kind]; spec = M.K[kind]
            for i in idxs:
                lay = f'{OUT}/{kind}_{i}_layer.png'
                if not os.path.exists(lay): print('thiếu lớp', kind, i); continue
                src = f'mark_lib/{kind}_{i}_layer.png'; cur.execute("SELECT 1 FROM details WHERE props->>'source'=%s", (src,))
                if cur.fetchone(): continue
                desc, cx, cy, rx, ry, *opt = spec[i - 1]; x0, y0 = map(int, open(f'{OUT}/{kind}_{i}_pos.txt').read().split()); im = Image.open(lay)
                pts = PTS[code]; k = min(range(len(pts)), key=lambda j: (pts[j][0] - cx) ** 2 + (pts[j][1] - cy) ** 2) + 1
                rel = f'mark_lib/detail/{kind}_{i}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(D, rel)); ca = DB.asset(cur, rel, 'detail_core')
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES (%s,%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                            (code, f'{kind} / {i}', ca, im.width, im.height, round(cx - x0, 1), round(cy - y0, 1), json.dumps({'source': src, 'kind': kind, 'variant': i, 'layer': 'M', 'mark': True, 'source_head_w': REF['hw'], 'scale': 1.0, 'slots': [k], 'prompt': desc[:200]}))); n += 1
        cur.execute("SELECT face_location_type,count(*) FROM details WHERE props->>'mark'='true' GROUP BY 1 ORDER BY 1"); print('nap', n, cur.fetchall())
if __name__ == '__main__': main()
