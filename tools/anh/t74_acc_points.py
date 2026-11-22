"""Điểm gán trang sức ĐÁNH SỐ trên mặt: mỗi loại trang sức có nhiều điểm (loại điểm category 'accpt': <mã>_2, <mã>_3 ...; điểm 1 = mã gốc có sẵn).
Chi tiết trang sức chọn điểm nào (props.slots = [1,3] ...). Vị trí ước lượng theo đỉnh đầu / hai tai / giữa hai mày của từng mặt (props.estimated).
Chạy lại được (không đè điểm đã có). Dùng: python t74_acc_points.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
import t47_hair_db as DB
# loại: (mã gốc, nhãn, [(dx theo bề rộng đầu so với mốc, dy theo chiều cao đầu, mốc)])   mốc: T = đỉnh đầu, L/R = tai trái/phải, B = giữa hai mày
PTS = {
 'acc_hairpin': ('Trâm', [('T', .22, .06), ('T', -.22, .06), ('L', .12, None, 'T', .14), ('R', -.12, None, 'T', .14), ('T', 0, -.02), ('R', -.04, -.08)]),
 'acc_buyao': ('Bộ diêu', [('L', .10, None, 'T', .12), ('R', -.10, None, 'T', .12), ('T', .15, .03), ('L', .02, -.05)]),
 'acc_flower': ('Hoa', [('L', .02, -.14), ('R', -.02, -.14), ('T', .20, .05), ('T', -.20, .05), ('L', .10, None, 'T', .08), ('T', 0, 0)]),
 'acc_bow': ('Nơ', [('T', -.20, .04), ('T', .20, .04), ('T', 0, 0), ('L', .05, -.20), ('R', -.05, -.20)]),
 'acc_band': ('Dải vải', [('T', 0, .02), ('T', 0, -.05), ('L', .20, None, 'T', .04)]),
 'acc_crown': ('Mũ cài búi', [('T', 0, 0), ('T', 0, -.04)]),
 'acc_forehead': ('Trán', [('B', 0, -.16), ('B', 0, -.24), ('B', 0, -.10)]),
 'acc_backribbon': ('Dải rủ sau', [('R', -.02, .02), ('L', .02, .02), ('T', 0, None, 'R', .10)]),
 'earring_left': ('Hoa tai trái', [('E', 0, 0), ('E', 0, .06), ('E', 0, -.08)]),
 'earring_right': ('Hoa tai phải', [('E', 0, 0), ('E', 0, .06), ('E', 0, -.08)]),
}
def pos(S, w, hh, spec, code):
    """spec = (mốc, dx, dy) hoặc (mốcX, dx, None, mốcY, dy)"""
    def ref(m):
        if m == 'E': return S[code]            # điểm hoa tai gốc
        return {'T': S['hair_top'], 'L': S['hair_left'], 'R': S['hair_right'], 'B': S.get('brow_furrow', S['hair_top'])}[m]
    if len(spec) == 3: m, dx, dy = spec; r = ref(m); return r[0] + dx * w, r[1] + dy * hh
    m, dx, _, m2, dy = spec; return ref(m)[0] + dx * w, ref(m2)[1] + dy * hh
def main():
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("ALTER TABLE face_location_types DROP CONSTRAINT IF EXISTS face_location_types_category_check")
        cur.execute("ALTER TABLE face_location_types ADD CONSTRAINT face_location_types_category_check CHECK (category = ANY (ARRAY['feature','expression','accessory','hair','hairpt','accpt']))")
        cur.execute("SELECT id, chin, head_w FROM faces ORDER BY id"); faces = cur.fetchall()
        for base, (lab, specs) in PTS.items():
            cur.execute("SELECT label, sort, props FROM face_location_types WHERE code=%s", (base,)); row = cur.fetchone()
            if not row: print('thiếu loại', base); continue
            blabel, sort, props = row; lay = (props or {}).get('layer', 'A')
            cur.execute("UPDATE face_location_types SET props = props || %s WHERE code=%s", (json.dumps({'npts': len(specs)}), base))
            for k in range(2, len(specs) + 1):
                code = f'{base}_{k}'
                cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'accpt',false,%s,%s,%s) ON CONFLICT (code) DO NOTHING", (code, f'{lab} {k}', sort + k - 1, f'Điểm gán {lab} số {k}', json.dumps({'base': base, 'n': k, 'layer': lay})))
        for fid, chin, hw in faces:
            cur.execute("SELECT face_location_type, x, y FROM face_slots WHERE face_id=%s", (fid,)); S = {c: (x, y) for c, x, y in cur.fetchall()}
            if not all(k in S for k in ('hair_top', 'hair_left', 'hair_right')): continue
            w = S['hair_right'][0] - S['hair_left'][0]; hh = (chin or S['hair_top'][1] + 360) - S['hair_top'][1]
            for base, (lab, specs) in PTS.items():
                if base not in S and base.startswith('earring'): continue
                for k, spec in enumerate(specs, 1):
                    code = base if k == 1 else f'{base}_{k}'
                    if k == 1: continue            # điểm 1 đã có (t73) hoặc hoa tai gốc
                    x, y = pos(S, w, hh, spec, base)
                    cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, code, round(float(x), 1), round(float(y), 1), json.dumps({'estimated': True})))
        cur.execute("UPDATE face_location_types SET label = label || ' 1' WHERE code = ANY(%s) AND label NOT LIKE '%% 1'", (list(PTS),))
        cur.execute("SELECT category, count(*) FROM face_location_types GROUP BY 1 ORDER BY 1"); print(cur.fetchall())
        cur.execute("SELECT count(*) FROM face_slots"); print('face_slots', cur.fetchone())
if __name__ == '__main__': main()
