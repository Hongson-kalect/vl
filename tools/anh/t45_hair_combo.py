"""Gán tóc (sau + trước, đã tách nền) lên đầu đã có mày mắt mũi miệng: co theo bề rộng đầu (khoảng trống giữa tóc = đầu), đặt theo đỉnh đầu / mày.
Dùng: python t45_hair_combo.py   -> hair_lib/combo_preview.jpg"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
import t42_combo as C
import t40_hair as H
D = C.D; HL = D + '/hair_lib'
FADE_BACK = True      # kiểu "bạc" người dùng thích: giữ màu xám gốc của từng điểm ảnh và nửa trong suốt theo độ tối (tóc phai hơn, hợp phong cách game)
def cut_hair(path, kind='back'):
    """Tóc đen trên giấy trắng -> RGBA, cắt sát. kind='back': kiểu bạc (alpha theo độ tối + giữ màu xám gốc). kind='front': đen đặc hơn nên làm bạc tương tự (hạ alpha, nâng màu mực về xám than)."""
    im = np.asarray(Image.open(path).convert('RGB')).astype(float); L = 0.3 * im[..., 0] + 0.59 * im[..., 1] + 0.11 * im[..., 2]
    b = np.concatenate([L[:10].ravel(), L[:, :10].ravel(), L[:, -10:].ravel()]); paper = np.median(b)
    a = np.clip((paper - L - 40) / (paper - 40 - 25), 0, 1)                    # nhạt hơn ~200 (tai, giấy) -> 0; đen -> 1
    lab, n = ndi.label(a > 0.3); sz = ndi.sum(a > 0.3, lab, range(1, n + 1)); a = a * np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 0.01 * max(sz)])
    rgb = np.clip(im, 0, 255)
    if kind == 'front':     # đưa mảng đen đặc về độ bạc tương đương tóc sau: alpha tối đa ~0.78 và mực ngả xám than
        a = a * 0.78; rgb = np.where(a[..., None] > 0, rgb * 0.55 + np.array([52., 52., 56.]) * 0.45, rgb)
    a = ndi.gaussian_filter(a, 0.6); ys, xs = np.where(a > 0.05)
    out = np.dstack([rgb, a * 255]).astype(np.uint8)[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return Image.fromarray(out, 'RGBA')
def void_info(im, frac):
    """Khoảng trống giữa tóc: (độ rộng ở hàng cách đỉnh tóc frac*cao, tâm x, hàng bắt đầu trống ở cột giữa)."""
    a = np.asarray(im)[..., 3] / 255.0; h, w = a.shape; cx = w // 2
    col = a[:, cx - 3:cx + 4].max(1) > 0.3; lim = int(h * 0.6); idx = np.where(col[:lim])[0]; ytop = int(idx.max()) + 1 if len(idx) else 0      # hàng tóc cuối cùng ở cột giữa (mép dưới mái / ngôi) -> trống bắt đầu từ đây
    r = int(min(h - 1, frac * h)); row = a[r] > 0.5       # frac = hàng đo khoảng trống, tính theo chiều cao ảnh
    xl = cx
    while xl > 0 and not row[xl]: xl -= 1
    xr = cx
    while xr < w - 1 and not row[xr]: xr += 1
    return xr - xl, (xl + xr) / 2, ytop
def place_hair(canvas, im, face, kind, mode, k=1.04, dy=0.0, frac=0.5, size=None):
    wv, xc, ytop = void_info(im, frac); hw = face['hw']; hh = face['chin'] - face['top']; s = float(np.clip(hw * k / max(wv, 1), 0.2, 3.0))
    sz = (max(1, round(im.width * s)), max(1, round(im.height * s))); r = im.resize(sz, Image.LANCZOS)
    if mode == 'brow': y_ref = face['slots']['brows']['y'] - 0.05 * hh        # mái: mép dưới mái sát trên mày
    elif mode == 'top': y_ref = None
    elif mode == 'hairline': y_ref = face['top'] + 0.20 * hh                    # trán hở: ngôi/chân tóc ở 20% trên của mặt
    else: y_ref = face['top'] + 0.10 * hh                                       # tóc sau: chỗ trống bắt đầu gần đỉnh đầu
    x = round(face['cx'] - xc * s); y = round(face['top'] + dy * hh) if y_ref is None else round(y_ref + dy * hh - ytop * s)    # 'top': mép trên tóc sát đỉnh đầu
    lay = Image.new('RGBA', canvas.size if canvas is not None else size, (0, 0, 0, 0)); lay.paste(r, (x, y), r)
    if canvas is not None: canvas.alpha_composite(lay)
    return lay
BACK = {'xoa2': 'back/xoa_2.png', 'xoa1': 'back/xoa_1.png', 'song2': 'back/song_2.png', 'bun2': 'back/bun_2.png', 'hai2': 'back/haibui_2.png', 'nd2': 'back/nuaduoi_2.png'}
FRONT = {'chia1': ('front_c/chia_1.png', 'top'), 'bang3': ('front_c/bang_3.png', 'top'), 'rem3': ('front_c/rem_3.png', 'top'), 'ngan3': ('front_c/ngan_3.png', 'top'),
         'thua2': ('front_c/thua_2.png', 'top'), 'ho1': ('front_c/ho_1.png', 'top')}
PAIRS = [('xoa2', 'chia1'), ('xoa1', 'rem3'), ('song2', 'thua2'), ('bun2', 'ngan3'), ('hai2', 'bang3'), ('nd2', 'ho1'), ('xoa2', 'bang3'), ('bun2', 'rem3')]
if __name__ == '__main__':
    pairs = PAIRS
    with psycopg.connect(C.DSN) as con, con.cursor() as cur:
        faces, det = C.load(cur)
        cur.execute("SELECT c.id, c.face_id FROM combos c ORDER BY c.id"); cmb = cur.fetchall()
        cur.execute("SELECT combo_id, face_location_type, detail_id FROM combo_items"); items = {}
        for cid, t, did in cur.fetchall(): items.setdefault(cid, {})[t] = did
    byid = {d['id']: d for t in det for d in det[t]}; fbyid = {f['id']: f for f in faces}
    cells = []
    for i, (bk, fk) in enumerate(pairs):
        cid, fid = cmb[(i * 3) % len(cmb)]; face = fbyid[fid]; pick = {t: byid[d] for t, d in items[cid].items() if d in byid}
        base = Image.open(os.path.join(D, face['path'])).convert('RGB'); ba = Image.fromarray((H.body_alpha(base) * 255).astype(np.uint8)); paper = tuple(int(x) for x in np.median(np.asarray(base)[:6].reshape(-1, 3), 0))
        cv = Image.new('RGBA', base.size, paper + (255,)); back = cut_hair(f'{HL}/{BACK[bk]}'); bl = place_hair(None, back, face, 'back', 'back', k=1.08, frac=0.5, size=base.size)
        sil = np.asarray(ba) > 0; Hh = face['chin'] - face['top']; yy = np.arange(base.height)[:, None] * np.ones((1, base.width)); over_m = ndi.binary_dilation(sil, iterations=3) & (yy < face['top'] + 0.40 * Hh)
        arr = np.asarray(bl).copy(); under = arr.copy(); over = arr.copy(); under[..., 3] = np.where(over_m, 0, arr[..., 3]); over[..., 3] = np.where(over_m, arr[..., 3], 0)
        cv.alpha_composite(Image.fromarray(under, 'RGBA'))
        body = base.convert('RGBA'); body.putalpha(ba); C_ = Image.new('RGBA', base.size, (0, 0, 0, 0)); C_.alpha_composite(body)
        for t in C.FEATS:
            if t in pick: C.place(C_, face, t, pick[t])
        cv.alpha_composite(C_); cv.alpha_composite(Image.fromarray(over, 'RGBA'))        # phần tóc sau phủ lên đỉnh đầu nằm trên thân, dưới tóc trước
        fp, mode = FRONT[fk]; place_hair(cv, cut_hair(f'{HL}/{fp}', 'back'), face, 'front', mode, k=0.98, frac=0.62)
        x0, x1 = int(face['cx'] - 1.45 * face['hw']), int(face['cx'] + 1.45 * face['hw']); cells.append((f'{bk}+{fk} {face["code"][:3]}', cv.convert('RGB').crop((x0, 0, x1, base.height))))
    w, h = cells[0][1].size; cols = 4; rows = (len(cells) + cols - 1) // cols; sh = Image.new('RGB', (cols * (w + 4), rows * (h + 4)), 'white')
    for i, (lb, im) in enumerate(cells):
        sh.paste(im, ((i % cols) * (w + 4), (i // cols) * (h + 4))); ImageDraw.Draw(sh).text(((i % cols) * (w + 4) + 4, (i // cols) * (h + 4) + 2), lb, fill=(255, 0, 0))
    sh.save(HL + '/combo_preview.jpg', quality=90); print(HL + '/combo_preview.jpg')
