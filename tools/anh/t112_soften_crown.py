"""Làm mờ nét phần ĐỈNH ĐẦU (từ tai trở lên) của các mặt base để khi tóc không che kín thì không lộ viền sọ cứng (người dùng yêu cầu 2026-11-18).
Mỗi mặt (base_pick_v2/<mã>.png và _cut.png): từ mép trên tai (ngang tai - 0.12 chiều cao đầu) lên tới đỉnh đầu, trộn với bản làm nhoè (gaussian) ở mức đều (chuyển tiếp ngắn ở mép tai);
_cut.png: mép alpha cũng nhoè dần. Backup trước khi mờ: D:/Code/Game/backup/base_pick_v2_truoc_mo_dinh_dau/ (chỉ lần đầu); luôn đọc từ backup nên chạy lại / đổi tham số được.
LƯU Ý: nếu chạy lại t110_cut_shoulders.py (cắt vai) thì phải chạy lại file này sau đó (xoá thư mục backup mờ trước để chụp lại bản mới).
Chạy: python t112_soften_crown.py [restore]"""
import os, sys, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
from scipy import ndimage as ndi
import t47_hair_db as DB
D = os.path.dirname(os.path.abspath(__file__)); IMG = D + '/base_pick_v2'; BK = os.path.abspath(D + '/../../backup/base_pick_v2_truoc_mo_dinh_dau')
SIGMA = 7.0; STRENGTH = 0.9; START_K = 0.12; RAMP_K = 0.16       # độ nhoè; mức mờ ĐỀU từ mép trên tai lên tới đỉnh đầu; mép trên tai = tai - START_K x chiều cao đầu; chuyển tiếp ngắn RAMP_K x chiều cao đầu


def smooth(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)


def process(code, top, chin, ear_y):
    hh = chin - top; y_s = ear_y - START_K * hh
    src_png, src_cut = f'{BK}/{code}.png', f'{BK}/{code}_cut.png'
    im = np.asarray(Image.open(src_png).convert('RGB')).astype(float); H = im.shape[0]
    wy = smooth((y_s - np.arange(H)) / max(1.0, RAMP_K * hh)) * STRENGTH           # 0 từ mép trên tai trở xuống; lên trên chuyển nhanh sang mức mờ đều tới đỉnh đầu
    bl = np.stack([ndi.gaussian_filter(im[..., c], SIGMA) for c in range(3)], -1)
    Image.fromarray(np.clip(im * (1 - wy[:, None, None]) + bl * wy[:, None, None], 0, 255).astype(np.uint8), 'RGB').save(f'{IMG}/{code}.png')
    cu = np.asarray(Image.open(src_cut).convert('RGBA')).astype(float); a = cu[..., 3]
    rgb_b = np.stack([ndi.gaussian_filter(cu[..., c] * a / 255, SIGMA) for c in range(3)], -1); a_b = ndi.gaussian_filter(a, SIGMA)
    rgb_b = rgb_b / np.maximum(a_b[..., None] / 255, 1e-3)                                     # trả về màu không nhân alpha
    out_rgb = cu[..., :3] * (1 - wy[:, None, None]) + np.clip(rgb_b, 0, 255) * wy[:, None, None]; out_a = a * (1 - wy[:, None]) + a_b * wy[:, None]
    Image.fromarray(np.dstack([np.clip(out_rgb, 0, 255), np.clip(out_a, 0, 255)]).astype(np.uint8), 'RGBA').save(f'{IMG}/{code}_cut.png')


def main():
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("""SELECT f.code, f.head_top, f.chin, (SELECT avg(y) FROM face_slots s WHERE s.face_id=f.id AND s.face_location_type IN ('hair_left','hair_right'))
                       FROM faces f JOIN image_assets a ON a.id=f.asset_id WHERE a.path LIKE 'base_pick_v2/%' ORDER BY f.id"""); rows = cur.fetchall()
    os.makedirs(BK, exist_ok=True)
    if sys.argv[1:] == ['restore']:
        for c, *_ in rows:
            for suf in ('.png', '_cut.png'): shutil.copy(f'{BK}/{c}{suf}', f'{IMG}/{c}{suf}')
        print('đã khôi phục', len(rows), 'mặt'); return
    for c, top, chin, ear in rows:
        for suf in ('.png', '_cut.png'):
            if not os.path.exists(f'{BK}/{c}{suf}'): shutil.copy(f'{IMG}/{c}{suf}', f'{BK}/{c}{suf}')
        process(c, float(top), float(chin), float(ear if ear is not None else top + 0.55 * (chin - top))); print(c, 'ok')


if __name__ == '__main__':
    main()
