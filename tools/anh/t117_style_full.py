"""So sánh style: vẽ NHÂN VẬT HOÀN CHỈNH (đầu + thân) bằng style của ĐẦU (t108/t20) và style của THÂN (t80 O.STYLE).
Ra: outfit_lib/style_full/<nv>_<H|B>.png + so_sanh.jpg. Chạy: python t117_style_full.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/outfit_lib/style_full'; os.makedirs(OUT, exist_ok=True)
S_HEAD = ("style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, glossy black ink hair, flat pale skin colour, muted colors with grey ink wash shading, "
          "paper texture, plain pale paper background, no text, no calligraphy, no seal")
S_BODY = ("style: traditional Chinese shuimo ink wash painting of a wuxia novel illustration, 2D hand-painted on aged rice paper, confident fine black ink brush outlines with soft muted watercolor colour washes, "
          "not 3D, not digital, not anime, perfectly clean plain cream paper background, nothing on the paper except the figure")
CH = {
 'thieu_nu': 'full figure of a young ancient-Chinese village girl, long black hair half tied with a ribbon, pale skin, calm face, wearing a light green crossed-collar short jacket and long skirt with a sash, standing, hands clasped in front, wuxia setting, ancient China, no modern clothes',
 'thuong_nhan': 'full figure of a middle-aged ancient-Chinese merchant, short black beard, black cap, wearing a long brown brocade robe with a belt, holding a folding fan, standing, wuxia setting, ancient China',
 'kiem_khach': 'full figure of a young wuxia swordsman, long black hair tied in a high ponytail, wearing a dark blue wide-sleeved robe with a black sash and a sword at the waist, standing confident, ancient China',
 'lao_ba': 'full figure of an elderly ancient-Chinese woman, grey hair in a bun, wrinkled kind face, wearing a plain grey-blue long robe, holding a wooden walking stick, standing slightly stooped, ancient China',
}
def main():
    for i, (k, d) in enumerate(CH.items()):
        for tag, st in (('H', S_HEAD), ('B', S_BODY)):
            p = f'{OUT}/{k}_{tag}.png'
            if not os.path.exists(p): gen(d + '\n\n' + st, 768, 1152, 400 + i).save(p); print('ok', k, tag, flush=True)
    W, H = 384, 576
    s = Image.new('RGB', (W * 4, H * 2 + 40), 'white'); dr = ImageDraw.Draw(s)
    for r, tag in enumerate('HB'):
        for c, k in enumerate(CH):
            s.paste(Image.open(f'{OUT}/{k}_{tag}.png').resize((W, H)), (c * W, 20 + r * (H + 0) + (20 if r else 0)))
    dr.text((4, 4), 'HANG TREN: style DAU (muc dam, long dac, bong)   |   HANG DUOI: style THAN (but mong, mau nuoc)', fill='black')
    s.save(OUT + '/so_sanh.jpg', quality=90); print('DONE')
main()
