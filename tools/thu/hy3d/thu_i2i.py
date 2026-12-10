import sys; sys.path.insert(0,'tools/thu/hy3d'); sys.path.insert(0,'tools/anh')
from ve_lai import *
P5 = ("Clean ink-wash wuxia comic illustration of a young martial artist: black hair in a topknot with a small red tie, dark slate-grey-blue short-sleeve tunic with a crossed collar, "
      "wide dark red cloth sash at the waist, brown striped leather wrist guards, loose grey baggy trousers, black lace-up boots, bare bandaged fists, no sword, no weapon. "
      "Bold clean black outlines, flat cel colors. Keep the exact pose, body angle, head direction and framing. Plain white background.")
for i in ('00', '15', '30', '45'):
    pose = nen_trang(f'thu_tran_3d/xuong2n/de/di_vong_{i}.png'); c, box = cat_vuong(pose)
    for st in (4, 5):
        ve_solo(c, prompt=P5, seed=1, steps=8, saltu=st).save(f'tools/thu/hy3d/vl/p_{i}_{st}.png')
    c.save(f'tools/thu/hy3d/vl/p_{i}_src.png')
