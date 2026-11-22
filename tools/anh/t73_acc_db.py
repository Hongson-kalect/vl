"""Trang sức -> DB: tạo loại (face_location_types category accessory, mỗi loại có tầng mặc định A/B/C/D), điểm gán trên các mặt (ước lượng), tách nền ảnh accessory_lib/gen/, nạp chi tiết.
Tầng (dưới -> trên): D sau tóc sau < tóc sau < C sau nhân vật < mặt/nhân vật < B sau tóc trước < tóc trước < A trước tóc trước.
Chạy lại được: bỏ qua ảnh đã nạp (props.source). Dùng: python t73_acc_db.py [loại ...]"""
import os, sys, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t45_hair_combo as T
import t47_hair_db as DB
D = T.D; GEN = D + '/accessory_lib/gen'; REF_HW = 216.0
# loại: (mã điểm gán, nhãn, tầng mặc định, sort, chiều dài mục tiêu theo bề rộng đầu, anchor theo tỉ lệ ảnh (x,y))
KINDS = {
 'hairpin': ('acc_hairpin', 'Trâm cài tóc', 'A', 220, 0.80, (0.5, 0.12)),
 'buyao': ('acc_buyao', 'Bộ diêu', 'A', 230, 0.70, (0.5, 0.10)),
 'flower': ('acc_flower', 'Hoa cài tóc', 'A', 240, 0.45, (0.5, 0.5)),
 'bow': ('acc_bow', 'Nơ ruy băng', 'A', 250, 0.50, (0.5, 0.45)),
 'band': ('acc_band', 'Dải vải buộc tóc', 'A', 260, 0.55, (0.5, 0.3)),
 'crown': ('acc_crown', 'Mũ cài búi (quan)', 'A', 270, 0.45, (0.5, 0.75)),
 'forehead': ('acc_forehead', 'Trang sức trán', 'B', 280, 0.25, (0.5, 0.15)),
 'backribbon': ('acc_backribbon', 'Dải rủ sau đầu', 'D', 290, 0.90, (0.5, 0.05)),
}
EAR = {'earring_left': 'Hoa tai trái', 'earring_right': 'Hoa tai phải'}
def cut_color(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(float); b = np.concatenate([a[:14, :14].reshape(-1, 3), a[:14, -14:].reshape(-1, 3), a[-14:, :14].reshape(-1, 3), a[-14:, -14:].reshape(-1, 3)])
    paper = np.median(b, 0); dist = np.abs(a - paper).max(2); al = np.clip((dist - 16) / 38, 0, 1)
    lab, n = ndi.label(ndi.binary_dilation(al > 0.3, iterations=3)); sz = ndi.sum(al > 0.3, lab, range(1, n + 1))
    if n == 0: return None
    keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 0.02 * max(sz)])
    al = al * keep; al = ndi.gaussian_filter(al, 0.5); out = np.dstack([a, al * 255]).astype(np.uint8); return Image.fromarray(out, 'RGBA')
def crop(im, pad=4):
    a = np.asarray(im)[..., 3] > 20
    if not a.any(): return None
    ys, xs = np.where(a); return im.crop((max(0, xs.min() - pad), max(0, ys.min() - pad), min(im.width, xs.max() + 1 + pad), min(im.height, ys.max() + 1 + pad)))
def split_pair(im):
    a = (np.asarray(im)[..., 3] > 20).any(0); xs = np.where(a)[0]; x0, x1 = xs.min(), xs.max(); mid = (x0 + x1) // 2
    gap = [x for x in range(x0 + 5, x1 - 5) if not a[x]]; cut = min(gap, key=lambda x: abs(x - mid)) if gap else mid
    return crop(im.crop((0, 0, cut, im.height))), crop(im.crop((cut, 0, im.width, im.height)))
