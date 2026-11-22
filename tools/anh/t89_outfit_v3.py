"""Quy trình trang phục v3: vẽ 16 Dân sinh (8 kiểu x 2 pose) bằng prompt 'mid-thigh up + headless + cổ dài + da #dfd9d2' -> outfit_lib/styles5/,
cắt (trên cổ cách vai NECK bề rộng vai, đáy giữa đùi), chuẩn hoá màu da về #dfd9d2 -> outfit_lib/cut3/<tên>.png (+ .json điểm cổ). Chạy: python t89_outfit_v3.py [gen|cut]"""
import os, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import gen
import t80_outfit as O
import t81_pose as P
import t83_style_pose as S
import t84_outfit_cut as C
import t101_dang_nguoi as DG
P.POSE.update(DG.POSE_NEW)
from skin_color import recolor_skin
D = O.D; GEN = D + '/outfit_lib/styles7'; CUT = D + '/outfit_lib/cut4'; os.makedirs(GEN, exist_ok=True); os.makedirs(CUT, exist_ok=True)
GIOI = os.environ.get('GIOI', 'nu'); TUOI = os.environ.get('TUOI', ''); DANG = os.environ.get('DANG', ''); SUF = GIOI + ('_tn' if TUOI == 'tn' else '') + ('_' + DANG if DANG else '')
SKIN = '#f7e8dc'; NECK = 0.30; THIGH = 4.6
DETECT = ['#f7e8dc', '#eadfd3']      # màu da model vẽ ra (đổi theo lô vẽ)
FR = 'Knee-up shot, cropped at the knees. Headless framing, cropped from below the neck to the knees. '
T5 = (FR + 'A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size) seen from the front, wearing {S}, {P}. Ancient Chinese wuxia-period clothing only: crossed collars (right over left), sashes and wide sleeves; the lower body is ALWAYS covered by long trousers or long skirts down to at least the shins; absolutely NO shorts, NO mini skirt, NO bare thighs, NO modern clothes, NO buttoned collared shirts, NO zippers, NO jeans. Only the neck, shoulders, torso, arms, hips and thighs down to the knees are visible; no head, no face, no hair, no chin; the lower legs and the feet are not shown. '
      'An unnaturally long slender neck: the neck extends far above the shoulders and the picture is cropped high on the neck, so the chin and head are far outside the frame; no hair strands anywhere. '
      'All visible skin (neck, arms, hands, legs) is one flat pale warm-grey beige colour, hex #f7e8dc (very pale warm ivory), like a mannequin. The garment uses solid, well-saturated cloth colours with clear fabric texture and NO pale skin-coloured or white patches on the cloth. Background: one perfectly flat solid pure magenta colour (#ff00ff) filling everything behind the figure, with no gradient, no shadow, no texture, no paper, no floor. No text, no seal, no ink splatters.')
STYLE_CK = O.STYLE.replace('perfectly clean plain cream paper background, nothing on the paper except the figure', 'the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure')
MALE = {'young woman': 'young man', 'swordswoman': 'swordsman', 'priestess': 'priest', 'nun robe': 'monk robe', 'woman physician': 'physician', 'female assassin': 'assassin', 'woman': 'man'}
def mk_prompt(k):
    pr = k['prompt_en']
    if DANG:
        if GIOI == 'nam':
            for a_, b_ in MALE.items(): pr = pr.replace(a_, b_)
            return T5.replace(DG.FIG_NU, DG.DANGS[DANG]['fig']['nam']).replace('{S}', pr)
        return T5.replace(DG.FIG_NU, DG.DANGS[DANG]['fig']['nu']).replace('{S}', S.prompt_nu(pr))
    if TUOI == 'tn':
        FIG = 'A slender teenage ' + ('boy' if GIOI == 'nam' else 'girl') + ' about 14 to 15 years old, small and slim, narrow shoulders, a youthful undeveloped figure'
        if GIOI == 'nam':
            for a_, b_ in MALE.items(): pr = pr.replace(a_, b_)
            return T5.replace('A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size)', FIG).replace('{S}', pr)
        return T5.replace('A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size)', FIG).replace('{S}', S.prompt_nu(pr))
    if GIOI == 'nam':
        for a, b in MALE.items(): pr = pr.replace(a, b)
        return T5.replace('A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size)', ('A heavily muscular, burly adult man with a powerful bodybuilder-like build (very broad shoulders, thick neck, large pecs, thick muscular arms, a V-shaped torso)' if k.get('tags', {}).get('dang') == 'luc_luong' else 'A lean adult man with a masculine build (broad shoulders, straight torso, flat chest)')).replace('{S}', pr)
    if k.get('tags', {}).get('dang') == 'day_dan':
        return T5.replace('A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size)', 'A curvaceous adult woman with a full, voluptuous figure (a full rounded bust, narrow waist, wide rounded hips)').replace('{S}', S.prompt_nu(pr)).replace('Only the neck, shoulders,', 'Only the neck, collarbones, bare shoulders,')
    return T5.replace('{S}', S.prompt_nu(pr))
def items():
    data = json.load(open(D + '/outfit_lib/trang-phuc-cay.json', encoding='utf-8'))['kieu']
    for f in ('mau26', 'mau_nu_goi_cam', 'mau_nam_luc_luong', 'mau_thieu_nien', 'mau_the_luc', 'mau_dang_nguoi', 'mau_bo_sung'): data += json.load(open(D + f'/outfit_lib/{f}.json', encoding='utf-8'))
    br = os.environ.get('NHANH')
    if DANG:
        cfg = DG.DANGS[DANG]; return [(k, p) for k in data if (k['id'] in cfg['ids'] or k.get('dang') == DANG) and GIOI in k.get('gioi', ['nam', 'nu']) for p in cfg['poses']]
    return [(k, p) for k in data if not k.get('dang') and (not br or k['nhanh'] == br) and GIOI in k.get('gioi', ['nam', 'nu']) for p in k['poses']]
