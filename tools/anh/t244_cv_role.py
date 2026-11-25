"""Sinh demo/chan_dung/cv_role.json: ánh xạ CHỨC VỤ (mọi chuỗi trong DATA.chuc_vu + vai phụ) -> role trang phục (tags.role), tự đoán theo từ khoá.
  node -e "const fs=require('fs');const D=new Function(fs.readFileSync('demo/data.js','utf8')+';return DATA')();fs.writeFileSync('tools/anh/out/cv_list.json',JSON.stringify(D.chuc_vu))"   (nếu cần làm mới danh sách)
  python tools/anh/t244_cv_role.py
Mỗi mục map[cv] = {role, tu_doan}: tu_doan=true là bản tự đoán chưa ai xác nhận; khớp từ khoá nào cũng là tự đoán; không khớp -> dan_thuong + khop=false.
Người dùng sửa tay: đổi "role" và đặt "tu_doan": false. Chạy lại script KHÔNG ghi đè mục có tu_doan=false.
"""
import os, re, json
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, '..', '..', 'demo', 'chan_dung', 'cv_role.json')
RULES = [  # (regex trên chữ thường, role) — mục trước thắng
 (r'am tu', 'ni_co'), (r'hộ pháp', 'ho_phap'), (r'đệ tử .*túi', 'bang_chung'), (r'khất cái', 'khat_cai'),
 (r'thợ dệt', 'tho_may'), (r'thợ rèn|rèn|đúc sư|luyện kim|chưởng lò|phu lò|đại sư phụ|tượng sư|cơ quan sư|khôi lỗi sư|chế tạo|thợ học việc|thợ cả|tay nghề|chủ phường|thợ mỏ|mỏ đầu', 'tho_thu_cong'),
 (r'y sư thuyền|thuyền trưởng|thủy thủ|phu thuyền|hoa tiêu', 'thuy_thu'), (r'hải đạo|thủy tặc|hải chiến|hạm đội|hải bá', 'thuy_tac'),
 (r'đương gia|trại chủ|tiên phong|lâu la', 'son_tac'), (r'đầu mục', 'dau_muc'),
 (r'sát thủ|ám nhẫn|dạ hành|đao khách|mật thám|thám tử|giao liên|tai mắt', 'sat_thu'),
 (r'bang chủ|đà chủ|tứ đại trưởng lão|chấp pháp trưởng lão', 'bang_chu'),
 (r'cẩm y|kim bài|thần bộ|trấn phủ', 'cam_y_ve'), (r'bộ đầu|bổ khoái', 'bo_khoai'),
 (r'thái giám|đại nội tổng quản', 'thai_giam'), (r'hoàng đế|thái tử|vương gia|đại hãn|khả hãn|quốc vương|sa hoàng|phó hãn|hiền vương|hãn vệ', 'hoang_toc'),
 (r'tướng quân|đại tướng|đô đốc', 'tuong_quan'), (r'thống lĩnh|thiên hộ|bách hộ|thiên phu|bách phu|tổng kỳ|chỉ huy|đội trưởng|đoàn trưởng', 'quan_vo'),
 (r'thủ phụ|thượng thư|ngự sử|tri phủ|tri huyện|tuần phủ|nội các|quốc sư', 'quan_van'),
 (r'thị vệ|hộ vệ|cấm quân', 'thi_ve'), (r'binh|lính|kỵ|tượng binh|thần cung|thần cơ', 'binh_linh'),
 (r'tiêu sư|tiêu đầu|tiêu phu|phu xe|thám lộ|tử thủ|tổng tiêu', 'tieu_su'),
 (r'tiểu nhị|học việc', 'tieu_nhi'), (r'chủ quán|chưởng quầy', 'chu_quan'),
 (r'chưởng quỹ|thương nhân|hội trưởng|trướng phòng|thẩm định|hậu cần|lạc đà|thương lộ|kỵ mã|tổng quản (kho|vận|thương)', 'thuong_nhan'),
 (r'độc|cổ sư|cổ vương', 'doc_su'), (r'y sư|thầy lang|dược|đan|thú y|vu y|danh y|các chủ', 'y_su'),
 (r'tăng|phương trượng|thủ tọa|sa di|hành giả|trụ trì|pháp vương|hoạt phật', 'hoa_thuong'),
 (r'đạo|chân nhân|chưởng giáo|giám viện|thái thượng', 'dao_si'),
 (r'giáo chủ|giáo chúng|chấp pháp sứ|đường chủ|hương chủ|thánh nữ', 'giao_do'),
 (r'tạp dịch|tạp nô|thú nô|người dắt', 'phu'), (r'đệ tử|đại sư huynh|đồ đệ|thủ tịch', 'do_de'),
 (r'chưởng môn|trưởng lão|tộc lão|gia lão|đại vu|vu sư|tế ty|đại tế|tàng kinh|chưởng quản', 'ky_nhan'),
 (r'gia chủ|quản gia|quản sự|tổng quản', 'phu_ho'), (r'tù trưởng|tộc trưởng|dân bản|bản tộc|dũng sĩ|chiến binh|đánh thuê', 'bo_toc'),
 (r'mục dân|du mục', 'du_muc'), (r'thú vương|ngự thú|dẫn thú', 'tho_san'), (r'võ sĩ|võ sư|võ tăng', 'vo_si'),
 (r'thư sinh|phiên dịch|lưu trữ|quân sư|mưu sĩ|tiên sinh', 'thu_sinh'), (r'dân làng|dân thường', 'dan_thuong'),
 (r'lãng nhân', 'hiep_khach'), (r'thợ lặn', 'ngu_dan'), (r'thủy lệnh', 'quan_lai'), (r'tùy tùng', 'tay_sai'), (r'đảo chủ|lãnh chúa', 'bang_chu'),
]
NHOM = [['thuong_nhan','chu_quan','tieu_nhi','hang_rong','buon_lau'], ['quan_van','quan_lai','quy_toc','thay_do','thu_sinh'],
        ['quan_vo','tuong_quan','binh_linh','thi_ve','chien_binh','vo_si','cam_y_ve','bo_khoai','tieu_su'], ['hoa_thuong','ni_co','dao_si','giao_do','te_le','ho_phap'],
        ['tho_thu_cong','tho_moc','tho_may','nghe_nhan','dau_bep'], ['y_su','doc_su','thay_boi','ky_nhan'], ['sat_thu','son_tac','thuy_tac','bang_chu','bang_chung','dau_muc','tay_sai'],
        ['khat_cai','luu_dan','nguoi_benh','tu_nhan','phu','dan_thuong','nong_dan','ngu_dan','tho_san'], ['bo_toc','ngoai_toc','du_muc'],
        ['nha_hoan','cung_nu','phi_tan','vu_nu','ca_nu','yeu_nu','phu_ho','hoang_toc','quy_toc'], ['hiep_khach','vo_si','do_de']]
