"""t252: BỘ ẢNH GHÉP bản đồ hub (phố chính) theo lớp: bãi trống -> đường -> ô đất -> icon (the_gioi/84 §4).
 - nen   : 8 nền địa hình TRỐNG 1344x768 (không nhà, không đường, giữa để trống)       -> hub_ghep/nen/<dia_hinh>_<s>.jpg
 - o     : 4 kiểu ô đất (đất trống / nền đá / sân lát / đang xây) x 2 seed, nền magenta cắt trong suốt -> hub_ghep/o_dat/
 - decor : cây / đá / bụi chung + riêng từng địa hình, nền magenta cắt trong suốt        -> hub_ghep/trang_tri/
 - duong : 2 mặt đường (đất, lát đá) phẳng nhìn từ trên, dùng làm texture tô đường code vẽ -> hub_ghep/duong/
 - thu   : ghép thử khuôn TRẤN (11 ô: 7 cố định + 4 thế lực) -> figure_lib/hub_ghep/thu_tran.jpg (không ghi vào demo)
Chạy: python t252_nen_hub_ghep.py nen|o|decor|duong|thu|all     (bỏ qua file đã có; xoá file để vẽ lại)
Ảnh xuất cho demo: ../../demo/anh_nen/hub_ghep/{nen,o_dat,trang_tri,duong}/*.webp (chưa nối vào code demo)."""
import os, sys, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy
import t229_dia_diem_hinh as D

HERE = os.path.dirname(os.path.abspath(__file__)); WORK = HERE + '/figure_lib/hub_ghep_v3'
DEMO = os.path.normpath(HERE + '/../../demo/anh_nen/hub_ghep')
for s in ('nen', 'o_dat', 'trang_tri', 'duong'): os.makedirs(f'{WORK}/{s}', exist_ok=True); os.makedirs(f'{DEMO}/{s}', exist_ok=True)

INK = ("traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, "
       "ancient Chinese wuxia setting, ")
NEN = (INK + "wide 16:9 three-quarter aerial view, full-bleed landscape filling the whole frame to all four edges, NO border, NO blank paper margin, "
       "completely EMPTY open land: no buildings, no houses, no huts, no roads, no paths, no walls, no bridges, no boats, no people, no animals, no text, no seal. "
       "The large middle of the picture is a wide flat open clearing of bare packed earth and short grass painted with soft brown-green ink washes and subtle brush texture (NOT blank white paper), "
       "blending naturally into the scenery with no hard rectangular outlines, scenery only near the edges. No red seal stamp, no signature, no calligraphy. ")
DIA_HINH = {
    'dong_bang': "gentle green plain with soft rice-field patches, a few willow and pine trees near the edges and far hills in mist at the top",
    'ven_song': "a wide calm river curving along the top edge with reeds and willows on the bank, flat meadow clearing below",
    'nui': "rocky mountain slope with pines, grey boulders and drifting mist at the top and sides, a flat terrace clearing in the middle",
    'sa_mac': "dry sandy desert with gentle dunes, scattered rocks and a few dead trees at the edges, flat packed sand in the middle",
    'tuyet': "snowy highland with white snow ground, pine trees and rocks at the edges, distant snow mountains",
    'nhiet_doi': "lush southern jungle edges with banana, palm and bamboo, a red-brown earth clearing in the middle",
    'ven_bien': "rocky seashore with pine trees on the edges, sea with small waves along the top edge, flat sandy ground in the middle",
    'thao_nguyen': "wide steppe grassland with dry yellow grass and low rolling hills, a flat clearing in the middle",
}
SPR = ("traditional Chinese ink wash painting style with thin black ink brush outlines and soft muted watercolor washes, dry brush texture, ancient Chinese wuxia setting, "
       "small isometric three-quarter view illustration of one single object, centered, the whole object fully inside the frame with margin, "
       "the ENTIRE background is one solid flat pure magenta color #ff00ff with no paper texture, no ground shadow, no people, no text, no seal, no signature, no border. ")
O_DAT = {
    'dat_trong': "a flat rectangular building plot of bare packed earth marked by four small wooden stakes at the corners with a few weeds, empty, no building on it",
    'nen_da': "a low rectangular raised stone platform foundation with a carved stone edge and a flat grey top, empty, no building on it",
    'san_lat': "a rectangular paved courtyard of grey stone slabs with a low stone border, empty, no building",
    'dang_xay': "a rectangular building plot under construction with wooden scaffolding poles, a stack of timber and a rope fence, no people, no finished building",
}
DECOR = {  # ten -> (mo ta, dia hinh dung: None = chung)
    'tung': ("a single old twisted pine tree with a thick trunk and layered needle clumps", None),
    'lieu': ("a single weeping willow tree with long drooping branches", None),
    'tre': ("a clump of green bamboo stalks with leaves", None),
    'dao': ("a single peach blossom tree with pink blossoms", None),
    'kho': ("a single bare dead tree with crooked branches", None),
    'da_lon': ("a single large grey weathered boulder with moss", None),
    'cum_da': ("a small cluster of three grey rocks of different sizes", None),
    'bui_hoa': ("a low bush with a few small wildflowers", None),
    'lau_se': ("a patch of tall reeds by the water", 'ven_song'),
    'chuoi': ("a banana plant with big wide green leaves", 'nhiet_doi'),
    'tung_tuyet': ("a pine tree heavily covered with white snow", 'tuyet'),
    'xuong_rong': ("a dry desert shrub and a tall cactus", 'sa_mac'),
    'co_cao': ("a big tuft of tall dry yellow steppe grass", 'thao_nguyen'),
}
DUONG = {
    'duong_dat': "flat top-down view texture of a packed dirt road surface with faint wheel ruts, small pebbles and dry grass edges, fills the entire frame, no buildings, no people",
    'duong_da': "flat top-down view texture of a road paved with irregular grey stone slabs, small cracks and moss between slabs, fills the entire frame, no buildings, no people",
}


