"""Thử TỰ VẼ trang sức bằng code (PIL, siêu lấy mẫu 4x), nét mực + mảng màu nhạt, nền trong suốt -> accessory_lib/draw/<món>.png (512x512)"""
import os, math, random
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/accessory_lib/draw'; os.makedirs(OUT, exist_ok=True)
K = 4; W = 512 * K
INK = (28, 26, 30, 255)
def canvas(): return Image.new('RGBA', (W, W), (0, 0, 0, 0))
def P(x, y): return (x * K, y * K)
def wob(pts, a=1.2, seed=1):
    r = random.Random(seed); return [(x + r.uniform(-a, a) * K, y + r.uniform(-a, a) * K) for x, y in pts]
def bez(p0, p1, p2, n=40):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]
def stroke(d, pts, w=3, col=INK):          # nét cọ: đường gấp khúc có độ dày đổi
    n = len(pts)
    for i in range(n - 1):
        t = i / max(1, n - 2); ww = w * K * (0.55 + 0.9 * math.sin(math.pi * t)) / 1.4
        d.line([pts[i], pts[i + 1]], fill=col, width=max(1, int(ww)))
        d.ellipse([pts[i][0] - ww / 2, pts[i][1] - ww / 2, pts[i][0] + ww / 2, pts[i][1] + ww / 2], fill=col)
def blob(img, poly, fill, blur=2.0):        # mảng màu nhạt (loang nhẹ)
    m = Image.new('L', img.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(blur * K))
    layer = Image.new('RGBA', img.size, fill); layer.putalpha(m.point(lambda v: int(v * fill[3] / 255))); img.alpha_composite(layer)
def poly_outline(d, poly, w=2.6):
    stroke(d, poly + [poly[0]], w)
def circle_pts(cx, cy, rx, ry, n=36, rot=0, seed=3):
    r = random.Random(seed); pts = []
    for i in range(n):
        a = 2 * math.pi * i / n; rr = 1 + r.uniform(-0.03, 0.03)
        x, y = rx * math.cos(a) * rr, ry * math.sin(a) * rr; pts.append(((cx + x * math.cos(rot) - y * math.sin(rot)) * K, (cy + x * math.sin(rot) + y * math.cos(rot)) * K))
    return pts
def fin(img): return img.resize((512, 512), Image.LANCZOS)
def tram_ngoc():
    im = canvas(); d = ImageDraw.Draw(im)
    shaft = bez(P(120, 420), P(250, 270), P(370, 130), 50)
    blob(im, [(x + 7 * K, y) for x, y in shaft] + [(x - 7 * K, y) for x, y in shaft[::-1]], (150, 98, 52, 210), 1)
    stroke(d, wob(shaft, 0.8, 2), 3.5)
    head = circle_pts(385, 108, 36, 30, rot=-0.6); blob(im, head, (80, 170, 130, 215), 3); poly_outline(d, wob(head, 0.8, 4), 3.2)
    blob(im, circle_pts(375, 100, 12, 9, rot=-0.6), (200, 240, 220, 200), 2)
    for off, ln in ((0, 150), (28, 110)):                                           # chuỗi ngọc trai rủ
        x0, y0 = 330 - off * 0.5, 175 + off * 0.9; stroke(d, [(x0 * K, (y0 + i) * K) for i in range(0, ln, 4)], 1.6)
        for j in range(5):
            cy = y0 + 26 + j * (ln - 30) / 4; pe = circle_pts(x0, cy, 8, 8, 18); blob(im, pe, (238, 232, 220, 240), 1); poly_outline(d, pe, 1.6)
    return fin(im)
def bo_dieu():
    im = canvas(); d = ImageDraw.Draw(im); gold = (222, 178, 60, 235)
    arch = bez(P(120, 190), P(256, 40), P(392, 190), 50)
    blob(im, [(x, y - 8 * K) for x, y in arch] + [(x, y + 8 * K) for x, y in arch[::-1]], gold, 1); stroke(d, wob(arch, 0.8, 5), 3.2); stroke(d, wob([(x, y + 8 * K) for x, y in arch], 0.8, 6), 2)
    hd = [P(256, 70), P(280, 40), P(310, 52), P(300, 78), P(266, 88)]; blob(im, hd, gold, 1); poly_outline(d, hd, 2.8)
    for cx in (150, 205, 256, 307, 362):
        top = bez(P(cx, 130 if abs(cx - 256) < 60 else 160), P(cx + 4, 200), P(cx, 250), 12); stroke(d, wob(top, 0.5, cx), 1.8)
        for j in range(4):
            cy = 255 + j * 34; b = circle_pts(cx, cy, 8, 11, 16); blob(im, b, (120, 200, 170, 230) if j % 2 else (238, 232, 220, 240), 1); poly_outline(d, b, 1.6)
    return fin(im)
