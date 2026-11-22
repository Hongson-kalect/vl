import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t226_hinh_dang as H, t222_ma_no_canh as N
ks = ['van_nhan', 'quan_lai', 'cung_nu', 'dao_si']; W, Hh = 256, 384
sh = Image.new('RGB', (len(ks) * W * 1, 2 * (Hh + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
for r, vk in enumerate(('kiem', 'quat')):
    base = Image.open(N.mnc(vk, 'nu')).convert('RGB')
    for c, ma in enumerate(ks):
        o = comfy.edit(base, H.P(ma, 'nu') + " In motion the long hem flares and swings with the stride but still covers the legs.", seed=11, steps=8); o.save(f'{H.OUT}/{ma}_{vk}_edit.png')
        sh.paste(o.resize((W, Hh)), (c * W, r * (Hh + 16) + 16)); d.text((c * W + 3, r * (Hh + 16) + 2), f'{ma} {vk}', fill=(0, 0, 0))
sh.save(H.OUT + '/thu_pose.jpg', quality=88)
