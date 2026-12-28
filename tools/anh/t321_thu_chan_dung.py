"""Thử 3 mẫu chân dung cho hợp giao diện mới: A khung tròn, B thẻ nền giấy, C vẽ lại theo nét truyện.
Chỉ để so, không đổi gì trong game.  python t321_thu_chan_dung.py <thư mục có <id>.webp>"""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import comfy

R = sys.argv[1]
IDS = [63, 73, 81, 69, 72, 74]
GIAY = (240, 228, 198)
TA = {63: 'a woman in her early thirties', 73: 'a woman in her thirties', 81: 'an elderly woman with grey hair and wrinkles',
      69: 'an elderly man with grey hair and wrinkles', 72: 'a man in his thirties', 74: 'a rugged man in his forties'}
P = ('Redraw this portrait as a hand painted wuxia manhua illustration of {ai}. It is the same person: keep the gender, age, hairstyle, hair ornaments and clothing. '
     '{mat}, head turned slightly to a three quarter view. '
     'Bold varied black ink outlines, clean flat warm colours with crisp shadows. Head and shoulders, plain pale parchment background, no text.')
NU = 'A grown woman with a smooth beardless face, feminine soft jaw, natural smaller eyes, defined cheekbones, a calm confident expression'
NAM = 'A mature man with a strong bone structure, natural smaller eyes, weathered skin, a calm but characterful expression, facial hair only if the original has it'
NU_ID = (63, 73, 81)


def goc(i):
    return Image.open(f'{R}/{i}.webp').convert('RGBA')


def ve(i):
    f = f'{R}/{i}_ve.png'
    if not os.path.exists(f):
        im = goc(i); nen = Image.new('RGBA', im.size, GIAY + (255,)); nen.alpha_composite(im)
        comfy.edit(nen.convert('RGB').resize((768, 1024), Image.LANCZOS), P.format(ai=TA[i], mat=NU if i in NU_ID else NAM), seed=11).save(f)
    return Image.open(f).convert('RGBA')


def giay(w, h):
    g = Image.new('RGB', (w, h), GIAY)
    n = Image.effect_noise((w, h), 22).filter(ImageFilter.GaussianBlur(.8))
    g = Image.blend(g, Image.merge('RGB', (n, n, n)), .07)
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).ellipse([-w * .2, -h * .1, w * 1.2, h * 1.05], fill=255)
    return Image.composite(g, Image.new('RGB', (w, h), (205, 184, 142)), m.filter(ImageFilter.GaussianBlur(w // 6))).convert('RGBA')


def hien_tai(i):
    c = Image.new('RGBA', (150, 190), (246, 242, 232, 255)); im = goc(i).resize((132, 176), Image.LANCZOS); c.alpha_composite(im, (9, 0))
    d = ImageDraw.Draw(c); d.rectangle([0, 160, 150, 190], fill=(38, 30, 22)); return c


def tron(i, anh):
    """Cắt vuông từ đỉnh đầu (đọc từ kênh trong suốt của ảnh gốc) tới quá cằm."""
    S = 4; n = 150 * S; w = anh.width; g = goc(i); y = g.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()[1] / g.width - .03
    o = anh.crop((0, int(y * w), w, int((y + 1) * w))).resize((n, n), Image.LANCZOS)
    b = giay(n, n); b.alpha_composite(o)
    m = Image.new('L', (n, n), 0); ImageDraw.Draw(m).ellipse([8, 8, n - 9, n - 9], fill=255)
    c = Image.new('RGBA', (n, n), (0, 0, 0, 0)); c.paste(b, (0, 0), m); d = ImageDraw.Draw(c)
    d.ellipse([8, 8, n - 9, n - 9], outline=(46, 34, 20), width=20); d.ellipse([30, 30, n - 31, n - 31], outline=(176, 138, 72), width=10)
    c = c.resize((150, 150), Image.LANCZOS); o = Image.new('RGBA', (150, 190), (0, 0, 0, 0)); o.alpha_composite(c, (0, 20)); return o


def the_giay(i):
    c = giay(150, 190); im = goc(i).resize((156, 208), Image.LANCZOS); c.alpha_composite(im, (-3, 2))
    d = ImageDraw.Draw(c); d.rectangle([0, 0, 149, 189], outline=(46, 34, 20), width=3); d.rectangle([5, 5, 144, 184], outline=(150, 116, 62), width=1)
    d.rectangle([3, 164, 146, 186], fill=(50, 38, 25)); return c


def the_ve(i):
    c = ve(i).resize((150, 200), Image.LANCZOS).crop((0, 0, 150, 190))
    d = ImageDraw.Draw(c); d.rectangle([0, 0, 149, 189], outline=(46, 34, 20), width=3); d.rectangle([3, 164, 146, 186], fill=(50, 38, 25)); return c


HANG = [('Hiện tại', hien_tai), ('A  Khung tròn', lambda i: tron(i, goc(i))), ('B  Nền giấy', the_giay),
        ('C  Vẽ lại', the_ve), ('A + C', lambda i: tron(i, ve(i)))]
F = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 19)
B = Image.new('RGB', (150 + len(IDS) * 162 + 10, len(HANG) * 202 + 10), (122, 132, 112)); D = ImageDraw.Draw(B)
for h, (ten, f) in enumerate(HANG):
    D.text((14, h * 202 + 95), ten, font=F, fill=(255, 250, 235))
    for k, i in enumerate(IDS):
        o = f(i); B.paste(o, (150 + k * 162, h * 202 + 12), o)
B.save(f'{R}/so_sanh.jpg', quality=88)
print('ok', B.size)
