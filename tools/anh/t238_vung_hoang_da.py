"""t238: ICON + NỀN cho 23 VÙNG YÊU THÚ và cho địa điểm do sự kiện sinh ra trên bản đồ lớn (BÍ CẢNH HANG x8 sinh thái, DI TÍCH x6 sinh thái). Mỗi thứ 3 phương án a-c, 6 bước, prompt khẳng định.
Ra figure_lib/vung_hoang_da/: scene/<loại>_<khoá>_<a-c>.png (1344x768, + thumb/), icon/<loại>_<khoá>_<a-c>.png (768, nền magenta; + cat/*.webp tách nền), manifest.json (VY -> nhóm icon).
Chạy lại được (bỏ qua ảnh có sẵn). python t238_vung_hoang_da.py"""
import os, sys, json
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t229_dia_diem_hinh as D, t237_nen_trong as N, t236_xuat_nen_demo as X

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; OUT = L + '/vung_hoang_da'
for d in ('scene', 'scene/thumb', 'icon', 'cat'): os.makedirs(f'{OUT}/{d}', exist_ok=True)
STY_SCENE = N.STY3.replace(', plain bare walls and plain doors', '')
ICON = D.STY      # icon nhỏ isometric trên nền magenta (đã dùng cho điểm bản đồ)

VY = {
 'VY-01': ('co_chien_truong', "an ancient battlefield at a mountain pass: broken spears and rusted weapons stuck in cracked dry ground, bleached bones, bare pole stumps, a heavy grey sky"),
 'VY-02': ('dam_lay', "a poisonous swamp: dark still water, twisted dead trees, drifting green mist, giant lily pads, a dry mud bank in front"),
 'VY-03': ('sa_mac_thanh_co', "a buried ancient desert city in a sandstorm: half-buried ruined walls and towers, swirling yellow sand, clear sandy ground"),
 'VY-04': ('hap_coc_nui', "a sheer canyon: towering cliffs around a narrow gorge, waterfalls and mist, a rocky floor"),
 'VY-05': ('bien_dao', "a desolate sea shore: a rocky beach with towering dark waves and heavy fog, a few wrecked boat planks, a wide empty beach"),
 'VY-06': ('co_mo_hang', "an ancient tomb entrance: a stone tomb gate half buried in a hillside, a stone path lined with broken statues, dark mist"),
 'VY-07': ('bang_tuyet', "an eternal ice cave: a huge cave of blue ice with hanging icicles and a frozen floor"),
 'VY-08': ('bang_tuyet', "a far-north forbidden wasteland: an endless snowfield with jagged black rocks, a lone stone gate and a pale sky"),
 'VY-09': ('hap_coc_nui', "a supreme cloud-piercing peak: a narrow stone path along a cliff above a sea of clouds, a sharp summit piercing the clouds"),
 'VY-10': ('co_mo_hang', "a border hillside with ancient tomb ruins and cave mouths: collapsed tomb walls, dry grass, dark cave openings"),
 'VY-11': ('nui_lua', "the rim of a smoking volcano crater: black rock plateau with glowing lava cracks and drifting ash"),
 'VY-12': ('nui_lua', "a fiery canyon: a narrow canyon of orange-red rock with lava streams at the bottom and drifting ash"),
 'VY-13': ('hap_coc_nui', "a maze of dark rock pillars and cave entrances on a black ridge, narrow passages and mist"),
 'VY-14': ('rung_than', "a sacred forest: giant ancient trees with glowing moss, a dark ridge behind, a forest clearing in front"),
 'VY-15': ('co_mo_hang', "a great cliff face with a mausoleum carved into the mountain, long stone steps leading up, mist"),
 'VY-16': ('hap_coc_nui', "a rugged iron-colored mountain range with rust-red rocks and a narrow mining road, a clear dusty flat in front"),
 'VY-17': ('thao_nguyen', "a border steppe: endless wind-swept grassland under a huge open sky, a few felt tents far away"),
 'VY-18': ('rung_than', "a dense dark jungle valley: hanging vines, a misty ravine and a narrow trail, a small clearing in front"),
 'VY-19': ('dam_lay', "a marsh of bubbling colored pools: strange toxic mushrooms and reeds, mist, a firm mud bank in front"),
 'VY-20': ('bang_tuyet', "a snow-covered summit: wind-carved ice ridges and a narrow trail across deep snow"),
 'VY-21': ('sa_mac_thanh_co', "a leaning ancient stone tower rising from the dunes, sand-buried steps, a wide empty sandy flat in front"),
 'VY-22': ('rung_than', "lush southern jungle mountains: terraced greenery, waterfalls and mist, a stone path in front"),
 'VY-23': ('bien_dao', "a desolate rocky island with a large dark cave mouth hung with stalactites, waves on the rocks, a bare shore in front"),
}
ICON_NHOM = {
 'co_chien_truong': "a small diorama of an ancient battlefield with broken spears and rusted weapons stuck in cracked ground and bare pole stumps and bleached bones",
 'dam_lay': "a small diorama of a poisonous swamp with dark water, dead twisted trees and green mist",
 'sa_mac_thanh_co': "a small diorama of a half-buried ancient desert city with ruined walls and a leaning tower in the sand",
 'hap_coc_nui': "a small diorama of a steep canyon with towering cliffs, a narrow gorge, a waterfall and mist",
 'bien_dao': "a small diorama of a rocky sea cove with swirling waves, a small wrecked boat and dark fog",
 'co_mo_hang': "a small diorama of an ancient tomb entrance in a hillside with broken statues and a dark cave mouth",
 'nui_lua': "a small diorama of a smoking volcano crater with glowing lava cracks",
 'bang_tuyet': "a small diorama of an ice cave in a snow mountain with icicles and snow",
 'rung_than': "a small diorama of a sacred ancient forest with giant glowing-moss trees and a dark ridge",
 'thao_nguyen': "a small diorama of a windswept steppe with tall grass and a few distant felt tents",
}
SINH_THAI = {'nui': 'a rocky mountain', 'rung': 'a forest', 'rung_ram': 'a dense jungle', 'hoang_mac': 'a barren desert wasteland', 'bang_nguyen': 'an ice tundra', 'nui_tuyet': 'a snowy mountain',
             'dam_lay': 'a swamp', 'sa_mac': 'sand dunes', 'thao_nguyen': 'an open grassland', 'dong_bang': 'a frozen plain'}
