# -*- coding: utf-8 -*-
"""t181: QUY TẮC SỰ KIỆN (đã duyệt 2026-11-20): nhóm loại trừ theo thưởng độc nhất / thưởng cuối, từ chối sự kiện, mô phỏng dừng ở lựa chọn, tag ẩn theo mã sự kiện.
Ghi the_gioi/du_lieu/quy_tac_su_kien.json (quy tắc + nhóm loại trừ tính từ dữ liệu). Chạy lại khi sửa t163, t165-t180."""
import json, os, re, collections
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
L = lambda f: json.load(open(DL + '/' + f, encoding='utf-8'))
SRC = {'co_duyen': L('co_duyen.json'), 'mau_nho': L('co_duyen_mau_the_luc.json'), 'mau_cao': L('co_duyen_mau_cao_tang.json'), 'viet_tay': L('co_duyen_viet_tay_the_luc.json'), 'the_gioi': L('co_duyen_the_gioi.json')}
UNI = {'thu_cuoi': 'id', 'nhan_tru_vat': 'id', 'hoc_than_cong': 'id', 'hoc_cong_thuc': 'id'}   # thưởng độc nhất (mỗi người chơi một lần)
grp = collections.defaultdict(set)
def walk(o, code):
    if isinstance(o, dict):
        if o.get('loai') in UNI:
            v = o.get(UNI[o['loai']])
            if v and not str(v).startswith('{'): grp[(o['loai'], v)].add(code)
        for v in o.values(): walk(v, code)
    elif isinstance(o, list):
        for v in o: walk(v, code)
dau_an = {}
for s, d in SRC.items():
    for k in ('lap_lai', 'khong_lap_lai', 'chuoi', 'mau'):
        for x in d.get(k, []):
            code = x.get('id') or x.get('ma'); walk(x, code)
            for t in re.findall(r'\{"loai": "dau_an", "ma": "([a-z0-9_]+)", "mo_ta": "([^"]*)"', json.dumps(x, ensure_ascii=False)): dau_an[t[0]] = dau_an.get(t[0]) or t[1]
nhom = []
for (loai, v), codes in sorted(grp.items(), key=lambda kv: -len(kv[1])):
    if len(codes) > 1: nhom.append({'khoa': '%s:%s' % (loai, v), 'thuong': {'loai': loai, 'id': v}, 'su_kien': sorted(codes), 'so_su_kien': len(codes)})
nang = sorted(k for k, v in dau_an.items() if v)
out = {'trang_thai': 'da_duyet_2026-11-20', 'ghi_chu': 'Quy tắc sự kiện. nhom_loai_tru tính từ dữ liệu (mã mẫu / chuỗi cùng cấp một thưởng độc nhất). Khi chạy ván, mỗi instance của cùng thưởng vào cùng nhóm.',
       'nhom_loai_tru': {'quy_tac': 'Chỉ MỘT sự kiện trong một nhóm được kích hoạt cho mỗi người chơi. KHOÁ khi sự kiện BẮT ĐẦU; mở lại nếu bỏ giữa chừng hoặc trả lại thưởng; đóng hẳn khi hoàn tất. Sự kiện khác cùng nhóm không kích hoạt (không đổi sang thưởng bù).',
                         'ap_dung_cho': 'thưởng độc nhất (thú cưỡi, nhẫn trữ vật, thần công, công thức) và thưởng cuối cùng của chuỗi', 'nhom': nhom},
       'tu_choi_su_kien': {
           'chua_bat_dau': 'bỏ tự do, không mất gì',
           'dang_lam': {'xoa': ['hao_cam do su kien cap', 'tag_an do su kien cap', 'quan_he do su kien cap'], 'giu': ['dau_an (hanh vi da xay ra); them dau_an bo_giua_chung', 'thuong_buoc da nhan o cac buoc truoc'], 'tra_lai': ['vat ung truoc'],
                        'thu_han_nhe': 'chỉ khi bên kia đã đầu tư (nhận lời có hạn, người cần cứu, vật ứng trước); mức thù tăng theo tiến độ, theo 40 §0'},
           'da_hoan_tat': 'không từ chối được; chỉ có thể TRẢ LẠI thưởng: mất thưởng và các quan hệ đi kèm; nhóm loại trừ của thưởng đó mở lại'},
       'mo_phong': {'khong_kich_hoat_su_kien_moi': True, 'tua_nhanh': ['den_vi_tri', 'cho', 'thu_thap', 'nop_vat', 'noi_chuyen', 'chien_dau(tinh nhanh 33 §5)'], 'dung_hoi_nguoi_choi': ['lua_chon (moi buoc)', 'mau thap', 'phuc_kich', 'thuong_tich nang'],
                    'khong_tu_chon_thay_nguoi_choi': True, 'tu_hanh_an_toan': 'chỉ làm tuỳ chọn về sau, không mặc định'},
       'tag_an_theo_ma_su_kien': {'quy_tac': 'Khi người chơi HOÀN TẤT hoặc BỎ một sự kiện, hệ thống gắn tag ẩn "ky_uc:<ma_su_kien>" lên người chơi. NPC / thế lực liên quan (cùng thế lực, cùng gia tộc, cùng khu) có thể "nhận ra" người chơi qua tag này và các dấu ấn cùng sự kiện.',
                                  'vi_du_nhan_ra': 'sau chuỗi giúp thiếu chủ, người cùng thế lực gặp lại gọi bạn là "ân nhân" hoặc "kẻ phản bội" tuỳ dấu ấn; cần thêm cực tính dấu ấn (xem doc 55 §5)',
                    'dau_an_hang_nang': {'so_luong': len(nang), 'ghi_chu': 'dấu ấn có mô tả đi kèm (chọn có hậu quả nặng, ghi trong lịch sử người chơi)', 'ma': nang}}}
json.dump(out, open(DL + '/quy_tac_su_kien.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('nhóm loại trừ:', len(nhom)); [print(' ', n['khoa'], n['so_su_kien'], n['su_kien'][:4]) for n in nhom]; print('dấu ấn hạng nặng:', len(nang), '/', len(dau_an))
