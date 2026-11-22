"""Vẽ PHỤ KIỆN SAU LƯNG (kiếm, thương, cung, áo choàng, đuôi, gùi...) bằng ComfyUI, style đầu (nét mực đậm), nền magenta -> tách nền -> webp -> nạp DB (tầng K).
  python t126_back_draw.py gen | cut | load | sheet | redraw <mã>... [--note "..."]
Mã = lung__<id> (hiện sau dấu # ở tên chi tiết). Trọng tâm (anchor): giữa ảnh; áo choàng và đuôi: giữa mép trên (chỗ gáy / gốc đuôi). Kích cỡ mặc định đặt theo bề rộng đầu (target)."""
import os, sys, json, zlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import t89_outfit_v3 as T
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); BL = D + '/back_lib'; DRAW = BL + '/draw'; CUT = BL + '/cut'
for p in (DRAW, CUT): os.makedirs(p, exist_ok=True)
STYLE = ("\n\nstyle: hand-painted wuxia illustration with bold decisive dark ink brush outlines (clearly thicker than hairlines) and dry brush strokes, "
         "rich saturated natural colours, soft watercolour shading, a single standalone object seen from the front with nothing else in the picture (no person, no hands, no body, no mannequin, no ground, no shadow), "
         "the entire background is one flat solid pure magenta (#ff00ff), the whole object fully inside the picture, no text, no calligraphy, no seal")
