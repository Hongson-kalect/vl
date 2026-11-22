"""Cắt bỏ phần VAI của mặt base, chỉ giữ từ cổ trở lên (người dùng yêu cầu 2026-11-18). Có backup gốc ở D:/Code/Game/backup/base_pick_v2_truoc_cat_vai/ (ảnh gốc + meta.json).
Mỗi mặt (DB faces -> base_pick_v2/<mã>.png và <mã>_cut.png): giữ nguyên đầu; dưới cằm chỉ giữ CỘT CỔ (bề rộng hẹp nhất ×1.25) và cắt ngang ở cằm + CUT_K × chiều cao đầu:
 - _cut.png: alpha = 0 (mép mờ 6px);  - .png: pha về màu giấy.   Kích thước ảnh giữ nguyên (toạ độ điểm neo không đổi). Chạy lại luôn đọc từ bản backup (đổi CUT_K / chạy `restore` để khôi phục).
Chạy: python t110_cut_shoulders.py [restore]"""
import os, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
D = os.path.dirname(os.path.abspath(__file__)); IMG = D + '/base_pick_v2'; BK = os.path.abspath(D + '/../../backup/base_pick_v2_truoc_cat_vai'); FADE = 6; CUT_K = 0.18


def neck_info(alpha, chin, head_w):
    """Bề rộng cổ nhỏ nhất + trục cổ (ngay dưới cằm)."""
    m = alpha > 127; w = ndi.uniform_filter1d(m.sum(1).astype(float), 5); y0 = int(chin) + 4; y1 = min(len(w) - 1, int(chin + 0.45 * head_w)); ym = y0 + int(np.argmin(w[y0:y1]))
    xs = np.where(m[ym])[0]; return float(w[ym]), (float(xs.min() + xs.max()) / 2 if len(xs) else 384.0)


def apply(code, chin, head_top, head_w):
    src_png, src_cut = f'{BK}/{code}.png', f'{BK}/{code}_cut.png'
    a = np.asarray(Image.open(src_cut).convert('RGBA')).astype(float); H, W = a.shape[:2]; wmin, xc = neck_info(a[..., 3], chin, head_w); hh = chin - head_top
    y = int(chin + CUT_K * hh); nh = 0.5 * wmin * 1.25                                      # y cắt ngang; nửa bề rộng cột cổ giữ lại (nới 25% cho nét viền)
    yy = np.arange(H)[:, None]; xx = np.arange(W)[None, :]
    col = np.clip((nh - np.abs(xx - xc)) / 4 + 0.5, 0, 1)                                    # cột cổ (mép mờ 4px)
    below = np.clip((yy - (chin + 2)) / 4, 0, 1)                                              # 0 trên cằm (giữ nguyên đầu), 1 dưới cằm (chỉ giữ cột cổ)
    F = (1 - below) + below * col; F = F * np.clip((y - yy) / FADE, 0, 1)
    a2 = a.copy(); a2[..., 3] = a[..., 3] * F; Image.fromarray(a2.astype(np.uint8), 'RGBA').save(f'{IMG}/{code}_cut.png')
    im = np.asarray(Image.open(src_png).convert('RGB')).astype(float); corner = np.concatenate([im[:12, :12].reshape(-1, 3), im[:12, -12:].reshape(-1, 3)]); paper = np.median(corner, 0)
    out = im * F[..., None] + paper * (1 - F[..., None]); Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGB').save(f'{IMG}/{code}.png'); return y, wmin


def main():
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT f.code, f.chin, f.head_top, f.head_w FROM faces f JOIN image_assets a ON a.id=f.asset_id WHERE a.path LIKE 'base_pick_v2/%' ORDER BY f.id"); rows = cur.fetchall()
    os.makedirs(BK, exist_ok=True)
    if sys.argv[1:] == ['restore']:
        for c, _, _, _ in rows:
            for suf in ('.png', '_cut.png'): shutil.copy(f'{BK}/{c}{suf}', f'{IMG}/{c}{suf}')
        print('đã khôi phục', len(rows), 'mặt'); return
    meta = json.load(open(BK + '/meta.json')) if os.path.exists(BK + '/meta.json') else {}
    for c, chin, ht, hw in rows:
        for suf in ('.png', '_cut.png'):
            if not os.path.exists(f'{BK}/{c}{suf}'): shutil.copy(f'{IMG}/{c}{suf}', f'{BK}/{c}{suf}')      # backup bản gốc (chỉ lần đầu)
        y, wmin = apply(c, chin, ht, hw); meta[c] = {'y_cut': int(y), 'neck_min_width': round(wmin, 1), 'chin': chin}; print(c, 'cắt tại y =', y, f'(chin {chin:.0f})')
    json.dump(meta, open(BK + '/meta.json', 'w'), indent=1)


if __name__ == '__main__':
    main()
