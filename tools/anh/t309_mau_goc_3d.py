# Ảnh mẫu dáng chữ A để dựng nhân vật gốc 3D (nam, nữ; đồ bó trơn, đầu trọc để phối tóc + áo sau).  python t309_mau_goc_3d.py [hạt]
import sys, os
from PIL import Image
import comfy
from t257_krea2_wf import krea
W = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib/goc_3d'; os.makedirs(W, exist_ok=True); h = int(sys.argv[1]) if len(sys.argv) > 1 else 1
C = ", very short cropped black hair close to the skull, calm neutral face, wearing {m}, no patterns, no accessories, barefoot, bare hands with fingers slightly apart, standing straight in a symmetrical A-pose, arms held away from the body at 45 degrees, legs slightly apart, full body from head to feet visible with margin, straight front view, plain anatomy base mesh reference for a stylized semi realistic wuxia game character, neutral sports catalogue look, simple clean shapes, even flat lighting, no shadows, plain light grey background, no text"
# thân gốc để phối áo hở (người dùng 2026-12-25): nam cởi trần + quần soóc, nữ đồ bơi thể thao liền thân + quần soóc
P = {'nam': "one adult east asian man about thirty years old, athletic martial artist build, broad shoulders, bare chest" + C.format(m='plain dark grey fitted knee length shorts'), 'nu': "one adult east asian woman about thirty years old, athletic martial artist build" + C.format(m='a plain dark teal modest competition one piece swimsuit with high neckline and wide shoulder straps, plus plain dark grey fitted sports shorts to mid thigh')}
B = Image.new('RGB', (1000, 700), '#fff')
for i, (k, p) in enumerate(P.items()):
    m = comfy.run(krea(p, 896, 1216, 41000 + h), '9').convert('RGB'); m.save(f'{W}/{k}_{h}.png'); m.thumbnail((500, 700)); B.paste(m, (i * 500, 0))
B.save(W + '/bang.jpg', quality=88)
