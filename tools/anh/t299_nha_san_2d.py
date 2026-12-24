"""t299: nhà có sân, tường rào, cổng cho phố nhìn chéo (the_gioi/190 §4.0 bản 4). Dựng khối thô bằng phép chiếu thẳng góc nghiêng 0,72 rad (cùng góc trận 3D) rồi cho FLUX klein tô lại thành tranh mực, nên mọi nhà cùng một góc.
Chạy: PYTHONUTF8=1 python t299_nha_san_2d.py [tên[:seed]…]   (bỏ qua file đã có). Cần ComfyUI 8188. Ra: demo/xem/hinh2d/lo_*.webp + lo.json (khung: rộng, sâu theo ô; gốc = góc trái trên của lô trong ảnh)."""
import os, sys, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t229_dia_diem_hinh as D
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); W = HERE + '/figure_lib/mau_2d'; O = os.path.normpath(HERE + '/../../demo/xem/hinh2d')
SY, SZ, S = math.sin(.72), math.cos(.72), 150      # chiều sâu, chiều cao trên ảnh; điểm ảnh mỗi ô
# tên: (rộng, sâu, nhà rộng, nhà sâu, cao tường, mái cao, tầng, mô tả)
H = {
 'nha_dan': (4, 4, 2.7, 1.7, .8, .8, 1, "a humble village cottage: thick golden-brown thatched straw roof, mud walls, wooden door; swept earth yard with a low bamboo and mud fence, a few chickens baskets and firewood"),
 'nha_dan2': (4, 4, 2.7, 1.7, .8, .75, 1, "a small village house: old grey clay tile roof, pale plaster walls, wooden door; earth yard with a low mud wall, a vegetable patch and a big water jar"),
 'nha_ban': (4, 4, 2.7, 1.7, .8, .8, 1, "a modest cottage: thatched roof with a red paper lantern by the door, plaster walls; tidy yard with a stone table, a training post and a low wall"),
 'truong_thon': (6, 4, 4, 1.8, .9, .9, 1, "a village headman residence: wide dark grey tile roof, white plaster walls, double wooden door, lanterns; stone paved courtyard, neat white wall capped with tiles"),
 'quan_tro': (5, 4, 3.4, 1.8, 1.6, .9, 2, "a two-storey wooden inn: dark tile roof, wooden balcony, red lanterns; courtyard with tables, benches and a horse trough, low wall"),
 'vo_quan': (5, 4, 3.4, 1.7, .9, .9, 1, "a martial arts school: dark tile roof, red pillars, open hall; sandy training yard with weapon rack and wooden dummies, sturdy wall"),
 'tiem_ren': (5, 4, 3.2, 1.7, .85, .8, 1, "a blacksmith shop: tile roof with a chimney, open front with glowing red forge; yard with an anvil, coal pile and stacked iron, low wall"),
 'y_quan': (4, 4, 2.8, 1.7, .85, .8, 1, "a herbal medicine shop: grey tile roof, wooden drawers visible inside; yard with round bamboo trays of drying green and brown herbs, low wall"),
 'cho': (6, 4, 4.4, 1.5, .6, .55, 1, "an open market hall with ochre and faded green cloth awnings on poles; yard full of small stalls, baskets of vegetables, fish and pottery, low fence"),
 'tien_trang': (4, 4, 2.8, 1.8, .95, .85, 1, "a money house: dark tile roof, sturdy brick walls, heavy red door; stone paved yard with two small stone lions, thick high wall"),
 'dinh': (6, 4, 4.2, 2, .9, 1.1, 1, "a village communal temple hall: large curved tile roof with upturned eaves, red pillars, stone steps; paved courtyard with a bronze incense burner, tile capped wall"),
 'ruong': (5, 4, 0, 0, 0, 0, 0, "a herb garden: neat rows of green medicinal plants filling the whole plot, low bamboo fence all around"),
 'dat_trong': (4, 4, 0, 0, 0, 0, 0, "an empty building plot: bare packed earth with a few weeds and small stones, low broken wooden fence all around"),
}
P = lambda x, y, z=0, m=120: (m + x * S, m + 150 + y * SY * S - z * SZ * S)
def khoi(k):
    w, d, nw, nd, c, r, t, _ = H[k]; X, Y = int(w * S + 240), int(d * SY * S + 330); X, Y = (X + 15) // 16 * 16, (Y + 15) // 16 * 16; im = Image.new('RGB', (X, Y), (255, 0, 255)); g = ImageDraw.Draw(im); f = .32 if nw else .22
    def da(pts, m): g.polygon([P(*p) for p in pts], fill=m, outline=(40, 34, 28))
    da([(0, 0), (w, 0), (w, d), (0, d)], (206, 188, 150) if k != 'ruong' else (128, 150, 92)); T, TT = (176, 160, 132), (150, 134, 108)
    da([(0, 0), (w, 0), (w, 0, f), (0, 0, f)], T); e = .13; da([(0, 0, f), (e, 0, f), (e, d, f), (0, d, f)], TT); da([(w - e, 0, f), (w, 0, f), (w, d, f), (w - e, d, f)], TT)
    if k == 'ruong':
        for i in range(6): da([(.4, .5 + i * .56), (w - .4, .5 + i * .56), (w - .4, .75 + i * .56), (.4, .75 + i * .56)], (84, 116, 64))
    if nw:
        x0, y1 = (w - nw) / 2, .55 + nd; x1, y0 = x0 + nw, .55; da([(x0, y1), (x1, y1), (x1, y1, c), (x0, y1, c)], (228, 216, 190)); m = w / 2; da([(m - .28, y1), (m + .28, y1), (m + .28, y1, .62), (m - .28, y1, .62)], (90, 64, 44))
        if t == 2: da([(x0 - .1, y1 + .1, .78), (x1 + .1, y1 + .1, .78), (x1 + .1, y1 + .1, .9), (x0 - .1, y1 + .1, .9)], (110, 80, 54))
        o = .28; ym = (y0 + y1) / 2; da([(x0 - o, ym, c + r), (x1 + o, ym, c + r), (x1 + o, y1 + o, c - .12), (x0 - o, y1 + o, c - .12)], (172, 138, 84) if k in ('nha_dan', 'nha_ban', 'cho') else (92, 92, 90))
    for a, b in ((0, w / 2 - .5), (w / 2 + .5, w)): da([(a, d), (b, d), (b, d, f), (a, d, f)], T); da([(a, d - e, f), (b, d - e, f), (b, d, f), (a, d, f)], TT)
    return im
