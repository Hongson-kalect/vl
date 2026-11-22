"""t229: HÌNH HIỂN THỊ điểm trên bản đồ (4 loại nút) và địa điểm bên trong (44 loại) theo phong cách thuỷ mặc của bản đồ. Nền magenta -> tách nền sau.
Chạy: python t229_dia_diem_hinh.py thu   (mẫu 4 nút x2 seed + 8 địa điểm -> figure_lib/dia_diem/thu.jpg)"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/figure_lib/dia_diem'; os.makedirs(OUT, exist_ok=True)
STY = ("small isometric three-quarter view landmark illustration of one single object, ancient Chinese wuxia setting, traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes, "
       "dry brush texture, centered, the whole object fully inside the frame with margin, solid flat magenta background #ff00ff, no ground shadow, no people, no text, no border. ")
NUT = {
 'thanh_tri': "a walled city with tall grey brick walls, a big gate tower with a double-eaved tiled roof, rows of tiled roofs and a pagoda inside the walls",
 'son_mon': "a martial sect mountain gate on a steep rocky mountain, a long stone staircase climbing to a stone archway and a tiered hall with upturned eaves among pines and mist",
 'the_gia': "a large noble family estate with white walls and black tiled roofs, a red gate with stone lions, several courtyard buildings with upturned eaves",
 'can_cu': "a hidden secret hideout in a wild rocky ravine, a few rough wooden huts and tents half hidden by dead trees and boulders, a faint smoke, a dark hidden cave mouth",
}
DD = {
 'phuong_thi': "a bustling market street corner with cloth awnings over stalls and hanging goods",
 'quan_tro': "a two-story wooden inn with a hanging lantern and a banner",
 'nha_mon': "a government yamen hall with a red gate, two stone lions and a drum",
 'tiem_ren': "a blacksmith forge shop with an anvil, glowing furnace and hanging tools",
 'y_quan': "a small medicine shop with a hanging gourd sign and herbs drying on racks",
 'nha_lao': "a grim stone prison building with iron-barred windows and a heavy door",
 'ben_tau': "a river wharf with wooden pier, a moored sailing boat with a mat sail and stacked cargo",
 'mo': "a mine entrance in a rock face with wooden support beams and a mining cart on rails",
}


def ve(ten, mo_ta, seed, w=768, h=768):
    fn = f'{OUT}/{ten}_{seed}.png'
    if not os.path.exists(fn): comfy.gen(STY + mo_ta, w, h, seed=seed, steps=8).save(fn); print('ok', fn, flush=True)
    return fn



import json, numpy as np
import t203_thu_mau_khoa as K
KHUON = {
 'trung_tam': "a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center",
 'thanh': "a large walled city with a gate tower, rows of tiled roofs and a tall watchtower",
 'tran': "a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate",
 'thon': "a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall",
 'tong_mon': "a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist",
 'the_gia': "a large noble family estate compound with high walls, a grand gate and several courtyard buildings",
 'can_cu': "a hidden rough hideout in a wild ravine with a few crude huts or tents half hidden by rocks and dead trees, faint smoke",
 'hac_thi': "a secret black market hidden in narrow alleys with covered stalls, dim hanging lanterns and a concealed entrance",
 'cam_dia': "a forbidden wild place with ruined stone gate, jagged rocks, twisted old trees, mist and a dark cave mouth",
}
NUOC = {
 'dai_duc': "Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars",
 'van_thuy': "southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows",
 'thiet_lan': "northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass",
 'sa_da': "desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand",
 'tuyet_son': "snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes",
 'van_diep': "tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle",
 'phu_hai': "island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast",
 'vung_dem': "neutral borderland style: weathered ruins and rough stone, wind-swept wilderness",
}
NV = {'thon': 3, 'tran': 3}


def tach_nen2(im):
    """Tách nền bằng màu lấy từ viền ảnh (nền magenta mỗi ảnh có sắc khác nhau): điểm gần màu nền và nối với viền -> trong suốt; điểm rất gần màu nền ở bất kỳ đâu cũng bỏ."""
    from scipy.ndimage import binary_propagation, binary_opening, gaussian_filter
    a = np.asarray(im.convert('RGB')).astype(float); b = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.median(b, 0); dist = np.sqrt(((a - bg) ** 2).sum(-1))
    near = dist < 75; seed = np.zeros_like(near); seed[:3] = True; seed[-3:] = True; seed[:, :3] = True; seed[:, -3:] = True
    m = binary_propagation(seed & near, mask=near) | (dist < 28)
    if (~m).mean() > 0.80:          # viền ảnh lẫn màu khác nền: lấy theo sắc hồng-magenta
        h, sa, v = K.hsv(a / 255); m = m | ((h > 0.78) & (h < 0.97) & (sa > 0.30) & (v > 0.40))
    al = gaussian_filter(binary_opening(~m, iterations=1).astype(float), 0.9)
    return Image.fromarray(np.dstack([a.astype(np.uint8), (np.clip(al, 0, 1) * 255).astype(np.uint8)]), 'RGBA')


def khu_hong(a):
    """Khử vệt hồng của nền magenta còn sót ở viền: điểm có sắc hồng (không phải đỏ) -> giảm bão hoà và giảm độ đục theo độ hồng."""
    arr = np.asarray(a).astype(float); rgb = arr[..., :3] / 255; al = arr[..., 3] / 255
    h, sa, v = K.hsv(rgb); k = ((h > 0.79) & (h < 0.965)).astype(float) * np.clip((sa - 0.12) / 0.38, 0, 1)
    gray = rgb.mean(-1, keepdims=True); rgb2 = rgb * (1 - 0.8 * k[..., None]) + gray * 0.8 * k[..., None]
    al2 = al * (1 - 0.92 * k)
    return Image.fromarray(np.dstack([np.clip(rgb2, 0, 1) * 255, np.clip(al2, 0, 1) * 255]).astype(np.uint8), 'RGBA')


def cat(fn, hong=False):
    im = Image.open(fn).convert('RGB'); a = tach_nen2(im)
    if hong: a = khu_hong(a)
    bb = a.getbbox()
    if not bb: return
    a = a.crop(bb); k = 512 / max(a.size); a = a.resize((max(1, int(a.width * k)), max(1, int(a.height * k))), Image.LANCZOS)
    os.makedirs(OUT + '/cat', exist_ok=True); a.save(OUT + '/cat/' + os.path.basename(fn).replace('.png', '.webp'), quality=90)


def tat_ca():
    d = json.load(open(HERE + '/../../the_gioi/du_lieu/dia_diem_khu.json', encoding='utf-8'))['khu']
    combos = sorted({(x['khuon'], x['quoc_gia']) for x in d}); out = []
    for kh, nuoc in combos:
        os.makedirs(f'{OUT}/{kh}', exist_ok=True)
        for v in range(NV.get(kh, 2)):
            ten = f'{kh}/{kh}_{nuoc}_{"abc"[v]}'; fn = f'{OUT}/{ten}.png'
            if not os.path.exists(fn):
                comfy.gen(STY + KHUON[kh] + '. ' + NUOC[nuoc] + '.', 768, 768, seed=8000 + len(out) * 7 + v, steps=8).save(fn); print('ok', fn, flush=True)
            cat(fn); out.append(ten)
    W = 192
    for kh in sorted({c[0] for c in combos}):
        fs = sorted(f for f in out if f.startswith(kh + '/')); cols = 6; rows = (len(fs) + cols - 1) // cols
        sh = Image.new('RGB', (cols * W, rows * (W + 14)), (255, 255, 255)); dd = ImageDraw.Draw(sh)
        for i, t in enumerate(fs):
            x, y = (i % cols) * W, (i // cols) * (W + 14); sh.paste(Image.open(f'{OUT}/{t}.png').resize((W, W)), (x, y + 14)); dd.text((x + 3, y + 1), t.split('/')[1], fill=(0, 0, 0))
        sh.save(f'{OUT}/bang_{kh}.jpg', quality=86)
    json.dump(out, open(OUT + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(out), 'ảnh')


if __name__ == '__main__' and sys.argv[1:2] == ['all']:
    tat_ca(); sys.exit()
if __name__ == '__main__':
    items = [(k, v, s) for k, v in NUT.items() for s in (1, 2)] + [(k, v, 1) for k, v in DD.items()]
    W = 256; cols = 6; rows = (len(items) + cols - 1) // cols; sh = Image.new('RGB', (cols * W, rows * (W + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for i, (k, v, s) in enumerate(items):
        im = Image.open(ve(k, v, s)); x, y = (i % cols) * W, (i // cols) * (W + 16); sh.paste(im.resize((W, W)), (x, y + 16)); d.text((x + 3, y + 2), f'{k} {s}', fill=(0, 0, 0))
    sh.save(OUT + '/thu.jpg', quality=88); print('->', OUT + '/thu.jpg')
