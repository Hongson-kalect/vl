"""Trang phục NỮ ít vải + dáng đầy đặn (người dùng yêu cầu 2026-11-18): ca nữ, vũ nữ, yêu nữ, thích khách, cung nữ... -> outfit_lib/mau_nu_goi_cam.json (id g01..g10, nhánh F_nu_goi_cam).
Cùng quy trình t89_outfit_v3.py (đọc thêm file này; tag dang=day_dan -> prompt dáng đầy đặn). Vẫn cổ trang: không khoả thân, váy/quần dài (xẻ tà được). Chạy: python t96_nu_goi_cam.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
# (id, tên, prompt_en, than_phan, gia, phong, poses)
M = [
 ('g01', 'Ca nữ lầu xanh: lụa mỏng trễ vai', 'a sheer layered silk gauze robe sliding off both shoulders over a low-cut crossed-collar inner dress, bare collarbones and shoulders, a long slit skirt, a courtesan or singer of a pleasure house', 'ca_nu', 'kha', 'lau_xanh', ['tay_buong', 'cam_quan', 'tay_chong_eo']),
 ('g02', 'Vũ nữ: áo ngắn hở eo, váy dài', 'a short silk crop jacket with bare shoulders showing the midriff, a decorated waist chain, long thin sheer sleeves and a long flowing skirt with side slits, an ancient Chinese dancer', 'vu_nu', 'kha', 'nghe_si', ['tay_buong', 'cam_quan', 'khoanh_tay']),
 ('g03', 'Yêu nữ ma giáo: cổ khoét sâu, váy xẻ', 'a dark crimson and black crossed collar plunging deeply at the chest, off-shoulder wide sleeves, a tight waist sash, a long skirt with high side slits, a seductive demonic-sect sorceress', 'yeu_nu', 'kha', 'ta_phai', ['tay_chong_eo', 'tay_buong', 'cam_quan']),
 ('g04', 'Nữ thích khách: hắc y xẻ eo', 'a close-fitting black outfit with a low crossed collar and cut-outs at the waist and shoulders, leather straps across the chest, tight sleeves, a female assassin', 'sat_thu', 'thuong', 'ta_phai', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('g05', 'Nữ hiệp: áo ngắn cổ thấp, lộ vai', 'a short narrow-sleeved swordswoman top with a low crossed collar and one bare shoulder, wrist guards, a belt with a sword hook, long trousers with side slits', 'hiep_khach', 'thuong', 'vo_lam', ['om_kiem', 'tay_chong_eo', 'tay_buong']),
 ('g06', 'Cung nữ: lụa mỏng xuyên thấu', 'a palace maid wearing a translucent gauze outer robe over a close-fitting inner chest dress, bare shoulders and arms, a wide silk waist ribbon, a long pleated skirt', 'cung_nu', 'kha', 'cung_dinh', ['chap_tay', 'tay_buong', 'cam_quan']),
 ('g07', 'Nữ thổ dân biên cương: áo ngắn hở eo', 'a border-tribe woman with a short embroidered crop vest showing the midriff, silver necklaces and belts with coins, a long wrapped skirt, bare upper arms, ancient frontier style', 'ngoai_toc', 'thuong', 'bien_cuong', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('g08', 'Nữ chủ quán: áo cổ thấp, thắt eo', 'a tavern keeper woman in a low-cut crossed-collar silk jacket with rolled sleeves, a tight embroidered waist sash and a long apron skirt with a slit, bold and charming', 'chu_quan', 'kha', 'dan_gian', ['tay_chong_eo', 'hai_tay_chong_eo', 'tay_sau_lung']),
 ('g09', 'Hồ ly mị nữ: lụa trễ vai, đai ngọc', 'an alluring silk robe off both shoulders with a deep V collar, a jade chain at the waist, fox-fur trim at the sleeves, a long skirt with a high slit, a charming seductress of the jianghu', 'mi_nu', 'giau', 'giang_ho', ['cam_quan', 'tay_buong', 'khoanh_tay']),
 ('g10', 'Nữ y sư/độc nữ: yếm ngoài áo lưới', 'a fitted chest-wrap bodice under an open sheer mesh-gauze jacket with wide sleeves, a herb pouch and small poison bottles at the belt, bare midriff covered by thin gauze, long trousers', 'doc_nu', 'kha', 'y_doc', ['tay_sau_lung', 'cam_quan', 'tay_chong_eo']),
]


def main():
    out = [{'id': i, 'nhanh': 'F_nu_goi_cam', 'ten': t, 'mo_ta': t, 'gioi': ['nu'], 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'phong': ph, 'dang': 'day_dan', 'do_che': 'it_vai'}, 'poses': po} for i, t, p, tp, ga, ph, po in M]
    json.dump(out, open(D + '/outfit_lib/mau_nu_goi_cam.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'mẫu')


if __name__ == '__main__':
    main()
