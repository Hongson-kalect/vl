"""Lớp gắn xương cho nhân vật NHÌN NGANG (thu_tran_3d/xuong2.html?ngang). Số đo cho vaotran/ngang1 — đi cùng xuong2n/cau_hinh.js.
Chạy: D:/AI/thu-see-through/venv/Scripts/python tools/thu/xuong2n_lop.py [thư_mục_lớp]"""
import sys, os, json
import numpy as np, cv2
from PIL import Image

VAO = sys.argv[1] if len(sys.argv) > 1 else 'D:/AI/thu-see-through/ra_gon/tran_30/ngang1'
RA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', '..', 'thu_tran_3d', 'xuong2n')
os.makedirs(RA, exist_ok=True)
N = 1280
doc = lambda t: np.array(Image.open(f'{VAO}/{t}.png').convert('RGBA'))
goc = doc('src_img')
yy, xx = np.mgrid[0:N, 0:N]

def sach(a, nho=150):
    k, nhan, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 30).astype(np.uint8))
    giu = np.isin(nhan, [i for i in range(1, k) if st[i, 4] >= nho])
    giu = cv2.dilate(giu.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    r = a.copy(); r[~giu, 3] = 0; return r

def chi(a, dk):
    r = a.copy(); r[~dk, 3] = 0; return r

def co_gian(a, tam, k):
    """phóng quanh điểm tam (cho hai chân dài bằng nhau)"""
    M = np.float32([[k, 0, tam[0] * (1 - k)], [0, k, tam[1] * (1 - k)]])
    return cv2.warpAffine(a, M, (N, N), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))

def nan(a, hang, co_chan, k):
    """co / nở bề NGANG của chân (vuông góc trục hông - cổ chân), giữ nguyên độ dài và các khớp"""
    u = np.subtract(co_chan, hang).astype(float); u /= np.linalg.norm(u)
    A = np.outer(u, u) + k * (np.eye(2) - np.outer(u, u))
    return cv2.warpAffine(a, np.float32(np.c_[A, np.array(hang) - A @ hang]), (N, N), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))

def chan(a, ranh, trai):
    """tách một chân theo đường ranh x = ranh(y); kẻ viền mực ở mép vừa cắt"""
    b = ranh(yy)
    r = chi(a, xx < b if trai else xx > b)
    mep = (np.abs(xx - b) <= 3) & (yy > 725) & (yy < 825) & (r[..., 3] > 60) & (a[..., 3] > 60)
    r[mep, :3] = (24, 20, 18)
    return r

quan = sach(doc('legwear'))
# co_gian cho hai chân dài bằng nhau làm một chân to một chân bé (lệch ~10%) -> trả bề ngang về như ảnh gốc bằng nan()
sau_ = co_gian(chan(quan, lambda y: np.interp(y, [700, 825], [692, 645]), True), (630, 655), .949)    # chân sau
sau_ = nan(sau_, (630, 655), (360, 1120), 1 / .949)
truoc_ = co_gian(chan(quan, lambda y: np.interp(y, [700, 825], [575, 640]), False), (650, 655), 1.047)   # chân trước
truoc_ = nan(truoc_, (650, 655), (823, 1165), 1 / 1.047)
# chân gần (đè trên) đứng TRƯỚC trong thế thủ nên dùng hình chân trước của ảnh (ủng nằm phẳng), chân xa dùng hình chân sau (ủng chúc)
chan_gan, chan_xa = truoc_, sau_

