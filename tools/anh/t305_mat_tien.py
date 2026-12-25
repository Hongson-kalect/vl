"""t305: mặt tiền nhìn thẳng của từng nơi + món đồ nghề nhỏ (the_gioi/190 §4.0 bản 11). Cần ComfyUI 8188.
PYTHONUTF8=1 python t305_mat_tien.py --ve [mã…]  vẽ vào figure_lib/mau_2d/mt/ ; --hat N đổi hạt; --xuat  tách nền trắng, cắt sát, ghi demo/xem/mat_tien/*.webp + mt.js (rộng, cao); --bang  ghép bảng xem"""
import os, sys, json, glob
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from PIL import Image, ImageDraw, ImageFilter, ImageChops
W = H + '/figure_lib/mau_2d/mt'; R = H + '/../../demo/xem/mat_tien'; os.makedirs(W, exist_ok=True); os.makedirs(R, exist_ok=True)
KN = ", one single ancient chinese building, exact front elevation, flat straight-on view, symmetrical, no perspective, side walls not visible, clean ink outline with simple flat watercolor wash, few details, slate blue-grey roof unless stated, whole building visible with margin, isolated on pure white background, no ground, no people, no trees, no text"
KD = ", single object, simple clean ink outline with flat watercolor wash, bold readable silhouette, few details, isolated on pure white background, no shadow, no text"
# mã: (rộng, cao, mô tả)
N = {
 # thôn: mộc mạc, thấp
 'dinh': (1024, 768, "small village communal temple, dark red columns, closed dark red lattice doors, a bronze incense urn in front, curved roof ends"),
 'truong': (1024, 704, "village chief house, tidy timber and white plaster house with a small gatehouse, three bays"),
 'yq': (832, 768, "small village herbal clinic, wooden front with one wide window counter, green cloth curtain on the door"),
 'ren': (896, 768, "rustic village blacksmith shed, open front, stone chimney, dark soot timber, glowing red forge inside"),
 'tro': (896, 1024, "two storey village inn, wooden balcony, two red lanterns"),
 'cho': (1152, 576, "row of three low village market stalls with patched cloth awnings in ochre and faded blue, wooden counters"),
 'vq': (1152, 704, "village martial arts school, wide wooden gate with open doors, low white wall on both sides"),
 'tranh': (768, 640, "poor farmer thatched cottage, straw thatched roof, mud wall, small door"),
 'tien': (704, 832, "small sturdy money house, narrow brick front, heavy iron studded door, one barred window"),
 'ruong': (1152, 512, "low bamboo fence with a small wooden gate, rows of green medicinal herbs behind it, tiny thatched hut"),
 'nha': (832, 704, "modest old wooden house with one repaired roof, warm lit paper window, brown timber"),
 'trong': (1024, 448, "#long low broken wooden fence, a few grey stones and tufts of dry grass, one bare wooden sign post"),
 # Hoàng thành: tường đỏ, mái vàng
 'cung': (1280, 832, "grand imperial palace hall, golden yellow tiled double roof, red walls and columns, white marble terrace with stairs"),
 'tang': (768, 1152, "three storey imperial library tower, green tiled roofs, red lattice windows"),
 'nha_mon': (1088, 768, "government yamen gate hall, black doors, grey brick, two stone lions, a big drum on a stand"),
 'trieu': (1152, 704, "aristocratic mansion gate, dark red double door, high white wall, ornate roof ridge"),
 'lam': (1024, 704, "elegant scholar family mansion gate, dark green door, grey brick wall with moon shaped windows"),
 'trai': (1152, 768, "army barracks gate, tall wooden palisade, two watch towers, dark blue military banners"),
 # Phường Chợ
 'hoi': (1088, 1024, "rich three storey merchant guild hall, wide front, gilded beams, purple cloth drapes"),
 'gia': (1024, 832, "auction house, round domed front hall, tall red doors, gold curtain above entrance"),
 'van_bao': (768, 960, "tall fortified bank, stone lower floor with iron door, wooden upper floor with gold trim"),
 'thong_bao': (832, 768, "bank with grey stone front and round coin shaped window above a bronze door"),
 'cho_dong': (1280, 576, "long covered market hall with open front, four wide bays full of goods, red and white striped awnings"),
 'cho_tay': (1152, 576, "row of colourful foreign market tents, pointed canvas roofs in ochre, teal and brick red"),
 'ngua': (1152, 640, "horse relay station, long low stable with open wooden stalls, hay under a wide roof"),
 # Hoa Nguyệt
 'lau': (896, 1088, "luxurious three storey pleasure house, pink silk curtains, many red lanterns, carved balconies"),
 'kim_long': (1024, 1024, "grand two storey restaurant, golden dragon carvings on the roof ridge, red columns, wide open windows"),
 'tra': (896, 704, "quiet bamboo tea house on short wooden stilts, rolled bamboo blinds, light brown"),
 'bac': (832, 768, "gambling den, dark wooden front, black curtain door, two green lanterns"),
 'nguyet': (832, 1024, "romantic two storey inn with a large round moon window on the upper floor, blue silk curtains"),
 're': (704, 768, "cheap run down one storey chinese lodging, sagging curved grey tiled roof, patched wooden plank wall, paper lattice door, one dim paper lantern"),
 # Bách Nghệ
 'binh': (1088, 832, "large weapon foundry, brick front, three tall smoking chimneys, wide open doors with orange furnace glow"),
 'hoi_xuan': (896, 896, "two storey traditional chinese medicine hall with two layers of curved upturned eaves, white plaster, green wooden columns and green lattice windows"),
 'dan': (896, 960, "alchemist hall, octagonal tower with teal roof, bronze vents with thin smoke, round door"),
 'thao': (896, 768, "herbal medicine shop, front wall made of many small wooden drawers, wide counter, bundles of dried herbs hanging"),
 'cho_duoc': (1152, 576, "herb market stalls, green cloth awnings, baskets of roots and leaves on wooden counters"),
 'ton': (832, 704, "small family smithy, stone walls, slanted tin grey roof, one chimney, open front"),
 'vuon': (1152, 576, "official herb garden wall, white wall with a round moon gate, green plants visible through the gate"),
 # Phường Võ
 'kiem_cac': (704, 1216, "tall slender five storey sword pavilion tower, dark blue roofs, grey stone base"),
 'thiet_quyen': (1152, 768, "martial arts hall with heavy black timber beams, wide open training porch, red drum rack"),
 'chua': (1088, 896, "buddhist temple hall, ochre yellow walls, brown double roof, round windows"),
 'tieu': (1152, 704, "armed escort company gate, wide wagon gate, brick walls, tall red pennant flags on both sides"),
 # Phường Dân
 'ngo': (1152, 640, "row of three narrow humble townhouses joined together, grey brick, different wooden doors, laundry hanging"),
 'ben': (1024, 640, "riverside fishermen shacks on wooden stilts, thatched roofs, nets hanging"),
 'hac': (832, 704, "secret black market entrance, dark stone arch cellar door with a tattered hanging cloth, broken plaster wall"),
 'nha2': (832, 832, "modest two storey narrow chinese townhouse, wide horizontal curved tiled eaves, brown timber columns, warm lit paper lattice windows, small balcony"),
 'ruong2': (1152, 512, "low stone wall with small wooden gate, golden rice field behind, a scarecrow"),
 'trong2': (1024, 512, "#two short stubs of broken grey brick wall far apart, tufts of grass and a small pile of bricks between them, one bare wooden sign post"),
 # bản 12: nhà riêng của các hộ, đất ngoài rìa
 'dan1': (768, 640, "small farmer house, brown straw thatched roof, yellow mud wall, bamboo door, a string of dried corn hanging"),
 'dan2': (832, 640, "simple village house, grey tiled roof, white lime wall, two wooden windows, one wooden door"),
 'dan3': (704, 640, "tiny old wooden hut, patched bark roof, one door, one small window"),
 'dan4': (704, 832, "narrow two storey chinese townhouse, grey brick lower floor, wooden upper floor with paper lattice windows"),
 'dan5': (832, 704, "comfortable chinese courtyard house gate, white wall, black tiles, red door with two small lanterns"),
 'mo': (832, 640, "#front view of a mine entrance in a grey rock mound, square timber frame around a dark opening, a wooden cart full of ore"),
 'nghia': (832, 512, "#three old chinese grey stone grave tablets in a row on low grass mounds, incense sticks"),
 'hai': (960, 512, "#wild meadow bushes with green leaves, mushrooms and small red berries, a wicker basket"),
 'ben_do': (832, 512, "#small wooden pier on posts with one small sampan boat tied beside it, side view"),
 'ben_tau': (1024, 704, "#traditional chinese junk boat, flat wide wooden hull, one tall mast with a fan shaped battened tan sail made of horizontal bamboo strips, small arched mat roof cabin, moored at a short wooden pier, side view"),
 'bai_cat': (960, 480, "#sandy river bank with tall reeds, a woven fish trap and a fishing rod stuck in the sand"),
}
D = {'de': "blacksmith anvil on a wooden stump with a hammer resting on it", 'lo': "round bronze three legged alchemy furnace with lid and orange fire inside", 'thuoc': "stone mortar and pestle with green leaves", 'ruou': "round fat dark brown clay jar with wide body and short neck, mouth covered by red cloth tied with rope, square red paper on the belly", 'can': "wooden steelyard balance scale", 'tien': "string of ancient chinese bronze coins with square holes and a silver ingot", 'kiem': "two crossed chinese jian straight swords with red tassels", 'huong': "bronze incense burner with three incense sticks", 'sach': "stack of old thread bound books and a bamboo scroll", 'an': "green jade chinese seal stamp, square base with a small carved lion on top", 'ngai': "low wide chinese imperial dragon throne, rectangular carved golden back screen, red cushion", 'cong': "bronze gong hanging in a small wooden frame", 'ngua': "brown horse head with bridle, side view", 'bua': "auction wooden gavel on a round block", 'dan_ty': "chinese pipa lute", 'ga': "roast chicken on a plate", 'tra': "clay teapot with one small cup", 'xuc': "three ivory dice and a dark bowl", 'giuong': "folded blanket and pillow on a small wooden bed, simple", 'cuoc': "wooden hoe and a straw hat", 'cay': "small green ginseng plant with visible root", 'bep': "small clay stove with a cooking pot", 'moc': "small wooden stake with a blank board", 'ca': "fish hanging on a rope beside a net", 'mat_na': "black cloth mask and a short dagger", 'co': "triangular red pennant flag on a pole", 'quat': "folding fan painted with one pine branch", 'trong_da': "big round barrel drum, red painted wooden body, cream leather skin facing front, brass studs around the rim, on a wooden stand", 'hom': "wooden treasure chest with brass fittings, closed", 'mo': "buddhist prayer beads, a loop of dark brown wooden beads with a small tassel"}
a = sys.argv; hat = int(a[a.index('--hat') + 1]) if '--hat' in a else 1; chon = [k for k in a[1:] if k in N or (k[:2] == 'd_' and k[2:] in D)]
if '--ve' in a:
    import comfy
    for k in chon or [*N, *('d_' + d for d in D)]:
        (w, h, p) = (512, 512, D[k[2:]] + KD) if k[:2] == 'd_' and k[2:] in D else (N[k][0], N[k][1], (N[k][2][1:] + KD) if N[k][2][0] == '#' else N[k][2] + KN)
        comfy.gen(p, w // 32 * 32, h // 32 * 32, seed=30500 + hat, steps=6).convert('RGB').save(f'{W}/{k}.png')
C = {'canh_thon': "wide horizontal view of quiet countryside by a river, broad calm pale river winding along the lower part, sandy banks and reeds, empty gentle grass terraces above the river, one low grey rocky hill at the far right, distant misty mountains at the top", 'canh_thanh': "wide horizontal view outside an ancient chinese city, long grey city wall with one gate tower far in the background, broad calm pale river along the lower part, sandy banks, wide empty flat grass land between the wall and the river, low rocky hill at the far right"}
# nền của từng tab: cảnh xa, nhạt, để trống nhiều vì các mặt tiền đứng đè lên
NE = {'nen_thon_tat': "distant view of a small quiet riverside village nestled among misty hills, tiny thatched roofs far away", 'nen_thon_pho': "a wide empty dirt village market lane seen straight on, low earthen walls and a few bare bamboo poles far in the background, misty hills behind", 'nen_thon_quan': "a quiet village communal yard with one big old banyan tree at the far left edge, low brick wall in the distance, misty hills behind", 'nen_thon_dan': "a quiet village hamlet with bamboo hedges and low wattle fences in the distance, one bamboo grove at the far right edge, misty hills behind",
 'nen_thanh_tat': "distant skyline of a large ancient chinese walled city, many tiny grey roofs and one pagoda far away in mist", 'nen_thanh_pho': "a wide empty stone paved street of an ancient chinese city seen straight on, a faint row of distant grey roofs and cloth banners far away in mist", 'nen_thanh_quan': "a vast empty stone paved palace square, a faint distant long palace wall and gate roofs in mist, one stone lion at the far left edge", 'nen_thanh_dan': "a quiet residential alley district of an ancient chinese city, faint distant white walls with grey tiled tops in mist, one willow tree at the far right edge"}
if '--nen' in a:
    import comfy
    for k, p in NE.items():
        for i in (1, 2): comfy.gen("very wide horizontal background painting, " + p + ", chinese ink wash with light watercolor, very pale, low contrast, scenery only in the upper part, lower two thirds nearly empty pale ground, large empty areas, no people, no text, no seal", 1600, 736, seed=30700 + i, steps=6).convert('RGB').save(f'{W}/../{k}{i}.png')
if '--canh' in a:   # --canh vẽ 3 bản mỗi cảnh; --canh_chon <cảnh> <số> xuất
    import comfy
    for k, p in C.items():
        for i in (1, 2, 3): comfy.gen(p + ", chinese ink outline with light watercolor wash, soft muted green and beige, very few details, large empty areas, no buildings in the foreground, no people, no boats, no text, no seal", 1600, 736, seed=30600 + i, steps=6).convert('RGB').save(f'{W}/../{k}{i}.png')
if '--nen_xuat' in a:   # pha về màu giấy của khung, nét đậm nhất chỉ còn khoảng 1/5 để chữ và nhà đứng trên vẫn rõ
    import numpy as np
    for k, f in {'nen_thon_tat': 'nen_thon_tat2', 'nen_thon_pho': 'nen_thon_pho2', 'nen_thon_quan': 'nen_thon_quan2', 'nen_thon_dan': 'nen_thon_dan1', 'nen_thon_dat': 'canh_thon1', 'nen_thanh_tat': 'nen_thanh_tat2', 'nen_thanh_pho': 'nen_thanh_pho1', 'nen_thanh_quan': 'nen_thanh_quan1', 'nen_thanh_dan': 'nen_thanh_dan2', 'nen_thanh_dat': 'canh_thanh2'}.items():
        m = np.asarray(Image.open(f'{W}/../{f}.png').convert('RGB')).astype(float); g = np.clip(m / np.percentile(m, 80, axis=(0, 1)), 0, 1); t = 1 - g; t = .24 * (1 - np.exp(-t * 2.6))
        Image.fromarray((np.array([239, 231, 211]) * (1 - t)).astype('uint8')).save(f'{R}/{k}.webp', quality=82)
if '--canh_chon' in a:
    k, i = a[a.index('--canh_chon') + 1:][:2]; m = Image.open(f'{W}/../{k}{i}.png').convert('RGB'); m.save(f'{R}/{k}.webp', quality=80)
def tach(m):    # nền trắng nối với mép -> trong suốt; giữ mảng trắng bên trong hình
    g = m.convert('L').filter(ImageFilter.GaussianBlur(.6)); b = g.point(lambda v: 255 if v > 236 else 0); b = ImageChops.multiply(b, m.convert('HSV').split()[1].point(lambda v: 255 if v < 26 else 0)); w, h = m.size; q = Image.new('L', (w + 2, h + 2), 255); q.paste(b, (1, 1)); ImageDraw.floodfill(q, (0, 0), 128); q = q.crop((1, 1, w + 1, h + 1)).point(lambda v: 0 if v == 128 else 255)
    q = q.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)); o = m.convert('RGBA'); o.putalpha(q); bb = q.point(lambda v: 255 if v > 60 else 0).filter(ImageFilter.MinFilter(5)).getbbox(); return o.crop(bb)
