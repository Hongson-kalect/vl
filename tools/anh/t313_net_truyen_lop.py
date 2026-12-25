"""t313: chân dung GHÉP LỚP theo nét truyện tranh (190 bản 23), thay hiệu ứng bản mộc của t301. Hình ghép gốc vốn đã là nét truyện sạch nên chỉ cần:
  tong(): chỉnh màu từng điểm (không lọc theo vùng) nên áp cho từng lớp trước hay cho cả hình sau khi ghép đều ra như nhau -> kho lớp xử lí một lần, ghép tổ hợp nào cũng được;
  vien(): một nét mực bao quanh người, làm sau cùng khi đã ghép xong.
Chạy: D:\\AI\\thu-see-through\\venv\\Scripts\\python tools/anh/t313_net_truyen_lop.py so [mã…]   -> figure_lib/bang_net_truyen.jpg (bản mộc | trước hiệu ứng | bản mới | hình vẽ liền)
      … kiem  -> đo lệch giữa áp từng lớp và áp sau ghép       … xuat [mã…] -> demo/xem/cd3/<mã>.webp (nền trong, 528x720)"""
import os, sys, cv2, numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
G = {'__file__': H + '/ghep_thu/xuat_thon.py'}; exec(open(G['__file__'], encoding='utf-8').read().split('\ntat = ')[0], G)
HOP = (322, 24, 962, 897)      # khung cắt 528:720 trên khung ghép 1280: từ ngực trở lên
MUC = np.array([29, 22, 16], np.float32)
def tong(im):
    """chỉnh màu từng điểm: tối đen hẳn, sáng trong hơn, màu đậm hơn, vải trắng hết ngả vàng"""
    a = np.array(im); al = a[..., 3]; lab = cv2.cvtColor(a[..., :3].astype(np.float32) / 255, cv2.COLOR_RGB2LAB); L = lab[..., 0]
    L = np.interp(L, [0, 14, 34, 62, 88, 100], [2, 7, 30, 65, 93, 99]); C = lab[..., 1:]; m = np.hypot(C[..., 0], C[..., 1]); k = np.interp(m, [0, 8, 20, 60], [.75, .95, 1.22, 1.1]); lab = np.dstack([L, C * k[..., None]]).astype(np.float32)
    return Image.fromarray(np.dstack([np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2RGB), 0, 1) * 255, al]).round().astype(np.uint8), 'RGBA')
def vien(im, r=4):
    a = np.array(im).astype(np.float32); al = a[..., 3] / 255; ng = cv2.GaussianBlur(cv2.dilate(al, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1,) * 2)), (0, 0), .8); t = cv2.GaussianBlur(cv2.erode(al, np.ones((3, 3))), (0, 0), .7)[..., None]
    return Image.fromarray(np.dstack([MUC * (1 - t) + a[..., :3] * t, np.maximum(ng, al) * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
def goc(k): return G['ghep'](G['NG'][k]) if k in G['NG'] else G['nguyen'](G['NGUYEN'][k])
def moi(k): return vien(tong(goc(k))).crop(HOP).resize((528, 720), Image.LANCZOS)
def ghep_lop(v):      # ghép từ các lớp đã qua tong()
    g = dict(G); mo = Image.open
    class I2:
        def __getattr__(s, k): return getattr(Image, k)
        def open(s, f): return tong(mo(f).convert('RGBA'))
    src = open(G['__file__'], encoding='utf-8').read(); src = src[src.index('def ghep(v):'):src.index('def nguyen(')]; g['Image'] = I2(); exec(src, g); return g['ghep'](v)
if __name__ == '__main__':
    lam, ds = sys.argv[1], sys.argv[2:]
    if lam == 'so':
        ds = ds or ['de_tu', 'co_lan', 'tuu_lau', 'bo_dau']; w, h = 264, 360; B = Image.new('RGB', (w * len(ds), h * 4), (243, 205, 124)); X = H + '/../../demo/xem/'
        for i, k in enumerate(ds):
            m = Image.open(f'{X}cd/{k}.webp').convert('RGBA').crop((88, 0, 552, 632))
            for j, o in enumerate([m, goc(k).crop(HOP), moi(k), Image.open(f'{X}cd2/{k}.webp').convert('RGBA')]): o = o.resize((w, h), Image.LANCZOS); B.paste(o, (i * w, j * h), o)
        B.save(H + '/figure_lib/bang_net_truyen.jpg', quality=90)
    if lam == 'kiem':
        for k in ds or ['de_tu', 'co_lan']:
            a = np.array(ghep_lop(G['NG'][k])).astype(int); b = np.array(tong(goc(k))).astype(int); m = b[..., 3] > 250; d = np.abs(a - b)[..., :3].max(-1)[m]; print(k, 'lệch trung bình %.2f/255, 99%% điểm dưới %d' % (d.mean(), np.percentile(d, 99)))
    if lam == 'ngau':      # tổ hợp bốc ngẫu nhiên: ngau <hạt> <số người> -> figure_lib/bang_ngau_<hạt>.jpg
        import random; hat, n = int(ds[0]), int(ds[1]); r = random.Random(hat); w, h = 264, 360; B = Image.new('RGB', (w * n, h), (243, 205, 124))
        for i in range(n):
            g = 'nam' if i % 2 else 'nu'; co = lambda p: r.choice(sorted(x[:-4] for x in os.listdir(f'{H}/thieu_{g}/v11/{p}') if x.endswith('.png')))
            m = co('khuon_mat'); v = (g, co('trang_phuc'), co('toc_truoc'), m, co('mat'), co('may'), co('mui'), co('mieng'), [], None); print(v)
            o = vien(ghep_lop(v)).crop(HOP).resize((w, h), Image.LANCZOS); B.paste(o, (i * w, 0), o)
        B.save(f'{H}/figure_lib/bang_ngau_{hat}.jpg', quality=90)
    if lam == 'xuat':
        R = H + '/../../demo/xem/cd3/'; os.makedirs(R, exist_ok=True)
        for k in ds or [*G['NG'], *G['NGUYEN']]: moi(k).save(R + k + '.webp', quality=86); print(k, flush=True)
