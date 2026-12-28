# Icon vật phẩm (193; người dùng 2026-12-28): dược liệu, khoáng, phụ liệu, địa bảo mỗi món một icon; phần yêu thú chung một icon theo bộ phận.
#   --ve [--hat N] [mã…]   --xuat -> demo/ui/vat/<mã>.webp (160×160)   --bang -> ảnh soát
import os, sys, re, json, subprocess
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[1:]
from PIL import Image, ImageDraw
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/icon_vat'; R = G + '/../../demo/ui/vat'
os.makedirs(W, exist_ok=True); os.makedirs(R, exist_ok=True)
S = "game inventory item icon, modern chinese manhua art, bold black ink outline, clean flat colouring with crisp shadows, "
B = (", one single object centered, three quarter view, large in frame with a small margin, bold readable silhouette, few details, "
     "isolated on a pure plain white background, no text, no letters, no frame, no hands, no ground shadow")
L = {
 'D001': 'a tied bundle of fresh mugwort leaves', 'D002': 'knobby brown ligusticum rhizomes with one leafy sprig', 'D003': 'a small heap of dried safflower petals, orange red',
 'D004': 'a dried angelica root with many thin tail roots, tan brown', 'D005': 'sliced pale yellow astragalus root sticks tied together', 'D006': 'three short knobby brown dried roots broken into segments, lying together',
 'D007': 'a hairy golden brown drynaria fern rhizome', 'D008': 'glossy deep red dragon blood resin lumps', 'D009': 'a gnarled wild ginger root with red shoots',
 'D010': 'a small young ginseng root with two green leaves', 'D011': 'a round rough white poria fungus, cut open', 'D012': 'liquorice root slices and sticks, yellow inside',
 'D013': 'long slender codonopsis roots tied with red string', 'D014': 'a knotty atractylodes rhizome, cut slice showing pale core', 'D015': 'a wild reishi mushroom with a reddish brown cap',
 'D016': 'thick jointed polygonatum rhizome, amber', 'D017': 'a green lotus seed pod with pale seeds', 'D018': 'a ten year old ginseng root, humanlike shape, with red berries',
 'D019': 'peach kernels and one split peach stone', 'D020': 'a large dark red fleeceflower tuber with vine leaves', 'D021': 'a herb with translucent icy blue leaves, frost crystals',
 'D022': 'a herb with flame shaped glowing orange red leaves', 'D023': 'black wood ear fungus on a charred branch with tiny blue sparks', 'D024': 'glossy black lotus seeds in a dark pod, faint purple aura',
 'D025': 'a slender herb with swirling pale green leaves and a yellow flower, wind lines', 'D026': 'a fifty year old ginseng root with long fine whiskers, golden, red silk tied',
 'D027': 'a white snow lotus flower with icy petals', 'D028': 'a cluster of glowing crimson bodhi beads on a twig', 'D029': 'a purple gold reishi with nine tiered caps',
 'D030': 'a delicate herb with small bell shaped pale teal seed pods swaying, wind swirls', 'D031': 'a herb with violet heart shaped leaves glowing softly',
 'D032': 'an ancient huge purple reishi mushroom with golden rim and glowing spores', 'D033': 'an ancient black lotus flower with violet glow', 'D034': 'a sprig of tea leaves glowing gold, enlightenment tea',
 'D035': 'a king ginseng root shaped like an old sage, golden aura, red berry crown',
 'K001': 'a lump of rusty raw iron ore', 'K002': 'a shiny copper bronze ingot', 'K003': 'a grey rectangular whetstone block', 'K004': 'a polished refined steel ingot',
 'K005': 'a gleaming silver ingot', 'K006': 'an ancient green patina bronze fragment with old patterns', 'K007': 'a heavy black iron ingot with a cold blue sheen',
 'K008': 'a matte black gold metal ingot with gold veins', 'K009': 'a bright faceted hardened steel ingot', 'K010': 'an ink black iron chunk with sharp edges',
 'K011': 'a red gold metal nugget', 'K012': 'an ancient dark green bronze ingot with runes', 'K013': 'a diamond hard golden white crystal metal', 'K014': 'a swirling multicolour chaos metal ingot with gold aura',
 'P001': 'a ceramic jar of herbal wine with a red paper seal', 'P002': 'a clay pot of amber wild honey with a honeycomb piece',
 'T001': 'a small stack of thin glassy mineral sheets peeling apart, pearly rainbow sheen, rock specimen', 'T002': 'a small jade bottle of glowing spring water', 'T003': 'a milky white stalactite drop crystal in a stone cup',
 'T004': 'a fiery red coral like mineral fungus', 'T005': 'a clear cold blue crystal from a frozen pool', 'T006': 'a deep blue ice marrow crystal with white mist',
 'T007': 'a blazing golden sun essence orb', 'T008': 'a pale silver violet moon essence orb with a crescent glow', 'T009': 'a living wooden heart with small green leaves and glow',
 'T010': 'a flowing pale green jade marrow gem', 'T011': 'a dark meteorite iron chunk with glowing cracks', 'T012': 'an ancient purple thunder crystal cluster wrapped in lightning',
}
HE = {'hoa': 'fiery red orange', 'thuy': 'deep water blue', 'loi': 'electric violet with lightning', 'am': 'dark purple black', 'quang': 'radiant golden white', 'phong': 'pale teal with wind swirls',
      'bang': 'icy light blue', 'tho': 'earthy ochre brown', 'moc': 'leaf green'}
