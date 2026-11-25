"""KIỂU ĐẦU GẦY (2026-11-25): 2 mặt base mới cho dáng gầy gò (nam + nữ), cổ mảnh hơn mặt trưởng thành (nhất là nam) để khớp trang phục dáng gầy (t178/t180).
Cùng cách t108 (đầu trọc, mặt trơn, 768x1024) -> head_lib/gay_<giới>_<dáng>__s<seed>.png; chọn 1 ảnh mỗi giới rồi xử lý như t109 + t110 (cắt vai) + t112 (mờ đỉnh đầu).
  python t242_heads_gay.py gen [seed ...]          vẽ (mặc định seed 1 2 3 4), bảng head_lib/gay_sheet.jpg
  python t242_heads_gay.py load gay_nam_dai__s2 gay_nu_dai__s3   xử lý + nạp DB (mã mặt = phần trước '__s'), age_group='gay'
  python t242_heads_gay.py neck                  đo bề rộng cổ (dưới cằm 6% chiều cao đầu, đơn vị bề rộng đầu) của mọi mặt
"""
import os, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/head_lib'
STYLE = ("style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal\n\n"
         "face: faceless, face flat color, ABSOLUTELY BLANK smooth face, no facial features, ")
TYPES = {
 'gay_nam': 'a gaunt skinny young adult man about 25 years old, completely bald head with no hair, very thin scrawny body, long thin slender neck, visible collarbones, narrow bony sloping shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the shoulders',
 'gay_nu': 'a gaunt skinny young adult woman about 25 years old, completely bald head with no hair, very thin delicate body, long very thin slender neck, visible collarbones, narrow sloping shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the chest',
}
SHAPE = ('dai', 'long narrow face, hollow sunken cheeks, slender chin')


def gen_all(seeds):
    from comfy import gen
    paths = []
    for t, desc in TYPES.items():
        for s in seeds:
            p = f'{OUT}/{t}_{SHAPE[0]}__s{s}.png'; paths.append(p)
            if os.path.exists(p): continue
            gen(desc + '\n\n' + STYLE + SHAPE[1], 768, 1024, s).save(p); print('ok', t, s, flush=True)
    sheet(paths, OUT + '/gay_sheet.jpg')


def sheet(paths, out, w=256):
    n = len(paths); cols = min(n, 4); rows = (n + cols - 1) // cols; S = Image.new('RGB', (cols * w, rows * (w * 4 // 3 + 20)), 'white'); d = ImageDraw.Draw(S)
    for i, p in enumerate(paths):
        im = Image.open(p).convert('RGB').resize((w, w * 4 // 3)); x, y = (i % cols) * w, (i // cols) * (w * 4 // 3 + 20); S.paste(im, (x, y)); d.text((x + 4, y + w * 4 // 3 + 4), os.path.basename(p)[:-4], fill='black')
    S.save(out, quality=88); print('->', out)


def load(picks):
    import psycopg, t47_hair_db as DB, t109_heads_db as H, t110_cut_shoulders as CS, t112_soften_crown as SC
    H.INFO['gay_nam'] = ('gay', 'nam', (0.50, 0.71, 0.835)); H.INFO['gay_nu'] = ('gay', 'nu', (0.50, 0.71, 0.835))
    codes = []
    for p in picks:
        code = p.split('__s')[0]; shutil.copy(f'{OUT}/{p}.png', f'{OUT}/{code}.png'); codes.append(code)
    sys.argv = ['t109'] + codes; H.main()                                                    # base_pick_v2/<mã>.png + _cut.png + faces + face_slots (điểm neo ước từ f03_tim)
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for code in codes:
            cur.execute("UPDATE faces SET tags = tags || %s::jsonb, head_scale=%s, neck_side_w=%s, name=%s WHERE code=%s",
                        (json.dumps({'dang': 'gay', 'from_pick': [p for p in picks if p.startswith(code)][0]}), 0.56, 0.36 if 'nu' in code else 0.40, ('Gầy nam' if code.startswith('gay_nam') else 'Gầy nữ') + ' / mặt dài', code))
            cur.execute("SELECT chin, head_top, head_w FROM faces WHERE code=%s", (code,)); chin, ht, hw = cur.fetchone()
            for suf in ('.png', '_cut.png'): shutil.copy(f'{CS.IMG}/{code}{suf}', f'{CS.BK}/{code}{suf}')       # backup trước cắt vai (như t110)
            y, wmin = CS.apply(code, chin, ht, hw); print(code, 'cắt vai y =', y, 'cổ min', round(wmin, 1))
            for suf in ('.png', '_cut.png'): shutil.copy(f'{SC.IMG}/{code}{suf}', f'{SC.BK}/{code}{suf}')       # backup trước mờ đỉnh đầu (như t112)
            cur.execute("SELECT avg(y) FROM face_slots s JOIN faces f ON f.id=s.face_id WHERE f.code=%s AND s.face_location_type IN ('hair_left','hair_right')", (code,)); ear = cur.fetchone()[0]
            SC.process(code, ht, chin, float(ear)); print(code, 'mờ đỉnh đầu xong')
            meta = json.load(open(CS.BK + '/meta.json')); meta[code] = {'y_cut': int(y), 'neck_min_width': round(wmin, 1), 'chin': chin}; json.dump(meta, open(CS.BK + '/meta.json', 'w'), indent=1)
            # cập nhật bytes/sha của asset sau khi xử lý
            DB.asset(cur, f'base_pick_v2/{code}.png', 'face_base')
    neck()


def neck():
    import psycopg, t47_hair_db as DB
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT f.code, f.head_top, f.chin, f.head_w, f.head_scale, a.path FROM faces f JOIN image_assets a ON a.id=f.asset_id ORDER BY f.age_group, f.gender, f.code"); rows = cur.fetchall()
    for code, ht, chin, hw, hs, path in rows:
        a = np.asarray(Image.open(os.path.join(D, path.replace('.png', '_cut.png'))).convert('RGBA'))[..., 3] > 127
        y = int(chin + 0.06 * (chin - ht)); xs = np.where(a[y])[0]; w = (xs.max() - xs.min()) if len(xs) else 0
        print(f'{code:16s} cổ {w:4d}px = {w / hw:.3f} bề rộng đầu')


if __name__ == '__main__':
    m = sys.argv[1]
    if m == 'gen': gen_all([int(x) for x in sys.argv[2:]] or [1, 2, 3, 4])
    elif m == 'load': load(sys.argv[2:])
    elif m == 'neck': neck()
