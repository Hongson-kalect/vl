"""t168b: ComfyUI (FLUX.2 klein, ảnh tham chiếu) vẽ bản đồ thế giới từ mặt nạ sinh thái t168.
Cắt ô vuông chồng lấp -> vẽ từng ô với bảng chú giải chỉ gồm màu có trong ô -> ghép trọng số cosine.
Dùng:  python t168b_ve_ban_do.py [seed] [kích_thước_ô] [bước]     (mặc định 11 1280 768)
"""
import sys, os, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import comfy
OUT = r'D:\Code\Game\the_gioi\ban_do'
seed = int(sys.argv[1]) if len(sys.argv) > 1 else 11
T = int(sys.argv[2]) if len(sys.argv) > 2 else 1280
STEP = int(sys.argv[3]) if len(sys.argv) > 3 else 768
mask = Image.open(os.path.join(OUT, 'dia_hinh_mask.png')).convert('RGB')
ids = np.asarray(Image.open(os.path.join(OUT, 'dia_hinh_id.png')))
S = 2048
LEG = {  # id: lời tả màu trong mặt nạ -> cảnh vẽ
 'hai': 'deep navy blue = deep ocean with faint waves',
 'ven_bien': 'bright cyan-blue = shallow sea along the coast',
 'dong_bang': 'bright green = green farmland plains with rivers',
 'thao_nguyen': 'yellow-green = dry golden steppe grassland',
 'rung': 'medium green = temperate forest',
 'rung_ram': 'very dark green = dense tropical jungle with mist',
 'nui': 'purple-grey = rocky grey mountain ranges (no snow)',
 'nui_tuyet': 'pure white = snow-capped mountains and glacier plateau',
 'bang_nguyen': 'light grey = frozen ice tundra',
 'sa_mac': 'yellow-orange = sand dune desert',
 'hoang_mac': 'brown = barren rocky badlands, ancient battlefield',
 'oc_dao': 'teal-green blobs = oasis with palm trees and pond',
 'nui_lua': 'red = volcano with black basalt and glowing lava',
 'dam_lay': 'olive = murky poisonous swamp with dead trees and green fog',
 'ho': 'strong blue = lakes and rivers',
 'dao': 'peach-tan blobs in the sea = small tropical islands',
 'san_ho': 'aqua = coral reef shallows around islands',
}
NAMES = list(LEG)
import json
BIO = [b['id'] for b in json.load(open(r'D:\Code\Game\the_gioi\du_lieu\dia_hinh.json', encoding='utf8'))['sinh_thai']]

def prompt_for(tile_ids):
    cnt = np.bincount(tile_ids.ravel(), minlength=len(BIO)) / tile_ids.size
    items = [LEG[BIO[i]] for i in range(len(BIO)) if cnt[i] > 0.004]
    return ("top-down hand painted fantasy world map, ink and watercolor cartography, one consistent art style. "
            "Repaint this color-coded terrain layout as terrain painting. Keep every region exactly in place with the same shapes and coastlines; "
            "do not invent new regions or water. Color legend (only these exist): " + "; ".join(items) + ". "
            "Terrain fills every pixel up to all four image edges. No frame, no border, no parchment edge, no text, no labels, no compass, no buildings, no icons, no people.")

acc = np.zeros((S, S, 3), np.float64); wsum = np.zeros((S, S), np.float64)
w1 = np.hanning(T + 2)[1:-1]; w2 = np.outer(w1, w1) + 1e-3
pos = sorted(set(list(range(0, S - T, STEP)) + [S - T]))
for ty in pos:
    for tx in pos:
        name = os.path.join(OUT, 'thu', f'o_{seed}_{T}_{tx}_{ty}.png')
        if os.path.exists(name): im = Image.open(name).convert('RGB')
        else:
            im = comfy.edit(mask.crop((tx, ty, tx + T, ty + T)), prompt_for(ids[ty:ty + T, tx:tx + T]), seed=seed)
            if im.size != (T, T): im = im.resize((T, T), Image.LANCZOS)
            im.save(name)
        acc[ty:ty + T, tx:tx + T] += np.asarray(im, np.float64) * w2[..., None]
        wsum[ty:ty + T, tx:tx + T] += w2
        print('ô', tx, ty, flush=True)
res = (acc / wsum[..., None]).clip(0, 255).astype(np.uint8)
Image.fromarray(res).save(os.path.join(OUT, f'ban_do_ve_{seed}.png'))
Image.fromarray(res).resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, f'ban_do_ve_{seed}_xem.png'))
print('xong')