# ---------- thay ủng bằng hai chiếc trong ảnh mẫu người dùng gửi (xuong2n_mau_giay.png)
MAU = np.array(Image.open(os.path.join(os.path.dirname(__file__), 'xuong2n_mau_giay.png')).convert('RGB'))
CO_NEN = (np.abs(MAU.astype(int) - np.median(MAU[:300, :150], axis=(0, 1))).max(axis=2) > 18)
z = lambda ds: np.int32([(200 + x / 3, 900 + y / 3) for x, y in ds])        # toạ độ đo trên bản phóng 3 lần
DAY = 12                                   # đẩy ủng ra trước so với khớp cổ chân (người dùng: ủng lệch sau so với ống quần)
def ung(la, A, vong, P, goc_ong, goc_ban, cat_quan, dan, lot=None, sua_quan=None):
    """la: lớp chân; A: khớp cổ chân của lớp; vong: vùng ủng trong ảnh mẫu; P: cổ chân trong ảnh mẫu (bản phóng);
    goc_ong / goc_ban: xoay cổ ủng cho xuôi ống chân / xoay bàn cho đế nằm phẳng; cat_quan: gấu quần, dưới đó bỏ ủng cũ"""
    A = (A[0] + DAY, A[1])
    if lot: lot = [(x + DAY, y) for x, y in lot]
    m = np.zeros(MAU.shape[:2], np.uint8); cv2.fillPoly(m, [z(vong)], 1); m = (m > 0) & CO_NEN
    k, nhan, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); m = nhan == 1 + np.argmax(st[1:, 4])
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0
    my, mx = np.mgrid[0:MAU.shape[0], 0:MAU.shape[1]]; zy = (my - 900) * 3; zx = (mx - 200) * 3
    P_ = np.array([200 + P[0] / 3, 900 + P[1] / 3])
    def dat(alpha, g, dan=1.0):
        c, s = np.cos(np.radians(g)), np.sin(np.radians(g)); R = 1.022 * np.array([[c, -s], [s, c]])
        R = (np.eye(2) + (dan - 1) * np.outer(u, u)) @ R
        a = np.zeros((N, N, 4), np.uint8); a[:MAU.shape[0], :MAU.shape[1], :3] = MAU; a[:MAU.shape[0], :MAU.shape[1], 3] = alpha
        return Image.fromarray(cv2.warpAffine(a, np.float32(np.c_[R, np.array(A) - R @ P_]), (N, N), flags=cv2.INTER_LINEAR))
    mo = lambda a: (np.clip(a, 0, 1) * 255).astype(np.uint8)
    cot = m & (zx > P[0] - 170) & (zx < P[0] + 190)          # cổ ủng: không dính phần mũi nhô cao
    ong = mo(cot * ((P[1] + 22 - zy) / 18)); ban = mo(m * (zy > P[1] - 75))
    u = np.array([np.cos(np.radians(goc_ong[1])), np.sin(np.radians(goc_ong[1]))])
    nen_ = np.zeros((N, N, 4), np.uint8)
    if lot:                                                            # mảng lót chỗ cổ ủng chưa chạm gấu quần (mép phải kẻ viền)
        cv2.fillPoly(nen_, [np.int32(lot)], (27, 29, 31, 255), cv2.LINE_AA)
        cv2.line(nen_, lot[-3], lot[-2], (8, 8, 9, 255), 6, cv2.LINE_AA)
    ban_ = dat(ban, goc_ban); ong_ = np.array(dat(ong, goc_ong[0], dan=dan))     # cổ ủng kéo dài dọc ống chân để chui vào gấu quần
    duoi_co = (xx - A[0]) * u[0] + (yy - A[1]) * u[1] > 2          # quanh cổ chân: không cho cổ ủng thò ra ngoài bàn (gai nhọn)
    ong_[..., 3] = np.where(duoi_co, np.minimum(ong_[..., 3], np.array(ban_)[..., 3]), ong_[..., 3])
    ra = Image.fromarray(nen_); ra.alpha_composite(ban_); ra.alpha_composite(Image.fromarray(ong_))
    quan_ = la.copy(); quan_[yy > np.interp(xx, [p[0] for p in cat_quan], [p[1] for p in cat_quan]), 3] = 0
    quan_ = sach(quan_)
    if sua_quan: quan_ = sua_quan(quan_)
    ra.alpha_composite(Image.fromarray(quan_))
    return np.array(ra)
