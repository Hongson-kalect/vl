"""26 mẫu trang phục người dùng chọn (2026-11-18) -> outfit_lib/mau26.json (id m01..m26, nhóm A-E, prompt_en nữ hoá, tags, 3 pose).
t89_outfit_v3.py (items) và t93_outfit_db.py đọc thêm file này. Chạy: python t95_mau26.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
G = {'A': 'A_dan_lao_dong', 'B': 'B_thuong_phu_quy', 'C': 'C_nu', 'D': 'D_vo_lam', 'E': 'E_quan_binh_ta'}
# (id, nhóm, tên, prompt_en, than_phan, gia, phong, poses)
M = [
 ('m01', 'A', 'Áo ngắn giao lĩnh tay hẹp', 'a plain narrow-sleeved crossed-collar (jiaoling) short jacket of undyed blue-grey cotton with a cloth sash, long loose trousers, ancient Chinese commoner', 'dan_thuong', 'thuong', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('m02', 'A', 'Áo cánh cổ tròn tay xắn', 'a round-collar cotton jacket with rolled-up sleeves and a rope belt, long loose trousers, ancient Chinese farmer or waiter', 'tieu_nhi', 'ngheo', 'dan_gian', ['tay_chong_eo', 'hai_tay_chong_eo', 'tay_sau_lung']),
 ('m03', 'A', 'Áo tơi lá phủ vai', 'a thatched straw-and-leaf rain cape (suoi coat) draped over the shoulders above a dark brown hemp jacket with a rope belt, long trousers, ancient Chinese fisherman or rainy-day traveller', 'ngu_dan', 'ngheo', 'dan_gian', ['khoanh_tay', 'tay_buong', 'tay_chong_eo']),
 ('m04', 'A', 'Áo ngắn mở ngực, tạp dề da', 'a crossed-collar short work jacket open at the chest over an inner cloth layer, with a thick leather apron tied at the waist, long trousers, ancient Chinese blacksmith or butcher', 'tho_thu_cong', 'thuong', 'dan_gian', ['khoanh_tay', 'hai_tay_chong_eo', 'tay_buong']),
 ('m05', 'A', 'Áo vá chằng chịt, bao tải', 'a tattered brown hemp jacket covered in many patches, one torn shoulder, a burlap sack slung over one shoulder, a frayed rope belt, long ragged trousers, ancient Chinese beggar', 'khat_cai', 'ngheo', 'dan_gian', ['tay_buong', 'khoanh_tay', 'cam_quan']),
 ('m06', 'B', 'Trường sam gấm phúc thọ', 'a long brocade changshan robe woven with fortune and longevity (fu, shou) patterns, crossed collar, silk sash, a prosperous merchant', 'thuong_nhan', 'kha', 'thuong_gia', ['tay_sau_lung', 'chap_tay', 'cam_quan']),
 ('m07', 'B', 'Mã quái khoác ngoài trường sam', 'a short buttoned magua over-jacket worn over a long robe, a leather belt, ancient Chinese shopkeeper', 'thuong_nhan', 'kha', 'thuong_gia', ['tay_sau_lung', 'khoanh_tay', 'tay_chong_eo']),
 ('m08', 'B', 'Đại tụ sam thêu hoa, quần ống rộng', 'a wide-sleeved (dazhu) embroidered silk robe with flower patterns over wide trousers, a jade belt ornament, a rich young master', 'quy_toc', 'giau', 'han_phuc', ['chap_tay', 'cam_quan', 'tay_sau_lung']),
 ('m09', 'B', 'Áo choàng lông mùa đông', 'a thick fur-collared winter cloak worn over a brocade robe, rich and warm, ancient Chinese wealthy noble in winter', 'quy_toc', 'giau', 'han_phuc', ['khoanh_tay', 'chap_tay', 'tay_buong']),
 ('m10', 'C', 'Giao lĩnh tay rộng + nhu quần', 'a wide-sleeved crossed-collar short top (ru) over a long pleated skirt (qun) with a ribbon at the waist, ancient Chinese young woman', 'tieu_thu', 'kha', 'han_phuc', ['chap_tay', 'cam_quan', 'tay_buong']),
 ('m11', 'C', 'Yếm kèm áo choàng mỏng', 'a modest chest-wrap inner dress under a thin gauzy outer robe, long skirt, ancient Chinese woman, fully covered', 'dan_nu', 'thuong', 'dan_gian', ['tay_buong', 'cam_quan', 'tay_sau_lung']),
 ('m12', 'C', 'Cổ vuông/tròn, dải thắt eo', 'a square-neck or round-neck dress with a wide ribbon tied at the waist, long skirt, ancient Chinese woman', 'dan_nu', 'thuong', 'dan_gian', ['tay_buong', 'tay_chong_eo', 'cam_quan']),
 ('m13', 'C', 'Lụa mỏng trễ vai (ca nữ)', 'a thin flowing silk outer robe sliding off the shoulders over a modest inner dress, long ribbons, a singer or dancer, fully covered', 'ca_nu', 'kha', 'nghe_si', ['tay_buong', 'cam_quan', 'khoanh_tay']),
 ('m14', 'C', 'Áo ngắn cổ tròn khăn vắt vai (nha hoàn)', 'a short round-collar jacket with a cloth towel over one shoulder and a plain cloth belt, long skirt, ancient Chinese maidservant', 'nha_hoan', 'ngheo', 'dan_gian', ['tay_sau_lung', 'tay_chong_eo', 'cam_quan']),
 ('m15', 'C', 'Tiểu thư: áo ngoài thêu, đai ngọc', 'an embroidered outer jacket over a long skirt with a jade-ornamented belt, a noble young lady', 'tieu_thu', 'giau', 'han_phuc', ['chap_tay', 'cam_quan', 'tay_sau_lung']),
 ('m16', 'D', 'Đoản đả tay bó cổ tay', 'a short martial-arts jacket (duanda) with tight cuffs bound at the wrists and a cloth sash, long trousers, ancient Chinese martial artist', 'vo_nhan', 'thuong', 'vo_lam', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('m17', 'D', 'Hiệp phục giao lĩnh tay hẹp + hộ uyển', 'a narrow-sleeved crossed-collar xia (chivalric) outfit with leather wrist guards (huwan) and a belt, long trousers, a wandering swordswoman', 'hiep_khach', 'thuong', 'vo_lam', ['tay_chong_eo', 'om_kiem', 'khoanh_tay']),
 ('m18', 'D', 'Hiệp phục khoác áo choàng vai', 'a chivalric outfit with a flowing cloak draped over the shoulders and fastened at the chest, belt, wrist guards, long trousers, a swordswoman', 'hiep_khach', 'kha', 'vo_lam', ['om_kiem', 'tay_sau_lung', 'khoanh_tay']),
 ('m19', 'D', 'Hắc y bó sát (dạ hành)', 'a close-fitting all-black night outfit with tight sleeves and leg wraps, a dark sash, a female assassin', 'sat_thu', 'thuong', 'ta_phai', ['tay_sau_lung', 'khoanh_tay', 'tay_buong']),
 ('m20', 'D', 'Đạo bào tay rộng, thắt đai', 'a wide-sleeved Taoist robe (daopao) with a crossed collar and a wide sash, long robe, a Taoist priestess', 'dao_si', 'thuong', 'dao_gia', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('m21', 'D', 'Tăng y, cà sa lệch vai', 'a Buddhist nun robe with a kasaya draped across one shoulder over a plain inner robe, long trousers, modest and fully covered', 'ni_co', 'ngheo', 'phat_gia', ['chap_tay', 'tay_buong', 'tay_sau_lung']),
 ('m22', 'D', 'Y sư: áo trắng dài, túi thuốc', 'a long white healer robe with a medicine pouch and herb bag at the belt, ancient Chinese woman physician', 'y_su', 'kha', 'y_gia', ['tay_sau_lung', 'cam_quan', 'chap_tay']),
 ('m23', 'E', 'Quan phục bổ khoái', 'a red round-collar constable (bukuai) uniform jacket with a leather belt, long trousers, ancient Chinese yamen runner', 'bo_khoai', 'thuong', 'quan_phu', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('m24', 'E', 'Bào quan lại xanh, miếng vá ngực', 'a blue official robe with a square rank badge (buzi) on the chest, a belt, wide sleeves, a low-rank official or gentry', 'quan_lai', 'kha', 'quan_phu', ['tay_sau_lung', 'chap_tay', 'cam_quan']),
 ('m25', 'E', 'Giáp da, hộ tâm kính', 'a leather armor cuirass with a round breast mirror plate (huxinjing) over a cloth tunic, shoulder guards and belt, long trousers, a guard or soldier', 'binh_linh', 'thuong', 'quan_doi', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('m26', 'E', 'Áo da thú, vai thú (sơn tặc)', 'a rough animal-hide vest with a fur shoulder mantle over a cloth tunic, leather straps, a rope belt, long trousers, a mountain bandit, fully covered', 'son_tac', 'ngheo', 'luc_lam', ['khoanh_tay', 'tay_chong_eo', 'tay_buong']),
]


def main():
    out = [{'id': i, 'nhanh': G[g], 'ten': t, 'mo_ta': t, 'gioi': ['nu'] if g == 'C' else ['nam', 'nu'], 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'phong': ph}, 'poses': po} for i, g, t, p, tp, ga, ph, po in M]
    json.dump(out, open(D + '/outfit_lib/mau26.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'mẫu')


if __name__ == '__main__':
    main()
