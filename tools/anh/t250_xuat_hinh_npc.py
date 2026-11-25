"""t250: xuất HÌNH NHỎ NPC (faceless, theo kiểu trang phục) cho demo point&click.
Nguồn: figure_lib/dung_im/<kiểu>/dung_im_<nam|nu>.png (14 kiểu x 2 giới, nền magenta, 512x768).
Ra: demo/anh_npc/<kiểu>_<giới>.webp (RGBA, cao <= 480, cùng một tỉ lệ co cho mọi ảnh) + demo/anh_npc/index.js (manifest ANH_NPC).
Role của chân dung ghép (43 role trong demo/chan_dung/cv_role.json) -> kiểu hình; lui=1 khi role không có hình riêng (dùng kiểu gần nghĩa).
Chạy: PYTHONIOENCODING=utf-8 python t250_xuat_hinh_npc.py   (thêm 'sheet' để ghép bảng kiểm tools/anh/out/t250_bang.jpg)"""
import os, sys, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import t229_dia_diem_hinh as T

SRC = HERE + '/figure_lib/dung_im'; OUT = HERE + '/../../demo/anh_npc'; H = 480
KIEU = ['binh_si', 'cung_nu', 'dan_thuong', 'dao_si', 'doc_su', 'hai_dao', 'khat_cai', 'man_toc', 'quan_lai', 'tang_nhan', 'thich_khach', 'tho_ren', 'thuong_gia', 'van_nhan']
# role (tags.role của trang phục ghép) -> (kiểu hình, lui). lui=0: đúng nghĩa; lui=1: gần nghĩa (chưa có hình riêng)
ROLE = {
 'thuong_nhan': ('thuong_gia', 0), 'chu_quan': ('thuong_gia', 0), 'hang_rong': ('thuong_gia', 0), 'buon_lau': ('thuong_gia', 0), 'phu_ho': ('thuong_gia', 1), 'tieu_nhi': ('dan_thuong', 1),
 'quan_van': ('quan_lai', 0), 'quan_lai': ('quan_lai', 0), 'quy_toc': ('quan_lai', 1), 'hoang_toc': ('quan_lai', 1), 'bang_chu': ('quan_lai', 1),
 'thu_sinh': ('van_nhan', 0), 'thay_do': ('van_nhan', 0), 'ky_nhan': ('van_nhan', 1), 'do_de': ('van_nhan', 1),
 'quan_vo': ('binh_si', 0), 'tuong_quan': ('binh_si', 0), 'binh_linh': ('binh_si', 0), 'thi_ve': ('binh_si', 0), 'chien_binh': ('binh_si', 0), 'vo_si': ('binh_si', 0), 'cam_y_ve': ('binh_si', 0), 'bo_khoai': ('binh_si', 0), 'tieu_su': ('binh_si', 0),
 'hoa_thuong': ('tang_nhan', 0), 'ni_co': ('tang_nhan', 0),
 'dao_si': ('dao_si', 0), 'giao_do': ('dao_si', 1), 'ho_phap': ('dao_si', 1), 'te_le': ('dao_si', 1),
 'tho_thu_cong': ('tho_ren', 0), 'tho_may': ('tho_ren', 1),
 'doc_su': ('doc_su', 0), 'y_su': ('doc_su', 1),
 'sat_thu': ('thich_khach', 0), 'hiep_khach': ('thich_khach', 0), 'tay_sai': ('thich_khach', 1),
 'khat_cai': ('khat_cai', 0), 'bang_chung': ('khat_cai', 1),
 'bo_toc': ('man_toc', 0), 'du_muc': ('man_toc', 1), 'dau_muc': ('man_toc', 1),
 'son_tac': ('hai_dao', 1), 'thuy_tac': ('hai_dao', 0),
 'dan_thuong': ('dan_thuong', 0), 'ngu_dan': ('dan_thuong', 0), 'tho_san': ('dan_thuong', 1), 'phu': ('dan_thuong', 0), 'thuy_thu': ('dan_thuong', 1),
 'thai_giam': ('cung_nu', 1),
}

def xuat():
    os.makedirs(OUT, exist_ok=True); files = {}
    for k in KIEU:
        for g in ('nam', 'nu'):
            fn = f'{SRC}/{k}/dung_im_{g}.png'
            if not os.path.exists(fn): continue
            a = T.khu_hong(T.tach_nen2(Image.open(fn).convert('RGB')))
            bb = a.getbbox()
            if not bb: continue
            a = a.crop(bb); s = H / 768.0      # cùng một tỉ lệ co cho mọi ảnh để chiều cao tương đối giữ nguyên
            a = a.resize((max(1, round(a.width * s)), max(1, round(a.height * s))), Image.LANCZOS)
            name = f'{k}_{g}.webp'; a.save(f'{OUT}/{name}', quality=88, method=6); files[f'{k}|{g}'] = [name, a.width, a.height]
    cv = json.load(open(HERE + '/../../demo/chan_dung/cv_role.json', encoding='utf-8'))['map']
    roles = sorted({v['role'] for v in cv.values()}); thieu = [r for r in roles if r not in ROLE]
    if thieu: print('CẢNH BÁO role chưa có trong bảng:', thieu)
    man = {'dir': 'anh_npc/', 'file': files, 'role': {r: list(ROLE.get(r, ('dan_thuong', 1))) for r in roles}, 'kieu': KIEU}
    open(OUT + '/index.js', 'w', encoding='utf-8').write('window.ANH_NPC = ' + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + ';\n')
    n = sum(1 for r in roles if ROLE.get(r, ('', 1))[1]); print(f'{len(files)} ảnh; {len(roles)} role, {n} role dùng kiểu gần nghĩa')

def sheet():
    fs = sorted(f for f in os.listdir(OUT) if f.endswith('.webp')); W = 7; cw, ch = 100, 150
    im = Image.new('RGB', (W * cw, ((len(fs) + W - 1) // W) * ch), (225, 215, 195))
    for i, f in enumerate(fs):
        a = Image.open(f'{OUT}/{f}').convert('RGBA'); a.thumbnail((cw - 4, ch - 4)); x, y = (i % W) * cw + (cw - a.width) // 2, (i // W) * ch + ch - a.height - 2
        im.paste(a, (x, y), a)
    os.makedirs(HERE + '/out', exist_ok=True); im.save(HERE + '/out/t250_bang.jpg', quality=85); print('bảng:', HERE + '/out/t250_bang.jpg')

if __name__ == '__main__':
    xuat()
    if 'sheet' in sys.argv: sheet()
