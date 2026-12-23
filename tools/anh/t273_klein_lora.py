# LoRA cho FLUX.2 klein 4B: kleinreal, da RunningHub, consistence-edit (idol K-pop, cùng prompt/seed t267) và sprite sheet (vũ khí).
import ast, os, sys, time
from PIL import Image
import comfy
from t269_hires_giu_mat import BAI, bang

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
RA = os.path.join(R, 'klein_lora')


def klein_lora(prompt, w, h, seed, lora=None, luc=1.0, ref=None):
    g = comfy._base(prompt, w, h, seed, ref=ref)
    g['13']['inputs']['filename_prefix'] = 'thanhha/klein_lora'
    if lora:
        g['30'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': ['1', 0], 'lora_name': lora, 'strength_model': luc}}
        g['5']['inputs']['model'] = ['30', 0]
    return g


def ve(g, ten):
    t = time.time()
    comfy.run(g, '13').save(f'{RA}/{ten}.png')
    print(ten, round(time.time() - t, 1), flush=True)


def idol():
    for ma, w, h, seed, p in BAI:
        ve(klein_lora(p, w, h, seed), f'{ma}_goc')
        ve(klein_lora(p, w, h, seed, 'klein4b_kleinreal.safetensors'), f'{ma}_real')
        ve(klein_lora('helen, ' + p, w, h, seed, 'klein4b_rh_skin.safetensors'), f'{ma}_da')
        ten = comfy.upload(Image.open(f'{RA}/{ma}_goc.png').convert('RGB'), f'thanhha_kl_{ma}.png')
        yc = ('transform the image to realistic photograph. add realistic details to the corrupted image. '
              'restore high frequence details from the corrupted image.')
        ve(klein_lora(yc, w, h, seed, 'klein4b_consistence_edit.safetensors', 0.6, ref=ten), f'{ma}_chi_tiet')
    for ma, o in (('don', (330, 440)), ('nhom', (480, 366))):
        bang(f'b_{ma}', [(n, [f'{RA}/{ma}_{k}.png']) for n, k in (('klein', 'goc'), ('+kleinreal', 'real'), ('+da RunningHub', 'da'), ('+consistence', 'chi_tiet'))]
             + [('Z-Image', [f'{R}/idol/{ma}_2.png'])], o, RA)


VK = [('kiem', 'a single Chinese jian sword with a jade pommel, red tassel and an ornate bronze guard, shown diagonally'),
      ('quat', 'a single open folding war fan with black iron ribs and a painted mountain landscape')]


def vu_khi():
    for ma, ta in VK:
        ve(klein_lora(f'{ta}, game item art, Chinese ink wash painting style with muted colors, plain white background, no hands, no text', 1024, 1024, 81), f'{ma}_goc')
        ten = comfy.upload(Image.open(f'{RA}/{ma}_goc.png').convert('RGB'), f'thanhha_vk_{ma}.png')
        ve(klein_lora('2x2 sprite sheet', 1024, 1024, 82, 'klein4b_spritesheet.safetensors', 1.1, ref=ten), f'{ma}_sheet')
    bang('b_vu_khi', [('anh goc', [f'{RA}/{m}_goc.png' for m, _ in VK]), ('sprite sheet LoRA', [f'{RA}/{m}_sheet.png' for m, _ in VK])], (480, 480), RA)


if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for phan in sys.argv[1:] or ['idol', 'vu_khi']:
        {'idol': idol, 'vu_khi': vu_khi}[phan]()
