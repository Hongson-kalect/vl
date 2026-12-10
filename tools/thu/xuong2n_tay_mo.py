# Lớp tay xa có bàn tay MỞ (tay_xa_mo) cho xuong2n, dùng ảnh người dùng gửi (2026-12-07): xuong2n_ban_tay_nguoi_dung.webp
# (nằm ngang, ngón chĩa trái, lòng tay úp xuống, cổ tay áo bên phải). Chạy sau xuong2n_lop.py.
import json, re, shutil
import numpy as np, cv2
from PIL import Image
G = 'D:/Code/Game/'; D = G + 'thu_tran_3d/xuong2n/'
LOP = json.loads(re.search(r'\{.*\}', open(D + 'lop.js', encoding='utf-8').read(), re.S).group(0))
x, y, w, h = LOP['tay_xa']
khung = np.zeros((1280, 1280, 4), np.uint8); khung[y:y+h, x:x+w] = np.array(Image.open(D + 'tay_xa.png').convert('RGBA'))
khung[642:] = 0                                        # bỏ nắm đấm cũ

# 1) tách bàn tay khỏi nền kem và tay áo
a = np.array(Image.open(G + 'tools/thu/xuong2n_ban_tay_nguoi_dung.webp').convert('RGB'))[:, :668]
gan_nen = (np.abs(a.astype(int) - np.median(a[:200], axis=(0, 1))).max(axis=2) < 13).astype(np.uint8)
_, nhan = cv2.connectedComponents(gan_nen, connectivity=4)
alpha = np.where((nhan == nhan[0, 0]) & (gan_nen > 0), 0, 255).astype(np.uint8)
alpha[:620] = 0; alpha[900:] = 0
alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
# da cùng tông với da nhân vật; thêm viền cho dày bằng các lớp khác
da = np.median(a[(alpha > 0) & (a[..., 0] > 190)], axis=0)
anh = a.astype(float); sang = a[..., 0] > 150
anh[sang] = np.clip(anh[sang] * (np.array([251, 229, 204]) / da), 0, 255)
to_ = cv2.dilate(alpha, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
tay = np.dstack([anh, to_]).astype(np.uint8); tay[(to_ > 0) & (alpha == 0), :3] = (24, 18, 16)

# 2) đặt vào khung 1280 ở dáng nghỉ: ngón chĩa xuôi cẳng tay, lòng tay quay về phía sau (lên thế đỡ là quay ra lưỡi kiếm)
K = 3; P = np.array([662.0, 753.0]); CO = np.array([418.0, 636.0]); TY_LE = .18       # đơn vị khung / điểm ảnh gốc
u = np.array([416 - 450, 645 - 462], float); u /= np.linalg.norm(u)                    # trục cẳng tay: khuỷu -> cổ tay
L = np.column_stack([-u, [-u[1], u[0]]])               # ảnh trái -> xuôi cẳng tay; ảnh xuống -> vuông góc, về phía trái
M = np.linalg.inv(L * TY_LE * K); t = P - M @ (CO * K)
hinh = Image.fromarray(tay).transform((1280 * K,) * 2, Image.AFFINE, (M[0,0], M[0,1], t[0], M[1,0], M[1,1], t[1]), Image.BICUBIC)
ra = hinh.resize((1280, 1280), Image.LANCZOS); ra.alpha_composite(Image.fromarray(khung))     # tay áo đè lên cổ tay

hop = ra.getbbox(); cat = ra.crop(hop)
cat.save(D + 'tay_xa_mo.png'); shutil.copy(D + 'tay_xa_mo.png', G + 'thu_tran_3d/xuong2n_b/tay_xa_mo.png')
o = [hop[0], hop[1], hop[2] - hop[0], hop[3] - hop[1]]
s = open(D + 'lop.js', encoding='utf-8').read()
moi = '"tay_xa_mo": ' + json.dumps(o) + ', '
if '"tay_xa_mo"' in s: s = re.sub(r'"tay_xa_mo": \[[^\]]*\], ', moi, s)
else: s = s.replace('"tay_xa": [', moi + '"tay_xa": [', 1)
open(D + 'lop.js', 'w', encoding='utf-8').write(s)
print('tay_xa_mo', o)
