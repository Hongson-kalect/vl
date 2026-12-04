"""Vẽ loạt dáng bằng ComfyUI (FLUX klein edit) từ một ảnh gốc, để so với dựng xương (the_gioi/108 §4).
   Ảnh gốc: thu_tran_3d/hinh/loat/goc.png (một khung của bộ xương trên nền hồng).
   Chạy: python tools/thu/ve_loat.py <thư_mục_ra> [dáng,dáng] [seed,seed]  — không nêu dáng thì vẽ đúng bộ đã chọn."""
import sys, os
sys.path.insert(0, 'tools/anh'); import comfy
from PIL import Image

GIU = (" Keep exactly the same man: same face, short black hair, teal long robe with orange collar, cuffs and sash, black boots, same clean line art style, same size and scale. "
       "Side view facing right. Plain flat solid magenta background, full body visible, no shadow, no other objects.")
KIEM = "He holds the same single straight double-edged jian sword (blade perfectly straight, not curved) with gold crossguard in his right hand. "
D = {
 'di1': "He is walking to the right, mid stride: front foot forward heel touching the ground, back foot behind pushing off, legs wide apart, robe hem swinging.",
 'di2': "He takes a small walking step: both boots close together directly under the middle of his body, one boot lifted slightly off the ground, robe hanging straight down and narrow.",
 'di3': "He is walking to the right, mid stride with the other leg forward, legs wide apart, robe hem swinging the other way.",
 'di4': "He is walking to the right: feet close together, the rear boot just leaving the ground on tiptoe, robe hanging almost straight.",
 'lay_da': "He winds up a heavy slash: sword raised high above and behind his head with the right hand, body leaning back, weight on the back leg.",
 'chem': "He slashes forward powerfully: deep lunge to the right, right arm fully extended forward, sword blade horizontal pointing right, robe flaring behind.",
 'thu_don': "Follow through after a slash: low lunge, sword swung down low in front of him, blade pointing down to the right.",
 'do': "Defensive block: he crouches with knees bent, right fist raised in front of his chin, the sword blade standing completely vertical, tip pointing straight up to the sky, in front of his face.",
 'trung': "He is hit in the chest and recoils: upper body and head bent backward, grimacing, front foot lifting. His right hand still firmly grips the sword and the whole long straight blade is clearly visible, pointing forward and down to the right. His left arm flails behind.",
 'nga': "He is falling onto his back: his head and shoulders are on the left side and low, his feet on the right side kicked up in the air, face looking up at the sky, body tilted 45 degrees. The long straight sword has flown out of his hand and spins in the air above him, whole blade visible.",
 'nam': "He lies flat on his back on the ground, head to the left and feet to the right, eyes closed, defeated, the sword lying on the ground beside him.",
}
D['nga1'] = "He is falling backward to the left, body tilted 45 degrees, feet leaving the ground, arms flailing, the sword slipping out of his hand."
D['nga2'] = D.pop('nga')
CHON = {'di1': 88, 'di2': 5, 'di3': 5, 'di4': 27, 'lay_da': 5, 'chem': 27, 'thu_don': 27, 'do': 5, 'trung': 27, 'nga1': 27, 'nga2': 5, 'nam': 5}
ra = sys.argv[1]; os.makedirs(ra, exist_ok=True)
base = Image.open('thu_tran_3d/hinh/loat/goc.png').convert('RGB')
for ten in (sys.argv[2].split(',') if len(sys.argv) > 2 else CHON):
    kiem = '' if ten.startswith('na') or ten.startswith('ng') else KIEM
    for sd in ([int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [CHON.get(ten, 27)]):
        comfy.edit(base, ('' if ten == 'nga1' else kiem) + D[ten] + GIU, seed=sd).convert('RGB').save(f'{ra}/{ten}_{sd}.png'); print(ten, sd, flush=True)
