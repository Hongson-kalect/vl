"""t210: hậu kỳ + gán ID + xuất manifest cho tab Info của demo.
ID tài sản: HD.<vukhi>.<gioi>.<tuthe>   ví dụ HD.kiem.nam.tan_cong   (HD = hình hành động, trưởng thành).
Ra: demo/anh_hd/<id>.png (đã tách nền), demo/hinh_dong.js (const HD = {...}), the_gioi/du_lieu/hinh_dong_manifest.json.
Chạy: python t210_manifest_hinh_dong.py [--bo-qua-hau-ky]"""
import os, sys, json, glob, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t206_ve_hinh_hanh_dong as V
import t209_hau_ky_hinh_dong as H

D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(D + '/../..'); DEMO = ROOT + '/demo'; ANH = DEMO + '/anh_hd'
os.makedirs(ANH, exist_ok=True)
VK_TEN = {'tay_khong': 'Tay không', 'kiem': 'Kiếm', 'dao': 'Đao', 'thuong': 'Thương/gậy', 'chuy_thu': 'Chủy thủ', 'bua': 'Búa', 'cung': 'Cung'}
TT_TEN = {'dung_im': 'Đứng im', 'tan_cong': 'Tấn công', 'phong_ngu': 'Phòng ngự', 'nga': 'Ngã', 'bo_chay': 'Bỏ chạy'}
# kiểu nhân vật (doc 71 §3) dùng bộ vũ khí nào; kiểu không chiến đấu dùng tay không
KIEU_VK = {'dan_thuong': 'tay_khong', 'van_nhan': 'tay_khong', 'quan_lai': 'tay_khong', 'binh_si': 'thuong', 'kiem_khach': 'kiem', 'dao_khach': 'dao', 'quyen_su': 'tay_khong',
           'dao_si': 'kiem', 'tang_nhan': 'thuong', 'doc_su': 'chuy_thu', 'thich_khach': 'chuy_thu', 'thuong_gia': 'tay_khong', 'tho_ren': 'bua', 'khat_cai': 'thuong',
           'man_toc': 'cung', 'hai_dao': 'dao', 'cung_nu': 'tay_khong'}


def main(bo_qua):
    if not bo_qua: H.main([])
    neo = json.load(open(H.DST + '/neo.json', encoding='utf8')); ids = []
    for f in sorted(glob.glob(V.OUT + '/*_[0-9][0-9].png')):
        n = os.path.basename(f)[:-4]; p = n.split('_')
        if n.startswith('toc_') or len(p) < 4: continue
        # tên: <vukhi (có thể có _)>_<gioi>_<tuthe (có thể có _)>_<seed>
        seed = int(p[-1]); body = n[:-(len(p[-1]) + 1)]
        gioi = next(g for g in ('nam', 'nu') if f'_{g}_' in body); vk, tt = body.split(f'_{gioi}_'); aid = f'HD.{vk}.{gioi}.{tt}'
        if not os.path.exists(f'{H.DST}/{n}.png'): continue
        shutil.copyfile(f'{H.DST}/{n}.png', f'{ANH}/{aid}.png'); kt = V.kiem_tra(__import__('PIL.Image', fromlist=['x']).open(f'{H.DST}/{n}.png').convert('RGBA'))
        nv = neo.get(n); cb = []
        if not nv: cb.append('không thấy mắt đỏ')
        elif kt['mat_do'] < 20: cb.append('mắt quá nhỏ/khó thấy')
        if kt['ao'] < 0.35: cb.append('ít màu áo khoá (khó đổi màu)')
        ids.append(dict(id=aid, vk=vk, gioi=gioi, tt=tt, seed=seed, goc=os.path.relpath(f, ROOT).replace('\\', '/'), file=f'anh_hd/{aid}.png', neo=nv, kt=kt, canh_bao=cb,
                        dung_cho=[k for k, w in KIEU_VK.items() if w == vk],
                        lenh=f'python tools/anh/t206_ve_hinh_hanh_dong.py {vk} {gioi} {seed} {tt}   (xoá {os.path.basename(f)} trước)'))
    HD = dict(vk_ten=VK_TEN, tt_ten=TT_TEN, ids=ids)
    json.dump(HD, open(ROOT + '/the_gioi/du_lieu/hinh_dong_manifest.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    open(DEMO + '/hinh_dong.js', 'w', encoding='utf8').write('// SINH TỰ ĐỘNG bởi tools/anh/t210_manifest_hinh_dong.py\nconst HD = ' + json.dumps(HD, ensure_ascii=False) + ';\n')
    print('manifest', len(ids), 'tài sản;', sum(1 for i in ids if i['canh_bao']), 'có cảnh báo')


if __name__ == '__main__': main('--bo-qua-hau-ky' in sys.argv)