if '--xuat' in a:
    J = {}
    for f in sorted(glob.glob(W + '/*.png')):
        k = os.path.basename(f)[:-4]; o = tach(Image.open(f).convert('RGB')); o.thumbnail((128, 128) if k[:2] == 'd_' else (560, 480), Image.LANCZOS); o.save(f'{R}/{k}.webp', quality=84); J[k] = o.size
    open(R + '/mt.js', 'w', encoding='utf-8', newline='\n').write('// sinh bởi tools/anh/t305_mat_tien.py --xuat: rộng, cao của từng hình\nwindow.MT = ' + json.dumps(J, separators=(',', ':')) + ';\n')
    print(len(J), sum(os.path.getsize(p) for p in glob.glob(R + '/*.webp')) // 1024, 'KB')
if '--bang' in a:
    F = sorted(glob.glob(R + '/*.webp')); 
    for ten, L, c, s in (('nha', [f for f in F if 'd_' != os.path.basename(f)[:2]], 8, 180), ('do', [f for f in F if 'd_' == os.path.basename(f)[:2]], 10, 110)):
        B = Image.new('RGB', (c * s, -(-len(L) // c) * s), '#c9bf9f'); d = ImageDraw.Draw(B)
        for i, f in enumerate(L): m = Image.open(f).convert('RGBA'); m.thumbnail((s - 10, s - 22)); X, Y = i % c * s, i // c * s; B.paste(m, (X + 5, Y + 16), m); d.text((X + 4, Y + 2), os.path.basename(f)[:-5], fill='#000')
        B.save(f'{W}/../bang_mt_{ten}.jpg', quality=85)
