"""Lọc trùng chi tiết trong part_lib/ theo loại: so alpha (lõi + bóng) co theo bề rộng đầu, căn theo điểm neo, kèm sắc. Ghi part_lib/dedup.json và bảng xem part_lib/sheet_<loại>.jpg (nền = màu da mặt nguồn)."""
import os, json, glob, numpy as np
from PIL import Image
D = os.path.dirname(__file__); P = D + '/part_lib'; TH = float(os.environ.get('TH', 0.88)); THM = float(os.environ.get('THM', 0.95))
def sig(d, info):
    hw = info['head_w']; cs = []
    for L in ('core', 'shade'):
        im = Image.open(f'{d}/{L}.png'); s = 200 / hw
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.BILINEAR)
        a = np.asarray(im)[..., 3].astype(float) / 255; ax, ay = info['anchor'][0] * s, info['anchor'][1] * s
        can = np.zeros((120, 200)); ox, oy = int(round(100 - ax)), int(round(60 - ay))
        for y in range(a.shape[0]):
            yy = y + oy
            if 0 <= yy < 120:
                x0 = max(0, ox); x1 = min(200, ox + a.shape[1])
                if x1 > x0: can[yy, x0:x1] = np.maximum(can[yy, x0:x1], a[y, x0 - ox:x1 - ox])
        cs.append(can.reshape(60, 2, 100, 2).mean((1, 3)).ravel())
    im = np.asarray(Image.open(f'{d}/core.png')).astype(float); m = im[..., 3] > 80
    ch = ((im[..., :3] - im[..., :3].mean(2, keepdims=True))[m]).mean(0) / 255 if m.any() else np.zeros(3)
    v = np.concatenate([cs[0], 0.5 * cs[1]]); v = v / (np.linalg.norm(v) + 1e-9)
    return np.concatenate([v, 6 * ch]) / np.sqrt(1 + 36 * (ch @ ch))
items = {}
for pj in sorted(glob.glob(P + '/*/info.json')):
    d = os.path.dirname(pj); n = os.path.basename(d); info = json.load(open(pj, encoding='utf8'))
    items.setdefault(info['part'], []).append((n, sig(d, info)))
out = {}
for k, L in items.items():
    keep = []; drop = []
    for n, v in L:
        best = max(((float(v @ kv), kn) for kn, kv in keep), default=(0, None))
        if best[0] >= (THM if k == 'mouth' else TH): drop.append((n, best[1], round(best[0], 3)))
        else: keep.append((n, v))
    out[k] = {'keep': [n for n, _ in keep], 'drop': drop, 'total': len(L)}; print(k, 'tổng', len(L), 'giữ', len(keep), 'bỏ trùng', len(drop))
json.dump(out, open(P + '/dedup.json', 'w'), indent=1)
S = json.load(open(D + '/base_pick/slots.json'))
for k, d in out.items():
    names = d['keep']; cols = 4; cw, ch_ = (300, 150) if k in ('eyes', 'brows') else (170, 150) if k == 'nose' else (240, 130)
    rows = (len(names) + cols - 1) // cols; sh = Image.new('RGB', (cols * (cw + 4), max(1, rows) * (ch_ + 4)), (255, 255, 255))
    for i, n in enumerate(names):
        info = json.load(open(f'{P}/{n}/info.json', encoding='utf8')); o = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB'))
        sk = tuple(int(x) for x in np.median(o[150:260, 340:430].reshape(-1, 3), 0)); t = Image.new('RGB', (cw, ch_), sk)
        for L in ('core', 'shade'):
            im = Image.open(f'{P}/{n}/{L}.png'); s = min(1, (cw - 4) / im.width, (ch_ - 4) / im.height)
            if s < 1: im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
            t.paste(im, ((cw - im.width) // 2, (ch_ - im.height) // 2), im)
        sh.paste(t, ((i % cols) * (cw + 4), (i // cols) * (ch_ + 4)))
    sh.save(f'{P}/sheet_{k}.jpg', quality=90)
