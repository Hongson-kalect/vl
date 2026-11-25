"""t247: LÀM NHẠT NÉT MŨI (nét mực đậm, thô). Giữ hình; ghi file mới cạnh bản gốc (core_l1.png), core_asset_id trỏ sang file mới,
bản gốc ghi trong props.nose_orig = {core_asset_id, path}. Bóng shade giữ nguyên.
  python t247_mui_nhat.py thu       # chỉ dựng bảng trước/sau out/mui_nhat.jpg (không đụng DB, chưa ghi file mới trong DB)
  python t247_mui_nhat.py ap_dung   # ghi file + đổi DB (làm 1 lần; chạy lại sẽ bỏ qua mũi đã có nose_orig)
  python t247_mui_nhat.py restore   # trả core_asset_id về bản gốc, xoá props.nose_orig (file l1 vẫn còn trên đĩa)
Mức nhạt (hằng số): LIFT = kéo màu tối về TARGET theo độ tối; ALPHA_K = nhân độ đục; THIN = trộn với bản co (mảnh nét)."""
import os, sys, json
import numpy as np, psycopg
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB, t246b_ghep_py as G
D = DB.D
LIFT = 0.55; ALPHA_K = 0.72; THIN = 0.45; TARGET = (138, 112, 104); SUFFIX = 'core_l1.png'


def lam_nhat(im):
    a = np.asarray(im.convert('RGBA')).astype(float); al = a[..., 3] / 255
    er = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))).astype(float) / 255
    al2 = (al * (1 - THIN) + er * THIN) * ALPHA_K
    lum = (0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]) / 255; w = (LIFT * (1 - lum) ** 0.6)[..., None]
    rgb = a[..., :3] + (np.array(TARGET, float) - a[..., :3]) * w
    out = np.dstack([np.clip(rgb, 0, 255), np.clip(al2 * 255, 0, 255)]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')


def rows(cur):
    cur.execute("""SELECT d.id,d.props,c.path,c.id FROM details d JOIN image_assets c ON c.id=d.core_asset_id WHERE d.face_location_type='nose' ORDER BY d.id""")
    return cur.fetchall()


def sheet(cur, ids_paths):
    sel = [r for r in ids_paths][:6]; cols = []
    for did, path in sel:
        row = []
        for code in ('f03_tim', 'nam_tim'):
            for after in (False, True):
                f = G.face_info(cur, code); cv = G.img(f['path']).copy(); d = G.det_info(cur, did); sx, sy, sp = f['slots']['nose']; p = d['p']
                s = (f['hw'] / p['source_head_w'] if p.get('source_head_w') else 1) * (p.get('scale') or 1) * sp.get('scale', 1)
                for r in (d['sh'], d['core']):
                    if not r: continue
                    im = lam_nhat(G.img(r)) if (after and r == d['core']) else G.img(r)
                    G.put(cv, im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS), sx - d['ax'] * s, sy - d['ay'] * s)
                row.append(cv.crop((int(sx - 50), int(sy - 60), int(sx + 50), int(sy + 40))).resize((150, 150), Image.LANCZOS))
        cols.append(row)
    W = 4 * 150 + 10; H = len(cols) * 152
    out = Image.new('RGB', (W, H), 'white')
    for j, row in enumerate(cols):
        for i, c in enumerate(row): out.paste(c, (i * 150 + (10 if i >= 2 else 0), j * 152), c)
    out.save(D + '/out/mui_nhat.jpg', quality=88); return D + '/out/mui_nhat.jpg'


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'thu'
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        R = rows(cur)
        if cmd == 'thu':
            pick = [(r[0], r[2]) for r in R if 'nose_orig' not in r[1]][::12]
            print(sheet(cur, [(i, p) for i, p in pick])); return
        if cmd == 'restore':
            for did, props, path, aid in R:
                o = props.get('nose_orig')
                if o: cur.execute("UPDATE details SET core_asset_id=%s, props=props-'nose_orig' WHERE id=%s", (o['core_asset_id'], did))
            con.commit(); print('khôi phục xong'); return
        n = 0
        for did, props, path, aid in R:
            if 'nose_orig' in props: continue
            new = os.path.join(os.path.dirname(path), SUFFIX).replace('\\', '/')
            lam_nhat(Image.open(os.path.join(D, path))).save(os.path.join(D, new))
            nid = DB.asset(cur, new, 'detail_core')
            cur.execute("UPDATE details SET core_asset_id=%s, props=props||%s::jsonb, updated_at=now() WHERE id=%s", (nid, json.dumps({'nose_orig': {'core_asset_id': aid, 'path': path}}), did)); n += 1
        con.commit(); print('đã làm nhạt', n, 'mũi', 'LIFT', LIFT, 'ALPHA_K', ALPHA_K, 'THIN', THIN)


if __name__ == '__main__': main()
