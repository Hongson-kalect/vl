"""t303: tranh toàn cảnh thành cho màn chọn phường (the_gioi/190 §4.0 bản 10). Cần ComfyUI 8188.
PYTHONUTF8=1 python t303_toan_canh_thanh.py --ve  vẽ các bản vào figure_lib/mau_2d/thanh_*.png + bảng xem; --chon <mã>  xuất demo/xem/hinh2d/toan_thanh.webp"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from PIL import Image, ImageEnhance
W = H + '/figure_lib/mau_2d'; K = ", traditional chinese ink wash painting on pale rice paper, fine ink outlines, light muted colours, large areas of empty paper and soft mist, calm uncluttered composition, no text, no seal, no people"
P = {
 'a': "high bird's-eye view of a small walled ancient chinese city, very wide pale avenues crossing at the centre, only six separate groups of buildings with wide empty space between them, a palace group at the top centre, market tents group, pagoda group, willow and red lantern group, workshop group with smoke, low houses group by a river" + K,
 'b': "isometric bird's-eye view of an ancient chinese walled city drawn as a simple illustrated map, six small clusters of grey roofed buildings, three in the upper row and three in the lower row, separated by very broad empty pale roads and drifting mist, city wall with gate towers around, a river along the bottom" + K}
if '--ve' in sys.argv:
    import comfy; L = []
    for k, p in P.items():
        for s in (1, 2, 3): m = comfy.gen(p, 1536, 960, seed=30300 + s, steps=6).convert('RGB'); m.save(f'{W}/thanh_{k}{s}.png'); L.append(m.resize((510, 319)))
    B = Image.new('RGB', (1530, 638))
    for i, m in enumerate(L): B.paste(m, (i % 3 * 510, i // 3 * 319))
    B.save(W + '/bang_thanh.jpg', quality=86)
if '--xanh' in sys.argv:     # nhuộm cây xanh lá, mái xanh chàm cho khớp phố (t304), giữ nguyên bố cục
    import comfy; k = sys.argv[sys.argv.index('--xanh') + 1]
    comfy.edit(Image.open(f'{W}/thanh_{k}.png').convert('RGB'), "Keep the exact same drawing and layout. Colour every tree, willow and bush with fresh soft green watercolor foliage. Colour the tiled roofs slate blue-grey. Keep the empty ground pale cream. Remove the red seal stamp.", seed=30350, steps=6).convert('RGB').resize((1536, 960)).save(f'{W}/thanh_{k}x.png')
if '--chon' in sys.argv:
    m = Image.open(f"{W}/thanh_{sys.argv[sys.argv.index('--chon') + 1]}.png").convert('RGB'); m = ImageEnhance.Color(m).enhance(1.1); m.save(H + '/../../demo/xem/hinh2d/toan_thanh.webp', quality=82); print(m.size)
