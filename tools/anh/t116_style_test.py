"""Thử khớp style trang phục với style của đầu (2026-11-18). Hai ví dụ: ds1a khoanh_tay nữ (áo thô) và g03 cam_quan nữ (váy đỏ).
 A) LÀM MỀM NÉT bản đã vẽ: soften_lines (cắt bớt độ đậm của nét viền, nhoè nhẹ) -> outfit_lib/style_test/<id>_mem.png (giữ nguyên kích thước + alpha nên ghép lại được ngay)
 B) VẼ LẠI bằng prompt style mới (nét mảnh, màu nước mềm, bán hiện thực như mặt): <id>_ve_<seed>.png
 C) SỬA ẢNH CŨ bằng FLUX edit (giữ áo + dáng, đổi cách vẽ): <id>_sua.png
Chạy: python t116_style_test.py [gen|mem|sheet]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/outfit_lib/style_test'; os.makedirs(OUT, exist_ok=True)
SUBJ = {'ds1a__khoanh_tay__nu': 'ds1a', 'g03__cam_quan__nu': 'g03'}
NEW = ("\n\nstyle: semi-realistic hand-painted ink and watercolour character illustration, delicate thin dark-brown ink outlines (NOT heavy black outlines), soft gentle watercolour shading with smooth gradients, "
       "subtle paper grain, natural soft fabric folds, muted natural colours, realistic proportions, the same painterly look as a refined portrait, not cartoon, not vector, not cel-shaded, no thick black outlines, no cross-hatching, "
       "the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure")
EDIT = ("Redraw this exact outfit and pose in a softer, semi-realistic hand-painted ink and watercolour style: thin delicate dark-brown outlines instead of heavy black lines, soft smooth watercolour shading, no cross-hatching, "
        "natural fabric folds. Keep the same garment, colours, pose and the flat magenta background. No head.")


def soften_lines(im, strength=0.55, blur=0.7, thr=150):
    """Làm mềm nét viền: điểm tối (mực) bị pha dần với màu vải lân cận (chuẩn hoá theo vùng không phải mực) rồi nhoè nhẹ; alpha giữ nguyên."""
    a = np.asarray(im.convert('RGBA')).astype(float); rgb, al = a[..., :3], a[..., 3] / 255; L = rgb @ np.array([.3, .59, .11])
    ink = np.clip((thr - L) / (thr * 0.7), 0, 1) * (al > 0.1); w = 1 - ink
    num = np.stack([ndi.gaussian_filter(rgb[..., c] * w * al, 3.0) for c in range(3)], -1); den = np.maximum(ndi.gaussian_filter(w * al, 3.0), 1e-3)[..., None]; fill = num / den
    out = rgb * (1 - ink[..., None] * strength) + fill * (ink[..., None] * strength)
    if blur: out = np.stack([ndi.gaussian_filter(out[..., c], blur) for c in range(3)], -1) * 0.65 + out * 0.35
    return Image.fromarray(np.dstack([np.clip(out, 0, 255), a[..., 3]]).astype(np.uint8), 'RGBA')


def do_mem():
    for n in SUBJ:
        soften_lines(Image.open(f'{D}/outfit_lib/cut4/{n}.png')).save(f'{OUT}/{SUBJ[n]}_mem.png'); soften_lines(Image.open(f'{D}/outfit_lib/cut4/{n}.png'), 0.8, 1.0).save(f'{OUT}/{SUBJ[n]}_mem2.png'); print('mềm', n)


def do_gen():
    import t89_outfit_v3 as T
    from comfy import gen, edit
    import t80_outfit as O
    for n, k in SUBJ.items():
        sid, pose, _ = n.split('__'); st = next(x for x in T.items() if x[0]['id'] == sid and x[1] == pose)[0]
        base = T.mk_prompt(st).replace('{P}', T.P.POSE[pose]); new = base + NEW
        old = Image.open(f'{D}/outfit_lib/styles7/{n}.png').convert('RGB')
        for sd in (21, 33):
            p = f'{OUT}/{k}_ve_{sd}.png'
            if not os.path.exists(p): gen(new, 768, 1152, sd).save(p); print('vẽ', k, sd, flush=True)
        p = f'{OUT}/{k}_sua.png'
        if not os.path.exists(p): edit(old, EDIT, 5).save(p); print('sửa', k, flush=True)
    print('DONE')


if __name__ == '__main__':
    a = sys.argv[1:] or ['gen']
    if 'mem' in a: do_mem()
    if 'gen' in a: do_mem(); do_gen()
