"""Ảnh mẫu võ phục + tóc để dựng lưới riêng cho thân gốc 3D (áo: trước, lưng; tóc: trước, lưng, nghiêng).
python t310_vo_phuc_3d.py ao|toc nam|nu [hạt] [kiểu tóc]     (cần ComfyUI 8188; sửa từ ảnh thân gốc nên dáng chữ A khớp lưới)"""
import sys, os
from PIL import Image
import comfy
W = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib/goc_3d'
LOAI, AI, HAT = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1
NEN = (226, 228, 228)

def sua(anhs, loi, hat):   # klein sửa theo nhiều ảnh tham chiếu; khổ ra = khổ ảnh đầu
    ten = [comfy.upload(a) for a in anhs]; g = comfy._base(loi, anhs[0].width, anhs[0].height, hat, ref=ten[0], steps=6); c = ['22', 0]
    for i, t in enumerate(ten[1:]):
        k = str(40 + i * 3), str(41 + i * 3), str(42 + i * 3)
        g[k[0]] = {'class_type': 'LoadImage', 'inputs': {'image': t}}; g[k[1]] = {'class_type': 'VAEEncode', 'inputs': {'pixels': [k[0], 0], 'vae': ['3', 0]}}
        g[k[2]] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': c, 'latent': [k[1], 0]}}; c = [k[2], 0]
    g['5']['inputs']['conditioning'] = c; return comfy.run(g, '13')

def le(p):   # thêm lề cho đầu và chân không sát mép
    a = Image.open(p).convert('RGB'); b = Image.new('RGB', (960, 1344), a.getpixel((5, 300))); b.paste(a, (32, 64)); return b

AO = {'nam': 'a practical ancient Chinese martial artist outfit: dark indigo blue short crossover robe closed left over right with a narrow off-white collar band, hem reaching mid thigh with slits at both sides, wide black cloth waist sash wrapped flat with no hanging ends, straight sleeves ending in snug dark brown leather forearm bracers at the wrists, loose charcoal grey trousers tucked into plain black knee-high cloth boots',
      'nu': 'a practical ancient Chinese martial artist outfit for a woman: muted dark red short crossover robe closed left over right with a narrow off-white collar band, fitted at the waist, hem reaching mid thigh with slits at both sides, wide black cloth waist sash wrapped flat with no hanging ends, straight sleeves ending in snug black cloth forearm wraps at the wrists, loose dark grey trousers tucked into plain black knee-high cloth boots'}[AI]
GIU = ' Keep exactly the same pose, body position, arm angle, leg spacing, hands, head, short hair and camera. Hands stay bare. Simple clean shapes, plain solid colours, no embroidery, no patterns, even flat lighting, plain light grey background.'
if LOAI == 'ao':
    t = sua([le(f'{W}/{AI}_2.png')], f'Dress this person in {AO}.' + GIU, 7000 + HAT); t.save(f'{W}/{AI}_ao_{HAT}_truoc.png')
    s = sua([le(f'{W}/{AI}_sau.png'), t], f'Dress the person seen from behind in the first image in the same clothes as the second image, back view: {AO}.' + GIU, 7100 + HAT); s.save(f'{W}/{AI}_ao_{HAT}_sau.png')
    B = Image.new('RGB', (1920, 1344)); B.paste(t, (0, 0)); B.paste(s, (960, 0)); B.thumbnail((1000, 700)); B.save(f'{W}/_{AI}_ao_{HAT}.jpg', quality=88)

TOC = {'nam': {'gon': "long black hair all gathered up tightly into one neat topknot bun on the crown, bound with a narrow dark cloth band, the nape of the neck and the ears completely bare, no hair hanging down, no loose strands",
               'bui': "long black hair combed straight back and tied up into one neat topknot bun on the crown, bound with a narrow dark cloth band, no loose strands",
               'xoa': "long black hair, the top half tied back in a small topknot with a thin dark band, the rest hanging straight down the back to the shoulder blades, forehead clear, nothing in front of the shoulders"},
       'nu': {'duoi': "long black hair swept back into a high ponytail on the crown tied with a dark red cloth band, the thick ponytail hanging straight down behind to the shoulder blades, forehead clear, two short strands beside the temples",
              'bui': "long black hair swept up into a neat rounded bun at the back of the crown, held by one plain wooden hairpin, forehead clear, no loose strands"}}[AI]
if LOAI == 'toc':   # cận đầu và vai: cắt từ ảnh thân gốc, phóng to
    def dau(p):
        a = Image.open(p).convert('RGB'); q = 460; b = Image.new('RGB', (q, q), a.getpixel((5, 300))); b.paste(a.crop((448 - q // 2, 0, 448 + q // 2, q - 110)), (0, 110)); return b.resize((1024, 1024), Image.LANCZOS)
    for k, v in TOC.items():
        if len(sys.argv) > 4 and k != sys.argv[4]: continue
        g = f' Hair is one smooth solid mass with simple clean shape. Same face, same head size and position, same bare shoulders, same camera. Even flat lighting, no shadows, plain light grey background.'
        t = sua([dau(f'{W}/{AI}_2.png')], f'Change the hairstyle: {v}.' + g, 8000 + HAT)
        s = sua([dau(f'{W}/{AI}_sau.png'), t], f'The first image is the same person seen from behind. Give this back view the hairstyle of the second image: {v}.' + g, 8100 + HAT)
        n = sua([t], f'Turn the person to a strict side profile view facing left, full left side of the head, same hairstyle: {v}. Same scale, same head height in the frame, shoulders visible in profile.' + g, 8200 + HAT)
        B = Image.new('RGB', (1536, 512))
        for i, (a, x) in enumerate(((t, 'truoc'), (s, 'sau'), (n, 'nghieng'))): a.save(f'{W}/{AI}_toc_{k}_{x}.png'); B.paste(a.resize((512, 512)), (i * 512, 0))
        B.save(f'{W}/_{AI}_toc_{k}.jpg', quality=88)
