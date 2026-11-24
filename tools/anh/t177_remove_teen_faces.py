"""Loại MẶT THIẾU NIÊN (age_group thanh_nien_tre: tn_nam_*, tn_nu_*) khỏi asset theo chính sách tuổi tối thiểu 18 (2026-11-20).
- Sao lưu faces / face_slots / combos / placements / image_assets của các mặt này -> backup/mat_thieu_nien_2026-11-24/db.json
- Chuyển file ảnh base_pick_v2/tn_*.png (+ _cut) sang backup/mat_thieu_nien_2026-11-24/base_pick_v2/ (không xoá hẳn)
- Xoá faces (face_slots/combos/placements xoá theo cascade) và image_assets không còn ai dùng.
Chạy: python tools/anh/t177_remove_teen_faces.py dry|apply|restore
"""
import os, sys, json, glob, shutil, datetime
import psycopg

ROOT = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(os.path.dirname(ROOT))
env = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'db', '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
BKDIR = os.path.join(GAME, 'backup', 'mat_thieu_nien_2026-11-24')
TABLES = ('face_slots', 'combos', 'placements')


def rows(cur, sql, args):
    cur.execute(sql, args); cols = [c.name for c in cur.description]
    return [dict(zip(cols, r)) for r in cur.fetchall()]


def main():
    mode = (sys.argv[1:] or ['dry'])[0]
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        if mode == 'restore':
            bk = json.load(open(os.path.join(BKDIR, 'db.json'), encoding='utf8'))
            for t in ('image_assets', 'faces', *TABLES):
                for r in bk[t]:
                    cols = list(r); cur.execute(f"insert into {t} ({','.join(cols)}) values ({','.join(['%s'] * len(cols))}) on conflict do nothing",
                                                [json.dumps(v, ensure_ascii=False) if isinstance(v, (dict, list)) else v for v in r.values()])
            for f in glob.glob(os.path.join(BKDIR, 'base_pick_v2', '*.png')): shutil.move(f, os.path.join(ROOT, 'base_pick_v2', os.path.basename(f)))
            con.commit(); print('đã khôi phục', len(bk['faces']), 'mặt'); return
        faces = rows(cur, "select * from faces where age_group='thanh_nien_tre' order by id", ())
        ids = [f['id'] for f in faces]
        bk = {'faces': faces}
        for t in TABLES: bk[t] = rows(cur, f"select * from {t} where face_id = any(%s)", (ids,))
        bk['image_assets'] = rows(cur, "select * from image_assets where id = any(%s)", ([f['asset_id'] for f in faces],))
        files = sorted(set(sum([glob.glob(os.path.join(ROOT, 'base_pick_v2', f"{f['code']}*.png")) for f in faces], [])))
        print('mặt:', [f['code'] for f in faces]); print({t: len(bk[t]) for t in bk}); print('file:', len(files))
        if mode != 'apply' or not ids: return
        os.makedirs(os.path.join(BKDIR, 'base_pick_v2'), exist_ok=True)
        json.dump(bk, open(os.path.join(BKDIR, 'db.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=str)
        cur.execute("delete from faces where id = any(%s)", (ids,))
        cur.execute("""delete from image_assets a where a.id = any(%s) and not exists (select 1 from faces f where f.asset_id=a.id)
                       and not exists (select 1 from details d where d.core_asset_id=a.id or d.shade_asset_id=a.id)""", ([f['asset_id'] for f in faces],))
        cur.execute("insert into history (entity, entity_id, action, data) values ('face', %s, 'delete', %s)",
                    (','.join(map(str, ids)), json.dumps({'ly_do': 'chính sách tuổi >= 18, t177', 'ngay': str(datetime.date.today())}, ensure_ascii=False)))
        con.commit()
        for f in files: shutil.move(f, os.path.join(BKDIR, 'base_pick_v2', os.path.basename(f)))
        print('đã xoá', len(ids), 'mặt; chuyển', len(files), 'file vào', BKDIR)


if __name__ == '__main__':
    main()
