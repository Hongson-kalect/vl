# Z-Image Turbo: người lớn cosplay nhân vật trưởng thành lấy từ wildcard character/1girl của flow Anima.
# Z-Image cần câu văn tả, không phải tag; trang phục giữ kín đáo, không dùng wildcard tư thế.
import os
from PIL import Image, ImageDraw, ImageFont
import comfy
from t266_zimage import zimage

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'cosplay')
CHUNG = ('Candid cosplay photograph at an anime convention photoshoot, an adult woman about 26 years old cosplaying {}. '
         'Real fabric and handmade props, visible wig texture, natural skin texture, full costume, three-quarter body, 50mm lens, shallow depth of field.')
NV = [('Nico Robin', 'Nico Robin from One Piece: long straight black hair, sunglasses pushed up on her head, purple leather jacket zipped to the chest over a long dark skirt, '
       'arms crossed with a calm knowing smile, harbor boardwalk at golden hour'),
      ('Yelan', 'Yelan from Genshin Impact: short dark blue bob with teal tips, white fur-trimmed coat draped over the shoulders, fitted navy bodysuit with gold trim, '
       'holding a glowing blue prop bow, night street with paper lanterns'),
      ('Caitlyn', 'Caitlyn from League of Legends: long deep navy hair, tall purple top hat with a gold badge, purple tailored uniform coat with gold buttons, '
       'holding a long ornate prop rifle, old brick city alley in overcast light'),
      ('Fiona Frost', 'Fiona Frost from Spy x Family: sleek light silver hair to the shoulders, expressionless composed face, neat office blouse and dark pencil skirt with a long coat, '
       'holding a stack of files, vintage European office corridor'),
      ('Scathach', 'Scathach from Fate/Grand Order: very long dark purple hair, red eyes, black and violet armored full bodysuit with a flowing veil, '
       'holding a long crimson prop spear, misty rocky field'),
      ('Ashe', 'Ashe from League of Legends: long platinum white hair, deep blue hooded fur cloak, silver and blue leather armor, drawing an ice blue crystal prop bow, '
       'snowy pine forest')]

os.makedirs(RA, exist_ok=True)
for i, (ten, ta) in enumerate(NV):
    comfy.run(zimage(CHUNG.format(ta), 1088, 1440, 70 + i), '9').save(f'{RA}/{i}.png')
    print(ten, flush=True)

F = ImageFont.truetype('arial.ttf', 18)
b = Image.new('RGB', (400 * 3, 558 * 2), 'white')
d = ImageDraw.Draw(b)
for i, (ten, _) in enumerate(NV):
    x, y = (i % 3) * 400, (i // 3) * 558
    d.text((x + 6, y + 4), ten, fill='black', font=F)
    im = Image.open(f'{RA}/{i}.png')
    im.thumbnail((398, 530), Image.LANCZOS)
    b.paste(im, (x, y + 26))
b.save(f'{RA}/bang.jpg', quality=92)
