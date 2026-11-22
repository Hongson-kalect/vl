"""t241: DUYỆT + LOẠI TRÙNG chi tiết tóc (hair_front, hair_back, kể cả biến thể gió).
  python t241_loc_toc.py bao_cao     # phân tích, ghi hair_lib/loc/bao_cao.json + bảng ảnh (không đụng DB)
  python t241_loc_toc.py ap_dung     # sao lưu DB (details+image_assets) -> backup/, XOÁ bản trùng (qua API trang chỉnh cổng 8765), ĐẶT 'rejected' + ghi chú cho ảnh lỗi
Trùng = cùng loại tóc, sau khi cắt sát + co về 64x64: hình dáng (alpha) khớp >= NG_IOU và độ sáng khớp. Giữ: đã chốt/duyệt > bản gốc > mã nhỏ nhất.
Lỗi (chỉ đánh dấu, không xoá): tóc dính mép khung (bị cắt), rỗng/quá nhỏ, biến thể y hệt bản gốc."""
import os, sys, json, subprocess, urllib.request
import numpy as np, psycopg
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t47_hair_db as DB

D = DB.D; OUT = D + '/hair_lib/loc'; os.makedirs(OUT, exist_ok=True)
NG_IOU = 0.955; NG_LUM = 0.045; NG_VS_GOC = 0.94      # ngưỡng chặt: ở 0.90 các cặp chỉ cùng dáng nhưng khác màu/bóng (phương án khác nhau) nên KHÔNG coi là trùng


def feat(path, S=64):
    im = Image.open(os.path.join(D, path)).convert('RGBA'); a = np.asarray(im)[..., 3]; W, H = im.size; ys, xs = np.where(a > 40)
    if len(xs) < 50: return None, dict(rong=True)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    info = dict(w=int(W), h=int(H), cham_mep=bool(x0 <= 1 or y0 <= 1 or x1 >= W - 1 or y1 >= H - 1), phu=float((a > 40).mean()), bw=int(x1 - x0), bh=int(y1 - y0))
    c = im.crop((x0, y0, x1, y1)); s = max(c.size); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2)); sq = sq.resize((S, S), Image.LANCZOS)
    arr = np.asarray(sq).astype(float); al = arr[..., 3] > 100; lum = (0.3 * arr[..., 0] + 0.59 * arr[..., 1] + 0.11 * arr[..., 2]) / 255
    return (al, lum, info['bw'] / max(1, info['bh'])), info


def sim(f1, f2):
    a1, l1, r1 = f1; a2, l2, r2 = f2
    if abs(np.log((r1 + 1e-3) / (r2 + 1e-3))) > 0.12: return 0, 1       # tỉ lệ khung khác -> không trùng
    inter = (a1 & a2).sum(); uni = (a1 | a2).sum(); iou = inter / max(1, uni)
    dl = float(np.abs(l1 - l2)[a1 & a2].mean()) if inter else 1
    return iou, dl


def load():
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT d.id, d.face_location_type, d.name, d.status, d.confirmed, d.variant_of, d.tags->>'kieu_toc', a.path FROM details d JOIN image_assets a ON a.id=d.core_asset_id WHERE d.face_location_type IN ('hair_front','hair_back') ORDER BY d.id")
        return cur.fetchall()


