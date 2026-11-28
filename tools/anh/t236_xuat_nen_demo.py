"""t236: LÀM SẠCH DẤU ẤN/CHỮ KÝ ở rìa ảnh nền lớn rồi XUẤT cho demo (webp 1280x720) -> demo/anh_nen/<nut|thelucl|trong>/<khoá>.webp + demo/anh_nen/index.js (window.NEN).
Giữ nguyên người vẽ trong ảnh (người dùng muốn giữ). Dấu ấn: cụm đỏ nhỏ nằm trên giấy trống gần rìa; chữ ký: cụm nét mực nhỏ trên giấy trống gần rìa -> tô lại bằng màu giấy xung quanh (làm mờ viền).
Chạy: python t236_xuat_nen_demo.py [--bao-cao]   (--bao-cao: chỉ in số vùng phát hiện + tạo nen_lon/ve_sach_kiem.jpg, không xuất)"""
import os, sys, json
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; SRC = L + '/nen_lon'
DST = os.path.abspath(HERE + '/../../demo/anh_nen')


def hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn + 1e-6; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
    return h, d / (mx + 1e-6), mx


def vung_dau_an(im):
    """Trả về danh sách hộp (x0, y0, x1, y1) cần tô lại."""
    a = np.asarray(im.convert('RGB')).astype(float) / 255; H, W = a.shape[:2]; h, s, v = hsv(a)
    giay = (s < 0.16) & (v > 0.80)                                           # giấy trống
    mx_, my_ = int(W * 0.18), int(H * 0.18)
    band = np.zeros((H, W), bool); band[:, :mx_] = True; band[:, -mx_:] = True; band[:my_] = True; band[-my_:] = True
    seal = ((h < 0.035) | (h > 0.95)) & (s > 0.40) & (v > 0.30) & (v < 0.95)
    ink = (v < 0.55) & (s < 0.55)
    # bỏ các đường khung viền mảnh (dài, mỏng) để chữ ký không dính vào khung và bị coi là quá lớn
    lab0, n0 = ndi.label(ink & band, structure=np.ones((3, 3)))
    for sl in ndi.find_objects(lab0):
        hh0, ww0 = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if (ww0 > 300 and hh0 < 22) or (hh0 > 300 and ww0 < 22): ink[sl] = False
    boxes = []
    for mask, dil, tien in ((seal, 5, 'seal'), (ink, 16, 'text')):
        lab, n = ndi.label(ndi.binary_dilation(mask & band, iterations=dil))
        for i, sl in enumerate(ndi.find_objects(lab), 1):
            y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop; w, hh = x1 - x0, y1 - y0
            if w > 320 or hh > 380 or w < 8 or hh < 8: continue
            # cụm phải nằm gọn trong dải rìa (không chạm vào cảnh chính)
            ex = band[max(0, y0 - 2):y1 + 2, max(0, x0 - 2):x1 + 2]
            if not ex.all(): continue
            pad = 36; ya, yb, xa, xb = max(0, y0 - pad), min(H, y1 + pad), max(0, x0 - pad), min(W, x1 + pad)
            ring = np.ones((yb - ya, xb - xa), bool); ring[y0 - ya:y1 - ya, x0 - xa:x1 - xa] = False
            if giay[ya:yb, xa:xb][ring].mean() < 0.62: continue              # xung quanh phải là giấy trống
            area = mask[y0:y1, x0:x1].sum()
            if tien == 'seal' and not (60 <= area <= 6000): continue
            if tien == 'text' and area < 40: continue
            boxes.append((max(0, x0 - 10), max(0, y0 - 10), min(W, x1 + 10), min(H, y1 + 10)))
    return boxes


