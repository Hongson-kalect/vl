"""Ảnh mẫu hướng C (ít mặt, mảng phẳng) đúng dáng thân gốc: cả người trước + lưng, đầu trước + nghiêng + lưng. python t314_mau_c.py nam|nu [hạt]"""
import sys, os
from PIL import Image
import comfy
W = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib/goc_3d'; AI = sys.argv[1]; HAT = int(sys.argv[2]) if len(sys.argv) > 2 else 1

def sua(anhs, loi, hat):   # klein sửa theo nhiều ảnh tham chiếu; khổ ra = khổ ảnh đầu
    ten = [comfy.upload(a) for a in anhs]; g = comfy._base(loi, anhs[0].width, anhs[0].height, hat, ref=ten[0], steps=6); c = ['22', 0]
    for i, t in enumerate(ten[1:]):
        k = str(40 + i * 3), str(41 + i * 3), str(42 + i * 3)
        g[k[0]] = {'class_type': 'LoadImage', 'inputs': {'image': t}}; g[k[1]] = {'class_type': 'VAEEncode', 'inputs': {'pixels': [k[0], 0], 'vae': ['3', 0]}}
        g[k[2]] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': c, 'latent': [k[1], 0]}}; c = [k[2], 0]
    g['5']['inputs']['conditioning'] = c; return comfy.run(g, '13')

def le(p):   # thêm lề cho đầu và chân không sát mép
    a = Image.open(p).convert('RGB'); b = Image.new('RGB', (960, 1344), a.getpixel((5, 300))); b.paste(a, (32, 64)); return b

K = 'Low poly 3D game character render, faceted planes, flat matte colours, no texture detail, planar face with minimal features. '
mau = Image.open(f'{W}/huong_C_1.png').convert('RGB').crop((60, 60, 520, 1190) if AI == 'nam' else (500, 60, 960, 1190))
DO = {'nam': 'short topknot bun with hair swept back, blue crossover robe to the knee with wide cream collar band, cream cloth sash with knot and two hanging ends, olive wrapped forearms, blue trousers gathered at the shin, olive boots', 'nu': 'high ponytail, dark red crossover robe to the knee with wide cream collar band, dark red sash with knot and two hanging ends, olive wrapped forearms, dark red trousers gathered at the shin, olive boots'}[AI]
t = sua([le(f'{W}/{AI}_2.png'), mau], K + f'Redraw the person of the first image as the character of the second image: same art style, same clothes, same hair ({DO}). Keep exactly the pose, body position, arm angle, leg spacing and camera of the first image. Plain light grey background, no shadow.', 9400 + HAT)
s = sua([le(f'{W}/{AI}_sau.png'), t], K + f'The first image is the same character seen from behind. Redraw this back view in the style and clothes of the second image ({DO}). Keep exactly the pose and camera of the first image. Plain light grey background, no shadow.', 9500 + HAT)
q = 400; d = t.crop((480 - q // 2, 40, 480 + q // 2, 40 + q)).resize((1024, 1024), Image.LANCZOS)
G = ' Neutral calm mature face, bare neck and top of shoulders, even flat light, plain light grey background, no shadow.'
d1 = sua([d, mau], K + 'Sharpen and clean this head and neck portrait, exact front view, in the style of the second image, hair included.' + G, 9600 + HAT)
d2 = sua([d1], K + 'Turn this head to a strict side profile facing left, same character, same hair, same scale and height in the frame.' + G, 9700 + HAT)
d3 = sua([d1], K + 'Show the same head from directly behind, back of the hair only, no face, same scale and height in the frame.' + G, 9800 + HAT)
for a, n in ((t, 'truoc'), (s, 'sau'), (d1, 'dau_truoc'), (d2, 'dau_nghieng'), (d3, 'dau_sau')): a.save(f'{W}/{AI}_c_{n}.png')
B = Image.new('RGB', (1000 + 1050, 700)); x = 0
for a, w in ((t, 500), (s, 500), (d1, 350), (d2, 350), (d3, 350)): B.paste(a.convert('RGB').resize((w, w * a.height // a.width)), (x, 0)); x += w
B.save(f'{W}/_{AI}_c.jpg', quality=88)
