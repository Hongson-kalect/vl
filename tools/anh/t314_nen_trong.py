# Nền trong nhà nét truyện tranh cho mẫu giao diện (190 bản 24, demo/xem/tt_trong.js). Cùng cách vẽ với t308.
#   --ve [mã ...] [--hat N] [--tiep]    --bang -> figure_lib/bang_trong.jpg    --xuat [mã ...] -> demo/xem/truyen/trong_*.webp (1600x736, <=150 KB)
import os, sys
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[1:]
from PIL import Image, ImageDraw
import numpy as np
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/trong_truyen'; R = G + '/../../demo/xem/truyen'; os.makedirs(W, exist_ok=True)
S = "modern chinese manhua comic panel art, bold varied ink outlines, clean flat colouring with crisp shadows, tidy. "
CB = " Wide straight front view of the interior at eye level, furniture and props stand only at the far left side and the far right side, the whole middle of the room is an open empty floor with a plain back wall, soft daylight, light airy colours, ancient chinese wuxia setting, nobody in the room, no people, no statues of people in the middle, no text, no letters, blank signs, no speech bubbles, no panel borders"
L = {
 'quan': "inside a two storey ancient chinese tavern: wooden tables, benches and stacked wine jars at the left, wooden staircase with red lanterns at the right.",
 'ren': "inside an ancient chinese blacksmith workshop: glowing brick forge with bellows at the far left, anvil, water bucket and rack of swords at the far right, plank wall.",
 'y': "inside an ancient chinese apothecary: tall medicine cabinet with many small drawers at the left beside a bare plain wall, counter with mortar and hanging dried herbs at the right, paper window.",
 'vo': "inside an ancient chinese martial arts training hall: weapon rack with spears at the left, wooden training dummy and big red drum at the right, polished wooden floor, open lattice doors.",
 'tien': "inside a rich ancient chinese money house: long dark wooden counter with an abacus and a balance scale at the left, shelves with small chests and vases at the right, latticed screen wall.",
 'chua': "inside a quiet ancient chinese buddhist temple hall: bronze incense burner with thin smoke and candles at the left, big bronze bell and hanging yellow cloth banners at the right, red pillars.",
 'cong': "inside an ancient chinese magistrate court hall: raised desk far back, dark red pillars, rows of upright wooden staves on racks at the left and at the right, large blank plaque, grey stone floor.",
 'sach': "inside an ancient chinese scripture library: tall wooden shelves full of rolled scrolls and thread bound books at the left and at the right, a low reading desk with a candle at the far right, dark wooden floor.",
 'nha': "inside a modest ancient chinese village home: brick stove with an iron pot and one big brown clay jar at the left, small wooden bed with a folded quilt and a paper window at the right, plaster wall, wooden beams.",
}
# vật trên bản đồ và trong trận, thay hình màu nước cũ: mã trùng tên tệp cũ (xem/hinh2d, trang_tri, anh_hd) để tt_trong.js tráo khi vẽ
B0 = ", bold readable silhouette, few details, thick black ink outline, flat colours, small and centered with a wide empty margin on every side, isolated on a pure plain white background, no ground, no text, no watermark"
MAP = ", seen slightly from above, fantasy world map icon, one compact group" + B0; THU = ", full body strict side view facing left, prowling, all four legs visible, one single animal" + B0; NG = ", ancient chinese wuxia, full body head to feet, adult proportions, one single person" + B0
VAT = {
 'nui1': "one tall steep green grey karst mountain peak" + MAP, 'nui2': "a cluster of three green pointed mountains" + MAP, 'nui3': "one low rounded green mountain with a grey rocky top" + MAP,
 'rung1': "a small wide clump of dark green pine trees" + MAP, 'rung2': "a small wide clump of round leafy green trees" + MAP, 'co': "one small tuft of green grass" + B0,
 'thon': "a tiny ancient chinese village of five thatched and tiled houses with a fence" + MAP, 'tran': "a small ancient chinese walled town with a gate and many tiled roofs" + MAP, 'thanh': "a huge ancient chinese walled imperial city with gate tower, palace and pagoda" + MAP, 'trai': "a bandit wooden palisade fort with two watch towers and black flags" + MAP, 'hang': "a dark cave entrance in a grey rock hill" + MAP, 'mieu': "a small ruined abandoned chinese shrine beside a bare old tree" + MAP,
 'soi': "a fierce grey wolf" + THU, 'bao': "a fierce orange spotted leopard" + THU, 'heo': "a fierce dark brown wild boar with tusks" + THU, 'chua_soi': "a giant majestic demon wolf king with a big pale golden mane, glowing blue eyes, blue flame wisps on the tail" + THU,
 'tung_1': "one small leaning pine tree" + B0, 'tre_2': "one small clump of green bamboo" + B0, 'cum_da_1': "a pile of three grey boulders" + B0, 'cum_da_2': "a wide pile of grey rocks with a bit of moss" + B0, 'da_lon_1': "one big grey boulder with cracks" + B0, 'kho_1': "one small dead leafless tree" + B0, 'co_cao_1': "one tall clump of dry yellow reeds" + B0,
 'kiem.nam.dung_im': "a young swordsman with a topknot standing calm, grey white robe with a dark blue collar and sash, sheathed sword in hand, body turned slightly to the right" + NG, 'kiem.nam.tan_cong': "a young swordsman with a topknot lunging to the right and slashing with a straight chinese sword, grey white robe with a dark blue collar and sash, dynamic side view facing right" + NG, 'tay_khong.nu.dung_im': "a young woman martial artist standing calm, pale green dress, long black hair with a hairpin, empty hands" + NG,
}
chon = [k for k in [*L, *VAT] if k in A] or (list(VAT) if 'vat' in A else list(L)); hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1
if '--ve' in A:
    import comfy
    from t257_krea2_wf import krea
    from concurrent.futures import ThreadPoolExecutor
    def mot(k): comfy.run(krea(S + L[k] + CB, 1600, 736, 47000 + hat) if k in L else krea(S + VAT[k], *((896, 768) if k in ('thanh', 'tran', 'chua_soi') else (640, 832) if k[-3:] in ('_im', 'ong') else (640, 640)), 47000 + hat), '9').save(f'{W}/{k}.png'); print(k, flush=True)
    F = [k for k in chon if not ('--tiep' in A and os.path.exists(f'{W}/{k}.png'))]
    for i in range(0, len(F), 4):   # lô 4 để nhường lượt cho phiên khác
        with ThreadPoolExecutor(4) as T: list(T.map(mot, F[i:i + 4]))
