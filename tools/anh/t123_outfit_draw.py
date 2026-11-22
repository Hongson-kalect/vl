"""VẼ THƯ VIỆN TRANG PHỤC THEO KẾ HOẠCH (role x tuổi x giới x pose) với style đầu (nét mực đậm), lưu WEBP.
Đọc outfit_lib/ke-hoach-trang-phuc.json + pose_lib.json (t122). Ảnh vẽ -> outfit_lib/draw/<file>.png (tạm), cắt -> outfit_lib/cut/<file>.webp (+ _skin.webp, .json).
  python t123_outfit_draw.py test      # 4 ô thử -> outfit_lib/draw_test/
  python t123_outfit_draw.py gen       # vẽ hết (bỏ qua ảnh đã có)
  python t123_outfit_draw.py cut       # tách nền + chuẩn hoá da + webp
  python t123_outfit_draw.py load      # nạp DB (XOÁ outfit cũ trong DB) core.webp ở outfit_lib/detail/<file>/
  python t123_outfit_draw.py sheet     # bảng xem"""
import os, sys, json, hashlib, zlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import t89_outfit_v3 as T
import t83_style_pose as S
import t101_dang_nguoi as DG
from comfy import gen
D = T.D; OL = D + '/outfit_lib'; DRAW = OL + '/draw'; CUT = OL + '/cut'; TST = OL + '/draw_test'
for p in (DRAW, CUT, TST): os.makedirs(p, exist_ok=True)
STYLE = ("\n\nstyle: hand-painted wuxia illustration with bold decisive dark ink brush outlines (clearly thicker than hairlines) and dry brush strokes, flat pale skin colour, "
         "colours painted in full: rich, saturated, clearly coloured cloth exactly as described (never grey, never desaturated, never monochrome), soft watercolour shading in the folds, "
         "the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure, no text, no calligraphy, no seal")
FIG = {('lon', 'nu'): DG.FIG_NU,
       ('lon', 'nam'): 'A lean adult man with a masculine build (broad shoulders, straight torso, flat chest)',
       ('tre', 'nu'): 'A small girl about 11 years old, a slim child body with short thin arms, narrow shoulders and no feminine curves',
       ('tre', 'nam'): 'A small boy about 11 years old, a slim child body with short thin arms and narrow shoulders',
       ('gia', 'nu'): DG.DANGS['lao']['fig']['nu'], ('gia', 'nam'): DG.DANGS['lao']['fig']['nam']}
AGE_TAG = {'tre': ('tre_em', 'te'), 'lon': ('truong_thanh', ''), 'gia': ('lao', 'lao')}
AGE_VI = {'tre': 'trẻ nhỏ', 'lon': 'trưởng thành', 'gia': 'người già'}
def styles():
    import psycopg, t47_hair_db as DB
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("select code, label from registry where kind='role'"); lab = dict(cur.fetchall())
        cur.execute("select code, style from outfit_style_tag where kind='role' order by style"); R = {}
        for c, s in cur.fetchall(): R.setdefault(c, []).append(s)
    return R, lab
def all_styles():
    d = {}
    for k, p in T.items(): d.setdefault(k['id'], k)
    import t89_outfit_v3 as T2
    data = []
    data += json.load(open(f'{OL}/trang-phuc-cay.json', encoding='utf-8'))['kieu']
    for f in ('mau26', 'mau_nu_goi_cam', 'mau_nam_luc_luong', 'mau_thieu_nien', 'mau_the_luc', 'mau_dang_nguoi', 'mau_bo_sung'): data += json.load(open(f'{OL}/{f}.json', encoding='utf-8'))
    for k in data: d.setdefault(k['id'], k)
    return d
MALE = T.MALE
def garment(role, age, gender, R, ST, force=None):
    cands = [ST[s] for s in R[role] if s in ST]
    if force: cands = [ST[force]]
    def pref(k):
        i = k['id']; g = k.get('gioi', ['nam', 'nu'])
        return (gender not in g, 0 if (age == 'tre' and (i.startswith('h') or i.startswith('dn_te'))) or (age == 'gia' and (i.startswith('dn_lao') or i.startswith('as'))) or (age == 'lon' and not (i.startswith('h') or i.startswith('dn_'))) else 1)
    k = sorted(cands, key=pref)[0]; pr = k['prompt_en']
    if gender == 'nam':
        for a, b in MALE.items(): pr = pr.replace(a, b)
    else: pr = S.prompt_nu(pr)
    return k['id'], pr
