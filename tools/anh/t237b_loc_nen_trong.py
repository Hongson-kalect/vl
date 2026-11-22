"""t237b: LỌC TỰ ĐỘNG ảnh nền bên trong (nen_trong): ảnh có DẤU ẤN/CHỮ KÝ ở rìa (t236.vung_dau_an) hoặc có DẢI GIẤY TRẮNG TRỐNG lớn (khung lệch) -> vẽ lại bằng seed khác (tối đa 3 lần/ảnh), cập nhật thumb.
Chạy sau t237: python t237b_loc_nen_trong.py   (lặp lại được; in danh sách ảnh còn lỗi)"""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t236_xuat_nen_demo as X, t237_nen_trong as N


def hong_trong(im):
    """Dải giấy trắng gần như phẳng chiếm >=18% chiều cao ở đáy (khung/letterbox) -> True."""
    a = np.asarray(im.convert('L')).astype(float) / 255; H = a.shape[0]
    for frac in (0.18, 0.12):
        r = a[int(H * (1 - frac)):];
        if r.mean() > 0.90 and r.std() < 0.014: return True
    return False


def loi(fn):
    im = Image.open(fn).convert('RGB'); ly = []
    if X.vung_dau_an(im): ly.append('dau_an')
    if hong_trong(im): ly.append('dai_trong')
    return ly


def main():
    con = []; sua = 0
    for i, (k, mt) in enumerate(N.S.items()):
        for v in range(3):
            fn = f'{N.OUT}/{k}_{"abc"[v]}.png'
            if not os.path.exists(fn): continue
            for lan in range(3):
                ly = loi(fn)
                if not ly: break
                comfy.gen(N.STY + mt + '.', 1344, 768, seed=21000 + i * 5 + v + 1000 * (lan + 1), steps=8).save(fn); sua += 1; print('vẽ lại', os.path.basename(fn), ly, flush=True)
            ly = loi(fn)
            im = Image.open(fn).convert('RGB'); im.thumbnail((480, 270)); im.save(f'{N.OUT}/thumb/{k}_{"abc"[v]}.webp', quality=82)
            if ly: con.append((os.path.basename(fn), ly))
    print('đã vẽ lại', sua, '| còn lỗi', len(con), con)


if __name__ == '__main__': main()
