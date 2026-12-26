# t317: người đứng quầy (khách điếm, y quán, lò rèn…) cho bảng «Hỏi thăm» (demo/ui/hoi_tham.js). Vẽ một lần, không ghép lớp.
#   --ve [mã …] [--hat N]   -> figure_lib/npc_quay/<mã>_<hạt>.png (nền trắng, Krea 2)
#   --bang [mã …]           -> figure_lib/bang_npc_quay.jpg
#   --xuat mã:hạt …         -> demo/xem/npc_quay/<mã>.webp (nền trong, cắt từ ngực, cao 320)
import os, sys, glob
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[1:]
from PIL import Image, ImageDraw
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/npc_quay'; R = G + '/../../demo/xem/npc_quay'; os.makedirs(W, exist_ok=True)
S = "modern chinese manhua comic character art, bold varied ink outlines, clean flat colouring with crisp shadows, mature realistic proportions, wuxia ancient china. "
D = (" Single character shown from the knees up, standing, facing the viewer in a slight three quarter turn, centered with margin above the head and at the sides,"
     " isolated on a pure plain white background, no scenery, no furniture, no ground shadow, no text, no letters, no watermark.")
L = {
 'tieu_nhi': "A friendly young tavern waiter man with a cheerful polite smile, small cloth cap, plain brown short jacket with rolled sleeves, waist apron, white towel over one shoulder, holding a small tea pot.",
 'chu_sap': "A shrewd middle aged market stall woman vendor with hair in a bun wrapped by a blue headscarf, patterned short jacket and apron, coin pouch at the belt, holding a small hand balance scale.",
 'thay_thuoc': "An elderly chinese physician man with a thin long grey beard, calm kind eyes, scholar cap, long pale green robe, holding a bundle of dried herbs.",
 'tho_ren': "A burly middle aged blacksmith man with short stubble, headband, sleeveless dark shirt, thick leather apron, strong bare arms, holding a smithing hammer resting on his shoulder.",
 'linh_gac': "A stern town gate guard soldier man, iron helmet with a red tassel, dark red and black padded armor, holding a tall spear upright.",
 'thu_lai': "A meticulous thin government clerk man with a small moustache, black official gauze cap, dark blue official robe, holding a writing brush and a bound register book.",
 'chap_su': "A capable woman steward of a martial sect, hair tied high with a plain silver pin, deep indigo and white layered martial robe, waist token, holding a ledger scroll.",
 'giao_dau': "A rugged veteran martial arts instructor man with a scar across one eyebrow, short beard, topknot, grey martial uniform with black sash and wrist wraps, arms crossed.",
 'thu_cac': "An old quiet library keeper man, white hair and long white eyebrows, faded brown scholar robe, holding a thread bound old book.",
 'chuong_quy': "An elegant rich woman shopkeeper of a treasure pavilion, refined hairpins, dark purple silk robe with gold trim, holding a small jade box.",
 'ong_tu': "An old temple keeper monk man with shaved head and white beard, simple grey brown robe, wooden prayer beads, gentle face.",
 'dau_moi': "A secretive black market broker man, wide bamboo hat shading his eyes, dark hooded cloak, faint sly smile, one hand hidden in his sleeve.",
 'de_tu_gac': "A young woman sect disciple on gate duty, high ponytail, white and teal martial uniform, holding a sheathed sword at her side, alert polite expression.",
 'giu_tran': "A mysterious middle aged woman array keeper, long dark blue ritual robe with pale geometric embroidery, hair half up, holding an octagonal bagua compass disc.",
 'cang_vu': "A weathered sun tanned harbor master man, round straw hat, rough short robe tied with rope belt, rolled trousers, holding a long boat pole.",
 'quan_kho': "A stout middle aged warehouse steward man with a round face, plain dark cap, olive green work robe, big ring of iron keys at the belt, holding an abacus.",
}
# cắt từ ngực cho đầu to ngang chân dung người chơi: phần chiều cao giữ lại (tính từ đỉnh hình), theo hình vẽ tới gối hay cả người
GIU = {k: .36 for k in 'chu_sap thay_thuoc thu_cac chuong_quy ong_tu giu_tran cang_vu quan_kho'.split()} | {'linh_gac': .46}
hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1
chon = [k for k in L if k in A] or list(L)
if '--ve' in A:
    import comfy
    from t257_krea2_wf import krea
    for k in chon:
        f = f'{W}/{k}_{hat}.png'
        if os.path.exists(f): continue
        comfy.run(krea(S + L[k] + D, 768, 1024, 41000 + hat), '9').save(f); print(k, flush=True)
if '--bang' in A:
    F = [f for k in chon for f in sorted(glob.glob(f'{W}/{k}_*.png'))]
    c, s, t = 8, 210, 280; B = Image.new('RGB', (c * s, -(-len(F) // c) * t), '#ddd'); d = ImageDraw.Draw(B)
    for i, f in enumerate(F):
        m = Image.open(f).convert('RGB'); m.thumbnail((s - 4, t - 4)); X, Y = i % c * s, i // c * t; B.paste(m, (X + 2, Y + 2)); d.text((X + 6, Y + 6), os.path.basename(f)[:-4], fill='#c00')
    B.save(G + '/figure_lib/bang_npc_quay.jpg', quality=88)
if '--xuat' in A:
    from t305_mat_tien import tach
    import numpy as np
    from scipy import ndimage as nd
    os.makedirs(R, exist_ok=True)
    for x in A[A.index('--xuat') + 1:]:
        k, h = x.split(':'); o = tach(Image.open(f'{W}/{k}_{h}.png').convert('RGB')); o = o.crop(o.getbbox()); o = o.crop((0, 0, o.width, round(o.height * GIU.get(k, .47)))); o = o.crop(o.getbbox())
        if k in ('chu_sap', 'linh_gac'):   # nền trắng kẹt giữa dây cân, giữa giáo và người
            x_ = np.array(o); l, n = nd.label((x_[..., 3] > 200) & (x_[..., :3].min(2) >= 250)); to = [i + 1 for i, q in enumerate(nd.sum(l > 0, l, range(1, n + 1))) if q > 150]
            x_[nd.binary_dilation(np.isin(l, to), iterations=2), 3] = 0; o = Image.fromarray(x_, 'RGBA')
        o = o.resize((round(o.width * 320 / o.height), 320), Image.LANCZOS)
        o.save(f'{R}/{k}.webp', quality=86); print(k, o.size)
