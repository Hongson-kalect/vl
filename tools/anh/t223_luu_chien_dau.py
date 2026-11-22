"""t223: LƯU bộ pose chiến đấu đã vẽ (nen_tran/ao) thành thư viện figure_lib/chien_dau/<kiểu>/<loại>_<giới>.png + manifest.json (ID HD.<kiểu>.<giới>.chien_dau.<loại>) + bảng xem + mô tả.
Chạy lại được (ghi đè)."""
import os, sys, shutil, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import t221_inpaint_trang_phuc as X

L = HERE + '/figure_lib'; SRC = L + '/nen_tran/ao'; DST = L + '/chien_dau'; os.makedirs(DST, exist_ok=True)
VK = ['kiem', 'dao', 'tay_khong', 'thuong', 'bua', 'quat']; man = []
for k in X.STYLE:
    os.makedirs(f'{DST}/{k}', exist_ok=True)
    for v in VK:
        for g in ('nu', 'nam'):
            s = f'{SRC}/{k}/{v}_{g}.png'
            if not os.path.exists(s): continue
            d = f'{DST}/{k}/{v}_{g}.png'; shutil.copy(s, d)
            man.append({'id': f'HD.{k}.{g}.chien_dau.{v}', 'kieu': k, 'gioi': g, 'loai_cam': v, 'tu_the': 'chien_dau', 'file': f'chien_dau/{k}/{v}_{g}.png', 'duyet': 'tam_duyet' if v == 'kiem' else 'chua_duyet'})
for f in os.listdir(SRC):
    if f.endswith('.jpg'): shutil.copy(f'{SRC}/{f}', f'{DST}/{f}')
for f in ('mota_v2.tsv', 'DANH-SACH-14-KIEU.md'): shutil.copy(f'{L}/nen_tran/{f}', f'{DST}/{f}')
json.dump(man, open(DST + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(man), 'ảnh ->', DST)
