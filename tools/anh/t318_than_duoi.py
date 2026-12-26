"""t318: lấy lại phần thân DƯỚI (bụng tới gối) cho bộ ghép chân dung, để hiện cả người ở người đứng quầy và trang chi tiết.
Ảnh gốc (*_li.png) vẽ tới gối; chuan_khung.py phóng to theo mặt nên cắt ở hông, t315 cắt tiếp lên ngực. Ở đây: khớp ảnh gốc vào khung lớp
(ORB + biến đổi affine, vì có người được kéo dáng), lấy lớp áo làm phần trên, ảnh gốc làm phần dưới, chỉnh màu theo dải chồng nhau.
Ra: demo/chan_dung2/<giới>/duoi/<mã>.webp, rộng 822, bắt đầu ở y = Y0 của khung 822x720 (demo/ghep2.js đặt đúng chỗ đó rồi vẽ lớp trên đè lên).
Chạy: D:\\AI\\thu-see-through\\venv\\Scripts\\python tools/anh/t318_than_duoi.py [mã ...]"""
import os, sys, json, cv2, numpy as np
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
T = {'__file__': H + '/t313_net_truyen_lop.py', '__name__': 't313'}; exec(open(T['__file__'], encoding='utf-8').read(), T)
tong, HOP, G = T['tong'], T['HOP'], T['G']
ST = 'D:/AI/thu-see-through'
RA = H + '/../../demo/chan_dung2'
Y0 = 660                                          # phải trùng ghep2.js
X_TRAI, Y_TREN = (HOP[0] + HOP[2]) // 2 - 498, HOP[1]
K = np.float32([[822 / 996, 0, -X_TRAI * 822 / 996], [0, 720 / (HOP[3] - HOP[1]), -Y_TREN * 720 / (HOP[3] - HOP[1])], [0, 0, 1]])   # khung lớp 1280 -> khung web
CAO = 1900                                        # khung tạm đủ chứa tới gối


def doc(p):
    return np.array(Image.open(p).convert('RGB'))


def khop(a, b):
    """affine đưa ảnh a sang toạ độ ảnh b; trả (ma trận 3x3, số điểm khớp)"""
    orb = cv2.ORB_create(5000)
    ka, da = orb.detectAndCompute(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY), None)
    kb, db = orb.detectAndCompute(cv2.cvtColor(b, cv2.COLOR_RGB2GRAY), None)
    m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(da, db)
    pa, pb = np.float32([ka[x.queryIdx].pt for x in m]), np.float32([kb[x.trainIdx].pt for x in m])
    M, ok = cv2.estimateAffine2D(pa, pb, ransacReprojThreshold=3, maxIters=20000)
    return np.vstack([M, [0, 0, 1]]), int(ok.sum())


def tach_trang(a):
    """nền trắng -> trong suốt: phần trắng dính mép, và các kẽ trắng tinh khép kín (giữa tay và thân)"""
    trang = (a.min(axis=2) > 238).astype(np.uint8)
    n, nhan, st, _ = cv2.connectedComponentsWithStats(trang, 4)
    cao, rong = trang.shape
    bo = np.zeros(trang.shape, bool)
    for i in range(1, n):
        x, y, w, h, s = st[i]
        vung = nhan == i
        if x == 0 or y == 0 or x + w == rong or y + h == cao or (s > 250 and a[vung].min(axis=1).mean() > 251):
            bo |= vung
    alpha = Image.fromarray(np.where(bo, 0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6))
    return np.dstack([a, np.array(alpha)])


def vien(im):
    """một nét mực quanh người, như ghep2.vien"""
    bong = Image.new('RGBA', im.size, (29, 22, 16, 255))
    bong.putalpha(im.split()[3].filter(ImageFilter.MaxFilter(3)))
    bong.alpha_composite(im)
    return bong


def lam(g, ma, d, nguyen_dir):
    goc_li = None
    if nguyen_dir:                                 # ảnh nguyên: cả người lấy từ một ảnh
        tren = G['nguyen'](f'{nguyen_dir}/{ma}').convert('RGBA')
        dich, ds = doc(f'{ST}/{nguyen_dir}/{ma}_luc.png'), [nguyen_dir]
    else:
        tren = Image.open(f'{H}/thieu_{g}/v11/trang_phuc/{ma}.png').convert('RGBA')
        dich, ds = doc(f'{H}/thieu_{g}/_nguon/{ma}.png'), [x for x in ('vaonam', 'vaothem', 'vao8', 'vao', 'vaotran') if os.path.exists(f'{ST}/{x}/{ma}_li.png')]
    tot = None
    for x in ds:
        a = doc(f'{ST}/{x}/{ma}_li.png')
        M, n = khop(a, dich)
        if not tot or n > tot[1]:
            tot = (M, n, a, x)
    M, n, a, x = tot
    if n < 60:
        return print('KHỚP KÉM', g, ma, x, n)
    P = np.float32([[1, 0, 106], [0, 1, 0], [0, 0, 1]])          # khung 1072 -> khung lớp 1280 (trục 536 -> 642)
    N = K @ P @ M
    cao = min(CAO, int((N @ [a.shape[1] / 2, a.shape[0], 1])[1]))
    duoi = cv2.warpAffine(tach_trang(a), N[:2], (822, cao), flags=cv2.INTER_AREA, borderValue=(0, 0, 0, 0))
    duoi = np.array(tong(Image.fromarray(duoi, 'RGBA'))).astype(np.float32)
    tr = cv2.warpAffine(np.array(tong(tren)), K[:2], (822, cao), flags=cv2.INTER_AREA, borderValue=(0, 0, 0, 0)).astype(np.float32)
    het = int((K @ [0, 1280, 1])[1])              # lớp áo hết ở đây
    dai = slice(het - 150, het - 10)
    chung_ = (tr[dai][..., 3] > 250) & (duoi[dai][..., 3] > 250)
    for c in range(3):                            # màu ảnh gốc kéo về màu lớp áo (đã qua bước đổi nền + tách lớp)
        u, v = tr[dai][..., c][chung_], duoi[dai][..., c][chung_]
        duoi[..., c] = np.clip((duoi[..., c] - v.mean()) * min(1.3, max(.75, u.std() / max(1, v.std()))) + u.mean(), 0, 255)
    w = np.clip((np.arange(cao) - (het - 60)) / 50, 0, 1)[:, None, None]          # 0 = lớp áo, 1 = ảnh gốc
    ra = tr * (1 - w) + duoi * w
    im = vien(Image.fromarray(ra.clip(0, 255).astype(np.uint8), 'RGBA').crop((0, Y0, 822, cao)))
    os.makedirs(f'{RA}/{g}/duoi', exist_ok=True)
    im.save(f'{RA}/{g}/duoi/{ma}.webp', quality=82, method=5)
    print(g, ma, x, n, 'cao', cao, flush=True)


if __name__ == '__main__':
    t = open(RA + '/d.js', encoding='utf-8').read()
    D = json.loads(t[t.index('{'):t.rindex('}') + 1])
    for g in ('nam', 'nu'):
        ng = D[g].get('nguyen', {})
        for ma in D[g]['ao'] + list(ng):
            if sys.argv[1:] and ma not in sys.argv[1:]:
                continue
            d = None
            if ma in ng:
                d = next(x for x in ('vaonam', 'vaothem') if os.path.exists(f'{ST}/{x}/{ma}_luc.png'))
            lam(g, ma, D, d)