for i, h in enumerate(['hoa', 'thuy', 'loi', 'am', 'quang', 'phong', 'bang', 'tho', 'moc']):
    L[f'K{15 + 2 * i:03d}'] = f'a rough raw elemental crystal stone, {HE[h]}, a cluster of short points in grey rock'
    L[f'K{16 + 2 * i:03d}'] = f'a single perfect elemental soul crystal, {HE[h]}, tall faceted gem floating with bright aura'
# phần yêu thú: một icon mỗi bộ phận (tên món bắt đầu bằng tên bộ phận)
BP = {'vay': ('Vảy', 'three large glossy teal dragon scales, each a pointed shield shaped plate with ridges, overlapping'), 'mat': ('Mật', 'a dark green animal gallbladder organ tied with string'),
      'huyet': ('Huyết', 'a small porcelain vial of dark red blood'), 'noc': ('Nọc', 'a glass vial of purple venom with one curved fang'),
      'hach': ('Hạch', 'a glowing beast core pearl with inner swirl'), 'bi': ('Bì', 'a folded furry beast pelt'), 'cot': ('Cốt', 'two large pale beast bones crossed'),
      'chuong': ('Chưởng', 'a large severed bear paw, dried delicacy, not bloody'), 'vu': ('Vũ', 'three long golden brown eagle feathers'), 'trao': ('Trảo', 'a sharp curved raptor talon'),
      'nhan': ('Nhãn', 'a glowing amber beast eye orb in a jade dish'), 'tam': ('Tâm', 'a crystallised glowing red beast heart'), 'vuot': ('Vuốt', 'three curved feline claws'),
      'giap': ('Giáp', 'segmented black insect carapace armor plates'), 'dich': ('Dịch', 'a corked bottle of thick green ichor fluid')}
for k, (_, v) in BP.items(): L['BP_' + k] = v

if '--ve' in A:
    import comfy
    from t257_krea2_wf import krea
    hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1
    chi = [a for a in A if a in L]
    for n, (k, v) in enumerate(L.items()):
        if chi and k not in chi: continue
        if os.path.exists(f'{W}/{k}.png') and not chi: continue
        comfy.run(krea(S + v + B, 768, 768, 52000 + hat * 100 + n), '9').save(f'{W}/{k}.png'); print(k, flush=True)
if '--xuat' in A:
    sys.argv = ['x']
    from t305_mat_tien import tach
    for k in L:
        f = f'{W}/{k}.png'
        if not os.path.exists(f): print('thiếu', k); continue
        o = tach(Image.open(f).convert('RGB')); o = o.crop(o.getbbox()); o.thumbnail((150, 150), Image.LANCZOS)
        c = Image.new('RGBA', (160, 160)); c.paste(o, ((160 - o.width) // 2, (160 - o.height) // 2)); c.save(f'{R}/{k}.webp', quality=86)
if '--bang' in A:
    ks = [k for k in L if os.path.exists(f'{R}/{k}.webp')]; n = 12; B_ = Image.new('RGB', (n * 84, ((len(ks) + n - 1) // n) * 96), '#e9e0c8'); d = ImageDraw.Draw(B_)
    for i, k in enumerate(ks):
        o = Image.open(f'{R}/{k}.webp').convert('RGBA').resize((80, 80)); B_.paste(o, (i % n * 84 + 2, i // n * 96), o); d.text((i % n * 84 + 4, i // n * 96 + 82), k, fill='#600')
    B_.save(W + '/_bang.jpg', quality=88); print(len(ks), '/', len(L), W + '/_bang.jpg')
