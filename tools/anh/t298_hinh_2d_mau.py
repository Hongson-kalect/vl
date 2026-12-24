"""t298: hình 2D nhìn thẳng mặt (kiểu bản đồ Quỷ Cốc) cho bản mẫu giao diện demo/xem/mau_giao_dien.html: nhà, địa hình, quái, mặt đất.
Chạy: PYTHONUTF8=1 python t298_hinh_2d_mau.py [tên…]   (bỏ qua file đã có; ghi tên thì vẽ lại tên đó với seed khác: tên:seed). Cần ComfyUI 8188.
Gốc PNG: figure_lib/mau_2d/. Bản dùng: demo/xem/hinh2d/*.webp"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t229_dia_diem_hinh as D
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); W = HERE + '/figure_lib/mau_2d'; O = os.path.normpath(HERE + '/../../demo/xem/hinh2d')
NEN = ", the ENTIRE background is one solid flat pure magenta color #ff00ff, no ground plate, no platform, no cast shadow, no people, no text, no seal, no signature, no border."
MUC = "traditional Chinese ink wash painting game sprite, thin black ink brush outlines, soft muted desaturated grey, ochre and pale green watercolor washes, dry brush texture, ancient Chinese wuxia, "
NHA = MUC + "a single building seen STRAIGHT FROM THE FRONT, flat frontal elevation with the camera slightly raised so the front slope of the roof is visible, symmetrical, NOT isometric, NOT three-quarter, horizontal base line, centered, whole object inside the frame: "
CANH = MUC + "a single scenery element for a 2D world map seen from the front with a slightly raised camera, NOT isometric, side elevation like in a Chinese landscape scroll, base fades into nothing, centered, whole object inside the frame: "
THU = MUC + "one single full-body wild beast in side profile facing LEFT, aggressive stance, all legs visible, centered, whole body inside the frame: "
H = {
 'nha_dan': (NHA, "a small humble village house with a thatched straw roof, mud walls, one wooden door", 768, 640),
 'truong_thon': (NHA, "a village headman house, wide, grey tile roof, white plaster walls, wooden double door, two paper lanterns", 896, 640),
 'quan_tro': (NHA, "a two-storey wooden inn with grey tile roofs, balcony, red paper lanterns, a blank cloth banner", 768, 768),
 'vo_quan': (NHA, "a martial arts hall with a wide grey tile roof, open front, wooden pillars, weapon racks by the door", 896, 640),
 'tiem_ren': (NHA, "a blacksmith workshop with an open front, tile roof, a glowing forge, an anvil, a chimney with smoke", 832, 640),
 'y_quan': (NHA, "a small herbal medicine shop, tile roof, shelves of drawers visible inside, bundles of drying herbs under the eaves", 768, 640),
 'cho': (NHA, "three open market stalls side by side with cloth awnings in ochre and faded green, baskets of vegetables", 1024, 576),
 'tien_trang': (NHA, "a sturdy money-house shop with brick walls, tile roof, a heavy red door and small barred windows", 768, 640),
 'dinh': (NHA, "a village communal hall with a big double-eaved curved tile roof, red pillars, stone steps", 1024, 704),
 'ruong': (CANH, "a small rectangular herb garden with neat green rows and a low bamboo fence", 896, 512),
 'nui1': (CANH, "a tall misty rocky mountain peak with a few pines, blue-green washes", 768, 832),
 'nui2': (CANH, "a cluster of three steep limestone karst peaks in mist, pale teal and grey washes", 896, 768),
 'nui3': (CANH, "a low broad rocky hill with a pine tree", 896, 576),
 'rung1': (CANH, "a dense clump of dark pine forest trees", 896, 640),
 'rung2': (CANH, "a clump of leafy broadleaf trees in pale green ink", 896, 640),
 'co': (CANH, "a few small tufts of grass and tiny wildflowers", 640, 448),
 'thon': (CANH, "a tiny village cluster of five thatched and tiled houses with trees and a wooden gate", 1024, 640),
 'tran': (CANH, "a walled market town cluster with many tiled roofs, a two-storey gate tower in the middle", 1152, 704),
 'thanh': (CANH, "a grand walled imperial city seen from the front, long grey crenellated wall, tall gate tower, many palace roofs behind it", 1280, 768),
 'trai': (CANH, "a bandit stronghold with a palisade of sharpened logs, watchtowers and torn black flags", 896, 640),
 'hang': (CANH, "a dark cave mouth in a rocky cliff with ominous black mist", 768, 640),
 'mieu': (CANH, "a small ruined shrine with a broken roof under a dead tree", 768, 640),
 'soi': (THU, "a lean grey wolf snarling, crouched ready to pounce", 896, 576),
 'heo': (THU, "a bristly black wild boar charging with tusks", 896, 576),
 'bao': (THU, "a red-spotted leopard prowling", 896, 576),
 'chua_soi': (THU, "a gigantic ancient demon wolf king with a flowing pale mane, glowing cyan eyes, wisps of blue mist around its body, majestic", 1152, 896),
}
DAT = {
 'dat_co': "seamless flat top-down ground texture, pale grey-green grass painted with soft ink wash on cream paper, faint brush strokes, very low contrast, even tone, no objects, fills the entire frame",
 'dat_tran': "seamless flat top-down ground texture, muted dark teal-grey trampled grass battlefield painted in ink wash, dry brush grass strokes, low contrast, even tone, no objects, fills the entire frame",
}
def dat(k):   # mặt đất: nhạt bớt về một màu, lật gương 2x2 để ghép không lộ đường
    m = Image.open(f'{W}/{k}.png').convert('RGB').resize((512, 512)); m = Image.blend(m, Image.new('RGB', m.size, {'dat_co': (222, 220, 200), 'dat_tran': (150, 163, 156)}[k]), {'dat_co': .3, 'dat_tran': .62}[k])
    g = Image.new('RGB', (1024, 1024)); a = m.transpose(Image.FLIP_LEFT_RIGHT); g.paste(m, (0, 0)); g.paste(a, (512, 0)); g.paste(m.transpose(Image.FLIP_TOP_BOTTOM), (0, 512)); g.paste(a.transpose(Image.FLIP_TOP_BOTTOM), (512, 512)); g.save(f'{O}/{k}.webp', quality=80)
def lam(k, seed):
    if k in DAT: comfy.gen(DAT[k], 1024, 1024, seed=seed).save(f'{W}/{k}.png'); return dat(k)
    a, b, w, h = H[k]; comfy.gen(a + b + NEN, w, h, seed=seed, steps=6).save(f'{W}/{k}.png')
    m = D.khu_hong(D.tach_nen2(Image.open(f'{W}/{k}.png'))); m = m.crop(m.getbbox()); r = min(1, (640 if k in ('thanh', 'chua_soi') else 440) / m.width); m.resize((round(m.width * r), round(m.height * r)), Image.LANCZOS).save(f'{O}/{k}.webp', quality=86)
if __name__ == '__main__':
    xin = [x.split(':') for x in sys.argv[1:]] or [[k] for k in list(H) + list(DAT) if not os.path.exists(f'{O}/{k}.webp')]
    for x in xin: lam(x[0], int(x[1]) if len(x) > 1 else 29800 + (list(H) + list(DAT)).index(x[0])); print('ok', x[0], flush=True)
