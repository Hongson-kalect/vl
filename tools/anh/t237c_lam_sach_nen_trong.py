"""t237c: LÀM SẠCH dấu ấn/chữ ký còn sót ở ảnh nen_trong bằng cách tô lại màu giấy NGAY TRÊN FILE (bản gốc lưu ở nen_trong/goc/), gộp các cụm gần nhau để xoá cả hàng chữ.
Chạy: python t237c_lam_sach_nen_trong.py   (lặp lại được; ảnh đã sạch bỏ qua)"""
import os, sys, shutil
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t236_xuat_nen_demo as X, t237_nen_trong as N


def gop(boxes, d=150):
    boxes = [list(b) for b in boxes]; ok = True
    while ok:
        ok = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i], boxes[j]
                if a[0] - d <= b[2] and b[0] - d <= a[2] and a[1] - d <= b[3] and b[1] - d <= a[3]:
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]; boxes.pop(j); ok = True; break
            if ok: break
    return [tuple(b) for b in boxes]


def main():
    os.makedirs(N.OUT + '/goc', exist_ok=True); n = 0; con = []
    for k in N.S:
        for v in 'abc':
            fn = f'{N.OUT}/{k}_{v}.png'
            if not os.path.exists(fn): continue
            im = Image.open(fn).convert('RGB'); bx = X.vung_dau_an(im)
            for lan in range(2):
                if not bx: break
                if not os.path.exists(f'{N.OUT}/goc/{k}_{v}.png'): shutil.copy(fn, f'{N.OUT}/goc/{k}_{v}.png')
                H, W = im.height, im.width
                bx = [(max(0, a - 12), max(0, b - 12), min(W, c + 12), min(H, d + 12)) for a, b, c, d in gop(bx)]
                im = X.to_lai(im, bx); bx = X.vung_dau_an(im)
            if n_sua := (os.path.exists(f'{N.OUT}/goc/{k}_{v}.png')):
                im.save(fn); n += 1; t = im.copy(); t.thumbnail((480, 270)); t.save(f'{N.OUT}/thumb/{k}_{v}.webp', quality=82)
            if bx: con.append(f'{k}_{v}')
    print('đã làm sạch', n, 'ảnh | còn nghi ngờ', len(con), con)


if __name__ == '__main__': main()
