"""Chuyển điểm gán tóc (details.props.pts) sang chuẩn mới 'đỉnh ở đỉnh đầu' (2026-11-25).

Quy tắc suy từ 4 tóc trước người dùng chỉnh tay (1227, 1228, 1229, 1231), H0 = bottom.y - top.y cũ:
  tóc trước: top.y -= 0.154*H0; bottom.y = top.y mới + 1.49*H0; left/right giãn x1.08 quanh giữa
  tóc sau:   co đều x1/1.08 quanh điểm đỉnh: top giữ, bottom.y = top.y + 1.08*H0, left/right giãn x1.08
Chỉ UPDATE tóc KHÔNG có lịch sử chỉnh pts từ CUTOFF trở đi (tóc người dùng chỉnh theo chuẩn mới giữ nguyên).
Sao lưu pts cũ ra backup/gan_toc_truoc_t251_*.json.

  python t251_gan_toc_chuan.py            # xem trước (không ghi)
  python t251_gan_toc_chuan.py apply      # ghi DB
  python t251_gan_toc_chuan.py restore <file.json>   # hoàn tác từ file sao lưu
"""
import os, sys, json, datetime, psycopg

HERE = os.path.dirname(os.path.abspath(__file__))
env = dict(l.strip().split('=', 1) for l in open(os.path.join(HERE, 'db', '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
BK_DIR = os.path.join(os.path.dirname(os.path.dirname(HERE)), 'backup')
CUTOFF = '2026-11-25'
A, B, C = 0.154, 1.49, 1.08
r1 = lambda v: round(float(v), 1)


def conv(pts, kind):
    t, b = pts['top'][1], pts['bottom'][1]; H0 = b - t
    if H0 <= 0: return None
    cx = (pts['left'][0] + pts['right'][0]) / 2; hw = (pts['right'][0] - pts['left'][0]) / 2 * C
    if kind == 'hair_front': t2 = t - A * H0; b2 = t2 + B * H0
    else: t2 = t; b2 = t + C * H0
    return {'top': [r1(pts['top'][0]), r1(t2)], 'left': [r1(cx - hw), r1(pts['left'][1])], 'right': [r1(cx + hw), r1(pts['right'][1])], 'bottom': [r1(pts['bottom'][0]), r1(b2)]}


def save(cur, id, pts, note):
    anc = pts['top']
    cur.execute("UPDATE details SET anchor_x=%s, anchor_y=%s, props = props || jsonb_build_object('pts', %s::jsonb, 'pts_rule', %s::text) WHERE id=%s", (anc[0], anc[1], json.dumps(pts), note, id))


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        if mode == 'restore':
            data = json.load(open(sys.argv[2], encoding='utf8'))
            for r in data['rows']:
                cur.execute("SELECT props->'pts' FROM details WHERE id=%s", (r['id'],)); cur_pts = cur.fetchone()[0]
                if cur_pts != r['new']: print('bỏ qua (đã đổi sau t251):', r['id']); continue
                save(cur, r['id'], r['old'], 'restore_t251'); cur.execute("UPDATE details SET props = props - 'pts_rule' WHERE id=%s", (r['id'],))
            con.commit(); print('đã hoàn tác', len(data['rows'])); return
        cur.execute("SELECT DISTINCT entity_id FROM history WHERE entity='detail' AND action='pts' AND at >= %s", (CUTOFF,))
        keep = {int(x) for (x,) in cur.fetchall()}
        cur.execute("SELECT id, face_location_type, props->'pts', props->>'pts_rule' FROM details WHERE face_location_type IN ('hair_front','hair_back') ORDER BY id")
        rows, kept, bad = [], [], []
        for id, kind, pts, rule in cur.fetchall():
            if id in keep or rule == 't251': kept.append(id); continue
            if not pts or not all(k in pts for k in ('top', 'left', 'right', 'bottom')): bad.append(id); continue
            n = conv(pts, kind)
            if n is None: bad.append(id); continue
            rows.append({'id': id, 'kind': kind, 'old': pts, 'new': n})
        print(f"đổi {len(rows)} (trước {sum(r['kind']=='hair_front' for r in rows)}, sau {sum(r['kind']=='hair_back' for r in rows)}); giữ {len(kept)}: {kept}; lỗi/bỏ {bad}")
        if mode != 'apply': return
        os.makedirs(BK_DIR, exist_ok=True)
        fn = os.path.join(BK_DIR, f"gan_toc_truoc_t251_{datetime.datetime.now():%Y%m%d_%H%M%S}.json")
        json.dump({'script': 't251', 'rule': {'A': A, 'B': B, 'C': C}, 'rows': rows}, open(fn, 'w', encoding='utf8'), ensure_ascii=False)
        for r in rows:
            save(cur, r['id'], r['new'], 't251')
            cur.execute("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'pts', %s)", (str(r['id']), json.dumps({'old': r['old'], 'new': r['new'], 'by': 't251'})))
        con.commit(); print('đã ghi; sao lưu:', fn)


if __name__ == '__main__':
    main()
