"""t213: thử prompt Gemini (wuxia_flux_klein_4b_queue.jsonl) trên ComfyUI hiện có: (G) đúng nguyên văn; (P) cùng ý nhưng đưa TƯ THẾ lên đầu và bỏ lặp. Ra figure_lib/thu_hanh_dong/thu_gemini.jpg"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t206_ve_hinh_hanh_dong as V, t203_thu_mau_khoa as K
Q = {q['id']: q for q in (json.loads(l) for l in open(r'C:\Users\mouse\Downloads\wuxia_flux_klein_4b_queue.jsonl', encoding='utf8'))}
OUT = K.OUT
IDS = ['HD.kiem.nam.tan_cong', 'HD.kiem.nam.phong_ngu', 'HD.cung.nam.tan_cong', 'HD.chuy_thu.nam.phong_ngu']
base_id = 'HD.kiem.nam.dung_im'
def pose_first(q):
    t = q['prompt']; tail = t.split('zero text, zero border.')[-1] if 'zero border' in t else t.split('zero text,')[-1]
    return tail.strip(' ,.') + '. The exact same character from the reference image, same size, same face with red eyes, same flat teal robe and orange trim, ink wash style, solid flat magenta background #ff00ff, no shadow.'
def one(raw): return V.tach_nen(raw)
if __name__ == '__main__':
    fn = OUT + '/tg_base.png'
    if os.path.exists(fn): base = Image.open(fn).convert('RGB')
    else: base = comfy.gen(Q[base_id]['prompt'], 768, 1152, Q[base_id]['seed']); base.save(fn)
    cells = [('Gemini: đứng im (tay không, cầm vô hình)', base)]
    for i in IDS:
        q = Q[i]
        if q['tham_chieu'] != base_id and i != 'HD.kiem.nam.tan_cong': pass
        for tag, pr in (('G nguyên văn', q['prompt']), ('P tư thế lên đầu', pose_first(q))):
            f2 = f'{OUT}/tg_{i}_{tag[0]}.png'
            r = Image.open(f2).convert('RGB') if os.path.exists(f2) else comfy.edit(base, pr, seed=q['seed']); r.save(f2); cells.append((f'{i.split(".",1)[1]} {tag}', r))
    H = 480; sh = Image.new('RGB', (len(cells) * 320, H + 16), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for k, (lb, im) in enumerate(cells): sh.paste(im.resize((320, H)), (k * 320, 16)); d.text((k * 320 + 3, 2), lb[:44], fill=(0, 0, 0))
    sh.save(OUT + '/thu_gemini.jpg', quality=88); print('->', OUT + '/thu_gemini.jpg', len(cells))
