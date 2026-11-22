"""Trang phục -> DB: loại 'outfit' (category outfit) + 8 điểm neo (loại outfitpt: cổ, 2 vai, 2 hông, 2 mông, bụng) trên mọi mặt (ước lượng từ thân base) và trên từng trang phục (props.pts, toạ độ ảnh).
Nguồn: outfit_lib/cut4/<kiểu>__<pose>__nu.png + .json (t89_outfit_v3.py). Chạy lại được (bỏ qua ảnh đã nạp). Dùng: python t93_outfit_db.py"""
import os, sys, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t47_hair_db as DB
import t101_dang_nguoi as DG
D = os.path.dirname(os.path.abspath(__file__)); CUT = D + '/outfit_lib/cut4'
# ảnh loại khi duyệt (tay ngắn như áo thun, áo sơ mi hiện đại, mảng nhạt...)
EXCL = {'ds2a__cam_quan__nu', 'ds2a__tay_chong_eo__nu', 'm01__khoanh_tay__nu', 'm01__tay_chong_eo__nu', 'm01__tay_sau_lung__nu', 'm10__tay_buong__nu', 'm14__tay_chong_eo__nu', 'm14__tay_sau_lung__nu', 'm16__tay_sau_lung__nu', 'm18__tay_sau_lung__nu', 'm23__tay_sau_lung__nu',
        'm01__khoanh_tay__nam', 'm01__tay_chong_eo__nam', 'm01__tay_sau_lung__nam', 'm02__tay_sau_lung__nam', 'm04__khoanh_tay__nam', 'm04__tay_buong__nam', 'm18__tay_sau_lung__nam', 'm23__tay_sau_lung__nam',
        'n08__khoanh_tay__nam', 'n08__tay_buong__nam', 'n08__tay_chong_eo__nam', 'n01__hai_tay_chong_eo__nam',
        'bs01__khoanh_tay__nu', 'bs01__tay_buong__nu', 'bs04__khoanh_tay__nu', 'bs04__tay_chong_eo__nu', 'bs01__khoanh_tay__nam', 'bs01__tay_buong__nam', 'bs04__khoanh_tay__nam', 'bs04__tay_chong_eo__nam',
        'dn_te02__tay_buong__nu_te', 'dn_te02__tay_buong__nam_te', 'h02__tay_buong__nu_te', 'h02__tay_buong__nam_te',
        'h02__tay_buong__nu_tn', 'h02__tay_chong_eo__nu_tn', 'h02__tay_sau_lung__nu_tn', 'h03__tay_chong_eo__nu_tn', 'h03__tay_sau_lung__nu_tn', 'h02__tay_buong__nam_tn', 'h02__tay_chong_eo__nam_tn', 'h02__tay_sau_lung__nam_tn', 'h03__tay_chong_eo__nam_tn', 'h03__tay_sau_lung__nam_tn'}
