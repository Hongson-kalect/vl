# -*- coding: utf-8 -*-
"""t160: sinh vài trang phục ẨN THÂN (che kín, mũ trùm toàn bộ, không lộ mặt/tóc) -> outfit_lib/an_than/*.png. KHÔNG nạp DB.
Ảnh là bán thân hoàn chỉnh (có cả đầu trùm), dùng THAY chân dung khi có tag an_than.  python t160_an_than.py"""
import os, sys, zlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
OUT = os.path.dirname(os.path.abspath(__file__)) + '/outfit_lib/an_than'; os.makedirs(OUT, exist_ok=True)
STYLE = ("\n\nstyle: hand-painted wuxia illustration with bold decisive dark ink brush outlines and dry brush strokes, colours painted in full, soft watercolour shading in the folds, "
         "the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure, no text, no calligraphy, no seal")
BASE = "Half-body portrait from the waist up of an ancient Chinese wuxia figure standing in a relaxed pose, facing the viewer, whose ENTIRE head is completely covered: no face, no skin, no eyes, no hair visible anywhere. "
KIEU = {
 'ao_choang_trum': "A long dark charcoal-grey travelling cloak with a deep full hood pulled forward that hides the whole face in shadow, the opening of the hood is filled with a plain dark cloth veil, wide loose sleeves, a dark sash.",
 'hac_y_bit_kin': "A close-fitting all-black night outfit with a black cloth hood wrapping the whole head and a black cloth mask wrapping the entire face including the eyes covered by a thin dark gauze, only black cloth visible, leather wrist guards, a dark sash.",
 'mu_roi_choang_toi': "A woven bamboo conical hat with a long hanging black gauze curtain that covers the whole head and neck down to the shoulders so nothing of the face is visible, over a dark brown hooded straw-fibre rain cape with a closed collar.",
}
GIOI = {'nam': "The figure has a lean masculine build with broad shoulders.", 'nu': "The figure has a slim feminine build with narrow shoulders."}
for k, v in KIEU.items():
    for g, gt in GIOI.items():
        f = f'{OUT}/{k}__{g}.png'
        if os.path.exists(f): continue
        gen(BASE + gt + ' ' + v + STYLE, 768, 1152, zlib.crc32(f.encode()) % 100000).save(f); print('OK', f, flush=True)
