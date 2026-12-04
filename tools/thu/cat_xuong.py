"""Tách nhân vật cầm kiếm thành mảnh cho bộ xương (the_gioi/108). Nguồn: thu_tran_3d/hinh/xuong_goc.png
   (FLUX klein edit: nhìn nghiêng quay phải, tay dang, nắm đấm, bỏ kiếm, seed 27). Đa giác vạch tay trên ảnh 768×1152.
   tay_p = cánh tay đưa trước trong ảnh (xương gắn nó ở vai gần để cầm kiếm tay phải), tay_t = cánh tay đưa sau (gắn vai xa).
   Chạy: python tools/thu/cat_xuong.py [bảng xem trước.png]"""
import sys, json, base64
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

# tên: (đa giác, khớp xoay trong ảnh nguồn)
MANH = {
    'dau':     ([(316,60),(440,60),(462,155),(460,196),(442,212),(412,222),(408,236),(382,232),(352,210),(338,182),(318,150)], (378,205)),
    'than':    ([(325,190),(352,205),(406,228),(432,240),(461,266),(469,300),(473,350),(467,400),(475,440),(471,468),(468,500),(300,500),(303,465),(292,440),(278,400),(285,355),(258,322),(251,280),(268,246),(320,214)], (385,480)),
    'vay':     ([(303,462),(469,462),(472,545),(486,650),(504,815),(525,954),(496,972),(427,986),(337,994),(255,983),(205,952),(224,860),(246,747),(270,590),(298,500)], (385,478)),
    'tay_t1':  ([(258,256),(290,264),(324,300),(302,362),(282,396),(250,442),(171,386),(180,371),(200,343)], (285,295)),
    'tay_t2':  ([(188,362),(258,430),(235,456),(201,483),(188,492),(146,519),(124,529),(113,549),(100,558),(72,555),(57,541),(63,501),(98,481),(110,471),(143,425)], (212,400)),
    'tay_p1':  ([(440,270),(480,298),(519,358),(558,368),(549,462),(505,450),(468,437),(450,380),(436,310)], (455,320)),
    'tay_p2':  ([(512,362),(575,370),(624,381),(638,370),(664,357),(684,362),(695,375),(695,416),(680,430),(650,433),(622,428),(566,448),(551,463),(504,450),(497,408)], (522,405)),
    'chan_t':  ([(250,974),(324,984),(312,1025),(317,1036),(302,1051),(331,1080),(369,1099),(371,1112),(330,1121),(288,1112),(264,1101),(242,1097),(239,1054),(250,1024)], (285,985)),
    'chan_p':  ([(425,983),(498,968),(501,1005),(511,1017),(549,1046),(591,1058),(596,1079),(550,1095),(495,1091),(478,1087),(441,1083),(437,1040),(444,1017),(437,994)], (465,980)),
}
VIEN = {'than': [(320,214),(268,246),(251,280),(258,322),(285,355),(278,400),(292,440),(303,465)]}   # mép cắt cần viền lại nét
a = np.array(Image.open('thu_tran_3d/hinh/xuong_goc.png').convert('RGB')).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
nen = (r > g * 1.9 + 15) & (b > g * 1.4 + 10) & (b > 45)
al = Image.fromarray(np.where(nen, 0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
goc = Image.open('thu_tran_3d/hinh/xuong_goc.png').convert('RGBA'); goc.putalpha(al)
ra = {}; S = 0.5
for ten, (dg, khop) in MANH.items():
    m = Image.new('L', goc.size, 0); ImageDraw.Draw(m).polygon(dg, fill=255)
    p = goc.copy(); p.putalpha(ImageChops.multiply(al, m))
    if ten in VIEN: ImageDraw.Draw(p).line(VIEN[ten], fill=(24, 22, 20, 255), width=5, joint='curve')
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
