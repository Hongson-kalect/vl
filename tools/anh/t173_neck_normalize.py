# -*- coding: utf-8 -*-
"""t173: chuẩn hoá BỀ RỘNG CỔ trang phục về CỠ THÔNG DỤNG NHẤT (đỉnh phân bố / mode) của từng giới, bằng cách nhân props.scale (dscale) của từng ảnh.
Bề rộng cổ ghép (đơn vị bề rộng đầu) đo ở 50% độ sâu điểm cổ (xem t172). scale mới = scale cũ x mục tiêu / đo được, kẹp hệ số 0.85..1.25 (ảnh quá lệch chỉ nhích gần mục tiêu, in danh sách).
Cần web server chạy (đọc /api/details). Sao lưu scale cũ vào backup/outfit_scale_2026-11-24.json.
  python t173_neck_normalize.py            # chạy thử
  python t173_neck_normalize.py apply
  python t173_neck_normalize.py restore
  thêm --nam 0.62 --nu 0.54 để đặt mục tiêu riêng từng giới (mặc định = cỡ thông dụng nhất mỗi giới)"""
import sys, os, json, io, urllib.request, numpy as np, collections, psycopg
from PIL import Image
import t47_hair_db as DB
B = 'http://127.0.0.1:8765'; WAIST_K = 1.45; LO, HI = 0.85, 1.25
ROOT = os.path.dirname(os.path.abspath(__file__)); BK = os.path.normpath(ROOT + '/../../backup/outfit_scale_2026-11-24.json')
def run(mask, y, x):
    if not mask[y, x]: return None
    l = x
    while l > 0 and mask[y, l - 1]: l -= 1
    r = x
    while r < mask.shape[1] - 1 and mask[y, r + 1]: r += 1
    return r - l + 1
def measure():
    det = json.load(urllib.request.urlopen(B + '/api/details')); out = []
    for d in det:
        if d['face_location_type'] != 'outfit' or not d.get('pts'): continue
        g = 'nam' if '__nam__' in (d.get('core') or '') + d['name'] or ' nam' in d['name'] else 'nu'
        p = d['pts']; wid = p['right'][0] - p['left'][0]; ds = d.get('dscale') or 1
        a = np.array(Image.open(io.BytesIO(urllib.request.urlopen(B + '/files/' + d['core']).read())).convert('RGBA'))[..., 3] > 200
        x = int(p['top'][0]); y = max(1, min(a.shape[0] - 1, int(p['top'][1] * 0.5))); w = None
        for dx in (0, -8, 8, -16, 16): w = run(a, y, x + dx) or w
        if w: out.append((d['id'], g, d.get('dscale'), ds, w * WAIST_K * ds / wid, d['name'].split('·')[0].strip()))
    return out
def mode(v):       # đỉnh của phân bố làm trơn (cửa sổ 0.02, bước 0.005)
    v = np.array(v); xs = np.arange(0.3, 1.0, 0.005); dens = [np.exp(-0.5 * ((v - x) / 0.02) ** 2).sum() for x in xs]; return float(xs[int(np.argmax(dens))])
def main(mode_):
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        if mode_ == 'restore':
            bk = json.load(open(BK, encoding='utf-8'))
            for i, s in bk.items():
                if s is None: cur.execute("UPDATE details SET props = props - 'scale' WHERE id=%s", (int(i),))
                else: cur.execute("UPDATE details SET props = props || jsonb_build_object('scale', %s::float) WHERE id=%s", (s, int(i)))
            con.commit(); print('đã trả scale cũ', len(bk)); return
        M = measure(); tgt = {g: mode([m[4] for m in M if m[1] == g]) for g in ('nam', 'nu')}
        for k, g in (('--nam', 'nam'), ('--nu', 'nu')):      # ép mục tiêu riêng từng giới: --nam 0.62 --nu 0.54
            if k in sys.argv: tgt[g] = float(sys.argv[sys.argv.index(k) + 1])
        print('cỡ thông dụng nhất (bề rộng đầu): nam %.3f, nữ %.3f' % (tgt['nam'], tgt['nu']))
        plan = []; clamped = []
        for i, g, raw, ds, wd, name in M:
            f = tgt[g] / wd; fc = min(HI, max(LO, f))
            if abs(fc - 1) < 0.02: continue
            plan.append((i, round(ds * fc, 3))); 
            if fc != f: clamped.append((i, name, round(wd, 3), round(f, 2), round(fc, 2)))
        print('đổi', len(plan), '/', len(M), 'ảnh; bị kẹp hệ số', len(clamped))
        for c in clamped[:12]: print('  kẹp', c)
        if mode_ == 'apply':
            os.makedirs(os.path.dirname(BK), exist_ok=True)
            if not os.path.exists(BK): json.dump({str(m[0]): m[2] for m in M}, open(BK, 'w', encoding='utf-8'))
            for i, s in plan: cur.execute("UPDATE details SET props = props || jsonb_build_object('scale', %s::float) WHERE id=%s", (s, i))
            con.commit(); print('đã ghi')
if __name__ == '__main__': main(sys.argv[1] if len(sys.argv) > 1 else 'dry')
