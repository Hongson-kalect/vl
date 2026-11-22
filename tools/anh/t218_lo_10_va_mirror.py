"""t218: lô 10 seed cho một tư thế (khung ngang/vuông, mặt trống) + hàm mirror ảnh; ghép bảng (gốc và lật ngang) cho nam và nữ.
Chạy: python t218_lo_10_va_mirror.py <tư_thế> <tag_prompt> <seed_đầu>   ví dụ: python t218_lo_10_va_mirror.py dao_tan_cong v1 91
Ra: pose/<tư_thế>_<tag>_<giới>_s<seed>.png, ..._mirror.png, so_sanh_<tư_thế>_<tag>_<giới>_mirror.jpg"""
import os, sys
from PIL import Image, ImageOps, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t214_tay_khong_l2 as T, t215_goc_dung_im_5seed as G, t217_pose_5seed as P


def mirror_anh(src, dst=None):
    """Lật ngang ảnh (đường dẫn hoặc PIL.Image). Có dst thì lưu. Trả về ảnh đã lật (tay trái <-> tay phải của nhân vật, hướng nhìn đổi)."""
    im = Image.open(src).convert('RGB') if isinstance(src, str) else src.convert('RGB'); out = ImageOps.mirror(im)
    if dst: out.save(dst)
    return out


def canvas_ref(b, tt, tag):
    if (tt, tag) not in P.SQ: return b
    px = b.load(); bg = tuple(sorted(px[x, y][c] for x, y in ((3, 3), (b.width - 4, 3), (3, b.height - 4), (b.width - 4, b.height - 4)))[1] for c in range(3)); CW, CH, fx = P.SQ[(tt, tag)]
    bs = b.resize((int(b.width * CH / b.height), CH), Image.LANCZOS); cv = Image.new('RGB', (CW, CH), bg); cv.paste(bs, (int(CW * fx - bs.width / 2), 0)); return cv


def main(tt, tag, s0):
    prompt = P.V2[(tt, tag)][2][5:]; seeds = list(range(s0, s0 + 10))
    for g in ('nam', 'nu'):
        b = canvas_ref(Image.open(f'{G.OUT}/trong_{g}_102.png').convert('RGB'), tt, tag); ims = []
        for sd in seeds:
            fn = f'{P.OUT}/{tt}_{tag}_{g}_s{sd}.png'
            im = Image.open(fn).convert('RGB') if os.path.exists(fn) else comfy.edit(b, prompt, seed=sd, steps=T.STEPS)
            im.save(fn); mirror_anh(im, f'{P.OUT}/{tt}_{tag}_{g}_s{sd}_mirror.png'); ims.append(im)
        w = 384; h = int(w * ims[0].height / ims[0].width); sh = Image.new('RGB', (5 * w, 4 * (h + 14)), (255, 255, 255)); d = ImageDraw.Draw(sh)
        for k, im in enumerate(ims):
            r = (k // 5) * 2; c = k % 5
            for j, (x, lb) in enumerate(((im, 'gốc'), (mirror_anh(im), 'mirror'))):
                y = (r + j) * (h + 14); sh.paste(x.resize((w, h)), (c * w, y + 14)); d.text((c * w + 3, y + 1), f'{g} s{seeds[k]} {lb}', fill=(0, 0, 0))
        out = f'{T.OUT}/so_sanh_{tt}_{tag}_{g}_mirror.jpg'; sh.save(out, quality=86); print(out)


if __name__ == '__main__': main(sys.argv[1], sys.argv[2], int(sys.argv[3]))
