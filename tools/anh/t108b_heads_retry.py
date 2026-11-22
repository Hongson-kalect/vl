"""Vẽ lại mặt base bị lộ mắt/mũi/miệng/nếp nhăn/má hồng (lão, vài mặt trẻ em): prompt chặn mạnh + seed khác -> head_lib2/. Chạy: python t108b_heads_retry.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t108_heads as H
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/head_lib2'; os.makedirs(OUT, exist_ok=True)
BLANK = ('ABSOLUTELY BLANK smooth face: the face is one single flat smooth skin-coloured shape with NO eyes, NO eyebrows, NO nose, NO nostrils, NO mouth, NO lips, NO wrinkles, NO lines, NO folds, NO blush and NO shading features on the face; '
         'the face area is completely empty like a blank mannequin mask. ')
JOBS = {'lao_nam': ['tron', 'dai', 'vuong', 'day'], 'lao_nu': ['tron', 'dai', 'vuong', 'day']}
SEEDS = [5, 11]
for t, shs in JOBS.items():
    for sh in shs:
        for sd in SEEDS:
            p = f'{OUT}/{t}_{sh}_s{sd}.png'
            if os.path.exists(p): continue
            gen(BLANK + H.TYPES[t][1] + '\n\n' + H.STYLE + H.SHAPES[sh] + '. ' + BLANK, 768, 1024, sd).save(p); print('ok', t, sh, sd, flush=True)
print('DONE')
