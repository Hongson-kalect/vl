# -*- coding: utf-8 -*-
"""t170: chuẩn hoá MÀU DA VÙNG CỔ của trang phục về #f7e8dc (cùng màu da đầu) để hớp cổ không cần che lệch màu.
Tô loang từ điểm cổ (pts.top) trong Lab, dừng ở nét viền đen; đổi sắc về màu chuẩn, giữ bóng đổ theo tỉ lệ độ sáng.
Ghi file mới core_s1.webp cạnh bản gốc, trỏ details.core_asset_id sang file mới, giữ bản gốc ở props.neck_skin_orig. Chạy lại được (luôn xuất phát từ bản gốc).
  python t170_outfit_neck_skin.py            # chạy thử, in thống kê, KHÔNG ghi
  python t170_outfit_neck_skin.py apply      # ghi file + DB (sao lưu props trước vào backup/neck_skin_2026-11-24.json)
  python t170_outfit_neck_skin.py restore    # trả về ảnh gốc"""
import os, sys, json, hashlib, numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
ROOT = os.path.dirname(os.path.abspath(__file__)); BK = os.path.normpath(ROOT + '/../../backup/neck_skin_2026-11-24.json')

def rgb2lab(a):
    a = a / 255.0; a = np.where(a > .04045, ((a + .055) / 1.055) ** 2.4, a / 12.92)
    M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]); xyz = a @ M.T / np.array([.95047, 1, 1.08883])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
MI = np.linalg.inv(np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]))
def lab2rgb(l):
    fy = (l[..., 0] + 16) / 116; fx = fy + l[..., 1] / 500; fz = fy - l[..., 2] / 200
    f = np.stack([fx, fy, fz], -1); xyz = np.where(f ** 3 > .008856, f ** 3, (f - 16 / 116) / 7.787) * np.array([.95047, 1, 1.08883])
    a = xyz @ MI.T; a = np.where(a > .0031308, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - .055, 12.92 * a)
    return np.clip(a * 255, 0, 255)
TGT = rgb2lab(np.array([[[247, 232, 220]]], float))[0, 0]

def region(lab, alpha, pts):
    """vùng da cổ: thử nhiều điểm gieo/ngưỡng; giới hạn ngang quanh trục cổ và sâu tới ~60% khoảng cổ->vai"""
    t = pts['top']; x, y = int(t[0]), int(t[1]); wid = (pts['right'][0] - pts['left'][0]) if pts.get('left') and pts.get('right') else 300
    depth = int(min(320, max(120, 0.75 * (pts['left'][1] - t[1]) if pts.get('left') else 220))); H, W = alpha.shape
    for T in (16, 12, 22):
        for minL in (45, 30):
            for dy in (12, 25, 40, 60, 90):
                for dx in (0, -14, 14):
                    sx, sy = x + dx, y + dy
                    if not (0 <= sy < H and 0 <= sx < W): continue
                    pt = lab[max(0, sy - 5):sy + 6, max(0, sx - 6):sx + 7].reshape(-1, 3)
                    if len(pt) < 20 or pt[:, 0].min() < minL: continue
                    seed = np.median(pt, 0)
                    m = (np.linalg.norm(lab - seed, axis=-1) < T) & alpha & (lab[..., 0] > 28)
                    m[min(H, y + depth):] = False; m[:, :max(0, int(x - 0.32 * wid))] = False; m[:, int(x + 0.32 * wid):] = False
                    m = ndi.binary_opening(m, iterations=1); lbl, _ = ndi.label(m); k = lbl[sy, sx]
                    if k == 0: continue
                    r = ndi.binary_fill_holes(lbl == k)
                    if r.sum() >= 600: return r
    return None

def process(im, pts):
    a = np.array(im); lab = rgb2lab(a[..., :3].astype(float)); r = region(lab, a[..., 3] > 200, pts)
    if r is None: return None, 0, 0
    mean = lab[r].mean(0); d0 = float(np.linalg.norm(mean - TGT))
    new = lab.copy(); new[..., 0] = np.clip(TGT[0] * (lab[..., 0] / mean[0]), 0, 100)
    new[..., 1] = TGT[1] + (lab[..., 1] - mean[1]) * .15; new[..., 2] = TGT[2] + (lab[..., 2] - mean[2]) * .15
    w = ndi.gaussian_filter(r.astype(float), 1.2)[..., None]
    out = a.copy(); out[..., :3] = (lab2rgb(new) * w + a[..., :3] * (1 - w)).astype(np.uint8)
    return Image.fromarray(out), int(r.sum()), d0

def main(mode):
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT d.id, d.props, a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.face_location_type='outfit' ORDER BY d.id")
        rows = cur.fetchall()
        if mode == 'restore':
            n = 0
            for i, pr, path in rows:
                o = pr.get('neck_skin_orig')
                if not o: continue
                cur.execute("SELECT id FROM image_assets WHERE path=%s", (o,)); aid = cur.fetchone()
                if aid: cur.execute("UPDATE details SET core_asset_id=%s, props=props-'neck_skin_orig'-'neck_skin' WHERE id=%s", (aid[0], i)); n += 1
            con.commit(); print('trả về gốc', n); return
        if mode == 'apply':
            os.makedirs(os.path.dirname(BK), exist_ok=True)
            if not os.path.exists(BK): json.dump({str(i): {'props': pr, 'path': path} for i, pr, path in rows}, open(BK, 'w', encoding='utf-8'), ensure_ascii=False)
        st = {'ok': 0, 'fail': [], 'skip_dong_mau': 0}; ds = []
        for i, pr, path in rows:
            orig = pr.get('neck_skin_orig') or path
            if not pr.get('pts') or not pr['pts'].get('top'): st['fail'].append((i, 'không có pts')); continue
            im = Image.open(os.path.join(ROOT, orig)).convert('RGBA'); out, n, d0 = process(im, pr['pts'])
            if out is None: st['fail'].append((i, pr.get('style', ''))); continue
            ds.append(d0)
            if d0 < 0.8 and not pr.get('neck_skin_orig'): st['skip_dong_mau'] += 1; continue      # đã đúng màu: không đụng
            st['ok'] += 1
            if mode == 'apply':
                rel = os.path.splitext(orig)[0].replace('_s1', '') + '_s1.webp'; out.save(os.path.join(ROOT, rel), 'WEBP', quality=90, alpha_quality=90, method=6)
                data = open(os.path.join(ROOT, rel), 'rb').read()
                cur.execute("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'detail_core',%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width,height=EXCLUDED.height,sha256=EXCLUDED.sha256 RETURNING id", (rel, out.width, out.height, len(data), hashlib.sha256(data).hexdigest()))
                aid = cur.fetchone()[0]
                cur.execute("UPDATE details SET core_asset_id=%s, props=props||%s::jsonb WHERE id=%s", (aid, json.dumps({'neck_skin_orig': orig, 'neck_skin': {'px': n, 'dist_truoc': round(d0, 1)}}), i))
        if mode == 'apply': con.commit()
        print(mode, 'tổng', len(rows), '| đổi màu', st['ok'], '| đã đúng màu bỏ qua', st['skip_dong_mau'], '| thất bại', len(st['fail']))
        if ds: print('lệch trước: trung vị %.1f, p90 %.1f' % (np.median(ds), np.percentile(ds, 90)))
        for f in st['fail'][:40]: print('  thất bại', f)

if __name__ == '__main__': main(sys.argv[1] if len(sys.argv) > 1 else 'dry')
