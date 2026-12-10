"""Vẽ biến thể góc xoay (bàn tay xoè / mu bàn tay / bàn tay dao, mặt 3/4) từ mat_truoc / mat_sau bằng ComfyUI (FLUX klein edit).
Chạy: python tools/thu/xuong2n_bien_the.py <ten,ten> <seed,seed>   — ra tools/thu/bien_the/<ten>_<seed>.png (nền trắng)"""
import sys, os
sys.path.insert(0, 'tools/anh'); import comfy
from PIL import Image
GIU = " Keep exactly the same man: same face, black topknot hair, grey-blue short-sleeve robe, red sash, brown leather bracers, grey trousers, black boots, same clean line art, same size and scale. Full body, arms stretched straight out sideways in a T-pose, plain flat white background, no shadow."
D = {
 'chuong': ('mat_truoc', "Both hands are open flat palms facing the viewer, fingers together and straight, thumbs tucked against the index finger, instead of fists."),
 'mu': ('mat_truoc', "Both hands are open, showing the BACK of the hands to the viewer, fingers together and straight, instead of fists."),
 'dao': ('mat_truoc', "Both hands are held as flat knife-edge blades seen from the thumb side: fingers together and straight, thumb up, instead of fists."),
 'ba_phan': ('mat_truoc', "He is turned about 45 degrees to his left in a three-quarter view, face and chest turned three-quarters toward the viewer, fists kept."),
 'ba_phan_sau': ('mat_sau', "He is turned about 45 degrees in a three-quarter rear view, back and the side of his face visible, fists kept."),
}
for ten in sys.argv[1].split(','):
    src, mo = D[ten]
    im = Image.open(f'thu_tran_3d/xuong2n/{src}.png').convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im)
    bg = bg.convert('RGB'); w, h = bg.size; bg = bg.resize((w // 16 * 16, h // 16 * 16))
    for sd in (int(x) for x in sys.argv[2].split(',')):
        comfy.edit(bg, mo + GIU, seed=sd).convert('RGB').save(f'tools/thu/bien_the/{ten}_{sd}.png'); print(ten, sd, flush=True)
