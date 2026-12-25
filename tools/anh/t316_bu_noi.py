# Vẽ bù hình nơi chốn mà bộ t308 chưa có (phố giao diện mới dùng cho mọi loại nơi của game). Cùng lời tả, cùng máy vẽ, cùng cách tách nền như t308.
#   python tools/anh/t316_bu_noi.py --ve [mã…] [--hat N] [--tiep]   |   --bang   |   --xuat  (-> demo/xem/truyen/<mã>.webp + thêm vào tt.js)
import os, sys, json
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[1:]; sys.argv = ['x']
from PIL import Image, ImageDraw
import t308_truyen_tranh as T
G = os.path.dirname(os.path.abspath(__file__)); W = T.W; R = T.R
NHA, RIENG, MOC = T.NHA, T.RIENG, T.MOC
THIEN = ", ancient chinese landscape, compact isolated scenery piece" + T.GOC.replace('single isolated building', 'single isolated scene element').replace('whole building', 'whole element')
L = {
    'cong': (1024, 896, "a grey brick city gate with an arched passage and a small watchtower on top, two banners" + RIENG),
    'son_mon': (1024, 896, "a tall stone mountain sect gateway arch with stone steps and two pine trees" + THIEN),
    'mieu': (896, 896, "a small roadside shrine temple with red pillars, incense burner in front" + NHA),
    'truyen_tong': (896, 896, "an ancient circular stone teleport array platform with carved glowing blue runes and four short stone pillars" + THIEN),
    'kho': (1024, 768, "a sturdy windowless storehouse with stone base, heavy wooden double door, stacked crates and sacks beside it" + NHA),
    'tinh_that': (896, 896, "a tiny secluded meditation hermitage with a round moon window, bamboo beside it" + RIENG),
    'xuong': (1024, 768, "an open sided craftsman workshop with workbenches, wooden gears and tools hanging" + NHA),
    'dien': (1152, 832, "a grand sect main hall on a raised stone terrace with wide steps, double tiered green tiled roof" + RIENG),
    'loi_dai': (1152, 768, "a raised square wooden fighting arena platform with red flags at four corners and a war drum" + THIEN),
    'bai_tap': (1152, 704, "a small martial training yard corner with wooden practice dummies, a weapon rack and stone weights" + THIEN),
    'rung': (1152, 832, "a dense cluster of tall dark pine and bamboo forest with rocks and undergrowth" + THIEN),
    'hang': (1024, 832, "a dark cave mouth in a rocky mossy cliff with hanging vines" + THIEN),
    'bi_canh': (1024, 896, "a mysterious ancient stone portal ruin with a swirling pale blue mist inside, broken pillars" + THIEN),
    'nguc': (1024, 768, "a grim low stone prison with barred windows and an iron studded door" + NHA),
    'thap': (768, 1152, "a tall slender five storey stone pagoda" + RIENG),
    'phai': (1024, 896, "the gatehouse hall of a martial sect branch, dark wood, two hanging banners, a pair of stone lions" + RIENG),
    'kiem_trung': (896, 832, "a mound with many old rusty swords stuck upright in the ground and a weathered stone stele" + THIEN),
    'lo_duc': (1024, 896, "a large foundry with a brick smelting furnace, glowing orange mouth, tall chimney, ingots" + NHA),
    'bang': (896, 832, "a wooden notice board pavilion with a small tiled roof covered with pinned paper notices, blank papers" + MOC),
}
if __name__ == '__main__':
    chon = [k for k in L if k in A] or list(L); hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1
    if '--ve' in A:
        import comfy
        from t257_krea2_wf import krea
        for k in chon:
            if '--tiep' in A and os.path.exists(f'{W}/{k}.png'): continue
            comfy.run(krea(T.S + L[k][2], L[k][0], L[k][1], 33000 + hat), '9').save(f'{W}/{k}.png'); print(k, flush=True)
    if '--bang' in A:
        F = [k for k in L if os.path.exists(f'{W}/{k}.png')]; s = 200; B = Image.new('RGB', (s * 5, s * ((len(F) + 4) // 5)), '#ddd'); d = ImageDraw.Draw(B)
        for i, k in enumerate(F): m = Image.open(f'{W}/{k}.png').convert('RGB'); m.thumbnail((s - 4, s - 4)); X, Y = i % 5 * s, i // 5 * s; B.paste(m, (X, Y)); d.text((X + 2, Y + 1), k, fill='#c00')
        B.save(f'{W}/../bang_bu_noi.jpg', quality=86)
    if '--xuat' in A:
        p = R + '/tt.js'; s = open(p, encoding='utf-8').read(); J = json.loads(s[s.index('window.TT = ') + 12:].rstrip().rstrip(';'))
        for k in L:
            if not os.path.exists(f'{W}/{k}.png'): continue
            o = T.tach(Image.open(f'{W}/{k}.png').convert('RGB'))
            if k in ('cong', 'son_mon', 'bai_tap', 'loi_dai', 'bang', 'kiem_trung'):   # nền trắng kẹt trong vòm cổng, khe lan can (như t308)
                import numpy as np
                from scipy import ndimage as nd
                x = np.array(o); l, n = nd.label((x[..., 3] > 200) & (x[..., :3].min(2) >= 248)); to = [i + 1 for i, q in enumerate(nd.sum(l > 0, l, range(1, n + 1))) if q > l.size * .0008]
                x[nd.binary_dilation(np.isin(l, to), iterations=2), 3] = 0; o = Image.fromarray(x, 'RGBA')
            o.thumbnail((640, 520), Image.LANCZOS); o.save(f'{R}/{k}.webp', quality=85); J[k] = o.size
        open(p, 'w', encoding='utf-8', newline='\n').write(s[:s.index('window.TT = ')] + 'window.TT = ' + json.dumps(J, separators=(',', ':')) + ';\n'); print(len(J))
