"""Ba hướng tạo hình cho nhân vật 3D trong trận, để người dùng chọn trước khi dựng lưới. python t313_huong_nv3d.py [hạt]"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
import comfy
W = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib/goc_3d'; HAT = int(sys.argv[1]) if len(sys.argv) > 1 else 1
CHUNG = ' Two full body characters standing side by side with a clear gap, seen from a slight three-quarter front angle, relaxed martial guard stance, entire bodies from hair to boots visible, adults with mature faces and natural heroic proportions, small head, long legs, ancient Chinese wuxia, no weapons, plain pale parchment background, no text, no watermark.'
DO = ' Left: a lean young swordsman with a topknot and loose hair behind, layered crossover robe to the knee in faded indigo over an off-white inner robe, thick cloth sash with hanging ends, wrapped forearms, loose trousers, cloth boots. Right: a young swordswoman with a high ponytail, layered crossover robe to the knee in dull brick red over an off-white inner robe, thick cloth sash with hanging ends, wrapped forearms, loose trousers, cloth boots.'
H = {'A': ('A  Tả thực, vải nhiều lớp', 'Real-time 3D game character render, high end wuxia action game, realistic worn linen and leather materials, layered garments with deep natural folds, soft cinematic light, muted earthy colours.' + DO),
     'B': ('B  Cách điệu, khối lớn', 'Stylized 3D game character render, hand painted textures, simplified chunky shapes, exaggerated clear silhouette, large clean cloth folds sculpted as solid volumes, soft matte shading.' + DO),
     'C': ('C  Ít mặt, mảng phẳng', 'Elegant low poly 3D game character render, faceted planes, flat matte colours with no texture detail, simple planar faces with minimal features, strong graphic silhouette, soft gradient light.' + DO)}
f = ImageFont.truetype('arialbd.ttf', 34); A = []
for i, (k, (ten, p)) in enumerate(H.items()):
    a = comfy.gen(p + CHUNG, 1024, 1216, seed=9100 + HAT * 10 + i, steps=6).convert('RGB'); a.save(f'{W}/huong_{k}_{HAT}.png'); A.append((ten, a))
    b = Image.new('RGB', (1024, 1280), (245, 239, 222)); b.paste(a, (0, 64)); ImageDraw.Draw(b).text((24, 12), ten, font=f, fill=(40, 30, 25)); b.save(f'{W}/_huong_{k}_{HAT}.jpg', quality=88)
B = Image.new('RGB', (1800, 750))
for i, k in enumerate(H): B.paste(Image.open(f'{W}/_huong_{k}_{HAT}.jpg').resize((600, 750)), (i * 600, 0))
B.save(f'{W}/_huong_{HAT}.jpg', quality=88)