def lam(fn, f):
    if os.path.exists(fn): return Image.open(fn)
    im = f(); im.save(fn, quality=92); print('ok', fn, flush=True); return im


def cat_nen(im, toi_da):
    a = D.khu_hong(D.tach_nen2(im)); bb = a.getbbox()
    if not bb: return None
    a = a.crop(bb); k = toi_da / max(a.size)
    return a.resize((max(1, int(a.width * k)), max(1, int(a.height * k))), Image.LANCZOS)


def xuat(src_png, dst_webp, q=88, alpha=False):
    im = Image.open(src_png); im = im.convert('RGBA' if alpha else 'RGB'); im.save(dst_webp, quality=q)


def lam_nen():
    for i, (k, mt) in enumerate(DIA_HINH.items()):
        for s in (1, 2) if k == 'dong_bang' else (1,):
            fn = f'{WORK}/nen/{k}_{s}.jpg'
            lam(fn, lambda: comfy.gen(NEN + mt + '.', 1344, 768, seed=25200 + i * 10 + s, steps=6))
            xuat(fn, f'{DEMO}/nen/{k}_{s}.webp')


def lam_o():
    for i, (k, mt) in enumerate(O_DAT.items()):
        for s in (1, 2):
            raw = f'{WORK}/o_dat/{k}_{s}_raw.jpg'; out = f'{WORK}/o_dat/{k}_{s}.png'
            im = lam(raw, lambda: comfy.gen(SPR + mt + '.', 768, 768, seed=25300 + i * 10 + s, steps=6))
            if not os.path.exists(out):
                a = cat_nen(im, 420)
                if a: a.save(out)
            if os.path.exists(out): xuat(out, f'{DEMO}/o_dat/{k}_{s}.webp', 90, True)


def lam_decor():
    for i, (k, (mt, dh)) in enumerate(DECOR.items()):
        for s in (1, 2):
            raw = f'{WORK}/trang_tri/{k}_{s}_raw.jpg'; out = f'{WORK}/trang_tri/{k}_{s}.png'
            im = lam(raw, lambda: comfy.gen(SPR + mt + '.', 640, 640, seed=25400 + i * 10 + s, steps=6))
            if not os.path.exists(out):
                a = cat_nen(im, 360)
                if a: a.save(out)
            if os.path.exists(out): xuat(out, f'{DEMO}/trang_tri/{k}_{s}.webp', 90, True)


def lam_duong():
    for i, (k, mt) in enumerate(DUONG.items()):
        fn = f'{WORK}/duong/{k}.jpg'
        lam(fn, lambda: comfy.gen(INK + mt + '.', 768, 768, seed=25500 + i, steps=6))
        xuat(fn, f'{DEMO}/duong/{k}.webp')


# ---------------- ghép thử khuôn trấn ----------------
TRAN = [  # (x, y, loai, ten hien) ; loai None = ô trống; tuu_lau chưa có icon -> dùng quan_tro tạm
    (.12, .27, 'tuu_lau', 'Tửu lâu'), (.31, .27, 'phuong_thi', 'Phường thị'), (.50, .24, 'nha_mon', 'Nha môn'),
    (.69, .27, 'quan_tro', 'Quán trọ'), (.88, .27, 'y_quan', 'Y quán'),
    (.08, .56, 'tiem_ren', 'Tiệm rèn'), (.92, .56, 'vo_quan', 'Võ quán'),
    (.20, .82, 'van_phong_the_luc', 'Thế lực A'), (.40, .82, 'van_phong_the_luc', 'Thế lực B'), (.60, .82, None, ''), (.80, .82, None, ''),
]
ICON_TAM = {'tuu_lau': 'quan_tro'}
HUB = (.50, .56)


def smooth(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)


