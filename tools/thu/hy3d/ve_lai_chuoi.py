"""Vẽ lại cả chuỗi khung 3D bằng klein img2img (không tham chiếu), cắt-phóng quanh người rồi dán lại, nền trắng → trong suốt.
python tools/thu/hy3d/ve_lai_chuoi.py di_vong [saltu=5]   (nguồn: thu_tran_3d/xuong2n/de3d/<tên>_NN.png → ghi đè xuong2n/de/)"""
import sys, os, glob; sys.path.insert(0, 'tools/thu/hy3d'); sys.path.insert(0, 'tools/anh')
from ve_lai import *
from PIL import ImageDraw, ImageFilter
ten = sys.argv[1]; st = int(sys.argv[2]) if len(sys.argv) > 2 else 5
P5 = ("Clean ink-wash wuxia comic illustration of a young martial artist: black hair in a topknot with a small red tie, dark slate-grey-blue short-sleeve tunic with a crossed collar, "
      "wide dark red cloth sash at the waist, brown striped leather wrist guards, loose grey baggy trousers, black lace-up boots, bare bandaged fists, no sword, no weapon. "
      "Bold clean black outlines, flat cel colors. Keep the exact pose, body angle, head direction and framing. Plain white background.")
def trong_suot(im):                                           # nền = vùng trắng nối với viền ảnh
    g = im.convert('L'); m = g.point(lambda v: 255 if v > 238 else 0)
    ImageDraw.floodfill(m, (0, 0), 128); ImageDraw.floodfill(m, (m.width - 1, 0), 128); ImageDraw.floodfill(m, (0, m.height - 1), 128); ImageDraw.floodfill(m, (m.width - 1, m.height - 1), 128)
    a = m.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    o = im.convert('RGBA'); o.putalpha(a); return o
fs = sorted(glob.glob(f'thu_tran_3d/xuong2n/de3d/{ten}_*.png'))
for f in fs:
    out = f.replace('de3d', 'de')
    if os.path.exists(out + '.ok'): continue
    pose = nen_trang(f); c, box = cat_vuong(pose)
    r = ve_solo(c, prompt=P5, seed=1, steps=8, saltu=st)
    w, h = box[2] - box[0], box[3] - box[1]; r = r.resize((w, h), Image.LANCZOS)
    canvas = Image.new('RGB', pose.size, 'white'); canvas.paste(r, (box[0], box[1]))
    trong_suot(canvas).save(out); open(out + '.ok', 'w').close(); print(os.path.basename(out), flush=True)
