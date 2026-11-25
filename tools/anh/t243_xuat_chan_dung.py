"""Xuất gói chân dung ghép cho game: demo/chan_dung/ (ảnh WebP) + demo/chan_dung/goi.js (window.CD = {...}).
  python tools/anh/t243_xuat_chan_dung.py
- Mặt: base_pick_v2/<mã>_cut.png -> f/<mã>.webp + toạ độ (head_top, chin, cx, head_w, head_scale, neck_side_w) + mọi điểm gán cần để ghép.
- Chi tiết: mắt/mày/mũi/miệng (+ bóng shade), tóc sau/trước, trang phục, skin má mặc định (như web: cái thứ 3), râu dưới (face_beard).
  Bỏ status='rejected' và chi tiết có props.an_trong_game (cờ ẩn: đặt true trong DB để loại khỏi game, không có = hiện).
- Tham số ghép chung: tools/anh/outfit_lib/ghep_mac_dinh.json (nút "Lưu làm mặc định game" trên web 8765).
- Trang phục thu về chiều cao <= MAXH (700 / tóc 520) (toạ độ giữ nguyên theo w,h gốc: JS vẽ theo kích thước đích).
"""
import os, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
from PIL import Image
import t47_hair_db as DB

D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(D, '..', '..'))
OUT = os.path.join(ROOT, 'demo', 'chan_dung')
MAXH = {'outfit': 720}   # tóc/mặt/trang phục còn thu theo cỡ hiển thị thật (xem need_scale)
FULL_OUTW = 300       # chiều rộng tối đa khung 'full' đang dùng (npc_cd.js); khung full rộng 2,9 x bề rộng đầu
WAIST_K = 1.45   # thu cao tối đa (toạ độ giữ nguyên theo w,h gốc: JS vẽ theo kích thước đích)
TYPES = ['eyes', 'brows', 'nose', 'mouth', 'hair_back', 'hair_front', 'outfit', 'cheek_tint', 'face_beard']
SLOTS = ['eyes', 'brows', 'nose', 'mouth', 'hair_top', 'hair_left', 'hair_right', 'hair_back_bottom', 'brow_furrow',
         'skin_cheek_l', 'skin_cheek_r', 'outfit_neck', 'face_beard', 'face_beard_2', 'face_beard_3', 'face_mustache']
LOAI_NHOM = {'gay'}   # nhóm dáng/tuổi bị LOẠI khỏi gói (mặt age_group, trang phục tags.dang / tags.tuoi). Muốn loại 'lão' thì đổi thành {'lao'}; rỗng = dùng hết
Q = {'f': 88, 'outfit': 70, 'hair': 72, 'feat': 88}   # chất lượng WebP (hằng số)
ALPHA_Q = 70

def r1(v): return None if v is None else round(float(v), 2)

def save_webp(src, dst, q, maxh=None, k=1.0):      # k: số hoặc (kx, ky)
    kx, ky = k if isinstance(k, tuple) else (k, k)
    im = Image.open(os.path.join(D, src)).convert('RGBA')
    if kx < 0.999 or ky < 0.999: im = im.resize((max(1, round(im.width * kx)), max(1, round(im.height * ky))), Image.LANCZOS)
    if maxh and im.height > maxh: im = im.resize((round(im.width * maxh / im.height), maxh), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, 'WEBP', quality=q, method=4, alpha_quality=ALPHA_Q)
    return os.path.getsize(dst)

