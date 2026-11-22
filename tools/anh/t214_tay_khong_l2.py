"""t214: bộ TAY KHÔNG, kiểu B mức L2 (loang vừa), 8 bước, nhân vật trẻ (đầu 20 tuổi: 'thiếu nam / thiếu nữ' nhưng đã là người lớn, chính sách 33: không trẻ em).
Chạy: python t214_tay_khong_l2.py thu          # thử 2 kiểu tóc x 2 giới, chỉ hình đứng
      python t214_tay_khong_l2.py bo <toc A|B>  # cả bộ 11 tư thế x 2 giới, tóc đã chọn
Ra figure_lib/hinh_dong_l2/tay_khong_<giới>_<tư thế>.png + so_sanh.jpg"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t206_ve_hinh_hanh_dong as V

OUT = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib/hinh_dong_l2'; os.makedirs(OUT, exist_ok=True); STEPS = 8; SEED = 52
L2 = "ink wash painting, soft ink bleeding gradients across the cloth, light pigment pooling in the fabric folds, visible brush strokes, "
KEY = ("the long robe is entirely one solid medium teal color, the sash belt, cuffs and collar trim are one solid saturated orange color, black boots, pale natural skin tone, "
       "the face has two small eyes with pure saturated red irises and black eyelash lines, closed mouth, solid flat magenta background #ff00ff, no shadow on the ground, no text, full body")
WHO = {'nam': 'a handsome young man in his early twenties, slender athletic build, youthful face', 'nu': 'a beautiful young woman in her early twenties, slender graceful figure, youthful delicate face'}
TOC = {'A': 'short cropped black hair close to the head like a cap, nothing behind the head',
       'B': 'black hair combed smoothly back from the forehead with a neat clean hairline and the hair gathered tight against the back of the skull, no bun, no ponytail, nothing hanging behind the head'}
POSE = {  # tư thế TAY KHÔNG, tả hình tay thay vì phủ định
    'dung_im': 'standing calmly in a ready martial stance, both hands loosely closed at the sides, facing three quarters to the right',
    'tan_cong': 'lunging forward in a long step with the front knee bent, body leaning forward, the right fist punching straight ahead at full arm length, the left fist pulled back to the waist',
    'phong_ngu': 'knees bent and leaning back slightly, both forearms crossed in front of the chest and lower face in a blocking guard, the red eyes clearly visible above the arms',
    'nga': 'knocked down lying flat on the ground on one side, limp, eyes closed',
    'bo_chay': 'running away in panic with the body leaning forward, long strides, both arms swinging, mouth closed',
    'dung': 'standing naturally and relaxed, both arms hanging at the sides, facing three quarters to the right',
    'di_1': 'walking forward, the right foot stepping ahead, left arm swinging forward, right arm swinging back',
    'di_2': 'walking forward, the left foot stepping ahead, right arm swinging forward, left arm swinging back',
    'noi_chuyen': 'standing and talking, one hand raised in a speaking gesture, the head tilted slightly',
    'lam_viec': 'bending forward slightly working with both hands together in front of the body at waist height',
    'trung_don': 'recoiling from a hit, the body jerked backward, one hand raised, a pained frown with the mouth closed',
}


def base(gioi, toc, tag=''):
    fn = f'{OUT}/{tag}tay_khong_{gioi}_dung_im.png'
    if os.path.exists(fn): return Image.open(fn).convert('RGB')
    pr = f"full body figure of {WHO[gioi]}, ancient Chinese wuxia character, {POSE['dung_im']}, {L2}{TOC[toc]}, {KEY}"
    im = comfy.gen(pr, 768, 1152, SEED, steps=STEPS); im.save(fn); return im


def ve_bo(toc):
    for g in ('nam', 'nu'):
        b = base(g, toc)
        for t, d in POSE.items():
            fn = f'{OUT}/tay_khong_{g}_{t}.png'
            if os.path.exists(fn) or t == 'dung_im': continue
            pr = (f"{d}. The exact same character from the reference image, same size, same face with red eyes, same hair, same teal robe and orange trim, same ink wash painting style, "
                  "solid flat magenta background #ff00ff, no shadow on the ground, no text, full body")
            comfy.edit(b, pr, seed=SEED + 1, steps=STEPS).save(fn); print(g, t, flush=True)
    H = 400; fs = [(g, t) for g in ('nam', 'nu') for t in POSE]; sh = Image.new('RGB', (11 * 267, 2 * (H + 14)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for k, (g, t) in enumerate(fs):
        p = f'{OUT}/tay_khong_{g}_{t}.png'; im = Image.open(p).convert('RGB').resize((267, H)); x = (k % 11) * 267; y = (k // 11) * (H + 14)
        sh.paste(im, (x, y + 14)); d.text((x + 3, y + 1), f'{g} {t}', fill=(0, 0, 0))
    sh.save(OUT + '/so_sanh.jpg', quality=88); print('->', OUT + '/so_sanh.jpg')


if __name__ == '__main__':
    if sys.argv[1] == 'thu':
        cells = []
        for t in 'AB':
            for g in ('nam', 'nu'):
                fn = f'{OUT}/thu_{t}_tay_khong_{g}_dung_im.png'
                if os.path.exists(fn): im = Image.open(fn).convert('RGB')
                else:
                    pr = f"full body figure of {WHO[g]}, ancient Chinese wuxia character, {POSE['dung_im']}, {L2}{TOC[t]}, {KEY}"; im = comfy.gen(pr, 768, 1152, SEED, steps=STEPS); im.save(fn)
                cells.append((f'{g} tóc {t}', im))
        sh = Image.new('RGB', (4 * 384, 576 + 14), (255, 255, 255)); d = ImageDraw.Draw(sh)
        for k, (lb, im) in enumerate(cells): sh.paste(im.resize((384, 576)), (k * 384, 14)); d.text((k * 384 + 3, 1), lb, fill=(0, 0, 0))
        sh.save(OUT + '/thu_toc.jpg', quality=88); print('->', OUT + '/thu_toc.jpg')
    else: ve_bo(sys.argv[2])
