"""Ghi cây trang phục (nhánh -> kiểu -> pose) ra outfit_lib/trang-phuc-cay.json + TRANG-PHUC.md để các script vẽ đọc.
Áo + dáng + pose liền khối, không đầu (đầu gán vào cổ). Mỗi kiểu chỉ 3-4 pose hợp (poses[] điền ở bước sau). Vẽ thiếu nữ trước.
Chạy lại sẽ ghi đè các file này (giữ poses đã điền nếu kiểu đã có trong JSON)."""
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + '/outfit_lib'
B = [
 ('dan_thuong', 'Dân thường và lao động', ['nông dân', 'ngư dân', 'thợ săn', 'phu khuân vác', 'thợ thủ công (rèn, mộc, gốm)', 'người làm thuê']),
 ('thuong_dich_vu', 'Thương gia và dịch vụ', ['thương nhân', 'chủ tiệm', 'chủ quán', 'tiểu nhị', 'người bán hàng rong', 'nhân viên tửu lầu']),
 ('quy_toc', 'Quý tộc, phú hộ và thân sĩ', ['công tử', 'tiểu thư', 'phu nhân', 'địa chủ', 'gia nhân nhà giàu']),
 ('hoc_gia_nghe_nhan', 'Học giả và nghệ nhân', ['thư sinh', 'thầy đồ', 'nho sĩ', 'nhạc công', 'ca nữ, vũ nữ', 'họa sĩ', 'thầy bói', 'nghệ nhân hát rong']),
 ('trieu_dinh_van', 'Triều đình: văn quan', ['huyện lệnh', 'sư gia', 'thư lại', 'quan các phẩm']),
 ('trieu_dinh_quan', 'Triều đình: quân và công sai', ['bổ khoái', 'bổ đầu', 'binh lính', 'tướng', 'cấm quân']),
 ('hoang_toc', 'Hoàng tộc và cung đình', ['vua', 'hoàng tộc', 'thái giám', 'cung nữ', 'thị vệ']),
 ('vo_chinh_phai', 'Võ đạo chính phái (theo hệ)', ['kiếm', 'đao', 'quyền chưởng', 'nội công kiểu đạo gia', 'ngoại công kiểu Thiếu Lâm', 'khinh công', 'ám khí']),
 ('vo_ta_phai', 'Võ đạo tà phái', ['ma giáo', 'độc môn', 'phái hắc bạch lẫn lộn']),
 ('vo_quan_tieu_cuc', 'Võ quán và tiêu cục', ['thầy', 'đệ tử', 'bảo tiêu', 'đồng phục theo quán hoặc tiêu cục']),
 ('giang_ho_tu_do', 'Giang hồ tự do', ['hiệp khách', 'kiếm khách', 'lãng tử', 'sát thủ thuê', 'kẻ truy tầm tiền thưởng']),
 ('bang_hoi', 'Bang hội', ['cái bang', 'thuyền bang', 'muối bang', 'bang phu thợ', 'bang địa phương']),
 ('luc_lam_hac_dao', 'Lục lâm và hắc đạo', ['sơn tặc', 'hải tặc', 'thổ phỉ', 'trộm', 'thích khách']),
 ('y_doc_duoc', 'Y, độc và dược', ['y sư', 'bà lang', 'độc sư', 'dược sư', 'hái thuốc']),
 ('ton_giao', 'Tôn giáo', ['tăng', 'ni', 'đạo sĩ', 'thầy cúng', 'pháp sư']),
 ('ngoai_toc', 'Ngoại tộc và biên cương', ['thảo nguyên', 'Tây Cương', 'Miêu cương', 'dân tộc vùng khác', 'người nước ngoài']),
 ('le_dac_biet', 'Lễ và dịp đặc biệt', ['áo cưới', 'tang phục', 'lễ hội', 'tế lễ', 'hóa trang diễn kịch']),
 ('ban_cung', 'Người bần cùng', ['khất cái', 'tù phạm', 'nô lệ', 'lưu dân', 'người bệnh']),
 ('an_si_ky_nhan', 'Ẩn sĩ và kỳ nhân', ['cao nhân ẩn cư', 'quái nhân', 'người giả dạng', 'nhân vật truyền kỳ']),
]
GROUP = {'dan_sinh': ['dan_thuong', 'thuong_dich_vu', 'quy_toc', 'hoc_gia_nghe_nhan'], 'trieu_dinh': ['trieu_dinh_van', 'trieu_dinh_quan', 'hoang_toc'],
         'vo_lam': ['vo_chinh_phai', 'vo_ta_phai', 'vo_quan_tieu_cuc', 'giang_ho_tu_do', 'bang_hoi', 'luc_lam_hac_dao'], 'chuyen_mon_ton_giao': ['y_doc_duoc', 'ton_giao'],
         'ngoai_vi_dac_biet': ['ngoai_toc', 'le_dac_biet', 'ban_cung', 'an_si_ky_nhan']}
