"""t230: HÌNH TRỤ SỞ riêng cho 8 thế lực C0 + 12 thế lực C1 (3 phương án a-c). Ra figure_lib/the_luc_lon/<mã>_<a-c>.png (+ cat/*.webp tách nền, bang_c0.jpg, bang_c1.jpg, manifest.json). Chạy: python t230_the_luc_lon_hinh.py"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t229_dia_diem_hinh as D

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/figure_lib/the_luc_lon'; os.makedirs(OUT, exist_ok=True)
TL = {
 'C0-01': ("Huyền Ảnh Vệ & Ngân Hình Môn", "a grim imperial secret police headquarters of black brick walls, an iron-studded red lacquer gate, a watchtower, long black banners with a fierce emblem, Han Chinese style"),
 'C0-02': ("Triều Đình Đại Dực", "a grand imperial palace complex with yellow glazed tile roofs, vermilion walls, white marble terraces, a great hall with stacked roofs, ministry halls and a guarded gate, Han Chinese style"),
 'C0-03': ("Hội Đồng Thành Bang Vân Thủy", "a grand council hall on a river island among canals, white walls and dark roofs, banners of many city-states, stone bridges and a wharf with merchant ships"),
 'C0-04': ("Vương Đình Đại Hãn", "a huge golden royal felt tent surrounded by many smaller round tents, wolf banners, a timber palisade and a horse herd on the steppe"),
 'C0-05': ("Sa Hoàng Minh Chủ Phủ", "a sand-colored fortress palace with domes and minarets, an arched gate, an oasis pond with palm trees and camels"),
 'C0-06': ("Viện Tăng Già Tuyết Sơn", "a huge snow-mountain monastery with white walls and gold-roofed temples climbing a cliff by stone stairs, prayer flags, deep snow"),
 'C0-07': ("Hội Tù Trưởng Vạn Diệp", "a large dark-wood stilt longhouse council hall with a high thatched roof, totem poles, bronze drums and a jungle village around it"),
 'C0-08': ("Huyền Phủ Võ Sĩ Đoàn", "an island harbor castle with a multi-tier white-walled keep with dark curved roofs on a stone base, a moat, samurai banners and pine trees"),
 'C1-01': ("Càn Khôn Đạo Minh", "a taoist temple complex on a mountain with an octagonal bagua hall, a tall pagoda, incense smoke and yin-yang symbols"),
 'C1-02': ("Thiên Cơ Khôi Lỗi Các", "a desert workshop fortress with giant brass gears, wooden puppet figures standing guard, steam pipes and sand-colored walls"),
 'C1-03': ("Thiên Ngoại Lâu", "a dark assassin tower: a tall black multi-story pagoda with no windows in a deadly narrow canyon, black banners, red lanterns and mist"),
 'C1-04': ("Thiên Nhĩ Các", "a spy pavilion: an elegant riverside tea-house tower with many small paper lanterns, carrier pigeon lofts and a bridge over a canal"),
 'C1-05': ("Cửu Châu Thương Minh", "a great merchant guild headquarters with gold-trimmed roofs, abacus emblem banners, warehouses and a wharf with many cargo ships"),
 'C1-06': ("Thiên Lang Minh", "a wolf-clan war camp with a wolf-head totem gate, a bone-and-timber palisade, felt tents and wolf banners"),
 'C1-07': ("Hắc Thiên Ma Giáo", "a demon cult temple of black stone with glowing red runes, skull motifs and black flags under dark storm clouds in a desert canyon"),
 'C1-08': ("Vạn Thảo Đan Minh", "a grand alchemist alliance hall: a large white-stone multi-story pavilion with green glazed tiles at the center of a mountain valley, four big bronze alchemy cauldrons with green smoke rising in the courtyard, terraced herb gardens in front, a stone stairway and a snowy peak behind"),
 'C1-09': ("Cổ Thần Minh", "a shaman cult village built in a giant ancient tree with serpent and insect totems, bone wind chimes and a mossy stone altar in jungle mist"),
 'C1-10': ("Thất Tinh Hải Minh", "a pirate free port town: dozens of rickety wooden stilt buildings and taverns crowded on a rocky bay, a large central warehouse flying a black flag with seven stars, several black-sailed warships moored at wooden docks, hanging lanterns"),
 'C1-11': ("Trấn Hải Bát Phương Tiêu Cục", "an escort agency fortress compound at a harbor: a large gate house with a big banner and an eight-direction compass emblem, tiled roofs of a main hall and warehouses, a courtyard stacked with cargo crates and loaded carts with flags, a stone quay with a cargo ship"),
 'C1-12': ("Vạn Lực Dung Binh Binh Đoàn", "a mercenary company fortress: a palisade-walled barracks compound with a tall central watchtower, rows of timber barracks and a tiled-roof command hall, a big training yard with weapon racks and straw dummies, many different colorful flags on poles"),
}
out = []
for i, (ma, (ten, mt)) in enumerate(TL.items()):
    for v in range(3):
        fn = f'{OUT}/{ma}_{"abc"[v]}.png'
        if not os.path.exists(fn): comfy.gen(D.STY + mt + '.', 768, 768, seed=(9500 if ma in ('C1-08', 'C1-10', 'C1-11', 'C1-12') else 9000) + i * 5 + v, steps=8).save(fn); print('ok', fn, flush=True)
        D.OUT_BAK = D.OUT; D.OUT = OUT; D.cat(fn); D.OUT = D.OUT_BAK; out.append(f'{ma}_{"abc"[v]}')
W = 256
for t in ('C0', 'C1'):
    ks = [k for k in TL if k.startswith(t)]; sh = Image.new('RGB', (3 * W * 1, len(ks) * (W + 14)), (255, 255, 255)); dd = ImageDraw.Draw(sh)
    for r, k in enumerate(ks):
        for v in range(3):
            sh.paste(Image.open(f'{OUT}/{k}_{"abc"[v]}.png').resize((W, W)), (v * W, r * (W + 14) + 14)); dd.text((v * W + 3, r * (W + 14) + 1), f'{k}{"abc"[v]} {TL[k][0]}', fill=(0, 0, 0))
    sh.save(f'{OUT}/bang_{t.lower()}.jpg', quality=86)
json.dump({k: v[0] for k, v in TL.items()}, open(OUT + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(out), 'ảnh')
