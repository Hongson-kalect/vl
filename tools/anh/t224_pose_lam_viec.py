"""t224: POSE LÀM VIỆC theo kiểu trang phục (9 kiểu), mỗi ảnh 5 seed a-e. Nguồn = ảnh đứng im đã mặc đồ (figure_lib/dung_im/<kiểu>/dung_im_<giới>.png), đổi dáng bằng comfy.edit (trang phục giữ nguyên).
Chạy: python t224_pose_lam_viec.py thu            (thợ rèn nữ+nam, 5 seed)
      python t224_pose_lam_viec.py all [số kiểu...]  (lô; bỏ qua ảnh đã có)
Ra: figure_lib/lam_viec/<kiểu>/<NN><a-e>_<giới>.png, bảng <NN>_<kiểu>.jpg, tong_*.jpg, DANH-SACH.md, prompts.json   (NN = số kiểu trong DANH-SACH-14-KIEU.md)"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy
import t221_inpaint_trang_phuc as X

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = HERE + '/figure_lib/dung_im'; OUT = HERE + '/figure_lib/lam_viec'; os.makedirs(OUT, exist_ok=True)
NUM = {k: i for i, k in enumerate(X.STYLE, 1)}
LET = 'abcde'
POSE = {
 'tho_ren': ("standing at a heavy black iron anvil on a short wooden stump seen from the side, the right hand raising a large blacksmith hammer high above the shoulder, the left hand holding a glowing orange-hot metal bar on the anvil with iron tongs, knees bent, body leaning toward the anvil, a few small orange sparks flying, the anvil and the tools are part of the picture"),
 'thuong_gia': ("standing with a slight lean forward, both hands holding a wooden abacus with rows of beads in front of the belly, the fingers moving a bead, the head tilted down looking at it"),
 'van_nhan': ("standing with a slightly bowed head, the right hand holding a long thin calligraphy brush raised above a paper scroll held open in the left hand at chest height, as if writing"),
 'dan_thuong': ("bent forward at the waist with the knees slightly bent and one foot forward, both hands gripping the long wooden handle of a farming hoe and swinging the iron blade down into the ground, a small mound of earth in front"),
 'cung_nu': ("standing upright with a slightly bowed head, both hands holding a round wooden serving tray in front of the waist with a small teapot and two cups on it, the elbows close to the body, graceful and still"),
 'quan_lai': ("standing upright with a stern posture, both hands holding a long flat wooden official tablet upright at the chest with the elbows pushed forward, the feet together"),
 'hai_dao': ("walking forward with a slight lean, a large woven fishing net bag full of rolled net slung on the BACK with a rope strap crossing the chest, one hand gripping the strap at the chest, the other arm swinging, the net bag clearly visible behind the shoulders"),
 'doc_su': ("leaning slightly forward, the left hand holding a small stone mortar bowl at waist level, the right hand holding a stone pestle grinding inside it, a few small dried herbs on the ground, a small gourd hanging from the belt"),
 'khat_cai': ("a hunched and bowed posture with the knees slightly bent, the right hand holding a chipped begging bowl stretched forward, the left hand leaning on a crooked bamboo staff"),
}


def prompt(ma, g):
    return (f"The exact same {'man' if g == 'nam' else 'woman'} from the reference image, same clothing, same head covering, same colors, same blank featureless faceless face with no eyes no nose no mouth, same size and proportions, same ink wash style with thin black outlines, "
            f"but now at work: {POSE[ma]}. The tools and props named above are drawn clearly with thin black outlines in the same style, in natural colors. Perfectly uniform solid flat magenta background #ff00ff, zero floor, zero text, full body from head to feet.")


def seeds(ma, g): return [50000 + NUM[ma] * 100 + (7 if ma == 'hai_dao' else 0) + (50 if g == 'nam' else 0) + k for k in range(5)]


def ve(ma):
    d = f'{OUT}/{ma}'; os.makedirs(d, exist_ok=True)
    for g in ('nu', 'nam'):
        ref = Image.open(f'{SRC}/{ma}/dung_im_{g}.png').convert('RGB'); p = prompt(ma, g)
        for k, sd in enumerate(seeds(ma, g)):
            fn = f'{d}/{NUM[ma]:02d}{LET[k]}_{g}.png'
            if os.path.exists(fn): continue
            comfy.edit(ref, p, seed=sd, steps=8).save(fn); print('ok', fn, flush=True)
    sheet(ma)


def sheet(ma):
    W, H = 256, 384; sh = Image.new('RGB', (5 * W, 2 * (H + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for r, g in enumerate(('nu', 'nam')):
        for k in range(5):
            fn = f'{OUT}/{ma}/{NUM[ma]:02d}{LET[k]}_{g}.png'
            if os.path.exists(fn): sh.paste(Image.open(fn).resize((W, H)), (k * W, r * (H + 16) + 16))
            d.text((k * W + 3, r * (H + 16) + 2), f'{NUM[ma]:02d}{LET[k]} {ma} {g}', fill=(0, 0, 0))
    sh.save(f'{OUT}/{NUM[ma]:02d}_{ma}.jpg', quality=88)


def docs():
    L = ['# Pose làm việc (t224)', '', 'Tên ảnh `<số kiểu><a-e>_<giới>` (vd 10c_nam = thợ rèn nam, ảnh c). Chọn 1 ảnh mỗi (kiểu, giới). Bảng: `<NN>_<kiểu>.jpg`.', '', '| Số | Kiểu | Dáng làm việc |', '|---|---|---|']
    L += [f'| {NUM[k]:02d} | {k} | {v} |' for k, v in sorted(POSE.items(), key=lambda kv: NUM[kv[0]])]
    open(OUT + '/DANH-SACH.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    json.dump([{'id': f'{NUM[k]:02d}{LET[i]}_{g}', 'kieu': k, 'gioi': g, 'seed': seeds(k, g)[i], 'tham_chieu': f'dung_im/{k}/dung_im_{g}.png', 'prompt': prompt(k, g)} for k in POSE for g in ('nu', 'nam') for i in range(5)],
              open(OUT + '/prompts.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['thu']: ve('tho_ren')
    else:
        want = [int(x) for x in a[1:]]
        for k in sorted(POSE, key=lambda k: NUM[k]):
            if not want or NUM[k] in want: ve(k)
    docs()
