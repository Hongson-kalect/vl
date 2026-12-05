# Vẽ nền chân dung cho từng nơi trong thôn Thanh Hà -> demo/thon/cd/nen_<nơi>.webp (python hệ thống, ComfyUI 8188).
#   python tools/anh/ghep_thu/ve_nen_thon.py [nơi ...]     đã có thì bỏ qua; muốn vẽ lại: nêu tên nơi
import os, sys; sys.path.insert(0, 'D:/Code/Game/tools/anh'); import comfy
from PIL import Image
RA = 'D:/Code/Game/demo/thon/cd/'; os.makedirs(RA, exist_ok=True)
CHUNG = (', traditional Chinese ink wash painting used as a quiet backdrop for a character portrait, muted earthy mineral colours on aged rice paper, loose soft brushwork, '
         'hazy and low in detail, pale open empty space in the middle, darker toward the edges, absolutely no people, no figures, no animals, no text, no seal, no border, not anime')
NOI = {  # nơi: (cảnh, hạt)
    'ren': ('inside an old village blacksmith workshop, a glowing forge, an anvil, iron tools hanging on a dark wooden wall', 11),
    'vo': ('a martial arts school courtyard, wooden weapon racks with spears and staves, a tiled roof gate, a wooden training post', 12),
    'thuoc': ('inside an ancient Chinese herbal pharmacy, a tall wall of small wooden medicine drawers, bundles of dried herbs hanging', 13),
    'cho': ('a village market street, cloth awnings, baskets and wooden stalls, tiled roofs fading into mist', 14),
    'quan': ('inside an ancient Chinese wine house, wooden pillars, a paper lantern, wine jars stacked, a lattice window', 15),
    'mieu': ('a small old earth god temple, mossy stone altar, incense burner, crumbling brick wall, an old banyan branch', 16),
    'lytruong': ('inside a village magistrate hall, a folding screen with painted mountains, a writing desk, bookshelves with scrolls', 17),
    'cong': ('a village wooden gate and rammed earth wall with a watch post, a torch bracket, evening sky', 18),
    'trieu': ('a rich family mansion hall, red lacquered pillars, carved screen, porcelain vase, silk curtains', 19),
    'duong': ('a mountain road with pine trees, distant layered peaks in mist, a stone milestone', 20),
    'trai': ('a mountain bandit stronghold, sharpened wooden palisade, tattered dark banner, a bonfire, black cliffs at dusk', 21),
}
for n in (sys.argv[1:] or NOI):
    f = RA + f'nen_{n}.webp'
    if os.path.exists(f) and not sys.argv[1:]:
        continue
    canh, hat = NOI[n]
    comfy.gen(canh + CHUNG, w=832, h=1104, seed=hat).convert('RGB').resize((480, 640), Image.LANCZOS).save(f, quality=86)
    print('XONG', n, flush=True)
