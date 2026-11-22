"""t240: KIỂU TÓC GIÓ THỔI / BAY (tóc trước + tóc sau): từ mỗi tóc hiện có (details hair_front/hair_back, bản đã vẽ lại style mới) vẽ các biến thể tóc bị gió thổi nhiều hướng.
Mở rộng khung ảnh để tóc bay ra ngoài, vẽ bằng FLUX edit, tách nền lại (alpha theo khoảng cách màu nền) vì hình dáng đổi; 4 điểm gán dời theo phần đệm.
  python t240_toc_gio.py test            # 4 tóc mẫu x mọi kiểu -> hair_lib/gio_test/ + bảng so sanh.jpg
  python t240_toc_gio.py gen [kiểu,...]  # vẽ hết (bỏ qua ảnh có sẵn) -> hair_lib/gio/<id>__<kiểu>.png
  python t240_toc_gio.py load            # nạp biến thể vào DB (details, variant_of=<id gốc>, status pending, tags.kieu_toc)
  python t240_toc_gio.py sheet           # bảng xem theo từng tóc"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
import t47_hair_db as DB
from comfy import edit

D = DB.D; OUT = D + '/hair_lib/gio'; TST = D + '/hair_lib/gio_test'
for p in (OUT, TST): os.makedirs(p, exist_ok=True)
BG = (232, 228, 220)
BASE = ("Redraw this exact same hairstyle, keeping the same hair color, the same bold dark ink outline style, the same fine strand drawing and the same overall hair volume, but now {MOTA}. Keep the hair exactly as long and as large as in the input (do not shorten it, do not make it thinner or smaller) and keep the same dark brown-black color. "
        "The hair roots at the scalp stay in the same place. Plain flat light grey background, no head, no face, no body, no other objects, no text.")
KIEU = {
 'gio_trai': ("nhẹ sang trái", "a moderate wind blows it toward the LEFT side of the image: the loose strands and the ends sweep and curve to the left, a few thin flyaway strands"),
 'gio_phai': ("nhẹ sang phải", "a moderate wind blows it toward the RIGHT side of the image: the loose strands and the ends sweep and curve to the right, a few thin flyaway strands"),
 'gio_manh_trai': ("mạnh sang trái", "a strong gale blows it hard toward the LEFT side of the image: the whole hair mass streams horizontally to the left in long flowing locks with many flying strands"),
 'gio_manh_phai': ("mạnh sang phải", "a strong gale blows it hard toward the RIGHT side of the image: the whole hair mass streams horizontally to the right in long flowing locks with many flying strands"),
 'bay_len': ("bay lên", "it floats and lifts upward as if weightless or hit by an updraft: the locks rise and swirl upward with the ends curling upward"),
 'roi': ("rối bù", "it is tousled and disheveled as after a fight: messy uneven locks, strands sticking out in different directions, a wild unkempt look"),
}


def rows(cur):
    cur.execute("SELECT d.id, d.face_location_type, d.name, a.path, d.props FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.face_location_type IN ('hair_front','hair_back') AND d.variant_of IS NULL ORDER BY d.id"); return cur.fetchall()


def pad_of(W, H): return int(W * 0.55) // 16 * 16, int(H * 0.22) // 16 * 16, int(H * 0.08) // 16 * 16     # trái/phải, trên, dưới


def ve(path, mota, seed):
    im = Image.open(os.path.join(D, path)).convert('RGBA'); W, H = im.size; px, pt, pb = pad_of(W, H)
    w2, h2 = (W + 2 * px + 15) // 16 * 16, (H + pt + pb + 15) // 16 * 16
    cv = Image.new('RGBA', (w2, h2), BG + (255,)); cv.alpha_composite(im, (px, pt))
    out = edit(cv.convert('RGB'), BASE.replace('{MOTA}', mota), seed); arr = np.asarray(out).astype(float)
    dist = np.sqrt(((arr - np.array(BG)) ** 2).sum(-1)); al = np.clip((dist - 30) / 40, 0, 1)
    lab, n = ndi.label(al > 0.35)
    if n:
        sizes = ndi.sum(al > 0.35, lab, range(1, n + 1)); big = lab == (int(np.argmax(sizes)) + 1)
        near = ndi.binary_dilation(big, iterations=70); keep = np.zeros_like(big)
        for i2, s2 in enumerate(sizes, 1):
            if s2 >= 60 and (near & (lab == i2)).any(): keep |= (lab == i2)
        al = al * ndi.binary_dilation(keep, iterations=3)
    im2 = Image.fromarray(np.dstack([arr, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA'); bb = im2.getbbox()
    return im2, (px, pt), bb


def thu_nho(path, W=300):
    im = Image.open(path).convert('RGBA'); k = W / max(im.size[0], 1); im = im.resize((W, max(1, int(im.height * k)))); b = Image.new('RGB', im.size, (240, 236, 228)); b.paste(im, (0, 0), im); return b


def main():
    w = sys.argv[1] if len(sys.argv) > 1 else 'test'
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        R = rows(cur)
        if w == 'test':
            pick = [r for r in R if r[0] in (1233, 1227, 1258)] + [r for r in R if r[1] == 'hair_back'][::30][:1]
            cells = []; H = 360
            for i, t, n, p, pr in pick:
                row = [thu_nho(os.path.join(D, p), 240)]
                for k, (lab, mt) in KIEU.items():
                    f = f'{TST}/{i}__{k}.png'
                    if not os.path.exists(f): im, off, bb = ve(p, mt, 11); im.save(f)
                    row.append(thu_nho(f, 240)); print('thử', i, k, flush=True)
                cells.append(row)
            Wc = 244; Hc = max(c.height for r in cells for c in r) + 4; sh = Image.new('RGB', (Wc * 7, Hc * len(cells)), 'white')
            for ri, r in enumerate(cells):
                for ci, c in enumerate(r): sh.paste(c, (ci * Wc, ri * Hc))
            sh.save(TST + '/so_sanh.jpg', quality=86); print('->', TST + '/so_sanh.jpg')
        elif w == 'gen':
            want = sys.argv[2].split(',') if len(sys.argv) > 2 else list(KIEU)
            for i, t, n, p, pr in R:
                for k in want:
                    f = f'{OUT}/{i}__{k}.png'
                    if os.path.exists(f): continue
                    im, off, bb = ve(p, KIEU[k][1], 100 + i % 50); im.save(f); json.dump({'pad': off}, open(f[:-4] + '.json', 'w')); print('OK', i, k, flush=True)
        elif w == 'load':
            import hashlib
            for i, t, n, p, pr in R:
                cur.execute("SELECT w,h FROM details WHERE id=%s", (i,))
                for k, (lab, mt) in KIEU.items():
                    f = f'{OUT}/{i}__{k}.png'
                    if not os.path.exists(f): continue
                    rel = os.path.relpath(f, D).replace('\\', '/'); im = Image.open(f); off = json.load(open(f[:-4] + '.json'))['pad']
                    cur.execute("SELECT id FROM details WHERE variant_of=%s AND tags->>'kieu_toc'=%s", (i, k))
                    if cur.fetchone(): continue
                    cur.execute("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,%s,%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET seen_at=now() RETURNING id",
                                (rel, 'core', im.width, im.height, os.path.getsize(f), hashlib.sha256(open(f, 'rb').read()).hexdigest())); aid = cur.fetchone()[0]
                    pts = {q: [v[0] + off[0], v[1] + off[1]] for q, v in pr['pts'].items()}; pr2 = dict(pr); pr2['pts'] = pts; pr2['kieu_toc'] = k; pr2['source'] = rel
                    cur.execute("INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,variant_of,status,tags,props) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,'pending',%s,%s)",
                                (t, f'{n} [gió: {lab}]', aid, im.width, im.height, pts['top'][0], pts['top'][1], i, json.dumps({'kieu_toc': k}), json.dumps(pr2)))
            con.commit(); print('đã nạp biến thể')


if __name__ == '__main__': main()
