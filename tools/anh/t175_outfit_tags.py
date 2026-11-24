"""Gắn tag cho trang phục vào cột details.tags để lọc/duyệt và chỉnh tỉ lệ theo nhóm trên web 8765.

Nguồn: props.tags (ghi lúc vẽ/nạp: gioi, tuoi, role, pose, base_style, dang_nguoi) + outfit_style / outfit_style_tag
(registry kiểu trang phục) + nhãn tiếng Việt trong registry.

Tag ghi ra (details.tags):
  nhom        nam_truong_thanh | nam_lao | nu_truong_thanh | nu_lao | nam_gay | nu_gay   (khoá chính để duyệt + chỉnh tỉ lệ theo nhóm)
  dang        thuong | gay | beo   (dáng người; gầy nạp bằng t178)
  gioi, tuoi, role, role_label, pose, base_style, base_label, branch
  faction_type [..], wealth, exposure, build [..], vibe [..], outfit_faction [..]
  canh_bao [..]: lech_gioi_kieu_goc (giới ảnh khác giới của kiểu gốc), kieu_goc_tre_em, kieu_goc_ngoai_registry
  ghi_chu [..]: cảnh báo đã duyệt (DA_DUYET) / lịch sử sửa (t176)
  co_do_khong_chuan: lý do số đo cổ t173 không dùng được (mũ trùm, cổ lông, vác đồ)
Chạy: python tools/anh/t175_outfit_tags.py dry|apply|restore
  apply  : sao lưu details.tags cũ vào backup/outfit_tags_<ngày>.json rồi ghi tag mới (giữ khoá khác nếu có)
  restore: ghi lại tags từ file sao lưu mới nhất
"""
import os, sys, json, glob, datetime, collections
import psycopg

ROOT = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(os.path.dirname(ROOT))
env = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'db', '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
# Đã duyệt 2026-11-24 (t176): bỏ cảnh báo, ghi lý do vào tag ghi_chu.
DA_DUYET = {
    2610: ('lech_gioi_kieu_goc', 'ngoại tộc nam mặc áo hở bụng (gốc kiểu nữ g07): giữ'),
    2611: ('lech_gioi_kieu_goc', 'ngoại tộc nam mặc áo hở bụng (gốc kiểu nữ g07): giữ'),
    2819: ('lech_gioi_kieu_goc', 'tôi tớ / gia nô nam (gốc kiểu nha hoàn m14): giữ'),
    2820: ('lech_gioi_kieu_goc', 'tôi tớ / gia nô nam (gốc kiểu nha hoàn m14): giữ'),
}
# Số đo cổ của t173 không đáng tin (mũ trùm, cổ lông, vác đồ trên vai làm cổ "to" ra) -> không ép tỉ lệ theo cổ, chỉnh bằng mắt.
CO_DO_KHONG_CHUAN = {2447: 'mũ trùm', 2512: 'cổ lông du mục', 2513: 'cổ lông du mục', 2616: 'vác đồ trên vai', 2619: 'vác đồ trên vai'}
MULTI = ('faction_type', 'build', 'vibe', 'outfit_faction')
OWN = {'nhom', 'dang', 'gioi', 'tuoi', 'role', 'role_label', 'pose', 'base_style', 'base_label', 'branch', 'wealth', 'exposure', 'canh_bao', 'ghi_chu', 'co_do_khong_chuan', *MULTI}


def build(con):
    cur = con.cursor()
    cur.execute("select code,label,branch,gioi from outfit_style")
    styles = {c: {'label': l, 'branch': b, 'gioi': g or []} for c, l, b, g in cur.fetchall()}
    cur.execute("select style,kind,code from outfit_style_tag")
    stag = collections.defaultdict(lambda: collections.defaultdict(list))
    for s, k, c in cur.fetchall(): stag[s][k].append(c)
    cur.execute("select code,label from registry where kind='role'")
    roles = dict(cur.fetchall())
    cur.execute("select id, props, tags from details where face_location_type='outfit' order by id")
    out = []
    for did, props, old in cur.fetchall():
        pt = props.get('tags') or {}
        g, tu, bs = pt.get('gioi'), pt.get('tuoi'), pt.get('base_style')
        st = styles.get(bs)
        dang = pt.get('dang_nguoi') or ''
        t = {'nhom': f'{g}_gay' if dang == 'gay' else f'{g}_{tu}', 'dang': dang if dang in ('gay', 'beo') else 'thuong', 'gioi': g, 'tuoi': tu, 'role': pt.get('role'), 'role_label': roles.get(pt.get('role'), pt.get('role')),
             'pose': pt.get('pose') or props.get('pose'), 'base_style': bs, 'base_label': st['label'] if st else None,
             'branch': st['branch'] if st else None}
        tg = stag.get(bs, {})
        for k in MULTI: t[k] = sorted(set(tg.get(k, [])))
        t['wealth'] = (tg.get('wealth') or [None])[0]
        t['exposure'] = (tg.get('exposure') or [None])[0]
        cb = []
        if not st: cb.append('kieu_goc_ngoai_registry')
        elif g not in st['gioi']: cb.append('lech_gioi_kieu_goc')
        if (bs or '').startswith('dn_te'): cb.append('kieu_goc_tre_em')
        gc = []
        if did in DA_DUYET and DA_DUYET[did][0] in cb: cb.remove(DA_DUYET[did][0]); gc.append(DA_DUYET[did][1])
        if did in CO_DO_KHONG_CHUAN: t['co_do_khong_chuan'] = CO_DO_KHONG_CHUAN[did]
        if (pt.get('base_style_cu') or '').startswith('dn_te'): gc.append(f"kiểu gốc cũ {pt['base_style_cu']} (mã trẻ em) đã đổi sang {bs}; ảnh là người già")
        t['canh_bao'] = cb; t['ghi_chu'] = gc
        new = {k: v for k, v in (old or {}).items() if k not in OWN}
        new.update({k: v for k, v in t.items() if v not in (None, [], '')})
        if cb: new['canh_bao'] = cb
        out.append((did, old or {}, new))
    return out


def main():
    mode = (sys.argv[1:] or ['dry'])[0]
    with psycopg.connect(DSN) as con:
        if mode == 'restore':
            f = sorted(glob.glob(os.path.join(GAME, 'backup', 'outfit_tags_*.json')))[-1]
            data = json.load(open(f, encoding='utf8'))
            with con.cursor() as cur:
                for k, v in data.items(): cur.execute("update details set tags=%s where id=%s", (json.dumps(v), int(k)))
            con.commit(); print('restore', len(data), f); return
        rows = build(con)
        nhom = collections.Counter(n['nhom'] for _, _, n in rows)
        cb = collections.Counter(c for _, _, n in rows for c in n.get('canh_bao', []))
        print('trang phục:', len(rows)); print('nhóm:', dict(nhom)); print('cảnh báo:', dict(cb))
        for did, _, n in rows:
            if n.get('canh_bao'): print(' ', did, n.get('nhom'), n.get('role'), n.get('base_style'), n['canh_bao'])
        if mode != 'apply': return
        bk = os.path.join(GAME, 'backup', f'outfit_tags_{datetime.date.today()}.json')
        if not os.path.exists(bk): json.dump({str(d): o for d, o, _ in rows}, open(bk, 'w', encoding='utf8'), ensure_ascii=False)
        with con.cursor() as cur:
            for did, _, n in rows: cur.execute("update details set tags=%s, updated_at=now() where id=%s", (json.dumps(n, ensure_ascii=False), did))
        con.commit(); print('đã ghi; sao lưu:', bk)


if __name__ == '__main__':
    main()