def do_gen():
    for k, p in items():
        f = f'{GEN}/{k["id"]}__{p}__{SUF}.png'; old = f'{D}/outfit_lib/styles4/{k["id"]}__{p}__nu.png' if GIOI == 'nu' else ''
        if os.path.exists(f): continue
        if os.path.exists(old): shutil.copy(old, f); print('chép', f); continue
        gen(mk_prompt(k).replace('{P}', P.POSE[p]) + STYLE_CK, 768, 1152, 9500 + len(k['id']) * 5 + len(p) * 3 + ord(k['id'][-1])).save(f); print('OK', f, flush=True)
        continue
        gen(T5.replace('{S}', S.prompt_nu(k['prompt_en'])).replace('{P}', P.POSE[p]) + STYLE_CK, 768, 1152, 9500 + len(k['id']) * 5 + len(p) * 3 + ord(k['id'][-1])).save(f); print('OK', f, flush=True)
def alpha_chroma(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(float); mag = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]              # độ 'magenta' của điểm ảnh
    al = np.clip(1 - (mag - 45) / 35, 0, 1); m = al > 0.5; lab, n = ndi.label(m); sz = ndi.sum(m, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 0.01 * max(sz)])
    al = al * ndi.binary_dilation(keep, iterations=2)
    edge = ndi.binary_dilation(al < 0.5, iterations=3) & (al > 0); sp = np.clip(np.minimum(a[..., 0], a[..., 2]) - a[..., 1], 0, None) * 0.9 * edge       # bỏ viền hồng tím ở mép
    a2 = a.copy(); a2[..., 0] -= sp; a2[..., 2] -= sp; return np.clip(a2, 0, 255), ndi.gaussian_filter(al, 0.5), al > 0.5
def skin_norm_mask(a, alpha, ys, wsh):
    mx, mn = a.max(2), a.min(2); sat = (mx - mn) / (mx + 1e-6); m = np.zeros(alpha.shape, bool)
    for t in DETECT:
        tgt = np.array([int(t[i:i + 2], 16) for i in (1, 3, 5)], float); m |= (np.abs(a - tgt).max(2) < 26) & (sat < 0.10)
    m = ndi.binary_opening(m & (alpha > 0.5), iterations=1); lab, n = ndi.label(m); sz = ndi.sum(m, lab, range(1, n + 1)); cap = 0.10 * (alpha > 0.5).sum(); keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if 120 <= q <= cap])      # bỏ mảng quá lớn (áo xám sáng)
    return ndi.gaussian_filter(keep.astype(float), 0.8)
def process(path):
    a, al, m = alpha_chroma(path); H, W = m.shape; wid = m.sum(1).astype(float); yy = np.where(m.any(1))[0]; y0, y1 = yy.min(), yy.max(); top = int(y0 + 0.30 * (y1 - y0))
    wsh = np.percentile(wid[y0:top + 1], 95) if False else np.percentile(wid[int(y0 + 0.10 * (y1 - y0)):int(y0 + 0.40 * (y1 - y0))], 95); sm = ndi.uniform_filter1d(wid, 5)
    ys = next((y for y in range(y0, y1) if sm[y] >= 0.62 * wsh), y0); cut_top = int(max(y0, ys - NECK * wsh)); cut_bot = int(min(y1, ys + THIGH * wsh))
    alpha = al.copy(); alpha[:cut_top] = 0; alpha[cut_bot:] = 0; fade = max(4, int(0.03 * (cut_bot - cut_top))); alpha = alpha * np.clip((cut_bot - np.arange(H)) / fade, 0, 1)[:, None]
    sk = skin_norm_mask(a, alpha, ys, wsh); im = Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), 'RGBA'); im = recolor_skin(im, Image.fromarray((sk * 255).astype(np.uint8), 'L'), SKIN, strength=1.0)
    xs = np.where((alpha > 0.04).any(0))[0]; yv = np.where((alpha > 0.04).any(1))[0]; box = (int(xs.min()), int(yv.min()), int(xs.max()) + 1, int(yv.max()) + 1); im = im.crop(box)
    row = np.where(np.asarray(im)[:int(0.05 * im.height) + 3, :, 3] > 60)[1]; cx = float((row.min() + row.max()) / 2) if len(row) else im.width / 2
    skm = Image.fromarray((sk * 255).astype(np.uint8), 'L').crop(box)
    return im, skm, {'neck': [round(cx, 1), 0.0], 'shoulder_w': round(float(wsh), 1), 'size': list(im.size), 'src_shoulder_y': int(ys) - box[1]}
def do_cut():
    for k, p in items():
        n = f'{k["id"]}__{p}__{SUF}'; im, skm, info = process(f'{GEN}/{n}.png'); im.save(f'{CUT}/{n}.png'); skm.save(f'{CUT}/{n}_skin.png'); json.dump(info, open(f'{CUT}/{n}.json', 'w'), indent=1); print(n, im.size)
if __name__ == '__main__':
    what = sys.argv[1:] or ['gen', 'cut']
    if 'gen' in what: do_gen()
    if 'cut' in what: do_cut()
