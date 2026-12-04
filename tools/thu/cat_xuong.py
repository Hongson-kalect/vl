"""Tách nhân vật cầm kiếm thành mảnh cho bộ xương (the_gioi/108). Nguồn: thu_tran_3d/hinh/xuong_goc.png
   (FLUX klein edit từ hinh_dong/kiem_nam_dung_im_31.png: tay dang, bỏ kiếm, seed 11). Đa giác vạch tay trên ảnh 768×1152.
   Chạy: python tools/thu/cat_xuong.py [bảng xem trước.png]"""
import sys, json, base64
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

# tên: (đa giác, khớp xoay)
MANH = {
    'dau':     ([(325,60),(458,60),(458,175),(442,212),(405,224),(385,220),(352,196),(340,176),(325,150)], (385,205)),
    'than':    ([(318,214),(335,188),(415,212),(445,232),(482,262),(490,292),(478,330),(484,445),(476,498),(303,498),(292,447),(278,420),(304,350),(300,300),(262,264),(292,234)], (388,480)),
    'vay':     ([(303,462),(471,462),(486,520),(502,600),(522,750),(547,956),(500,976),(350,993),(260,980),(236,974),(207,951),(230,850),(260,640),(280,540),(300,490)], (388,478)),
    'tay_t1':  ([(236,268),(262,258),(288,264),(312,300),(306,350),(266,440),(252,456),(186,412),(174,402),(205,350),(224,290)], (278,288)),
    'tay_t2':  ([(178,396),(264,442),(240,478),(196,524),(160,550),(150,546),(132,578),(102,612),(54,598),(58,508),(116,502),(140,468)], (222,420)),
    'tay_p1':  ([(446,262),(490,266),(508,330),(547,415),(550,426),(478,456),(466,440),(474,380),(458,300)], (466,288)),
    'tay_p2':  ([(472,446),(546,412),(592,480),(618,514),(668,505),(684,592),(640,610),(584,560),(568,562),(534,538),(498,492)], (512,430)),
    'chan_t':  ([(250,972),(322,982),(314,1020),(314,1070),(302,1120),(218,1114),(220,1080),(254,1045),(250,1020)], (285,975)),
    'chan_p':  ([(438,972),(506,968),(512,1020),(542,1048),(600,1072),(592,1098),(540,1102),(443,1082),(442,1040),(450,1010)], (472,972)),
}
a = np.array(Image.open('thu_tran_3d/hinh/xuong_goc.png').convert('RGB')).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
nen = (r > g * 1.9 + 15) & (b > g * 1.4 + 10) & (b > 45)
al = Image.fromarray(np.where(nen, 0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
goc = Image.open('thu_tran_3d/hinh/xuong_goc.png').convert('RGBA'); goc.putalpha(al)
ra = {}; S = 0.5
for ten, (dg, khop) in MANH.items():
    m = Image.new('L', goc.size, 0); ImageDraw.Draw(m).polygon(dg, fill=255)
    p = goc.copy(); p.putalpha(ImageChops.multiply(al, m))
    bb = p.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox()
    c = p.crop(bb); c = c.resize((max(1, round(c.width * S)), max(1, round(c.height * S))), Image.LANCZOS)
    import io; buf = io.BytesIO(); c.save(buf, 'WEBP', quality=92)
    ra[ten] = {'x': bb[0], 'y': bb[1], 'w': bb[2] - bb[0], 'h': bb[3] - bb[1], 'khop': khop, 'anh': 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()}
open('thu_tran_3d/xuong_manh.js', 'w', encoding='utf-8').write('// sinh bởi tools/thu/cat_xuong.py — không sửa tay\nwindow.XUONG_MANH = ' + json.dumps(ra) + ';\n')
if len(sys.argv) > 1:
    sh = Image.new('RGB', (768 * 2, 1152), (205, 195, 165)); sh.paste(goc, (0, 0), goc); d = ImageDraw.Draw(sh)
    for ten, (dg, khop) in MANH.items(): d.line(dg + [dg[0]], fill=(20, 20, 20), width=2); d.ellipse([khop[0] - 6, khop[1] - 6, khop[0] + 6, khop[1] + 6], fill=(255, 255, 0))
    tach = {'dau': (0, -30), 'than': (0, 0), 'vay': (0, 45), 'tay_t1': (-35, 0), 'tay_t2': (-55, 20), 'tay_p1': (35, 0), 'tay_p2': (60, 20), 'chan_t': (-20, 60), 'chan_p': (20, 60)}
    for ten, (dg, khop) in MANH.items():
        m = Image.new('L', goc.size, 0); ImageDraw.Draw(m).polygon(dg, fill=255); p = goc.copy(); p.putalpha(ImageChops.multiply(al, m)); sh.paste(p, (768 + tach[ten][0], tach[ten][1]), p)
    sh.resize((1024, 768)).save(sys.argv[1])