# id: (nhãn, loại, mô tả, (cạnh, số bề rộng đầu), anchor 'c' giữa | 't' giữa mép trên)
IT = {
 'kiem_cheo': ('Kiếm đeo chéo', 'sword', 'ONE single straight jian sword inside its black lacquered scabbard with the red tasselled hilt at the top end, with a brown leather strap tied around the scabbard, drawn diagonally from lower left to upper right; only this one object, no separate loose blade', ('h', 3.6), 'c'),
 'kiem_doc': ('Kiếm đeo dọc', 'sword', 'a long straight sword in an ornate dark scabbard with a silver hilt and a long blue tassel, drawn perfectly vertical with the hilt at the top, with a cord strap', ('h', 3.6), 'c'),
 'song_kiem': ('Song kiếm bắt chéo', 'sword', 'two straight swords in dark scabbards crossed in an X shape, red tassels at both hilts, tied together with a leather strap', ('h', 3.4), 'c'),
 'dao_to': ('Đại đao', 'sword', 'a very large, long and wide heavy broadsword with a broad curved blade about as wide as a hand, in a dark leather sheath, long hilt wrapped with red cloth and a ring pommel, drawn diagonally; it must look big and heavy, not a dagger', ('h', 4.2), 'c'),
 'thuong_cheo': ('Thương', 'spear', 'a long spear with a silver leaf-shaped blade and a red horsehair tassel under the blade, a long dark wooden shaft, drawn nearly vertical and slightly diagonal', ('h', 5.2), 'c'),
 'con_truong': ('Côn / trượng', 'spear', 'a long smooth wooden staff with iron caps at both ends and a wrapped grip in the middle, drawn diagonally', ('h', 5.0), 'c'),
 'kich': ('Kích', 'spear', 'a long halberd with a crescent moon blade and a spear tip on a long dark shaft with a red tassel, drawn nearly vertical', ('h', 5.2), 'c'),
 'cung_ong_ten': ('Cung + ống tên', 'bow', 'a wooden recurve bow tied together with a leather quiver full of white-feathered arrows, as carried on a back, drawn diagonally', ('h', 3.2), 'c'),
 'duoi_cao': ('Đuôi cáo (xù)', 'tail', 'a big fluffy fox tail, orange with a white tip, hanging down with a soft S-curve, the root of the tail at the top centre of the picture', ('h', 3.0), 't'),
 'duoi_meo': ('Đuôi mèo (mảnh)', 'tail', 'a slim long grey cat tail with darker stripes, hanging down with a gentle curve, the root at the top centre of the picture', ('h', 3.2), 't'),
 'duoi_soi': ('Đuôi sói (dày)', 'tail', 'a thick bushy grey and white wolf tail, hanging straight down, the root at the top centre of the picture', ('h', 3.0), 't'),
 'duoi_rong': ('Đuôi thằn lằn (vảy)', 'tail', 'a long scaled green reptile tail tapering to a point with small dorsal spikes, hanging down with an S-curve, the root at the top centre of the picture', ('h', 3.4), 't'),
 'gui_tre': ('Gùi tre', 'pack', 'a woven bamboo basket backpack with two rope shoulder straps and some herbs sticking out of the top', ('h', 2.2), 'c'),
 'boc_vai': ('Bọc vải', 'pack', 'a large cloth travelling bundle wrapped in blue cloth and tied with knotted straps, with a rolled straw mat on top', ('h', 2.0), 'c'),
 'o_giay_dau': ('Ô giấy dầu', 'pack', 'a closed oil-paper umbrella with a bamboo handle and a cord strap, drawn diagonally', ('h', 3.0), 'c'),
 'co_cam': ('Cổ cầm', 'pack', 'a guqin zither wrapped in a dark cloth bag with a shoulder strap, drawn diagonally', ('h', 3.2), 'c'),
 'ho_lo_cuon': ('Hồ lô + ống thư', 'pack', 'a large wine gourd and a rolled bamboo scroll case tied together with rope and a strap', ('h', 2.0), 'c'),
 'choang_do': ('Tấm choàng đỏ', 'cloak', 'a long flat panel of crimson red cloth hanging straight down, shown from the front like a banner, top edge gathered and fastened by two small gold shoulder clasps joined by a short chain, the hem gently flared and slightly wavy; it is just a long flowing sheet of fabric: NO sleeves, NO hood, NO collar, NO neck hole, NOT a coat, NOT a jacket, NOT a robe', ('w', 3.0), 't'),
 'choang_cham': ('Tấm choàng chàm', 'cloak', 'a long flat panel of plain dark indigo blue cloth hanging straight down like a banner, top edge tied at two points with short cords, the hem straight with a thin lighter border; just a long sheet of fabric: NO sleeves, NO hood, NO collar, NO neck hole, NOT a coat, NOT a jacket, NOT a robe', ('w', 3.0), 't'),
 'choang_long': ('Tấm choàng viền lông', 'cloak', 'a long flat panel of brown wool cloth hanging straight down like a banner, the top edge trimmed with a thick grey fur strip and fastened by two bronze shoulder clasps, the hem straight; just a long sheet of fabric: NO sleeves, NO hood, NO neck hole, NOT a coat, NOT a jacket, NOT a robe', ('w', 3.0), 't'),
 'choang_den_rach': ('Tấm choàng đen rách', 'cloak', 'a long flat panel of black cloth hanging straight down like a banner, the top edge fastened by two iron clasps, the hem badly tattered and torn into ragged strips, a few patches; just a long sheet of fabric: NO sleeves, NO hood, NO neck hole, NOT a coat, NOT a jacket, NOT a robe', ('w', 3.0), 't'),
 'choang_trang_vang': ('Tấm choàng trắng viền vàng', 'cloak', 'a long flat panel of white silk cloth hanging straight down like a banner, with gold embroidered cloud patterns along the border, top edge fastened by two jade shoulder clasps joined by a silk cord, the hem flared; just a long sheet of fabric: NO sleeves, NO hood, NO neck hole, NOT a coat, NOT a jacket, NOT a robe', ('w', 3.0), 't'),
 'choang_xanh_ngan': ('Tấm choàng xanh ngắn', 'cloak', 'a short flat panel of forest green cloth hanging straight down like a short banner reaching only to the waist, top edge tied with two cords, the hem cut in a zigzag; just a short sheet of fabric: NO sleeves, NO hood, NO neck hole, NOT a coat, NOT a jacket', ('w', 2.8), 't'),
 'dai_kiem': ('Đại kiếm bản rộng', 'sword', 'a giant two-handed sword with a very broad straight blade and a long grip, bare steel blade with a leather wrapped hilt and a cross guard, drawn diagonally', ('h', 4.4), 'c'),
 'kiem_hap': ('Hộp kiếm', 'sword', 'a long narrow rectangular wooden sword case box with brass corner fittings and a carrying strap, drawn diagonally', ('h', 3.8), 'c'),
 'song_dao': ('Song đao', 'sword', 'two curved sabres in scabbards crossed in an X shape, tied together with a strap, orange tassels', ('h', 3.4), 'c'),
 'tich_truong': ('Tích trượng', 'spear', 'a monk staff with a metal head of rings on top and a spade blade at the bottom, long wooden shaft, drawn nearly vertical', ('h', 5.0), 'c'),
 'ruong_sach': ('Rương sách', 'pack', 'a scholar book chest backpack made of bamboo and wood frame with leather straps, stacked books and a rolled scroll sticking out of the top', ('h', 2.4), 'c'),
 'bo_cui': ('Bó củi', 'pack', 'a large bundle of firewood sticks tied with straw rope, with a hatchet stuck in it', ('h', 2.6), 'c'),
 'can_cau': ('Cần câu + giỏ cá', 'pack', 'a long bamboo fishing rod with a line, and a small woven fish basket tied to it, drawn diagonally', ('h', 4.4), 'c'),
 'cuoc': ('Cuốc / xẻng', 'spear', 'a farmer hoe with a long wooden handle and an iron head, drawn diagonally', ('h', 4.4), 'c'),
 'don_ganh': ('Đòn gánh + hai thúng', 'pack', 'a bamboo carrying pole with two round woven baskets hanging from ropes at both ends, drawn horizontally', ('w', 3.2), 'c'),
}
TYPE = {'sword': 'acc_back_sword', 'spear': 'acc_back_spear', 'bow': 'acc_back_bow', 'cloak': 'acc_back_cloak', 'tail': 'acc_back_tail', 'pack': 'acc_back_pack'}
def seed(i, n=0): return zlib.crc32(i.encode()) % 100000 + 7919 * n
def draw(i, note='', n=0):
    lab, ty, desc, tg, an = IT[i]; p = f'{desc}{(" " + note) if note else ""}' + STYLE
    gen(p, 768, 1152, seed(i, n)).save(f'{DRAW}/{i}.png')
