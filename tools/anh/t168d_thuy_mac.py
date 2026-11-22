"""t168d: vẽ bản đồ thủy mặc từ phac_tu_nhien.png (t168c). 3x3 ô 1280 chồng ~70%, ghép cosine, rồi làm mượt đường nối.
Dùng: python t168d_thuy_mac.py [seed]"""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(__file__)); import comfy
OUT = r'D:\Code\Game\the_gioi\ban_do'; seed = int(sys.argv[1]) if len(sys.argv) > 1 else 31
sk = Image.open(OUT + r'\phac_tu_nhien.png').convert('RGB')
S, T, POS = 2048, 1280, (0, 384, 768)
P = ("traditional Chinese shuimo ink wash painting in the form of an old cartographic map, seen from above, brush-and-ink style on aged rice paper, "
"soft grey ink washes, calligraphic brush-stroke mountains with misty gaps, delicate pale tints only. This image is a rough color sketch; keep every region in exactly the same place and shape: "
"navy=deep ocean drawn as dark ink wash with flowing wave lines, cyan=shallow sea pale blue-grey wash, light green=green plains with fine pale celadon wash and tiny field lines, olive-yellow=steppe pale ochre grass strokes, "
"dark green=dense jungle in dark ink dabs with mist, green=forest ink dabs with pale green, grey-brown=rocky mountains in bold ink strokes, white=snow peaks left as bare paper with ink outlines, "
"light grey-blue=frozen tundra pale grey wash, sand-yellow=sand dunes in ochre wash with flowing curved lines, brown=barren badlands in dry brush, green dots=oasis, dark red=volcano in black ink with vermilion lava accents, "
"olive-dark=swamp in murky grey-green wash with dead tree strokes, blue=lakes and rivers in pale blue wash. Same ink-wash style everywhere, fills the whole image, no frame, no border, no text, no seal stamps, no labels, no buildings.")
acc = np.zeros((S, S, 3)); ws = np.zeros((S, S)); w1 = np.hanning(T + 2)[1:-1]; w2 = np.outer(w1, w1) ** 1.5 + 1e-4
for ty in POS:
    for tx in POS:
        f = OUT + rf'\thu\tm_{seed}_{tx}_{ty}.png'
        im = Image.open(f).convert('RGB') if os.path.exists(f) else comfy.edit(sk.crop((tx, ty, tx + T, ty + T)), P, seed=seed).resize((T, T))
        im.save(f); a = np.asarray(im, float)
        acc[ty:ty+T, tx:tx+T] += a * w2[..., None]; ws[ty:ty+T, tx:tx+T] += w2; print(tx, ty, flush=True)
r = acc / ws[..., None]
# làm mượt nền: kéo sắc độ thấp tần về trung bình cục bộ để bỏ lệch tông giữa các ô
low = np.stack([gaussian_filter(r[..., c], 60) for c in range(3)], -1)
res = np.clip(r - low + gaussian_filter(low, 40), 0, 255).astype(np.uint8)
Image.fromarray(res).save(OUT + rf'\ban_do_thuy_mac_{seed}.png')
Image.fromarray(res).resize((1024, 1024), Image.LANCZOS).save(OUT + rf'\ban_do_thuy_mac_{seed}_xem.png'); print('xong')
