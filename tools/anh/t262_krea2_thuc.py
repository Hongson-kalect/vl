# Krea 2 Turbo: vài ảnh realistic kiểu ảnh chụp thật (người hư cấu, trưởng thành).
import os, time
import comfy
from PIL import Image, ImageDraw
from t257_krea2_wf import krea

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'krea2_thuc')
BAI = [
    ('ba_cu', 'Documentary photograph of an elderly Vietnamese woman weaving a bamboo basket on the porch of her old house, deep wrinkles, worn brown blouse, soft overcast daylight, 50mm lens, shallow depth of field, natural unretouched colors'),
    ('ca_phe', 'Candid photograph of an adult Vietnamese man in his thirties drinking iced coffee on a low plastic stool at a Hanoi sidewalk cafe in the early morning, motorbikes blurred behind, 35mm film look, natural light'),
    ('ruong', 'Photograph of terraced rice fields in northern Vietnam at sunrise, thin mist in the valley, a farmer with a conical hat walking along the ridge, wide angle, high dynamic range, realistic'),
    ('pho', 'Close up food photograph of a steaming bowl of beef pho on a worn wooden table, fresh herbs, lime, chili, chopsticks, window light from the side, 85mm macro, realistic steam'),
    ('mua', 'Night street photograph of a woman in her late twenties holding a transparent umbrella in the rain, neon shop signs reflecting on wet pavement, raindrops in focus, candid, 50mm f1.4'),
    ('vo_si', 'Cinematic film still of a weathered adult swordsman in layered dark linen robes standing in a bamboo forest after rain, real fabric texture, wet hair strands, volumetric light, anamorphic lens, live action realism'),
]

if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for i, (ten, p) in enumerate(BAI):
        w, h = (1536, 1024) if ten == 'ruong' else (1088, 1440)
        t = time.time()
        comfy.run(krea(p, w, h, 21 + i), '9').save(f'{RA}/{ten}.png')
        print(ten, f'{w}x{h}', round(time.time() - t, 1), 's', flush=True)
    W, H = 340, 450
    bang = Image.new('RGB', (W * 3, H * 2), 'white')
    for i, (ten, _) in enumerate(BAI):
        im = Image.open(f'{RA}/{ten}.png')
        im.thumbnail((W - 4, H - 4), Image.LANCZOS)
        bang.paste(im, (i % 3 * W + (W - im.width) // 2, i // 3 * H + (H - im.height) // 2))
    bang.save(f'{RA}/bang.jpg', quality=93)
