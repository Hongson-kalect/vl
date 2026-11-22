"""Bản 2: sinh biến thể từ mặt gốc kiểu thủy mặc đậm. Chạy: OUT=out5 python t2b_edits.py [lọc tên]"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import edit
from PIL import Image
D = os.path.dirname(__file__); OUT = os.environ.get('OUT', 'out5'); raw = os.path.join(D, OUT, 'raw'); os.makedirs(raw, exist_ok=True)
base = Image.open(os.path.join(D, OUT, 'base_src.png')).convert('RGB'); base.save(os.path.join(raw, 'base.png'))
ST = 'bold black ink brush outlines, dry brush strokes, grey ink wash shading, ink wash painting style on pale paper'
KEEP = f'Keep the exact same face, head shape, framing, {ST} and plain pale paper background. '
FACE = KEEP + 'Keep the body, pose and chest wrap the same. Change ONLY this: '
POSE = KEEP + 'Keep the head, face, neck and expression exactly the same, still looking straight at the viewer. Redraw the clothing and body below the neck as follows, letting the arms and pose suit the outfit naturally: '
SPECS = {
 'eyes_phuong': FACE + 'make the eyes long, narrow and upturned at the outer corners (phoenix eyes), elegant, black ink',
 'eyes_tron': FACE + 'make the eyes slightly larger and rounder with a soft bright gentle gaze, normal sized pupils, innocent',
 'eyes_cuoi': FACE + 'make BOTH eyes closed in a happy smile, curved crescent shapes drawn with black ink',
 'eyes_buon': FACE + 'make the eyes sad, drooping and downcast, slightly teary',
 'brows_liu': FACE + 'draw thin, softly curved willow-leaf eyebrows in black ink',
 'brows_kiem': FACE + 'draw moderately thick, straight sword-shaped eyebrows in black ink, slightly slanting upward at the outer ends, staying within the natural brow area',
 'brows_nhat': FACE + 'draw very faint short pale eyebrows',
 'mouth_cuoi': FACE + 'make her smile gently with lips slightly parted',
 'mouth_mim': FACE + 'make her lips pressed firmly together in a serious thin line',
 'mouth_he': FACE + 'make her mouth slightly open as if surprised',
 'mouth_buon': FACE + 'make the corners of her mouth turn down in sadness',
 'hair_bui': FACE + 'give her black hair painted with bold wet black ink strokes, in a high round bun on top of her head with a few loose strands by the face',
 'hair_ngua': FACE + 'give her black hair painted with bold wet black ink strokes, in a long high ponytail flowing behind her, with straight bangs',
 'hair_xoa': FACE + 'give her long straight black hair painted with bold wet black ink strokes, worn loose and falling behind her shoulders, with a center parting',
 'hair_doi': FACE + 'give her black hair painted with bold wet black ink strokes, in two round buns on both sides of her head with side bangs',
 'hair_tet': FACE + 'give her black hair painted with bold wet black ink strokes, in a single long braid over one shoulder with wispy bangs',
 'cloth_xanh': POSE + 'a pale green hanfu robe with crossed collar and a sash belt, hands clasped gracefully in front of the waist',
 'cloth_do': POSE + 'a red and black martial arts outfit with a high collar and black belt, one hand resting on a sword hilt at the waist, other hand on the hip',
 'cloth_nau': POSE + 'a plain brown rough cotton peasant tunic with patches, arms hanging relaxed at the sides',
 'cloth_tim': POSE + 'a purple silk robe with gold embroidery and wide sleeves, hands hidden inside the wide sleeves held in front',
 'head_bitran': FACE + 'add a dark blue cloth headband tied across her forehead',
}
only = sys.argv[1:]
for k, p in SPECS.items():
    if only and not any(o in k for o in only): continue
    edit(base, p, 7).save(os.path.join(raw, k + '.png')); print(k, flush=True)