def hoa_mau_don():
    im = canvas(); d = ImageDraw.Draw(im); rng = random.Random(9)
    for ang in (-2.3, -0.7):                                                       # 2 lá
        a1 = [(256 + 110 * math.cos(ang) * t + 22 * math.sin(math.pi * t) * math.sin(ang), 300 + 110 * math.sin(ang) * t - 22 * math.sin(math.pi * t) * math.cos(ang)) for t in [i / 14 for i in range(15)]]
        a2 = [(256 + 110 * math.cos(ang) * t - 22 * math.sin(math.pi * t) * math.sin(ang), 300 + 110 * math.sin(ang) * t + 22 * math.sin(math.pi * t) * math.cos(ang)) for t in [i / 14 for i in range(15)][::-1]]
        poly = [P(x, y) for x, y in a1 + a2]; blob(im, poly, (110, 160, 100, 220), 1.5); poly_outline(d, wob(poly, 0.6, 7), 2.4)
    for ring, (n, r, col) in enumerate([(7, 100, (232, 150, 170, 225)), (6, 78, (240, 170, 190, 230)), (5, 56, (246, 192, 206, 235)), (4, 34, (250, 214, 222, 240))]):
        for i in range(n):
            a = 2 * math.pi * i / n + ring * 0.5 + rng.uniform(-0.1, 0.1); cx, cy = 256 + r * 0.55 * math.cos(a), 250 + r * 0.55 * math.sin(a)
            pet = circle_pts(cx, cy, r * 0.42, r * 0.34, 22, rot=a, seed=ring * 9 + i); blob(im, pet, col, 2); poly_outline(d, wob(pet, 0.7, i), 2.2)
    ctr = circle_pts(256, 250, 14, 14, 16); blob(im, ctr, (236, 190, 70, 240), 1); poly_outline(d, ctr, 2)
    return fin(im)
def no_ruy_bang():
    im = canvas(); d = ImageDraw.Draw(im); red = (200, 52, 48, 235)
    for sgn in (-1, 1):
        loop = [P(256, 230)] + bez(P(256, 230), P(256 + sgn * 150, 90), P(256 + sgn * 180, 230), 20) + bez(P(256 + sgn * 180, 230), P(256 + sgn * 150, 360), P(256, 250), 20)
        blob(im, loop, red, 1.2); poly_outline(d, wob(loop, 0.8, 3 + sgn), 3)
        fold = bez(P(256 + sgn * 40, 200), P(256 + sgn * 100, 230), P(256 + sgn * 150, 220), 16); stroke(d, fold, 1.6)
        tail = [P(256, 250)] + bez(P(256, 250), P(256 + sgn * 70, 340), P(256 + sgn * 95, 440), 16) + [P(256 + sgn * 60, 420), P(256 + sgn * 34, 440)] + bez(P(256 + sgn * 34, 440), P(256 + sgn * 10, 330), P(256, 270), 16)
        blob(im, tail, (176, 40, 40, 235), 1); poly_outline(d, wob(tail, 0.8, 8 + sgn), 2.6)
    knot = [P(238, 215), P(274, 215), P(280, 262), P(232, 262)]; blob(im, knot, (160, 34, 38, 245), 1); poly_outline(d, knot, 3)
    return fin(im)
def hoa_tai_ngoc():
    im = canvas(); d = ImageDraw.Draw(im)
    for cx in (170, 342):
        hook = bez(P(cx - 14, 90), P(cx - 40, 50), P(cx, 40), 20) + bez(P(cx, 40), P(cx + 18, 60), P(cx, 120), 20); stroke(d, wob(hook, 0.5, cx), 3.2, (150, 110, 30, 255))
        stud = circle_pts(cx, 128, 11, 11, 14); blob(im, stud, (222, 178, 60, 245), 1); poly_outline(d, stud, 2)
        stroke(d, [(cx * K, (140 + i) * K) for i in range(0, 70, 4)], 2.2, (150, 110, 30, 255))
        pe = circle_pts(cx, 250, 36, 42, 30); blob(im, pe, (240, 236, 226, 250), 2); poly_outline(d, wob(pe, 0.7, cx), 3); blob(im, circle_pts(cx - 12, 234, 10, 12, 12), (255, 255, 255, 230), 1.5)
    return fin(im)
def dai_vai():
    im = canvas(); d = ImageDraw.Draw(im); blue = (62, 84, 130, 235)
    band = bez(P(40, 250), P(256, 190), P(472, 250), 40); blob(im, [(x, y - 16 * K) for x, y in band] + [(x, y + 16 * K) for x, y in band[::-1]], blue, 1.2)
    stroke(d, wob([(x, y - 16 * K) for x, y in band], 0.8, 11), 2.8); stroke(d, wob([(x, y + 16 * K) for x, y in band], 0.8, 12), 2.8)
    for sgn in (-1, 1):
        t = [P(256, 230)] + bez(P(256, 230), P(256 + sgn * 70, 330), P(256 + sgn * 120, 400), 18) + [P(256 + sgn * 90, 420), P(256 + sgn * 60, 395)] + bez(P(256 + sgn * 60, 395), P(256 + sgn * 30, 320), P(256, 255), 18)
        blob(im, t, (52, 72, 118, 240), 1); poly_outline(d, wob(t, 0.7, 20 + sgn), 2.6)
    kn = circle_pts(256, 226, 28, 22, 20); blob(im, kn, (46, 64, 108, 245), 1); poly_outline(d, kn, 3)
    return fin(im)
if __name__ == '__main__':
    for f in (tram_ngoc, bo_dieu, hoa_mau_don, no_ruy_bang, hoa_tai_ngoc, dai_vai): f().save(f'{OUT}/{f.__name__}.png'); print(f.__name__)
