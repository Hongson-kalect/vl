"""Thư viện chi tiết kiểu mới: inpaint TỪNG bộ phận lên mặt trống (base_pick/), tách ngay bằng pcut.cut, nếu hỏng thì đổi seed vẽ lại (tối đa 3 lần).
Dùng:  python t30_lib.py <từ> <đến>   (chỉ số kiểu trong bảng STYLES, vd 0 8). Ra part_lib/<mặt>__<bộ phận>_<kiểu>/{core,shade,raw}.png + info.json; kiểu bỏ ở part_lib/rejects.json."""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
import pcut
D = os.path.dirname(__file__); SRC = D + '/base_pick'; OUT = D + '/part_lib'; os.makedirs(OUT, exist_ok=True)
S = json.load(open(SRC + '/slots.json'))
PREFIX = ('Front view face of a young woman, bold black ink brush outlines, dry brush, grey ink wash shading, ink wash painting on pale paper. '
          'Neutral calm relaxed expression, looking straight ahead. ')
# EYE_W=0.62 khi vẽ thêm mắt để không bị cụt ngoài khóe
BOX = {'brows': (0.30, 0.47, float(os.environ.get('BROW_W', 0.50))), 'eyes': (0.40, 0.58, float(os.environ.get('EYE_W', 0.50))), 'nose': (0.50, 0.73, 0.30), 'mouth': (0.69, 0.90, 0.40)}
PRE = {
 'brows': 'Draw ONLY her two eyebrows, nothing else: no eyes, no nose, no mouth, the skin stays bare and smooth. Her eyebrows: ',
 'eyes': ('Stylised bold black ink brush drawing, flat and graphic, not photographic. ' if os.environ.get('INK') else '') + 'Draw ONLY her two eyes, nothing else: no eyebrows, no nose, no mouth, the skin stays bare and smooth. Soft translucent colour wash on the irises. Her eyes: ',
 'nose': ('Delicate fine thin light brush lines, refined slender elegant, light touch, not heavy, not thick. ' if os.environ.get('REFINE') else '') + 'Draw ONLY her nose with its bridge, nothing else: no eyes, no eyebrows, no mouth, the skin stays bare and smooth. Her nose: ',
 'mouth': ('Delicate fine thin light brush lines, refined slender elegant, light touch, not heavy. ' if os.environ.get('REFINE') else '') + 'Draw ONLY her lips, nothing else: no eyes, no eyebrows, no nose, the skin stays bare and smooth. ' + ('Very pale light delicate translucent colour wash on the lips, barely tinted, subtle. ' if os.environ.get('REFINE') else 'Soft translucent colour wash on the lips. ') + 'Her lips: ',
}
STYLES = {
 'brows': ['thin arched willow-leaf eyebrows', 'thick straight sword-like eyebrows', 'soft rounded low eyebrows', 'high sharply arched eyebrows',
           'long tapered eyebrows rising at the ends', 'short bushy natural eyebrows', 'flat horizontal thin eyebrows', 'stern thick eyebrows slanting down toward the nose',
           'faint light sparse eyebrows', 'gently curved crescent moon eyebrows', 'bold dry brush stroke eyebrows with rough texture', 'delicate thin straight long eyebrows',
           'wavy irregular natural eyebrows', 'medium eyebrows with a soft raised peak', 'heavy broad eyebrows tapering to thin tails', 'thin elegant eyebrows with a small kink at the peak',
           'long thick eyebrows with a sharp angular peak', 'short thin faint eyebrows high above the eyes', 'straight bold eyebrows slightly rising outward', 'soft curved eyebrows with feathery ends',
           'thick dark eyebrows meeting low and close together', 'thin sparse curved eyebrows with a gap in the middle', 'wide flat heavy eyebrows', 'tapered sword eyebrows slanting up at the tails',
           'rounded bushy eyebrows with ragged edges', 'long thin arched eyebrows reaching toward the temples', 'angular broken eyebrows with a sharp bend', 'plain medium natural eyebrows',
           'high delicate arched eyebrows thin at the ends', 'thick short eyebrows slanting down at the outer ends', 'dry brush eyebrows with split hairs', 'neat narrow straight eyebrows'],
 'eyes': ['long narrow upturned phoenix eyes, amber golden irises', 'large round wide-open eyes, jade green irises', 'sleepy drooping downturned eyes with heavy eyelids, deep brown irises',
          'sharp almond eyes with strong black eyeliner, icy light blue irises', 'gentle almond eyes with long lashes, hazel irises', 'narrow focused eyes, steel grey-blue irises',
          'big deep-set eyes with double eyelids, violet purple irises', 'slender slanted fox eyes, teal turquoise irises', 'soft small round kind eyes, warm honey brown irises',
          'half-lidded cool eyes, pale silver grey irises', 'wide-set large doe eyes, dark chocolate irises', 'upturned cat eyes with winged liner, emerald green irises',
          'small narrow single-eyelid eyes, black irises', 'almond eyes with thick dark lashes, sapphire blue irises', 'long monolid eyes, dark amber irises', 'round bright eyes with heavy lower lashes, olive green irises',
          'narrow upturned eyes with sharp inner corners, dark red-brown irises', 'wide-open startled round eyes, light grey irises', 'calm gentle eyes with soft lower lids, deep brown irises',
          'long slender eyes with a gentle downward outer tilt, dark green irises', 'fierce narrow eyes with thick black upper lines, golden yellow irises', 'dreamy large almond eyes with faint lashes, lavender irises',
          'tired heavy-lidded eyes with dark circles beneath, grey brown irises', 'small bright beady eyes close together, black irises', 'elegant long phoenix eyes with sweeping tails, jet black irises',
          'soft round eyes with a slight upward tilt, amber brown irises', 'sharp triangular eyes, cold ice blue irises', 'wide almond eyes with thick straight lashes, turquoise irises',
          'deep-set shadowed eyes with strong brow ridge, dark brown irises', 'curved smiling crescent eyes, warm hazel irises', 'angular sharp eyes with long thin tails, crimson irises',
          'plain ordinary medium eyes, mid brown irises'],
 'nose': ['high straight slender nose', 'small button nose with soft round tip', 'broad wide nose with wide nostrils', 'prominent aquiline nose with a hooked bridge',
          'small delicate narrow nose', 'straight strong nose', 'nose with a wide rounded tip', 'narrow pointed nose', 'short soft upturned nose', 'long sharp thin nose',
          'low flat bridge nose with round tip', 'high bridge nose with a slightly bulbous tip', 'refined slim nose with small nostrils', 'soft Roman nose', 'snub nose', 'strong nose with a wide bridge',
          'slender straight elegant nose with a fine narrow bridge and small neat tip', 'delicate refined small nose with tiny nostrils', 'fine high narrow nose with a gently rounded tip',
          'graceful slim nose with a softly curved bridge', 'petite dainty nose with a slightly upturned tip', 'elegant long narrow nose with subtle nostrils', 'finely drawn straight nose, very slender, understated',
          'soft refined nose with a smooth thin bridge and small round tip', 'delicate nose with a faint bridge line and tiny nostrils', 'slim graceful nose with a high thin bridge',
          'small neat refined nose with narrow nostrils', 'elegant slightly aquiline slim nose, fine lines', 'light delicate nose drawn with few thin strokes', 'gentle slender nose with soft shading beside the bridge',
          'refined narrow nose with a pointed but delicate tip', 'tiny elegant nose, minimal fine lines'],
 'mouth': ['thin lips, rose pink', 'full plump lips, crimson red', 'small tight lips, plum purple', 'wide firm lips, coral orange', 'small cherry lips, soft peach pink',
           'thin pressed lips, dark wine red', 'wide full lips, berry magenta', 'small lips, orange-red vermilion', 'modest lips with soft corners, natural soft pink',
           'thin lips slightly down at the corners, muted nude brown-pink', 'full lips, bright orange-red', 'heart-shaped lips with a cupid\'s bow, deep rose',
           'wide thin lips, pale pink', 'pouty lower lip, burgundy', 'small round lips, coral', 'broad flat lips, brick red',
           'delicate thin lips, very pale pink', 'small refined lips with a soft cupid bow, pale peach', 'slender elegant lips, faint rose', 'thin graceful lips slightly upturned, pale coral',
           'small dainty lips, light blush pink', 'fine thin lips, barely there nude pink', 'elegant narrow lips, pale apricot', 'refined soft lips, very light rose',
           'delicate lips with a gentle smile line, pale pink', 'slim lips with a subtle fuller lower lip, light peach', 'neat small lips, pale salmon', 'graceful thin lips with soft corners, light mauve pink',
           'fine elegant lips, translucent pale red', 'tiny delicate lips, whisper pink', 'slender lips with a delicate bow, pale cherry', 'soft thin lips, light nude rose'],
}
if __name__ == '__main__':
    a, b = int(sys.argv[1]), int(sys.argv[2])
    rej = json.load(open(OUT + '/rejects.json', encoding='utf8')) if os.path.exists(OUT + '/rejects.json') else {}
    for si in range(a, b):
        for fi, (face, v) in enumerate(S.items()):
            base = Image.open(f'{SRC}/{face}.png').convert('RGB'); W, H = base.size; orig = np.asarray(base).astype(float)
            top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top
            for pi, part in enumerate(PRE):
                if os.environ.get('PARTS') and part not in os.environ['PARTS'].split(','): continue
                name = f'{face}__{part}_{si:02d}'; d = f'{OUT}/{name}'
                if os.path.exists(d + '/info.json') or name in rej: continue
                a0, a1, wf = BOX[part]; y0, y1, x0, x1 = int(top + a0 * hh), int(top + a1 * hh), int(cx - wf * hw), int(cx + wf * hw)
                m = np.zeros((H, W)); m[y0:y1, x0:x1] = 1; m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=3).astype(float), 3)
                mimg = Image.fromarray((m * 255).astype(np.uint8)); prompt = PREFIX + PRE[part] + STYLES[part][si]; why = []
                for att in range(3):
                    seed = int(os.environ.get('SALT', 0)) * 100003 + 1000 + fi * 997 + pi * 131 + si * 7 + att * 5003
                    r = inpaint(base, mimg, prompt, seed, refmode=False)
                    comp = (np.asarray(r).astype(float) * m[..., None] + orig * (1 - m[..., None])).astype(np.uint8)
                    res, reason = pcut.cut(part, orig, comp.astype(float), [x0, y0, x1, y1], v)
                    if res is None: why.append(reason); continue
                    rx0, ry0 = res['rect'][0], res['rect'][1]; rx1 = rx0 + res['size'][0]
                    if part in ('eyes', 'brows') and (rx0 <= x0 + 4 or rx1 >= x1 - 4): why.append('chạm mép vùng vẽ (bị cụt)'); continue
                    os.makedirs(d, exist_ok=True)
                    Image.fromarray(res['core'], 'RGBA').save(d + '/core.png'); Image.fromarray(res['shade'], 'RGBA').save(d + '/shade.png'); Image.fromarray(comp).save(d + '/raw.png')
                    info = {k: res[k] for k in ('rect', 'anchor_abs', 'anchor', 'size', 'ink') + (('sides',) if 'sides' in res else ())}
                    info.update({'face': face, 'part': part, 'style_idx': si, 'style': STYLES[part][si], 'prompt': prompt, 'seed': seed, 'attempt': att, 'steps': 4, 'expression': 'neutral',
                                 'head_w': hw, 'head_top': top, 'chin': chin, 'cx': cx, 'inpaint_box': [x0, y0, x1, y1], 'size_src': [W, H], 'anchor_method': 'auto-v2'})
                    json.dump(info, open(d + '/info.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('OK ', name, 'lần', att + 1, flush=True); break
                else:
                    rej[name] = {'reasons': why, 'prompt': prompt}; json.dump(rej, open(OUT + '/rejects.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('BỎ', name, why, flush=True)
    print('xong', flush=True)