def prompt(c, R, ST, poses):
    sid, g = garment(c['role'], c['age'], c['gender'], R, ST, c.get('style'))
    p = T.T5.replace(DG.FIG_NU, FIG[(c['age'], c['gender'])]).replace('{S}', g).replace('{P}', poses[c['pose']]['prompt_en'])
    if c['age'] != 'lon': p = p.replace('Only the neck, shoulders,', 'Only the neck, shoulders,')
    return sid, p + STYLE
def seed(c): return zlib.crc32(c['file'].encode()) % 100000
def main():
    w = sys.argv[1] if len(sys.argv) > 1 else 'test'; C = json.load(open(OL + '/ke-hoach-trang-phuc.json', encoding='utf-8')); poses = json.load(open(OL + '/pose_lib.json', encoding='utf-8'))
    R, lab = styles(); ST = all_styles()
    if w == 'test':
        pick = [c for c in C if c['file'] in ('dan_thuong__lon__nu__tay_buong', 'thuong_nhan__lon__nam__cam_quan', 'khat_cai__gia__nam__chong_gay', 'tieu_thu__tre__nu__chap_tay', 'tieu_nhi__lon__nam__bung_khay', 'ca_nu__lon__nu__bung_khay')]
        for c in pick:
            sid, p = prompt(c, R, ST, poses); gen(p, 768, 1152, seed(c)).save(f"{TST}/{c['file']}.png"); print('thử', c['file'], sid, flush=True)
    elif w == 'gen':
        for c in C:
            f = f"{DRAW}/{c['file']}.png"
            if os.path.exists(f): continue
            sid, p = prompt(c, R, ST, poses); gen(p, 768, 1152, seed(c)).save(f); print('OK', c['file'], sid, flush=True)
    elif w == 'cut':
        for c in C:
            f = f"{DRAW}/{c['file']}.png"; o = f"{CUT}/{c['file']}.webp"
            if not os.path.exists(f) or os.path.exists(o): continue
            try: im, skm, info = T.process(f)
            except Exception as e: print('LỖI cắt', c['file'], e, flush=True); continue
            im.save(o, 'WEBP', quality=90, alpha_quality=90, method=6); skm.save(f"{CUT}/{c['file']}_skin.webp", 'WEBP', lossless=True); json.dump(info, open(f"{CUT}/{c['file']}.json", 'w'), indent=1)
        print('cắt xong', len([x for x in os.listdir(CUT) if x.endswith('.json')]))
    elif w == 'load':
        load(C, R, ST, lab)
    elif w == 'loadnew':
        load(C, R, ST, lab, incremental=True)
    elif w == 'redraw':
        redraw(C, R, ST, poses)
    elif w == 'sheet':
        sheet(C)
def load(C, R, ST, lab, incremental=False):
    import psycopg, t47_hair_db as DB, t93_outfit_db as X
    n = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        if not incremental: cur.execute("DELETE FROM details WHERE face_location_type='outfit'")
        cur.execute("SELECT props->>'source' FROM details WHERE face_location_type='outfit'"); have = {r[0] for r in cur.fetchall()}
        for c in C:
            cf = f"{CUT}/{c['file']}.webp"
            if not os.path.exists(cf) or f"outfit_lib/cut/{c['file']}.webp" in have: continue
            info = json.load(open(f"{CUT}/{c['file']}.json")); im = Image.open(cf); pts = X.pts_from(info['neck'][0], info['src_shoulder_y'], info['shoulder_w']); pts['bottom'][1] = round(min(pts['bottom'][1], 0.96 * im.height), 1)
            rel = f"outfit_lib/detail/{c['file']}/core.webp"; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(D, rel), 'WEBP', quality=90, alpha_quality=90, method=6)
            ca = DB.asset(cur, rel, 'detail_core'); sid, _ = garment(c['role'], c['age'], c['gender'], R, ST, c.get('style')); tuoi, dang = AGE_TAG[c['age']]
            name = f"{lab[c['role']]} / {AGE_VI[c['age']]} {'nam' if c['gender'] == 'nam' else 'nữ'} / {c['pose']}  ·  #{c['file']}"
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('outfit',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                        (name, ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'source': f"outfit_lib/cut/{c['file']}.webp", 'kind': 'outfit', 'style': f"{c['role']}__{c['age']}__{c['gender']}", 'pose': c['pose'], 'pts': pts, 'scale': 1.0, 'shoulder_w': info['shoulder_w'],
                                                                                         'cut_top': 0, 'cut_bottom': 0, 'skin': '#f7e8dc', 'tags': {'role': c['role'], 'gioi': c['gender'], 'tuoi': tuoi, 'dang_nguoi': dang, 'pose': c['pose'], 'base_style': sid}}))); n += 1
        cur.execute("SELECT count(*) FROM details WHERE face_location_type='outfit'"); print('nạp', n, cur.fetchone())
