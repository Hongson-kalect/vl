"""Thử prompt cố định khung: 'Mid-thigh up shot, cowboy shot, cropped at mid-thigh' + 'Headless framing, cropped from below the neck to mid-thigh'. -> outfit_lib/styles4/<kiểu>__<pose>__nu.png (768x1024)"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t80_outfit as O
import t81_pose as P
import t83_style_pose as S
D = O.D; OUT = D + '/outfit_lib/styles4'; os.makedirs(OUT, exist_ok=True)
FR = 'Mid-thigh up shot, cowboy shot, cropped at mid-thigh. Headless framing, cropped from below the neck to mid-thigh. '
T3 = FR + 'A slender young woman seen from the front, wearing {S}, {P}. Only the neck, shoulders, torso, arms and hips down to mid-thigh are visible; no head, no face, no hair, no chin; the legs below mid-thigh and the feet are not shown. An unnaturally long slender neck: the neck extends far above the shoulders and the picture is cropped high on the neck, so the chin and head are far outside the frame; no hair strands anywhere. All visible skin (neck, arms, hands, legs) is one flat pale warm-grey beige colour, hex #dfd9d2, like a mannequin. Plain blank paper background, no text, no seal, no ink splatters.'
TEST = ['ds3a__chap_tay', 'ds4a__tay_sau_lung', 'ds2b__cam_quan', 'ds4b__tay_chong_eo', 'ds1b__khoanh_tay', 'ds3b__chap_tay']
if __name__ == '__main__':
    data = {k['id']: k for k in json.load(open(D + '/outfit_lib/trang-phuc-cay.json', encoding='utf-8'))['kieu']}
    for it in TEST:
        sid, pose = it.split('__'); f = f'{OUT}/{sid}__{pose}__nu.png'
        if os.path.exists(f): continue
        gen(T3.replace('{S}', S.prompt_nu(data[sid]['prompt_en'])).replace('{P}', P.POSE[pose]) + O.STYLE, 768, 1024, 9300 + len(sid) * 5 + len(pose) * 3 + ord(sid[-1])).save(f); print('OK', f, flush=True)