def ve_duong(canvas, tex, pts_list, w, rng):
    W, H = canvas.size; m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    for pts in pts_list:
        for a, b in zip(pts, pts[1:]): d.line([a, b], fill=255, width=w)
        for p in pts: d.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=255)
    mm = np.asarray(m).astype(float) / 255
    nz = gaussian_filter(np.random.RandomState(7).rand(H, W), 5); nz = (nz - nz.mean()) / (nz.std() + 1e-6)
    mm = smooth((gaussian_filter(mm, 3) + nz * 0.07 - 0.5) * 5 + 0.5)
    t = tex.resize((W, H), Image.LANCZOS); t = np.asarray(t.convert('RGB')).astype(float)
    t = 0.45 * t + 0.55 * np.stack([gaussian_filter(t[..., i], 7) for i in range(3)], -1); t = np.clip((t - 128) * 0.8 + 150, 0, 255); c = np.asarray(canvas.convert('RGB')).astype(float)
    edge = np.clip(np.abs(mm - gaussian_filter(mm, 2.5)) * 5, 0, 1)[..., None]
    out = c * (1 - mm[..., None]) + t * mm[..., None]
    out = out * (1 - 0.30 * edge) + np.array([70, 58, 46]) * 0.30 * edge
    return Image.fromarray(out.astype(np.uint8))


def curve(a, b, rng, n=22):
    mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2; dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
    off = rng.uniform(-0.12, 0.12) * L; cx, cy = mx - dy / L * off, my + dx / L * off
    return [((1 - t) ** 2 * a[0] + 2 * (1 - t) * t * cx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * cy + t * t * b[1]) for t in [i / (n - 1) for i in range(n)]]


def dan(canvas, im, cx, cy, w, bong=True):
    k = w / im.width; im = im.resize((w, max(1, int(im.height * k))), Image.LANCZOS); x, y = int(cx - im.width / 2), int(cy - im.height * 0.62)
    if bong:
        sh = Image.new('RGBA', canvas.size, (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
        d.ellipse([cx - w * 0.5, cy + im.height * 0.02, cx + w * 0.5, cy + im.height * 0.22], fill=(40, 30, 20, 70))
        sh = sh.filter(ImageFilter.GaussianBlur(5)); canvas.alpha_composite(sh)
    canvas.alpha_composite(im, (x, y))


def thu_tran(seed=3, nen='dong_bang_1'):
    rng = random.Random(seed); W, H = 1344, 768
    base = Image.open(f'{WORK}/nen/{nen}.jpg').convert('RGB').resize((W, H)); hub = (HUB[0] * W, HUB[1] * H)
    pts = [(x * W, y * H) for x, y, *_ in TRAN]
    duong = []; nut = [hub]
    for p in sorted(pts, key=lambda q: math.hypot(q[0] - hub[0], q[1] - hub[1])):
        g = min(nut, key=lambda q: math.hypot(q[0] - p[0], q[1] - p[1])); pl = curve(g, p, rng, 14); duong.append(pl); nut += pl[::2]
    cv = ve_duong(base, Image.open(f'{WORK}/duong/duong_dat.jpg'), duong, 30, rng).convert('RGBA')
    # trang trí: tránh đường và ô
    dec = [f for f in sorted(os.listdir(f'{WORK}/trang_tri')) if f.endswith('.png') and not f.startswith('lau') and not f.startswith(('chuoi', 'tung_tuyet', 'xuong', 'co_cao'))]
    cam = [p for pl in duong for p in pl] + pts + [hub]; items = []
    for _ in range(90):
        if len(items) >= 30: break
        x, y = rng.uniform(0.03, 0.97) * W, rng.uniform(0.12, 0.97) * H
        if min(math.hypot(x - a, y - b) for a, b in cam) < 85: continue
        if any(math.hypot(x - a, y - b) < 60 for a, b, _ in items): continue
        items.append((x, y, rng.choice(dec)))
    for x, y, f in sorted(items, key=lambda t: t[1]):
        dan(cv, Image.open(f'{WORK}/trang_tri/{f}'), x, y, rng.randint(70, 120), bong=False)
    # ô đất + icon
    o = [f for f in sorted(os.listdir(f'{WORK}/o_dat')) if f.endswith('.png') and not f.startswith('dang_xay')]
    ic = f'{DEMO}/../dd'
    for (x, y, loai, ten), p in sorted(zip(TRAN, pts), key=lambda t: t[1][1]):
        ok = Image.open(f'{WORK}/o_dat/' + ('dat_trong_1.png' if loai is None else rng.choice(o)))
        dan(cv, ok, p[0], p[1], 190)
        if loai:
            fn = f'{ic}/{ICON_TAM.get(loai, loai)}.webp'
            if os.path.exists(fn): dan(cv, Image.open(fn).convert('RGBA'), p[0], p[1] - 14, 120, bong=False)
    cv.convert('RGB').save(f'{WORK}/thu_tran.jpg', quality=90); print('->', f'{WORK}/thu_tran.jpg')


if __name__ == '__main__':
    a = sys.argv[1:2] or ['all']
    if a[0] in ('nen', 'all'): lam_nen()
    if a[0] in ('o', 'all'): lam_o()
    if a[0] in ('decor', 'all'): lam_decor()
    if a[0] in ('duong', 'all'): lam_duong()
    if a[0] in ('thu', 'all'): thu_tran()
