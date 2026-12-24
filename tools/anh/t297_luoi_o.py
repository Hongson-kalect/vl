"""t297: bước 4.1 (the_gioi/173 O1) — lưới ô vuông 12,5 km của Đại Dực (bản thử ?dd=1) và chuỗi ô của từng cạnh.
(173 §7 ghi t258 nhưng số đó đã dùng.)

Chạy SAU t257 (mặt nạ địa hình) và mỗi khi đổi nút / cạnh / km trong demo/dd/dai_duc.js. Tất định: chạy lại ra y hệt.
Đầu vào : the_gioi/ban_do/dia_hinh_id.png, the_gioi/du_lieu/dia_hinh.json; nút, cạnh, loại đường đọc từ chính game (nạp demo trong Node, ?dd=1&o=0)
Đầu ra  : demo/dd/o_dd.js (window.DD_O, cho demo/he/o_ban_do.js)
Tuỳ chọn: --anh <file.png> vẽ thêm ảnh kiểm tra (≤ 1024 px, không đưa vào kho)
Mọi số TẠM. Hệ số thời gian không ở đây mà ở OBD.CF (demo/he/o_ban_do.js).
"""
import heapq, json, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KM = 30.0          # km mỗi đơn vị toạ độ (như t257, dai_duc.js CF.kmDonVi)
O = 12.5           # cạnh một ô, km: CHỖ DUY NHẤT đổi cỡ ô (tạm; 173 §4.1 ghi 25, người dùng muốn phóng to 2026-12-24). Đổi thì hiệu chỉnh lại OBD.CF.bu
LE = 6             # số ô lề quanh nút ngoài cùng
NUOC = 0.12        # phần nước ngọt trong ô từ mức này thì ô «có nước»
CACH = 50.0        # hai nút cách nhau ít nhất bấy nhiêu km (4 ô)
U = O / KM         # cạnh một ô theo đơn vị toạ độ

ST = json.load(open(os.path.join(ROOT, 'the_gioi', 'du_lieu', 'dia_hinh.json'), encoding='utf8'))['sinh_thai']
LOP = [b['id'] for b in ST]
# giá đi qua một ô khi TÌM đường (không phải thời gian đi): đường bộ / đèo tránh núi, đầm, nước vừa phải để không vòng quá xa
GIA = {'dong_bang': 1, 'thao_nguyen': 1, 'ven_bien': 1.1, 'oc_dao': 1, 'dao': 1.2, 'hoang_mac': 1.15, 'sa_mac': 1.3, 'rung': 1.2, 'rung_ram': 1.5,
       'nui': 1.4, 'nui_tuyet': 1.8, 'bang_nguyen': 1.6, 'nui_lua': 1.8, 'dam_lay': 1.6, 'ho': 3}
BIEN = {'hai', 'san_ho'}                   # đường bộ, đèo không đi qua
GIA_DEO = {'nui': 1, 'nui_tuyet': 1.2}     # cạnh đèo đi trong núi là phải lẽ
GIA_CAN = 6                                # cạnh thuỷ đi qua ô không có nước (gồm đầm Bãi Lau: mặt nạ 7a vẽ đầm đè lên Hoàng Thủy nên đường thuỷ xuyên đầm)
GIA_NUT = 25                               # đi xuyên ô của nút khác
HUONG = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]   # chữ số 0–7, y tăng xuống dưới

# 4.4c: ba con đường vẽ lại (người dùng 2026-12-24: đường cũ vòng, đi từng ô nhanh hơn bấm nút). Các cạnh khác giữ y như cũ: vẽ xong hết rồi mới vẽ lại ba cạnh này.
#  'theo_duong': đèo nhập vào đường có sẵn của cạnh khác khi lối đó nhanh hơn. Giá theo thời gian đi thật (OBD.CF.duong, .ngoai), phần chậm hơn 1 chỉ tính NAC_VE (như người nấc 9) để hợp cả nấc thấp lẫn cao
#  số              : cạnh thuỷ, giá đi qua ô khô (thay GIA_CAN): kênh đào thay cho vòng xa. Dực Kinh – Lạc Nhạn: 2,7 → kênh gần thẳng, 428 km, 19 ô khô; từ 2,8 trở lên thì nhảy sang vòng 760 km (10,4 giờ) và kéo theo đường Lạc Nhạn – Vô Ảnh đổi
VE_LAI = {('NODE_38', 'NODE_42'): 'theo_duong', ('NODE_06', 'NODE_43'): 'theo_duong', ('NODE_01', 'NODE_02'): 2.7}
GIO_DUONG = {'bo': .93, 'thuy': .55, 'deo': 1.49}; NAC_VE = .75

