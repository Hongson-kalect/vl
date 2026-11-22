"""Lọc trùng lô mắt mới (kiểu 16..31) với mắt đang có trong DB, nạp phần giữ lại vào details (pending) và làm bảng ảnh xem.
Dùng: python t32_more.py eyes 16 32"""
import os, sys, json, glob, hashlib, numpy as np, psycopg
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); P = D + '/part_lib'
part, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); TH = 0.95 if part == 'mouth' else 0.88
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
LAB = {'eyes': 'Mắt', 'brows': 'Mày', 'nose': 'Mũi', 'mouth': 'Miệng'}
def sig(d, info):
    hw = info['head_w']; cs = []
    for L in ('core', 'shade'):
        im = Image.open(f'{d}/{L}.png'); s = 200 / hw
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.BILINEAR)
        al = np.asarray(im)[..., 3].astype(float) / 255; ax, ay = info['anchor'][0] * s, info['anchor'][1] * s
        can = np.zeros((120, 200)); ox, oy = int(round(100 - ax)), int(round(60 - ay))
        for y in range(al.shape[0]):
            yy = y + oy
            if 0 <= yy < 120:
                x0 = max(0, ox); x1 = min(200, ox + al.shape[1])
                if x1 > x0: can[yy, x0:x1] = np.maximum(can[yy, x0:x1], al[y, x0 - ox:x1 - ox])
        cs.append(can.reshape(60, 2, 100, 2).mean((1, 3)).ravel())
    im = np.asarray(Image.open(f'{d}/core.png')).astype(float); m = im[..., 3] > 80
    ch = ((im[..., :3] - im[..., :3].mean(2, keepdims=True))[m]).mean(0) / 255 if m.any() else np.zeros(3)
    v = np.concatenate([cs[0], 0.5 * cs[1]]); v = v / (np.linalg.norm(v) + 1e-9)
    return np.concatenate([v, 6 * ch]) / np.sqrt(1 + 36 * (ch @ ch))
def asset(cur, rel, kind):
    p = os.path.join(D, rel); im = Image.open(p)
    cur.execute("""INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,%s,%s,%s,%s,%s)
                   ON CONFLICT (path) DO UPDATE SET seen_at=now(), width=EXCLUDED.width, height=EXCLUDED.height, sha256=EXCLUDED.sha256 RETURNING id""",
                (rel, kind, im.width, im.height, os.path.getsize(p), hashlib.sha256(open(p, 'rb').read()).hexdigest())); return cur.fetchone()[0]
with psycopg.connect(DSN) as con, con.cursor() as cur:
    cur.execute("SELECT props->>'lib_name' FROM details WHERE face_location_type=%s AND props->>'lib_name' IS NOT NULL", (part,))
    have = [r[0] for r in cur.fetchall() if r[0] and os.path.exists(f'{P}/{r[0]}/info.json')]
    if os.environ.get('NOOLD'): have = []   # NOOLD=1: mẫu cũ bị cụt nên không dùng làm mốc lọc trùng
    keep = [(n, sig(f'{P}/{n}', json.load(open(f'{P}/{n}/info.json', encoding='utf8')))) for n in have]; print('đang có', len(keep))
    new = []
    for pj in sorted(glob.glob(f'{P}/*__{part}_*/info.json')):
        info = json.load(open(pj, encoding='utf8'));
        if a <= info['style_idx'] < b: new.append((os.path.basename(os.path.dirname(pj)), info))
    kept, dropped = [], []
    for n, info in new:
        v = sig(f'{P}/{n}', info); best = max((float(v @ kv) for _, kv in keep), default=0)
        if best >= TH: dropped.append((n, round(best, 3)))
        else: keep.append((n, v)); kept.append((n, info))
    print('mới', len(new), 'giữ', len(kept), 'bỏ trùng', len(dropped))
    for n, info in kept:
        ca = asset(cur, f'part_lib/{n}/core.png', 'detail_core'); sa = asset(cur, f'part_lib/{n}/shade.png', 'detail_shade')
        props = {'lib_name': n, 'prompt': info['prompt'], 'seed': info['seed'], 'steps': info['steps'], 'inpaint_box': info['inpaint_box'], 'style': info['style'], 'style_idx': info['style_idx'],
                 'source_head_w': info['head_w'], 'source_cx': info['cx'], 'rect_in_source': info['rect'], 'anchor_abs': info['anchor_abs'], 'anchor_method': info['anchor_method'], 'single_part_inpaint': True}
        if 'sides' in info: props['sides'] = info['sides']
        cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,shade_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props)
                       VALUES (%s,%s,%s,%s,%s,%s,%s,%s,'neutral',%s,'pending',%s)""",
                    (part, f"{LAB[part]} {info['face']} / {info['style_idx'] + 1:02d}", ca, sa, info['size'][0], info['size'][1], round(info['anchor'][0], 1), round(info['anchor'][1], 1), info['face'], json.dumps(props)))
    cur.execute("SELECT count(*) FROM details WHERE face_location_type=%s", (part,)); print('tổng', part, 'trong DB', cur.fetchone()[0])
# bảng ảnh xem
cols = 4; cw, chh = 330, 150; rows = (len(kept) + cols - 1) // cols; sh = Image.new('RGB', (cols * (cw + 4), max(1, rows) * (chh + 4)), (255, 255, 255))
for i, (n, info) in enumerate(kept):
    o = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB')); sk = tuple(int(x) for x in np.median(o[150:260, 340:430].reshape(-1, 3), 0)); t = Image.new('RGB', (cw, chh), sk)
    for L in ('core', 'shade'):
        im = Image.open(f'{P}/{n}/{L}.png'); s = min(1, (cw - 4) / im.width, (chh - 4) / im.height)
        if s < 1: im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
        t.paste(im, ((cw - im.width) // 2, (chh - im.height) // 2), im)
    ImageDraw.Draw(t).text((4, 2), f"{info['face'][:3]} #{info['style_idx'] + 1}", fill=(255, 0, 0))
    sh.paste(t, ((i % cols) * (cw + 4), (i // cols) * (chh + 4)))
sh.save(f'{P}/sheet_new_{part}.jpg', quality=90); print('bảng', f'{P}/sheet_new_{part}.jpg')
