"""t237: ẢNH NỀN CẢNH BÊN TRONG 44 loại địa điểm, VẼ TỪ MÔ TẢ (không dùng ảnh tham chiếu/icon), mỗi loại 3 phương án a-c, 1344x768, nhìn ngang tầm mắt,
nửa dưới là nền trống rộng cho NPC đứng, KHÔNG chữ (biển hiệu/cờ trơn), KHÔNG dấu ấn/chữ ký.
Ra figure_lib/nen_trong/<id>_<a-c>.png, thumb/<id>_<a-c>.webp (480px), bang_<nhóm>.jpg. Chạy lại được (bỏ qua ảnh có sẵn). python t237_nen_trong.py"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; OUT = L + '/nen_trong'; os.makedirs(OUT + '/thumb', exist_ok=True)
STY = ("traditional Chinese ink wash painting (thuy mac) with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, "
       "wide 16:9 composition, ground-level eye-height view, the lower 40 percent of the picture is a large clear empty floor or ground area with nothing on it, "
       "no people and no animals unless stated, absolutely no writing of any kind: every banner, sign, plaque, scroll and lantern is blank plain cloth or wood without any characters or letters, "
       "no seal stamp, no signature, plain blank paper at the edges. ")
S = {
 'hub': "the central square of a town seen from street level: a wide stone-paved plaza with a well and a small shrine, a drum tower at the far side and shops with awnings along both sides",
 'cong': "standing in front of a town gate seen from outside: a massive stone gate tower with a double-eaved roof in the center, wall sections to both sides, a wide dirt road leading up to it",
 'phuong_thi': "a bustling market street: stalls with cloth awnings and baskets of goods lining both sides, a wide open lane down the middle",
 'quan_tro': "the front yard of a two-story wooden inn: the inn at the back with a hanging lantern, a stable on one side, a wide open courtyard in front",
 'y_quan': "the frontage of a small medicine shop on a quiet lane: herbs drying on racks along the wall, a hanging gourd, open paved ground in front",
 'tiem_ren': "an open-fronted blacksmith forge at the back with a glowing furnace, an anvil and hanging tools, a wide open dirt yard in front",
 'duoc_cac': "a grand two-story pharmacy hall with walls of small herb drawers visible through wide open doors, bronze cauldrons at the sides, a large stone-paved courtyard in front",
 'cong_phap_cac': "a tall multi-story library pavilion for martial arts scrolls at the back with shelves visible through windows, stone steps with guardian lions, a wide courtyard in front",
 'tran_bao_cac': "a luxurious treasure pavilion with gilded eaves and red lacquer pillars at the back, displays of jewels and weapons, a large empty marble courtyard in front",
 'xuong_che_tac': "an open crafting workshop yard with workbenches, a kiln and racks along the sides and a big open floor in the middle",
 'nha_mon': "the front courtyard of a government yamen: a red gate hall at the back with two stone lions and a large drum, a wide empty courtyard in front",
 'diem_nhiem_vu': "a notice plaza: a big wooden board covered with blank paper notices under a small roof at one side, a clerk desk, wide empty paved ground",
 'nha_lao': "a grim prison yard with high stone walls, a heavy iron-barred door and a guard tower, bare stone ground in front",
 'vo_quan': "the training courtyard of a martial arts school: a hall at the back, weapon racks and wooden dummies along the sides, a big clear flat yard",
 'van_phong_the_luc': "a faction branch office compound: a modest two-courtyard building behind a gate, a tall pole with a plain blank banner, an empty courtyard in front",
 'tran_truyen_tong': "a teleportation array plaza: a huge circular stone platform with glowing blue runes in its center and eight stone pillars around it, an open stone plaza",
 'ben_tau': "a river wharf: a wooden pier extending to the water at the side, moored sailing boats, stacked cargo at the edges, wide empty wharf planks in front",
 'nha_truong_thon': "a village chief's house yard: a larger tile-roofed house at the back with an old tree, a stone table, a wide dirt yard",
 'bai_ngoai': "an outskirts clearing: open grass with a woodcutter's path, scattered trees and rocks, a small campfire at the side, a wide empty meadow",
 'mo': "a mine entrance in a rock face at the back with wooden support beams, a rail cart and ore piles at the sides, a wide flat dirt yard in front",
 'son_mon': "a martial sect mountain gate: a stone archway at the foot of a long staircase climbing a misty cliff with pines, a wide stone-paved plaza in front",
 'nhiem_vu_duong': "a sect mission hall: a large wooden hall at the back with blank bamboo tablets hanging inside, a wide stone courtyard",
 'y_duong': "a sect infirmary courtyard: a quiet building at the back, herb gardens and drying racks along the sides, an open paved yard",
 'tang_kinh_cac': "a sect scripture pavilion: a tall multi-story pavilion at the back with scroll shelves, pines at the sides, a wide stone courtyard",
 'dien_chinh': "a sect main hall: a grand double-tiered hall with red pillars at the top of wide stone steps, a big incense burner, a huge empty courtyard",
 'dien_vo_truong': "a sect martial arena: a huge square stone platform in the foreground, weapon racks and spectator pavilions at the sides",
 'noi_tu_luyen': "a cultivation cave: a wide stone ledge in front of a cave mouth with faint glowing qi mist, a cliff with a waterfall and old pines",
 'khu_de_tu': "disciple quarters: rows of plain tile-roofed dormitory houses around a large courtyard with a well and laundry poles, a wide empty yard",
 'kho_vat_tu': "a supply storehouse yard: big grain and goods warehouses with thick doors, sacks and crates stacked at the sides, a wide empty yard",
 'hau_son': "a restricted back mountain of a sect: a narrow path with a rope barrier, misty cliffs, ancient trees and a hidden shrine in the distance, a clearing in front",
 'cong_gia_toc': "a noble clan gate: a grand red gate with stone lions, white walls with black tiled roofs, a wide stone-paved forecourt",
 'dai_sanh': "a clan great hall: a large hall with a wide open front, carved beams and blank ancestral tablets, a stone courtyard in front",
 'vo_duong': "a clan martial hall: a wooden training hall with a yard, weapon racks and wooden dummies along the sides, a big clear yard",
 'duoc_vien': "a medicinal herb garden: neat raised beds of herbs on both sides, a small pavilion, a stone pond, a wide empty path in front",
 'cua_vao_an': "a concealed entrance: a rock face with a hidden door camouflaged by moss and bushes, a faint lantern, a small clearing",
 'sanh_chinh': "inside a large rough command tent seen from inside: a map table, weapon racks and plain blank banners along the sides, a large empty floor in front",
 'bai_tap': "a drilling ground of packed earth: training posts, stone weights, weapon racks and straw targets at the sides, a huge empty ground",
 'hac_thi': "a hidden black market alley: a narrow alley with covered stalls and dim lanterns on both sides, an empty lane in front",
 'vung_ngoai': "the outer wilderness: open rocky ground with sparse trees, a trail, scattered bones and thorny bushes, a wide empty flat ground",
 'vung_sau': "the deep wilderness: dense dark forest and mist, huge twisted trees, a narrow trail and glowing mushrooms, a small clearing in front",
 'di_tich': "an ancient ruin: collapsed stone halls, a broken statue, a half-buried gate and a cave entrance covered with vines, an open flagstone area in front",
 'o_thu': "a monster lair: a large cave mouth with piled bones, giant claw marks and a nest, a bare cave floor in front",
 'diem_thu_thap': "a gathering spot: a small glade with medicinal herbs, mushrooms and berries, a mossy stone and a stream, open grassy ground",
 'gieng_nuoc': "a desert oasis well plaza: a stone well beside a pool with palm trees at one side and a few camels, low sand-colored houses far away, a wide empty sandy plaza",
}


def main():
    DM = json.load(open(HERE + '/../../the_gioi/du_lieu/khuon_dia_diem.json', encoding='utf-8'))['danh_muc']
    assert set(S) == set(DM), set(S) ^ set(DM)
    for i, (k, mt) in enumerate(S.items()):
        for v in range(3):
            fn = f'{OUT}/{k}_{"abc"[v]}.png'
            if not os.path.exists(fn): comfy.gen(STY + mt + '.', 1344, 768, seed=21000 + i * 5 + v, steps=6).save(fn); print('ok', fn, flush=True)
            tf = f'{OUT}/thumb/{k}_{"abc"[v]}.webp'
            if not os.path.exists(tf): im = Image.open(fn).convert('RGB'); im.thumbnail((480, 270)); im.save(tf, quality=82)
    nhom = {}
    for k, v in DM.items(): nhom.setdefault(v.get('nhom') if isinstance(v, dict) else '?', []).append(k)
    W, H = 336, 189
    for nh, ks in nhom.items():
        sh = Image.new('RGB', (3 * W, len(ks) * (H + 12)), (255, 255, 255)); d = ImageDraw.Draw(sh)
        for r, k in enumerate(ks):
            for v in range(3):
                x, y = v * W, r * (H + 12); sh.paste(Image.open(f'{OUT}/{k}_{"abc"[v]}.png').convert('RGB').resize((W, H)), (x, y + 12)); d.text((x + 3, y + 1), f'{k}_{"abc"[v]}', fill=(0, 0, 0))
        sh.save(f'{OUT}/bang_{nh}.jpg', quality=82)
    print('xong', len(S) * 3, 'ảnh')


STY3 = ("Chinese ink wash (thuy mac) game background illustration of an ancient Chinese wuxia world, bold black ink brush outlines with dry brush texture and soft muted grey and earth-tone washes, "
        "a full-bleed scene filling the entire frame edge to edge with no border and no margin, wide 16:9, ground-level eye-height view, "
        "the lower 40 percent is a large clear empty floor or ground area, an uninhabited scene, plain bare walls and plain doors. ")
# Ghi chú: prompt cũ có 'no seal/signature/painting on cream paper' làm mô hình vẽ con dấu + chữ ký (FLUX không hiểu phủ định) -> STY3 chỉ mô tả khẳng định.
MOTA3 = {'hac_thi': 'a hidden black market alley: a narrow alley lined with covered stalls piled with strange goods and dim round lanterns on both sides, an empty lane in front',
         'hub': 'a central town square with a stone drum tower and a stone well, traditional Chinese tile-roofed shops with awnings along both sides',
         'ben_tau': 'a river wharf with a wooden pier, traditional Chinese junk boats with battened sails, stacked cargo, a wide empty wharf in front'}


def ve_lai(ids, lan=0):
    """Vẽ lại CHỈ các nhóm được chỉ ra (id,id,...): bản cũ chuyển vào nen_trong/cu/, 3 phương án mới (seed khác, 6 bước), tự thử lại <=2 lần nếu còn dấu ấn/chữ ký ở rìa."""
    import shutil, t236_xuat_nen_demo as X
    os.makedirs(OUT + '/cu', exist_ok=True)
    for k in ids:
        i = list(S).index(k)
        for v in range(3):
            fn = f'{OUT}/{k}_{"abc"[v]}.png'
            if os.path.exists(fn): shutil.move(fn, f'{OUT}/cu/{k}_{"abc"[v]}_{lan}.png')
            for t in range(5):
                im = comfy.gen((STY3.replace(', plain bare walls and plain doors', '') if k in ('o_thu', 'hac_thi') else STY3) + MOTA3.get(k, S[k]) + '.', 1344, 768, seed=31000 + lan * 3000 + i * 5 + v + 1000 * t, steps=6)
                if not X.vung_dau_an(im.convert('RGB')): break
                print('  còn dấu ấn, thử lại', k, "abc"[v], flush=True)
            im.save(fn); th = im.convert('RGB'); th.thumbnail((480, 270)); th.save(f'{OUT}/thumb/{k}_{"abc"[v]}.webp', quality=82); print('ok', os.path.basename(fn), flush=True)


if __name__ == '__main__':
    if sys.argv[1:2] == ['ve_lai']: ve_lai(sys.argv[2].split(','), int(sys.argv[3]) if len(sys.argv) > 3 else 0)
    else: main()
