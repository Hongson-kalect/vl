"""Tóc trước style thủy mặc kiếm hiệp (style C), NHIỀU kiểu x 3 ảnh -> hair_lib/front_d/<kiểu>_<n>.png + sheet_<k>.jpg (12 ảnh/bảng).
Prompt chặn tai, mày, mi, viền mặt. Sau khi chọn ảnh: t60/t61 bỏ tai nếu sót."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/front_d'; os.makedirs(OUT, exist_ok=True)
NO = ('no face, no head, no face outline, no chin line, no ears, no ear shapes, no eyebrows, no eyelashes, no eyes, no neck, no body, no skin, no clothes, '
      'no text, no calligraphy, no seal, no ink splatters')
T = ('a single floating hairstyle piece on blank paper: the FRONT hair only, black hair covering the top of the head, with {S}, short hair around the face only, nothing hanging long below the jaw, '
     'the lower edge of the hair is clean and nothing at all is drawn below it, empty paper below, hair strands only, absolutely no ears, absolutely no eyebrows, '
     + NO + ', detached hair, symmetrical, front view')
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia swordsman novel illustration, 2D hand-painted on aged rice paper, '
         'confident fine black ink brush lines drawing individual hair strands with glossy highlights, soft grey ink wash shading, dry-brush streaks, warm off-white paper, muted tones, '
         'not 3D, not digital, not anime, not flat, perfectly clean plain background, absolutely no ink splatters, no ink blots, no stains, nothing on the paper except the hair')
ST = {
 'hotran': 'NO bangs, the forehead completely bare, a centre parting, hair swept smoothly over the temples',
 'hotran_gon': 'NO bangs, bare forehead, centre parting, hair combed tight and neat back over the temples, very short neat sideburn locks',
 'chia73': 'a side parting at one third, hair swept across the forehead in one smooth curve, short side locks to the jaw',
 'chia_lech': 'a deep side parting, a long swept fringe falling over one side of the forehead only, the other side tucked back',
 'rem': 'curtain bangs parted in the centre curving outward, ending at the cheekbones, short side locks to the jaw',
 'rem_ngan': 'short curtain bangs parted in the centre ending just above where the eyebrows would be, side locks to the jaw',
 'mai_ngang': 'blunt straight-across bangs cut high on the forehead, short sideburn locks',
 'mai_thua': 'thin wispy see-through bangs of fine separate strands on the forehead, side locks to the jaw',
 'mai_ngan': 'very short choppy bangs high on the forehead, short side locks',
 'mai_xeo': 'long slanted diagonal bangs sweeping from one side, ending above the cheekbone, short side locks',
 'mai_bong': 'voluminous puffy rounded bangs lifting up at the forehead, short side locks',
 'mai_chu_v': 'bangs split in the centre into a V shape with pointed tips, short side locks',
 'mai_toc_xoa': 'loose messy tousled hair with loose strands falling over the forehead and temples, untidy wuxia vagabond look, short side locks',
 'toc_mai_dai': 'bare forehead with a centre parting and two long thin sideburn locks hanging forward at the temples down to the chest, classical Chinese style',
 'xoan_nhe': 'soft gently curled locks framing the temples and cheeks, centre parting, bare forehead',
 'hai_bui_mai': 'short straight bangs and the hair pulled tight over the crown, tiny side locks',
 'hiep_nu': 'swept back heroic hairline, centre parting, a few loose strands falling at the temples, sharp pointed sideburn tips',
 'bap_xoe': 'thick soft side-swept bangs flaring outward at the temples, medium volume',
}
if __name__ == '__main__':
    only = sys.argv[1:] 
    names = [k for k in ST if not only or k in only]
    for k in names:
        for i in (1, 2, 3):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f):
                gen(T.replace('{S}', ST[k]) + STYLE, 768, 768, 1900 + i * 7 + len(k)).save(f); print('OK', f, flush=True)
    w = 256; per = 12
    items = [(k, i) for k in ST for i in (1, 2, 3) if os.path.exists(f'{OUT}/{k}_{i}.png')]
    for s in range(0, len(items), per):
        sh = Image.new('RGB', (6 * w, 2 * w), 'white')
        for n, (k, i) in enumerate(items[s:s + per]):
            x, y = (n % 6) * w, (n // 6) * w
            sh.paste(Image.open(f'{OUT}/{k}_{i}.png').resize((w, w)), (x, y)); ImageDraw.Draw(sh).text((x + 4, y + 4), f'{k} {i}', fill=(255, 0, 0))
        sh.save(f'{OUT}/sheet_{s // per + 1}.jpg', quality=88)
    print('done')
