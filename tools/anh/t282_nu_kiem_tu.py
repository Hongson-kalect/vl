# Cùng một nữ kiếm tu (tu tiên) qua 5 flow vẽ, không ghép mặt.
import os, time
import comfy
from t257_krea2_wf import krea, klein
from t259_anima_selfie import anima
from t264_flux3_klein import flux3
from t266_zimage import zimage

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'kiem_tu')
W, H, SEED = 896, 1216, 82
P = ('A female sword cultivator from Chinese xianxia fantasy, an adult woman with a calm, cold and graceful bearing, long black hair half tied with '
     'a white jade hairpin, flowing layered white and pale blue hanfu robes with wide sleeves lifting in the wind. She stands on a mountain peak above a '
     'sea of clouds, holding a long slender sword with a faint blue glow, a few small flying swords circling behind her. Distant floating peaks, pine trees, '
     'dawn light. Full body, cinematic, highly detailed.')
THE = ('masterpiece, best quality, 1girl, solo, mature female, xianxia, sword cultivator, black hair, long hair, half updo, jade hairpin, white and light blue hanfu, '
       'wide sleeves, flowing clothes, holding sword, glowing sword, flying swords, mountain peak, sea of clouds, floating mountains, pine tree, dawn, '
       'full body, calm expression, detailed background')

FLOW = [('1_zimage', lambda: (zimage(P, W, H, SEED), '9')),
        ('2_krea2', lambda: (krea(P, W, H, SEED), '9')),
        ('3_flux3_klein', lambda: (flux3(P, W, H, SEED), '9')),
        ('4_flux2_klein', lambda: (klein(P, W, H, SEED), '13')),
        ('5_anima', lambda: (anima(THE, W, H, SEED), '9'))]

if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for ten, f in FLOW:
        g, node = f()
        t = time.time()
        im = comfy.run(g, node)
        im.save(f'{RA}/{ten}.png')
        print(ten, im.size, round(time.time() - t, 1), 's', os.path.getsize(f'{RA}/{ten}.png') // 1024, 'KB', flush=True)
