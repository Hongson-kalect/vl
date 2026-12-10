# Bàn tay mở nhìn NGANG vẽ phẳng bằng code (một mảng màu, viền đậm), cùng khung 1024 với xuong2n_ban_tay_mo.png:
# cổ tay ở y≈500, ngón chĩa xuống, ngón cái bên phải. xuong2n_tay_mo.py <tên ảnh> sẽ ghép (và lật gương) vào tay xa.
from PIL import Image, ImageDraw
K = 3; DA = (251, 229, 204); BONG = (233, 192, 164); VIEN = (24, 18, 16)
def cong(ds, kin=True, n=14):
    r, m = [], len(ds)
    for i in range(m if kin else m - 1):
        p = [ds[(i + j) % m] if kin else ds[min(max(i + j, 0), m - 1)] for j in (-1, 0, 1, 2)]
        for s in range(n):
            t = s / n
            r.append(tuple(K * .5 * (2*p[1][c] + (p[2][c]-p[0][c])*t + (2*p[0][c]-5*p[1][c]+4*p[2][c]-p[3][c])*t*t + (3*p[1][c]-p[0][c]-3*p[2][c]+p[3][c])*t**3) for c in (0, 1)))
    if not kin: r.append(tuple(K * v for v in ds[-1]))
    return r
def ve(ten, vien, bong=None, net=()):
    a = Image.new('RGB', (1024 * K,) * 2, 'white'); g = ImageDraw.Draw(a); d = cong(vien)
    g.polygon(d, fill=DA)
    if bong: g.polygon(cong(bong), fill=BONG)
    g.line(d + d[:2], fill=VIEN, width=13 * K, joint='curve')
    for ds in net:
        q = cong(ds, False); g.line(q, fill=VIEN, width=7 * K, joint='curve')
        for x, y in (q[0], q[-1]): g.ellipse((x - 3.5*K, y - 3.5*K, x + 3.5*K, y + 3.5*K), fill=VIEN)
    a = a.rotate(-16, Image.BICUBIC, center=(520 * K, 490 * K), fillcolor='white')     # ngả theo độ nghiêng của bàn tay đang dùng
    a.resize((1024, 1024), Image.LANCZOS).save(f'tools/thu/xuong2n_ban_tay_{ten}.png')
CO = [(446, 440), (520, 438), (594, 440)]
# E: phẳng nhất, một khối thuôn, ngón cái ép sát
ve('phang1', CO + [(592, 520), (596, 610), (578, 690), (558, 780), (540, 870), (526, 912), (500, 926), (478, 908), (470, 840), (456, 740), (442, 640), (440, 540)],
   bong=[(446, 500), (470, 640), (482, 780), (488, 880), (480, 900), (466, 840), (452, 720), (442, 600)],
   net=[[(590, 540), (566, 640), (536, 700)], [(522, 748), (510, 830), (502, 900)]])
# F: phẳng, ngón cái tách nhẹ
ve('phang2', CO + [(590, 515), (612, 590), (640, 668), (628, 692), (598, 668), (574, 640), (562, 720), (546, 820), (532, 892), (516, 924), (490, 930), (474, 908), (470, 840), (460, 740), (446, 640), (442, 540)],
   bong=[(448, 520), (468, 650), (482, 790), (490, 885), (478, 902), (466, 840), (456, 720), (444, 600)],
   net=[[(574, 642), (566, 590), (570, 550)], [(526, 740), (510, 830), (500, 905)]])
# G: hơi cong theo lòng tay (đầu ngón ngả về phía ngón cái)
ve('phang3', CO + [(590, 520), (596, 600), (588, 690), (584, 780), (590, 860), (600, 902), (578, 928), (550, 916), (524, 850), (490, 750), (456, 650), (440, 550)],
   bong=[(446, 510), (470, 640), (510, 760), (550, 860), (574, 908), (554, 906), (524, 842), (488, 745), (454, 645)],
   net=[[(588, 545), (570, 645), (546, 700)], [(546, 760), (556, 840), (574, 900)]])