BC = ['nui', 'rung', 'rung_ram', 'hoang_mac', 'bang_nguyen', 'nui_tuyet', 'dam_lay', 'sa_mac']
DT = ['hoang_mac', 'sa_mac', 'nui', 'rung', 'thao_nguyen', 'dong_bang']


def thumb(fn):
    im = Image.open(fn).convert('RGB'); im.thumbnail((480, 270)); im.save(f'{OUT}/scene/thumb/{os.path.basename(fn)[:-4]}.webp', quality=82)


def scene(ten, mota, seed):
    fn = f'{OUT}/scene/{ten}.png'
    if not os.path.exists(fn):
        for t in range(5):
            im = comfy.gen(STY_SCENE + mota + '.', 1344, 768, seed=seed + 1000 * t, steps=6)
            if not X.vung_dau_an(im.convert('RGB')): break
        im.save(fn); print('ok', ten, flush=True)
    if not os.path.exists(f'{OUT}/scene/thumb/{ten}.webp'): thumb(fn)


def icon(ten, mota, seed):
    fn = f'{OUT}/icon/{ten}.png'
    if not os.path.exists(fn): comfy.gen(ICON + mota + '.', 768, 768, seed=seed, steps=6).save(fn); print('ok icon', ten, flush=True)
    D.OUT = OUT; D.cat(fn, hong=True)


def main():
    n = 0
    for g, mt in ICON_NHOM.items():
        for v in range(3): icon(f'vy_{g}_{"abc"[v]}', mt, 51000 + n * 5 + v); n += 1
    for i, (k, (g, mt)) in enumerate(VY.items()):
        for v in range(3): scene(f'vy_{k}_{"abc"[v]}', mt, 52000 + i * 5 + v)
    for loai, ds, lab in (('bicanh', BC, 'a hidden cave realm: a glowing cave mouth with faint mist'), ('ditich', DT, 'ancient ruins: collapsed stone halls, a broken statue and a half-buried gate')):
        for i, e in enumerate(ds):
            ic = f"a small diorama of {lab} set in {SINH_THAI[e]}"
            sc = f"{lab}, set in {SINH_THAI[e]}, the scene seen from ground level with a large clear empty ground in front"
            for v in range(3):
                icon(f'{loai}_{e}_{"abc"[v]}', ic, 53000 + (0 if loai == 'bicanh' else 500) + i * 5 + v)
                scene(f'{loai}_{e}_{"abc"[v]}', sc, 54000 + (0 if loai == 'bicanh' else 500) + i * 5 + v)
    man = {'vy_nhom_icon': {k: v[0] for k, v in VY.items()}, 'icon_nhom': list(ICON_NHOM), 'bicanh_sinh_thai': BC, 'ditich_sinh_thai': DT, 'vy_ten': {}}
    vz = json.load(open(HERE + '/../../the_gioi/du_lieu/vung_yeu_thu_khu.json', encoding='utf-8'))['vung']; man['vy_ten'] = {x['id']: x['ten'] for x in vz}
    json.dump(man, open(OUT + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('xong')


if __name__ == '__main__': main()
