"""THỬ NGHIỆM tóc: inpaint một kiểu tóc lên mặt trống, tách lớp (sau / trước) và dán thử lên các mặt khác.
Dùng: python t40_hair.py gen <kiểu> <seed...>   (kiểu: dai, bui)  ->  hair_lib/<mặt>__<kiểu>_<seed>/{front,back,raw}.png
      python t40_hair.py sheet <thư_mục_hair_lib> ...   -> bảng dán thử lên cả 5 mặt (hair_lib/preview_*.jpg)"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(os.path.abspath(__file__)); SRC = D + '/base_pick'; OUT = D + '/hair_lib'; os.makedirs(OUT, exist_ok=True)
S = json.load(open(SRC + '/slots.json')); FACE_A = 'f01_tron'
STYLE = ('Front view of a young woman, bold black ink brush outlines, dry brush, grey ink wash shading, ink wash painting on pale paper. Draw ONLY her hair, nothing else: '
         'no eyes, no eyebrows, no nose, no mouth, the face and neck and shoulders stay bare and unchanged. Solid black ink hair. Her hair: ')
KINDS = {
 'dai': 'long straight black hair with a centre parting, falling smoothly down past the shoulders, thin locks framing both sides of the face, no bangs over the eyes',
 'bui': 'the whole top of the head covered by smooth glossy black hair slicked back from a curved hairline on the forehead, the hair gathered into a high topknot bun held by a wooden hairpin, short black sideburns at the temples, the scalp is not visible at all, no bangs',
}
def lum(a): return 0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]
KEEP = float(os.environ.get('KEEP', 0.24))   # phần trên của mặt (tính từ đỉnh đầu) được phép vẽ tóc đè lên
def masks(orig, v):
    import pcut
    top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top; H, W = orig.shape[:2]
    skin = pcut.skin_mask(orig, cx)                       # da mặt (đã co 6px)
    Y = np.arange(H)[:, None] * np.ones((1, W)); X = np.arange(W)[None, :] * np.ones((H, 1))
    ell = ((X - cx) / (0.5 * hw * 0.93)) ** 2 + ((Y - (top + chin) / 2) / (0.5 * hh * 0.96)) ** 2 <= 1      # thân mặt theo hình bầu dục (không theo màu da: bên phải ảnh bị bóng nên hẹp)
    neck = (np.abs(X - cx) <= 0.27 * hw) & (Y > chin - 10)
    keep = (ell & (Y > top + KEEP * hh)) | neck
    box = (np.abs(X - cx) <= 0.95 * hw)
    paint = box & ~keep
    sil = ndi.binary_dilation(body_alpha(Image.fromarray(orig.astype(np.uint8))), iterations=6)    # tóc phủ lên thân/đầu thật (+6px viền) là lớp trước; tóc trên nền giấy là lớp sau (nằm dưới thân)
    return paint, sil, Y
def alpha_of(orig, comp, paint):
    import pcut
    reg = np.ones(orig.shape[:2], bool)
    a, col, c = pcut.layers(orig, comp, [0, 0, orig.shape[1], orig.shape[0]], reg)
    return np.clip(a, 0, 1) * paint, col
def split(d, orig, v, comp):
    """Chỉ giữ TÓC: phần ảnh vẽ khác hẳn mặt gốc theo hướng tối đi (hoặc đổi màu mạnh như trâm). Nét có sẵn của mặt (tai, viền) không đổi nên không lấy."""
    hh = v['chin'] - v['head_top']; paint, sil, Y = masks(orig, v)
    dark = ((lum(orig) - lum(comp) > 32) & (lum(comp) < 90)) | ((np.abs(comp - orig).max(2) > 60) & (comp.max(2) - comp.min(2) > 45))   # tóc đen đặc (hoặc trâm đổi màu); bóng xám mảnh của thân không tính
    hair = ndi.binary_closing(dark & paint, iterations=2); lab, n = ndi.label(hair)
    if n: sz = ndi.sum(hair, lab, range(1, n + 1)); hair = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 120])
    holes = ndi.binary_fill_holes(hair) & ~hair; hl, hn = ndi.label(holes)        # chỉ lấp lỗ nhỏ (vệt bóng sáng của tóc); lỗ lớn như tai, mặt không phải tóc
    if hn: hs = ndi.sum(holes, hl, range(1, hn + 1)); hair = hair | np.isin(hl, [i + 1 for i, q in enumerate(hs) if q < 350])
    hair &= paint
    kind = os.path.basename(d).split('__')[1].split('_')[0]
    if kind == 'bui': hair &= Y < v['head_top'] + 0.52 * hh          # kiểu tóc búi chỉ ở nửa trên đầu: nét thân/tai/vai bị vẽ lại bên dưới không phải tóc
    thick = ndi.binary_opening(hair, iterations=3); lab, n = ndi.label(hair, structure=np.ones((3, 3)))        # bỏ nét mảnh rời (viền vai/cổ): chỉ giữ khối liền với phần tóc dày
    ids = np.unique(lab[thick]); hair = np.isin(lab, ids[ids > 0]) & ndi.binary_dilation(thick, iterations=6); hair = ndi.binary_opening(hair, iterations=1)
    bridged = ndi.binary_closing(hair, iterations=6) & paint & ~hair              # khe hẹp giữa các mảng tóc (lộ viền đầu/da khi dán): bắc cầu bằng màu tóc
    hcol = np.median(comp[hair & (lum(comp) < 60)], 0) if (hair & (lum(comp) < 60)).any() else np.array([15., 15., 15.])
    comp = np.where(bridged[..., None], hcol, comp); hair = hair | bridged
    a = ndi.gaussian_filter(hair.astype(float), 0.8) * (ndi.binary_dilation(hair, iterations=2))
    ear = v['head_top'] + 0.74 * hh; front = a * (sil | (Y >= ear)); back = a * (~sil & (Y < ear))
    for nm, al in (('front', front), ('back', back)):
        Image.fromarray(np.dstack([np.clip(comp, 0, 255), al * 255]).astype(np.uint8), 'RGBA').save(f'{d}/{nm}.png')
def gen(kind, seeds):
    from comfy import inpaint
    base = Image.open(f'{SRC}/{FACE_A}.png').convert('RGB'); orig = np.asarray(base).astype(float); v = S[FACE_A]; hh = v['chin'] - v['head_top']
    paint, sil, Y = masks(orig, v); m = ndi.gaussian_filter(ndi.binary_erosion(paint, iterations=3).astype(float), 3)
    for sd in seeds:
        r = inpaint(base, Image.fromarray((m * 255).astype(np.uint8)), STYLE + KINDS[kind], int(sd), refmode=False)
        comp = (np.asarray(r).astype(float) * m[..., None] + orig * (1 - m[..., None]))
        d = f'{OUT}/{FACE_A}__{kind}_{sd}'; os.makedirs(d, exist_ok=True); Image.fromarray(comp.astype(np.uint8)).save(d + '/raw.png'); split(d, orig, v, comp)
        json.dump({'face': FACE_A, 'kind': kind, 'seed': sd, 'prompt': STYLE + KINDS[kind]}, open(d + '/info.json', 'w'))
        print('OK', d, flush=True)
def body_alpha(img):
    im = np.asarray(img.convert('RGB')).astype(float); b = np.concatenate([im[:6].reshape(-1, 3), im[:, :6].reshape(-1, 3), im[:, -6:].reshape(-1, 3)]); paper = np.median(b, 0)
    near = np.abs(im - paper).max(2) < 26; lab, n = ndi.label(near); edge = set(lab[0]) | set(lab[:, 0]) | set(lab[:, -1]); edge.discard(0)
    return ~np.isin(lab, list(edge))
def paste(face, hd):
    base = Image.open(f'{SRC}/{face}.png').convert('RGB'); v = S[face]; A = S[FACE_A]; s = v['head_w'] / A['head_w']
    ba = Image.fromarray((body_alpha(base) * 255).astype(np.uint8)); W, H = base.size; paper = tuple(int(x) for x in np.median(np.asarray(base)[:6].reshape(-1, 3), 0))
    cv = Image.new('RGBA', (W, H), paper + (255,))
    def place(nm):
        im = Image.open(f'{hd}/{nm}.png'); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        x = round(v['cx'] - A['cx'] * s); y = round(v['head_top'] - A['head_top'] * s); lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); lay.paste(im, (x, y)); return lay
    cv.alpha_composite(place('back')); body = base.convert('RGBA'); body.putalpha(ba); cv.alpha_composite(body); cv.alpha_composite(place('front'))
    return cv.convert('RGB')
if __name__ == '__main__':
    if sys.argv[1] == 'gen': gen(sys.argv[2], sys.argv[3:])
    elif sys.argv[1] == 'resplit':
        orig = np.asarray(Image.open(f'{SRC}/{FACE_A}.png').convert('RGB')).astype(float)
        for d in sys.argv[2:]: split(d, orig, S[FACE_A], np.asarray(Image.open(d + '/raw.png').convert('RGB')).astype(float)); print('tách lại', d)
    else:
        dirs = sys.argv[2:]; faces = list(S); w, h = 384, 280; sh = Image.new('RGB', (w * len(faces), h * len(dirs)), 'white')
        for r, d in enumerate(dirs):
            for c, f in enumerate(faces): sh.paste(paste(f, d).resize((w, h), Image.LANCZOS), (c * w, r * h))
        p = OUT + '/preview_' + '_'.join(os.path.basename(d).split('__')[1] for d in dirs) + '.jpg'; sh.save(p, quality=88); print(p)
