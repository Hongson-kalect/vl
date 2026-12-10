"""Biến lớp See-through của một nhân vật toàn thân thành lớp gắn xương cho thu_tran_3d/xuong2.html.
Chạy: D:/AI/thu-see-through/venv/Scripts/python tools/thu/xuong2_lop.py [thư_mục_lớp]
Số đo (đường chia chân, trục lật) đo tay cho k16 — đổi ảnh gốc thì đo lại, cùng với KHOP trong xuong2.js."""
import sys, os, json
import numpy as np, cv2
from PIL import Image

VAO = sys.argv[1] if len(sys.argv) > 1 else 'D:/AI/thu-see-through/ra_gon/tran_30/k16'
RA = os.path.join(os.path.dirname(__file__), '..', '..', 'thu_tran_3d', 'xuong2')
os.makedirs(RA, exist_ok=True)
N = 1280
doc = lambda t: np.array(Image.open(f'{VAO}/{t}.png').convert('RGBA'))
goc = doc('src_img')
yy, xx = np.mgrid[0:N, 0:N]

def sach(a, nho=150):
    """bỏ mảnh vụn rời"""
    k, nhan, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 30).astype(np.uint8))
    giu = np.isin(nhan, [i for i in range(1, k) if st[i, 4] >= nho])
    giu = cv2.dilate(giu.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    r = a.copy(); r[~giu, 3] = 0; return r

def chi(a, dk):
    r = a.copy(); r[~dk, 3] = 0; return r

def chong(duoi, tren):
    r = Image.fromarray(duoi); r.alpha_composite(Image.fromarray(tren)); return np.array(r)

def lat(a, truc):
    """lật ngang quanh cột x = truc"""
    M = np.float32([[-1, 0, 2 * truc], [0, 1, 0]])
    return cv2.warpAffine(a, M, (N, N), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))

tay = sach(doc('handwear'))
tay_gan = lat(chi(tay, xx < 640), 545)          # tay cầm kiếm: lật quanh vai cho chĩa về trước (ngón cái đúng phía)
tay_xa = chi(tay, xx >= 640)

quan = sach(doc('legwear'))
giay = sach(doc('footwear'))
chan_gan = chong(chi(quan, (xx < 668) | ((yy < 765) & (xx < 705))), lat(chi(giay, xx < 640), 448))   # lật ủng sau cho mũi chĩa tới
chan_xa = chong(chi(quan, (xx >= 668) | ((yy < 765) & (xx >= 625))), chi(giay, xx >= 640))

toc_sau = doc('back hair'); toc_sau[243:, :, 3] = 0       # bỏ mảng áo xám model vẽ lẫn vào lớp tóc sau
dau_mat_na = np.maximum.reduce([doc('head')[..., 3], doc('front hair')[..., 3], toc_sau[..., 3]])
dau_mat_na = cv2.dilate(dau_mat_na, np.ones((3, 3), np.uint8))
trang = (goc[..., :3].min(axis=2) > 238)                 # nền trắng của ảnh gốc
dau = goc.copy(); dau[..., 3] = np.where(trang & (doc('head')[..., 3] < 200), 0, dau_mat_na)
vung_duoi = (xx < 600) & (yy > 128)
duoi_toc = chi(dau, vung_duoi)
dau = chi(dau, ~((xx < 592) & (yy > 140)))

than = sach(doc('topwear'))
co = sach(doc('neck'))
hsv = cv2.cvtColor(goc[..., :3], cv2.COLOR_RGB2HSV)
da = (hsv[..., 0] < 25) & (hsv[..., 2] > 150) & (yy < 330)      # phần cổ nhìn thấy: lấy điểm gốc, đè lên cổ áo
co_tren = goc.copy(); co_tren[..., 3] = np.where(da & ~trang, co[..., 3], 0)
vat = sach(doc('bottomwear'))

LOP = {'duoi_toc': duoi_toc, 'tay_xa': tay_xa, 'chan_xa': chan_xa, 'chan_gan': chan_gan, 'co': co,
       'than': than, 'co_tren': co_tren, 'vat': vat, 'dau': dau, 'tay_gan': tay_gan}
meta = {}
for ten, a in LOP.items():
    ys, xs = np.nonzero(a[..., 3] > 8)
    x0, y0, x1, y1 = max(xs.min() - 3, 0), max(ys.min() - 3, 0), min(xs.max() + 4, N), min(ys.max() + 4, N)
    Image.fromarray(a[y0:y1, x0:x1]).save(f'{RA}/{ten}.png', optimize=True)
    meta[ten] = [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]
open(f'{RA}/lop.js', 'w', encoding='utf-8').write('const LOP=' + json.dumps(meta) + ';\n')
print(meta)
