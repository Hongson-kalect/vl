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
tags_nu = json.load(open(f'{H}/thieu_nu/tags.json', encoding='utf-8'))
for g in ('nam', 'nu'):
    R = f'{H}/thieu_{g}/v11'; neo = json.load(open(R + '/neo.json', encoding='utf-8'))['nhan_vat']
    bo = lambda s, k: g == 'nu' and tags_nu.get(s, {}).get(k, {}).get('bo')
    ma = sorted(neo)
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
open(RA + '/d.js', 'w', encoding='utf-8', newline='\n').write('// sinh bởi tools/anh/t315_xuat_lop_web.py\nwindow.CD2 = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('xong', sum(len(f) for _, _, f in os.walk(RA)), 'file')
