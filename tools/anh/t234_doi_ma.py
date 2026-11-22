"""t234: ĐỔI MÃ NỘI BỘ + TÊN FILE theo tên mới (2026-11-22; tiếp t233): dai_chu->dai_duc, nam_so->van_thuy, bach_viet->van_diep, dong_doanh->phu_hai, mã 2 chữ DC/NS/BV/DD -> DR/VT/VD/PH,
slug địa danh/tổ chức (nhan_mon, thai_ho, thai_hanh, tay_vuc, mac_phu, cam_y_ve, luc_phien_mon) và tên hiển thị 'Vân Lăng' -> 'Vân Cảng' (tránh trùng 'Văn Lang').
Chạy ở thư mục dự án: python tools/anh/t234_doi_ma.py [--thu]. Đổi nội dung file text đang được git theo dõi, đổi tên file/thư mục (git mv; ảnh chưa theo dõi: os.rename), sửa khoá `figure_lib/chon_anh.json`."""
import os, re, subprocess, sys, json
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SLUG = [('dai_chu', 'dai_duc'), ('dai-chu', 'dai-duc'), ('nam_so', 'van_thuy'), ('nam-so', 'van-thuy'), ('bach_viet', 'van_diep'), ('bach-viet', 'van-diep'), ('dong_doanh', 'phu_hai'), ('dong-doanh', 'phu-hai'),
        ('nhan_mon', 'khuyet_mon'), ('thai_ho', 'bich_ho'), ('thai_hanh', 'thach_hanh'), ('tay_vuc', 'tay_cuong'), ('mac_phu', 'huyen_phu'), ('mac-phu', 'huyen-phu'),
        ('cam_y_ve', 'huyen_anh_ve'), ('cam-y-ve', 'huyen-anh-ve'), ('luc_phien_mon', 'ngan_hinh_mon'), ('luc-phien-mon', 'ngan-hinh-mon')]
CODE = {'DC': 'DR', 'NS': 'VT', 'BV': 'VD', 'DD': 'PH'}
TEXT = [('Vân Lăng', 'Vân Cảng'), ('VÂN LĂNG', 'VÂN CẢNG')]
EXT = ('.md', '.json', '.js', '.html', '.py', '.txt', '.csv', '.css', '.tsv', '.sql', '.sh', '.svg', '.yml', '.yaml', '.xml')
BO = ('tools/anh/t233_doi_ten.py', 'tools/anh/t234_doi_ma.py', 'TODO.md', 'DOI-TEN.md', 'backup/')
SL = [(re.compile(r'(?<![A-Za-z0-9])' + re.escape(a) + r'(?![A-Za-z0-9])'), b) for a, b in SLUG]
R_PAIR = re.compile(r"'(DC|NS|BV|DD)'(\s*:\s*)'(dai_chu|nam_so|bach_viet|dong_doanh)'")
R_PFX = re.compile(r"(?<![A-Za-z0-9])(PL|DP)-(DC|NS|BV|DD)(?=[-'\"\s,)\]\}])")
R_MA = re.compile(r"ma='(NS|BV|DD)'")
PAIR_SLUG = {'dai_chu': 'dai_duc', 'nam_so': 'van_thuy', 'bach_viet': 'van_diep', 'dong_doanh': 'phu_hai'}


def sua(s):
    s = R_PAIR.sub(lambda m: f"'{CODE[m.group(1)]}'{m.group(2)}'{PAIR_SLUG[m.group(3)]}'", s)
    s = R_PFX.sub(lambda m: f'{m.group(1)}-{CODE[m.group(2)]}', s)
    s = R_MA.sub(lambda m: f"ma='{CODE[m.group(1)]}'", s)
    for rx, b in SL: s = rx.sub(b, s)
    for a, b in TEXT: s = s.replace(a, b)
    return s


def ten_moi(name):
    for rx, b in SL: name = rx.sub(b, name)
    return name


def main(thu):
    files = subprocess.run(['git', 'ls-files'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout.splitlines()
    nf = 0
    for f in files:
        if not f.endswith(EXT) or f.startswith(BO): continue
        p = os.path.join(ROOT, f)
        try: s = open(p, encoding='utf-8', newline='').read()
        except Exception: continue
        t = sua(s)
        if t != s:
            nf += 1
            if not thu: open(p, 'w', encoding='utf-8', newline='').write(t)
    print('nội dung đổi:', nf, 'file')
    mv = []
    for f in files:
        d, b = os.path.split(f); nb = ten_moi(os.path.splitext(b)[0]) + os.path.splitext(b)[1]
        if nb != b and not f.startswith(BO): mv.append((f, os.path.join(d, nb).replace('\\', '/')))
    for a, b in mv:
        print('  git mv', a, '->', b)
        if not thu: subprocess.run(['git', 'mv', a, b], cwd=ROOT, check=True)
    # ảnh chưa theo dõi
    n2 = 0
    for base in ('tools/anh/figure_lib',):
        for r, ds, fs in os.walk(os.path.join(ROOT, base)):
            for x in fs:
                nx = ten_moi(os.path.splitext(x)[0]) + os.path.splitext(x)[1]
                if nx != x:
                    n2 += 1
                    if not thu: os.rename(os.path.join(r, x), os.path.join(r, nx))
    print('ảnh đổi tên:', n2)
    ck = os.path.join(ROOT, 'tools/anh/figure_lib/chon_anh.json')
    if os.path.exists(ck):
        d = json.load(open(ck, encoding='utf-8')); nd = {ten_moi(k): v for k, v in d.items()}
        if nd != d and not thu: json.dump(nd, open(ck, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('khoá lựa chọn:', len(d), '->', len(nd))


if __name__ == '__main__': main('--thu' in sys.argv)