def doan(cv):
    c = cv.lower()
    for rx, role in RULES:
        if re.search(rx, c): return role, True
    return 'dan_thuong', False
def main():
    cvs = set(['Thương nhân', 'Thợ rèn', 'Thầy lang', 'Tiểu nhị', 'Dân làng'])
    for L in json.load(open(os.path.join(D, 'out', 'cv_list.json'), encoding='utf8')).values(): cvs.update(L)
    old = json.load(open(OUT, encoding='utf8')) if os.path.exists(OUT) else {'map': {}}
    mp = {}
    for cv in sorted(cvs):
        o = old['map'].get(cv)
        if o and o.get('tu_doan') is False: mp[cv] = o; continue
        r, ok = doan(cv); mp[cv] = {'role': r, 'tu_doan': True, 'khop': ok}
    json.dump({'ghi_chu': 'map[cv].role = tags.role của trang phục. Sửa tay: đổi role và đặt tu_doan=false. khop=false: không khớp từ khoá, đang là dan_thuong. nhom = các role thay thế nhau khi thiếu ảnh.', 'nhom': NHOM, 'map': mp}, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    open(OUT.replace('.json', '.js'), 'w', encoding='utf8').write('window.CV_ROLE=' + json.dumps(json.load(open(OUT, encoding='utf8')), ensure_ascii=False) + ';')   # bản nạp bằng <script>
    no = [c for c, v in mp.items() if not v['khop']]
    print(len(mp), 'chức vụ;', len(no), 'không khớp:', ' | '.join(no))
main()
