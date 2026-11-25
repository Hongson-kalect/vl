"""t246: LỌC TRÙNG GẦN GIỐNG (không phải y hệt) cho tóc trước/sau, miệng, mũi, mắt, mày.
  python t246_loc_gan_giong.py bao_cao [loai...]   # in phân bố độ giống + ghi bảng out/trung_<loai>.jpg (không đụng DB)
  python t246_loc_gan_giong.py ap_dung [loai...]   # đặt props.an_trong_game=true + props.trung_voi=<id giữ> (KHÔNG xoá, không đổi status)
  python t246_loc_gan_giong.py restore [loai...]   # gỡ cờ do script này đặt (chỉ bản có props.trung_voi)
Độ giống: ảnh cắt sát alpha, co về khung 64x64 theo cạnh dài, căn theo trọng tâm 'mực' (alpha + (1-xám)), làm mờ nhẹ,
hệ số tương quan Pearson của bản đồ mực, cho phép lệch +-2 px; kèm tỉ lệ khung gần nhau.
Gom tham lam: xếp theo chất lượng (nét x cỡ), bản giữ nhận các bản chưa gán có độ giống >= NGUONG (không bắc cầu)."""
import os, sys, json
import numpy as np, psycopg
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB
D = DB.D; OUT = D + '/out'
LOAI = {'eyes': 'mắt', 'brows': 'mày', 'nose': 'mũi', 'mouth': 'miệng', 'hair_front': 'tóc trước', 'hair_back': 'tóc sau'}
NGUONG = {'eyes': 0.93, 'brows': 0.93, 'nose': 0.90, 'mouth': 0.93, 'hair_front': 0.95, 'hair_back': 0.95}
DUNG_MAU = {'eyes', 'mouth', 'hair_front', 'hair_back'}   # loại dùng chặn lệch màu   # hằng số (chỉnh sau khi xem phân bố)
RATIO_MAX = 0.12; SW = 112; SH = 80; MAU_MAX = 38   # khung so 112x80; MAU_MAX: lệch màu trung bình vùng không đen (mống mắt, môi, tóc nhuộm)