if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'outfit_lib/dup_drop.json')): EXCL |= set(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'outfit_lib/dup_drop.json'))))
PTS = [('neck', 'Cổ (nối đầu)', 311)]          # điểm trên MẶT: chỉ điểm cổ; điểm cổ của trang phục (top) trùng điểm này
# toạ độ tương đối: (dx theo bề rộng vai, dy theo bề rộng vai tính từ đường vai)
REL = {'top': (0, 0), 'left': (-0.30, 1.15), 'right': (0.30, 1.15), 'bottom': (0, 1.45)}      # trên = cổ, trái/phải = eo, dưới = bụng dưới (ước lượng theo bề rộng vai)
def pts_from(cx, ys, w): return {k: [round(float(cx + dx * w), 1), round(float(ys + dy * w), 1)] for k, (dx, dy) in REL.items()}
def main():
    tree = {k['id']: k for k in json.load(open(D + '/outfit_lib/trang-phuc-cay.json', encoding='utf-8'))['kieu'] + json.load(open(D + '/outfit_lib/mau26.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_nu_goi_cam.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_nam_luc_luong.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_thieu_nien.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_the_luc.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_dang_nguoi.json', encoding='utf-8')) + json.load(open(D + '/outfit_lib/mau_bo_sung.json', encoding='utf-8'))}; n = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("ALTER TABLE face_location_types DROP CONSTRAINT IF EXISTS face_location_types_category_check")
        cur.execute("ALTER TABLE face_location_types ADD CONSTRAINT face_location_types_category_check CHECK (category = ANY (ARRAY['feature','expression','accessory','hair','hairpt','accpt','skin','skinpt','outfit','outfitpt']))")
        cur.execute("""INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES ('outfit','Trang phục (áo + dáng + pose)','outfit',false,320,'Trang phục liền khối từ cổ tới đầu gối: 4 điểm (cổ, eo trái, eo phải, bụng dưới); mặt có 1 điểm cổ',%s)
                       ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label, category='outfit', props=EXCLUDED.props""", (json.dumps({'npts': 4}),))
        cur.execute("DELETE FROM face_slots WHERE face_location_type LIKE 'outfit_%' AND face_location_type<>'outfit_neck'"); cur.execute("DELETE FROM face_location_types WHERE code LIKE 'outfit_%' AND code<>'outfit_neck'")
        for k, lab, srt in PTS: cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'outfitpt',false,%s,%s,%s) ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label", ('outfit_' + k, 'Trang phục: ' + lab, srt, lab, json.dumps({'base': 'outfit', 'pt': k})))
        cur.execute("SELECT f.id, f.chin, f.cx, f.head_w, a.path FROM faces f JOIN image_assets a ON a.id=f.asset_id ORDER BY f.id")
        for fid, chin, cx, hw, path in cur.fetchall():
            cut = np.asarray(Image.open(os.path.join(D, path.replace('.png', '_cut.png'))).convert('RGBA'))[..., 3] > 40; wid = cut.sum(1).astype(float); y0 = int(chin); rows = np.arange(y0, min(cut.shape[0], y0 + int(0.9 * (chin - 64)))) if False else np.arange(y0, cut.shape[0])
            wmax = wid[rows].max(); ysh = next((int(y) for y in rows if wid[y] >= 0.6 * wmax), y0 + 60)
            for k, v in {'neck': [cx, ysh]}.items(): cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, 'outfit_' + k, v[0], v[1], json.dumps({'estimated': True})))
        for f in sorted(os.listdir(CUT)):
            if not re.search(r'__(nu|nam)(_[a-z]+)?\.png$', f) or f.endswith('_skin.png') or f[:-4] in EXCL: continue
            name = f[:-4]; sid, pose = name.split('__')[:2]; info = json.load(open(f'{CUT}/{name}.json')); src = f'outfit_lib/cut4/{f}'
            cur.execute("SELECT 1 FROM details WHERE props->>'source'=%s", (src,))
            if cur.fetchone(): continue
            im = Image.open(f'{CUT}/{f}'); pts = pts_from(info['neck'][0], info['src_shoulder_y'], info['shoulder_w']); pts['bottom'][1] = round(min(pts['bottom'][1], 0.96 * im.height), 1); rel = f'outfit_lib/detail/{name}/core.png'
            os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(D, rel)); ca = DB.asset(cur, rel, 'detail_core'); st = tree.get(sid, {})
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES ('outfit',%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                        (f"{st.get('ten', sid)} / {pose}" + ((" (nam)" if name.split("__")[2].startswith("nam") else "") + (" (thiếu niên)" if name.endswith("_tn") else "")), ca, im.width, im.height, pts['top'][0], pts['top'][1],
                         json.dumps({'source': src, 'kind': 'outfit', 'style': sid, 'pose': pose, 'pts': pts, 'scale': 1.0, 'shoulder_w': info['shoulder_w'], 'cut_top': 0, 'cut_bottom': 0, 'skin': '#f7e8dc',
                                     'tags': {**st.get('tags', {}), 'gioi': name.split('__')[2].split('_')[0], 'dang_nguoi': (name.split('__')[2].split('_', 1) + [''])[1], 'tuoi': (DG.DANGS[(name.split('__')[2].split('_', 1) + [''])[1]]['tuoi'] if (name.split('__')[2].split('_', 1) + [''])[1] in DG.DANGS else 'thieu_nien') if '_' in name.split('__')[2] else (('truong_thanh' if (st.get('tags', {}).get('dang') or st.get('tags', {}).get('the_luc')) else 'thieu_nu') if name.endswith('__nu') else 'thanh_nien'), 'nhanh': st.get('nhanh'), 'pose': pose}}))); n += 1
        cur.execute("SELECT count(*) FROM details WHERE face_location_type='outfit'"); print('nap', n, cur.fetchone())
if __name__ == '__main__': main()