# Chân 'cx' (hình chân sau của ảnh gốc) được vẽ ĐÈ LÊN TRÊN, tức chân gần người xem: phải to và dài hơn chân kia ~5%.
HANG_X, CO_X, TO = (630, 655), (360, 1120), 1.05          # TO đi cùng KHOP.cx trong xuong2n/cau_hinh.js
def quan_gan(a):
    """kéo gấu quần xuống ngang chân kia (396 -> 427 dọc trục chân, tính từ hông) rồi nở ống cho đủ bề ngang"""
    u = np.subtract(CO_X, HANG_X).astype(float); u /= np.linalg.norm(u)
    s = (xx - HANG_X[0]) * u[0] + (yy - HANG_X[1]) * u[1]
    lui = np.where(s > 250, (s - 250) * (1 - (396 - 250) / (427 - 250)), 0)
    a = cv2.remap(a, np.float32(xx - u[0] * lui), np.float32(yy - u[1] * lui), cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
    return nan(a, HANG_X, CO_X, 1.057)                    # 1,057 x TO = 1,11: bù chỗ hẹp 6% rồi hơn 5%
chan_gan = ung(chan_gan, (823, 1165), [(780, 140), (890, 155), (960, 152), (1130, 125), (1450, 140), (1490, 840), (800, 840)], (960, 475), (-19, 71), 13,
               [(680, 1000), (712, 1021), (740, 1048), (800, 1054), (822, 1054), (842, 1044), (862, 1016), (1000, 1000)], 1.2)
chan_xa = ung(chan_xa, (360, 1120), [(190, 140), (290, 168), (380, 242), (470, 308), (530, 320), (700, 330), (720, 890), (80, 890), (80, 500)], (310, 480), (8, 120), -14.6,
              [(280, 960), (404, 977), (428, 998), (452, 1016), (480, 1024), (540, 1028), (600, 1000)], 1.4,
              lot=[(386, 981), (404, 968), (440, 992), (481, 1017), (444, 1049), (420, 1030)], sua_quan=quan_gan)
chan_xa = co_gian(chan_xa, HANG_X, TO)

tay = sach(chi(doc('handwear'), xx < 640))      # tay gần

# tay xa: cẳng + nắm tay THẬT vẽ trong ảnh (thấy phía lòng bàn tay), xoay về dáng nghỉ của tay gần;
# bắp tay bị thân che nên mượn của tay gần
cang = sach(chi(doc('handwear'), xx >= 660))
CO_TAY_XA, CO_TAY_GAN = (812, 578), (416, 645)
M = cv2.getRotationMatrix2D(CO_TAY_XA, -63, 1.13)           # cv2: góc âm = quay theo chiều kim đồng hồ
M[:, 2] += np.subtract(CO_TAY_GAN, CO_TAY_XA)
cang = cv2.warpAffine(cang, M, (N, N), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
duoi_khuyu = cang[..., 3] > 200
cang = chi(cang, yy > 497 + (xx - 414) * .22)                 # bỏ mẩu da model vẽ thêm trên đầu bao tay
tay_xa = Image.fromarray(chi(tay, (yy < 468) | ((yy < 522) & duoi_khuyu))); tay_xa.alpha_composite(Image.fromarray(cang)); tay_xa = sach(np.array(tay_xa))

dau_mat_na = np.maximum.reduce([doc('head')[..., 3], doc('front hair')[..., 3], doc('back hair')[..., 3]])
dau_mat_na = cv2.dilate(dau_mat_na, np.ones((3, 3), np.uint8))
trang = goc[..., :3].min(axis=2) > 238
dau = goc.copy(); dau[..., 3] = np.where(trang & (doc('head')[..., 3] < 200), 0, dau_mat_na)
duoi_toc = chi(dau, (xx < 600) & (yy > 140))
dau = chi(dau, ~((xx < 592) & (yy > 152)))
dau = sach(dau); duoi_toc = sach(duoi_toc, 60)

ao = sach(doc('topwear'))
co = sach(doc('neck'))
hsv = cv2.cvtColor(goc[..., :3], cv2.COLOR_RGB2HSV)
da = (hsv[..., 0] < 25) & (hsv[..., 2] > 150) & (yy < 330)
co_tren = goc.copy(); co_tren[..., 3] = np.where(da & ~trang, co[..., 3], 0)

LOP = {'duoi_toc': duoi_toc, 'tay_xa': tay_xa, 'chan_xa': chan_xa, 'chan_gan': chan_gan, 'co': co,
       'than': chi(ao, yy < 640), 'co_tren': co_tren, 'vat': chi(ao, yy > 548), 'dau': dau, 'tay_gan': tay}
meta = {}
for ten, a in LOP.items():
    ys, xs = np.nonzero(a[..., 3] > 8)
    x0, y0, x1, y1 = max(xs.min() - 3, 0), max(ys.min() - 3, 0), min(xs.max() + 4, N), min(ys.max() + 4, N)
    Image.fromarray(a[y0:y1, x0:x1]).save(f'{RA}/{ten}.png', optimize=True)
    meta[ten] = [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]
open(f'{RA}/lop.js', 'w', encoding='utf-8').write('const LOP=' + json.dumps(meta) + ';\n')
print(meta)
