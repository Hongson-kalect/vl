"""Sửa các trang phục bị t175 cảnh báo (duyệt 2026-11-24).
  - 2793/2794/2795 'Võ sĩ nữ' thực ra vẽ thân nam -> đổi sang nam (tên, props.style, props.tags.gioi) và đặt lại tỉ lệ
    để cổ về chuẩn nam 0.62 bề rộng đầu (đo bằng t173.measure, cần web 8765 chạy).
  - 2475/2476/2666/2667: kiểu gốc là mã trẻ em dn_te01/02 nhưng ảnh là người già -> kiểu gốc dn_lao01 (Lão phu: áo thọ gấm).
  - 2819/2820 'nha hoàn' nam -> tên 'Tôi tớ / gia nô / ...' (giữ role nha_hoan = Tôi tớ).
  - bs11/bs12 (sát thủ hắc y) chưa có trong outfit_style -> thêm, tag chép từ m19 (Hắc y bó sát).
Chạy: python tools/anh/t176_outfit_fix.py dry|apply|restore   (sao lưu backup/outfit_fix_2026-11-24.json)
Sau apply: chạy lại t175_outfit_tags.py apply.
"""
import os, sys, json
import psycopg

ROOT = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(os.path.dirname(ROOT))
sys.path.insert(0, ROOT)
env = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'db', '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
BK = os.path.join(GAME, 'backup', 'outfit_fix_2026-11-24.json')
TO_NAM = [2793, 2794, 2795]
BASE_FIX = {2475: 'dn_lao01', 2476: 'dn_lao01', 2666: 'dn_lao01', 2667: 'dn_lao01'}
GIA_NO = [2819, 2820]
NEW_STYLES = {'bs11': 'Sát thủ: hắc y đai da, cầm kiếm', 'bs12': 'Sát thủ: hắc y viền bạc, đai khoá'}
NAM_TARGET, LO, HI = 0.62, 0.85, 1.25
IDS = TO_NAM + list(BASE_FIX) + GIA_NO


def snapshot(cur):
    cur.execute("select id, name, props from details where id = any(%s)", (IDS,))
    return {str(i): {'name': n, 'props': p} for i, n, p in cur.fetchall()}


def main():
    mode = (sys.argv[1:] or ['dry'])[0]
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        if mode == 'restore':
            bk = json.load(open(BK, encoding='utf8'))
            for i, r in bk['details'].items():
                cur.execute("update details set name=%s, props=%s, updated_at=now() where id=%s", (r['name'], json.dumps(r['props'], ensure_ascii=False), int(i)))
            for code in bk['new_styles']:
                cur.execute("delete from outfit_style_tag where style=%s", (code,)); cur.execute("delete from outfit_style where code=%s", (code,))
            con.commit(); print('đã trả lại', len(bk['details'])); return
        snap = snapshot(cur)
        plan = []
        for i in TO_NAM:
            r = snap[str(i)]; p = r['props']
            plan.append((i, r['name'].replace('trưởng thành nữ', 'trưởng thành nam').replace('__lon__nu__', '__lon__nam__'),
                         {'style': p['style'].replace('__nu', '__nam'), 'tags': {**p['tags'], 'gioi': 'nam'}}))
        for i, bs in BASE_FIX.items():
            p = snap[str(i)]['props']; plan.append((i, None, {'tags': {**p['tags'], 'base_style': bs, 'base_style_cu': p['tags']['base_style']}}))
        for i in GIA_NO:
            plan.append((i, snap[str(i)]['name'].replace('Tôi tớ / nha hoàn', 'Tôi tớ / gia nô'), {}))
        for i, n, patch in plan: print(i, n or '(giữ tên)', json.dumps(patch, ensure_ascii=False))
        cur.execute("select code from outfit_style where code = any(%s)", (list(NEW_STYLES),))
        have = {r[0] for r in cur.fetchall()}; add = [c for c in NEW_STYLES if c not in have]
        print('thêm kiểu:', add)
        if mode != 'apply': return
        if not os.path.exists(BK): json.dump({'details': snap, 'new_styles': add}, open(BK, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        for i, n, patch in plan:
            if n: cur.execute("update details set name=%s where id=%s", (n, i))
            if patch: cur.execute("update details set props = props || %s::jsonb, updated_at=now() where id=%s", (json.dumps(patch, ensure_ascii=False), i))
        cur.execute("select branch, gioi, props from outfit_style where code='m19'"); br, gi, pr = cur.fetchone()
        cur.execute("select kind, code from outfit_style_tag where style='m19'"); tg = cur.fetchall()
        for c in add:
            cur.execute("insert into outfit_style(code,label,branch,gioi,props) values (%s,%s,%s,%s,%s)",
                        (c, NEW_STYLES[c], br, ['nam'], json.dumps({'ghi_chu': 'thêm 2026-11-24 (t176) cho ảnh sát thủ đã nạp; tag chép từ m19'}, ensure_ascii=False)))
            for k, v in tg: cur.execute("insert into outfit_style_tag(style,kind,code) values (%s,%s,%s)", (c, k, v))
        con.commit(); print('đã sửa DB')
        # đặt lại tỉ lệ 3 ảnh võ sĩ theo chuẩn cổ nam (đo sau khi đã đổi tên -> t173 nhận là nam)
        import t173_neck_normalize as T
        M = {m[0]: m for m in T.measure() if m[0] in TO_NAM}
        for i in TO_NAM:
            _, g, raw, ds, wd, name = M[i]
            f = min(HI, max(LO, NAM_TARGET / wd)); s = round(ds * f, 3)
            cur.execute("update details set props = props || jsonb_build_object('scale', %s::float) where id=%s", (s, i))
            print(f'  tỉ lệ {i}: {ds} -> {s} (cổ đo {wd:.3f}, giới {g})')
        con.commit()


if __name__ == '__main__':
    main()
