"""Ráp theo anchors_user.json (xuất từ trang chinh_trong_tam.html). Không có file thì dùng mặc định trong manifest.
Điểm neo (xanh) luôn đặt khít chữ thập đỏ. Chạy: python t18_apply_user.py -> adult/f10_sheet.jpg, adult/f10_<0|1>_<tên>.png"""
import os, sys, json, glob
from PIL import Image, ImageDraw
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); TOOL = os.path.join(A, 'tool'); AS = os.path.join(TOOL, 'assets')
man = json.load(open(os.path.join(TOOL, 'manifest.json')))
cands = [os.path.join(A, 'anchors_user.json')] + glob.glob(r'C:\Users\mouse\Downloads\anchors_user*.json')
cands = [c for c in cands if os.path.exists(c)]
if cands:
    path = max(cands, key=os.path.getmtime); U = json.load(open(path)); print('dùng', path)
else:
    U = dict(slots=man['slots'], eye_spread=0, eye_dy=0, anchors={n: {p: man['items'][n]['parts'][p]['anchor'] for p in ('eyes', 'nose', 'mouth')} for n in man['sources']}); print('dùng mặc định')
face = Image.open(os.path.join(AS, 'face.png')).convert('RGBA')
def part(n, p, shade):
    pt = man['items'][n]['parts'][p]; f = man['items'][n]['f']; a = U['anchors'][n][p]; sl = U['slots'][p]; y = sl[1] + (U['eye_dy'] if p == 'eyes' else 0)
    out = []
    for kind in (['shade'] if shade else []) + ['core']:
        im = Image.open(os.path.join(AS, f'{n}_{p}_{kind}.png')).convert('RGBA')
        def put(canvas, crop, sx0):
            c = im.crop(crop); w, h = max(1, int(round(c.width * f))), max(1, int(round(c.height * f))); c = c.resize((w, h), Image.LANCZOS)
            return c, (int(round(sl[0] - a[0] * f + sx0 * f + dxs)), int(round(y - a[1] * f)))
        sp = U['eye_spread'] if p == 'eyes' else 0
        if p == 'eyes' and sp:
            ax = int(man['items'][n]['axis']); dxs = -sp / 2; out.append(put(None, (0, 0, ax, pt['h']), 0)); dxs = sp / 2; out.append(put(None, (ax, 0, pt['w'], pt['h']), ax))
        else:
            dxs = 0; out.append(put(None, (0, 0, pt['w'], pt['h']), 0))
    return out
def compose(n, shade):
    im = face.copy()
    for p in ('eyes', 'nose', 'mouth'):
        for c, pos in part(n, p, shade): im.alpha_composite(c, pos)
    return im
if __name__ == '__main__':
    CR = (235, 185, 540, 440); S = 1.4; w, h = int((CR[2] - CR[0]) * S), int((CR[3] - CR[1]) * S)
    sh = Image.new('RGB', (w * 4, (h + 14) * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
    for i, n in enumerate(man['sources']):
        im = compose(n, False); im.convert('RGB').save(os.path.join(A, 'f10_0_%s.png' % n)); compose(n, True).convert('RGB').save(os.path.join(A, 'f10_1_%s.png' % n))
        t = im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS); dd = ImageDraw.Draw(t)
        for p in ('eyes', 'nose', 'mouth'):
            sl = U['slots'][p]; X = (sl[0] - CR[0]) * S; Y = (sl[1] + (U['eye_dy'] if p == 'eyes' else 0) - CR[1]) * S
            dd.line([X - 14, Y, X + 14, Y], fill=(230, 0, 0)); dd.line([X, Y - 14, X, Y + 14], fill=(230, 0, 0)); dd.line([X - 6, Y, X + 6, Y], fill=(0, 170, 0)); dd.line([X, Y - 6, X, Y + 6], fill=(0, 170, 0))
        sh.paste(t, ((i % 4) * w, (i // 4) * (h + 14) + 14)); d.text(((i % 4) * w + 4, (i // 4) * (h + 14) + 1), n, fill=(0, 0, 200))
    sh.save(os.path.join(A, 'f10_sheet.jpg'), quality=90)
