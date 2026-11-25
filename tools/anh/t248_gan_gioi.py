"""t248: GẮN TAG GIỚI (props.gioi_hop + props.gioi_hop_tu_dong=true) cho mắt/mày/mũi/miệng/tóc (chỉ bản không bị ẩn, không rejected).
  python t248_gan_gioi.py xem <loai> [rong]   # bảng để nhìn: out/_xem_<loai>.jpg (có id)
  python t248_gan_gioi.py ap_dung <file.json>  # {"eyes": {"nam":[ids], "nu":[ids]}, ...} ; id không liệt kê = cả hai
  python t248_gan_gioi.py bang                 # bảng kết quả out/gioi_<loai>.jpg (3 cột nam / nữ / cả hai)
  python t248_gan_gioi.py restore [loai...]    # gỡ gioi_hop của bản có gioi_hop_tu_dong
Bản đã có gioi_hop do người dùng (không có gioi_hop_tu_dong) KHÔNG bị ghi đè."""
import os, sys, json
import numpy as np, psycopg
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB
D = DB.D; OUT = D + '/out'
LOAI = ['eyes', 'brows', 'nose', 'mouth', 'hair_front', 'hair_back']
GRID = {'eyes': (4, 250, 70), 'brows': (4, 250, 50), 'nose': (8, 125, 100), 'mouth': (6, 165, 80), 'hair_front': (6, 165, 150), 'hair_back': (6, 165, 150)}


def rows(cur, t):
    cur.execute("""SELECT d.id,d.props,a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id
                   WHERE d.face_location_type=%s AND d.status<>'rejected' AND NOT (d.props ? 'an_trong_game') ORDER BY d.id""", (t,))
    return cur.fetchall()


def tile(path, w, h, label, border=None, pad=None):
    a = Image.open(os.path.join(D, path)).convert('RGBA'); bb = a.getbbox()
    if bb: a = a.crop(bb)
    k = min((w - 4) / a.width, (h - 4) / a.height, 3.0); a = a.resize((max(1, int(a.width * k)), max(1, int(a.height * k))), Image.LANCZOS)
    t = Image.new('RGB', (w, h + 12), (246, 232, 220)); t.paste(a, ((w - a.width) // 2, (h - a.height) // 2), a)
    d = ImageDraw.Draw(t); d.text((3, h), str(label), fill='black')
    if border: d.rectangle([0, 0, w - 1, h + 11], outline=border, width=2)
    return t


def grid(items, cols, w, h, W=None):
    n = len(items); r = (n + cols - 1) // cols; im = Image.new('RGB', (cols * w, max(1, r) * (h + 12)), 'white')
    for i, t in enumerate(items): im.paste(t, ((i % cols) * w, (i // cols) * (h + 12)))
    return im


def main():
    cmd = sys.argv[1]
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        if cmd == 'xem':
            t = sys.argv[2]; cols, w, h = GRID[t]; R = rows(cur, t)
            im = grid([tile(p, w, h, i) for i, pr, p in R], cols, w, h); im.save(f'{OUT}/_xem_{t}.jpg', quality=85); print(len(R), im.size)
        elif cmd == 'ap_dung':
            A = json.load(open(sys.argv[2], encoding='utf8')); n = 0
            for t, g in A.items():
                for gi, key in (('nam', 'nam'), ('nu', 'nu')):
                    for did in g.get(key, []):
                        cur.execute("""UPDATE details SET props = props || %s::jsonb WHERE id=%s AND face_location_type=%s AND (NOT props ? 'gioi_hop' OR props ? 'gioi_hop_tu_dong')""",
                                    (json.dumps({'gioi_hop': [gi], 'gioi_hop_tu_dong': True}), did, t)); n += cur.rowcount
            con.commit(); print('đã gắn', n)
        elif cmd == 'bang':
            for t in LOAI:
                cols, w, h = GRID[t]; R = rows(cur, t); col = {'nam': [], 'nu': [], 'ca': []}
                for i, pr, p in R:
                    g = pr.get('gioi_hop'); k = 'nam' if g == ['nam'] else 'nu' if g == ['nu'] else 'ca'
                    col[k].append(tile(p, w, h, i, (200, 0, 0) if pr.get('gioi_hop') and not pr.get('gioi_hop_tu_dong') else None))
                cw = 3 if t in ('eyes', 'brows') else 2 if t in ('mouth',) else 3
                tw = 1000 // 3 // cw; sc = tw / w; hh = max(10, int(h * sc))
                parts = []
                for k in ('nam', 'nu', 'ca'):
                    ts = [x.resize((tw, int((h + 12) * sc))) for x in col[k]]
                    parts.append(grid(ts, cw, tw, int((h + 12) * sc) - 12) if ts else Image.new('RGB', (cw * tw, 20), 'white'))
                Ht = max(p.height for p in parts) + 18; out = Image.new('RGB', (1000, Ht), 'white'); dr = ImageDraw.Draw(out)
                for i, (p, lab) in enumerate(zip(parts, ('NAM %d' % len(col['nam']), 'NU %d' % len(col['nu']), 'CA HAI %d' % len(col['ca'])))):
                    out.paste(p, (i * (1000 // 3), 16)); dr.text((i * (1000 // 3) + 4, 2), lab, fill=(200, 0, 0))
                    dr.line([i * (1000 // 3), 0, i * (1000 // 3), Ht], fill=(180, 180, 180))
                out.save(f'{OUT}/gioi_{t}.jpg', quality=82); print(t, len(col['nam']), len(col['nu']), len(col['ca']), out.size)
        elif cmd == 'restore':
            for t in (sys.argv[2:] or LOAI):
                cur.execute("UPDATE details SET props = props - 'gioi_hop' - 'gioi_hop_tu_dong' WHERE face_location_type=%s AND props ? 'gioi_hop_tu_dong'", (t,)); print(t, cur.rowcount)
            con.commit()


if __name__ == '__main__': main()