def to_lai(im, boxes):
    if not boxes: return im
    a = np.asarray(im.convert('RGB')).astype(float); H, W = a.shape[:2]; out = a.copy()
    for x0, y0, x1, y1 in boxes:
        pad = 40; ya, yb, xa, xb = max(0, y0 - pad), min(H, y1 + pad), max(0, x0 - pad), min(W, x1 + pad)
        ring = np.ones((yb - ya, xb - xa), bool); ring[y0 - ya:y1 - ya, x0 - xa:x1 - xa] = False
        reg = a[ya:yb, xa:xb]; _, s, v = hsv(reg / 255); ok = ring & (s < 0.16) & (v > 0.8)
        col = np.median(reg[ok], 0) if ok.sum() > 50 else np.array([239, 232, 216.])
        m = np.zeros((H, W)); m[y0:y1, x0:x1] = 1; m = ndi.gaussian_filter(m, 4); m = np.clip(m * 1.6, 0, 1)
        noise = ndi.gaussian_filter(np.random.RandomState(7).randn(H, W), 2.5)[..., None] * 2.5
        out = out * (1 - m[..., None]) + (col[None, None, :] + noise) * m[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def main(bao_cao):
    tong = 0; coBox = []; index = {}
    for tab in ('nut', 'thelucl', 'trong'):
        index[tab] = []
        if tab == 'trong':        # ảnh nền bên trong vẽ từ mô tả (t237): theo lựa chọn 'nentrong:<id>' (chưa chọn thì dùng a)
            ck = json.load(open(L + '/chon_anh.json', encoding='utf-8')) if os.path.exists(L + '/chon_anh.json') else {}
            nt = L + '/nen_trong'; ds = sorted({f.rsplit('_', 1)[0] for f in os.listdir(nt) if f.endswith('.png')}) if os.path.isdir(nt) else []
            nguon = [(k, f'{nt}/{k}_{ck.get("nentrong:" + k, "a")}.png') for k in ds]
        else:
            ck = json.load(open(L + '/chon_anh.json', encoding='utf-8')) if os.path.exists(L + '/chon_anh.json') else {}
            nguon = []
            for f in sorted(os.listdir(f'{SRC}/{tab}')):
                if not f.endswith('.png'): continue
                k = f[:-4]; c = ck.get(('nennut:' if tab == 'nut' else 'nenthelucl:') + k, 'a'); bt = f'{SRC}/{tab}/bien_the/{k}_{c}.png'
                nguon.append((k, bt if c != 'a' and os.path.exists(bt) else f'{SRC}/{tab}/{f}'))
        for k, path in nguon:
            if not os.path.exists(path): continue
            im = Image.open(path).convert('RGB')
            tai = '/bien_the/' in path.replace(chr(92), '/')       # biến thể người dùng tải lên: không làm sạch dấu ấn/chữ ký
            bx = [] if tai else vung_dau_an(im)
            if tai: print('dùng biến thể tải lên:', tab, k, os.path.basename(path))
            if bx: tong += len(bx); coBox.append((tab, k, im, bx))
            if not bao_cao:
                out = to_lai(im, bx).resize((1280, 720), Image.LANCZOS); os.makedirs(f'{DST}/{tab}', exist_ok=True); out.save(f'{DST}/{tab}/{k}.webp', quality=82)
            index[tab].append(k)
    print('ảnh có vùng dấu ấn/chữ ký:', len(coBox), '| tổng vùng:', tong)
    if coBox:
        W, H = 448, 252; cols = 4; rows = (min(len(coBox), 24) + cols - 1) // cols; sh = Image.new('RGB', (cols * W * 2 // 2, rows * H * 2 // 2 * 1), (255, 255, 255))
        sh = Image.new('RGB', (cols * W, rows * H), (255, 255, 255)); d = ImageDraw.Draw(sh)
        for i, (tab, k, im, bx) in enumerate(coBox[:24]):
            c = im.copy(); dr = ImageDraw.Draw(c)
            for b in bx: dr.rectangle(b, outline=(0, 160, 255), width=6)
            sh.paste(c.resize((W, H)), ((i % cols) * W, (i // cols) * H)); d.text(((i % cols) * W + 3, (i // cols) * H + 2), f'{tab}/{k}', fill=(255, 0, 0))
        sh.save(SRC + '/ve_sach_kiem.jpg', quality=82)
    if not bao_cao:
        open(DST + '/index.js', 'w', encoding='utf-8').write('window.NEN = ' + json.dumps(index, ensure_ascii=False) + ';\n'); print('đã xuất', sum(len(v) for v in index.values()), 'ảnh ->', DST)


if __name__ == '__main__': main('--bao-cao' in sys.argv)