if '--xuat' in A:   # phủ màu giấy như nền nơi chốn của t308; vùng giữa nhạt thêm để đặt bảng
    for k in chon:
        if k in VAT:
            sys.argv = ['x']; from t305_mat_tien import tach
            o = tach(Image.open(f'{W}/{k}.png').convert('RGB'))
            if k in ('co_cao_1', 'tre_2', 'mieu', 'thanh', 'trai', 'kiem.nam.tan_cong'):   # nền trắng kẹt giữa cành lá
                from scipy import ndimage as nd
                y = np.array(o); l, c = nd.label((y[..., 3] > 200) & (y[..., :3].min(2) >= 250)); to = [i + 1 for i, q in enumerate(nd.sum(l > 0, l, range(1, c + 1))) if q > (60 if k == 'co_cao_1' else 250)]; y[nd.binary_dilation(np.isin(l, to), iterations=2), 3] = 0; o = Image.fromarray(y, 'RGBA')
            n = 640 if k == 'chua_soi' else 420 if k in ('thanh', 'tran') else 300; o.thumbnail((n, n), Image.LANCZOS); o.save(f'{R}/trong_v_{k}.webp', quality=84); print(k, o.size, os.path.getsize(f'{R}/trong_v_{k}.webp') // 1024, 'KB'); continue
        x = np.asarray(Image.open(f'{W}/{k}.png').convert('RGB')).astype(float); n = np.linspace(-1, 1, x.shape[1])[None, :, None]
        t = .2 + .22 * np.clip((.75 - np.abs(n)) / .4, 0, 1); m = Image.fromarray((np.array([243, 235, 216]) * t + x * (1 - t)).astype('uint8'))
        for q in (82, 76, 70, 62):
            m.save(f'{R}/trong_{k}.webp', quality=q)
            if os.path.getsize(f'{R}/trong_{k}.webp') <= 150 * 1024: break
        print(k, q, os.path.getsize(f'{R}/trong_{k}.webp') // 1024, 'KB')
if '--bang' in A and 'vat' in A:
    B = Image.new('RGB', (7 * 140, 4 * 150), '#d5dfb8'); d = ImageDraw.Draw(B)
    for i, k in enumerate(VAT):
        if os.path.exists(f'{R}/trong_v_{k}.webp'): m = Image.open(f'{R}/trong_v_{k}.webp').convert('RGBA'); m.thumbnail((134, 134)); B.paste(m, (i % 7 * 140, i // 7 * 150 + 14), m); d.text((i % 7 * 140 + 2, i // 7 * 150), k, fill='#900')
    B.save(f'{W}/../bang_trong_vat.jpg', quality=86)
elif '--bang' in A:
    B = Image.new('RGB', (1000, 5 * 230), '#fff'); d = ImageDraw.Draw(B)
    for i, k in enumerate(L):
        if os.path.exists(f'{W}/{k}.png'): B.paste(Image.open(f'{W}/{k}.png').resize((498, 229)), (i % 2 * 500, i // 2 * 230)); d.text((i % 2 * 500 + 4, i // 2 * 230 + 2), k, fill='#c00')
    B.save(f'{W}/../bang_trong.jpg', quality=86)
