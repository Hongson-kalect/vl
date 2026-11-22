"""Trang phục theo THẾ LỰC (đợt người dùng chốt 2026-11-18): hệ phái võ lâm, tiêu cục/bang hội, lục lâm, triều đình-quân đội, hoàng tộc, lễ phục, ngoại tộc, y-độc-dược, bần cùng, ẩn sĩ
-> outfit_lib/mau_the_luc.json (id vl01.. tc01.. ll01.. td01.. ht01.. lp01.. nt01.. yd01.. bc01.. as01.., 3 pose, tag the_luc).
Vẽ: GIOI=nu|nam NHANH=<nhánh> python t89_outfit_v3.py gen cut (người lớn). Chạy: python t100_the_luc.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
B = {'vl': 'I_vo_lam_he_phai', 'tc': 'J_tieu_cuc_bang_hoi', 'll': 'K_luc_lam', 'td': 'L_trieu_dinh_quan_doi', 'ht': 'M_hoang_toc', 'lp': 'N_le_phuc', 'nt': 'O_ngoai_toc', 'yd': 'P_y_doc_duoc', 'bc': 'Q_ban_cung', 'as': 'R_an_si'}
N, NN, A = ['nu'], ['nam'], ['nam', 'nu']
# (id, tên, prompt_en, giới, the_luc, than_phan, gia, poses)
M = [
 ('vl01', 'Thiếu Lâm: võ tăng', 'a Shaolin warrior monk in a saffron-orange and grey monk robe with bare forearms, leg-wrapped trousers, a wooden prayer-bead necklace, a cloth sash', NN, 'thieu_lam', 'vo_tang', 'ngheo', ['chap_tay', 'khoanh_tay', 'tay_sau_lung']),
 ('vl02', 'Thiếu Lâm: đệ tử tục gia', 'a layperson disciple of Shaolin in a short grey-yellow martial jacket with tight cuffs, a plain cloth belt and wrist wraps, long trousers', A, 'thieu_lam', 'do_de', 'thuong', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('vl03', 'Võ Đang: đạo bào xanh', 'a Wudang Taoist robe in blue-green with a crossed collar, a wide white sash and wide sleeves, long robe over trousers', A, 'vo_dang', 'dao_si', 'thuong', ['chap_tay', 'tay_sau_lung', 'om_kiem']),
 ('vl04', 'Võ Đang: đệ tử áo ngắn xanh trắng', 'a Wudang disciple in a short blue and white crossed-collar jacket with narrow sleeves, a white sash, long trousers', A, 'vo_dang', 'do_de', 'thuong', ['tay_chong_eo', 'om_kiem', 'khoanh_tay']),
 ('vl05', 'Nga Mi: ni cô', 'an Emei nun in plain white and pale grey robes with a crossed collar, a grey sash and prayer beads, long skirt', N, 'nga_mi', 'ni_co', 'ngheo', ['chap_tay', 'tay_buong', 'tay_sau_lung']),
 ('vl06', 'Nga Mi: nữ đệ tử tục gia', 'an Emei female disciple in a fitted pale-blue and white xia outfit with narrow sleeves, a silver-grey sash and a sword at the hip, long skirt', N, 'nga_mi', 'do_de', 'thuong', ['om_kiem', 'tay_chong_eo', 'tay_sau_lung']),
 ('vl07', 'Cái Bang: trưởng lão', 'a beggar-clan elder in a long robe made of many colourful patches, many knotted cloth pouches hanging from a rope belt, a worn hemp bag, long ragged trousers', A, 'cai_bang', 'khat_cai', 'ngheo', ['khoanh_tay', 'cam_quan', 'tay_sau_lung']),
 ('vl08', 'Cái Bang: đệ tử', 'a beggar-clan disciple in a ragged brown jacket with patches, knotted ropes around the waist, a burlap bag, long frayed trousers', A, 'cai_bang', 'khat_cai', 'ngheo', ['tay_chong_eo', 'tay_buong', 'khoanh_tay']),
 ('vl09', 'Ma giáo: hộ pháp', 'a demonic-sect guardian in a black robe with crimson flame embroidery, a crimson sash, a high collar and long sleeves, long robe', A, 'ma_giao', 'ho_phap', 'kha', ['khoanh_tay', 'cam_quan', 'tay_chong_eo']),
 ('vl10', 'Ma giáo: giáo đồ', 'a demonic-sect follower in a short black jacket with crimson trim and wrist wraps, a crimson cloth belt, long black trousers', A, 'ma_giao', 'giao_do', 'thuong', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('tc01', 'Tiêu sư', 'an escort-agency guard in a navy-blue short jacket with a distinctive teal sash across the chest, leather bracers, a sword at the belt, long trousers', A, 'tieu_cuc', 'tieu_su', 'thuong', ['om_kiem', 'tay_chong_eo', 'khoanh_tay']),
 ('tc02', 'Phu tiêu / đẩy xe', 'an escort-agency porter in a short coarse jacket with a distinctive teal sash across the chest and a cloth belt, rolled sleeves, long trousers', A, 'tieu_cuc', 'phu', 'ngheo', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('tc03', 'Bang chúng', 'a guild member in a short dark jacket with a distinctive teal sash across the chest, a cloth belt, wrist wraps, long trousers', A, 'bang_hoi', 'bang_chung', 'thuong', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('tc04', 'Phu khuân bến cảng', 'a dockside porter in a sleeveless short vest with a towel over one shoulder and a distinctive teal sash, bare arms, a rope belt, long trousers', A, 'bang_hoi', 'phu', 'ngheo', ['khoanh_tay', 'tay_buong', 'tay_chong_eo']),
 ('tc05', 'Bang chủ', 'a guild boss in a fine dark robe with fur collar and a wide distinctive teal sash with a jade clasp, long robe, authoritative', A, 'bang_hoi', 'bang_chu', 'giau', ['khoanh_tay', 'tay_sau_lung', 'cam_quan']),
 ('tc06', 'Thủy thủ / bến thuyền', 'a river boatman in a short blue-and-white striped jacket with a teal cloth around the waist, rolled sleeves, long wet-looking trousers', A, 'bang_hoi', 'thuy_thu', 'ngheo', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('ll01', 'Thổ phỉ', 'a bandit in a rough dark brown jacket with crossed leather straps, a scarf wrapped around the neck, a rope belt and a knife, long trousers', A, 'tho_phi', 'tho_phi', 'ngheo', ['khoanh_tay', 'tay_chong_eo', 'om_kiem']),
 ('ll02', 'Thủy tặc', 'a river pirate in a short striped jacket with a bandana-like scarf, a belt with a hooked blade, rolled long trousers, wet and rough', A, 'thuy_tac', 'thuy_tac', 'ngheo', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('ll03', 'Buôn lậu', 'a smuggler in a long hooded cloak over a plain jacket with many hidden pouches at the belt, a worn travelling bag, long trousers', A, 'buon_lau', 'buon_lau', 'thuong', ['khoanh_tay', 'tay_sau_lung', 'cam_quan']),
 ('ll04', 'Tay sai', 'a thug henchman in a cheap loose silk jacket tied with a sash, a knife at the belt, arrogant look, long trousers', A, 'tay_sai', 'tay_sai', 'thuong', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('ll05', 'Đầu mục sơn trại', 'a mountain stronghold chief in a fur-collared leather coat over a dark jacket with a heavy belt and shoulder guards, long trousers', A, 'tho_phi', 'dau_muc', 'kha', ['khoanh_tay', 'tay_chong_eo', 'om_kiem']),
 ('td01', 'Quan văn cấp cao', 'a senior civil official in a red robe with a crane rank badge embroidered on the chest, wide sleeves, a jade-studded belt, long robe', A, 'trieu_dinh', 'quan_van', 'giau', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('td02', 'Quan võ', 'a military official in a dark robe with a tiger rank badge on the chest, a wide leather belt with a sword, broad sleeves, long robe', A, 'trieu_dinh', 'quan_vo', 'kha', ['khoanh_tay', 'om_kiem', 'tay_chong_eo']),
 ('td03', 'Thị vệ', 'an imperial guard in black armor with overlapping scale plates and red trim, shoulder guards, a belt and a sword, long trousers', A, 'trieu_dinh', 'thi_ve', 'kha', ['khoanh_tay', 'om_kiem', 'tay_sau_lung']),
 ('td04', 'Cẩm y vệ', 'a secret-police Embroidered Uniform Guard in a red and black flying-fish embroidered robe with a wide belt and a sword, high collar, long robe', A, 'trieu_dinh', 'huyen_anh_ve', 'kha', ['om_kiem', 'tay_chong_eo', 'khoanh_tay']),
 ('td05', 'Lính thường', 'a common soldier in padded cloth armor with red trim, a leather belt, leather shoulder guards, long trousers', A, 'quan_doi', 'linh', 'ngheo', ['khoanh_tay', 'tay_chong_eo', 'tay_sau_lung']),
 ('td06', 'Tướng quân', 'a general in heavy lamellar plate armor with broad pauldrons, a red cape fastened at the chest, a wide belt, long trousers', A, 'quan_doi', 'tuong_quan', 'giau', ['khoanh_tay', 'om_kiem', 'tay_chong_eo']),
 ('td07', 'Sư gia / thư lại', 'a clerk in a plain grey long robe with a brush pen and an ink pouch at the belt, narrow sleeves, a cloth sash', A, 'trieu_dinh', 'thu_lai', 'thuong', ['tay_sau_lung', 'chap_tay', 'cam_quan']),
 ('ht01', 'Hoàng tử / công chúa', 'an imperial robe in golden yellow with embroidered dragon (or phoenix) patterns, a jade belt, long wide sleeves, long robe', A, 'hoang_toc', 'hoang_toc', 'giau', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('ht02', 'Thái giám', 'a palace eunuch in a dark red-blue long robe with a stiff collar and a wide sash, narrow sleeves, smooth and neat', NN, 'cung_dinh', 'thai_giam', 'kha', ['chap_tay', 'tay_sau_lung', 'tay_buong']),
 ('ht03', 'Cung nữ cấp cao', 'a senior palace lady in a layered rich silk dress with wide sleeves and an embroidered sash, a long skirt, dignified', N, 'cung_dinh', 'cung_nu', 'giau', ['chap_tay', 'tay_buong', 'cam_quan']),
 ('ht04', 'Hoàng hậu / phi tần', 'an imperial consort in a heavily embroidered phoenix robe with very wide sleeves and a jewelled belt, a long trailing robe, regal', N, 'hoang_toc', 'phi_tan', 'giau', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('ht05', 'Vương gia', 'a prince in an embroidered python robe with a jade belt, wide sleeves, a long robe in deep colours', NN, 'hoang_toc', 'vuong_gia', 'giau', ['tay_sau_lung', 'chap_tay', 'khoanh_tay']),
 ('lp01', 'Hỷ phục cưới', 'a bright red wedding robe with gold embroidery of phoenixes and flowers, a red sash, wide sleeves, long robe or skirt', A, 'le_phuc', 'le_cuoi', 'kha', ['chap_tay', 'tay_buong', 'cam_quan']),
 ('lp02', 'Tang phục', 'a mourning outfit of undyed white hemp with frayed edges, a plain hemp sash, wide sleeves, long robe', A, 'le_phuc', 'le_tang', 'thuong', ['chap_tay', 'tay_buong', 'tay_sau_lung']),
 ('lp03', 'Tế lễ', 'a ceremonial black and gold ritual robe with embroidered cloud patterns, a wide ritual sash, very wide sleeves, long robe', A, 'le_phuc', 'te_le', 'kha', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('lp04', 'Hội hè', 'a festive bright short jacket with colourful embroidery and ribbons, a bright sash, long trousers or long skirt', A, 'le_phuc', 'hoi_he', 'thuong', ['tay_chong_eo', 'tay_buong', 'cam_quan']),
 ('nt01', 'Du mục', 'a nomad in a thick fur-lined leather coat with a leather belt and fur trim, tall boots not shown, long trousers', A, 'ngoai_toc', 'du_muc', 'thuong', ['khoanh_tay', 'tay_chong_eo', 'tay_sau_lung']),
 ('nt02', 'Tây Cương', 'a Western-Regions traveller in a long embroidered robe with a geometric border, a bright sash, wide trousers, exotic', A, 'ngoai_toc', 'thuong_nhan', 'kha', ['khoanh_tay', 'cam_quan', 'tay_sau_lung']),
 ('nt03', 'Miêu cương', 'a Miao-frontier person in an indigo jacket with intricate silver necklaces and embroidered cuffs, a woven belt, long trousers or pleated skirt', A, 'ngoai_toc', 'bo_toc', 'thuong', ['tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('nt04', 'Thảo nguyên (Khiết Đan)', 'a steppe warrior in a leather-and-fur vest over a long-sleeved tunic with a wide leather belt and wrist guards, long trousers', A, 'ngoai_toc', 'chien_binh', 'thuong', ['khoanh_tay', 'om_kiem', 'tay_chong_eo']),
 ('yd01', 'Thầy lang', 'a village doctor in a plain grey long robe with a wooden medicine box strap over one shoulder and herb pouches, narrow sleeves', A, 'y_gia', 'thay_lang', 'thuong', ['tay_sau_lung', 'cam_quan', 'chap_tay']),
 ('yd02', 'Thầy thuốc độc', 'a poison master in a dark green-black robe with small glass vials and herb bundles hanging from a belt, long sleeves with leather cuffs', A, 'doc_gia', 'doc_su', 'kha', ['khoanh_tay', 'cam_quan', 'tay_chong_eo']),
 ('yd03', 'Đạo sĩ luyện đan', 'a Taoist alchemist in a wide-sleeved robe with red flame and cauldron motifs, a gourd and pill pouches on the belt, long robe', A, 'dao_gia', 'dao_si', 'thuong', ['tay_sau_lung', 'cam_quan', 'chap_tay']),
 ('bc01', 'Tù nhân', 'a prisoner in a coarse grey tunic with iron shackles on the wrists, a rope belt, long trousers, dirty and worn', A, 'ban_cung', 'tu_nhan', 'ngheo', ['tay_buong', 'khoanh_tay', 'tay_chong_eo']),
 ('bc02', 'Lưu dân', 'a refugee in tattered faded clothes with layers of rags, a bundle on one shoulder, a rope belt, long frayed trousers', A, 'ban_cung', 'luu_dan', 'ngheo', ['tay_buong', 'khoanh_tay', 'cam_quan']),
 ('bc03', 'Người bệnh', 'a sick person in a loose grey nightrobe with a blanket around the shoulders and bandages on one forearm, long trousers', A, 'ban_cung', 'nguoi_benh', 'ngheo', ['tay_buong', 'khoanh_tay', 'cam_quan']),
 ('as01', 'Lão ẩn cư', 'a hermit in a straw rain cape over a faded hemp robe, a rope belt, long trousers, rustic', A, 'an_si', 'an_si', 'ngheo', ['tay_sau_lung', 'khoanh_tay', 'tay_buong']),
 ('as02', 'Thầy bói', 'a fortune teller in a dark robe with a bagua yin-yang pattern on the chest, a cloth sash and a small coin pouch, long robe', A, 'an_si', 'thay_boi', 'thuong', ['tay_sau_lung', 'cam_quan', 'chap_tay']),
 ('as03', 'Lão hoà thượng', 'an elderly monk in a worn kasaya over a plain inner robe with a wooden rosary, long trousers, serene', A, 'phat_gia', 'hoa_thuong', 'ngheo', ['chap_tay', 'tay_sau_lung', 'tay_buong']),
 ('as04', 'Kỳ nhân giang hồ', 'an eccentric martial hermit in a mismatched patchwork robe with a wine gourd at the belt, a loose sash, long trousers', A, 'an_si', 'ky_nhan', 'ngheo', ['tay_sau_lung', 'khoanh_tay', 'tay_chong_eo']),
]


def main():
    out = [{'id': i, 'nhanh': B[i[:2]], 'ten': t, 'mo_ta': t, 'gioi': g, 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'the_luc': tl}, 'poses': po} for i, t, p, g, tl, tp, ga, po in M]
    json.dump(out, open(D + '/outfit_lib/mau_the_luc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'kiểu;', sum(len(o['poses']) for o in out), 'pose mỗi giới tối đa')


if __name__ == '__main__':
    main()
