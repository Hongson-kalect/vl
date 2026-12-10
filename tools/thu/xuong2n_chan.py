"""Cắt ống quần + ủng từ mặt TRƯỚC / SAU (xuong2n/mat_*.png) làm lớp chân "xoay ngang" cho bản nhìn ngang.
Lấy CHÂN TRÁI của nhân vật (chân sau khi thủ): ở mặt sau nằm bên trái ảnh, ở mặt trước nằm bên phải.
Chạy: python tools/thu/xuong2n_chan.py  →  xuong2n/chan_ngang_{sau,truoc}.png (cùng khung CAT, khớp ghi ở xuong2.js)."""
import os
from PIL import Image

D = os.path.join(os.path.dirname(__file__), '..', '..', 'thu_tran_3d', 'xuong2n')
# mép cắt = đường hai chiếc ủng chạm nhau (không trùng giữa ảnh): sau 447, trước 439
CAT = {'sau': (310, 505, 447, 983), 'truoc': (439, 505, 560, 992)}
HEM = 590                                                     # trên mức này là vạt áo: thay bằng hàng quần ngay dưới

def xam(r, g, b, a):                                          # điểm quần: xám, không đen (ủng) không sáng
    return a > 200 and max(r, g, b) - min(r, g, b) < 22 and 55 < (r + g + b) / 3 < 175

def giua(ds):
    ds = sorted(ds); return ds[len(ds) // 2]

ngang = Image.open(f'{D}/chan_gan.png').convert('RGBA')
dich = giua([sum(p[:3]) / 3 for p in ngang.getdata() if xam(*p)])
for ten, o in CAT.items():
    a = Image.open(f'{D}/mat_{ten}.png').convert('RGBA').crop(o)
    h = HEM - o[1]
    hang = a.crop((0, h, a.width, h + 1))
    for y in range(h):
        a.paste(hang, (0, y))
    goc = giua([sum(p[:3]) / 3 for p in a.getdata() if xam(*p)])
    k = dich / goc
    a.putdata([(int(r * k), int(g * k), int(b * k), al) if xam(r, g, b, al) else (r, g, b, al) for r, g, b, al in a.getdata()])
    a.save(f'{D}/chan_ngang_{ten}.png', optimize=True)
    print(ten, a.size, 'quần', round(goc), '→', round(dich))
