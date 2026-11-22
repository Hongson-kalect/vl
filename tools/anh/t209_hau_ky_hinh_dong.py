"""t209: hậu kỳ hình hành động: tách nền (cả bóng đất), cắt theo bbox, tìm điểm neo đầu từ mắt đỏ, vẽ lớp TÓC SAU (bun / xoa / khong) căn theo neo,
đổi màu mắt, ghép xem thử. Ra figure_lib/hinh_dong/xu_ly/<tên>.png + neo.json + so_sanh_toc.jpg.
Chạy: python t209_hau_ky_hinh_dong.py [mẫu tên file...]"""
import os, sys, json, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import binary_opening, binary_closing, gaussian_filter, label
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t206_ve_hinh_hanh_dong as V

D = os.path.dirname(os.path.abspath(__file__)); SRC = V.OUT; DST = SRC + '/xu_ly'; os.makedirs(DST, exist_ok=True)


def tach(raw):
    """nền hồng + bóng đất (hồng tối hơn) -> trong suốt: khoảng cách sắc/độ bão hoà tới màu nền lấy mẫu ở 4 góc."""
    a = np.asarray(raw.convert('RGB')).astype(float) / 255
    corners = np.array([a[:20, :20], a[:20, -20:], a[-20:, :20], a[-20:, -20:]]).reshape(-1, 3); bgc = np.median(corners, 0)
    h, s, v = V.hsv(a); hb = V.hsv(bgc[None, None, :])[0][0, 0]
    dh = np.minimum(abs(h - hb), 1 - abs(h - hb))
    nen = (dh < 0.06) & (s > 0.35) & (v > 0.25)                     # cả bóng đất (v thấp hơn) vẫn cùng sắc hồng
    fg = ~nen; fg = binary_opening(fg, iterations=1)
    lab, n = label(fg)
    if n > 1:
        sz = np.bincount(lab.ravel())[1:]; fg = lab == (1 + sz.argmax())                       # giữ mảng lớn nhất = nhân vật
    al = gaussian_filter(fg.astype(float), 0.7)
    return np.dstack([a, al])


def neo_dau(rgba):
    a = rgba; h, s, v = V.hsv(a[..., :3]); al = a[..., 3] > 0.5
    mat = al & ((h < 0.03) | (h > 0.97)) & (s > 0.6) & (v > 0.5)
    lab, n = label(binary_closing(mat, iterations=2))
    if n == 0: return None
    ys, xs = np.nonzero(lab == (1 + np.bincount(lab.ravel())[1:].argmax())) if n == 1 else np.nonzero(mat)
    ey, ex = float(np.mean(ys)), float(np.mean(xs))
    col = np.nonzero(al[:, int(ex) - 30:int(ex) + 30].any(1))[0]; top = float(col.min()) if len(col) else ey - 80
    r = max(20.0, (ey - top) * 0.8)                                                     # nửa chiều cao đầu ≈ (từ mắt tới đỉnh) * 0.8 ... lấy làm bán kính tham chiếu
    ang = 0.0
    if len(xs) > 8:
        c = np.cov(np.vstack([xs, ys]))
        if c[0, 0] > c[1, 1] * 2: ang = float(np.degrees(0.5 * np.arctan2(2 * c[0, 1], c[0, 0] - c[1, 1])))
    return dict(mat=[round(ex, 1), round(ey, 1)], dinh=round(top, 1), r=round(r, 1), goc=round(ang, 1))


HAIR = (28, 24, 26, 255)


