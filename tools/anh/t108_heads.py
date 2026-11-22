"""Vẽ MẶT BASE (kiểu đầu) cho các dạng nhân vật khác ngoài nữ trưởng thành (2026-11-18): nam trưởng thành, thiếu niên nam/nữ, trẻ em nam/nữ, lão nam/nữ.
Cùng cách t20_base10.py (đầu trọc, mặt phẳng không đường nét, 768x1024) -> head_lib/<mã>.png (mã = <loại>_<dáng mặt>). Chạy: python t108_heads.py [loại ...]
Chọn ảnh -> t109_heads_db.py (cắt 560, đo đầu, da #f7e8dc, tách nền, nạp DB + điểm neo mặc định)."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/head_lib'; os.makedirs(OUT, exist_ok=True)
STYLE = ("style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal\n\n"
         "face: faceless, face flat color, no facial features, ")
# loại -> (nhãn, mô tả người)
TYPES = {
 'nam': ('Nam trưởng thành', 'a wuxia young adult male swordsman, completely bald head with no hair, realistic body proportions, proportionate head-to-body ratio, strong neck, broad shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the shoulders'),
 'tn_nu': ('Thiếu nữ (14-15 tuổi)', 'a young teenage girl about 14 years old, completely bald head with no hair, slender youthful body, slightly small head, thin neck, narrow shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the chest'),
 'tn_nam': ('Thiếu niên (14-15 tuổi)', 'a young teenage boy about 14 years old, completely bald head with no hair, slender youthful body, thin neck, narrow shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the shoulders'),
 'lao_nu': ('Lão bà (70 tuổi)', 'an elderly woman about 70 years old, completely bald head with no hair, thin frail body, thin neck with a slight stoop, narrow sloping shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the chest'),
 'lao_nam': ('Lão phu (70 tuổi)', 'an elderly man about 70 years old, completely bald head with no hair, thin frail body, thin neck with a slight stoop, narrow sloping shoulders, bare shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around the shoulders'),
}
SHAPES = {'tron': 'round face shape, soft full cheeks, short rounded chin', 'vuong': 'square jawline, broad jaw, prominent cheekbones', 'tim': 'heart-shaped face, high cheekbones, pointed chin',
          'dai': 'long narrow face, hollow cheeks, slender chin', 'day': 'plump chubby face, very full round cheeks, double soft chin'}
WHICH = {'nam': list(SHAPES), 'tn_nu': ['tron', 'tim', 'dai', 'day'], 'tn_nam': ['tron', 'vuong', 'dai', 'day'], 'lao_nu': ['tron', 'dai', 'vuong', 'day'], 'lao_nam': ['tron', 'dai', 'vuong', 'day']}


def main():
    only = sys.argv[1:] or list(TYPES)
    for t in only:
        for sh in WHICH[t]:
            p = f'{OUT}/{t}_{sh}.png'
            if os.path.exists(p): continue
            gen(TYPES[t][1] + '\n\n' + STYLE + SHAPES[sh], 768, 1024, 2).save(p); print('ok', t, sh, flush=True)
    json.dump({'types': {k: v[0] for k, v in TYPES.items()}, 'shapes': SHAPES}, open(OUT + '/meta.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
    print('DONE')
