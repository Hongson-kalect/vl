"""Nạp TRANG PHỤC DÁNG GẦY (đã vẽ ở pipeline cũ t89/t101: outfit_lib/cut4/<kiểu>__<pose>__<giới>_gay.png) vào DB theo quy trình hiện tại (t123):
  - đặt tên tệp mới <role>__gay__<giới>__<pose>, ghi outfit_lib/cut/<tên>.webp (+ _skin.webp, .json) và outfit_lib/detail/<tên>/core.webp
  - INSERT details (status pending) với props.tags {role, gioi, tuoi: truong_thanh, dang_nguoi: gay, pose, base_style}
  - chuẩn hoá màu da cổ như t170 (core_s1.webp, bản gốc ở props.neck_skin_orig)
  - đặt tỉ lệ để cổ = 0.88 x chuẩn của giới (nam 0.62, nữ 0.54) -> người gầy có cổ/vai mảnh hơn người thường (cần web 8765 chạy để đo)
Sau đó chạy t175_outfit_tags.py apply (nhóm nam_gay / nu_gay).
Chạy: python tools/anh/t178_outfit_gay_load.py dry|apply|remove   (remove = xoá các dòng đã nạp bằng script này khỏi DB; file giữ nguyên)
"""
import os, sys, json, shutil, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
from PIL import Image
import t47_hair_db as DB
import t93_outfit_db as X
import t170_outfit_neck_skin as NS

D = os.path.dirname(os.path.abspath(__file__)); C4 = D + '/outfit_lib/cut4'; CUT = D + '/outfit_lib/cut'
NECK = {'nam': 0.62, 'nu': 0.54}; THIN = 0.88; LO, HI = 0.7, 1.4
GVI = {'nam': 'nam', 'nu': 'nữ'}


def items(cur):
    out = []
    for f in sorted(os.listdir(C4)):
        if not f.endswith('_gay.png'): continue
        sid, pose, gd = f[:-4].split('__'); g = gd.split('_')[0]
        cur.execute("select code from outfit_style_tag where style=%s and kind='role' order by code limit 1", (sid,)); r = cur.fetchone()
        if not r: print('  bỏ qua (kiểu không có role):', f); continue
        role = r[0]; cur.execute("select label from registry where kind='role' and code=%s", (role,)); lab = (cur.fetchone() or [role])[0]
        out.append({'src': f, 'sid': sid, 'pose': pose, 'g': g, 'role': role, 'label': lab, 'file': f'{role}__gay__{g}__{pose}'})
    return out


def main():
    mode = (sys.argv[1:] or ['dry'])[0]
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        if mode == 'remove':
            cur.execute("delete from details where face_location_type='outfit' and props->'tags'->>'dang_nguoi'='gay' and props->>'source' like 'outfit_lib/cut/%%__gay__%%' returning id")
            print('đã xoá', len(cur.fetchall())); con.commit(); return
        cur.execute("select props->>'source' from details where face_location_type='outfit'"); have = {r[0] for r in cur.fetchall()}
        L = [it for it in items(cur) if f"outfit_lib/cut/{it['file']}.webp" not in have]
        for it in L: print(' ', it['src'], '->', it['file'], '|', it['label'])
        print('sẽ nạp', len(L))
        if mode != 'apply' or not L: return
        new = []
        for it in L:
            base = f"{C4}/{it['src'][:-4]}"; info = json.load(open(base + '.json'))
            im = Image.open(base + '.png').convert('RGBA'); o = f"{CUT}/{it['file']}"
            im.save(o + '.webp', 'WEBP', quality=90, alpha_quality=90, method=6)
            if os.path.exists(base + '_skin.png'): Image.open(base + '_skin.png').save(o + '_skin.webp', 'WEBP', lossless=True)
            shutil.copy(base + '.json', o + '.json')
            pts = X.pts_from(info['neck'][0], info['src_shoulder_y'], info['shoulder_w']); pts['bottom'][1] = round(min(pts['bottom'][1], 0.96 * im.height), 1)
            rel = f"outfit_lib/detail/{it['file']}/core.webp"; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
            im.save(os.path.join(D, rel), 'WEBP', quality=90, alpha_quality=90, method=6); ca = DB.asset(cur, rel, 'detail_core')
            props = {'source': f"outfit_lib/cut/{it['file']}.webp", 'source_cut4': f"outfit_lib/cut4/{it['src']}", 'kind': 'outfit', 'style': f"{it['role']}__gay__{it['g']}",
                     'pose': it['pose'], 'pts': pts, 'scale': 1.0, 'shoulder_w': info['shoulder_w'], 'cut_top': 0, 'cut_bottom': 0, 'skin': '#f7e8dc',
                     'tags': {'role': it['role'], 'gioi': it['g'], 'tuoi': 'truong_thanh', 'dang_nguoi': 'gay', 'pose': it['pose'], 'base_style': it['sid']}}
            # chuẩn hoá da cổ (như t170)
            out, npx, d0 = NS.process(im, pts)
            if out is not None and d0 >= 0.8:
                r1 = rel.replace('core.webp', 'core_s1.webp'); out.save(os.path.join(D, r1), 'WEBP', quality=90, alpha_quality=90, method=6)
                data = open(os.path.join(D, r1), 'rb').read()
                cur.execute("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'detail_core',%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width,height=EXCLUDED.height,sha256=EXCLUDED.sha256 RETURNING id",
                            (r1, out.width, out.height, len(data), hashlib.sha256(data).hexdigest()))
                ca = cur.fetchone()[0]; props['neck_skin_orig'] = rel; props['neck_skin'] = {'px': npx, 'dist_truoc': round(d0, 1)}
            elif out is None: print('  da cổ: không tìm được vùng', it['file'])
            name = f"{it['label']} / gầy yếu {GVI[it['g']]} / {it['pose']}  ·  #{it['file']}"
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props)
                           VALUES ('outfit',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s) RETURNING id""",
                        (name, ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps(props, ensure_ascii=False)))
            new.append((cur.fetchone()[0], it['g']))
        con.commit(); print('đã nạp', len(new))
        # tỉ lệ theo cổ (đo qua web 8765)
        import t173_neck_normalize as T
        M = {m[0]: m for m in T.measure()}
        for i, g in new:
            if i not in M: print('  không đo được cổ', i); continue
            wd = M[i][4]; ds = M[i][3]; f = min(HI, max(LO, NECK[g] * THIN / wd)); s = round(ds * f, 3)
            cur.execute("update details set props = props || jsonb_build_object('scale', %s::float) where id=%s", (s, i))
            print(f'  tỉ lệ {i} ({g}): cổ đo {wd:.3f} -> x{s}')
        con.commit()


if __name__ == '__main__':
    main()