def main():
    for sub in ('f', 'd'): shutil.rmtree(os.path.join(OUT, sub), ignore_errors=True)      # giữ cv_role.json/.js (t244, có thể đã sửa tay)
    os.makedirs(OUT, exist_ok=True)
    params = json.load(open(os.path.join(D, 'outfit_lib', 'ghep_mac_dinh.json'), encoding='utf8'))
    total = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("""SELECT f.id, f.code, f.shape, f.head_top, f.chin, f.cx, f.head_w, a.path, a.width, a.height, f.head_scale, f.neck_side_w, f.age_group, f.gender
                       FROM faces f JOIN image_assets a ON a.id = f.asset_id ORDER BY f.id""")
        frows = [r for r in cur.fetchall() if r[12] not in LOAI_NHOM]
        okf = {r[0] for r in frows}
        cur.execute("SELECT face_id, face_location_type, x, y, props FROM face_slots WHERE face_location_type = ANY(%s)", (SLOTS,))
        sl = {}
        for fid, t, x, y, p in cur.fetchall():
            if fid not in okf: continue
            e = {'x': r1(x), 'y': r1(y)}
            if p and p.get('scale') is not None: e['s'] = p['scale']
            if p and p.get('gap') is not None: e['g'] = p['gap']
            sl.setdefault(fid, {})[t] = e
        faces = []
        for fid, code, shape, ht, chin, cx, hw, path, w, h, hs, nsw, age, gen in frows:
            cut = path.replace('.png', '_cut.png')
            total += save_webp(cut, os.path.join(OUT, 'f', code + '.webp'), Q['f'], k=min(1.0, FULL_OUTW / (2.9 * hw * (hs if hs is not None else 1))))
            faces.append({'id': fid, 'code': code, 'shape': shape, 'gender': gen, 'age': age, 'ht': r1(ht), 'chin': r1(chin), 'cx': r1(cx), 'hw': r1(hw),
                          'w': w, 'h': h, 'hs': r1(hs if hs is not None else 1), 'nsw': r1(nsw if nsw is not None else 0.3), 'img': f'f/{code}.webp', 'slots': sl.get(fid, {})})
        cur.execute("""SELECT d.id, d.face_location_type, d.w, d.h, d.anchor_x, d.anchor_y, d.props, d.tags, c.path, s.path
                       FROM details d JOIN image_assets c ON c.id = d.core_asset_id LEFT JOIN image_assets s ON s.id = d.shade_asset_id
                       WHERE d.face_location_type = ANY(%s) AND d.status <> 'rejected' AND NOT (d.props ? 'an_trong_game') ORDER BY d.face_location_type, d.id""", (TYPES,))
        det = {t: [] for t in TYPES}
        for did, t, w, h, ax, ay, p, tg, core, shade in cur.fetchall():
            if t == 'outfit' and (tg.get('dang') in LOAI_NHOM or tg.get('tuoi') in LOAI_NHOM): continue
            det[t].append((did, w, h, ax, ay, p or {}, tg or {}, core, shade))
    # skin má: như web, lấy cái thứ 3 (index 2) của danh sách đầy đủ (kể cả bị loại?) -> lấy theo danh sách đã lọc, dự phòng cái đầu
    det['cheek_tint'] = det['cheek_tint'][2:3] or det['cheek_tint'][:1]
    def need_scale(t, pts, dscale):      # hệ số thu tối thiểu để ảnh vẫn >= 1,0x cỡ hiển thị lớn nhất (khung full) trên mọi mặt còn lại
        k = 0.0; kx = ky = 0.0
        for f in faces:
            hw = f['hw'] * f['hs']; disp = FULL_OUTW / (2.9 * hw); sl = f['slots']
            if t in ('hair_back', 'hair_front'):
                T, L, R_, B = sl.get('hair_top'), sl.get('hair_left'), sl.get('hair_right'), sl.get('hair_back_bottom' if t == 'hair_back' else 'brow_furrow')
                if not (T and L and R_ and B): continue
                sx = (R_['x'] - L['x']) / max(1, pts['right'][0] - pts['left'][0]); sy = (B['y'] - T['y']) / max(1, pts['bottom'][1] - pts['top'][1]); kx = max(kx, sx * disp); ky = max(ky, sy * disp)
            else:
                n = sl.get('outfit_neck')
                if not n: continue
                k = max(k, f['hw'] * WAIST_K / max(1, pts['right'][0] - pts['left'][0]) * (dscale or 1) * (n.get('s', 1)) * disp)
        if t in ('hair_back', 'hair_front'): return (min(1.0, kx) if kx else 1.0, min(1.0, ky) if ky else 1.0)
        return min(1.0, k) if k > 0 else 1.0
    out = {}
    cnt = {}
    for t in TYPES:
        L = []
        for did, w, h, ax, ay, p, tg, core, shade in det[t]:
            kind = 'outfit' if t == 'outfit' else 'hair' if t.startswith('hair') else 'feat'
            dst = os.path.join(OUT, 'd', f'{did}.webp')
            total += save_webp(core, dst, Q[kind], MAXH.get(kind), need_scale(t, p.get('pts'), p.get('scale')) if kind in ('hair', 'outfit') else 1.0)
            e = {'id': did, 'w': w, 'h': h, 'img': f'd/{did}.webp'}
            if shade:
                total += save_webp(shade, os.path.join(OUT, 'd', f'{did}s.webp'), Q['feat']); e['sh'] = f'd/{did}s.webp'
            if t in ('hair_back', 'hair_front', 'outfit', 'cheek_tint'):
                pts = p.get('pts'); e['pts'] = {k: [r1(v[0]), r1(v[1])] for k, v in pts.items()}
            else:
                e['ax'] = r1(ax); e['ay'] = r1(ay)
            if p.get('source_head_w') is not None: e['shw'] = r1(p['source_head_w'])
            if p.get('scale') is not None: e['sc'] = p['scale']
            if p.get('sides'): e['sides'] = [[r1(a), r1(b)] for a, b in p['sides']]
            if p.get('source_cx') is not None: e['scx'] = r1(p['source_cx'])
            if p.get('rect_in_source'): e['rx0'] = r1(p['rect_in_source'][0])
            if p.get('opacity') is not None: e['op'] = p['opacity']
            if p.get('slots'): e['slots'] = p['slots']
            if p.get('gioi_hop'): e['gh'] = p['gioi_hop']      # chưa có = hợp cả hai giới
            if p.get('layer'): e['layer'] = p['layer']
            if p.get('cut_top') is not None and t == 'outfit': e['ct'] = p['cut_top']
            if t == 'outfit': e['tags'] = {k: tg.get(k) for k in ('gioi', 'tuoi', 'role', 'pose', 'dang', 'nhom', 'faction_type') if tg.get(k) is not None}
            if t in ('hair_back', 'hair_front'): e['style'] = p.get('style')
            L.append(e)
        out[t] = L; cnt[t] = len(L)
    goi = {'v': 1, 'params': params, 'waistK': 1.45, 'faces': faces, 'd': out}
    open(os.path.join(OUT, 'goi.js'), 'w', encoding='utf8').write('window.CD=' + json.dumps(goi, ensure_ascii=False, separators=(',', ':')) + ';')
    print('mặt', len(faces), 'chi tiết', cnt)
    print('ảnh %.1f MB; goi.js %.0f KB' % (total / 1e6, os.path.getsize(os.path.join(OUT, 'goi.js')) / 1e3))

if __name__ == '__main__': main()
