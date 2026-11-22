"""Inpaint 10 kiểu mắt/mày/mũi/miệng (cảm xúc bình thường) lên mỗi mặt trong base_pick/. Lưu prompt đầy đủ vào feat10/prompts.json."""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
D = os.path.dirname(__file__); SRC = D + '/base_pick'; OUT = D + '/feat10'; os.makedirs(OUT, exist_ok=True)
S = json.load(open(SRC + '/slots.json'))
PREFIX = ('Front view face of a young woman, bold black ink brush outlines, dry brush, grey ink wash shading, ink wash painting on pale paper. '
          'Neutral calm relaxed expression, no smile, no frown, looking straight ahead. Draw her eyes, eyebrows, nose and mouth, with a bare smooth face otherwise. Soft translucent colour wash on the irises and the lips, the rest of the face stays grey ink. Her face has: ')
STYLES = {
 'k01_phuong': 'long narrow upturned phoenix eyes, thin arched eyebrows, high straight slender nose, thin lips, amber golden irises, rose pink lips',
 'k02_tron': 'large round wide-open eyes, soft thick eyebrows, small button nose, full plump lips, deep dark brown irises, crimson red lips',
 'k03_buon': 'sleepy drooping downturned eyes with heavy eyelids, flat straight eyebrows, broad wide nose, small tight mouth, jade green irises, plum purple lips',
 'k04_sac': 'sharp almond eyes with strong black eyeliner, thick angular eyebrows, prominent aquiline nose, wide firm lips, icy light blue irises, coral orange lips',
 'k05_hanh': 'gentle almond eyes, slender willow-leaf eyebrows, small delicate nose, small cherry lips, hazel brown-green irises, soft peach pink lips',
 'k06_kiem': 'narrow focused eyes, straight bold sword-like eyebrows, straight strong nose, thin pressed lips, steel grey-blue irises, dark wine red lips',
 'k07_to': 'big deep-set eyes with double eyelids, thick natural eyebrows, wide rounded nose tip, wide full lips, violet purple irises, berry magenta lips',
 'k08_xeo': 'slender slanted fox eyes, long thin tapered eyebrows rising at the ends, narrow pointed nose, small lips, teal turquoise irises, orange-red vermilion lips',
 'k09_hien': 'soft small round eyes with a kind look, low gently curved eyebrows, short soft nose, modest lips with soft corners, warm honey brown irises, natural soft pink lips',
 'k10_lanh': 'half-lidded cool eyes, high sharp arched eyebrows, long sharp thin nose, thin lips slightly down at the corners, pale silver grey irises, muted nude brown-pink lips',
}
meta = json.load(open(OUT + '/prompts.json')) if os.path.exists(OUT + '/prompts.json') else {}
for fi, (face, v) in enumerate(S.items()):
    base = Image.open(f'{SRC}/{face}.png').convert('RGB'); W, H = base.size
    top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top
    y0, y1, x0, x1 = int(top + 0.30 * hh), int(top + 0.93 * hh), int(cx - 0.52 * hw), int(cx + 0.52 * hw)
    m = np.zeros((H, W)); m[y0:y1, x0:x1] = 1
    m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=4).astype(float), 4)
    Image.fromarray((m * 255).astype(np.uint8)).save(f'{OUT}/{face}_mask.png')
    for ki, (k, p) in enumerate(STYLES.items()):
        name = f'{face}__{k}'; fp = f'{OUT}/{name}.png'
        if os.path.exists(fp): continue
        seed = 100 + fi * 20 + ki; prompt = PREFIX + p
        r = inpaint(base, Image.fromarray((m * 255).astype(np.uint8)), prompt, seed, refmode=False)
        a = m[..., None]
        comp = (np.asarray(r).astype(float) * a + np.asarray(base).astype(float) * (1 - a)).astype(np.uint8)
        Image.fromarray(comp).save(fp)
        meta[name] = {'face': face, 'style': k, 'seed': seed, 'prompt': prompt, 'mask_box': [x0, y0, x1, y1], 'size': [W, H], 'steps': 4, 'expression': 'neutral'}
        json.dump(meta, open(OUT + '/prompts.json', 'w'), ensure_ascii=False, indent=1); print(name, flush=True)
