"""Vẽ ẢNH NỀN HIỆU ỨNG chiến đấu bằng ComfyUI (nền đen) -> game/art/fx_gen/<tên>_<seed>.png + bảng xem sheet.jpg.
Chọn bản tốt rồi chuyển độ sáng thành alpha: python t127_fx_gen.py alpha <tên>=<seed> ... -> game/art/fx/<tên>.png (RGBA, alpha = độ sáng, màu chuẩn hoá để nhuộm theo hệ lúc chạy).
  python t127_fx_gen.py gen | alpha slash_a=1 ..."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
from comfy import gen
G = r'D:\Code\Game\game\art'; GEN = G + r'\fx_gen'; OUT = G + r'\fx'
for p in (GEN, OUT): os.makedirs(p, exist_ok=True)
STYLE = ", glowing light effect for a 2D game, painted ink and light style, centered, on a pure solid black background, nothing else in the picture, no text, no ground, no figure"
P = {
 'slash_a': 'a single sharp glowing crescent slash arc of white energy, sword slash light trail with thin tapered ends and a bright core',
 'slash_b': 'a long straight diagonal sword slash streak of white light with a few small sparks, tapered at both ends',
 'glint': 'a bright four-pointed star sparkle lens flare with a long thin horizontal streak of light through it',
 'hex_shield': 'a glowing translucent hexagonal energy shield dome seen from the front, honeycomb pattern, circular, cyan white light',
 'fire_burst': 'a fiery explosion burst seen from the front, bright yellow white core with orange flames and sparks radiating outward',
 'smoke': 'a soft billowing puff of grey white smoke cloud',
 'lightning': 'a single jagged branching lightning bolt of bright white blue light, vertical',
 'aura_swirl': 'a circular swirling vortex ring of glowing energy light streaks, qi spiral, seen from the front',
}
def do_gen():
    for k, d in P.items():
        for s in (1, 2):
            f = f'{GEN}\\{k}_{s}.png'
            if not os.path.exists(f): gen(d + STYLE, 768, 768, 300 + s * 17 + len(k)).save(f); print('OK', k, s, flush=True)
    names = sorted(os.listdir(GEN)); ims = [(n, Image.open(f'{GEN}\\{n}').convert('RGB').resize((300, 300))) for n in names if n.endswith('.png')]
    cols = 8; rows = (len(ims) + cols - 1) // cols; sh = Image.new('RGB', (cols * 304, rows * 320), (40, 40, 40)); dr = ImageDraw.Draw(sh)
    for i, (n, im) in enumerate(ims): x, y = (i % cols) * 304, (i // cols) * 320; sh.paste(im, (x, y + 18)); dr.text((x + 4, y + 3), n, fill=(255, 255, 0))
    sh.save(GEN + r'\sheet.jpg', quality=88)
def alpha(pairs):
    for p in pairs:
        k, s = p.split('='); im = np.asarray(Image.open(f'{GEN}\\{k}_{s}.png').convert('RGB')).astype(float) / 255
        lum = im.max(2); a = np.clip((lum - 0.04) * 1.35, 0, 1); col = im / np.maximum(lum[..., None], 1e-3); col = np.clip(col, 0, 1)
        out = Image.fromarray(np.dstack([col * 255, a * 255]).astype(np.uint8), 'RGBA'); bb = out.getbbox(); out = out.crop(bb) if bb else out
        out.save(f'{OUT}\\{k}.png'); print('alpha', k, out.size)
if __name__ == '__main__':
    if sys.argv[1] == 'gen': do_gen()
    elif sys.argv[1] == 'alpha': alpha(sys.argv[2:])
