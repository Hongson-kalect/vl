"""Đếm mẫu trong part_lib bị cắt bởi mép mặt theo cổng mới của pcut (chỉ đếm, không xoá). Dùng: python t34_clipcheck.py [--list]"""
import sys, os, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import pcut
D = os.path.dirname(os.path.abspath(__file__)); S = json.load(open(D + '/base_pick/slots.json')); P = D + '/part_lib'
for part in ('eyes', 'brows'):
    ok = bad = other = 0; bads = []
    for pj in sorted(glob.glob(f'{P}/*__{part}_*/info.json')):
        info = json.load(open(pj, encoding='utf8')); n = os.path.dirname(pj)
        orig = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB')).astype(float); inp = np.asarray(Image.open(n + '/raw.png').convert('RGB')).astype(float)
        res, why = pcut.cut(part, orig, inp, info['inpaint_box'], S[info['face']])
        if res: ok += 1
        elif 'mép mặt' in why: bad += 1; bads.append(os.path.basename(n))
        else: other += 1
    print(part, 'qua', ok, '| cụt do mép mặt', bad, '| lỗi khác', other)
    if '--list' in sys.argv: print(bads)
