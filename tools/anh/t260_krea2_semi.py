# Krea 2 semi-real: thử prompt (và LoRA nếu truyền tên file). python t260_krea2_semi.py [lora.safetensors [strength]]
import os, sys
import comfy
from PIL import Image, ImageDraw, ImageFont
from t257_krea2_wf import krea
from t258_krea2_selfie import A, B, RA as CU

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'krea2_semi')
PROMPT = {
    'game': ('semi-realistic 2.5D game character illustration, soft smooth painterly shading with glossy highlights, delicate refined facial features, '
             'slightly large expressive eyes, fine detailed hair strands, porcelain skin with subtle blush, cinematic rim light, no visible rough brush strokes. '),
    'tranh': ('semi-realistic illustration by a professional concept artist, crisp thin line accents over smooth soft shading, anime-influenced face with '
              'realistic proportions, rich warm color grading, shallow depth of field, highly detailed fabric. '),
}


def ve(prompt, seed, lora=None, manh=0.8):
    g = krea(prompt, 896, 1216, seed)
    if lora:
        g['10'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['1', 0], 'lora_name': lora, 'strength_model': manh}}
        g['7']['inputs']['model'] = ['10', 0]
    return comfy.run(g, '9')


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    lora = sys.argv[1] if len(sys.argv) > 1 else None
    manh = float(sys.argv[2]) if len(sys.argv) > 2 else 0.8
    hau = '__' + lora.split('.')[0] if lora else ''
    cot = [('prompt cu', f'{CU}/semi')]
    for ma, style in PROMPT.items():
        for i, p in enumerate((A, B)):
            ve(style + p, 11 + i, lora, manh).save(f'{RA}/{ma}{hau}_{i + 1}.png')
            print(ma, i + 1, flush=True)
        cot.append((ma + hau, f'{RA}/{ma}{hau}'))
    W, H, T = 340, 461, 28
    bang = Image.new('RGB', (W * len(cot), T + H * 2), 'white')
    d = ImageDraw.Draw(bang)
    f = ImageFont.truetype('arial.ttf', 18)
    for x, (nhan, goc) in enumerate(cot):
        d.text((x * W + 8, 4), nhan, fill='black', font=f)
        for y in range(2):
            im = Image.open(f'{goc}_{y + 1}.png')
            im.thumbnail((W - 4, H - 4), Image.LANCZOS)
            bang.paste(im, (x * W + 2, T + y * H + 2))
    bang.save(f'{RA}/bang{hau}.jpg', quality=92)
