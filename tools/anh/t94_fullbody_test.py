"""Thử vẽ TOÀN THÂN (không cắt, không đầu, cổ dài, nền magenta) cho Dân thường để xem form/ tỉ lệ có ổn định không -> outfit_lib/full/<kiểu>__<pose>__nu.png (768x1344) + đo tỉ lệ."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t80_outfit as O
import t81_pose as P
import t83_style_pose as S
import t89_outfit_v3 as V
D = O.D; OUT = D + '/outfit_lib/full'; os.makedirs(OUT, exist_ok=True)
FR = 'Full body shot, the whole figure from the neck down to the feet, standing, feet visible and complete. Headless framing, cropped just below the chin so there is no head. '
T = V.T5.replace(V.FR, FR).replace('Only the neck, shoulders, torso, arms, hips and thighs down to the knees are visible; no head, no face, no hair, no chin; the lower legs and the feet are not shown.', 'The whole body is visible from the neck to the feet, including legs and shoes; no head, no face, no hair, no chin.')
if __name__ == '__main__':
    data = {k['id']: k for k in json.load(open(D + '/outfit_lib/trang-phuc-cay.json', encoding='utf-8'))['kieu']}
    for sid in ('ds1a', 'ds1b'):
        for p in data[sid]['poses']:
            f = f'{OUT}/{sid}__{p}__nu.png'
            if os.path.exists(f): continue
            gen(T.replace('{S}', S.prompt_nu(data[sid]['prompt_en'])).replace('{P}', P.POSE[p]) + V.STYLE_CK, 768, 1344, 9700 + len(sid) * 5 + len(p) * 3 + ord(sid[-1])).save(f); print('OK', f, flush=True)
