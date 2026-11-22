"""Kiểm hàm đổi màu có làm đổi màu da không: với ảnh mẫu (gồm áo hở tay/ngực), đổi sang vài màu cực đoan rồi đánh dấu ĐỎ những điểm ảnh 'giống da' ở ảnh gốc mà bị đổi màu.
Da = hue ấm (0.02-0.14), bão hòa thấp (0.03-0.32), sáng (V>0.55). Xuất outfit_lib/color_check.jpg + in số điểm ảnh da bị đổi."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t103_outfit_color as CC
D = os.path.dirname(os.path.abspath(__file__)); C = D + '/outfit_lib/cut4'
NAMES = sys.argv[1:] or ['n06__khoanh_tay__nam', 'n03__tay_buong__nam', 'n01__khoanh_tay__nam', 'g02__cam_quan__nu', 'g07__khoanh_tay__nu', 'vl01__chap_tay__nam', 'm13__cam_quan__nu', 'ds1b__tay_buong__nu', 'm05__cam_quan__nu']
COLS = ['#2e7d4f', '#2b3f8c', '#6b3fa0']


def skinlike(rgb):
    h, s, v = CC.rgb2hsv(rgb); return ((h < 0.17) | (h > 0.96)) & (s < 0.35) & (v > 0.45)


def main():
    H = 300; rows = []; tot = []
    for n in NAMES:
        p = f'{C}/{n}.png'
        if not os.path.exists(p): print('thiếu', n); continue
        im = Image.open(p).convert('RGBA'); sk = Image.open(f'{C}/{n}_skin.png'); a0 = np.asarray(im).astype(float) / 255; sl = skinlike(a0[..., :3]) & (a0[..., 3] > 0.5)
        row = []
        for c in COLS:
            r = CC.recolor_outfit(im, sk, c, tint=0.55); a1 = np.asarray(r).astype(float) / 255; ch = np.abs(a1[..., :3] - a0[..., :3]).max(-1) > 0.06
            bad = sl & ch; frac = bad.sum() / max(1, sl.sum()); tot.append(frac)
            vis = (a1[..., :3] * 255).astype(np.uint8).copy(); vis[bad] = [255, 0, 0]; v = Image.fromarray(vis); k = H / v.height; row.append(v.resize((int(v.width * k), H)))
            print(f'{n} {c}: da-giống-da {sl.sum()}px, bị đổi {bad.sum()}px ({frac:.1%})')
        rows.append(row)
    W = max(sum(i.width + 3 for i in r) for r in rows); S = Image.new('RGB', (W, len(rows) * (H + 3)), 'white')
    for ri, r in enumerate(rows):
        x = 0
        for i in r: S.paste(i, (x, ri * (H + 3))); x += i.width + 3
    S.save(D + '/outfit_lib/color_check.jpg', quality=85); print('trung bình tỉ lệ da bị đổi: %.1f%%' % (100 * np.mean(tot)))


if __name__ == '__main__': main()
