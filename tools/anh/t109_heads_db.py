"""Mặt base mới (head_lib/<loại>_<dáng>.png) -> base_pick_v2/<mã>.png + _cut.png (cắt 560, tách nền, da #f7e8dc) + DB: image_assets, faces, face_slots (điểm neo MẶC ĐỊNH).
Điểm neo mặc định: lấy toàn bộ điểm của mặt tham chiếu f03_tim (mọi loại: đặc điểm, biểu cảm, tóc, trang sức, trang trí, skin, cổ áo...), quy về toạ độ tỉ lệ (x theo bề rộng đầu quanh trục, y theo chiều cao đầu từ đỉnh -> cằm)
rồi đặt lên mặt mới; riêng chiều dọc mắt/mũi/miệng được nắn theo tuổi (trẻ em: mắt thấp hơn, mũi miệng gần cằm hơn). Điểm ghi props.estimated=true, from=f03_tim.
Chạy: python t109_heads_db.py test            (so tách nền với mặt cũ)
      python t109_heads_db.py <mã> [<mã> ...]  (xử lý + nạp; mã dạng nam_tron, te_nu_day...)"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
import t90_base_skin as SK
D = os.path.dirname(os.path.abspath(__file__)); SRC = D + '/head_lib'; OUT = D + '/base_pick_v2'; CROP_H = 560
# loại -> (nhóm tuổi, giới, mốc dọc mắt/mũi/miệng theo tỉ lệ đỉnh->cằm)   (mặt tham chiếu f03: 0.50 / 0.71 / 0.835)
INFO = {'nam': ('thanh_nien', 'nam', (0.50, 0.71, 0.835)), 'tn_nu': ('thieu_nien', 'nu', (0.53, 0.73, 0.845)), 'tn_nam': ('thieu_nien', 'nam', (0.53, 0.73, 0.845)),
        'lao_nu': ('lao', 'nu', (0.50, 0.72, 0.85)), 'lao_nam': ('lao', 'nam', (0.50, 0.72, 0.85))}
REF = 'f03_tim'; REF_MARK = (0.50, 0.71, 0.835)


def cut_bg(im):
    a = np.asarray(im.convert('RGB')).astype(float); H, W = a.shape[:2]
    corner = np.concatenate([a[:12, :12].reshape(-1, 3), a[:12, -12:].reshape(-1, 3), a[-12:, :12].reshape(-1, 3), a[-12:, -12:].reshape(-1, 3)]); paper = np.median(corner, 0)
    m = np.abs(a - paper).sum(2) > 34; m = ndi.binary_closing(m, iterations=3); m = ndi.binary_fill_holes(m); m = ndi.binary_opening(m, iterations=2)
    lab, n = ndi.label(m); sz = ndi.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sz)))
    m = ndi.binary_fill_holes(m); al = ndi.gaussian_filter(m.astype(float), 0.8)
    return Image.fromarray(np.dstack([a, al * 255]).astype(np.uint8), 'RGBA'), m


def measure(im, maxrow=900):
    """Đo đầu: mặt nạ vùng da quanh tâm mặt; tách cổ bằng phép mở (cổ hẹp hơn mặt) rồi lấy đỉnh/cằm/trục/bề rộng giữa mặt."""
    a = np.asarray(im.convert('RGB')).astype(float)[:maxrow]; ref = np.median(a[150:260, 340:430].reshape(-1, 3), 0)
    m = ndi.binary_opening(np.abs(a - ref).sum(2) < 40, iterations=2); lab, n = ndi.label(m)
    lbl = lab[200, 384] or (1 + int(np.argmax(ndi.sum(m, lab, range(1, n + 1))))); m = ndi.binary_fill_holes(lab == lbl)
    w = m.sum(1); hw0 = int(w[:int(len(w) * 0.6)].max()); r = max(3, int(0.22 * hw0)); yy, xx = np.ogrid[-r:r + 1, -r:r + 1]; disk = (xx * xx + yy * yy) <= r * r
    mo = ndi.binary_opening(m, structure=disk); lab2, n2 = ndi.label(mo); mo = lab2 == (1 + int(np.argmax(ndi.sum(mo, lab2, range(1, n2 + 1)))))
    ys, xs = np.where(mo); top, chin = int(ys.min()), int(ys.max()); row = np.where(mo[int(top + 0.5 * (chin - top))])[0]
    return {'head_top': top, 'chin': chin, 'cx': float((row.min() + row.max()) / 2), 'head_w': int(row.max() - row.min())}


def normalize(img):
    """Co/dời cả ảnh 768x1024 sao cho đầu có cỡ như 5 mặt cũ (cao ~352, đỉnh y~66, trục x=384) rồi cắt 768x560."""
    ms = measure(img, 1024); s = 352.0 / (ms['chin'] - ms['head_top']); a = np.asarray(img.convert('RGB')); corner = np.concatenate([a[:12, :12].reshape(-1, 3), a[:12, -12:].reshape(-1, 3)]); paper = tuple(int(v) for v in np.median(corner, 0))
    big = img.resize((int(round(768 * s)), int(round(1024 * s))), Image.LANCZOS); canvas = Image.new('RGB', (768, CROP_H), paper)
    canvas.paste(big, (int(round(384 - ms['cx'] * s)), int(round(66 - ms['head_top'] * s)))); return canvas


def ymap(t, src, dst):
    """Nắn tỉ lệ dọc t (đỉnh=0, cằm=1) qua các mốc (đỉnh, mắt, mũi, miệng, cằm); ngoài khoảng thì tịnh tiến."""
    xs = [0.0, *src, 1.0]; ys = [0.0, *dst, 1.0]
    if t <= 0: return t
    if t >= 1: return t
    return float(np.interp(t, xs, ys))


def process(code):
    t = code.rsplit('_', 1)[0]; sh = code.rsplit('_', 1)[1]; src = normalize(Image.open(f'{SRC}/{code}.png').convert('RGB'))
    cut, m = cut_bg(src); ms = measure(src); os.makedirs(OUT + '/_tmp', exist_ok=True); src.save(f'{OUT}/_tmp/{code}.png'); cut.save(f'{OUT}/_tmp/{code}_cut.png')
    im2, cut2, mean = SK.recolor(f'{OUT}/_tmp/{code}.png', f'{OUT}/_tmp/{code}_cut.png', SK.TARGET); im2.save(f'{OUT}/{code}.png'); cut2.save(f'{OUT}/{code}_cut.png')
    return ms


def main():
    if sys.argv[1:] == ['test']:
        old = Image.open(D + '/base_pick/f03_tim_cut.png').convert('RGBA'); new, m = cut_bg(Image.open(D + '/base_pick/f03_tim.png').convert('RGB'))
        o = np.asarray(old)[..., 3] > 127; print('IoU tách nền với mặt cũ f03:', round(float((o & m).sum() / (o | m).sum()), 3), '| đo đầu:', measure(Image.open(D + '/base_pick/f03_tim.png'))); return
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT id, head_top, chin, cx, head_w FROM faces WHERE code=%s", (REF,)); rid, rt, rc, rcx, rhw = cur.fetchone()
        cur.execute("SELECT face_location_type, x, y, props FROM face_slots WHERE face_id=%s", (rid,)); ref_slots = cur.fetchall()
        for code in sys.argv[1:]:
            t, sh = code.rsplit('_', 1); age, gender, dst = INFO[t]; ms = process(code)
            cur.execute("DELETE FROM faces WHERE code=%s", (code,)); rel = f'base_pick_v2/{code}.png'; aid = DB.asset(cur, rel, 'face_base')
            cur.execute("""INSERT INTO faces (code,name,asset_id,age_group,gender,shape,style,head_top,chin,cx,head_w,tags,status) VALUES (%s,%s,%s,%s,%s,%s,'thuy_mac',%s,%s,%s,%s,%s,'draft') RETURNING id""",
                        (code, f'{t} / mặt {sh}', aid, age, gender, sh, ms['head_top'], ms['chin'], ms['cx'], ms['head_w'], json.dumps({'loai': t})))
            fid = cur.fetchone()[0]; hh0 = rc - rt; hh = ms['chin'] - ms['head_top']; k = ms['head_w'] / rhw; n = 0
            for typ, x, y, pr in ref_slots:
                tt = (y - rt) / hh0; t2 = ymap(tt, REF_MARK, dst) if 0 < tt < 1 else tt
                nx = ms['cx'] + (x - rcx) * k; ny = ms['head_top'] + t2 * hh; p = {kk: v for kk, v in (pr or {}).items() if kk not in ('edited',)}
                for g in ('gap', 'half_gap'):
                    if g in p: p[g] = round(p[g] * k, 1)
                p.update({'estimated': True, 'from': REF}); cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s)", (fid, typ, round(nx, 1), round(ny, 1), json.dumps(p))); n += 1
            print(code, ms, 'điểm neo:', n)


if __name__ == '__main__':
    main()
