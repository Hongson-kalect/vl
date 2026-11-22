"""Kiểu trang phục còn thiếu (đợt bổ sung 2026-11-18): nghề thủ công, dân gian, học giả, quan phủ cấp thấp, dịch vụ -> outfit_lib/mau_bo_sung.json (id bs01.., nhánh T_bo_sung, nam+nữ, 3 pose).
Vẽ: GIOI=nu|nam NHANH=T_bo_sung python t89_outfit_v3.py gen cut. Chạy: python t107_bo_sung.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
A = ['nam', 'nu']
# (id, tên, prompt_en, than_phan, gia, phong, poses)
M = [
 ('bs01', 'Thợ mộc: áo ngắn, tạp dề, dây đo', 'a carpenter in a short crossed-collar work jacket with rolled-up sleeves and a canvas apron, a measuring cord and a pencil tucked in the belt, long trousers', 'tho_moc', 'ngheo', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('bs02', 'Thợ may: áo dài, thước đo trên vai', 'a tailor in a plain long-sleeved robe with a cloth measuring tape draped around the shoulders and a needle pouch at the belt, long trousers', 'tho_may', 'thuong', 'dan_gian', ['tay_sau_lung', 'cam_quan', 'tay_chong_eo']),
 ('bs03', 'Thợ gốm / thợ dệt: áo xắn tay, tạp dề đất sét', 'a potter in a long-sleeved jacket with sleeves pushed to the elbows and a clay-stained apron, a headcloth knot at the belt, long trousers', 'tho_gom', 'ngheo', 'dan_gian', ['khoanh_tay', 'tay_chong_eo', 'tay_buong']),
 ('bs04', 'Nông dân: áo cánh vải thô, quần xắn', 'a farmer in a coarse long-sleeved hemp jacket with a rope belt, a straw hat strap at the neck, long trousers with patches', 'nong_dan', 'ngheo', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('bs05', 'Thợ săn: áo da, bao tên', 'a hunter in a leather vest over a coarse jacket, a quiver strap across the chest and leather wrist guards, a rope belt, long trousers', 'tho_san', 'thuong', 'dan_gian', ['khoanh_tay', 'tay_chong_eo', 'om_kiem']),
 ('bs06', 'Bán hàng rong: áo ngắn, gánh', 'a street vendor in a short jacket with a carrying pole resting across one shoulder and a small cloth bundle, a headcloth, long trousers', 'hang_rong', 'ngheo', 'dan_gian', ['tay_chong_eo', 'tay_buong', 'cam_quan']),
 ('bs07', 'Thầy đồ / giáo thụ: nho bào xám', 'a village teacher in a long grey-blue Confucian robe with wide sleeves, a scroll and a bamboo ruler tucked in the sash', 'thay_do', 'thuong', 'nho_gia', ['tay_sau_lung', 'cam_quan', 'chap_tay']),
 ('bs08', 'Nha dịch: áo đỏ, dây thắt, roi', 'a yamen servant in a red short jacket with a black belt and a cap strap, a short staff at the belt, long trousers', 'nha_dich', 'thuong', 'quan_phu', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('bs09', 'Đầu bếp / chủ quán trọ: tạp dề dầu mỡ', 'a cook or inn-keeper in a rolled-sleeve jacket with a greasy cloth apron and a cloth towel over the shoulder, long trousers', 'dau_bep', 'thuong', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('bs10', 'Lại viên / thư ký quan phủ', 'a petty clerk in a dark blue narrow-sleeved robe with a rank-less plain cap strap and a brush case at the belt, long robe', 'thu_lai', 'thuong', 'quan_phu', ['tay_sau_lung', 'chap_tay', 'cam_quan']),
]


def main():
    out = [{'id': i, 'nhanh': 'T_bo_sung', 'ten': t, 'mo_ta': t, 'gioi': A, 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'phong': ph}, 'poses': po} for i, t, p, tp, ga, ph, po in M]
    json.dump(out, open(D + '/outfit_lib/mau_bo_sung.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(out), 'kiểu')


if __name__ == '__main__':
    main()
