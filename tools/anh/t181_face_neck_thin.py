"""KHÔNG DÙNG: đã có mặt gầy vẽ mới (t242). Giữ làm công cụ nắn cổ bằng hình học.
Nắn CỔ THON cho mặt base (dùng với trang phục dáng gầy): bóp ngang vùng cổ dưới hàm về phía trục cổ (cx), giữ nguyên lòng mặt.
Lòng mặt được bảo vệ bằng hình elip (tâm cx, giữa đỉnh đầu và cằm). Hệ số bóp tăng dần từ 1 (ở y0) tới K (ở y0 + RAMP).
  python tools/anh/t181_face_neck_thin.py test <mã mặt> [K]   -> tools/anh/out/neck_thin_<mã>.jpg (gốc | nắn)
"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t47_hair_db as DB

D = os.path.dirname(os.path.abspath(__file__))
PAD = 10          # px nới elip bảo vệ để giữ nguyên nét viền hàm/cằm


def face(code):
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("select f.head_top, f.chin, f.cx, f.head_w, a.path from faces f join image_assets a on a.id=f.asset_id where f.code=%s", (code,))
        return cur.fetchone()


def protect(rgb, top, chin, cx, ex=0.70, y0f=0.72):
    """Vùng giữ nguyên: elip lòng mặt (nới PAD); ở các hàng trên cằm chỉ giữ tới hết NÉT VIỀN HÀM (quét từ trục ra, gặp nét đậm thì giữ tới cuối nét),
    phần ngoài nét hàm là cổ cũ -> bị bóp/xoá (khỏi sót mẩu nét cổ ở góc hàm)."""
    H, W = rgb.shape[:2]; L = chin - top; cy = (top + chin) / 2; a = ex * L / 2 + PAD; b = L / 2 + PAD
    lum = rgb[..., :3].mean(-1); M = np.zeros((H, W), bool); xs = np.arange(W); c = int(round(cx))
    for y in range(int(top + y0f * L), H):
        dy = (y - cy) / b
        if dy >= 1: continue
        ins = np.abs(xs - cx) < a * np.sqrt(1 - dy * dy); M[y] = ins
        if y > chin: continue
        for step in (1, -1):
            x = c; lim = W - 1 if step > 0 else 0; seen = False
            while x != lim and ins[x]:
                if lum[y, x] < 110: seen = True
                elif seen: break                     # hết nét viền hàm -> dừng (bóng xám ngoài hàm là cổ cũ)
                x += step
            if seen:
                if step > 0: M[y, x + 1:] = False
                else: M[y, :max(0, x)] = False
    # làm mượt mép trái/phải theo hàng (median 9 hàng) để bỏ vạch lẻ ở các hàng dò hỏng
    from scipy.ndimage import median_filter
    rows = [y for y in range(H) if M[y].any()]
    if rows:
        l = np.array([np.argmax(M[y]) for y in rows], float); r = np.array([W - 1 - np.argmax(M[y][::-1]) for y in rows], float)
        l2 = median_filter(l, 9, mode='nearest'); r2 = median_filter(r, 9, mode='nearest')
        for i, y in enumerate(rows):
            M[y] = False; M[y, int(max(l[i], l2[i])):int(min(r[i], r2[i])) + 1] = True
    return M


def warp(arr, top, chin, cx, K, prot, y0f=0.72, ramp=0.16):
    """arr HxWxC; trả ảnh đã bóp cổ; prot = mặt nạ vùng giữ nguyên (protect). y0f: y0 theo tỉ lệ từ đỉnh đầu tới cằm."""
    H, W = arr.shape[:2]; L = chin - top
    y0 = top + y0f * L; r = ramp * L
    out = arr.copy(); xs = np.arange(W)
    for y in range(int(y0), H):
        k = 1 - (1 - K) * min(1, (y - y0) / r)
        src = cx + (xs - cx) / k
        inside = prot[y]
        x0 = np.clip(np.floor(src).astype(int), 0, W - 2); t = np.clip(src - x0, 0, 1)[:, None]
        row = arr[y, x0] * (1 - t) + arr[y, x0 + 1] * t
        ok = (src >= 0) & (src < W - 1)
        if arr.shape[2] == 4: row[~ok] = 0
        else: row[~ok] = arr[y, 0]
        out[y, ~inside] = row[~inside]
    return out


def main():
    mode, code = sys.argv[1], sys.argv[2]; K = float(sys.argv[3]) if len(sys.argv) > 3 else 0.62
    top, chin, cx, hw, path = face(code)
    rgb = np.asarray(Image.open(os.path.join(D, path)).convert('RGB')).astype(float)
    cut = np.asarray(Image.open(os.path.join(D, path.replace('.png', '_cut.png'))).convert('RGBA')).astype(float)
    pm = protect(rgb, top, chin, cx); r2 = warp(rgb, top, chin, cx, K, pm); c2 = warp(cut, top, chin, cx, K, pm)
    if mode == 'test':
        bg = (80, 160, 80)
        def on_bg(c):
            im = Image.fromarray(c.astype(np.uint8), 'RGBA'); b = Image.new('RGBA', im.size, bg + (255,)); b.alpha_composite(im); return b.convert('RGB')
        s = Image.new('RGB', (rgb.shape[1] * 2, rgb.shape[0]), 'white'); s.paste(on_bg(cut), (0, 0)); s.paste(on_bg(c2), (rgb.shape[1], 0))
        s = s.crop((150, 40, rgb.shape[1] * 2 - 150, rgb.shape[0])); s.save(os.path.join(D, 'out', f'neck_thin_{code}.jpg'), quality=88); print('ok')


if __name__ == '__main__':
    main()
