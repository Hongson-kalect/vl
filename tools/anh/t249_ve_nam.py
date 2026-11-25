"""t249: VẼ CHI TIẾT NAM (mắt/mày/mũi/miệng) bằng ComfyUI inpaint lên mặt base nam, dùng lại cách làm của t30_lib.py (cùng hộp vẽ, pcut.cut, seed, thử lại tối đa 3 lần).
Prompt chỉ mô tả khẳng định (bài học FLUX: câu phủ định làm mô hình vẽ đúng thứ bị phủ định). Ra part_lib/<mặt>__<bộ phận>_<NN>/{core,shade,raw}.png + info.json
(NN bắt đầu từ 00 cho mỗi mặt nam; mặt nam chưa có lib nào). Chạy lại được: bỏ qua bản đã có.
  python t249_ve_nam.py [eyes|brows|nose|mouth ...]
Nạp DB + bảng xem: t249b_nap_nam.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
import pcut, t47_hair_db as DB
import t30_lib as L          # lấy BOX (hộp vẽ) cho đồng nhất
D = DB.D; OUT = D + '/part_lib'; SRC = D + '/base_pick_v2'
FACES = ['nam_tim', 'nam_vuong', 'nam_dai', 'nam_tron']
PREFIX = ('Front view face of a young man, bold black ink brush outlines, dry brush, grey ink wash shading, ink wash painting on pale paper. '
          'Neutral calm relaxed expression, looking straight ahead. ')
PRE = {
 'brows': 'Draw only his two eyebrows on otherwise bare smooth skin. His eyebrows: ',
 'eyes': 'Draw only his two open eyes looking straight ahead, with clear eyelids and dark pupils, on otherwise bare smooth skin, with bare smooth skin above the eyes. His eyes: ',
 'nose': 'Delicate fine thin light brush lines, light touch. Draw only his nose with its bridge on otherwise bare smooth skin. His nose: ',
 'mouth': 'Draw only his closed lips on otherwise bare smooth skin, thin lips in a muted pale tone very close to the skin colour, with no lipstick colour. His lips: ',
}
STYLES = {
 'eyes': ['long narrow phoenix eyes with sharp upturned tails, dark brown irises', 'sharp narrow eyes with thick straight upper lid lines, black irises',
          'calm almond eyes with heavy upper lids and a steady gaze, deep brown irises', 'slender slanted eyes with sword-like outer tips, dark amber irises',
          'narrow focused stern eyes, dark grey-brown irises', 'long monolid eyes with a cool gaze, black irises',
          'phoenix eyes with long tails and a keen gaze, black irises', 'deep-set eyes under a strong brow ridge, dark brown irises', 'single-eyelid eyes, narrow and calm, black irises',
          'gentle kind almond eyes with soft lids, warm brown irises', 'sharp narrow slanted eyes with thin eyelids, dark grey irises', 'wide-set steady eyes with double eyelids, deep brown irises',
          'long narrow eyes with slightly drooping outer corners, dark brown irises', 'bright intense almond eyes, black irises', 'slender eyes with clear crisp eyelids, dark amber irises'],
 'brows': ['thick straight sword-like eyebrows', 'heavy broad eyebrows slightly rising outward', 'long thick eyebrows with a sharp angular peak',
           'bold dry brush stroke eyebrows with rough texture', 'thick dark eyebrows tapering to a point at the tails'],
 'mouth': ['thin firm lips, pale nude beige', 'thin lips slightly down at the corners, pale dusty brown', 'narrow straight lips, faint muted tan',
           'modest firm lips of average width, light brown-beige', 'thin pressed lips, pale greyish brown', 'thin lips with straight corners, closed firmly, beige close to skin colour', 'thin lips with a slight smirk lifting one corner, pale tan',
           'tightly pressed thin lips, faint pinkish beige', 'narrow lips with straight mouth corners, light dusty brown', 'thin lips with slightly raised corners, soft beige',
           'firm thin lips, pale muted brown-grey', 'closed thin lips with a subtle line, skin-toned beige', 'thin straight lips, very pale tan'],
 'nose': ['high straight strong nose with a clearly defined bridge', 'straight narrow nose with slim nostrils and a fine bridge line', 'slightly aquiline nose with a firm tip',
          'strong straight nose with a wide bridge and neat nostrils'],
}
# hộp vẽ riêng cho mặt nam: hẹp lại theo chiều cao để mô hình không vẽ lẫn mày/mũi vào hộp mắt/miệng
BOX = dict(L.BOX, eyes=(0.455, 0.575, 0.55), brows=(0.29, 0.43, 0.58), mouth=(0.77, 0.93, 0.32))
N = {'eyes': 15, 'brows': 4, 'mouth': 12, 'nose': 3}      # số kiểu dùng cho mỗi mặt (dư một chút để loại bản hỏng)


def face_geo(cur, code):
    cur.execute("SELECT head_top,chin,cx,head_w FROM faces WHERE code=%s", (code,)); t, c, x, w = cur.fetchone()
    return dict(head_top=t, chin=c, cx=x, head_w=w)


def main():
    parts = sys.argv[1:] or ['eyes', 'brows', 'mouth', 'nose']
    rej_p = OUT + '/rejects_nam.json'; rej = json.load(open(rej_p, encoding='utf8')) if os.path.exists(rej_p) else {}
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        geo = {f: face_geo(cur, f) for f in FACES}
    for part in parts:
        for si in range(N[part]):
            for fi, face in enumerate(FACES):
                v = geo[face]; base = Image.open(f'{SRC}/{face}.png').convert('RGB'); W, H = base.size; orig = np.asarray(base).astype(float)
                top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top; pi = ['brows', 'eyes', 'nose', 'mouth'].index(part)
                name = f'{face}__{part}_{si:02d}'; d = f'{OUT}/{name}'
                if os.path.exists(d + '/info.json') or name in rej: continue
                a0, a1, wf = BOX[part]; y0, y1, x0, x1 = int(top + a0 * hh), int(top + a1 * hh), int(cx - wf * hw), int(cx + wf * hw)
                m = np.zeros((H, W)); m[y0:y1, x0:x1] = 1; m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=3).astype(float), 3)
                mimg = Image.fromarray((m * 255).astype(np.uint8)); prompt = PREFIX + PRE[part] + STYLES[part][si]; why = []
                for att in range(3):
                    seed = 777000 + fi * 997 + pi * 131 + si * 7 + att * 5003
                    r = inpaint(base, mimg, prompt, seed, refmode=False)
                    comp = (np.asarray(r).astype(float) * m[..., None] + orig * (1 - m[..., None])).astype(np.uint8)
                    res, reason = pcut.cut(part, orig, comp.astype(float), [x0, y0, x1, y1], v, relax=(part == 'mouth'))
                    if res is None: why.append(reason); continue
                    rx0 = res['rect'][0]; rx1 = rx0 + res['size'][0]
                    # (bỏ kiểm 'chạm mép' ở mặt nam: bóng thái dương làm rect chạm mép; duyệt bằng mắt ở bảng chi_tiet_nam.jpg)
                    os.makedirs(d, exist_ok=True)
                    Image.fromarray(res['core'], 'RGBA').save(d + '/core.png'); Image.fromarray(res['shade'], 'RGBA').save(d + '/shade.png'); Image.fromarray(comp).save(d + '/raw.png')
                    info = {k: res[k] for k in ('rect', 'anchor_abs', 'anchor', 'size', 'ink') + (('sides',) if 'sides' in res else ())}
                    info.update({'face': face, 'part': part, 'style_idx': si, 'style': STYLES[part][si], 'prompt': prompt, 'seed': seed, 'attempt': att, 'steps': 4, 'expression': 'neutral',
                                 'head_w': hw, 'head_top': top, 'chin': chin, 'cx': cx, 'inpaint_box': [x0, y0, x1, y1], 'size_src': [W, H], 'anchor_method': 'auto-v2'})
                    json.dump(info, open(d + '/info.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('OK ', name, 'lần', att + 1, flush=True); break
                else:
                    rej[name] = {'reasons': why, 'prompt': prompt}; json.dump(rej, open(rej_p, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('BỎ', name, why, flush=True)
    print('xong', flush=True)


if __name__ == '__main__': main()
