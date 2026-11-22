"""t233: ĐỔI TÊN hàng loạt (2026-11-22) để tránh trùng tên có thật / gợi Việt Nam: 3 nước + tên con + một số tên riêng vùng Vạn Diệp.
Chạy trong thư mục dự án: python tools/anh/t233_doi_ten.py [--thu]   (--thu: chỉ báo cáo, không ghi). Chỉ sửa file text đang được git theo dõi (git ls-files).
Quy ước giữ nguyên: mã nội bộ (dai_chu, nam_so, bach_viet, PL-DC/PL-BV...) và tên file; chỉ đổi chuỗi hiển thị."""
import os, re, subprocess, sys
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
# (cũ, mới) - dài trước ngắn
MAP = [
 ('Bắc Chu Sơn Lăng', 'Bắc Dực Sơn Lăng'),
 ('Cổ Loa Trại Bản Doanh', 'Thanh Diệp Trại Bản Doanh'), ('Cổ Loa Trại', 'Thanh Diệp Trại'), ('Cổ Loa U Điện', 'Thanh Diệp U Điện'), ('Cổ Loa', 'Thanh Diệp'),
 ('Châu Thổ Sông Sở', 'Châu Thổ Sông Vân'), ('Sông Sở', 'Sông Vân'), ('sông Sở', 'sông Vân'),
 ('ĐẠI CHU', 'ĐẠI DỰC'), ('Đại Chu', 'Đại Dực'), ('Đại chu', 'Đại dực'), ('đại chu', 'đại dực'),
 ('NAM SỞ', 'VÂN THỦY'), ('Nam Sở', 'Vân Thủy'), ('Nam sở', 'Vân thủy'), ('nam sở', 'vân thủy'),
 ('BÁCH VIỆT', 'VẠN DIỆP'), ('Bách Việt', 'Vạn Diệp'), ('Bách việt', 'Vạn diệp'), ('bách việt', 'vạn diệp'),
 ('Việt Lâm', 'Diệp Lâm'), ('Việt Khê', 'Diệp Khê'), ('Hồng Hà Làng', 'Lam Hà Làng'),
 ('Đinh Gia Trang', 'Tắc Gia Trang'), ('Lò Rèn Đinh', 'Lò Rèn Tắc'), ('Lý Gia Trang', 'Quỳ Gia Trang'), ('Lò Rèn Lý', 'Lò Rèn Quỳ'), ('Lê Gia Trang', 'Sâm Gia Trang'), ('Y Quán Lê', 'Y Quán Sâm'),
 ('Ngô Việt', 'Mộc Lâm'), ('Tây Âu', 'Tây Lâm'), ('Lạc Việt', 'Xà Cốc'), ('Điểu Lạc', 'Điệp Cốc'),
]
# Đợt 2 (2026-11-22, người dùng đồng ý đổi cả địa danh có thật / tên gợi tác phẩm): địa danh Trung Quốc, Nhật Bản, tổ chức có thật
MAP += [
 ('Hoàng Hà Thôn', 'Kim Hà Thôn'), ('Trường Giang', 'Trường Vân Giang'), ('Trung Nguyên', 'Trung Dực'),
 ('Biện Kinh', 'Dực Kinh'), ('Kim Lăng', 'Vân Lăng'), ('Lạc Dương', 'Hạc Dương'), ('Cô Tô', 'Cô Lam'), ('Thái Hồ', 'Bích Hồ'),
 ('Nhạn Môn', 'Khuyết Môn'), ('Thái Hành', 'Thạch Hành'), ('Thục Trung', 'Tùng Trung'), ('Côn Lôn', 'Thiên Lôn'), ('Phong Kiều', 'Phong Cầu'),
 ('Tây Vực', 'Tây Cương'), ('Hà Nam', 'Hà Bình'),
 ('Mạc Phủ', 'Huyền Phủ'), ('ĐÔNG DOANH', 'PHÙ HẢI'), ('Đông Doanh', 'Phù Hải'), ('Đông doanh', 'Phù hải'),
 ('Cẩm Y Vệ', 'Huyền Ảnh Vệ'), ('Lục Phiến Môn', 'Ngân Hình Môn'),
]
# danh sách tên (chỉ vùng Vạn Diệp): thay từng phần tử trong ngoặc, bất kể nháy đơn/kép
POOL = [
 (r"""(["'])Âu\1(\s*,\s*)(["'])Lạc\3(\s*,\s*)(["'])Thục\5""", lambda m: f"{m.group(1)}Ngạn{m.group(1)}{m.group(2)}{m.group(3)}Ưu{m.group(3)}{m.group(4)}{m.group(5)}Thục{m.group(5)}"),
 (r"""(["'])Lạc\1(\s*,\s*)(["'])Âu\3(\s*,\s*)(["'])Phù\5""", lambda m: f"{m.group(1)}Mộc{m.group(1)}{m.group(2)}{m.group(3)}Ngạn{m.group(3)}{m.group(4)}{m.group(5)}Phù{m.group(5)}"),
 (r"""(["'])Xích\1(\s*,\s*)(["'])Việt\3(\s*,\s*)(["'])Hồng\5""", lambda m: f"{m.group(1)}Xích{m.group(1)}{m.group(2)}{m.group(3)}Diệp{m.group(3)}{m.group(4)}{m.group(5)}Lam{m.group(5)}"),
 (r"""(["'])Lĩnh\1(\s*,\s*)(["'])Chiêm\3""", lambda m: f"{m.group(1)}Lĩnh{m.group(1)}{m.group(2)}{m.group(3)}Tiêu{m.group(3)}"),
 (r"""(["'])Lạc\1(\s*,\s*)(["'])Âu\3(\s*,\s*)(["'])Đinh\5(\s*,\s*)(["'])Lê\7(\s*,\s*)(["'])Nùng\9(\s*,\s*)(["'])Triệu\11(\s*,\s*)(["'])Mạc\13(\s*,\s*)(["'])Lý\15""",
  lambda m: "'Mộc', 'Ngạn', 'Tắc', 'Sâm', 'Nông', 'Diêu', 'Mạc', 'Quỳ'"),
]
EXT = ('.md', '.json', '.js', '.html', '.py', '.txt', '.csv', '.css', '.tsv', '.sql')
BO = ('tools/anh/t233_doi_ten.py', 'backup/', 'TODO.md', 'DOI-TEN.md')


def main(thu):
    files = subprocess.run(['git', 'ls-files'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout.splitlines()
    dem = Counter(); nf = 0; pool = 0
    for f in files:
        if not f.endswith(EXT) or f.startswith(BO): continue
        p = os.path.join(ROOT, f)
        try: s = open(p, encoding='utf-8', newline='').read()
        except Exception: continue
        t = s
        for a, b in MAP:
            n = t.count(a)
            if n: dem[a] += n; t = t.replace(a, b)
        for pat, fn in POOL:
            t, n = re.subn(pat, fn, t); pool += n
        if t != s:
            nf += 1
            if not thu: open(p, 'w', encoding='utf-8', newline='').write(t)
    print('file đổi:', nf, '| thay trong danh sách tên:', pool)
    for a, b in MAP:
        if dem[a]: print(f'  {dem[a]:5d}  {a} -> {b}')


if __name__ == '__main__': main('--thu' in sys.argv)
