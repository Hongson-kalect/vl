"""Sinh trang chỉnh trọng tâm chi tiết: adult/tool/chinh_trong_tam.html (+ assets).
Mỗi chi tiết (cặp mắt, mũi, miệng) của mỗi mặt nguồn có 1 điểm neo (chữ thập xanh) kéo được; nó luôn đặt khít vào chữ thập đỏ (vị trí đích trên khuôn mặt).
Chạy: python t17_tool.py"""
import os, sys, json, shutil
from PIL import Image
sys.argv = [sys.argv[0]]
import t15_landmark as T15
import t14_pair as T14
import t12_anchor as T12
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); TOOL = os.path.join(A, 'tool'); AS = os.path.join(TOOL, 'assets')
os.makedirs(AS, exist_ok=True)
NAMES = T15.NAMES; LM = T15.LM; LAY = T15.LAY; LMK = T15.LMK; J = T15.J; P14 = T14.P
shutil.copy(os.path.join(A, 'faceless3.png'), os.path.join(AS, 'face.png'))
man = dict(sources=NAMES, head_w=J['head_w'], face_size=[768, 1024], slots=dict(eyes=[386.5, 240.5], nose=J['nose_tip'], mouth=J['mouth_mid']), items={})
for n in NAMES:
    m = LM[n]; k = LMK[n]; f = J['head_w'] / m['head_w']; ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; nx, ny = k['nose_tip']; mx, my = k['mouth_mid']
    boxes = dict(eyes=T14.pair_window(n), nose=(int(nx - 56), int(ey - 8), int(nx + 56), int(ny + 44)), mouth=(int(mx - 62), int(my - 34), int(mx + 62), int(my + 40)))
    anchors = dict(eyes=[m['cx'], ey], nose=[nx, ny], mouth=[mx, my])        # mặc định: giữa hai lòng đen (trên trục giữa), chóp mũi, trung điểm khoé môi
    it = dict(f=round(f, 4), axis=None, parts={})
    for p, key in (('eyes', 'eyes'), ('nose', 'nose'), ('mouth', 'mouth')):
        b = boxes[p]
        for kind, lay in (('core', LAY[n][p + '_core']), ('shade', LAY[n][p + '_shade'])):
            lay.crop(b).save(os.path.join(AS, f'{n}_{p}_{kind}.png'))
        it['parts'][p] = dict(w=b[2] - b[0], h=b[3] - b[1], anchor=[round(anchors[p][0] - b[0], 1), round(anchors[p][1] - b[1], 1)], origin=[b[0], b[1]])
    it['axis'] = round(m['cx'] - boxes['eyes'][0], 1)      # trục giữa mặt trong toạ độ cặp mắt (để giãn mắt đối xứng)
    man['items'][n] = it
json.dump(man, open(os.path.join(TOOL, 'manifest.json'), 'w'), indent=1)
HTML = open(os.path.join(D, 'chinh_trong_tam.template.html'), encoding='utf8').read().replace('/*MANIFEST*/null', json.dumps(man))
open(os.path.join(TOOL, 'chinh_trong_tam.html'), 'w', encoding='utf8').write(HTML); print('ok', len(man['items']))