def feat(path):
    im = Image.open(os.path.join(D, path)).convert('RGBA'); a = np.asarray(im)[..., 3]
    ys, xs = np.where(a > 30)
    if len(xs) < 20: return None
    c = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); w, h = c.size; k = min((SW - 8) / w, (SH - 8) / h)
    sharp_src = np.asarray(c.convert('L').resize((max(1, round(w * 200 / max(w, h))), max(1, round(h * 200 / max(w, h)))), Image.LANCZOS)).astype(float)
    c = c.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    arr = np.asarray(c).astype(float); al = arr[..., 3] / 255; g = (0.3 * arr[..., 0] + 0.59 * arr[..., 1] + 0.11 * arr[..., 2]) / 255
    ink = al * (1 - g) * 0.7 + al * 0.3
    yy, xx = np.mgrid[:ink.shape[0], :ink.shape[1]]; tot = ink.sum()
    cy = (ink * yy).sum() / tot; cx = (ink * xx).sum() / tot
    m = np.zeros((SH, SW)); ox = int(round(SW / 2 - cx)); oy = int(round(SH / 2 - cy))
    y0 = max(0, oy); x0 = max(0, ox); y1 = min(SH, oy + ink.shape[0]); x1 = min(SW, ox + ink.shape[1])
    m[y0:y1, x0:x1] = ink[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
    lap = np.abs(4 * sharp_src[1:-1, 1:-1] - sharp_src[:-2, 1:-1] - sharp_src[2:, 1:-1] - sharp_src[1:-1, :-2] - sharp_src[1:-1, 2:])
    sel = (al > 0.6) & (g > 0.25); mau = arr[..., :3][sel].mean(0) if sel.sum() > 15 else np.array([128., 128., 128.])
    return dict(m=m, mau=mau, ratio=w / h, w=w, h=h, sharp=float(lap.mean()))


def sim(f1, f2, mau=True):
    if abs(np.log(f1['ratio'] / f2['ratio'])) > RATIO_MAX: return 0.0
    if mau and np.abs(f1['mau'] - f2['mau']).max() > MAU_MAX: return 0.0
    a = f1['m']; x = a - a.mean(); best = -1
    for dy in (-2, -1, 0, 1, 2):
        for dx in (-2, -1, 0, 1, 2):
            b = np.roll(np.roll(f2['m'], dy, 0), dx, 1); y = b - b.mean(); d = np.sqrt((x * x).sum() * (y * y).sum())
            if d > 0: best = max(best, float((x * y).sum() / d))
    return best


def load(cur, t):
    cur.execute("""SELECT d.id,d.name,d.status,d.confirmed,d.props,a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id
                   WHERE d.face_location_type=%s AND d.status<>'rejected' ORDER BY d.id""", (t,))
    return cur.fetchall()


def cum(t, rows):
    F = {}
    for id_, name, st, conf, props, path in rows:
        if props.get('an_trong_game') and not props.get('trung_voi'): continue    # đã ẩn thủ công (lý do khác): bỏ qua
        f = feat(path)
        if f: f.update(id=id_, conf=bool(conf), path=path); F[id_] = f
    order = sorted(F, key=lambda i: (F[i]['conf'], F[i]['sharp'] * np.sqrt(F[i]['w'] * F[i]['h'])), reverse=True)
    left = list(order); cl = []; allsim = []
    while left:
        k = left.pop(0); mem = []; rest = []
        for j in left:
            s = sim(F[k], F[j], t in DUNG_MAU); allsim.append(s)
            if s >= NGUONG[t]: mem.append((j, s))
            else: rest.append(j)
        left = rest; cl.append((k, mem))
    return F, cl, allsim


def sheet(t, F, cl):
    rows = [c for c in cl if c[1]]
    if not rows: return None
    TH = 90; PW = 110; W = 1000; mx = 8; RH = TH + 16
    im = Image.new('RGB', (W, min(len(rows) * RH + 6, 16000)), 'white'); y = 3
    def paste(i, x, keep, sc=None):
        f = F[i]; a = Image.open(os.path.join(D, f['path'])).convert('RGBA'); a = a.crop(a.getbbox())
        k = min(PW / a.width, TH / a.height); a = a.resize((max(1, int(a.width * k)), max(1, int(a.height * k))), Image.LANCZOS)
        bg = Image.new('RGB', (PW + 6, TH + 14), 'white'); bg.paste(a, ((PW + 6 - a.width) // 2, 2), a); im.paste(bg, (x, y))
        d2 = ImageDraw.Draw(im)
        if keep: d2.rectangle([x, y, x + PW + 5, y + TH + 13], outline=(0, 170, 40), width=3)
        d2.text((x + 3, y + TH + 1), f"{i}" + (f" {sc:.2f}" if sc else ''), fill='black')
    for k, mem in rows:
        if y + RH > im.height: break
        paste(k, 3, True); x = 3 + PW + 12
        for j, s in mem[:mx]:
            paste(j, x, False, s); x += PW + 8
        y += RH
    p = f"{OUT}/trung_{t}.jpg"; im.crop((0, 0, W, min(y + 3, im.height))).save(p, quality=82); return p


def main():
    cmd = sys.argv[1]; ts = sys.argv[2:] or list(LOAI)
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for t in ts:
            if cmd == 'restore':
                cur.execute("UPDATE details SET props = props - 'an_trong_game' - 'trung_voi' - 'trung_sim' WHERE face_location_type=%s AND props ? 'trung_voi'", (t,))
                print(t, 'gỡ cờ', cur.rowcount); continue
            F, cl, allsim = cum(t, load(cur, t))
            nm = sum(len(m) for _, m in cl); ncl = sum(1 for _, m in cl if m); sm = np.array(allsim)
            print(f"{t}: {len(F)} bản, ngưỡng {NGUONG[t]}, cụm {ncl}, ẩn {nm}; sim>=.8:{(sm>=.8).sum()} >=.85:{(sm>=.85).sum()} >=.9:{(sm>=.9).sum()} >=.93:{(sm>=.93).sum()} >=.96:{(sm>=.96).sum()}")
            if cmd == 'ap_dung':
                for k, mem in cl:
                    for j, s in mem:
                        cur.execute("UPDATE details SET props = props || %s::jsonb WHERE id=%s", (json.dumps({'an_trong_game': True, 'trung_voi': k, 'trung_sim': round(s, 3)}), j))
            print('  ', sheet(t, F, cl))
        con.commit()


if __name__ == '__main__': main()
