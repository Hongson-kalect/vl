"""Vẽ Dân sinh: mỗi kiểu (trang-phuc-cay.json) 2 pose, thiếu nữ trước, ComfyUI -> outfit_lib/styles/<kiểu>__<pose>__nu.png (768x1024, từ đùi lên cổ, không đầu).
Ghi luôn 2 pose đã chọn vào poses[] của kiểu trong JSON. Chạy: python t83_style_pose.py [kiểu ...]"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t80_outfit as O
import t81_pose as P
D = O.D; OUT = D + '/outfit_lib/styles'; os.makedirs(OUT, exist_ok=True); JS = D + '/outfit_lib/trang-phuc-cay.json'
POSEMAP = {'ds1a': ['tay_chong_eo', 'khoanh_tay'], 'ds1b': ['khoanh_tay', 'hai_tay_chong_eo'], 'ds2a': ['tay_sau_lung', 'chap_tay'], 'ds2b': ['tay_sau_lung', 'cam_quan'],
           'ds3a': ['cam_quan', 'chap_tay'], 'ds3b': ['chap_tay', 'tay_sau_lung'], 'ds4a': ['tay_sau_lung', 'cam_quan'], 'ds4b': ['tay_chong_eo', 'cam_quan']}
NU = {'a noble youth': 'a noble young lady', 'a young scholar': 'a young female scholar', 'a prosperous merchant': 'a young female shop owner', 'a wealthy landlord or matron': 'a wealthy lady',
      'a craftsman': 'a young craftswoman', 'a dancer or musician': 'a young dancer'}
def prompt_nu(p):
    for a, b in NU.items(): p = p.replace(a, b)
    return p
if __name__ == '__main__':
    data = json.load(open(JS, encoding='utf-8'))
    for k in data['kieu']:
        k['poses'] = POSEMAP.get(k['id'], k['poses'])
    json.dump(data, open(JS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    only = sys.argv[1:]
    for k in data['kieu']:
        if only and k['id'] not in only: continue
        for p in k['poses']:
            f = f'{OUT}/{k["id"]}__{p}__nu.png'
            if os.path.exists(f): continue
            gen(P.T.replace('{S}', prompt_nu(k['prompt_en'])).replace('{P}', P.POSE[p]) + O.STYLE, 768, 1024, 8100 + len(k['id']) * 7 + len(p) * 11 + ord(k['id'][-1])).save(f); print('OK', f, flush=True)
    print('done')
