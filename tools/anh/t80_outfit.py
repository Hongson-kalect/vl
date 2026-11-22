"""Trang phục + dáng người LIỀN MỘT KHỐI (từ bụng dưới tới cổ, không đầu), thử với THIẾU NỮ. ComfyUI, style C. -> outfit_lib/gen/<mã>__<n>.png
Mỗi mã có tag (thân phận...) ghi ở TAGS để nạp DB sau. Chạy: python t80_outfit.py [mã ...]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/outfit_lib/gen'; os.makedirs(OUT, exist_ok=True)
T = ('the clothed body of a slender young woman seen from the front, from the waist up to the base of the neck, wearing {S}, shoulders and arms relaxed at her sides, '
     'the picture is cropped at the neck so there is NO head, NO face, NO hair visible at all, nothing but the body and clothes, floating on blank paper, symmetrical front view, no text, no calligraphy, no seal, no ink splatters')
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia novel illustration, 2D hand-painted on aged rice paper, confident fine black ink brush outlines with soft muted watercolor colour washes, '
         'not 3D, not digital, not anime, perfectly clean plain cream paper background, nothing on the paper except the figure')
# mã: (mô tả, tags)
O = {
 'nhu_quan_hong': ('a pink silk crossed-collar blouse with wide sleeves tied with a sash at the waist (ruqun style hanfu), embroidered hem', {'than_phan': 'tieu_thu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'han_phuc', 'gia': 'kha'}),
 'yem_ao_choang': ('a red halter-style underbodice (dudou) under a thin transparent outer gauze robe sliding off the shoulders', {'than_phan': 'dan_nu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'han_phuc', 'gia': 'kha'}),
 'co_vuong_day_lung': ('a pale green square-collar short jacket with a ribbon belt tied at the waist', {'than_phan': 'dan_nu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'han_phuc', 'gia': 'thuong'}),
 'nha_hoan': ('a plain round-collar short blue cotton jacket with a cloth towel over one shoulder, a simple cloth belt', {'than_phan': 'nha_hoan', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'dan_gian', 'gia': 'ngheo'}),
 'hiep_nu': ('a dark crossed-collar martial robe with narrow sleeves, leather wrist guards and a wide leather belt, practical swordswoman clothes', {'than_phan': 'hiep_khach', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'vo_hiep', 'gia': 'thuong'}),
 'y_nu': ('a white long-sleeve crossed-collar robe with a green sash and a small herb pouch hanging at the waist, a healer', {'than_phan': 'y_gia', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'dan_gian', 'gia': 'thuong'}),
 'tieu_thu_theu': ('a richly embroidered silk jacket with cloud and flower patterns, a jade belt ornament, a noble young lady', {'than_phan': 'tieu_thu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'han_phuc', 'gia': 'giau'}),
 'ca_nu': ('a thin silk off-the-shoulder gauze dress with a low neckline and flowing ribbons, a courtesan performer', {'than_phan': 'ca_nu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'han_phuc', 'gia': 'kha'}),
 'hac_y': ('a black tight-fitting wrapped combat shirt with narrow sleeves and a cloth belt, an assassin', {'than_phan': 'sat_thu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'vo_hiep', 'gia': 'thuong'}),
 'dan_nu_tho': ('a coarse hemp round-collar short blouse with rolled-up sleeves and a rope belt, a village girl', {'than_phan': 'dan_nu', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'dan_gian', 'gia': 'ngheo'}),
 'khat_nu': ('a ragged patched brown cloth shirt torn at the shoulder with a straw rope belt, a beggar girl', {'than_phan': 'khat_cai', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'dan_gian', 'gia': 'ngheo'}),
 'dao_co': ('a grey Taoist robe with wide sleeves, a crossed collar and a cord belt, a young Taoist nun', {'than_phan': 'tu_si', 'gioi': 'nu', 'tuoi': 'thieu_nu', 'phong': 'dao_gia', 'gia': 'thuong'}),
}
if __name__ == '__main__':
    names = [k for k in O if len(sys.argv) < 2 or k in sys.argv[1:]]
    for k in names:
        for i in (1, 2):
            f = f'{OUT}/{k}__{i}.png'
            if not os.path.exists(f): gen(T.replace('{S}', O[k][0]) + STYLE, 768, 768, 6200 + i * 31 + len(k)).save(f); print('OK', f, flush=True)
    print('done')