def toc_sau(size, neo, kieu, huong=-1, hex_toc=None):
    """lớp tóc nằm SAU thân. huong=-1: người quay mặt sang phải nên gáy ở bên trái. Hình vẽ sẵn bằng hình bầu dục/cánh cung nét mực."""
    if kieu == 'khong' or not neo: return Image.new('RGBA', size, (0, 0, 0, 0))
    S = 3; W, Hh = size[0] * S, size[1] * S; im = Image.new('RGBA', (W, Hh), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    ex, ey = neo['mat'][0] * S, neo['mat'][1] * S; r = neo['r'] * S; col = HAIR if not hex_toc else tuple(int(hex_toc[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
    cx = ex + huong * r * 0.55; top = neo['dinh'] * S
    hy = (top + ey) / 2                                                                  # tâm đầu theo chiều dọc
    if kieu == 'bun':
        bx, by, br = cx + huong * r * 0.1, top + r * 0.12, r * 0.4                       # búi dính vào đỉnh đầu, lệch ra sau
        d.ellipse([bx - br, by - br, bx + br, by + br], fill=col)
    else:
        n = 14; L = r * 3.6; w0 = r * 0.85; left = []; right = []
        for i in range(n + 1):
            t = i / n; yy = hy + t * L; sway = huong * r * 0.35 * np.sin(t * 2.2); w = w0 * (1 - t) ** 0.7 * (1 + 0.15 * np.sin(t * 9)) + r * 0.04
            xc = cx + huong * r * 0.25 + sway; left.append((xc - w, yy)); right.append((xc + w, yy))
        d.polygon(left + right[::-1], fill=col); d.ellipse([cx - r * 0.95, top + r * 0.05, cx + r * 0.75, ey + r * 0.6], fill=col)
    return im.resize(size, Image.LANCZOS)


def doi_mat(rgba, hex_mat):
    a = rgba.copy(); h, s, v = V.hsv(a[..., :3]); m = (a[..., 3] > 0.3) & ((h < 0.03) | (h > 0.97)) & (s > 0.6) & (v > 0.5)
    t = np.array([int(hex_mat[i:i + 2], 16) for i in (1, 3, 5)]) / 255; a[..., :3][m] = t * np.clip(v[m] / 0.9, 0.5, 1.1)[:, None]; return np.clip(a, 0, 1)


def ghep(rgba, neo, kieu, hex_mat=None, hex_toc=None):
    r = doi_mat(rgba, hex_mat) if hex_mat else rgba
    body = Image.fromarray((r * 255 + .5).astype(np.uint8), 'RGBA'); out = Image.new('RGBA', body.size, (0, 0, 0, 0))
    out.alpha_composite(toc_sau(body.size, neo, kieu, hex_toc=hex_toc)); out.alpha_composite(body); return out


def main(mau):
    neos = json.load(open(DST + '/neo.json', encoding='utf8')) if os.path.exists(DST + '/neo.json') else {}
    fs = sorted(glob.glob(SRC + '/*_[0-9]*.png')); fs = [f for f in fs if os.path.basename(f).count('_') >= 3 and 'toc_' not in os.path.basename(f)]
    if mau: fs = [f for f in fs if any(m in os.path.basename(f) for m in mau)]
    for f in fs:
        n = os.path.basename(f)[:-4]; rgba = tach(Image.open(f)); bb = Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA').getbbox()
        pad = 90; x0 = max(0, bb[0] - pad); y0 = max(0, bb[1] - pad); x1 = min(rgba.shape[1], bb[2] + pad); y1 = min(rgba.shape[0], bb[3] + 10)
        c = rgba[y0:y1, x0:x1]; neo = neo_dau(c); neos[n] = neo
        Image.fromarray((c * 255 + .5).astype(np.uint8), 'RGBA').save(f'{DST}/{n}.png')
    json.dump(neos, open(DST + '/neo.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
    # so sánh: hàng = 3 hình, cột = khong / bun / xoa / mắt xanh+tóc nâu
    mm = [n for n in neos if neos[n] and n.startswith('kiem_nam')][:5]
    if mm:
        H = 420; rows = []
        for n in mm:
            c = np.asarray(Image.open(f'{DST}/{n}.png')).astype(float) / 255; row = []
            for kk, hm, ht in (('khong', None, None), ('bun', None, None), ('xoa', None, None), ('xoa', '#2fa8d8', '#6b4a2a')):
                im = ghep(c, neos[n], kk, hm, ht); k = H / im.height; im = im.resize((int(im.width * k), H), Image.LANCZOS)
                bg = Image.new('RGBA', im.size, (232, 224, 206, 255)); bg.alpha_composite(im); row.append(bg.convert('RGB'))
            rows.append(row)
        W = max(sum(i.width for i in r) for r in rows); sh = Image.new('RGB', (W, H * len(rows)), (232, 224, 206))
        for j, r in enumerate(rows):
            x = 0
            for i in r: sh.paste(i, (x, j * H)); x += i.width
        sh.save(DST + '/so_sanh_toc.jpg', quality=88); print('so sánh ->', DST + '/so_sanh_toc.jpg')
    print('xử lý', len(fs), 'ảnh; không tìm thấy mắt:', [n for n, v in neos.items() if not v])


if __name__ == '__main__': main(sys.argv[1:])
