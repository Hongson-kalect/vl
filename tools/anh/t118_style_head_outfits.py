"""Vẽ lại 3 bộ trang phục theo STYLE ĐẦU (mực đậm, nét cọ, da phẳng) rồi ghép vài đầu (mặt+mắt/mày/mũi/miệng+skin má+tóc, KHÔNG trang sức).
gen -> outfit_lib/styles_hs/<id>__<pose>__nu_s<seed>.png ; cut -> outfit_lib/cut_hs/ ; sheet -> char_lib/hs_sheet.jpg
Chạy: python t118_style_head_outfits.py [gen|cut|sheet]"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t89_outfit_v3 as T
import t81_pose as P
from comfy import gen
D = T.D; GEN = D + '/outfit_lib/styles_hs'; CUT = D + '/outfit_lib/cut_hs'; os.makedirs(GEN, exist_ok=True); os.makedirs(CUT, exist_ok=True)
S_HEAD = ("\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush outlines, dry brush, flat pale skin colour, muted colours with grey ink wash shading, "
          "the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure, no text, no calligraphy, no seal")
PICKS = [('ds1a', 'khoanh_tay'), ('ds3a', 'chap_tay'), ('g03', 'cam_quan')]
SEEDS = (11, 12)
def names(): return [f'{i}__{p}__nu_s{s}' for i, p in PICKS for s in SEEDS]
def do_gen():
    its = {(k['id'], p): k for k, p in T.items()}
    for i, p in PICKS:
        for s in SEEDS:
            f = f'{GEN}/{i}__{p}__nu_s{s}.png'
            if os.path.exists(f): continue
            gen(T.mk_prompt(its[(i, p)]).replace('{P}', P.POSE[p]) + S_HEAD, 768, 1152, 7000 + s * 13 + len(i)).save(f); print('OK', f, flush=True)
def do_cut():
    for n in names():
        im, skm, info = T.process(f'{GEN}/{n}.png'); im.save(f'{CUT}/{n}.png'); skm.save(f'{CUT}/{n}_skin.png'); json.dump(info, open(f'{CUT}/{n}.json', 'w'), indent=1); print(n, im.size)
if __name__ == '__main__':
    w = sys.argv[1:] or ['gen', 'cut']
    if 'gen' in w: do_gen()
    if 'cut' in w: do_cut()


def do_sheet():
    import psycopg
    from PIL import Image, ImageDraw
    import t87_compose as C, t47_hair_db as DB
    heads = [dict(face='f03', combo=0, back='Tóc sau: Uốn nhẹ / 1', front='%Hở trán tóc mai dài%', tint='%dao / go_ma%'),
             dict(face='f02', combo=1, back='Tóc sau: Đuôi ngựa cao / 1', front='%Hở trán ngôi giữa (Gemini)%', tint='%san_ho / cheo%'),
             dict(face='f04', combo=3, back='Tóc sau: Thẳng ngang vai / 1', front='%Hở trán vuốt gọn%', tint='%dao / oval_ngang%')]
    rows = []
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for i, p in PICKS:
            row = []
            for h in heads:
                spec = dict(h, cloth=f'{i}__{p}__nu_s11', cloth_dir='cut_hs'); spec['_back'] = C.pick(cur, 'hair_back', h['back']); spec['_front'] = C.pick(cur, 'hair_front', h['front']); spec['_tint'] = C.pick(cur, 'cheek_tint', h['tint']); spec['_feats'] = C.feats_for(cur, h['face'], h['combo'])
                spec['crop_hh'] = 5.6; spec['zoom'] = 1.28; im, _ = C.compose(cur, spec); row.append(im); im.save(f"{D}/char_lib/hs_{i}_{h['face']}.png")
            rows.append(row)
    w = max(im.width for r in rows for im in r); hh = max(im.height for r in rows for im in r); sh = Image.new('RGB', (3 * (w + 6), len(rows) * (hh + 6)), (240, 236, 228))
    for ri, r in enumerate(rows):
        for ci, im in enumerate(r): sh.paste(im, (ci * (w + 6), ri * (hh + 6)))
    sh.save(D + '/char_lib/hs_sheet.jpg', quality=90); print(sh.size)
if 'sheet' in sys.argv[1:]: do_sheet()