def lam(k, seed):
    im = khoi(k); im.save(f'{W}/khoi_{k}.png'); x = H[k][7]
    a = comfy.edit(im, "Repaint this simple 3D block model as a finished traditional Chinese ink wash painting game sprite: thin black ink brush outlines, soft muted watercolor washes, dry brush texture, ancient Chinese wuxia. Keep EXACTLY the same high camera angle looking down from the front, the same outline, the same roof, the same walled rectangular plot with its front gate gap in the middle, the same position and size. It is " + x + ". The background outside the plot stays one solid flat pure magenta #ff00ff. Roof tiles are drawn evenly in light grey with thin lines, no solid black areas, no big ink blots. No people, no text, no seal.", seed=seed, steps=6); a.save(f'{W}/lo_{k}.png')
    m = D.khu_hong(D.tach_nen2(a)); r = .5; m.resize((round(m.width * r), round(m.height * r)), Image.LANCZOS).save(f'{O}/lo_{k}.webp', quality=86)
if __name__ == '__main__':
    xin = [x.split(':') for x in sys.argv[1:]] or [[k] for k in H if not os.path.exists(f'{O}/lo_{k}.webp')]
    for x in xin: lam(x[0], int(x[1]) if len(x) > 1 else 29900 + list(H).index(x[0])); print('ok', x[0], flush=True)
    json.dump({k: v[:2] for k, v in H.items()}, open(O + '/lo.json', 'w'))
