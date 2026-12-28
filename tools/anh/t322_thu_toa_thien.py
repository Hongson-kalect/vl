"""Mẫu cho màn đột phá (U5): vẽ người chơi ngồi kiết già từ ảnh đứng. Chỉ để xem mẫu, chưa vào game.
python t322_thu_toa_thien.py <ảnh đứng.png> <thư mục ra>"""
import sys
from PIL import Image
import comfy

goc = Image.open(sys.argv[1]).convert('RGBA'); nen = Image.new('RGBA', goc.size, (255, 255, 255, 255)); nen.alpha_composite(goc)
vao = Image.new('RGB', (1024, 1024), (255, 255, 255)); h = 1000; vao.paste(nen.convert('RGB').resize((goc.width * h // goc.height, h), Image.LANCZOS), ((1024 - goc.width * h // goc.height) // 2, 12))
P = ('The same man, same face, beard, hair bun and clothes, now sitting cross legged in a lotus meditation pose on the ground, full body seen from the front, '
     'back straight, eyes closed, both hands resting in his lap forming a meditation seal, calm face. Hand painted wuxia manhua style, bold black ink outlines, '
     'flat warm colours. Flat solid pure white background, no paper texture, nothing else, no text.')
for s in (5, 17):
    comfy.edit(vao, P, seed=s).save(f'{sys.argv[2]}/toa_{s}.png')