def doc_game():
    js = "const M=require('./tools/test/moi_truong');M.nap({search:'?dd=1&o=0'});" \
         "console.log('@@'+JSON.stringify({nut:DATA.ban_do.nut.map(n=>({id:n.id,ten:n.ten,x:n.x,y:n.y,vy:n.tier==='VY'}))," \
         "canh:DATA.ban_do.canh.map(e=>({a:e.a,b:e.b,km:e.km,loai:DG.loai(e.a,e.b)}))}));process.exit(0)"
    ra = subprocess.check_output(['node', '-e', js], cwd=ROOT).decode('utf8')
    return json.loads(next(l for l in ra.split('\n') if l.startswith('@@'))[2:])

def tinh(G):
    nut, canh = G['nut'], G['canh']
    lab = np.array(Image.open(os.path.join(ROOT, 'the_gioi', 'ban_do', 'dia_hinh_id.png'))); K = lab.shape[0] / 100.0
    xs, ys = [n['x'] for n in nut], [n['y'] for n in nut]
    W = int((max(xs) - min(xs)) / U) + 1 + 2 * LE; H = int((max(ys) - min(ys)) / U) + 1 + 2 * LE
    x0 = round((min(xs) + max(xs)) / 2 - W * U / 2, 3); y0 = round((min(ys) + max(ys)) / 2 - H * U / 2, 3)

    # ---------- địa hình chủ đạo từng ô ----------
    dia = [[None] * W for _ in range(H)]; nuoc = [[False] * W for _ in range(H)]; iho = LOP.index('ho')
    for y in range(H):
        for x in range(W):
            o = lab[int((y0 + y * U) * K):int((y0 + (y + 1) * U) * K), int((x0 + x * U) * K):int((x0 + (x + 1) * U) * K)]
            c = np.bincount(o.ravel(), minlength=len(LOP)); dia[y][x] = LOP[int(c.argmax())]; nuoc[y][x] = c[iho] / o.size >= NUOC

    # ---------- ô nút: ô chứa toạ độ; trùng thì nút sau (vùng thú xếp cuối) dời sang ô trống có tâm gần nhất ----------
    chiem, onut = {}, {}
    for n in nut:
        fx, fy = (n['x'] - x0) / U, (n['y'] - y0) / U; c = (int(fx), int(fy))
        if c in chiem:
            ds = [(round((x + .5 - fx) ** 2 + (y + .5 - fy) ** 2, 6), y, x) for y in range(H) for x in range(W) if (x, y) not in chiem and dia[y][x] not in BIEN]
            _, y, x = min(ds); print('CẢNH BÁO:', f"dời {n['id']} {n['ten']}: ô {c} đã có {chiem[c]} → {(x, y)}"); c = (x, y)
        chiem[c] = n['id']; onut[n['id']] = c

    # ---------- chuỗi ô của cạnh ----------
    def gia(loai, x, y, dau):
        if (x, y) in dau: return 1
        t = dia[y][x]; g = GIA_NUT if (x, y) in chiem else 0
        if loai == 'thuy': return g + (1 if nuoc[y][x] or t in BIEN or t == 'ho' else GIA_CAN)
        if t in BIEN: return None
        return g + ((GIA_DEO.get(t) if loai == 'deo' else None) or GIA[t])
    BUOC = {}                                      # bước (ô, ô) → loại đường nhanh nhất đã có ở đó
    def ghi_buoc(loai, c, s):
        for h in s:
            v = (c[0] + HUONG[int(h)][0], c[1] + HUONG[int(h)][1])
            for k in ((c, v), (v, c)):
                if k not in BUOC or GIO_DUONG[loai] < GIO_DUONG[BUOC[k]]: BUOC[k] = loai
            c = v
    def tim(loai, a, b, ve=None):
        d, tu, xong, q = {a: 0}, {}, set(), [(0, a[1], a[0])]
        while q:
            du, y, x = heapq.heappop(q); u = (x, y)
            if u in xong: continue
            xong.add(u)
            if u == b: break
            for h, (dx, dy) in enumerate(HUONG):
                v = (x + dx, y + dy)
                if not (0 <= v[0] < W and 0 <= v[1] < H) or v in xong: continue
                if ve == 'theo_duong':
                    if (v in chiem and v != b) or dia[v[1]][v[0]] in BIEN: continue
                    l = BUOC.get((u, v)); h1 = GIO_DUONG[l] if l in ('bo', 'deo') else GIO_DUONG[loai]
                    g = g0 = 1 + (h1 - 1) * NAC_VE if h1 > 1 else h1
                    if l not in ('bo', 'deo') and dia[v[1]][v[0]] == 'ho': g = g0 = 3
                else:
                    g = ve if ve and v not in (a, b) and not (nuoc[v[1]][v[0]] or dia[v[1]][v[0]] == 'ho') else gia(loai, *v, (a, b))
                    if g is None: continue
                    g0 = ve if ve and u not in (a, b) and not (nuoc[y][x] or dia[y][x] == 'ho') else gia(loai, x, y, (a, b))
                nd = round(du + (1.41421 if dx and dy else 1) * (g + g0) / 2, 5)
                if v not in d or nd < d[v]: d[v] = nd; tu[v] = (u, h); heapq.heappush(q, (nd, v[1], v[0]))
        s, u = '', b
        while u != a: u, h = tu[u]; s = str(h) + s
        return s
    ra = []
    for e in canh: e['s'] = tim(e['loai'], onut[e['a']], onut[e['b']])
    ve = lambda e: VE_LAI.get((e['a'], e['b'])) or VE_LAI.get((e['b'], e['a']))
    for e in canh:
        if not ve(e): ghi_buoc(e['loai'], onut[e['a']], e['s'])
    for e in canh:
        if ve(e): e['s'] = tim(e['loai'], onut[e['a']], onut[e['b']], ve(e))
    for e in canh:
        s = e['s']; ra.append([e['a'], e['b'], e['km'], s])
        e['kmo'] = sum(O * (2 ** .5 if int(c) % 2 else 1) for c in s)

    return dict(W=W, H=H, x0=x0, y0=y0, dia=dia, nuoc=nuoc, onut=onut, chiem=chiem, ra=ra, tim=tim)

