"""Icon mực tàu cho từng nhóm hành động / mục menu (21 icon x 2 seed) -> game/art/icon_gen2/. Chọn + cắt: python t113_action_icons.py pick. Chạy vẽ: python t113_action_icons.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
G = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../game/art'); OUT = G + '/icon_gen2'; ICO = G + '/icon'
STYLE = ("A single simple icon in Chinese ink wash painting style, bold black ink brush strokes with a little grey wash and one small red accent, centered with generous empty margin, "
         "plain pale cream paper background, flat and clean, no text, no calligraphy, no border, no frame, no seal stamp, no signature. ")
ICONS = {
 'tu_luyen': 'Subject: a meditating wuxia practitioner sitting cross-legged, seen from the front, no face, with faint qi swirls.',
 'nghi': 'Subject: a crescent moon above a small sleeping mat and pillow.',
 'dot_pha': 'Subject: a lightning bolt striking down onto a mountain peak with energy rays.',
 'lam_viec': 'Subject: a shoulder carrying pole with two hanging baskets of goods.',
 'mua_ban': 'Subject: a string of ancient Chinese copper coins with square holes tied with a cord.',
 'vo': 'Subject: a clenched fist wrapped in cloth strips, martial arts punch.',
 'y': 'Subject: medicinal herbs in a stone mortar with a pestle.',
 'ren': 'Subject: a blacksmith anvil with a hammer resting on it.',
 'mo': 'Subject: a miner pickaxe crossed over a small pile of ore rocks.',
 'san': 'Subject: a hunting bow with a drawn arrow.',
 'trai': 'Subject: a black bandit banner flag on a tall pole, tattered edges.',
 'mieu': 'Subject: a bronze incense burner with three incense sticks and rising smoke.',
 'quan': 'Subject: an official yamen seal block and a wooden court gavel.',
 'tin': 'Subject: a sealed letter scroll with a small red wax seal.',
 'yen': 'Subject: an ancient Chinese wine jug and a small cup.',
 'cong': 'Subject: a city gate with a tiled roof seen from the front.',
 'vu_khi': 'Subject: a sheathed straight sword lying diagonally.',
 'dan': 'Subject: a small round medicine pill beside a tiny porcelain bottle.',
 'quan_he': 'Subject: two interlocked rings tied with a knot of cord, symbol of friendship.',
 'cho': 'Subject: a small market stall with an awning and baskets.',
 'nhat_ky': 'Subject: a calligraphy brush pen resting across an open scroll.',
 'the_gioi': 'Subject: a small round compass with a mountain landscape map scroll.',
}
def gen_all():
    from comfy import gen
    os.makedirs(OUT, exist_ok=True)
    for k, v in ICONS.items():
        for sd in (3, 7):
            p = f'{OUT}/{k}_{sd}.png'
            if not os.path.exists(p): gen(STYLE + v, 512, 512, sd).save(p); print('ok', k, sd, flush=True)
    print('DONE')
def pick(choice=None):
    import numpy as np
    from PIL import Image
    choice = choice or {}; os.makedirs(ICO, exist_ok=True)
    for k in ICONS:
        sd = choice.get(k, 3); im = Image.open(f'{OUT}/{k}_{sd}.png').convert('RGB'); a = np.asarray(im).astype(float)
        paper = np.median(np.concatenate([a[:10, :10].reshape(-1, 3), a[:10, -10:].reshape(-1, 3), a[-10:, :10].reshape(-1, 3)]), 0)
        m = np.abs(a - paper).sum(2) > 60; ys, xs = np.where(m); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; half = max(x1 - x0, y1 - y0) / 2 * 1.18
        box = (int(max(0, cx - half)), int(max(0, cy - half)), int(min(512, cx + half)), int(min(512, cy + half))); c = im.crop(box); S = max(c.size); sq = Image.new('RGB', (S, S), tuple(int(v) for v in paper)); sq.paste(c, ((S - c.width) // 2, (S - c.height) // 2))
        sq.resize((96, 96), Image.LANCZOS).save(f'{ICO}/{k}.png')
    print('đã chọn', len(ICONS))
if __name__ == '__main__':
    pick() if sys.argv[1:] == ['pick'] else gen_all()
