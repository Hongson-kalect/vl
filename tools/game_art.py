"""Vẽ ảnh nền / công trình cho bản đồ game bằng ComfyUI (dùng tools/anh/comfy.py). Ra game/art/.
Dùng: python game_art.py bg_world [seed ...]   |   python game_art.py sprites [tên ...]"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anh'))
from comfy import gen
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'art'); os.makedirs(ART, exist_ok=True)
STYLE = 'Chinese ink wash painting on pale aged paper, bold black ink brush strokes, grey ink wash shading, muted earthy colours, wuxia style, no text, no writing, no seals. '
BG = {
 'town': STYLE + 'Aerial three-quarter bird eye view of the empty ground inside a walled Chinese town: packed earth streets crossing in the middle, a stone plaza, grey city wall running along the top and right edges, patches of grass and a few trees. Completely empty ground, no buildings, no houses, no people, no stalls.',
 'world': STYLE + 'Aerial bird\'s-eye view of a mountain region map, wide landscape. Left side: a flat plain with a river. Centre bottom: a dense pine forest. Upper centre: steep rocky mountains with dark cliffs. Far right: tall jagged mountain peaks with mist. Empty land, no buildings, no roads, no people, no towns.',
}
SPR_TOWN = {
 'nha': 'a small humble blacksmith family home, one storey tiled roof with a courtyard fence',
 'cho': 'a busy open-air market square with several cloth-roofed stalls, sacks and baskets, no people',
 'tuu_lau': 'a two-storey Chinese tavern with upturned eaves, red lanterns and a hanging wine banner',
 'y_quan': 'a traditional Chinese herbal medicine clinic, one storey, wooden shelves visible, herbs drying at the front',
 'vo_quan': 'a martial arts school hall with a large open training yard, weapon racks and wooden practice dummies, no people',
 'lo_ren': 'a blacksmith forge with a stone chimney and smoke, anvil and glowing furnace at the front',
 'nha_mon': 'a Chinese county magistrate yamen government office, grand gate with drum and lions, tiled roofs, courtyard',
 'trieu_phu': 'a wealthy merchant mansion with high white walls, ornate gate, multiple courtyards and tiled roofs',
 'mieu': 'a small ruined earth-god temple with a broken roof, tattered cloth, beggar mats outside, no people',
 'cong_thanh': 'a stone city gate tower with a wide arched gateway in a thick wall, wooden doors, battlements',
}
IN_PRE = STYLE + 'Wide front view of an interior scene, eye-level, empty of people and animals, a clear open floor area across the bottom third of the picture. Scene: '
INNER = {
 'nha': 'the inside of a humble blacksmith family home: bare earthen floor, a plain wooden bed, a small table with a lamp, a few tools hanging on the wall',
 'cho': 'a crowded open-air town market street with cloth-roofed stalls on both sides full of goods, sacks, baskets, hanging meat and vegetables, packed earth ground',
 'tuu_lau': 'the ground floor of a Chinese tavern: wooden tables and benches, wine jars along the counter, red lanterns, a staircase to the upper floor',
 'y_quan': 'inside a traditional Chinese herbal medicine clinic: wall of small drawers of herbs, a counter with scales, hanging dried herbs, a low examination bed',
 'vo_quan': 'a martial arts school training hall: wooden floor, weapon racks of spears and swords, wooden training dummies, a banner on the back wall',
 'lo_ren': 'inside a blacksmith forge: glowing furnace, anvil, hammers and tongs on the wall, bellows, sparks, dark soot-stained walls',
 'nha_mon': 'a county magistrate government hall: raised desk with brush stand and seal, a screen behind, red pillars, rows of rods, stern formal atmosphere',
 'trieu_phu': 'a rich merchant mansion main hall: carved wooden furniture, silk screens, porcelain vases, hanging scrolls, lacquered pillars, luxurious',
 'mieu': 'a ruined earth-god temple interior: a cracked stone statue on an altar with dusty incense, broken roof letting in light, straw mats on the floor',
 'cong_thanh': 'the inside of a thick stone city gate passage looking out through the arch to the road beyond, guard post with spears, torches on the walls',
 'rung': 'a forest clearing with tall pine trees, a small trail and an old hunting lodge in the distance, dappled light',
 'mo': 'inside an abandoned mine tunnel: wooden support beams, rail tracks with a broken cart, rough rock walls, dim lantern light, darkness ahead',
 'trai': 'inside a bandit stronghold great hall: rough timber pillars, a tiger-skin chair on a dais, weapons on the walls, dark banners, wine barrels',
}
SPR = {   # công trình / điểm trên bản đồ lớn: vẽ riêng trên nền giấy trắng rồi tách nền
 'town': 'a walled Chinese mountain town seen from above at three-quarter view, grey tiled roofs packed inside a square city wall with a gate tower, small and compact',
 'forest': 'a small wooden hunting lodge with a thatched roof among a few tall pine trees, three-quarter view from above',
 'mine': 'an abandoned mine entrance dug into a rocky cliff, wooden support beams, a broken cart, three-quarter view from above',
 'camp': 'a bandit mountain stronghold, wooden palisade walls and a watchtower with a dark banner, on a rocky hill, three-quarter view from above',
}
SPR_PRE = STYLE + 'One single isolated subject centred on a plain empty white paper background, nothing else, no ground texture, no landscape around it, no shadow on the background. Subject: '
if __name__ == '__main__':
    if sys.argv[1] == 'inner':
        for k in (sys.argv[2:] or INNER):
            for sd in (1, 2):
                im = gen(IN_PRE + INNER[k], 1344, 768, sd); p = os.path.join(ART, f'in_{k}_{sd}.png'); im.save(p); print(p, flush=True)
        sys.exit()
    if cmd_ := (sys.argv[1] == 'sprites'):
        ALL = dict(SPR, **SPR_TOWN)
        for k in (sys.argv[2:] or SPR):
            for sd in (1, 2):
                im = gen(SPR_PRE + ALL[k], 768, 768, sd); p = os.path.join(ART, f'raw_{k}_{sd}.png'); im.save(p); print(p, flush=True)
        sys.exit()
    cmd = sys.argv[1]
    if cmd.startswith('bg_'):
        k = cmd[3:]
        for s in (sys.argv[2:] or ['1']):
            im = gen(BG[k], 1344, 768, int(s)); p = os.path.join(ART, f'bg_{k}_{s}.png'); im.save(p); print(p, flush=True)