def main():
    G = doc_game(); nut, canh = G['nut'], G['canh']; T = tinh(G)
    W, H, x0, y0, dia, nuoc, onut, chiem, ra = (T[k] for k in ('W', 'H', 'x0', 'y0', 'dia', 'nuoc', 'onut', 'chiem', 'ra'))

    # ---------- ghi ----------
    dung = sorted({t for r in dia for t in r}, key=LOP.index); chu = {t: chr(97 + i) for i, t in enumerate(dung)}
    nen = [''.join(chu[dia[y][x]].upper() if nuoc[y][x] else chu[dia[y][x]] for x in range(W)) for y in range(H)]
    with open(os.path.join(ROOT, 'demo', 'dd', 'o_dd.js'), 'w', encoding='utf8', newline='\n') as f:
        J = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
        f.write('/* Sinh bởi tools/anh/t297_luoi_o.py — đừng sửa tay. Bước 4.1 (the_gioi/173 O1): lưới ô Đại Dực (?dd=1), mọi thứ TẠM. Đọc qua OBD (he/o_ban_do.js).\n'
                '   o: cạnh ô (km); x0, y0: góc trên trái (đơn vị toạ độ bản đồ, u = cạnh ô theo đơn vị đó); lop: chữ → lớp địa hình; nen: mỗi hàng một chuỗi, chữ HOA = ô có sông / hồ;\n'
                '   nut: nút → [cột, hàng]; canh: [a, b, km lúc sinh, hướng từng bước từ a: 0 đông, 1 đông nam, 2 nam … 7 đông bắc] */\n')
        f.write('window.DD_O = {o:%g,x0:%s,y0:%s,u:%.6f,w:%d,h:%d,\nlop:%s,\nnen:[\n%s],\nnut:%s,\ncanh:[\n%s]};\n' % (
            O, x0, y0, U, W, H, J({v: k for k, v in chu.items()}), ',\n'.join(J(r) for r in nen), J({k: list(v) for k, v in onut.items()}), ',\n'.join(J(r) for r in ra)))
    print(f'lưới {W} × {H}, {len(nut)} nút, {len(canh)} cạnh')
    for i, n in enumerate(nut):
        for m in nut[:i]:
            c = math.dist(onut[n['id']], onut[m['id']]) * O
            if c < CACH: print(f"QUÁ GẦN {c:.0f} km: {n['id']} {n['ten']} – {m['id']} {m['ten']}")
    ten = {n['id']: n['ten'] for n in nut}
    for e in sorted(canh, key=lambda e: (e['loai'], e['kmo'] / e['km'])):
        c = onut[e['a']]; kho = 0; qua = []
        for i, h in enumerate(e['s'][:-1]):
            c = (c[0] + HUONG[int(h)][0], c[1] + HUONG[int(h)][1])
            if c in chiem: qua.append(chiem[c])
            if not (nuoc[c[1]][c[0]] or dia[c[1]][c[0]] == 'ho'): kho += 1
        print(f"{e['loai']:5}{e['km']:4} km → ô {e['kmo']:5.0f} km  ×{e['kmo'] / e['km']:.2f}  {len(e['s'])} bước  {ten[e['a']][:22]} – {ten[e['b']][:22]}" + (f'  ô khô {kho}' if e['loai'] == 'thuy' else '') + (f'  XUYÊN {qua}' if qua else ''))

    if '--anh' in sys.argv:
        P = min(1000 // H, 1000 // W); img = Image.new('RGB', (W * P, H * P)); d = ImageDraw.Draw(img); mau = {b['id']: tuple(b['mau']) for b in ST}
        for y in range(H):
            for x in range(W):
                d.rectangle([x * P, y * P, x * P + P - 1, y * P + P - 1], fill=mau[dia[y][x]], outline=tuple(int(v * .9) for v in mau[dia[y][x]]))
                if nuoc[y][x]: d.rectangle([x * P + P // 4, y * P + P // 4, x * P + P - 1 - P // 4, y * P + P - 1 - P // 4], fill=mau['ho'])
        MAU = {'bo': (120, 60, 0), 'deo': (200, 0, 0), 'thuy': (0, 0, 200)}; LECH = {'bo': 0, 'deo': 1, 'thuy': -1}
        for e in canh:
            c = onut[e['a']]; l = LECH[e['loai']]; pt = [(c[0] * P + P / 2 + l, c[1] * P + P / 2 + l)]
            for h in e['s']: c = (c[0] + HUONG[int(h)][0], c[1] + HUONG[int(h)][1]); pt.append((c[0] * P + P / 2 + l, c[1] * P + P / 2 + l))
            d.line(pt, fill=MAU[e['loai']], width=2)
        fo = 'C:/Windows/Fonts/arial.ttf'; f = ImageFont.truetype(fo, 13) if os.path.exists(fo) else ImageFont.load_default()
        for n in nut:
            x, y = onut[n['id']]; d.rectangle([x * P - 1, y * P - 1, x * P + P, y * P + P], fill=(255, 210, 0) if n['vy'] else (255, 255, 255), outline=(0, 0, 0))
            d.text((x * P + P + 1, y * P), n['ten'][:16], fill=(0, 0, 0), font=f, stroke_width=2, stroke_fill=(255, 255, 255))
        img.save(sys.argv[sys.argv.index('--anh') + 1])

if __name__ == '__main__':
    main()
