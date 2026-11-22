"""Vẽ lô trang sức bằng ComfyUI (style C). Mỗi món 2 ảnh -> accessory_lib/gen/<loại>__<tên>__<n>.png
Chạy: python t72_acc_gen.py [loại ...]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/accessory_lib/gen'; os.makedirs(OUT, exist_ok=True)
T = ('a single {S} floating alone on blank paper, centered, front view, nothing else in the picture, no hair, no head, no face, no person, no hand, no neck, no clothes, no text, no calligraphy, no seal, no ink splatters')
PAIR = ('a pair of {S}, two matching earrings side by side with a clear gap between them, floating alone on blank paper, centered, front view, nothing else in the picture, no ear, no head, no face, no person, no hand, no text, no calligraphy, no seal, no ink splatters')
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia swordsman novel illustration, 2D hand-painted on aged rice paper, confident fine black ink brush outlines with soft muted watercolor colour washes, '
         'not 3D, not digital, not anime, perfectly clean plain cream paper background, absolutely no ink splatters, nothing on the paper except the object')
# loại: [(tên, mô tả)]
ACC = {
 'hairpin': [('ngoc_xanh', 'jade hairpin with a carved green jade end and two short dangling pearl strings'), ('go_don', 'plain dark wooden hairpin stick with a small round carved knob'), ('bac_hoa_mai', 'silver hairpin topped with a small plum blossom flower'),
             ('vang_phuong', 'golden hairpin with a phoenix head and a short tassel'), ('tre', 'simple bamboo hair stick, slender, with a split end'), ('ngoc_trang', 'white jade hairpin with a smooth teardrop end'),
             ('dong_buom', 'bronze hairpin with a small butterfly on top'), ('san_ho', 'red coral hairpin with a small coral bead end')],
 'buyao': [('vang_ngoc_trai', 'golden bu yao hair ornament with a phoenix head and beaded tassels hanging in two strings'), ('bac_buom', 'silver bu yao hair ornament shaped like a butterfly with swaying pearl drops'),
           ('ngoc_luc_bao', 'bu yao hair ornament with green jade beads and a gold frame, three swaying strands'), ('vang_hoa_sen', 'golden bu yao with a lotus flower on top and long delicate chain tassels'),
           ('do_ruby', 'bu yao hair ornament with red ruby beads and gold filigree, short tassels')],
 'flower': [('mau_don', 'pink peony flower hair ornament with two green leaves'), ('hoa_mai', 'a small branch of white plum blossoms hair ornament'), ('sen', 'a pink lotus flower hair ornament with a leaf'),
            ('cuc_vang', 'a golden chrysanthemum flower hair ornament'), ('lan', 'a small orchid spray hair ornament, white and purple'), ('tra_do', 'a red camellia flower hair ornament with dark leaves'),
            ('dao', 'a small cluster of peach blossoms hair ornament'), ('cam_chuong', 'a small bunch of blue forget-me-not flowers hair ornament')],
 'bow': [('do', 'red silk ribbon bow with two loops and two hanging tails'), ('xanh_den', 'dark blue silk ribbon bow with two loops and two hanging tails'), ('trang', 'white silk ribbon bow with two loops and two short tails'),
         ('vang', 'golden yellow silk ribbon bow with two loops and two tails'), ('hong', 'pale pink silk ribbon bow with two loops and two tails'), ('den', 'black silk ribbon bow with two loops and two tails')],
 'band': [('cham', 'plain indigo cloth hair band tied in a small knot with two short ends'), ('trang', 'plain white cloth hair band tied in a knot with two long hanging ends'), ('do', 'red cloth hair band tied in a knot with two short ends'),
          ('nau', 'rough brown cloth hair tie with a knot and frayed ends'), ('hoa_van', 'cloth hair band with a small cloud pattern tied in a knot with two long ends')],
 'earring': [('ngoc_trai', 'pearl drop earrings, each a gold hook with a hanging round pearl'), ('ngoc_bich', 'jade drop earrings, each a gold hook with a hanging green jade drop'), ('vang_tron', 'gold hoop earrings'),
             ('tua', 'long tassel earrings with a small pearl and a silk tassel'), ('hoa_nho', 'small flower stud earrings, pink enamel flowers'), ('bac_hinh_giot', 'silver teardrop earrings with a small blue stone'),
             ('hong_ngoc', 'ruby red drop earrings with gold settings'), ('chuoi_ngoc', 'earrings with three small pearls on a short chain')],
 'forehead': [('hoa_mai_do', 'a small red plum blossom shaped forehead decoration, painted flat'), ('ngoc_giot', 'a small teardrop jade pendant on a thin gold chain, forehead jewelry (a flat chain with pendant)'), ('chu_thap', 'a small gold cross-shaped forehead jewel on a thin chain'),
              ('vang_sen', 'a tiny golden lotus forehead decoration with a thin chain'), ('bach_ngoc', 'a small white pearl forehead pendant with a thin silver chain')],
 'crown': [('vang_nho', 'a small golden hair crown (guan) with a phoenix, to hold a bun'), ('bac_hoa', 'a small silver hair crown with flowers, to hold a bun'), ('ngoc_xanh', 'a small jade hair crown with a gold band, to hold a bun'),
           ('go', 'a plain small wooden hair crown for a swordsman bun')],
 'backribbon': [('do_dai', 'a long red silk ribbon hanging straight down with a bow at the top'), ('xanh_dai', 'a long blue silk ribbon hanging down with a bow at the top, flowing'), ('trang_dai', 'a long white silk ribbon hanging down, with a small knot at the top'),
                ('vang_dai', 'a pair of long golden silk ribbon tails hanging down from a small knot')],
}
if __name__ == '__main__':
    kinds = [k for k in ACC if len(sys.argv) < 2 or k in sys.argv[1:]]
    for kd in kinds:
        for name, desc in ACC[kd]:
            for i in (1, 2):
                f = f'{OUT}/{kd}__{name}__{i}.png'
                if os.path.exists(f): continue
                gen((PAIR if kd == 'earring' else T).replace('{S}', desc) + STYLE, 768, 768, 5200 + i * 23 + len(name) * 5 + len(kd)).save(f); print('OK', f, flush=True)
    print('done')
