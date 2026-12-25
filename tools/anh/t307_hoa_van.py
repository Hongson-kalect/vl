# Hoa văn trang trí khung giao diện (190 bản 15): vẽ nét đen trên trắng rồi đổi độ đậm thành độ trong, tô một màu -> demo/xem/net/hv_*.webp
#   --ve [tên ...] vẽ mỗi thứ 2 bản    --bang ghép xem    --xuat tên=bản ...  xuất bản đã chọn
import os, sys
os.environ['PYTHONUTF8'] = '1'
from PIL import Image, ImageOps, ImageFilter
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/hoa_van'; R = G + '/../../demo/xem/net'; os.makedirs(W, exist_ok=True)
D = ", chinese traditional ornament, elegant fine black line art, even line weight, flat black on pure plain white background, no shading, no grey, no text, no frame around the image"
MAU = ", delicate chinese brush and watercolour painting, refined, soft muted colours with a few accents, isolated on pure plain white background, no text, no seal, no frame"
BT = ", single small simple icon, bold clear silhouette, chinese ink and watercolour, few details, centered, isolated on pure plain white background, no text"
# may: nét dưới tab đang mở; canh_*: cành trang trí thả từ góc phải trên của cảnh, mỗi tab một thứ; bt_*: biểu tượng trước tên tab
H = {'may': (1280, 448, "one long horizontal symmetrical divider ornament, auspicious ruyi cloud scrolls spreading left and right from a small lotus in the center, thin tapering ends" + D),
     'canh_tat': (1024, 768, "a graceful plum blossom branch with red pink flowers entering from the top right corner and reaching to the left, empty space below" + MAU),
     'canh_pho': (1024, 768, "a drooping string of round red silk lanterns with tassels hanging from the top right corner and curving to the left, empty space below" + MAU),
     'canh_quan': (1024, 768, "an elegant old pine tree branch with green needle clusters entering from the top right corner and reaching to the left, empty space below" + MAU),
     'canh_dan': (1024, 768, "slender green bamboo leaves and thin stems hanging down from the top right corner, empty space below" + MAU),
     'canh_dat': (1024, 768, "weeping willow twigs hanging down from the top right corner with two small swallows flying, empty space below" + MAU),
     'bt_tat': (512, 512, "a rolled paper scroll map tied with a red ribbon" + BT), 'bt_pho': (512, 512, "one round red paper lantern with a golden tassel" + BT), 'bt_quan': (512, 512, "one square carved green jade seal stamp with a small lion on top" + BT), 'bt_dan': (512, 512, "two crossed straight chinese swords with red tassels" + BT), 'bt_dat': (512, 512, "one tiny green mountain with a small river and a pine tree" + BT)}
a = sys.argv
if '--ve' in a:
    import comfy
    from t257_krea2_wf import krea
    for k in [k for k in H if k in a] or H:
        for i in (1, 2): comfy.run(krea(H[k][2], H[k][0], H[k][1], 32000 + i), '9').save(f'{W}/{k}{i}.png'); print(k, i, flush=True)
if '--bang' in a:
    B = Image.new('RGB', (11 * 150, 300), '#fff')
    for i, k in enumerate(H):
        for j in (1, 2): m = Image.open(f'{W}/{k}{j}.png').convert('RGB'); m.thumbnail((146, 146)); B.paste(m, (i * 150 + 2, (j - 1) * 150 + 2))
    B.save(W + '/bang.jpg')
if '--xuat' in a:
    C = [s.split('=') for s in a[a.index('--xuat') + 1:]]; sys.argv = ['x']; import numpy as np
    for k, i in C:
        m = Image.open(f'{W}/{k}{i}.png').convert('RGB')
        if k == 'may': g = ImageOps.invert(m.convert('L')).filter(ImageFilter.MaxFilter(5)).point(lambda v: max(0, min(255, int((v - 50) * 1.6)))); o = Image.new('RGBA', g.size, (42, 32, 22, 0)); o.putalpha(g)
        else:   # độ trong theo khoảng cách tới trắng, trả màu về trước khi pha trắng: mép loang màu nước vẫn mềm
            x = np.asarray(m).astype(float) / 255; al = np.clip((1 - x.min(2)) * 1.3 - .08, 0, 1); c = np.clip((x - (1 - al[..., None])) / np.maximum(al[..., None], .02), 0, 1); o = Image.fromarray((np.dstack([c, al]) * 255).astype('uint8'), 'RGBA')
        o = o.crop(o.split()[3].point(lambda v: 255 if v > 40 else 0).getbbox()); o.thumbnail((96, 96) if k[:2] == 'bt' else (640, 460), Image.LANCZOS); f = f'{R}/hv_{k}.webp'; o.save(f, quality=86); print(k, o.size, os.path.getsize(f) // 1024, 'KB')
