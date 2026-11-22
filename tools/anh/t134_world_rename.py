"""Áp bảng đổi tên (đề xuất) lên dữ liệu sạch the_gioi/du_lieu/*.json (chuỗi văn bản). Bỏ qua: doi_ten.json, trường ten_cu / hop_nhat_tu. Chạy sau t131, t132; trước t133. Sửa REPL rồi chạy lại toàn chuỗi để đổi ý (chạy lại từ t131 vì t131/t132 ghi đè dữ liệu)."""
import json, glob, os, re
D = r'D:\Code\Game\the_gioi\du_lieu'
REPL = [('Thiếu Thất Sơn (Thiếu Lâm)', 'Thiền Sơn Tự'), ('Nam Thiếu Lâm Phân Viện', 'Nam Viên Thiền Tự'), ('Võ Đang Chân Truyền Phái', 'Huyền Cực Tông'), ('Thái Cực Tung Sơn Tông', 'Huyền Cực Tông'), ('Thiên Lôn Hàn Mai Kiếm Tông', 'Hàn Mai Kiếm Tông'), ('Côn Lân Kiếm Các', 'Hàn Mai Kiếm Tông'), ('Cô Lam Mộ Dung Thị', 'Cô Lam Yến Gia'), ('Tùng Trung Đường Môn', 'Tùng Trung Ám Vũ Môn'), ('Tung Sơn Kiếm Phái', 'Hạo Nhạc Kiếm Phái'),
        ('Liễu Sinh Tân Âm Đạo Tràng', 'Tùng Sinh Kiếm Đạo Quán'), ('Liễu Sinh', 'Tùng Sinh'), ('Giáng Long Thập Bát Chưởng', 'Thập Bát Thủy Chưởng'), ('Đả Cẩu Bổng', 'Khất Trượng Pháp'), ('Kha Trấn Ác', 'Cố Phá Sơn'), ('Diệt Tuyệt Sư Thái', 'Tuyệt Trần Sư Thái'), ('Mộ Dung Phục', 'Yến Thanh Phong'), ('Lục Vô Song', 'Lục Thanh Dương'), ('Độc Cô Cổ Vương', 'Độc Lan Cổ Vương'), ('Đường Lão Thái Thái', 'Ám Vũ Lão Thái Thái'),
        ('Cửu Dương', 'Cửu Viêm'), ('Dịch Cân Kinh', 'Dịch Cốt Kinh'), ('Thánh Thành Luân Đôn', 'Thánh Thành Bạch Đài'), ('Luân Đôn', 'Bạch Đài'), ('Cái Bang', 'Khất Hành Bang'), ('Nga Mi', 'Thanh Loan'), ('Thiếu Lâm', 'Thiền Sơn'), ('Võ Đang', 'Huyền Cực'), ('Chấn Hải', 'Trấn Hải'), ('Đường Môn', 'Ám Vũ Môn'), ('Mộ Dung', 'Yến')]
SKIP = {'ten_cu', 'hop_nhat_tu'}
def fix(o, key=None):
    if isinstance(o, str): 
        for a, b in REPL: o = o.replace(a, b)
        return o
    if isinstance(o, list): return [fix(x) for x in o] if key not in SKIP else o
    if isinstance(o, dict): return {k: (fix(v, k) if k not in SKIP else v) for k, v in o.items()}
    return o
n = 0
for f in glob.glob(D + '/*.json'):
    if os.path.basename(f) in ('doi_ten.json',): continue
    o = json.load(open(f, encoding='utf-8')); o2 = fix(o)
    if o2 != o: json.dump(o2, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); n += 1
print('đã đổi tên trong', n, 'file')
