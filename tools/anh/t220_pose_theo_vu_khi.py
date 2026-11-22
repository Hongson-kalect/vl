"""t220: pose chiến đấu THEO LOẠI VŨ KHÍ (không theo kiểu trang phục), áo gốc xanh lam-lục + viền cam; sau khi chốt sẽ inpaint 17 kiểu trang phục lên.
Chốt nữ: kiếm 5e (t219), đao 6b, tay không 7c  -> chép vào chot_vu_khi/. Vẽ tiếp: nữ thương, dao găm, búa, cung, quạt; nam cả 8 loại. 5 seed a-e.
Chạy: python t220_pose_theo_vu_khi.py [sheet]    Ra: figure_lib/pose_vu_khi/<NN>_<loại>/<NN><a-e>_<giới>.png, bảng tong_<giới>.jpg, DANH-SACH.md, prompts.json"""
import os, sys, json, shutil
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t219_lo_chien_dau_17_kieu as T

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = HERE + '/figure_lib/pose_vu_khi'; os.makedirs(OUT, exist_ok=True)
CHOT = OUT + '/chot'; os.makedirs(CHOT, exist_ok=True)
PS = {r[0]: r[5] for r in T.S}
# (số, mã loại, tên, tư thế)
W = [
 (1, 'kiem', 'Kiếm', PS[5]),
 (2, 'dao', 'Đao', PS[6]),
 (3, 'tay_khong', 'Tay không', PS[7]),
 (4, 'thuong', 'Thương', PS[4]),
 (5, 'dao_gang', 'Dao găm', PS[11]),
 (6, 'bua', 'Búa', PS[13]),
 (7, 'cung', 'Cung', "side-on archer stance turned fully to the right with feet shoulder width apart and the body upright, the left arm extended straight forward at shoulder height with the fist closed, the right arm bent with the elbow raised high behind and the right fist pulled back to the cheek, the shoulders in line"),
 (8, 'quat', 'Quạt', "elegant three quarter stance, the right arm swept out to the side at waist height with the wrist flicked and the fingers pinched together, the left hand raised before the chest with the palm open, weight on the back foot"),
]
# (loại, giới) cần vẽ: nữ chỉ 4-8 (1-3 đã chốt), nam cả 8
JOBS = [(w, 'nu') for w in W if w[0] >= 4] + [(w, 'nam') for w in W]
LET = 'abcde'


def seeds(n, g): return [30000 + n * 100 + (50 if g == 'nam' else 0) + k for k in range(5)]
def prompt(w, g): return f"{T.HEAD}{'man' if g == 'nam' else 'woman'}, {w[3]}, {T.TAIL}"
def dr(w): return f'{OUT}/{w[0]:02d}_{w[1]}'


def ve(w, g):
    os.makedirs(dr(w), exist_ok=True)
    ref = Image.open(f'{T.GOC}/trong_{g}_102.png').convert('RGB'); p = prompt(w, g)
    for k, sd in enumerate(seeds(w[0], g)):
        fn = f'{dr(w)}/{w[0]:02d}{LET[k]}_{g}.png'
        if os.path.exists(fn): continue
        comfy.edit(ref, p, seed=sd, steps=T.STEPS).save(fn); print('ok', fn, flush=True)


def chot_nu():
    # kiếm 5e, đao 6b, tay không 7c (nữ) lấy từ lô t219
    for n_old, (w, k) in {5: (W[0], 'e'), 6: (W[1], 'b'), 7: (W[2], 'c')}.items():
        src = f'{T.OUT}/{n_old:02d}_{T.S[n_old - 1][1]}/{n_old:02d}{k}.png'
        if os.path.exists(src): shutil.copy(src, f'{CHOT}/{w[1]}_nu.png')


def sheet():
    CW, CH = 256, 384
    for g in ('nu', 'nam'):
        rows = [w for w in W if os.path.exists(f'{dr(w)}/{w[0]:02d}a_{g}.png')]
        for pg in range(0, len(rows), 3):
            part = rows[pg:pg + 3]; im = Image.new('RGB', (5 * CW, len(part) * (CH + 18)), (255, 255, 255)); d = ImageDraw.Draw(im)
            for j, w in enumerate(part):
                for k in range(5):
                    fn = f'{dr(w)}/{w[0]:02d}{LET[k]}_{g}.png'
                    if os.path.exists(fn): im.paste(Image.open(fn).resize((CW, CH)), (k * CW, j * (CH + 18) + 18))
                    d.text((k * CW + 4, j * (CH + 18) + 3), f'{w[0]:02d}{LET[k]} {w[1]} {g}', fill=(0, 0, 0))
            im.save(f'{OUT}/tong_{g}_{pg // 3 + 1}.jpg', quality=86)
    L = ['# Pose theo loại vũ khí (t220)', '', 'Tên `<số><a-e>_<giới>`. Nữ: kiếm 5e, đao 6b, tay không 7c đã chốt (`chot/`). Cần chọn: nữ 04-08, nam 01-08. Bảng `tong_nu_*.jpg`, `tong_nam_*.jpg`.', '', '| Số | Loại | Tư thế |', '|---|---|---|']
    L += [f'| {w[0]:02d} | {w[1]} ({w[2]}) | {w[3]} |' for w in W]
    open(OUT + '/DANH-SACH.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    json.dump([{'id': f'{w[0]:02d}{LET[k]}_{g}', 'loai': w[1], 'gioi': g, 'seed': seeds(w[0], g)[k], 'tham_chieu': f'trong_{g}_102', 'prompt': prompt(w, g)} for w, g in JOBS for k in range(5)],
              open(OUT + '/prompts.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    if sys.argv[1:] != ['sheet']:
        for w, g in JOBS: ve(w, g)
    chot_nu(); sheet(); print('xong', OUT)