def cut(i):
    a, al, m = T.alpha_chroma(f'{DRAW}/{i}.png'); im = Image.fromarray(np.dstack([a, al * 255]).astype(np.uint8), 'RGBA'); ys, xs = np.where(np.asarray(im)[..., 3] > 12)
    im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); im.save(f'{CUT}/{i}.webp', 'WEBP', quality=90, alpha_quality=90, method=6); return im
def load(ids):
    import psycopg, t47_hair_db as DB
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for i in ids:
            f = f'{CUT}/{i}.webp'
            if not os.path.exists(f): continue
            lab, ty, desc, (side, k), an = IT[i]; im = Image.open(f); rel = f'back_lib/detail/{i}/core.webp'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True); im.save(os.path.join(D, rel), 'WEBP', quality=90, alpha_quality=90, method=6)
            ca = DB.asset(cur, rel, 'detail_core'); sh = (im.height if side == 'h' else im.width) / k; ax, ay = (im.width / 2, im.height / 2) if an == 'c' else (im.width / 2, 0.04 * im.height)
            props = json.dumps({'source': f'back_lib/cut/{i}.webp', 'kind': 'back', 'layer': 'K', 'slots': [1], 'source_head_w': round(sh, 1), 'tags': {'back': ty}})
            cur.execute("SELECT id FROM details WHERE props->>'source'=%s", (f'back_lib/cut/{i}.webp',)); r = cur.fetchone(); name = f'{lab}  ·  #lung__{i}'
            if r: cur.execute("UPDATE details SET core_asset_id=%s, w=%s, h=%s, anchor_x=%s, anchor_y=%s, status='pending', props = props || %s::jsonb WHERE id=%s", (ca, im.width, im.height, ax, ay, props, r[0]))
            else: cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES (%s,%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""", (TYPE[ty], name, ca, im.width, im.height, ax, ay, props))
        con.commit()
def sheet():
    H = 330; cells = []
    for i in IT:
        f = f'{CUT}/{i}.webp'
        if os.path.exists(f): im = Image.open(f).convert('RGBA'); im = im.resize((max(1, int(im.width * H / im.height)), H)); b = Image.new('RGB', im.size, (240, 236, 228)); b.paste(im, (0, 0), im); cells.append(b)
    s = Image.new('RGB', (sum(c.width + 6 for c in cells), H), 'white'); x = 0
    for c in cells: s.paste(c, (x, 0)); x += c.width + 6
    s.save(f'{CUT}/sheet.jpg', quality=88)
if __name__ == '__main__':
    w = sys.argv[1] if len(sys.argv) > 1 else 'gen'; a = sys.argv[2:]; note = ''
    if '--note' in a: j = a.index('--note'); note = a[j + 1]; a = a[:j] + a[j + 2:]
    ids = [x.replace('lung__', '') for x in a] or list(IT)
    if w == 'gen':
        for i in ids:
            if not os.path.exists(f'{DRAW}/{i}.png'): draw(i); print('OK', i, flush=True)
    elif w == 'cut':
        for i in ids:
            if os.path.exists(f'{DRAW}/{i}.png'): cut(i)
    elif w == 'load': load(ids)
    elif w == 'sheet': sheet()
    elif w == 'redraw':
        for i in ids: draw(i, note, int(zlib.crc32((i + note).encode()) % 7) + 1); cut(i); load([i]); print('đã vẽ lại', i, flush=True)
        sheet()
