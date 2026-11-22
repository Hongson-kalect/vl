"""VẼ LẠI TÓC (trước + sau) theo style trang phục/đầu mới: nét viền đậm, tóc nâu đen có bóng ấm, sợi tóc rõ. Giữ NGUYÊN hình dáng + kích thước + toạ độ (alpha gốc giữ nguyên).
  python t120_hair_restyle.py test            # vài ảnh thử -> hair_lib/restyle_test/
  python t120_hair_restyle.py gen             # vẽ hết -> hair_lib/restyle/<id>.png (bỏ qua ảnh đã vẽ)
  python t120_hair_restyle.py sheet           # bảng so sánh trước/sau
  python t120_hair_restyle.py apply           # ghi đè core.png trong detail (sao lưu ở backup/hair_truoc_ve_lai_2026-11-19/) + cập nhật DB
  python t120_hair_restyle.py restore         # khôi phục bản sao lưu"""
import os, sys, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
from comfy import edit
D = DB.D; OUT = D + '/hair_lib/restyle'; TST = D + '/hair_lib/restyle_test'; BK = D + '/../../backup/hair_truoc_ve_lai_2026-11-19'
for p in (OUT, TST): os.makedirs(p, exist_ok=True)
BG = (232, 228, 220)
PROMPT = ("Redraw this hair in a refined semi-realistic hand-painted wuxia illustration style: very dark brown-black hair (about #241a16, mostly dark), neutral warm dark brown not grey not purple, only small subtle warm-brown highlights and sheen and gentle watercolour shading, "
          "clearly drawn fine individual strands, a bold dark ink outline around the whole hair mass and its main locks (as bold as the outline of clothing in a comic illustration). "
          "NOT orange, NOT ginger, NOT red, NOT golden, NOT blonde, NOT purple, NOT grey, NOT glossy flat black. Keep EXACTLY the same hairstyle, silhouette, shape, size and position as the input image. Keep the same flat plain background colour. No face, no head, no skin, no extra objects.")


def rows(cur):
    cur.execute("SELECT d.id, d.face_location_type, d.name, a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.face_location_type IN ('hair_front','hair_back') ORDER BY d.id"); return cur.fetchall()


def restyle(path, seed):
    im = Image.open(os.path.join(D, path)).convert('RGBA'); W, H = im.size; a = np.asarray(im)[..., 3]
    bg = Image.new('RGBA', im.size, BG + (255,)); bg.alpha_composite(im); w2, h2 = (W + 15) // 16 * 16, (H + 15) // 16 * 16
    inp = Image.new('RGB', (w2, h2), BG); inp.paste(bg.convert('RGB'), (0, 0))
    out = edit(inp, PROMPT, seed).crop((0, 0, W, H)); arr = np.asarray(out).astype(float)
    # gỡ viền nền: điểm ảnh gần màu nền ở mép alpha kéo về màu tóc lân cận
    al = a / 255.0; inner = ndi.binary_erosion(a > 200, iterations=2)
    if inner.any():
        idx = ndi.distance_transform_edt(~inner, return_distances=False, return_indices=True); near = arr[idx[0], idx[1]]; edge = (al > 0.02) & ~inner
        arr[edge] = near[edge]
    return Image.fromarray(np.dstack([np.clip(arr, 0, 255), a]).astype(np.uint8), 'RGBA')


def main():
    w = sys.argv[1] if len(sys.argv) > 1 else 'test'
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        R = rows(cur)
        if w == 'test':
            pick = [r for r in R if r[0] in (1227, 1233)] + [r for r in R if r[1] == 'hair_back'][::25][:3]
            for i, t, n, p in pick:
                restyle(p, 5).save(f'{TST}/{i}.png'); Image.open(os.path.join(D, p)).save(f'{TST}/{i}_old.png'); print('thử', i, n, flush=True)
        elif w == 'gen':
            for i, t, n, p in R:
                f = f'{OUT}/{i}.png'
                if os.path.exists(f): continue
                restyle(p, 5).save(f); print('OK', i, n, flush=True)
        elif w == 'sheet':
            ids = [r for r in R if os.path.exists(f'{OUT}/{r[0]}.png')]; H = 360; cells = []
            for i, t, n, p in ids:
                for pa in (os.path.join(D, p), f'{OUT}/{i}.png'):
                    im = Image.open(pa).convert('RGBA'); im = im.resize((int(im.width * H / im.height), H)); b = Image.new('RGB', im.size, (240, 236, 228)); b.paste(im, (0, 0), im); cells.append(b)
            per = 6; k = 0
            for s in range(0, len(cells), per * 2):
                chunk = cells[s:s + per * 2]; sh = Image.new('RGB', (sum(c.width + 4 for c in chunk), H), 'white'); x = 0
                for c in chunk: sh.paste(c, (x, 0)); x += c.width + 4
                sh.save(f'{OUT}/sheet_{k}.jpg', quality=88); k += 1
            print('bảng', k)
        elif w == 'apply':
            os.makedirs(BK, exist_ok=True)
            for i, t, n, p in R:
                f = f'{OUT}/{i}.png'
                if not os.path.exists(f): continue
                dst = os.path.join(D, p); bk = os.path.join(BK, p.replace('/', '__'))
                if not os.path.exists(bk): shutil.copy(dst, bk)
                shutil.copy(f, dst); DB.asset(cur, p, 'detail_core')
            con.commit(); print('đã ghi đè; sao lưu', BK)
        elif w == 'restore':
            for i, t, n, p in R:
                bk = os.path.join(BK, p.replace('/', '__'))
                if os.path.exists(bk): shutil.copy(bk, os.path.join(D, p)); DB.asset(cur, p, 'detail_core')
            con.commit(); print('đã khôi phục')


main()
