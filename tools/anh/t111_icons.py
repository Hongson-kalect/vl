"""Vẽ icon mực tàu cho các nút HUD của game (6 icon x 3 seed) -> game/art/icon_gen/<tên>_<seed>.png (512x512, nền giấy). Chọn bản đẹp -> game/art/icon/<tên>.png (t111_icons.py pick). Chạy: python t111_icons.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
OUT = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../game/art/icon_gen'); os.makedirs(OUT, exist_ok=True)
STYLE = ("A single simple icon in Chinese ink wash painting style, bold black ink brush strokes with a little grey wash and one small red accent, centered with generous empty margin, "
         "plain pale cream paper background, flat and clean, no text, no calligraphy, no border, no frame, no seal stamp, no signature. ")
ICONS = {
 'hanh_dong': 'Subject: two crossed ancient Chinese swords (jian) forming an X.',
 'nguoi': 'Subject: two standing wuxia people side by side seen from the front, simple robes, small round heads, no faces.',
 'ho_so': 'Subject: a hanging portrait scroll showing a simple bust silhouette of a person, with a small round jade seal beside it.',
 'so_thien_co': 'Subject: an open ancient Chinese thread-bound book with a yin-yang taiji symbol on the page.',
 'mo_phong': 'Subject: a round ancient bronze mirror with a faint mountain landscape reflected in it, on a small stand.',
 'menu': 'Subject: a bundle of rolled bamboo slips tied with a cord.',
}
if __name__ == '__main__':
    for k, v in ICONS.items():
        for sd in (3, 7, 12):
            p = f'{OUT}/{k}_{sd}.png'
            if os.path.exists(p): continue
            gen(STYLE + v, 512, 512, sd).save(p); print('ok', k, sd, flush=True)
    print('DONE')
