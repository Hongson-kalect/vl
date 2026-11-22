"""t181: kho họ-tên theo vùng văn hoá (thuần Hán-Việt).
Ra: the_gioi/du_lieu/kho_ten.json, kho_ten.js.txt (khối JS) và tự dán vào demo/demo.js (dòng const KHO_TEN)."""
import json, re

DC_HO = ['Triệu', 'Lý', 'Vương', 'Trần', 'Chu', 'Tiêu', 'Thẩm', 'Hà', 'Lục', 'Mạnh', 'Tống', 'Dương', 'Hoàng', 'Phùng', 'Cao', 'Đinh',
         'Kiều', 'Nghiêm', 'Phạm', 'Quách', 'Thạch', 'Ôn', 'Mộ Dung', 'Âu Dương']
DEM = ['Văn', 'Kiến', 'Hữu', 'Minh', 'Quang', 'Bảo', 'Thanh', 'Nhật', 'Khắc', 'Gia', 'Tú', 'Hồng', 'Ngọc', 'Thu', 'Phương', 'Đức', 'Thế', 'Xuân']
TEN = ['Đạt', 'Sơn', 'Phúc', 'Triết', 'Hải', 'Long', 'Tùng', 'Lâm', 'Nghĩa', 'Huy', 'Anh', 'Nhung', 'Lan', 'Hà', 'Linh', 'Phong', 'Vũ', 'Khải',
       'Thảo', 'Mai', 'Quân', 'Bách', 'Trúc', 'Hạc']
DEM2 = DEM + ['Hoài', 'Tư', 'Duy', 'Kỳ', 'Thiên', 'Vĩnh', 'Tử', 'Cảnh']
TEN2 = TEN + ['Cẩn', 'Duệ', 'Hiên', 'Kiệt', 'Lăng', 'Dật', 'Thần', 'Tuấn', 'Yến', 'Chi', 'Dao', 'Hòa']

