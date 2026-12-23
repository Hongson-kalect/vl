# 5 dáng, 5 phong cảnh: gốc 864x1536 (thiết lập t284) -> 4x thu 1.5x -> vẽ lại euler/simple 3 bước, denoise 0.3.
import os, time
from PIL import Image
import comfy
from t284_zimage_tre_zreal import flow, RA

NV = ('一位二十出头的年轻古风女子，清冷灵动，面容精致白净，水汪汪灵动的大眼睛，浅粉色嘴唇，淡雅妆容，长发，发髻，空气刘海，白玉流苏，丝带，'
      '身着飘逸纯白的修仙汉服广袖长裙，腰间系素雅白绸带，简约的金丝玉珠耳饰，')
DUOI = '，随手一拍的感觉，绝妙构图，电影感，光的美学，写意仙侠，高级感，实拍质感，真人感，发丝光，抓拍感，仙气，画面清晰锐利'
CANH = [
    ('truc', '清晨的翠绿竹林小径，阳光透过竹叶洒下光斑，她站立着，单手反握长剑背在身后，侧身回眸看向镜头，全身像', 101),
    ('tuyet', '雪山之巅，漫天飞雪，远处云海，她正在舞剑，旋身出剑的动态瞬间，广袖与长发飞扬，全身像，冷色天光', 205),
    ('dao', '春日盛开的桃花林，花瓣纷飞，溪水旁，她跪坐在青石上抚弄古琴，低眉浅笑，暖色柔和阳光', 317),
    ('trang', '月夜，古楼的青瓦屋顶上，巨大的明月，远处灯火点点，她坐在屋脊上，一手提着暖黄色纸灯笼，仰望月亮，月光与灯光交映', 419),
    ('sen', '夏日黄昏的荷花池，大片荷叶与粉色荷花，一叶小木舟，她侧坐在舟头，俯身用指尖轻触水面，金色夕阳', 523),
]


def ve(ten, canh, seed):
    g = flow(seed, prompt=canh + '，' + NV + DUOI)
    g['h7']['inputs'].update(sampler_name='euler', scheduler='simple', steps=3)
    t = time.time()
    comfy.run(g, 'h9').save(f'{RA}/dang_{ten}.png')
    print(ten, round(time.time() - t, 1), 's', flush=True)


if __name__ == '__main__':
    for c in CANH:
        ve(*c)
    b = Image.new('RGB', (1020, 1208))
    for i, (ten, _, _) in enumerate(CANH):
        b.paste(Image.open(f'{RA}/dang_{ten}.png').convert('RGB').resize((340, 604), Image.LANCZOS), ((i % 3) * 340, (i // 3) * 604))
    b.save(f'{RA}/b_dang.jpg', quality=90)
