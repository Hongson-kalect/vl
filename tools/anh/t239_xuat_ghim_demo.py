"""t239: XUẤT GHIM BẢN ĐỒ + NỀN VÙNG HOANG DÃ cho demo theo lựa chọn trong figure_lib/chon_anh.json -> demo/anh_nen/ghim/*.webp, demo/anh_nen/{vy,bicanh,ditich}/*.webp, demo/anh_nen/index2.js (window.NEN2).
 - ghim điểm bản đồ: nut:<khuôn_nước> (ảnh nhỏ đã chọn), thelucl:<C-xx>; ghim vùng: hoangda:ghim_vy_<nhóm>, ghim_bicanh_<sinh thái>, ghim_ditich_<sinh thái>
 - nền: hoangda:nen_vy_VY-xx, nen_bicanh_<sinh thái>, nen_ditich_<sinh thái> (xoá dấu ấn rìa như t236)
Chạy: python t239_xuat_ghim_demo.py"""
import os, sys, json
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t236_xuat_nen_demo as X

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; DST = os.path.abspath(HERE + '/../../demo/anh_nen')
for d in ('ghim', 'vy', 'bicanh', 'ditich'): os.makedirs(f'{DST}/{d}', exist_ok=True)


def ghim(src, dst, px=112):
    im = Image.open(src).convert('RGBA'); im.thumbnail((px, px), Image.LANCZOS); im.save(dst, quality=88)


def canh(src, dst):
    im = Image.open(src).convert('RGB'); bx = X.vung_dau_an(im); X.to_lai(im, bx).resize((1280, 720), Image.LANCZOS).save(dst, quality=82)


def them_dd_va_ban_do(N, S):
    """Icon 44 loại địa điểm bên trong (ảnh nhỏ đã chọn ở tab 'Địa điểm bên trong') + ảnh bản đồ thế giới tạm (giảm sáng)."""
    from PIL import ImageEnhance
    os.makedirs(f'{DST}/dd', exist_ok=True); N['dd'] = []
    for k, v in S.items():
        tab, key = k.split(':', 1)
        if tab == 'trong': ghim(f'{L}/dia_diem_trong/cat/{key}_{v}.webp', f'{DST}/dd/{key}.webp', 112); N['dd'].append(key)
    bd = Image.open(HERE + '/../../the_gioi/ban_do/ban_do_nen_chon.png').convert('RGB')
    ImageEnhance.Brightness(bd).enhance(0.62).save(f'{DST}/ban_do_the_gioi.webp', quality=86)


def main():
    S = json.load(open(L + '/chon_anh.json', encoding='utf-8')); N = {'ghim': {'nut': [], 'tl': [], 'vy': [], 'bicanh': [], 'ditich': []}, 'vy': [], 'vy_nhom': {}, 'bicanh': [], 'ditich': []}
    for k, v in S.items():
        tab, key = k.split(':', 1)
        if tab == 'nut': ghim(f'{L}/dia_diem/cat/{key}_{v}.webp', f'{DST}/ghim/nut_{key}.webp'); N['ghim']['nut'].append(key)
        elif tab == 'thelucl': ghim(f'{L}/the_luc_lon/cat/{key}_{v}.webp', f'{DST}/ghim/tl_{key}.webp'); N['ghim']['tl'].append(key)
        elif tab == 'hoangda':
            kind, rest = key.split('_', 1)               # ghim | nen
            loai, name = rest.split('_', 1)               # vy | bicanh | ditich
            if kind == 'ghim': ghim(f'{L}/vung_hoang_da/cat/{loai}_{name}_{v}.webp', f'{DST}/ghim/{loai}_{name}.webp'); N['ghim'][loai].append(name)
            else: canh(f'{L}/vung_hoang_da/scene/{loai}_{name}_{v}.png', f'{DST}/{loai}/{name}.webp'); N[loai].append(name)
    them_dd_va_ban_do(N, S)
    man = json.load(open(L + '/vung_hoang_da/manifest.json', encoding='utf-8')); N['vy_nhom'] = man['vy_nhom_icon']
    open(DST + '/index2.js', 'w', encoding='utf-8').write('window.NEN2 = ' + json.dumps(N, ensure_ascii=False) + ';\n')
    print('dd', len(N['dd']), '| ghim', {k: len(v) for k, v in N['ghim'].items()}, '| nền vy', len(N['vy']), 'bicanh', len(N['bicanh']), 'ditich', len(N['ditich']))


if __name__ == '__main__': main()