KHO = {
    'dai_chu': {'mau': 'ho dem ten', 'ho': DC_HO + ['Tạ', 'Lương', 'Bùi', 'Từ', 'Thái', 'Khâu', 'Đỗ', 'Mai', 'Tôn', 'Cát', 'Nhạc', 'Triệu Kim'], 'dem': DEM2, 'ten': TEN2},
    'nam_so': {'mau': 'ho dem ten', 'ho': ['Cố', 'Giang', 'Đường', 'Bạch', 'Tô', 'Phó', 'Văn', 'Kỷ', 'Lâm', 'Thôi', 'Diệp', 'Hứa', 'Hạ', 'Sở', 'Ngụy',
                                           'Kinh', 'Từ', 'Thái', 'Đàm', 'Lữ', 'Dung', 'Lạc', 'Nghê', 'Tào'], 'dem': DEM2, 'ten': TEN2},
    'thiet_lan': {'mau': 'ho dem ten', 'ho': ['Khắc Liệt', 'Thiết Mộc', 'Hô Diên', 'Ô Hoàn', 'Tát Mãn', 'Đột Khuyết', 'Hãn Hải', 'Bột Nhĩ', 'Khất Nhan',
                                               'Tư Mã Lạt', 'Hoàn Nhan', 'Thát Đạt', 'Mông Lạt', 'Ngột Lương', 'Xích Lặc', 'Hồ Lỗ', 'Bạt Dã', 'Mộc Lặc'],
                  'dem': ['Đột', 'Hổ', 'Lang', 'Báo', 'Ưng', 'Kiệt', 'Phong', 'Nham', 'Huyết', 'Sương', 'Hùng', 'Dã', 'Liệt', 'Sát', 'Kình', 'Hạp'],
                  'ten': ['Hãn', 'Cốt', 'Mãnh', 'Thiết', 'Sách', 'Cáp', 'Tắc', 'Khuê', 'Bột', 'Lỗ', 'Tháp', 'Cảnh', 'Tuyết', 'Nhận', 'Hống', 'Đồ', 'Kỳ',
                          'Vương', 'Lạc', 'Mạc', 'Thạch', 'Vọng']},
    'sa_da': {'mau': 'ho dem ten', 'ho': ['Kim Sa', 'Hỏa Tầm', 'An', 'Khang', 'Thạch', 'Mễ', 'Tào', 'Sa', 'Hô Thích', 'Cao Xương', 'Quy Tư', 'Vu Điền',
                                           'Sơ Lặc', 'Thiện Thiện', 'Y Ngô', 'Bồ Xương', 'Ô Tôn', 'Đại Uyển'],
              'dem': ['Hãn', 'Lạc', 'Bạc', 'Ốc', 'Tháp', 'Mạc', 'Hoàng', 'Thổ', 'Ngọc', 'Lạp', 'Mạn', 'Khải', 'Ba', 'Cát', 'Hạt', 'Nhật'],
              'ten': ['Đạt', 'Lực', 'Ni', 'Vân', 'Mạn', 'Tác', 'Đồ', 'Khoa', 'Tử', 'Lan', 'Kỳ', 'Bảo', 'Duệ', 'Hãn', 'Thắng', 'Thiên', 'Tinh', 'Y',
                      'Thạch', 'Sa', 'Hồng', 'Lạc']},
    'bach_viet': {'mau': 'ho dem ten', 'ho': ['Ngạn', 'Ưu', 'Thục', 'Linh Nhĩ', 'Mạc', 'Đồng', 'Lang', 'Mãng', 'Bản', 'Miêu', 'Điền', 'Khê', 'Đại Vu',
                                               'Thạch Khê', 'Hồ Điệp', 'Cổ', 'Mộc Lâm', 'Tây Lâm', 'Xà Cốc', 'Điệp Cốc'],
                  'dem': ['Mộc', 'Vân', 'Độc', 'Thảo', 'Lâm', 'Khê', 'Thủy', 'Mãng', 'Sương', 'Diệp', 'Lộc', 'Tiêu', 'Đằng', 'Yên', 'Cốc', 'Nguyệt'],
                  'ten': ['Sơn', 'Giáng', 'Ngải', 'Điệp', 'Hạc', 'Lục', 'Quỳnh', 'Tiêu', 'Lan', 'Nhụy', 'Thanh', 'Trúc', 'Sinh', 'Dạ', 'Linh', 'Chi',
                          'Thảo', 'Ảnh', 'Phượng', 'Du', 'Ân', 'Lộ']},
    # Tuyết Sơn: pháp hiệu = pháp hệ + pháp danh hai âm (không họ)
    'tuyet_son': {'mau': 'ho dem ten', 'ho': ['Từ', 'Quảng', 'Viên', 'Vô', 'Chính', 'Diệu', 'Đại', 'Định', 'Vĩnh', 'Thanh', 'Kim', 'Bạch', 'Thiện', 'Tối',
                                               'Hoằng', 'Liên', 'Mật', 'Đàn'],
                  'dem': ['Tịnh', 'Huệ', 'Giác', 'Minh', 'Pháp', 'Niệm', 'Tuệ', 'Chân', 'Như', 'Hải', 'Tâm', 'Nguyên', 'Duyên', 'Ngộ', 'Hạnh', 'Nhẫn'],
                  'ten': ['Không', 'Đức', 'Viễn', 'Trí', 'Thường', 'Lạc', 'Giới', 'Định', 'Tịch', 'Quang', 'Bi', 'Nguyện', 'Nghiệp', 'Trụ', 'An',
                          'Thanh', 'Hải', 'Trực', 'Giải', 'Chứng', 'Sinh', 'Đạo']},
    'dong_doanh': {'mau': 'ho dem ten', 'ho': ['Tùng Sinh', 'Hải Du', 'Triều Tịch', 'Xích Tiêu', 'Bích Hải', 'Thủy Nguyệt', 'Thanh Phong', 'Huyền Phủ',
                                                'Đằng Nguyên', 'Thạch Xuyên', 'Sơn Bản', 'Lâm Hạ', 'Mộc Thôn', 'Tiểu Dã', 'Cao Kiều', 'Điền Trung',
                                                'Bình Thủ', 'Sâm Nghiêm'],
                   'dem': ['Thái', 'Kiếm', 'Nhất', 'Tam', 'Dã', 'Cửu', 'Hải', 'Phong', 'Thủy', 'Liên', 'Ảnh', 'Chiếu', 'Nguyệt', 'Tử', 'Tín', 'Đạo'],
                   'ten': ['Lang', 'Hùng', 'Tử', 'Ngộ', 'Tín', 'Đạo', 'Nhẫn', 'Quang', 'Trực', 'Kiên', 'Dũng', 'Thái', 'Mã', 'Tả', 'Vệ', 'Môn',
                           'Trượng', 'Tế', 'Nhất', 'Nhĩ', 'Thảo', 'Tảo']},
}

out = {'trang_thai': 'DE XUAT 2026-11-21', 'ghi_chu': 'Thuần Hán-Việt; mỗi quốc gia một kho; chủng tộc dùng kho vùng văn hoá của mình (01 §3).', 'kho': KHO}
json.dump(out, open(r'D:\Code\Game\the_gioi\du_lieu\kho_ten.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for k, v in KHO.items():
    print(k, len(v['ho']) * len(v['dem']) * len(v['ten']))
js = 'const KHO_TEN = ' + json.dumps(KHO, ensure_ascii=False) + ';'
open(r'D:\Code\Game\the_gioi\du_lieu\kho_ten.js.txt', 'w', encoding='utf8').write(js)
# dán vào demo.js
p = r'D:\Code\Game\demo\demo.js'
s = open(p, encoding='utf8').read()
a = s.index('const KHO_TEN')
b = s.index('\n', a)
s = s[:a] + js + s[b:]
open(p, 'w', encoding='utf8').write(s)
