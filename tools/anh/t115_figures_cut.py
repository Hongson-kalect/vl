"""Tách nền hình đứng NPC (game/art/figure_gen/<npc>_<seed>.png) -> game/art/figure/<npc>.png (RGBA, cắt sát) + game/figure-data.js (kích thước tương đối để game đặt cỡ).
Bản chọn nằm ở PICK (seed 3 = bản trái trong bảng xem, 7 = bản phải); đổi PICK rồi chạy lại. Bỏ khung chữ nhật (thành phần liên thông phủ gần hết ảnh) và các mảnh nhỏ.
Chạy: python t115_figures_cut.py"""
import os, sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.abspath(D + '/../../game'); SRC = G + '/art/figure_gen'; OUT = G + '/art/figure'; os.makedirs(OUT, exist_ok=True)
CANVAS_H = 1152
# hệ số cỡ khi đặt lên cảnh (người đứng thẳng ~1.0): model vẽ mỗi người vừa khít khung nên người ngồi/ngồi xổm phải thu nhỏ lại
SC = {'huyen_lenh': 0.74, 'y_su': 0.7, 'chuot': 0.58, 'vo_quan_chu': 0.92, 'boss': 1.1, 'ta_tap_hoa': 0.98, 'tho_ren': 0.98, 'hang_thit': 0.98, 'lao_ban_gao': 0.92, 'ba_lang': 0.9, 'cai_cai': 0.97, 'trieu_van_kim': 0.97,
      'co_lan': 0.94, 'y_nu': 0.95, 'ba_sau': 0.93, 'lao_phuong': 0.95, 'tuu_lau': 0.97, 'de_tu': 1.0}
# bản tạm chọn (tránh khung/ấn/quần đùi); 3 = trái, 7 = phải
PICK = {'huyen_lenh': 3, 'su_gia': 3, 'bo_dau': 3, 'do_dau': 3, 'vo_quan_chu': 3, 'de_tu': 3, 'y_su': 7, 'y_nu': 7, 'hang_thit': 3, 'lao_ban_gao': 7, 'chuot': 7, 'ba_lang': 3, 'chu_com': 3, 'tuan_dinh': 3,
        'trieu_van_kim': 3, 'ho_tam': 7, 'cai_cai': 3, 'tho_ren': 3, 'tuu_lau': 7, 'tieu_dau': 3, 'tlh_bang': 3, 'tlh_dau': 3, 'boss': 3, 'nhi_dau': 3, 'quan_su': 3, 'ta_tap_hoa': 3, 'ba_sau': 3, 'lao_phuong': 3, 'co_lan': 3}


def cut(path, band=0):
    im = Image.open(path).convert('RGB'); a = np.asarray(im).astype(float); H, W = a.shape[:2]
    paper = np.median(np.concatenate([a[:40, :40].reshape(-1, 3), a[:40, -40:].reshape(-1, 3), a[-40:, :40].reshape(-1, 3), a[-40:, -40:].reshape(-1, 3)]), 0)
    d = np.abs(a - paper).sum(2)
    if band: b = int(band * min(H, W)); d[:b] = 0; d[-b:] = 0; d[:, :b] = 0; d[:, -b:] = 0      # dự phòng: xoá dải mép chứa khung
    m = d > 55; m = ndi.binary_closing(m, iterations=3)
    lab, n = ndi.label(m); keep = np.zeros_like(m)
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start; area = int((lab[sl] == i).sum())
        if h >= 0.9 * H and w >= 0.9 * W: continue                  # khung chữ nhật bao quanh ảnh
        if area < 400: continue                                     # mảnh nhỏ, vết mực
        keep |= lab == i
    if not keep.any() and not band: return cut(path, 0.04)
    keep = ndi.binary_fill_holes(keep); keep = ndi.binary_erosion(keep, iterations=1)
    al = ndi.gaussian_filter(keep.astype(float), 1.0); ys, xs = np.where(keep); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.dstack([a, al * 255]).astype(np.uint8); pad = 4; box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad))
    return Image.fromarray(rgba, 'RGBA').crop(box), (box[3] - box[1])


def main():
    roles = {n['id']: n for n in json.load(open(D + '/figure_lib/npc_roles.json', encoding='utf-8'))}; data = {}
    for nid, sd in PICK.items():
        im, hpx = cut(f'{SRC}/{nid}_{sd}.png'); k = 0.6; im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS); im.save(f'{OUT}/{nid}.png', optimize=True)
        data[nid] = {'f': f'art/figure/{nid}.png', 'h': round(hpx / CANVAS_H, 3), 'ar': round(im.width / im.height, 3), 'sc': SC.get(nid, 1.0), 'seed': sd}; print(nid, im.size, data[nid]['h'])
    open(G + '/figure-data.js', 'w', encoding='utf-8').write('// Hình đứng NPC (sinh bởi tools/anh/t115_figures_cut.py): f = file, h = chiều cao tương đối so với khung vẽ gốc (đứng thẳng ~0.85), ar = rộng/cao\nwindow.FIGURES = ' + json.dumps(data, ensure_ascii=False) + ';\n')
    print('đã ghi game/figure-data.js', len(data))


if __name__ == '__main__':
    main()
