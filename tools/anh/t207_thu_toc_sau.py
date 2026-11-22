"""t207: thử tách lớp TÓC SAU: sửa hình đứng thành 'tóc thả' / 'búi cao', lấy phần tóc nằm ngoài silhouette thân gốc = lớp tóc sau."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t206_ve_hinh_hanh_dong as V
O = V.OUT
base = Image.open(f'{O}/kiem_nam_dung_im_21.png').convert('RGB')
P = {'xoa': 'the same character, exactly the same pose, face, clothes and colors, but now with long straight black hair hanging loose down behind the shoulders to the waist, solid flat magenta background #ff00ff, no shadow',
     'bun': 'the same character, exactly the same pose, face, clothes and colors, but now with the black hair gathered into a tall high topknot bun on top of the head, no hair at the back, solid flat magenta background #ff00ff, no shadow'}
b = V.tach_nen(base); ba = np.asarray(b)[..., 3] > 100
cells = [base]
for k, p in P.items():
    r = comfy.edit(base, p, seed=5); r.save(f'{O}/toc_{k}.png'); v = V.tach_nen(r); va = np.asarray(v)[..., 3] > 100
    ex = va & ~ba; print(k, 'điểm ngoài silhouette thân', int(ex.sum()), 'lệch', int((ba & ~va).sum()))
    a = np.asarray(v).copy(); a[..., 3] = (ex * 255).astype(np.uint8); lop = Image.fromarray(a, 'RGBA')
    bg = Image.new('RGBA', base.size, (232, 224, 206, 255)); bg.alpha_composite(lop); cells += [r, bg.convert('RGB')]
sh = Image.new('RGB', (384 * len(cells), 576)); [sh.paste(c.resize((384, 576)), (i * 384, 0)) for i, c in enumerate(cells)]; sh.save(f'{O}/thu_toc_sau.jpg', quality=88)