def phan_tich():
    R = load(); F = {}; INFO = {}
    for r in R:
        f, inf = feat(r[7]); INFO[r[0]] = inf
        if f is not None: F[r[0]] = f
    meta = {r[0]: r for r in R}; rank = lambda i: (0 if (meta[i][3] == 'approved' or meta[i][4]) else 1, 0 if meta[i][5] is None else 1, i)
    parent = {i: i for i in F}
    def find(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x
    ids = sorted(F); cap = 0
    for t in ('hair_front', 'hair_back'):
        L = [i for i in ids if meta[i][1] == t]
        for ai in range(len(L)):
            for bi in range(ai + 1, len(L)):
                i, j = L[ai], L[bi]
                if meta[i][6] != meta[j][6] and not (meta[i][5] is None and meta[j][5] is None): continue      # biến thể chỉ so với cùng kiểu; gốc so với gốc
                iou, dl = sim(F[i], F[j])
                if iou >= NG_IOU and dl <= NG_LUM: parent[find(j)] = find(i); cap += 1
    nhom = {}
    for i in ids: nhom.setdefault(find(i), []).append(i)
    trung = []                                 # (giữ, xoá, iou)
    for g in nhom.values():
        if len(g) < 2: continue
        g.sort(key=rank); keep = g[0]
        for x in g[1:]: trung.append((keep, x))
    con_cua = {}
    for r in R:
        if r[5] is not None: con_cua.setdefault(r[5], []).append(r[0])
    da = {x for _, x in trung}
    for k, x in list(trung):                           # bỏ một tóc gốc thì bỏ luôn các biến thể gió của nó
        if meta[x][5] is None:
            for v in con_cua.get(x, []):
                if v not in da: trung.append((k, v)); da.add(v)
    loi = {}
    for i in ids:
        inf = INFO[i]; ly = []
        if meta[i][5] is not None and inf.get('cham_mep'): ly.append('tóc dính mép khung (bị cắt)')
        if inf.get('phu', 1) < 0.03: ly.append('quá nhỏ/thưa')
        if meta[i][5] is not None and meta[i][5] in F:
            iou, dl = sim(F[i], F[meta[i][5]])
            if iou >= NG_VS_GOC and dl <= NG_LUM + 0.02: ly.append('y hệt bản gốc (không thấy gió)')
        if ly: loi[i] = ly
    for i in INFO:
        if INFO[i].get('rong'): loi[i] = ['ảnh rỗng']
    xoa = {x for _, x in trung}
    return R, meta, trung, {i: v for i, v in loi.items() if i not in xoa}


def cho_thu_nho(path, S=150):
    im = Image.open(os.path.join(D, path)).convert('RGBA'); k = S / max(im.size); im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k)))); b = Image.new('RGB', (S, S), (238, 234, 226)); b.paste(im, ((S - im.width) // 2, (S - im.height) // 2), im); return b


def bao_cao():
    R, meta, trung, loi = phan_tich(); print('tong', len(R), '| bản trùng sẽ xoá', len(trung), '| ảnh lỗi (đánh dấu)', len(loi))
    from collections import Counter
    print('trùng theo kiểu:', Counter(meta[x][6] or 'goc' for _, x in trung)); print('lỗi theo lý do:', Counter(l for v in loi.values() for l in v))
    json.dump({'trung': [[a, b] for a, b in trung], 'loi': {str(k): v for k, v in loi.items()}}, open(OUT + '/bao_cao.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    W = 150; mau = trung[:: max(1, len(trung) // 24)][:24]; sh = Image.new('RGB', (W * 12, (W + 12) * (2 * ((len(mau) + 5) // 6))), 'white'); d = ImageDraw.Draw(sh)
    for n, (k, x) in enumerate(mau):
        cx, cy = (n % 6) * 2, (n // 6)
        for off, (i, tag) in enumerate(((k, 'GIỮ'), (x, 'XOÁ'))):
            sh.paste(cho_thu_nho(meta[i][7], W), ((cx + off) * W, cy * (W + 12) + 12)); d.text(((cx + off) * W + 3, cy * (W + 12)), f'{tag} #{i} {meta[i][6] or "gốc"}', fill=(0, 0, 0))
    sh.save(OUT + '/mau_trung.jpg', quality=84); print('->', OUT + '/mau_trung.jpg')


def ap_dung():
    R, meta, trung, loi = phan_tich(); bk = D + '/../../backup/hair_truoc_loc_trung_2026-11-22'; os.makedirs(bk, exist_ok=True)
    for t in ('details', 'image_assets'):
        with open(f'{bk}/{t}.sql', 'wb') as f: f.write(subprocess.run(['docker', 'exec', 'thanhha-pg', 'pg_dump', '-U', 'thanhha', '-d', 'thanhha_art', '-t', t, '--data-only', '--column-inserts'], capture_output=True).stdout)
    json.dump({'trung': [[a, b] for a, b in trung], 'loi': {str(k): v for k, v in loi.items()}}, open(bk + '/ke_hoach.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    post = lambda p, o: json.loads(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8765' + p, json.dumps(o).encode(), {'Content-Type': 'application/json'})).read())
    n = 0
    for k, x in trung:
        r = post('/api/delete_detail', {'id': x}); n += 0 if r.get('error') else 1
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for i, ly in loi.items(): cur.execute("UPDATE details SET status='rejected', review_note=%s, reviewed_at=now() WHERE id=%s AND status<>'approved'", ('Tự rà soát 2026-11-22: ' + '; '.join(ly), i))
        con.commit()
    print('đã xoá', n, 'bản trùng | đánh dấu loại', len(loi), '| sao lưu ở', bk)


if __name__ == '__main__': {'bao_cao': bao_cao, 'ap_dung': ap_dung}[sys.argv[1] if len(sys.argv) > 1 else 'bao_cao']()
