"""t231: HÌNH 44 LOẠI ĐỊA ĐIỂM BÊN TRONG khu (khuon_dia_diem.json danh_muc), mỗi loại 3 phương án a-c, thuỷ mặc isometric.
Ra figure_lib/dia_diem_trong/<id>/<id>_<a-c>.png (+ cat/*.webp tách nền, bang_<nhóm>.jpg, manifest.json). Chạy: python t231_dia_diem_trong_hinh.py"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t229_dia_diem_hinh as D

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/figure_lib/dia_diem_trong'; os.makedirs(OUT, exist_ok=True)
DM = json.load(open(HERE + '/../../the_gioi/du_lieu/khuon_dia_diem.json', encoding='utf-8'))
P = {
 'hub': "a central town square paved with stone slabs with a well, a small shrine, a drum tower and a few stalls, roads leading away",
 'cong': "a town gate: a stone gateway tower with a double-eaved roof, a heavy wooden door, guard posts and short wall sections on both sides",
 'phuong_thi': "a bustling market street with cloth awnings over many stalls, hanging goods, baskets and barrels",
 'quan_tro': "a two-story wooden inn with a wide front, a hanging lantern, a banner and a stable beside it",
 'y_quan': "a small medicine shop with a hanging gourd sign, herbs drying on racks and a stone mortar",
 'tiem_ren': "a blacksmith forge shop with an anvil, a glowing furnace, bellows and hanging tools",
 'duoc_cac': "a grand pharmacy pavilion of two stories with walls of small drawers of herbs, a big gourd sign and a row of bronze cauldrons",
 'cong_phap_cac': "a library pavilion for martial arts manuals: a tall multi-story wooden hall with scroll shelves visible through open windows, stone steps and guardian stone lions",
 'tran_bao_cac': "a luxurious treasure pavilion with gilded eaves, red lacquer pillars, a display of jewels and weapons and cages of rare beasts at the front",
 'xuong_che_tac': "an open crafting workshop with workbenches, a kiln, hanging leather and rolls of cloth and bamboo",
 'nha_mon': "a government yamen hall with a red gate, two stone lions, a large drum and a courtyard",
 'diem_nhiem_vu': "a quest notice post: a wooden notice board covered with paper bounty notices under a small roof beside a clerk desk",
 'nha_lao': "a grim stone prison building with iron-barred windows, a heavy iron door and a guard tower",
 'vo_quan': "a martial arts school hall with a training courtyard, wooden dummies, weapon racks and a banner",
 'van_phong_the_luc': "a faction branch office: a modest two-courtyard building with a banner of the faction on a tall pole and a guarded gate",
 'tran_truyen_tong': "a teleportation array: a large circular stone platform engraved with glowing runes and eight stone pillars, faint blue light beams",
 'ben_tau': "a river wharf with a wooden pier, a moored sailing boat with a mat sail and stacked cargo",
 'nha_truong_thon': "a village chief house: a larger tile-roofed house with a courtyard, a notice board and a stone table under a tree",
 'bai_ngoai': "an outskirts clearing with grass, a woodcutter path, scattered trees, rocks and a small campfire",
 'mo': "a mine entrance in a rock face with wooden support beams, a mining cart on rails and piles of ore",
 'son_mon': "a martial sect mountain gate: a stone archway with a plaque at the foot of a long stone staircase climbing a cliff among pines",
 'nhiem_vu_duong': "a sect mission hall: a large wooden hall with a wall of hanging bamboo mission tablets and a clerk counter",
 'y_duong': "a sect infirmary: a quiet courtyard building with herb gardens, drying racks and a bubbling medicine cauldron",
 'tang_kinh_cac': "a sect scripture library: a tall multi-story pagoda-like pavilion storing scrolls, with a stone-paved courtyard and pines",
 'dien_chinh': "a sect main hall: a grand hall with a double-tiered roof, red pillars, wide stone steps, a large incense burner and two flagpoles",
 'dien_vo_truong': "a sect martial arena: a large square stone platform with weapon racks, a drum and spectator pavilions around",
 'noi_tu_luyen': "a cultivation cave on a cliff with a stone platform, a meditation cushion, faint glowing qi mist, a waterfall and old pines",
 'khu_de_tu': "disciple quarters: rows of plain tiled-roof dormitory houses around a courtyard with a well and laundry poles",
 'kho_vat_tu': "a supply storehouse: large grain and goods warehouses with thick doors, stacked sacks and crates, a guard post",
 'hau_son': "a restricted back mountain of a sect: a narrow path with a rope barrier and a sign, misty cliffs, ancient trees and a hidden shrine",
 'cong_gia_toc': "a noble clan gate: a grand red gate with stone lions, white walls with black tiled roofs and a plaque above",
 'dai_sanh': "a clan great hall: a large hall with a wide open front, carved beams, ancestral plaques and a stone courtyard",
 'vo_duong': "a clan martial hall: a wooden training hall with a yard, weapon racks and wooden dummies, a family banner",
 'duoc_vien': "a medicinal herb garden with neat raised beds of herbs, a small pavilion, drying racks and a stone pond",
 'cua_vao_an': "a concealed entrance: a rock face with a barely visible hidden door camouflaged by moss and bushes, a faint lantern",
 'sanh_chinh': "a main command chamber: a large rough hall or great tent with a map table, banners, weapon racks and a chair of leadership",
 'bai_tap': "a drilling ground of packed earth with training posts, stone lifting weights, weapon racks and straw targets",
 'hac_thi': "a black market alley: a narrow hidden alley with covered stalls, dim lanterns and tables of strange goods",
 'vung_ngoai': "the outer wilderness: open rocky ground with sparse trees, a trail, scattered bones and a few thorny bushes",
 'vung_sau': "the deep wilderness: dense dark forest and mist with huge twisted trees, a narrow trail and glowing mushrooms",
 'di_tich': "an ancient ruin: collapsed stone halls, a broken statue, a half-buried gate and a dark cave entrance covered with vines",
 'o_thu': "a monster lair: a large cave mouth with piled bones, giant claw marks, a nest of branches and a few scattered eggs",
 'diem_thu_thap': "a gathering spot: a small glade with medicinal herbs, mushrooms and berries, a mossy stone and a stream",
 'gieng_nuoc': "a desert oasis well: a stone well with a rope and bucket beside a small pool, palm trees and a few waiting camels",
}
assert set(P) == set(DM['danh_muc']), set(DM['danh_muc']) ^ set(P)
out = []
for i, (k, mt) in enumerate(P.items()):
    os.makedirs(f'{OUT}/{k}', exist_ok=True)
    for v in range(3):
        fn = f'{OUT}/{k}/{k}_{"abc"[v]}.png'
        if not os.path.exists(fn): comfy.gen(D.STY + mt + '.', 768, 768, seed=11000 + i * 5 + v, steps=6).save(fn); print('ok', fn, flush=True)
        D.OUT_BAK = D.OUT; D.OUT = OUT; D.cat(fn); D.OUT = D.OUT_BAK; out.append(f'{k}_{"abc"[v]}')
nhom = {}
for k, v in DM['danh_muc'].items(): nhom.setdefault(v.get('nhom') if isinstance(v, dict) else '?', []).append(k)
W = 192
for nh, ks in nhom.items():
    sh = Image.new('RGB', (3 * W, len(ks) * (W + 14)), (255, 255, 255)); dd = ImageDraw.Draw(sh)
    for r, k in enumerate(ks):
        for v in range(3): sh.paste(Image.open(f'{OUT}/{k}/{k}_{"abc"[v]}.png').resize((W, W)), (v * W, r * (W + 14) + 14)); dd.text((v * W + 3, r * (W + 14) + 1), f'{k}_{"abc"[v]}', fill=(0, 0, 0))
    sh.save(f'{OUT}/bang_{nh}.jpg', quality=85)
json.dump(DM['danh_muc'], open(OUT + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(out), 'ảnh')
