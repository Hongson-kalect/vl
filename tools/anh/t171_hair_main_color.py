# -*- coding: utf-8 -*-
"""t171: đưa MÀU TÓC của mọi ảnh tóc (hair_front, hair_back) về MỘT màu chính để đổi màu sau này (bộ lọc web / hair_color.py) cho đều.
Lab: sắc độ (a,b) kéo về màu chính (giữ 20% biến thiên cục bộ cho nét tự nhiên), độ sáng nhân hệ số để trung bình ảnh = trung bình màu chính (hệ số kẹp 0.7..1.6, giữ tương phản/bóng). Alpha giữ nguyên.
Màu chính mặc định = trung vị màu trung bình của các ảnh (đổi bằng biến MAIN hoặc đối số --main '#rrggbb').
Ghi core_c1.<đuôi> cạnh bản gốc, trỏ details.core_asset_id sang file mới, bản gốc ở props.hair_main_orig; sao lưu backup/hair_main_2026-11-24.json. Chạy lại được (luôn xuất phát từ bản gốc).
  python t171_hair_main_color.py            # chạy thử, in thống kê + sheet so sánh out/hair_main_test.jpg, KHÔNG ghi DB
  python t171_hair_main_color.py apply      # ghi file + DB
  python t171_hair_main_color.py restore    # trả về ảnh gốc"""
import os, sys, json, hashlib, numpy as np, psycopg
from PIL import Image
import t47_hair_db as DB
from t170_outfit_neck_skin import rgb2lab, lab2rgb
ROOT = os.path.dirname(os.path.abspath(__file__)); BK = os.path.normpath(ROOT + '/../../backup/hair_main_2026-11-24.json'); MAIN = None
for i, a in enumerate(sys.argv):
    if a == '--main' and i + 1 < len(sys.argv): MAIN = sys.argv[i + 1]

def stats(im):
    a = np.asarray(im.convert('RGBA')).astype(float); m = a[..., 3] > 200
    if m.sum() < 100: return None
    return a, m, rgb2lab(a[m][:, :3]).mean(0)

def recolor(a, m, mean, tgt):
    lab = rgb2lab(a[..., :3]); gain = float(np.clip(tgt[0] / max(mean[0], 1), .7, 1.6))
    new = lab.copy(); new[..., 0] = np.clip(lab[..., 0] * gain, 0, 100)
    new[..., 1] = tgt[1] + (lab[..., 1] - mean[1]) * .2; new[..., 2] = tgt[2] + (lab[..., 2] - mean[2]) * .2
    out = a.copy(); out[..., :3] = lab2rgb(new); return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA')

def main(mode):
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT d.id, d.name, d.props, a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.face_location_type IN ('hair_front','hair_back') ORDER BY d.id")
        rows = cur.fetchall()
        if mode == 'restore':
            n = 0
            for i, name, pr, path in rows:
                o = pr.get('hair_main_orig')
                if not o: continue
                cur.execute("SELECT id FROM image_assets WHERE path=%s", (o,)); r = cur.fetchone()
                if r: cur.execute("UPDATE details SET core_asset_id=%s, props=props-'hair_main_orig'-'hair_main' WHERE id=%s", (r[0], i)); n += 1
            con.commit(); print('trả về gốc', n); return
        data = []
        for i, name, pr, path in rows:
            orig = pr.get('hair_main_orig') or path; s = stats(Image.open(os.path.join(ROOT, orig)))
            if s: data.append((i, name, pr, orig, s))
        if MAIN: tgt = rgb2lab(np.array([[[int(MAIN[k:k + 2], 16) for k in (1, 3, 5)]]], float))[0, 0]
        else: tgt = np.median(np.array([d[4][2] for d in data]), 0)
        hexm = '#%02x%02x%02x' % tuple(int(v) for v in lab2rgb(tgt[None, None])[0, 0])
        print('màu chính', hexm, 'Lab', tgt.round(1), '| ảnh', len(data))
        if mode == 'apply':
            os.makedirs(os.path.dirname(BK), exist_ok=True)
            if not os.path.exists(BK): json.dump({str(i): {'props': pr, 'path': path} for i, name, pr, path in rows}, open(BK, 'w', encoding='utf-8'), ensure_ascii=False)
        pairs = []
        for i, name, pr, orig, (a, m, mean) in data:
            out = recolor(a, m, mean, tgt)
            if len(pairs) < 10: pairs.append((Image.open(os.path.join(ROOT, orig)).convert('RGBA'), out))
            if mode == 'apply':
                base, ext = os.path.splitext(orig); rel = base.replace('_c1', '') + '_c1' + ext
                out.save(os.path.join(ROOT, rel)); b = open(os.path.join(ROOT, rel), 'rb').read()
                cur.execute("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'detail_core',%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width,height=EXCLUDED.height,sha256=EXCLUDED.sha256 RETURNING id", (rel, out.width, out.height, len(b), hashlib.sha256(b).hexdigest()))
                cur.execute("UPDATE details SET core_asset_id=%s, props=props||%s::jsonb WHERE id=%s", (cur.fetchone()[0], json.dumps({'hair_main_orig': orig, 'hair_main': {'main': hexm, 'gain': round(float(np.clip(tgt[0] / max(mean[0], 1), .7, 1.6)), 2)}}), i))
        if mode == 'apply': con.commit()
        # sheet so sánh: hàng trên gốc, hàng dưới đã chỉnh, nền xám nhạt
        S = 200; W = Image.new('RGB', (S * len(pairs), S * 2), (205, 205, 205))
        for k, (o, n) in enumerate(pairs):
            for r, im in enumerate((o, n)):
                t = im.copy(); t.thumbnail((S, S)); W.paste(t, (S * k, S * r), t)
        W.save(os.path.join(ROOT, 'out/hair_main_test.jpg'), quality=90); print(mode, 'xong; sheet out/hair_main_test.jpg')

if __name__ == '__main__': main(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'dry')
