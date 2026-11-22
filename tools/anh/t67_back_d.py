"""Tóc SAU style C, nhiều kiểu, mỗi kiểu 3 ảnh 768x1024 -> hair_lib/back_d/<kiểu>_<n>.png. Sau đó cắt 15% phía trên của tóc THẢ (mép mờ 4%), GIỮ NGUYÊN tóc cột cao -> hair_lib/back_d/cut/<kiểu>_<n>.png + sheet_cut_*.jpg (nền màu để thấy phần trong suốt)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
from comfy import gen
import t66_back_c as B
import t45_hair_combo as T
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/back_d'; CUT = OUT + '/cut'; os.makedirs(CUT, exist_ok=True)
BACK = B.BACK; STYLE = B.STYLE
S = {   # kiểu: (nhóm, mô tả)   nhóm 'tha' = thả (cắt 15%), 'cot' = cột cao (giữ nguyên)
 'thang_dai': ('tha', 'very long straight hair falling to the waist with tapered pointed ends'),
 'thang_vai': ('tha', 'shoulder-length straight hair with a blunt even cut across the bottom'),
 'thang_lung': ('tha', 'long straight hair falling to the middle of the back with a straight blunt cut at the bottom'),
 'uon_nhe': ('tha', 'long hair with gentle soft S-shaped waves flowing down past the shoulders'),
 'xoan_lon': ('tha', 'long voluminous curly hair with bouncy spiral curls at the ends'),
 'xoan_to': ('tha', 'big loose heavy curls in thick ringlets down to the chest'),
 'song_bong': ('tha', 'big fluffy wavy hair flaring out wide on both sides, full volume'),
 'tang': ('tha', 'long layered hair with feathered stepped layers and wispy ends'),
 'bay': ('tha', 'long hair flowing and drifting outward at the ends as if in a light breeze, wispy strands'),
 'xoe_ngan': ('tha', 'short messy hair just below the chin, flared outward at the ends'),
 'bob': ('tha', 'a neat chin-length bob with the ends curving slightly inward'),
 'bob_dai': ('tha', 'a collarbone-length straight lob, ends slightly flicked outward'),
 'thua_mong': ('tha', 'thin fine silky hair falling smoothly down the back with a few light grey streaks and thin tapered tips'),
 'nhon_v': ('tha', 'long straight hair with the ends cut into a V shape pointing down at the center'),
 'cong_cuoi': ('tha', 'long straight hair whose ends curl gently inward at the shoulders'),
 'roi_boi': ('tha', 'long loose messy tousled hair with uneven wild strands, untidy wuxia vagabond look'),
 'cot_thap': ('tha', 'hair loosely tied low at the back with a cloth band, the lower half falling free to the waist'),
 'nua_buoc': ('tha', 'half-up half-down style: the top hair gathered, the lower hair falling long and straight'),
 'duoi_thap': ('tha', 'a low ponytail tied at the nape: smooth hair swept back, the tail hanging down the back with a cord around it'),
 'bim_mot': ('tha', 'one thick braid hanging forward over one shoulder, the rest of the hair smoothed back, ribbon at the tip'),
 'hai_bim': ('tha', 'two thick braids hanging down on both sides in front of the shoulders, ribbons at the tips'),
 'duoi_ngua_cao': ('cot', 'a high ponytail: a smooth dome of hair with the long ponytail tail rising from the crown and swaying down behind to one side, tie hidden'),
 'duoi_ngua_lech': ('cot', 'a high side ponytail tied at the upper side of the head, the long tail flowing down over one shoulder'),
 'hai_duoi_cao': ('cot', 'twin high ponytails tied at both upper sides of the head, two long tails hanging down on both sides'),
 'duoi_ngua_dai': ('cot', 'a very long high ponytail tied at the crown with a cord, the tail flowing all the way down to the waist'),
 'khoi_cao': ('cot', 'hair gathered up into a high tied bundle at the top with the long ends falling in a fan behind, a wooden hairpin through the knot'),
}
def cut_img(path, group):
    im = T.cut_hair(path, 'back')
    if group == 'tha':
        a = np.array(im).astype(float); H = a.shape[0]; y = np.arange(H)[:, None]; a[..., 3] *= np.clip((y - 0.15 * H) / (0.04 * H), 0, 1); im = Image.fromarray(a.astype('uint8'), 'RGBA')
    return im
if __name__ == '__main__':
    names = [k for k in S if len(sys.argv) < 2 or k in sys.argv[1:]]
    for k in names:
        for i in (1, 2, 3):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen(BACK.replace('{S}', S[k][1]) + STYLE, 768, 1024, 3100 + i * 13 + len(k) * 3).save(f); print('OK', f, flush=True)
    items = [(k, i) for k in S for i in (1, 2, 3) if os.path.exists(f'{OUT}/{k}_{i}.png')]
    for k, i in items: cut_img(f'{OUT}/{k}_{i}.png', S[k][0]).save(f'{CUT}/{k}_{i}.png')
    w, h, cols = 200, 270, 9
    for s in range(0, len(items), 27):
        part = items[s:s + 27]; sh = Image.new('RGB', (cols * w, ((len(part) + cols - 1) // cols) * (h + 12)), (190, 150, 130))
        for n, (k, i) in enumerate(part):
            im = Image.open(f'{CUT}/{k}_{i}.png'); im.thumbnail((w - 8, h - 8)); x, y = (n % cols) * w, (n // cols) * (h + 12)
            sh.paste(im, (x + 4, y + 4), im); ImageDraw.Draw(sh).text((x + 4, y + h - 4), f'{k} {i}' + ('' if S[k][0] == 'tha' else ' (giu nguyen)'), fill=(255, 255, 255))
        sh.save(f'{OUT}/sheet_cut_{s // 27 + 1}.jpg', quality=90)
    print('done')
