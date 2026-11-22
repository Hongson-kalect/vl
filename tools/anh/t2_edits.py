"""Sinh các biến thể bộ phận bằng cách sửa mặt gốc (FLUX.2 klein edit). Lưu ảnh thô vào out/raw/."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import edit
from PIL import Image
D = os.path.dirname(__file__); OUT = os.environ.get('OUT', 'out'); raw = os.path.join(D, OUT, 'raw'); os.makedirs(raw, exist_ok=True)
base = Image.open(os.path.join(D, OUT, 'base_src.png')).convert('RGB'); base.save(os.path.join(raw, 'base.png'))
KEEP = 'Keep the exact same face, head shape, pose, body, white undergarment, ink wash painting style, brush texture, pale paper background and framing. Change ONLY this: '
SPECS = {
 'eyes_phuong': 'make the eyes long, narrow and upturned at the outer corners (phoenix eyes), elegant',
 'eyes_tron': 'make the eyes large, round and bright and innocent',
 'eyes_cuoi': 'make the eyes closed in a happy smile, curved crescent shapes',
 'eyes_buon': 'make the eyes sad, drooping, slightly teary and downcast',
 'brows_liu': 'draw thin, softly curved willow-leaf eyebrows',
 'brows_kiem': 'draw thick, straight, sharp sword-shaped eyebrows slanting upward at the ends',
 'brows_nhat': 'draw very faint short pale eyebrows',
 'mouth_cuoi': 'make her smile gently with lips slightly parted',
 'mouth_mim': 'make her lips pressed firmly together in a serious thin line',
 'mouth_he': 'make her mouth slightly open as if surprised',
 'mouth_buon': 'make the corners of her mouth turn down in sadness',
 'hair_bui': 'give her black ink-brush hair, painted with wet ink strokes, in a high round bun on top of her head with a few loose strands by the face',
 'hair_ngua': 'give her black ink-brush hair, painted with wet ink strokes, in a long high ponytail flowing behind her, with straight bangs',
 'hair_xoa': 'give her long straight black hair worn loose, falling behind her shoulders, with a center parting',
 'hair_doi': 'give her black ink-brush hair, painted with wet ink strokes, in two round buns on both sides of her head with side bangs',
 'hair_tet': 'give her black ink-brush hair, painted with wet ink strokes, in a single long braid over one shoulder with wispy bangs',
 'cloth_xanh': 'replace the white undergarment with (in ink wash painting style with visible brush strokes and watercolor bleeding) a pale green hanfu robe with crossed collar and a sash belt',
 'cloth_do': 'replace the white undergarment with (in ink wash painting style with visible brush strokes and watercolor bleeding) a red and black martial arts outfit with a high collar and black belt',
 'cloth_nau': 'replace the white undergarment with (in ink wash painting style with visible brush strokes and watercolor bleeding) a plain brown rough cotton peasant tunic with patches',
 'cloth_tim': 'replace the white undergarment with (in ink wash painting style with visible brush strokes and watercolor bleeding) a purple silk robe with gold embroidery and wide sleeves',
 'head_bitran': 'add a dark blue cloth headband tied across her forehead',
}
only = sys.argv[1:]
for k, p in SPECS.items():
    if only and not any(o in k for o in only): continue
    edit(base, KEEP + p, 7).save(os.path.join(raw, k + '.png')); print(k, flush=True)
