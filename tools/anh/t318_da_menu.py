# Vẽ chất liệu giao diện menu (giấy, trục cuộn, vệt mực, vòng ô, gỗ, người ngồi thiền, núi mờ) -> demo/ui/da/
# Chạy: python tools/anh/t318_da_menu.py [ten ...]   (không tên = vẽ hết)
import os, sys
from PIL import Image, ImageOps, ImageFilter
sys.path.insert(0, os.path.dirname(__file__))
import comfy

RA = os.path.join(os.path.dirname(__file__), '..', '..', 'demo', 'ui', 'da')
os.makedirs(RA, exist_ok=True)

def tach_trang(im, nguong=238):
    """Nền trắng -> trong suốt, loang từ mép vào (giữ chỗ sáng nằm trong hình)."""
    from PIL import ImageDraw
    g = im.copy()
    w, h = g.size
    moc = [(x, y) for x in range(0, w, 16) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 16) for x in (0, w - 1)] + [(w // 2, h // 2)]
    for p in moc:
        if min(g.getpixel(p)) >= nguong:
            ImageDraw.floodfill(g, p, (255, 0, 255), thresh=28)
    a = Image.new('L', (w, h), 255)
    a.putdata([0 if px == (255, 0, 255) else 255 for px in g.getdata()])
    a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = im.convert('RGBA'); out.putalpha(a)
    return out.crop(a.point(lambda v: 255 if v > 20 else 0).getbbox())

def muc_trong(im, mau, he=1.25):
    """Mực đen trên trắng -> hình một màu, độ đậm thành độ trong."""
    a = ImageOps.invert(im.convert('L')).point(lambda v: 0 if v < 18 else min(255, int(v * he)))
    out = Image.new('RGBA', im.size, mau + (0,)); out.putalpha(a)
    return out.crop(a.getbbox())

VE = {
 'giay':  (768, 768, 3, 'seamless flat texture of aged Chinese xuan rice paper, warm pale ivory, very subtle fibers and faint stains, evenly lit, top-down, no objects, no text, no border'),
 'go':    (768, 768, 5, 'seamless flat texture of dark lacquered rosewood, deep brown, fine straight grain, evenly lit, top-down, no objects, no text'),
 'truc':  (256, 1024, 11, 'a single vertical wooden scroll roller pillar of an ancient Chinese hanging scroll, dark carved wood wrapped with olive brocade, bronze caps at top and bottom, centered, plain pure white background, hand painted game UI asset, no text'),
 'vet':   (1024, 256, 7, 'a single horizontal thick black ink brush stroke, dry brush edges, Chinese calligraphy stroke, centered on pure white background, nothing else, no text'),
 'vong':  (512, 512, 9, 'a single ornate antique gold circular ring frame, thick engraved bronze-gold hoop, empty pure white center, front view, centered on pure white background, hand painted game UI icon, no text'),
 'thien': (768, 768, 21, 'solid black ink wash silhouette of a wuxia cultivator sitting cross-legged in meditation, topknot hair, loose robe, front view, soft ink mist around the base, pure white background, no face details, no text'),
 'nui':   (1344, 576, 31, 'very faint pale ink wash landscape of distant misty mountains and a few pine branches, Chinese shuimo painting, mostly empty white sky, light grey, no people, no text, no seal'),
 # cảnh trong quán (nhìn thẳng), quầy, và nhà ở phố
 **{f'canh_{k}': (1344, 768, h, f'interior of an ancient Chinese {v}, straight front view like a side-scrolling stage set, wooden beams and tiled eave along the top, clear empty floor in front, warm dim lantern light, hand painted ink and watercolor game background, no people, no text, no signboard') for k, h, v in [
   ('tuu', 41, 'wine tavern with shelves of large clay wine jars with red paper and low wooden tables'),
   ('tro', 42, 'inn lobby with lattice wooden doors, a staircase, teapot table and red lanterns'),
   ('y', 43, 'herbal medicine shop with a wall of small herb drawers, hanging dried herbs and ceramic jars'),
   ('cho', 44, 'general goods merchant shop with shelves of boxes, scrolls, baskets and crates'),
   ('sach', 45, 'library pavilion with tall bookshelves full of bound books and scrolls, a wooden ladder')]},
 'quay': (768, 512, 51, 'a single ancient Chinese wooden shop counter desk with carved panels, straight front view, centered on pure white background, hand painted game asset, nothing on it, no text'),
 **{f'nha_{k}': (768, 768, h, f'a single small ancient Chinese {v} building, straight front view, dark tiled curved roof, hand painted ink and watercolor game asset, isolated on pure white background, no people, no text') for k, h, v in [
   ('tuu', 61, 'wine tavern with red wine jars at the door'), ('tro', 62, 'two storey inn with red lanterns'), ('y', 63, 'herbal medicine shop with drying herbs'), ('cho', 64, 'market stall shop with awning and goods'), ('sach', 65, 'three storey library pagoda pavilion')]},
 # biểu tượng vật phẩm
 **{f'vp_{k}': (512, 512, h, f'a single game inventory item icon: {v}, centered, three quarter view, painted ink and watercolor style of ancient China, rich colors, isolated on pure white background, no text, no frame') for k, h, v in [
   ('thao', 71, 'a bundle of fresh green medicinal herbs tied with string'), ('thit', 72, 'a cut of raw red meat on the bone'), ('khoang', 73, 'a rough chunk of dark iron ore with metallic glints'),
   ('dan', 74, 'a small porcelain medicine bottle with a few round red pills'), ('sach', 75, 'a thread bound ancient Chinese manual with blue cover'), ('go', 76, 'a small stack of cut wooden logs tied with rope'),
   ('da', 77, 'a rolled animal pelt leather'), ('vukhi', 78, 'a Chinese jian sword in its scabbard, diagonal'), ('ngoc', 79, 'a glowing jade green beast core crystal'),
   ('luong', 80, 'a burlap sack of rice grain'), ('ruou', 81, 'a clay wine jar with red cloth lid'), ('ao', 82, 'a folded ancient Chinese martial robe'), ('tui', 83, 'a tied cloth bundle pouch')]},
 # thêm cảnh cho các nơi còn lại
 **{f'canh_{k}': (1344, 768, h, f'{v}, straight front view like a side-scrolling stage set, clear empty ground in front, hand painted ink and watercolor game background, no people, no text, no signboard') for k, h, v in [
   ('ren', 46, 'interior of an ancient Chinese blacksmith forge with a glowing furnace, anvil and weapons on wall racks'),
   ('vo', 47, 'interior of an ancient Chinese martial arts training hall with weapon racks and wooden training posts'),
   ('quanphu', 48, 'interior of an ancient Chinese government office hall with a magistrate desk, pillars and screens'),
   ('nha', 49, 'interior of an ancient Chinese rural house main hall with a square table, chairs, scroll paintings and jars'),
   ('bao', 50, 'interior of an ancient Chinese treasure pavilion with display shelves of porcelain, jade and antiques'),
   ('tien', 52, 'interior of an ancient Chinese money exchange house with a tall counter grille, ledgers and strongboxes'),
   ('ngoai', 53, 'wild forest edge outside an ancient Chinese village, pine trees, rocks, path, misty mountains'),
   ('ruong', 54, 'ancient Chinese farm fields and medicinal herb garden with bamboo fence and distant mountains'),
   ('baidat', 55, 'dirt training ground of an ancient Chinese village with wooden practice posts and stone weights under open sky')]},
}

# biểu tượng nút Tương tác (hộp chọn khi nói chuyện với một người)
VE.update({f'tt_{k}': (512, 512, h, f'a single bold game action icon: {v}, carved antique gold and jade emblem, centered, simple shape readable at small size, isolated on pure white background, no text, no frame') for k, h, v in [
    ('chao', 61, 'two hands in a Chinese fist and palm salute'), ('chuyen', 62, 'two overlapping speech scroll bubbles'), ('qua', 63, 'a wrapped gift box tied with red cord'),
    ('nho', 64, 'two hands clasping each other'), ('hoi', 65, 'a magnifying glass over a paper scroll'), ('ruou', 66, 'a porcelain wine jar and a small cup'),
    ('hen', 67, 'a crescent moon above a small wooden tally token'), ('thue', 68, 'a round shield with a sword behind it'), ('xinloi', 69, 'a person bowing deeply'),
    ('dau', 70, 'two crossed steel jian swords'), ('thay', 71, 'an old scripture book with a writing brush'), ('ket', 72, 'a red knotted Chinese love knot with tassel'),
    ('bac', 73, 'a few silver ingots'), ('khac', 74, 'a yin yang medallion')]})

# hoa văn trang trí và nền riêng cho từng menu (người dùng 2026-12-27: menu trống trải quá)
_MUC = 'pure black ink on pure white background, clean flat vector-like Chinese ornament, no shading, no text, no seal'
VE.update({
 'hv_goc': (512, 512, 91, f'a single ornamental corner bracket for a frame, Chinese key fret meander and cloud scroll pattern, L shaped, placed in the top left corner, {_MUC}'),
 'hv_may': (768, 384, 92, f'a single traditional Chinese auspicious cloud motif, curling ruyi clouds, horizontal composition, {_MUC}'),
 'hv_vach': (1024, 192, 93, f'a single thin horizontal ornamental divider, a Chinese knot in the middle and two tapering lines, symmetrical, {_MUC}'),
 'hv_an': (768, 768, 94, f'a single large circular Chinese medallion ornament with a coiled dragon and cloud border, symmetrical round seal design, {_MUC}'),
 'hv_mai': (768, 768, 95, 'a single flowering plum blossom branch with red flowers reaching from the top right corner downward, Chinese shuimo painting, pure white background, no text, no seal'),
 'hv_truc': (768, 768, 96, 'a single cluster of bamboo stalks and leaves in the lower left corner, grey green ink wash, Chinese shuimo painting, pure white background, no text, no seal'),
})
VE.update({f'nen_{k}': (1344, 768, h, f'very faint pale ink wash painting of {v}, Chinese shuimo, light tones, subject along the bottom and the sides, large empty misty center, warm paper white, no people, no text, no seal') for k, h, v in (
  ('tui', 101, 'a scholar study corner with a low wooden table, gourd bottles, scrolls and a potted orchid'),
  ('kn', 102, 'a tall waterfall between cliffs with twisted pines'),
  ('cg', 103, 'sharp mountain peaks rising above a sea of clouds with a rising sun'),
  ('qh', 104, 'a garden pavilion by a lotus pond with willow branches and a small arched bridge'),
  ('nha', 105, 'a village courtyard house with tiled roofs, a gate, bamboo and rice fields'),
  ('so', 106, 'a night sky with a crescent moon, constellations and drifting clouds above distant hills'),
  ('cs', 107, 'a training ground with a wooden practice post, a weapon rack and an old pine'))})

VE['canh_day'] = (1344, 768, 111, 'a desolate ancient Chinese exile road through barren mountains with a weathered wooden border post, a broken wooden cangue and chains lying on the ground, overcast sky, hand painted ink and watercolor game background, no people, no text, no signboard')

def xu_ly(ten, im):
    if ten.startswith('hv_') and ten not in ('hv_mai', 'hv_truc'):
        muc_trong(im, (112, 82, 40)).save(os.path.join(RA, ten + '.webp'), quality=90); return
    if ten in ('giay', 'go', 'nui') or ten.startswith(('canh_', 'nen_')):
        im.save(os.path.join(RA, ten + '.webp'), quality=84); return
    if ten == 'vet': out = muc_trong(im, (30, 22, 14))
    elif ten == 'thien': out = muc_trong(im, (38, 30, 22), 1.1)
    else: out = tach_trang(im)
    out.save(os.path.join(RA, ten + '.webp'), quality=90)

if __name__ == '__main__':
    goc = os.path.join(RA, '_goc'); os.makedirs(goc, exist_ok=True)
    for ten in (sys.argv[1:] or VE):
        w, h, hat, p = VE[ten]
        f = os.path.join(goc, f'{ten}_{hat}.png')
        im = Image.open(f).convert('RGB') if os.path.exists(f) else comfy.gen(p, w, h, seed=hat)
        im.save(f); xu_ly(ten, im); print(ten, flush=True)
