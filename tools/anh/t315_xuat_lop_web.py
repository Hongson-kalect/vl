"""t315: xuất lớp chân dung See-through (v11) cho game: demo/chan_dung2/<giới>/<phần>/<mã>.webp + d.js.
Mỗi lớp đã chỉnh màu (t313.tong) và cắt đúng khung ngực trở lên 528x720 của mẫu, nên game chỉ việc chồng lên nhau (demo/ghep2.js).
Chạy: D:\\AI\\thu-see-through\\venv\\Scripts\\python tools/anh/t315_xuat_lop_web.py    (chạy lại được, ghi đè)"""
import os, json
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
T = {'__file__': H + '/t313_net_truyen_lop.py', '__name__': 't313'}; exec(open(T['__file__'], encoding='utf-8').read(), T)
tong, HOP = T['tong'], T['HOP']
RA = H + '/../../demo/chan_dung2'
# khung web rộng hơn HOP hai bên (vai áo không bị cắt), cùng tâm, cùng tỉ lệ: 822x720; phần 528 giữa đúng khung mẫu
HOP_RONG = ((HOP[0] + HOP[2]) // 2 - 498, HOP[1], (HOP[0] + HOP[2]) // 2 + 498, HOP[3])
PHAN = ['toc_sau', 'trang_phuc', 'toc_ben', 'khuon_mat', 'mui', 'mieng', 'mat', 'may', 'toc_truoc']
def luu(nguon, dich):
    os.makedirs(os.path.dirname(dich), exist_ok=True)
    tong(Image.open(nguon).convert('RGBA')).crop(HOP_RONG).resize((822, 720), Image.LANCZOS).save(dich, quality=86, method=5)
D = {}
# nm32–nm34: vẽ cho dáng béo / già, lớp mặt bị làm mịn mất nếp nhăn và râu, chưa có nhãn → không đem ghép (dùng ảnh nguyên đã chốt thay)
LOAI = {'nm32', 'nm33', 'nm34'}
tags_nu = json.load(open(f'{H}/thieu_nu/tags.json', encoding='utf-8'))
for g in ('nam', 'nu'):
    R = f'{H}/thieu_{g}/v11'; neo = json.load(open(R + '/neo.json', encoding='utf-8'))['nhan_vat']
    bo = lambda s, k: g == 'nu' and tags_nu.get(s, {}).get(k, {}).get('bo')
    ma = [k for k in sorted(neo) if k not in LOAI]
    D[g] = {'mat': ma, 'ao': [k for k in ma if not bo('trang_phuc', k)], 'toc': [k for k in ma if not bo('toc', k)],
            'dau': {k: neo[k]['co_dau'] for k in ma}, 'ct': []}
    for p in PHAN:
        for k in ma: luu(f'{R}/{p}/{k}.png', f'{RA}/{g}/{p}/{k}.webp')
        print(g, p, flush=True)
    for f in sorted(os.listdir(f'{H}/thieu_{g}/chi_tiet')):
        k = f[:-4]; D[g]['ct'].append(k); luu(f'{H}/thieu_{g}/chi_tiet/{f}', f'{RA}/{g}/chi_tiet/{k}.webp')
D['nu']['tp'] = {k: v['than_phan'] for k, v in tags_nu['trang_phuc'].items() if not v.get('bo')}
# nam chưa có tags.json: gắn tạm theo hình (2026-12-25), cùng bộ mã thân phận với nữ
D['nam']['tp'] = {k: v.split() for k, v in {
    'nm01': 'vo_nhan giang_ho tho_san', 'nm02': 'nho_si doc_su quan_lai', 'nm05': 'vo_nhan nho_si binh_dan', 'nm06': 'tho_san son_tac lang_nhan',
    'nm07': 'ma_dao sat_thu', 'nm08': 'khat_cai binh_dan', 'nm09': 'thuong_nhan phu_quy', 'nm10': 'quan_lai giang_ho ma_dao',
    'nm11': 'thuyen_nhan hai_tac lang_nhan', 'nm12': 'nho_si binh_dan co_quan_su', 'nm13': 'giang_ho sat_thu vo_nhan', 'nm14': 'quan_nhan',
    'nm15': 'phu_quy hoang_toc nho_si', 'nm16': 'hoang_toc phu_quy', 'nm17': 'binh_dan thu_cong y_gia', 'nm19': 'binh_dan thuong_nhan tai_mat',
    'nm20': 'son_tac thu_cong vo_nhan', 'nm21': 'son_tac hai_tac', 'nm22': 'son_tac thuong_nhan vo_nhan', 'nm27': 'thu_cong co_quan_su',
    'nm32': 'binh_dan thu_cong thuyen_nhan', 'nm33': 'binh_dan tang_nhan y_gia', 'nm34': 'vo_nhan quan_nhan', 'nm35': 'vo_danh tai_mat lang_nhan',
    'nm36': 'binh_dan y_gia', 'nm37': 'dao_si tang_nhan'}.items()}
# ---- luật ghép theo ghi chú the_gioi/110 (chốt 2026-12-05) ----
# 1. mũ / khăn / mão đi theo thân phận của người vẽ nó; tóc búi, tóc buộc thường thì ai cũng đội được
PHU = json.load(open(f'{H}/../../the_gioi/du_lieu/chan_dung_phu.json', encoding='utf-8'))['anh']
D['nu']['tt'] = {k: v['than_phan'] for k, v in tags_nu['toc'].items() if not v.get('bo')}
MU_NAM = ['nm02', 'nm07', 'nm09', 'nm10', 'nm11', 'nm12', 'nm16', 'nm19', 'nm20', 'nm21', 'nm22', 'nm36']
D['nam']['tt'] = {k: PHU.get(k, {}).get('than_phan') or D['nam']['tp'].get(k, []) for k in MU_NAM}   # mũ theo người vẽ, không theo áo
D['nam']['tt']['nm08'] = ['khat_cai', 'lang_nhan', 'vo_danh']           # tóc bù xù
# 2. người trung niên, người già, người đứng đầu: dùng NGUYÊN ảnh, không tách lớp
NGUYEN = {'nam': ['vaonam/nm03', 'vaonam/nm04'] + [f'vaothem/nm{i}' for i in (23, 24, 25, 26, 28, 29, 30, 31)],
          'nu': [f'vaothem/tn{i}' for i in (38, 39, 40, 41, 42)]}
G = T['G']
for g, ds in NGUYEN.items():
    D[g]['nguyen'] = {}
    for duong in ds:
        k = duong.split('/')[1]; v = PHU[k]
        os.makedirs(f'{RA}/{g}/nguyen', exist_ok=True)
        tong(G['nguyen'](duong)).crop(HOP_RONG).resize((822, 720), Image.LANCZOS).save(f'{RA}/{g}/nguyen/{k}.webp', quality=86, method=5)
        D[g]['nguyen'][k] = {'tuoi': v['tuoi'], 'tp': v['than_phan'], 'vai': v['vai']}
    print(g, 'nguyên', len(ds), flush=True)
open(RA + '/d.js', 'w', encoding='utf-8', newline='\n').write('// sinh bởi tools/anh/t315_xuat_lop_web.py\nwindow.CD2 = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('xong', sum(len(f) for _, _, f in os.walk(RA)), 'file')
