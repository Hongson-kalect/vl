"""t206: VẼ hình hành động nhân vật trưởng thành (doc 71 §5): màu khoá + mắt khoá + tóc sau tách lớp.
Quy ước màu khoá: áo chính = xanh lam-lục phẳng, viền/đai = cam, ĐỒNG TỬ MẮT = đỏ tươi (đổi màu được), nền = hồng sẫm #ff00ff.
Hình gốc 'dung_im' của mỗi (vũ khí, giới) vẽ bằng gen; các tư thế khác sửa từ hình đứng (edit, ảnh tham chiếu).
Tóc sau: 3 kiểu (bun = búi cao, xoa = thả xuống, khong); hình thân KHÔNG có tóc sau, chỉ có mái/tóc mai ôm mặt; lớp tóc sau suy từ khác biệt silhouette khi sửa ảnh (xem tach_toc).
Chạy: python t206_ve_hinh_hanh_dong.py <vukhi> <gioi> <seed> [tuthe...]   ví dụ: kiem nam 11 dung_im tan_cong phong_ngu"""
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import binary_opening, gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/figure_lib/hinh_dong'; os.makedirs(OUT, exist_ok=True)

VU_KHI = {
    'tay_khong': ('bare-handed, no weapon', 'fists'),
    'kiem': ('holding a slim straight double-edged Chinese jian sword with a tassel, not a katana', 'sword'),
    'dao': ('holding a single-edged curved Chinese dao broadsword', 'saber'),
    'thuong': ('holding a long wooden staff spear', 'staff'),
    'chuy_thu': ('holding a short dagger', 'dagger'),
    'bua': ('holding a heavy war hammer', 'hammer'),
    'cung': ('holding a recurve bow', 'bow'),
}
GIOI = {'nam': 'an adult man in his thirties', 'nu': 'an adult woman in her thirties'}
STYLE = ("ink wash and brush line illustration, flat solid colors with subtle ink shading, the long robe is entirely one flat solid medium teal color, "
         "the sash belt, cuffs and collar trim are one flat solid saturated orange color, black boots, "
         "the face has two small eyes with pure saturated red irises and black eyelash lines, no mouth, no nose detail, short cropped black hair close to the head like a cap, NO topknot, NO bun, NO ponytail, NO long hair, nothing behind the head, "
         "solid flat magenta background #ff00ff, no shadow on the ground, no text, full body")
TA = {  # tư thế riêng theo vũ khí: (tấn công, phòng ngự)
    'tay_khong': ('throwing a powerful straight punch forward with the right fist at arm length, left fist pulled back, deep forward lunge', 'both forearms crossed in front of the chest and face in a blocking guard, knees bent, leaning back'),
    'kiem': ('thrusting the sword straight forward at arm length with the blade pointing right, left hand extended behind in sword-finger gesture, deep forward lunge', 'holding the sword horizontally above the head with both hands to block an overhead strike, knees bent'),
    'dao': ('swinging the broadsword in a big overhead slash coming down to the right with both hands, deep forward lunge', 'holding the broadsword flat and upright in front of the body with the blade covering the torso, knees bent'),
    'thuong': ('thrusting the long staff spear straight forward with both hands, low forward lunge, staff horizontal', 'holding the staff horizontally in front of the body with both hands to block, knees bent'),
    'chuy_thu': ('stabbing forward with the dagger in a low crouching lunge, reverse grip, other hand extended back', 'crouching with the dagger held close to the chest and the other hand raised to shield the face'),
    'bua': ('swinging the heavy hammer down in an overhead smash with both hands, deep forward lunge', 'holding the hammer handle horizontally across the chest with both hands to block, knees bent'),
    'cung': ('drawing the bow fully with an arrow nocked, aiming to the right, side stance', 'holding the bow close in front of the body as a shield, crouching, leaning back'),
}
TU_THE = {
    'dung_im': 'standing calmly in a ready stance, facing three quarters to the right, {vk}',
    'nga': 'knocked down lying flat on the ground on one side, bare-handed, helpless, eyes closed',
    'bo_chay': 'running away in panic with the body leaning forward, bare-handed, arms swinging, mouth closed',
}


def hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn; h = np.zeros_like(mx); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = d > 1e-6
    h[m & (mx == r)] = (((g - b)[m & (mx == r)] / d[m & (mx == r)]) % 6) / 6
    h[m & (mx == g)] = (((b - r)[m & (mx == g)] / d[m & (mx == g)]) + 2) / 6
    h[m & (mx == b)] = (((r - g)[m & (mx == b)] / d[m & (mx == b)]) + 4) / 6
    return h, np.where(mx > 0, d / np.maximum(mx, 1e-6), 0), mx


def tach_nen(im):
    a = np.asarray(im.convert('RGB')).astype(float) / 255; h, s, v = hsv(a)
    bg = (h > 0.78) & (h < 0.92) & (s > 0.35) & (v > 0.45)
    al = gaussian_filter(binary_opening(~bg, iterations=1).astype(float), 0.8)
    return Image.fromarray(np.dstack([(a * 255).astype(np.uint8), (al * 255).astype(np.uint8)]), 'RGBA')


def kiem_tra(im):
    """đo: tỉ lệ áo chính, số điểm mắt đỏ, độ phủ nền."""
    a = np.asarray(im).astype(float) / 255; h, s, v = hsv(a[..., :3]); al = a[..., 3] > 0.3
    ao = (al & (h > 0.42) & (h < 0.60) & (s > 0.18)).sum() / max(1, al.sum())
    mat = (al & ((h < 0.03) | (h > 0.97)) & (s > 0.6) & (v > 0.5)).sum()
    return dict(ao=round(float(ao), 3), mat_do=int(mat))


def ve(vk, gioi, seed, tuthes):
    vkp, _ = VU_KHI[vk]; res = {}
    base_name = f'{OUT}/{vk}_{gioi}_dung_im_{seed}.png'
    if os.path.exists(base_name): base_raw = Image.open(base_name).convert('RGB')
    else:
        pr = f"full body figure of {GIOI[gioi]}, ancient Chinese wuxia fighter, " + TU_THE['dung_im'].format(vk=vkp) + ', ' + STYLE
        base_raw = comfy.gen(pr, 768, 1152, seed); base_raw.save(base_name)
    for t in tuthes:
        fn = f'{OUT}/{vk}_{gioi}_{t}_{seed}.png'
        if os.path.exists(fn): print('co san', fn, flush=True); continue
        if t == 'dung_im': raw = base_raw
        else:
            tt = TA[vk][0] if t == 'tan_cong' else TA[vk][1] if t == 'phong_ngu' else TU_THE[t].format(vk=vkp)
            p = 'the same character ' + tt + ', same face with red eyes, same clothes with teal robe and orange sash, same ink wash style, solid flat magenta background #ff00ff, no shadow, no text, full body'
            raw = comfy.edit(base_raw, p, seed=seed + 1)
        fn = f'{OUT}/{vk}_{gioi}_{t}_{seed}.png'; raw.save(fn); im = tach_nen(raw); res[t] = kiem_tra(im); print(vk, gioi, t, res[t], flush=True)
    return res


if __name__ == '__main__':
    vk, gioi, seed = sys.argv[1], sys.argv[2], int(sys.argv[3]); ts = sys.argv[4:] or ['dung_im', 'tan_cong', 'phong_ngu', 'nga', 'bo_chay']
    ve(vk, gioi, seed, ts)
