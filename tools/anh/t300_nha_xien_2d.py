"""t300: nhà và cụm nhà góc xiên 45° (2:1) cho phố (the_gioi/190 §4.0 bản 5). Dựng khối thô rồi cho FLUX klein tô thành tranh mực; lật gương khi vẽ thì có hướng thứ hai.
Chạy: PYTHONUTF8=1 python t300_nha_xien_2d.py [--khoi] [tên[:seed]…]   (bỏ qua file đã có; --khoi chỉ dựng khối). Cần ComfyUI 8188.
Ra: demo/xem/hinh2d/x_*.webp + x.js (HX: tên → [rộng x, sâu y, gốc X, gốc Y, điểm ảnh mỗi ô]; gốc = góc (0,0) của lô, góc xa người xem). Trục: x xuống phải, y xuống trái; mặt nhìn thấy là x lớn và y lớn; cửa ở mặt y lớn."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); W = HERE + '/figure_lib/mau_2d'; O = os.path.normpath(HERE + '/../../demo/xem/hinh2d')
C, K, Z, LE = .7071, .3536, .866, 90
NGOI, TRANH, TUONG, GACH, DAT, DA, VAI = (96, 98, 98), (188, 150, 88), (232, 222, 200), (170, 140, 116), (208, 190, 152), (196, 192, 182), (206, 160, 100)
# khối: ('n', x, y, rộng, sâu, cao tường, cao mái, hướng sống mái 'x'|'y', màu mái, có cửa) nhà | ('t', x0, y0, x1, y1, cao) tường | ('d', x, y, rộng, sâu, màu) mặt đất | ('h', x, y, z, rộng, sâu, cao, màu) hộp
nha = lambda x, y, w, d, c=1., r=.9, s='x', m=NGOI, cua=1: ('n', x, y, w, d, c, r, s, m, cua)
rao = lambda w, d, h=.5, g=.6: [('t', 0, 0, w, 0, h), ('t', 0, 0, 0, d, h)], lambda w, d, h=.5, g=.6: [('t', w, 0, w, d, h), ('t', 0, d, w / 2 - g, d, h), ('t', w / 2 + g, d, w, d, h)]
def cum(w, d, m, khoi, h=.5): return [('d', 0, 0, w, d, m)] + rao[0](w, d, h) + khoi + rao[1](w, d, h)
H = {
 'nha_tranh': (3, 2.4, [nha(.2, .2, 2.6, 1.9, .9, .95, 'x', TRANH)], "a humble village cottage: thick golden straw thatched roof, mud walls, one wooden door, a water jar and firewood by the wall"),
 'nha_ngoi': (3, 2.4, [nha(.2, .2, 2.6, 1.9, 1, .8)], "a small village house: grey clay tile roof, pale plaster walls, one wooden door and a small window"),
 'nha_L': (4.2, 3.8, [nha(.2, .2, 3.8, 1.7, 1, .8), nha(.2, 1.9, 1.5, 1.7, .85, .65, 'y', NGOI, 0)], "an L-shaped farmhouse: grey tile roofs, pale plaster walls, wooden door, baskets and drying racks in the corner"),
 'nha_tranh_s': (3, 2.4, [nha(.2, .2, 2.6, 1.9, .9, .95, 'x', TRANH, 0)], "the BACK side of a village cottage: thick straw thatched roof, plain mud walls with one tiny window, no door"),
 'nha_ngoi_s': (3, 2.4, [nha(.2, .2, 2.6, 1.9, 1, .8, 'x', NGOI, 0)], "the BACK side of a small house: grey tile roof, plain weathered plaster walls with one tiny window, no door"),
 'truong_thon': (6, 6, cum(6, 6, DAT, [nha(.5, .4, 5, 1.9, 1.15, 1), nha(.4, 2.6, 1.5, 2.6, .9, .7, 'y', NGOI, 0), nha(4.3, 2.6, 1.4, 2.4, .9, .7, 'y', NGOI, 0)], .6), "a village headman courtyard residence: a main hall at the back and two side houses around a yard, grey tile roofs, white walls, a tree and a stone table in the yard, white outer wall capped with tiles with a gate opening in front"),
 'quan_tro': (5.4, 4.6, [('d', 0, 0, 5.4, 4.6, DAT), nha(.3, .3, 3.4, 2.4, 2, .95), nha(3.7, .5, 1.5, 2, 1, .7, 'x', NGOI, 0)], "a two-storey wooden inn with grey tile roofs, a wooden balcony, red paper lanterns, outdoor tables with benches in front, a one-storey side wing"),
 'vo_quan': (6, 5.6, cum(6, 5.6, DAT, [nha(.6, .4, 4.8, 1.9, 1.1, .95)], .55), "a martial arts school: main hall with red pillars at the back of a sandy training yard, wooden dummies, weapon racks, a drum, grey tile roof, outer wall with a gate opening in front"),
 'tiem_ren': (4.4, 3.6, [('d', 0, 0, 4.4, 3.6, DAT), nha(.3, .3, 2.8, 2.1, 1, .8), ('h', 3.3, .6, 0, .8, .8, 1.7, GACH)], "a blacksmith workshop: grey tile roof, open front with a glowing red forge, a brick chimney furnace with smoke at the side, anvil, coal and iron bars in front"),
 'y_quan': (4.4, 3.8, [('d', 0, 0, 4.4, 3.8, DAT), nha(.3, .3, 3, 2, 1.05, .8), nha(3.2, .8, 1, 1.7, .8, .55, 'y', NGOI, 0)], "a herbal medicine shop: grey tile roof, open wooden front with drawers, round bamboo trays of drying herbs in front, green herb pots"),
 'cho': (6.4, 5, [('d', 0, 0, 6.4, 5, DAT), nha(.4, .3, 2.4, 1.5, .9, .5, 'x', VAI, 0), nha(3.4, .3, 2.4, 1.5, .9, .5, 'x', (150, 168, 130), 0), nha(.4, 2.8, 2.4, 1.5, .9, .5, 'x', (150, 168, 130), 0), nha(3.4, 2.8, 2.4, 1.5, .9, .5, 'x', VAI, 0)], "an open air market: four stalls with ochre and faded green cloth awnings on wooden poles, open sides, baskets of vegetables, fish, pottery and cloth, sacks and barrels between the stalls"),
 'tien_trang': (4.4, 4, [('d', 0, 0, 4.4, 4, DA), nha(.3, .3, 3.8, 2.6, 1.3, .95, 'x', NGOI)], "a money house: sturdy dark brick walls, grey tile roof, a heavy red door with two small stone lions, tiny barred windows, stone paved front"),
 'dinh': (6.4, 6, [('d', 0, 0, 6.4, 6, DA), ('h', .4, .4, 0, 5.6, 3.4, .35, DA), nha(.8, .7, 4.8, 2.6, 1.6, 1.3)], "a grand village temple hall raised on a stone platform with front steps: big curved tile roof with upturned eaves, red pillars and red doors, a bronze incense burner and two stone lanterns on the paved forecourt"),
 'thap': (3, 3, [('h', .3, .3, 0, 2.4, 2.4, .3, DA), ('h', .6, .6, .3, 1.8, 1.8, 3.6, TUONG), nha(.4, .4, 2.2, 2.2, 3.9, 1.1, 'x', NGOI, 0)], "a tall three-storey pagoda tower with a curved tile roof on each storey, red railings, on a stone base"),
 'phu': (8, 7, cum(8, 7, DA, [nha(1.2, .5, 5.6, 2.1, 1.4, 1.15), nha(.4, 3, 1.6, 3.2, 1, .75, 'y', NGOI, 0), nha(6, 3, 1.6, 3.2, 1, .75, 'y', NGOI, 0)], .8), "a wealthy clan mansion: a tall main hall and two long side halls around a paved courtyard with a small pond, a rock garden and a pine tree, dark grey tile roofs, white walls, outer wall capped with tiles with a grand gate opening in front"),
 'duoc_vien': (5, 4.6, cum(5, 4.6, (150, 166, 110), [nha(.3, .3, 1.6, 1.3, .8, .6, 'x', TRANH)], .35), "a herb garden: neat rows of green medicinal plants, a tiny straw hut in the back corner, low bamboo fence with an opening in front"),
 'dat_trong': (4, 3.6, cum(4, 3.6, DAT, [], .3), "an empty building plot of bare packed earth with weeds, stones and a pile of timber, low broken bamboo fence"),
 'ray': (3.4, 2.6, [('d', 0, 0, 3.4, 2.6, (150, 166, 110))], "a small flat vegetable patch with neat rows of cabbages and turned soil, no fence"),
 'gieng': (2, 2, [('d', 0, 0, 2, 2, DA), ('h', .55, .55, 0, .9, .9, .5, DA)], "a round stone village well with a wooden frame, rope and bucket, on worn paving stones"),
 'xe': (2.2, 1.6, [('h', .3, .4, .3, 1.5, .8, .45, GACH)], "a wooden hand cart loaded with sacks and barrels"),
}
P = lambda x, y, z=0: ((x - y) * C, (x + y) * K - z * Z)
def khoi(k):
    w, d, B, _ = H[k]; dz = max([b[5] + b[6] + .4 for b in B if b[0] == 'n'] + [b[3] + b[6] for b in B if b[0] == 'h'] + [.6]); rw, rh = (w + d) * C, (w + d) * K + dz * Z * .92; S = min(150, (1024 - 2 * LE) / rw, (960 - 2 * LE) / rh)
    X, Y = (int(rw * S + 2 * LE) + 15) // 16 * 16, (int(rh * S + 2 * LE) + 15) // 16 * 16; ox, oy = LE + d * C * S, Y - LE - (w + d) * K * S; im = Image.new('RGB', (X, Y), (255, 0, 255)); g = ImageDraw.Draw(im)
    def da(pts, m, t=1.): g.polygon([(ox + a * S, oy + b * S) for a, b in (P(*p) for p in pts)], fill=tuple(int(c * t) for c in m), outline=(40, 34, 28))
    def hop(x, y, z, a, b, c, m): da([(x, y + b, z), (x + a, y + b, z), (x + a, y + b, z + c), (x, y + b, z + c)], m); da([(x + a, y, z), (x + a, y + b, z), (x + a, y + b, z + c), (x + a, y, z + c)], m, .82); da([(x, y, z + c), (x + a, y, z + c), (x + a, y + b, z + c), (x, y + b, z + c)], m, 1.06)
    for b in B:
        if b[0] == 'd': _, x, y, a, e, m = b; da([(x, y), (x + a, y), (x + a, y + e), (x, y + e)], m)
        elif b[0] == 'h': hop(*b[1:])
        elif b[0] == 't': _, x0, y0, x1, y1, h = b; e = .14; hop(x0 - (e if x0 == x1 and x0 else 0), y0 - (e if y0 == y1 and y0 else 0), 0, x1 - x0 or e, y1 - y0 or e, h, (222, 214, 196))
        else:
            _, x, y, a, e, c, r, s, m, cua = b; nen = .35 if k == 'dinh' else 0; hop(x, y, nen, a, e, c, TUONG if m != VAI else (190, 170, 140)); o = .22; t = nen + c; h0 = t - .1
            if cua: q = x + a / 2; da([(q - .28, y + e, nen), (q + .28, y + e, nen), (q + .28, y + e, nen + .75), (q - .28, y + e, nen + .75)], (96, 62, 44))
            if s == 'x':
                v = y + e / 2; da([(x + a, y, t), (x + a, y + e, t), (x + a, v, t + r)], TUONG, .82); da([(x - o, y - o, h0), (x + a + o, y - o, h0), (x + a + o, v, t + r), (x - o, v, t + r)], m, .8); da([(x - o, y + e + o, h0), (x + a + o, y + e + o, h0), (x + a + o, v, t + r), (x - o, v, t + r)], m, 1.1)
            else:
                v = x + a / 2; da([(x, y + e, t), (x + a, y + e, t), (v, y + e, t + r)], TUONG); da([(x - o, y - o, h0), (x - o, y + e + o, h0), (v, y + e + o, t + r), (v, y - o, t + r)], m, 1.05); da([(x + a + o, y - o, h0), (x + a + o, y + e + o, h0), (v, y + e + o, t + r), (v, y - o, t + r)], m, .85)
    return im, [w, d, ox, oy, S]
def lam(k, seed):
    import comfy, t229_dia_diem_hinh as D
    im, g = khoi(k); a = comfy.edit(im, "Repaint this simple isometric 3D block model as a finished traditional Chinese ink wash painting game sprite: thin black ink brush outlines, soft muted watercolor washes, dry brush texture, ancient Chinese wuxia. Keep EXACTLY the same isometric camera angle, the same diagonal orientation, the same roofs, the same footprint, position and size. It is " + H[k][3] + (". Roofs are entirely golden brown straw thatch, no tiles at all" if 'tranh' in k or k == 'duoc_vien' else ". No roof and no building at all" if k in ('ray', 'xe') else ". Four cloth awnings only, no tiled roofs" if k == 'cho' else ". Roof tiles drawn evenly in light grey with thin lines") + ". Bare ground inside the plot is warm light brown packed earth, no solid black areas, no big ink blots. The background stays one solid flat pure magenta #ff00ff, no cast shadow. No people, no text, no seal.", seed=seed, steps=6)
    a.save(f'{W}/x_{k}.png'); m = D.khu_hong(D.tach_nen2(a)); r = min(1, 70 / g[4]); m.resize((round(m.width * r), round(m.height * r)), Image.LANCZOS).save(f'{O}/x_{k}.webp', quality=86)
def bang(ds, f, r=1):
    B = Image.new('RGB', (1200, 240 * ((len(ds) + 4) // 5)), (214, 206, 184))
    for i, p in enumerate(ds): m = Image.open(p).convert('RGBA'); m.thumbnail((236, 236)); B.paste(m, (i % 5 * 240, i // 5 * 240), m)
    B.save(f)
if __name__ == '__main__':
    A = sys.argv[1:]; sua = lambda v: [round(x * (min(1, 70 / v[4]) if i > 1 else 1), 2) for i, x in enumerate(v)]
    open(O + '/x.js', 'w').write('window.HX=' + json.dumps({k: sua(khoi(k)[1]) for k in H}) + ';\n')
    if '--khoi' in A:
        for k in H: khoi(k)[0].save(f'{W}/xk_{k}.png')
        bang([f'{W}/xk_{k}.png' for k in H], W + '/bang_khoi.jpg'); sys.exit()
    xin = [x.split(':') for x in A] or [[k] for k in H if not os.path.exists(f'{O}/x_{k}.webp')]
    for x in xin: lam(x[0], int(x[1]) if len(x) > 1 else 30000 + list(H).index(x[0])); print('ok', x[0], flush=True)
    bang([f'{O}/x_{k}.webp' for k in H if os.path.exists(f'{O}/x_{k}.webp')], W + '/bang_x.jpg')
