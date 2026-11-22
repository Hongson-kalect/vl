"""Trang phục NAM cơ bắp, lực lưỡng (người dùng yêu cầu 2026-11-18) -> outfit_lib/mau_nam_luc_luong.json (id n01..n10, nhánh G_nam_luc_luong).
Vẽ bằng GIOI=nam NHANH=G_nam_luc_luong python t89_outfit_v3.py gen cut (tag dang=luc_luong -> prompt thân hình vạm vỡ). Vẫn cổ trang, quần dài. Chạy: python t97_nam_luc_luong.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
# (id, tên, prompt_en, than_phan, gia, phong, poses)
M = [
 ('n01', 'Thợ rèn: tạp dề da, ngực mở', 'a blacksmith with an open short vest showing his muscular chest and thick bare forearms, a heavy leather apron, leather wrist bands, long trousers', 'tho_thu_cong', 'thuong', 'dan_gian', ['khoanh_tay', 'hai_tay_chong_eo', 'tay_buong']),
 ('n02', 'Võ tăng: tăng y xắn tay, hở một vai', 'a martial monk in a tight-sleeved grey robe worn open at the chest with one bare muscular shoulder, prayer beads around the neck, a cloth sash, long trousers', 'vo_tang', 'ngheo', 'phat_gia', ['chap_tay', 'khoanh_tay', 'tay_sau_lung']),
 ('n03', 'Lực sĩ khuân vác: áo cộc, dây buộc', 'a heavy porter in a sleeveless short hemp vest tied with cords, bare thick muscular arms and shoulders, a cloth belt, long loose trousers', 'phu', 'ngheo', 'dan_gian', ['khoanh_tay', 'tay_chong_eo', 'tay_buong']),
 ('n04', 'Tiêu sư: giáp vai da, tay bó', 'an escort-agency guard in a leather shoulder-plated jerkin with bare muscular forearms bound in leather bracers, a wide leather belt, long trousers', 'tieu_su', 'thuong', 'tieu_cuc', ['khoanh_tay', 'tay_chong_eo', 'om_kiem']),
 ('n05', 'Sơn tặc đầu lĩnh: da thú, vai trần', 'a bandit chief in a rough animal-hide vest with a fur mantle, bare muscular arms and a partly open chest, rope and leather straps, long trousers', 'son_tac', 'ngheo', 'luc_lam', ['khoanh_tay', 'tay_chong_eo', 'tay_buong']),
 ('n06', 'Đô vật/võ sĩ: áo ngắn mở ngực', 'a wrestler in a short sleeveless jacket open wide at the chest showing broad muscular pecs and strong arms, a thick cloth belt, long trousers', 'vo_si', 'thuong', 'vo_lam', ['khoanh_tay', 'hai_tay_chong_eo', 'tay_buong']),
 ('n07', 'Đao phủ/hộ pháp: áo đen, ngực mở', 'a burly executioner or temple guardian in a black open-chested vest over broad muscular shoulders, red sash, leather bracers, long trousers', 'ho_phap', 'thuong', 'quan_phu', ['khoanh_tay', 'tay_chong_eo', 'tay_sau_lung']),
 ('n08', 'Ngư dân vạm vỡ: áo cộc ướt', 'a muscular fisherman in a short sleeveless hemp jacket, bare strong arms, a rope belt, rolled-up long trousers to the shins', 'ngu_dan', 'ngheo', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('n09', 'Võ tướng giáp ngực, vai rộng', 'a burly general in heavy leather and metal chest armor with broad pauldrons over a short-sleeved cloth tunic showing thick muscular arms, a wide belt, long trousers', 'binh_linh', 'kha', 'quan_doi', ['khoanh_tay', 'tay_chong_eo', 'om_kiem']),
 ('n10', 'Hiệp khách hạng nặng: áo choàng hở ngực', 'a powerful wandering swordsman in a loose crossed-collar robe worn open at the chest, bare muscular forearms, a heavy cloak on one shoulder, a belt, long trousers', 'hiep_khach', 'thuong', 'vo_lam', ['om_kiem', 'khoanh_tay', 'tay_chong_eo']),
]


def main():
    out = [{'id': i, 'nhanh': 'G_nam_luc_luong', 'ten': t, 'mo_ta': t, 'gioi': ['nam'], 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'phong': ph, 'dang': 'luc_luong'}, 'poses': po} for i, t, p, tp, ga, ph, po in M]
    json.dump(out, open(D + '/outfit_lib/mau_nam_luc_luong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'mẫu')


if __name__ == '__main__':
    main()
