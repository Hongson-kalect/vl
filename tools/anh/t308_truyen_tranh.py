# Trọn bộ hình màn nơi chốn theo kiểu truyện tranh (190 bản 16, người dùng chọn 2026-12-25). Lời tả nơi chốn lấy từ t305 (N, D), sáu nơi của thôn lấy từ t306.
#   --ve [nen|canh|bt|do|noi] [mã ...] [--hat N] [--tiep]   vẽ (--tiep: bỏ qua hình đã có)     --bang <nhóm>   ghép xem
#   --xuat   -> demo/xem/truyen/*.webp + tt.js (window.TT = rộng, cao). Mã: nen_thon_tat..., canh_*, bt_*, d_*, còn lại là nơi chốn
import os, sys, json, glob
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[:]; sys.argv = ['x']
from PIL import Image, ImageDraw
from t305_mat_tien import N, D, tach
from t306_kieu_nha import NOI, CHUNG
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/truyen'; R = G + '/../../demo/xem/truyen'; os.makedirs(W, exist_ok=True); os.makedirs(R, exist_ok=True)
S = "modern chinese manhua comic panel art, bold varied ink outlines, clean colouring with crisp shadows, dramatic but tidy. "
TRANG = ", isolated on a pure plain white background, no ground, no street, no people, no text, no letters, no watermark"
GOC = ", straight front view at eye level, whole building visible and centered with margin, single isolated building on a pure plain white background, no ground, no street, no people, no text, no letters, no watermark"
NHA = CHUNG.replace('elegant prosperous', 'elegant') + GOC   # nhà ngói thường
RIENG = ", elegant chinese wuxia architecture, well kept, graceful curved tiled eaves, refined carved details, blank signboard, warm light glowing behind lattice windows" + GOC   # nơi có màu mái, màu tường riêng
MOC = ", ancient chinese countryside, neat and well kept, warm cheerful colours" + GOC   # nhà tranh, lều, ruộng
K_MOC = 'tranh dan1 dan3 ruong ruong2 cho_dong cho_tay cho_duoc ngua vuon hac trai tra'.split(); K_NHA = 'truong nha re dan2 dan4 dan5 nha2 lam trieu ton'.split()
VAT = ", single object, bold readable silhouette, few details, centered with margin" + TRANG
SUA = {'re': "cheap one storey roadside lodging house, plain wooden plank wall, paper lattice door, one paper lantern", 'hac': "secretive black market shop front, dark stone arch cellar door with a heavy dark purple curtain, two dim green lanterns", 'dan3': "tiny neat wooden hut, plank roof, one door, one small window", 'nha': "cosy modest one storey wooden house, tiled roof, warm lit paper windows, a small potted plant by the door"}
CB = " Wide establishing background panel, scenery stays in the upper third, the lower two thirds are open empty simple ground, no buildings in the foreground, soft morning light, light airy colours, no people, no text, no speech bubbles, no panel borders"
NEN = {'nen_thon_tat': "a small riverside village nestled among green misty hills seen from afar", 'nen_thon_pho': "a wide empty dirt market lane of a village, low earthen walls and bamboo poles with cloth flags at both far sides, green hills behind", 'nen_thon_quan': "a quiet village common yard, big old banyan tree at the far left edge, low brick wall far away, green hills behind", 'nen_thon_dan': "a quiet hamlet with bamboo hedges and low fences far away, bamboo grove at the far right edge, green hills behind", 'nen_thon_dat': "countryside by a broad calm river, green rice terraces, a rocky hill at the far right, mountains far away",
 'nen_thanh_tat': "skyline of a large walled ancient chinese city, many tiled roofs and a pagoda far away in morning mist", 'nen_thanh_pho': "a wide empty stone paved street of an ancient chinese city, rows of shops with banners receding at both far sides", 'nen_thanh_quan': "a vast empty stone paved palace square, long red palace wall and gate towers far away, a stone lion at the far left edge", 'nen_thanh_dan': "a quiet residential alley district, white walls with dark tiled tops far away, a willow tree at the far right edge", 'nen_thanh_dat': "outside an ancient city, long grey city wall with a gate tower far away, broad calm river and grass banks, rocky hill at the far right"}
