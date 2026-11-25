"""t249b: nạp chi tiết nam vẽ bằng t249 vào DB (pending, props.gioi_hop=['nam'], source_face = mặt nam) + bảng xem out/chi_tiet_nam.jpg ghép trên 4 mặt nam.
  python t249b_nap_nam.py xem            # bảng xem tất cả bản có ảnh (id = tên thư mục) để loại bản hỏng
  python t249b_nap_nam.py nap [bo_qua,...] # nạp, bỏ qua các tên thư mục liệt kê (loại hỏng); mũi được làm nhạt như t247
Chạy lại được: bản đã có lib_name trong DB bị bỏ qua."""
import os, sys, json, glob
import numpy as np, psycopg
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB, t246b_ghep_py as G, t247_mui_nhat as N
D = DB.D; P = D + '/part_lib'
LAB = {'eyes': 'Mắt', 'brows': 'Mày', 'nose': 'Mũi', 'mouth': 'Miệng'}
FACES = ['nam_tim', 'nam_vuong', 'nam_dai', 'nam_tron']


def libs():
    r = []
    for pj in sorted(glob.glob(P + '/nam_*__*/info.json')):
        n = os.path.basename(os.path.dirname(pj)); r.append((n, json.load(open(pj, encoding='utf8'))))
    return r


def xem(cur, items, ids):
    """items: [(tên, info)], ids: {tên: id DB}; ghép từng chi tiết lên chính mặt nguồn (crop)"""
    tiles = []
    for n, info in items:
        if n not in ids: continue
        f = G.face_info(cur, info['face']); sl = f['slots']; cx = sl['eyes'][0]; part = info['part']
        y0, y1 = {'eyes': (sl['brows'][1] - 30, sl['eyes'][1] + 35), 'mouth': (sl['mouth'][1] - 30, sl['mouth'][1] + 30), 'brows': (sl['brows'][1] - 25, sl['brows'][1] + 30), 'nose': (sl['nose'][1] - 40, sl['nose'][1] + 30)}[part]
        cv = G.compose(cur, info['face'], {part: ids[n]}, crop=False).crop((int(cx - 120), int(y0), int(cx + 120), int(y1)))
        t = Image.new('RGB', (240, cv.height + 12), 'white'); t.paste(cv, (0, 0), cv); ImageDraw.Draw(t).text((2, cv.height), f"{ids[n]} {n.split('__')[1]}", fill='black'); tiles.append(t)
    return tiles


def main():
    cmd = sys.argv[1]; skip = set((sys.argv[2] if len(sys.argv) > 2 else '').split(','))
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT props->>'lib_name', id FROM details WHERE props->>'lib_name' LIKE 'nam\\_%'"); ids = dict(cur.fetchall())
        items = libs(); pre = set(ids); NEW = bool(os.environ.get('NEW_ONLY')); OUTN = 'chi_tiet_nam_2.jpg' if NEW else 'chi_tiet_nam.jpg'
        if True:
            for n, info in items:
                if n in ids or n in skip: continue
                part = info['part']; core = f'part_lib/{n}/core.png'; sh = f'part_lib/{n}/shade.png'; orig = None
                if part == 'nose':
                    N.lam_nhat(Image.open(os.path.join(D, core))).save(os.path.join(D, f'part_lib/{n}/core_l1.png')); orig = DB.asset(cur, core, 'detail_core'); core = f'part_lib/{n}/core_l1.png'
                ca = DB.asset(cur, core, 'detail_core'); sa = DB.asset(cur, sh, 'detail_shade')
                props = {'lib_name': n, 'prompt': info['prompt'], 'seed': info['seed'], 'steps': info['steps'], 'inpaint_box': info['inpaint_box'], 'style': info['style'], 'style_idx': info['style_idx'],
                         'source_head_w': info['head_w'], 'source_cx': info['cx'], 'rect_in_source': info['rect'], 'anchor_abs': info['anchor_abs'], 'anchor_method': info['anchor_method'],
                         'single_part_inpaint': True, 'gioi_hop': ['nam'], 've_nam_t249': True}
                if 'sides' in info: props['sides'] = info['sides']
                if orig: props['nose_orig'] = {'core_asset_id': orig, 'path': f'part_lib/{n}/core.png'}
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,shade_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props)
                               VALUES (%s,%s,%s,%s,%s,%s,%s,%s,'neutral',%s,'pending',%s) RETURNING id""",
                            (part, f"{LAB[part]} {info['face']} / {info['style_idx'] + 1:02d}", ca, sa, info['size'][0], info['size'][1], round(info['anchor'][0], 1), round(info['anchor'][1], 1), info['face'], json.dumps(props)))
                ids[n] = cur.fetchone()[0]
            if cmd == 'nap': con.commit(); print('đã nạp', len(ids))
        tiles = xem(cur, [x for x in items if not NEW or x[0] not in pre], ids) if ids else []
        cols = 4; w = 240; rows = (len(tiles) + cols - 1) // cols; hh = max(t.height for t in tiles) if tiles else 10
        im = Image.new('RGB', (cols * w, rows * hh), 'white')
        for i, t in enumerate(tiles): im.paste(t, ((i % cols) * w, (i // cols) * hh))
        im.save(D + '/out/' + OUTN, quality=80); print(im.size)
        if cmd == 'xem': con.rollback()


if __name__ == '__main__': main()
