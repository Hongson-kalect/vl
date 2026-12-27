# Tranh nơi trên bản đồ ô, hai góc nhìn để so (190; người dùng 2026-12-27). cheo_ = bản đã vẽ ở t314 xuất lại cỡ lớn, thang_ = vẽ chính diện.
#   --ve [--hat N]   --xuat -> demo/ui/noi/<bộ>_<mã>.webp (ngang 768)
import os, sys
os.environ['PYTHONUTF8'] = '1'; A = sys.argv[1:]
from PIL import Image
G = os.path.dirname(os.path.abspath(__file__)); W = G + '/figure_lib/noi_thang'; C = G + '/figure_lib/trong_truyen'; R = G + '/../../demo/ui/noi'
os.makedirs(W, exist_ok=True); os.makedirs(R, exist_ok=True)
S = "modern chinese manhua comic panel art, bold varied ink outlines, clean flat colouring with crisp shadows, tidy. "
B = (", strict straight front elevation view at eye level, flat frontal facade, horizontal base line, no perspective, no isometric angle, no top view, fantasy world map icon, "
     "one compact group, bold readable silhouette, few details, thick black ink outline, flat colours, centered with a wide empty margin on every side, isolated on a pure plain white background, no ground plane, no text, no watermark")
L = {
 'thon': "a tiny ancient chinese village seen from the front, thatched and tiled houses stacked in three rising tiers one behind and above another with a few trees and a wooden fence in front, tall compact composition as high as it is wide",
 'tran': "a small ancient chinese walled town seen from the front, low wall with a gate tower in front, houses and a taller hall stacked in rising tiers behind and above it, tall compact composition",
 'thanh': "a huge ancient chinese imperial city seen from the front, great wall and gate tower in front, palace halls stacked in rising tiers behind and above, a tall pagoda at the top, tall compact composition",
 'trai': "a bandit mountain stronghold, sharpened wooden palisade with a wooden gate and two watchtowers with flags",
 'hang': "a dark cave mouth in a grey rocky mound with a few bushes",
 'mieu': "a small old abandoned chinese temple with a worn tiled roof and red pillars",
}
if '--ve' in A:
    import comfy
    from t257_krea2_wf import krea
    hat = int(A[A.index('--hat') + 1]) if '--hat' in A else 1
    for k, v in L.items():
        if os.path.exists(f"{W}/{k}.png"): continue
        comfy.run(krea(S + v + B, 1024, 640, 47000 + hat), '9').save(f'{W}/{k}.png'); print(k, flush=True)
if '--xuat' in A:
    sys.argv = ['x']
    from t305_mat_tien import tach
    for bo, nguon in (('cheo', C), ('thang', W)):
        for k in L:
            f = f'{nguon}/{k}.png'
            if not os.path.exists(f): print('thiếu', bo, k); continue
            o = tach(Image.open(f).convert('RGB')); o = o.crop(o.getbbox()); o.thumbnail((768, 768), Image.LANCZOS); o.save(f'{R}/{bo}_{k}.webp', quality=86); print(bo, k, o.size)