CC = ", entering from the top right corner of the image, reaching to the left, empty white space below" + TRANG
CANH = {'canh_tat': "a graceful plum blossom branch with red pink flowers" + CC, 'canh_pho': "a drooping string of round red silk lanterns with golden tassels" + CC, 'canh_quan': "an elegant old pine tree branch with green needle clusters" + CC, 'canh_dan': "green bamboo stems with slender leaves" + CC, 'canh_dat': "weeping willow twigs with two small flying swallows" + CC}
BT = {'bt_tat': "a rolled paper scroll map tied with a red ribbon" + VAT, 'bt_pho': "one round red paper lantern with a golden tassel" + VAT, 'bt_quan': "one square carved green jade seal stamp with a small lion on top" + VAT, 'bt_dan': "two crossed straight chinese swords with red tassels" + VAT, 'bt_dat': "one small green mountain with a river and a pine tree" + VAT}
L = {k: ('nen', 1600, 736, p + '.' + CB) for k, p in NEN.items()}; L.update({k: ('canh', 1024, 768, p) for k, p in CANH.items()}); L.update({k: ('bt', 512, 512, p) for k, p in BT.items()}); L.update({'d_' + k: ('do', 512, 512, p + VAT) for k, p in D.items()})
for k, (w, h, p) in N.items():
    if k in ('ngo', 'ben'): continue
    if k in NOI: w, h, p = NOI[k]
    p = SUA.get(k, p); L[k] = ('noi', w, h, p[1:] + VAT if p[0] == '#' else p + (NHA if k in NOI or k in K_NHA else MOC if k in K_MOC else RIENG))
hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1; nhom = [g for g in ('nen', 'canh', 'bt', 'do', 'noi') if g in A]; chon = [k for k in L if k in A] or [k for k in L if not nhom or L[k][0] in nhom]
if '--ve' in A:
    import comfy
    from t257_krea2_wf import krea
    for k in chon:
        if '--tiep' in A and os.path.exists(f'{W}/{k}.png'): continue
        comfy.run(krea(S + L[k][3], L[k][1], L[k][2], 33000 + hat), '9').save(f'{W}/{k}.png'); print(k, flush=True)
if '--bang' in A:
    F = [k for k in chon if os.path.exists(f'{W}/{k}.png')]; c, s = (2, 600) if nhom == ['nen'] else (10, 124); B = Image.new('RGB', (c * s, -(-len(F) // c) * (s * 46 // 100 if c == 2 else s)), '#fff'); d = ImageDraw.Draw(B)
    for i, k in enumerate(F): m = Image.open(f'{W}/{k}.png').convert('RGB'); m.thumbnail((s - 4, s - 4)); X, Y = i % c * s, i // c * (s * 46 // 100 if c == 2 else s); B.paste(m, (X, Y)); d.text((X + 2, Y + 1), k, fill='#c00')
    B.save(f'{W}/../bang_truyen.jpg', quality=86)
if '--xuat' in A:
    import numpy as np
    J = {}
    for k in L:
        if not os.path.exists(f'{W}/{k}.png'): continue
        m = Image.open(f'{W}/{k}.png').convert('RGB'); g = L[k][0]
        if g == 'nen':   # giữ màu truyện tranh nhưng phủ sương màu giấy; nửa dưới nhạt thêm để chữ đọc rõ
            x = np.asarray(m).astype(float); giay = np.array([243, 235, 216]); y = np.linspace(0, 1, x.shape[0])[:, None, None]; t = .46 - .16 * np.clip((y - .25) / .35, 0, 1); Image.fromarray((giay * (1 - t) + x * t).astype('uint8')).save(f'{R}/{k}.webp', quality=80); continue
        if g == 'canh':   # cành lá: khe trắng nằm giữa các lá cũng phải trong suốt
            x = np.asarray(m).astype(float); t = np.clip((246 - x.min(2)) / 40, 0, 1); y = np.clip((x - 250 * (1 - t[..., None])) / np.maximum(t[..., None], .05), 0, 255); o = Image.fromarray(np.dstack([y, t * 255]).astype('uint8'), 'RGBA'); o = o.crop(Image.fromarray((t > .3).astype('uint8') * 255).getbbox())
        else:
            o = tach(m)
            if k in ('vq', 'trai', 'hai', 'ben_do', 'ben_tau', 'bai_cat'):   # nền trắng kẹt trong cổng, quai giỏ, gầm cầu
                from scipy import ndimage as nd
                x = np.array(o); l, n = nd.label((x[..., 3] > 200) & (x[..., :3].min(2) >= 250)); to = [i + 1 for i, q in enumerate(nd.sum(l > 0, l, range(1, n + 1))) if q > l.size * .0008]
                x[nd.binary_dilation(np.isin(l, to), iterations=2), 3] = 0; o = Image.fromarray(x, 'RGBA')
        o.thumbnail({'noi': (640, 520), 'canh': (640, 460), 'bt': (96, 96), 'do': (128, 128)}[g], Image.LANCZOS); o.save(f'{R}/{k}.webp', quality=85); J[k] = o.size
    open(R + '/tt.js', 'w', encoding='utf-8', newline='\n').write('// sinh bởi tools/anh/t308_truyen_tranh.py --xuat: rộng, cao của từng hình\nwindow.TT = ' + json.dumps(J, separators=(',', ':')) + ';\n'); print(len(J), sum(os.path.getsize(p) for p in glob.glob(R + '/*.webp')) // 1024, 'KB')