def redraw(C, R, ST, poses):
    """python t123_outfit_draw.py redraw <mã> [<mã>...] [--note "ghi chú thêm vào prompt"]: vẽ lại đúng ô đó (seed mới), cắt, ghi đè core.webp + toạ độ ước lượng mới trong DB (status về pending).
    Mã = phần sau dấu # ở tên chi tiết, vd dan_thuong__lon__nu__tay_buong."""
    import psycopg, t47_hair_db as DB, t93_outfit_db as X
    a = sys.argv[2:]; note = ''
    if '--note' in a: i = a.index('--note'); note = a[i + 1]; a = a[:i] + a[i + 2:]
    cnt_f = OL + '/redraw_count.json'; cnt = json.load(open(cnt_f)) if os.path.exists(cnt_f) else {}
    byf = {c['file']: c for c in C}
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for fid in a:
            c = byf.get(fid)
            if not c: print('không có mã', fid); continue
            cnt[fid] = cnt.get(fid, 0) + 1; sid, p = prompt(c, R, ST, poses)
            if note: p = p.replace('\n\nstyle:', ' ' + note + '.\n\nstyle:', 1)
            f = f"{DRAW}/{fid}.png"; gen(p, 768, 1152, seed(c) + 7919 * cnt[fid]).save(f)
            im, skm, info = T.process(f); o = f"{CUT}/{fid}.webp"; im.save(o, 'WEBP', quality=90, alpha_quality=90, method=6); skm.save(f"{CUT}/{fid}_skin.webp", 'WEBP', lossless=True); json.dump(info, open(f"{CUT}/{fid}.json", 'w'), indent=1)
            pts = X.pts_from(info['neck'][0], info['src_shoulder_y'], info['shoulder_w']); pts['bottom'][1] = round(min(pts['bottom'][1], 0.96 * im.height), 1)
            rel = f"outfit_lib/detail/{fid}/core.webp"; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(D, rel), 'WEBP', quality=90, alpha_quality=90, method=6); ca = DB.asset(cur, rel, 'detail_core')
            cur.execute("""UPDATE details SET core_asset_id=%s, w=%s, h=%s, anchor_x=%s, anchor_y=%s, status='pending',
                           props = (props - 'source_full' - 'anchor_method') || %s::jsonb WHERE face_location_type='outfit' AND props->>'source'=%s""",
                        (ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'pts': pts, 'shoulder_w': info['shoulder_w'], 'cut_top': 0, 'cut_bottom': 0, 'cut_ver': 0, 'redraw': cnt[fid]}), f"outfit_lib/cut/{fid}.webp"))
            print('đã vẽ lại', fid, 'lần', cnt[fid], 'cập nhật', cur.rowcount, flush=True)
        con.commit()
    json.dump(cnt, open(cnt_f, 'w'))

def sheet(C):
    H = 300; cells = []
    for c in C:
        f = f"{CUT}/{c['file']}.webp"
        if not os.path.exists(f): continue
        im = Image.open(f).convert('RGBA'); im = im.resize((int(im.width * H / im.height), H)); b = Image.new('RGB', im.size, (240, 236, 228)); b.paste(im, (0, 0), im); cells.append(b)
    rows = []; cur = []; w = 0
    for c in cells:
        if w + c.width > 2400: rows.append(cur); cur = []; w = 0
        cur.append(c); w += c.width + 4
    rows.append(cur)
    for k in range(0, len(rows), 5):
        ch = rows[k:k + 5]; s = Image.new('RGB', (2400, len(ch) * (H + 4)), 'white')
        for ri, r in enumerate(ch):
            x = 0
            for c in r: s.paste(c, (x, ri * (H + 4))); x += c.width + 4
        s.save(f'{CUT}/sheet_{k // 5}.jpg', quality=85)
    print(len(cells), 'ảnh', (len(rows) + 4) // 5, 'bảng')
if __name__ == '__main__': main()
