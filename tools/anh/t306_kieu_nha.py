# So phong cách nhà cho màn nơi chốn (190 bản 15): cùng sáu nơi của Khu phố thôn, vẽ theo nhiều phong cách để người dùng chọn.
#   --ve [phong cách|nơi ...] [--hat N]   vẽ phần được nêu (bỏ trống = tất cả)      --xuat  tách nền -> demo/xem/kieu_nha/<phong cách>_<nơi>.webp + kn.js
#   --bang  ghép bảng xem. Krea 2 Turbo cho các kiểu vẽ và tả thực, Anima cho anime (đánh giá của người dùng 2026-12-10).
import os, sys, json, glob
os.environ['PYTHONUTF8'] = '1'
from PIL import Image, ImageDraw
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/kieu_nha'; R = G + '/../../demo/xem/kieu_nha'; os.makedirs(W, exist_ok=True); os.makedirs(R, exist_ok=True)
CHUNG = ", elegant prosperous chinese wuxia town architecture, well kept and fairly new, light honey coloured timber, bright white plaster walls, blue grey roof tiles, blank signboard, graceful curved dark tiled eaves, refined carved details, warm light glowing behind lattice windows"
NOI = {
 'cho': (1280, 704, "a lively small market pavilion with an open front, wooden counters full of vegetables baskets fabrics and pottery, two neat cloth awnings in warm red and cream on both sides"),
 'tien': (960, 960, "an elegant private bank house, solid dark wood front, heavy double door with polished brass studs, white plaster walls, a gold ingot shaped ornament above the door, two round red lanterns"),
 'yq': (1088, 896, "a refined single storey herbal medicine shop, open counter with a tall wall of small medicine drawers behind it, bundles of dried herbs hanging from the eaves, soft green curtain, potted plants"),
 'ren': (1088, 896, "a sturdy single storey blacksmith workshop with an open front, glowing forge with orange fire, an anvil, a rack of swords and spears, brick chimney"),
 'tro': (1024, 1088, "an inviting two storey inn and tavern, carved wooden balcony, warm yellow windows, rows of red lanterns, wine jars beside the open door"),
 'vq': (1280, 832, "a martial arts school main gate, tall dignified gate house with open red doors, low white walls with tiled tops on both sides, a wooden training dummy and a weapon rack in front"),
}
KIEU = {
 'co_trang': ('krea', "polished semi realistic digital painting, elegant historical fantasy illustration, soft daylight, rich but natural colours"),
 'anime': ('anima', "anime background art, straight on symmetrical front elevation, clean crisp line art, cel shading, bright cheerful colours, soft gradients"),
 'thuc': ('krea', "photorealistic photograph of a beautifully restored building, sharp natural daylight, real wood and tile textures"),
 'phac': ('krea', "monochrome loose pencil and brown ink line sketch, rough unfinished hand drawn strokes, visible construction lines, cross hatching for shadows, colourless white paper inside all shapes, only tiny faint red accents"),
 'game': ('krea', "stylized hand painted mobile game building asset, slightly chunky charming proportions, soft shading, vivid harmonious colours, no outlines"),
 'phang': ('krea', "modern minimalist flat vector illustration, simple geometric shapes, limited palette of deep teal, brick red and cream, no texture, no outlines"),
 'truyen': ('krea', "modern chinese manhua comic panel art, bold varied ink outlines, clean colouring with crisp shadows, dramatic but tidy"),
}
DUOI = ", front view at eye level, whole building visible and centered with margin, single isolated building on a pure plain white background, no ground, no street, no people, no text, no letters, no watermark"
a = sys.argv; hat = int(a[a.index('--hat') + 1]) if '--hat' in a else 1
if '--ve' in a:
    import comfy
    from t257_krea2_wf import krea
    from t259_anima_selfie import anima
    K = [k for k in KIEU if k in a] or list(KIEU); N = [n for n in NOI if n in a] or list(NOI)
    for k in sorted(K, key=lambda k: KIEU[k][0]):
        for n in N:
            w, h, p = NOI[n]; m, s = KIEU[k]
            if m == 'krea': g = krea(s + '. ' + p + (CHUNG if k != 'phac' else ', elegant chinese wuxia town architecture, curved tiled eaves, lattice windows') + DUOI, w, h, 31000 + hat); ra = next(i for i, v in g.items() if v['class_type'] == 'SaveImage')
            else: g = anima('masterpiece, best quality, very aesthetic, newest, highres, safe, no humans, scenery, building, white background, simple background, ' + s + '. ' + p + CHUNG + DUOI, w * 3 // 4 // 32 * 32, h * 3 // 4 // 32 * 32, 31000 + hat); ra = '9'
            comfy.run(g, ra).save(f'{W}/{k}_{n}.png'); print(k, n, flush=True)
if '--xuat' in a:
    sys.argv = ['x']; from t305_mat_tien import tach; J = {}
    for f in sorted(glob.glob(W + '/*.png')):
        k = os.path.basename(f)[:-4]; o = tach(Image.open(f).convert('RGB')); o.thumbnail((640, 520), Image.LANCZOS); o.save(f'{R}/{k}.webp', quality=86); J[k] = o.size
    open(R + '/kn.js', 'w', encoding='utf-8', newline='\n').write('// sinh bởi tools/anh/t306_kieu_nha.py --xuat: rộng, cao của từng hình\nwindow.KN = ' + json.dumps(J, separators=(',', ':')) + ';\n'); print(len(J), sum(os.path.getsize(p) for p in glob.glob(R + '/*.webp')) // 1024, 'KB')
if '--bang' in a:
    K = [k for k in KIEU if glob.glob(f'{R}/{k}_*.webp')]; B = Image.new('RGB', (6 * 200, len(K) * 170), '#efe7d3'); d = ImageDraw.Draw(B)
    for j, k in enumerate(K):
        for i, n in enumerate(NOI):
            if os.path.exists(f'{R}/{k}_{n}.webp'): m = Image.open(f'{R}/{k}_{n}.webp').convert('RGBA'); m.thumbnail((190, 150)); B.paste(m, (i * 200 + 100 - m.width // 2, j * 170 + 165 - m.height), m)
        d.text((4, j * 170 + 2), k, fill='#000')
    B.save(W + '/../bang_kieu_nha.jpg', quality=88)
