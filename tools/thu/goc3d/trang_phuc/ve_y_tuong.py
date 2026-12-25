"""Ảnh ý tưởng 6 kiểu trang phục (khác nhau ở HÌNH DÁNG, cùng một bảng màu), nam và nữ. ComfyUI cục bộ 8188, klein sửa từ ảnh thân gốc.
python ve_y_tuong.py [hạt] [kiểu,kiểu]  -> tai/y_<kiểu>_<nam|nu>_<hạt>.png ; python ve_y_tuong.py bang <hạt mỗi ô...> -> anh/bang_y_tuong.jpg"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
W = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(W, '..', '..', '..', 'anh'); sys.path.insert(0, G); import comfy
MAU = 'Colour scheme: main cloth muted slate indigo, collar band and trim undyed off-white linen, sash and boots dark brown-black, trousers charcoal.'
K = {
 'vo_phuc': ('Võ phục gọn', {
   'nam': 'a SHORT crossover jacket ending at the hips, closed left over right, sleeves narrow and bound at the forearms with cloth wraps, a wide flat cloth sash, loose trousers bound tightly below the knee with cloth leg wraps down to the ankles, soft black cloth shoes. Both legs in trousers fully visible',
   'nu': 'a SHORT fitted crossover jacket ending at the hips, closed left over right, high modest collar, sleeves narrow and bound at the forearms with cloth wraps, a wide flat cloth sash, loose trousers bound tightly below the knee with cloth leg wraps down to the ankles, soft black cloth shoes. Both legs in trousers fully visible'}),
 'truong_bao': ('Trường bào xẻ vạt', {
   'nam': 'a KNEE-LENGTH crossover robe closed left over right, the skirt of the robe split by high slits at both sides into a front panel and a back panel, straight sleeves gathered into leather forearm bracers, a wide dark sash with two long hanging ends, charcoal trousers tucked into tall black boots',
   'nu': 'a KNEE-LENGTH crossover robe closed left over right, modest collar, the skirt of the robe split by high slits at both sides into a front panel and a back panel, sleeves gathered into narrow forearm bracers, a wide dark sash with two long hanging ends, charcoal trousers tucked into tall black boots'}),
 'dao_bao': ('Đạo bào tay rộng', {
   'nam': 'one very LONG ankle-length scholar-taoist robe with EXTREMELY WIDE hanging bell sleeves whose openings drop down to the knees, broad off-white collar band, a sleeveless open long outer vest over it, a soft cloth sash with tassels; no trousers visible, legs hidden under the robe, only black cloth shoe tips show',
   'nu': 'a high-waisted LONG full pleated skirt reaching the ankles, tied under the chest with a sash, over it a crossover blouse with EXTREMELY WIDE hanging bell sleeves dropping to the knees, modest closed collar, a long sleeveless open outer vest; legs hidden under the skirt, only shoe tips show'}),
 'giap': ('Giáp phiến', {
   'nam': 'LAMELLAR ARMOUR: a rigid chest cuirass of small dark iron and leather plates laced in rows, two large layered shoulder guards, a knee-length armoured skirt of hanging plate panels split front and sides, over an indigo tunic, metal-studded bracers, a broad leather belt, heavy boots with shin guards; bulky square silhouette',
   'nu': 'LAMELLAR ARMOUR for a woman soldier, fully covered practical: a rigid chest cuirass of small dark iron and leather plates laced in rows, two layered shoulder guards, a knee-length armoured skirt of hanging plate panels split front and sides, over an indigo tunic, metal-studded bracers, a broad leather belt, heavy boots with shin guards; bulky square silhouette'}),
 'vai_tho': ('Áo cánh vải thô', {
   'nam': 'a SLEEVELESS rough hemp vest with frayed armholes hanging open over the bare chest, a twisted rope belt, very WIDE BAGGY knee-length trousers with ragged patched hems, straw sandals with cord ties around bare calves, a cloth bundle strap across the chest; bare muscular arms',
   'nu': 'a SLEEVELESS rough hemp crossover vest with frayed armholes worn closed over a plain high-necked undershirt, a twisted rope belt, very WIDE BAGGY calf-length trousers with ragged patched hems, straw sandals with cord ties, a cloth bundle strap across the chest'}),
 'ao_choang': ('Dạ hành, áo choàng', {
   'nam': 'a night-raider outfit: close-fitting dark crossover top and slim trousers wrapped with bands at forearms and shins, and over the shoulders a wide COWL SCARF wrapped round the neck with a long ASYMMETRIC HALF CAPE falling from the left shoulder down the back to the knees with a torn hem, a narrow double belt with pouches, soft split-toe boots',
   'nu': 'a night-raider outfit, fully covered: close-fitting dark crossover top with closed collar and slim trousers wrapped with bands at forearms and shins, and over the shoulders a wide COWL SCARF wrapped round the neck with a long ASYMMETRIC HALF CAPE falling from the left shoulder down the back to the knees with a torn hem, a narrow double belt with pouches, soft split-toe boots'}),
}
TOC = {'nam': 'His black hair is long and tied up in a plain topknot. A stern mature man of about thirty-five.', 'nu': 'Her black hair is long, swept up in a plain low bun with one wooden pin. A composed mature woman of about thirty-five.'}
def loi(k, a): return (f'Dress this {"man" if a == "nam" else "woman"} in ancient Chinese wuxia clothing: {K[k][1][a]}. {MAU} {TOC[a]} Heavy natural fabric with real weight, large simple folds, worn and practical, realistic live-action wuxia film costume design, no embroidery, no jewellery, no weapon. '
    'Full body from head to feet, same standing pose with arms held slightly away from the body, facing the camera, even soft studio light, plain light grey background.')
def ve(k, a, h):
    p = f'{W}/tai/y_{k}_{a}_{h}.png'
    if os.path.exists(p): return
    i = Image.open(f'{G}/figure_lib/goc_3d/{a}_2.png').convert('RGB'); b = Image.new('RGB', (960, 1344), i.getpixel((5, 300))); b.paste(i, (32, 64)); comfy.edit(b, loi(k, a), seed=9000 + h, steps=6).save(p); print(p, flush=True)
def bang(chon):
    w, h = 340, 476; F = lambda s: ImageFont.truetype('segoeuib.ttf', s); B = Image.new('RGB', (w * 6, h * 2 + 46), '#efe7d2'); d = ImageDraw.Draw(B)
    for i, k in enumerate(K):
        d.text((i * w + w / 2, 22), K[k][0], '#2a2016', F(24), anchor='mm')
        for j, a in enumerate(('nam', 'nu')): B.paste(Image.open(f'{W}/tai/y_{k}_{a}_{chon[i][j]}.png').resize((w, h), Image.LANCZOS), (i * w, 46 + j * h))
    B.save(f'{W}/anh/bang_y_tuong.jpg', quality=90)
if __name__ == '__main__':
    if sys.argv[1] == 'bang': bang([(int(x[0]), int(x[1])) for x in sys.argv[2:]])
    else:
        for k in (sys.argv[2].split(',') if len(sys.argv) > 2 else K):
            for a in ('nam', 'nu'): ve(k, a, int(sys.argv[1]))