GNAME = {'dan_sinh': 'Dân sinh', 'trieu_dinh': 'Triều đình', 'vo_lam': 'Võ lâm', 'chuyen_mon_ton_giao': 'Chuyên môn và tôn giáo', 'ngoai_vi_dac_biet': 'Ngoại vi và đặc biệt'}
CHEO = {'gioi': ['nam', 'nu'], 'tuoi': ['tre_em', 'thieu_nien', 'thanh_nien', 'trung_nien', 'lao'], 'gia': ['ngheo', 'thuong', 'kha', 'giau'], 'mua': ['xuan_ha', 'thu', 'dong', 'mua_mua'], 'trang_thai': ['rach_ban', 'bang_bo', 'vet_mau'], 'mau_the_luc': []}
# kiểu: id, nhánh, tên, mô tả, giới, prompt_en, tags
ST = [
 ('ds1a', 'dan_thuong', 'Áo cánh vải thô, tay xắn', 'Nông dân, thôn nữ, ngư dân: áo cánh cổ tròn hoặc giao lĩnh bằng vải gai, tay xắn, thắt dây thừng hoặc vải; quần ống rộng.', ['nam', 'nu'],
  'a coarse hemp crossed-collar (jiaoling) short jacket with rolled-up sleeves tied with a rope sash at the waist, over long loose hemp trousers reaching the ankles, ancient Chinese villager clothes', {'than_phan': 'dan_thuong', 'gia': 'ngheo', 'phong': 'dan_gian'}),
 ('ds1b', 'dan_thuong', 'Áo ngắn thợ kèm tạp dề', 'Thợ rèn, thợ mộc, hàng thịt, phu: áo ngắn mở ngực hoặc cổ tròn, tay xắn, tạp dề da hoặc vải, bao tay.', ['nam', 'nu'],
  'a crossed-collar short-sleeved work jacket under a thick leather apron tied at the waist, long loose cloth trousers reaching the ankles, an ancient Chinese craftsman', {'than_phan': 'tho_thu_cong', 'gia': 'thuong', 'phong': 'dan_gian'}),
 ('ds2a', 'thuong_dich_vu', 'Áo tiểu nhị, khăn vắt vai', 'Tiểu nhị, người bán hàng, nhân viên quán: áo ngắn cổ tròn hoặc giao lĩnh, khăn vắt vai, thắt lưng vải, đôi khi có tạp dề.', ['nam', 'nu'],
  'a plain round-collar short cotton jacket with a cloth towel over one shoulder and a simple cloth belt', {'than_phan': 'tieu_nhi', 'gia': 'thuong', 'phong': 'dan_gian'}),
 ('ds2b', 'thuong_dich_vu', 'Trường sam thương nhân, mã quái', 'Thương nhân, chủ tiệm: trường sam vải tốt hoặc gấm lụa, khoác mã quái ngắn bên ngoài, đai da; nữ chủ tiệm mặc áo giao lĩnh dài.', ['nam', 'nu'],
  'a long silk-brocade robe with a short buttoned over-jacket and a leather belt, a prosperous merchant', {'than_phan': 'thuong_nhan', 'gia': 'kha', 'phong': 'thuong_gia'}),
 ('ds3a', 'quy_toc', 'Gấm thêu hoa văn (công tử, tiểu thư)', 'Công tử mặc đại tụ sam hoặc trường bào gấm thêu; tiểu thư mặc nhu quần thêu hoa, đai ngọc.', ['nam', 'nu'],
  'a richly embroidered silk robe with cloud and flower patterns and a jade belt ornament, a noble youth', {'than_phan': 'quy_toc', 'gia': 'giau', 'phong': 'han_phuc'}),
 ('ds3b', 'quy_toc', 'Lễ phục phu nhân, địa chủ nhiều lớp', 'Phu nhân, địa chủ, người lớn tuổi giàu: áo nhiều lớp, thêu hoa văn trang nghiêm, đai ngọc, áo choàng lông khi lạnh.', ['nam', 'nu'],
  'a layered formal robe with dignified embroidery, a wide jade belt and a fur-trimmed outer coat, a wealthy landlord or matron', {'than_phan': 'phu_ho', 'gia': 'giau', 'phong': 'han_phuc'}),
 ('ds4a', 'hoc_gia_nghe_nhan', 'Nho sam thư sinh', 'Thư sinh, thầy đồ: áo giao lĩnh vải xanh hoặc trắng, tay rộng, thắt đai vải, khăn nho; đơn giản và thanh nhã.', ['nam', 'nu'],
  'a plain blue-white scholar robe with wide sleeves, a crossed collar and a cloth sash, a young scholar', {'than_phan': 'thu_sinh', 'gia': 'thuong', 'phong': 'nho_gia'}),
 ('ds4b', 'hoc_gia_nghe_nhan', 'Y phục ca vũ, nhạc công, thầy bói', 'Ca nữ, vũ nữ, nhạc công: lụa mỏng nhiều dải, tay áo dài; thầy bói, họa sĩ: áo rộng màu trầm, họa tiết huyền bí.', ['nam', 'nu'],
  'a thin flowing silk performer dress with long ribbons and wide sleeves, a dancer or musician', {'than_phan': 'nghe_nhan', 'gia': 'kha', 'phong': 'nghe_si'}),
]
def main():
    path = D + '/trang-phuc-cay.json'; old = {}
    if os.path.exists(path):
        for k in json.load(open(path, encoding='utf-8')).get('kieu', []): old[k['id']] = k.get('poses', [])
    data = {'ghi_chu': 'Cây trang phục của game (2026-11-18): nhánh -> kiểu -> pose (pose điền ở bước sau). Áo + dáng + pose liền khối, không đầu (đầu gán vào cổ). Vẽ thiếu nữ trước. prompt_en dùng cho ComfyUI.',
            'nhom': GROUP, 'nhanh': [{'id': i, 'ten': t, 'gom': g} for i, t, g in B], 'tag_cheo': CHEO,
            'kieu': [{'id': i, 'nhanh': n, 'ten': t, 'mo_ta': m, 'gioi': g, 'prompt_en': p, 'tags': tg, 'poses': old.get(i, [])} for i, n, t, m, g, p, tg in ST]}
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    bm = {i: (t, g) for i, t, g in B}; md = ['# Cây trang phục (nhánh -> kiểu -> pose)', '', 'Dữ liệu máy đọc được: `trang-phuc-cay.json` (cùng thư mục). Áo + dáng + pose liền khối, không đầu; mỗi kiểu chỉ 3-4 pose hợp; vẽ thiếu nữ trước.', '', '## Nhánh (bản hoàn chỉnh)']
    for gk, ids in GROUP.items():
        md.append(f'\n**{GNAME[gk]}**')
        for i in ids: md.append(f'- `{i}` {bm[i][0]}: ' + ', '.join(bm[i][1]))
    md += ['', '## Thuộc tính chéo (tag, không phải nhánh)'] + [f'- {k}: ' + (', '.join(v) if v else '(theo thế lực)') for k, v in CHEO.items()] + ['', '## Dân sinh: 2 kiểu mỗi nhánh']
    for i, n, t, m, g, p, tg in ST: md.append(f'- `{i}` ({bm[n][0]}) **{t}**: {m} Giới: {", ".join(g)}.')
    open(D + '/TRANG-PHUC.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n'); print(len(B), 'nhánh,', len(ST), 'kiểu')
if __name__ == '__main__': main()