def seed_slots(cur):
    cur.execute("SELECT id, head_top, chin, head_w FROM faces ORDER BY id"); faces = cur.fetchall()
    for fid, ht, chin, hw in faces:
        cur.execute("SELECT face_location_type, x, y FROM face_slots WHERE face_id=%s", (fid,)); S = {c: (x, y) for c, x, y in cur.fetchall()}
        if 'hair_top' not in S or 'hair_left' not in S or 'hair_right' not in S: continue
        Tp, L, R = S['hair_top'], S['hair_left'], S['hair_right']; w = R[0] - L[0]; hh = (chin or (Tp[1] + 360)) - Tp[1]; bf = S.get('brow_furrow', (Tp[0], Tp[1] + 0.45 * hh))
        pos = {'acc_hairpin': (Tp[0] + 0.22 * w, Tp[1] + 0.06 * hh), 'acc_buyao': (L[0] + 0.10 * w, Tp[1] + 0.12 * hh), 'acc_flower': (L[0] + 0.02 * w, L[1] - 0.14 * hh), 'acc_bow': (Tp[0] - 0.20 * w, Tp[1] + 0.04 * hh),
               'acc_band': (Tp[0], Tp[1] + 0.02 * hh), 'acc_crown': (Tp[0], Tp[1]), 'acc_forehead': (bf[0], bf[1] - 0.16 * hh), 'acc_backribbon': (R[0] - 0.02 * w, R[1] + 0.02 * hh)}
        for code, (x, y) in pos.items(): cur.execute("INSERT INTO face_slots (face_id, face_location_type, x, y) VALUES (%s,%s,%s,%s) ON CONFLICT DO NOTHING", (fid, code, round(float(x), 1), round(float(y), 1)))
def main():
    only = sys.argv[1:]; n = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for kd, (code, label, layer, sort, tgt, anc) in KINDS.items():
            cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description,props) VALUES (%s,%s,'accessory',false,%s,%s,%s) ON CONFLICT (code) DO NOTHING", (code, label, sort, f'Điểm gán {label}', json.dumps({'layer': layer})))
        for code, label in EAR.items(): cur.execute("UPDATE face_location_types SET props = props || %s WHERE code=%s", (json.dumps({'layer': 'B'}), code))
        seed_slots(cur)
        for f in sorted(glob.glob(GEN + '/*.png')):
            kd, name, i = os.path.basename(f)[:-4].split('__')
            if only and kd not in only: continue
            srcrel = f'accessory_lib/gen/{os.path.basename(f)}'; cur.execute("SELECT 1 FROM details WHERE props->>'source'=%s", (srcrel,))
            if cur.fetchone(): continue
            im = cut_color(f); im = crop(im) if im is not None else None
            if im is None: print('trống', f); continue
            items = []
            if kd == 'earring':
                l, r = split_pair(im); items = [('earring_left', l, (0.5, 0.06), 0.22), ('earring_right', r, (0.5, 0.06), 0.22)]
            else:
                code, label, layer, sort, tgt, anc = KINDS[kd]; items = [(code, im, anc, tgt)]
            for code, pim, anc, tgt in items:
                if pim is None or min(pim.size) < 8: continue
                key = os.path.basename(f)[:-4] + ('_L' if code == 'earring_left' else '_R' if code == 'earring_right' else ''); rel = f'accessory_lib/detail/{key}/core.png'
                os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); pim.save(os.path.join(D, rel)); ca = DB.asset(cur, rel, 'detail_core')
                layer = 'B' if kd == 'earring' else KINDS[kd][2]; dscale = round(tgt * REF_HW / max(pim.size), 4)
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES (%s,%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                            (code, f'{kd}: {name} / {i}' + (' (trái)' if code == 'earring_left' else ' (phải)' if code == 'earring_right' else ''), ca, pim.width, pim.height, round(anc[0] * pim.width, 1), round(anc[1] * pim.height, 1),
                             json.dumps({'source': srcrel, 'kind': kd, 'style': name, 'layer': layer, 'source_head_w': REF_HW, 'scale': dscale}))); n += 1
        cur.execute("SELECT face_location_type,count(*) FROM details WHERE face_location_type LIKE 'acc%%' OR face_location_type LIKE 'earring%%' GROUP BY 1 ORDER BY 1"); print('nap', n, cur.fetchall())
if __name__ == '__main__': main()
