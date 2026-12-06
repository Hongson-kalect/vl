# Chép ảnh game/art cần cho lát cắt thôn Thanh Hà (demo/thon.html) sang demo/thon/art (webp, thu nhỏ). Không đụng ảnh gốc.
import os, json
from PIL import Image
goc = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L = json.load(open(f'{goc}/the_gioi/du_lieu/thon_lat_cat.json', encoding='utf-8'))
D = json.load(open(f'{goc}/the_gioi/du_lieu/thon_thanh_ha.json', encoding='utf-8'))
ra = f'{goc}/demo/thon/art'; os.makedirs(ra, exist_ok=True)
def luu(nguon, ten, co):
    if not os.path.exists(nguon): print('thiếu', nguon); return
    im = Image.open(nguon); im.thumbnail(co, Image.LANCZOS); im.save(f'{ra}/{ten}.webp', 'WEBP', quality=80)
for v in L['anh'].values():
    if v.startswith('art/'): luu(f'{goc}/game/{v}.png', v[4:], (1100, 1100))
for p in D['nguoi']: luu(f"{goc}/game/art/figure/{p['id']}.png", 'ng_' + p['id'], (600, 560))
luu(f'{goc}/game/art/bg_town_full.png', 'ban_do', (1400, 1400))
print(len(os.listdir(ra)), 'ảnh', sum(os.path.getsize(f'{ra}/{f}') for f in os.listdir(ra)) // 1024, 'KB')
