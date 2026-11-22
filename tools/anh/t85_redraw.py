"""Vẽ lại các trang phục bị vẽ toàn thân: khung vuông 768x768, từ dưới cằm (không đầu) tới GIỮA ĐÙI, giữ cổ. -> outfit_lib/styles2/<kiểu>__<pose>__nu.png
Chạy: python t85_redraw.py [kiểu__pose ...]"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t80_outfit as O
import t81_pose as P
import t83_style_pose as S
D = O.D; OUT = D + '/outfit_lib/styles2'; os.makedirs(OUT, exist_ok=True)
T2 = ('the clothed upper body of a slender young woman seen from the front, close-up crop: from just below the chin (NO head, NO face, NO hair, NO chin, only the neck) down to the middle of the thighs, '
      'the picture is cropped at mid-thigh so the lower legs, knees and feet are NOT visible, wearing {S}, {P}, '
      'the garment ends around mid-thigh in the picture, floating on blank paper, front view, no text, no calligraphy, no seal, no ink splatters')
REDO = ['ds1b__khoanh_tay', 'ds2b__tay_sau_lung', 'ds2b__cam_quan', 'ds3a__cam_quan', 'ds3a__chap_tay', 'ds3b__chap_tay', 'ds3b__tay_sau_lung', 'ds4a__tay_sau_lung', 'ds4a__cam_quan', 'ds4b__tay_chong_eo', 'ds4b__cam_quan']
if __name__ == '__main__':
    data = {k['id']: k for k in json.load(open(D + '/outfit_lib/trang-phuc-cay.json', encoding='utf-8'))['kieu']}
    for it in REDO:
        if len(sys.argv) > 1 and it not in sys.argv[1:]: continue
        sid, pose = it.split('__'); f = f'{OUT}/{sid}__{pose}__nu.png'
        if os.path.exists(f): continue
        gen(T2.replace('{S}', S.prompt_nu(data[sid]['prompt_en'])).replace('{P}', P.POSE[pose]) + O.STYLE, 768, 768, 9100 + len(sid) * 5 + len(pose) * 3 + ord(sid[-1])).save(f); print('OK', f, flush=True)
    print('done')
