"""Trang phục THIẾU NIÊN nam + nữ (14-15 tuổi, người dùng yêu cầu 2026-11-18) -> outfit_lib/mau_thieu_nien.json (id h01..h10, nhánh H_thieu_nien).
Vẽ: TUOI=tn GIOI=nu|nam NHANH=H_thieu_nien python t89_outfit_v3.py gen cut (file *__nu_tn.png / *__nam_tn.png). Chạy: python t99_thieu_nien.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
# (id, tên, prompt_en, than_phan, gia, phong, poses)
M = [
 ('h01', 'Học trò: nho sam giản dị', 'a plain blue-white scholar robe with wide sleeves and a cloth sash, a young student', 'hoc_tro', 'thuong', 'nho_gia', ['chap_tay', 'tay_sau_lung', 'cam_quan']),
 ('h02', 'Tiểu đồng/ tiểu tỳ: áo ngắn gọn', 'a short round-collar cotton jacket with narrow sleeves and a cloth belt, a young servant', 'tieu_dong', 'ngheo', 'dan_gian', ['tay_sau_lung', 'tay_chong_eo', 'tay_buong']),
 ('h03', 'Học việc tiệm: áo cánh, khăn vắt vai', 'a plain round-collar short jacket with rolled-up sleeves and a cloth towel over one shoulder, a shop apprentice', 'hoc_viec', 'ngheo', 'dan_gian', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('h04', 'Đồ đệ võ quán: đoản đả', 'a short martial-arts training jacket (duanda) with tight cuffs and a cloth sash, long trousers, a martial-arts disciple', 'do_de', 'thuong', 'vo_lam', ['tay_chong_eo', 'khoanh_tay', 'tay_sau_lung']),
 ('h05', 'Tiểu sa di/ tiểu ni: tăng y xám', 'a small grey Buddhist novice robe with a crossed collar and prayer beads, long trousers, a young novice', 'tieu_tang', 'ngheo', 'phat_gia', ['chap_tay', 'tay_sau_lung', 'tay_buong']),
 ('h06', 'Đạo đồng: đạo bào nhỏ', 'a small wide-sleeved Taoist robe with a crossed collar and a plain sash, a young Taoist attendant', 'dao_dong', 'thuong', 'dao_gia', ['chap_tay', 'cam_quan', 'tay_sau_lung']),
 ('h07', 'Thiếu gia/ tiểu thư nhà giàu: gấm thêu', 'an embroidered silk robe with cloud and flower patterns and a jade belt ornament, a wealthy noble child', 'quy_toc', 'giau', 'han_phuc', ['chap_tay', 'cam_quan', 'tay_sau_lung']),
 ('h08', 'Con nhà nghèo: áo vải vá', 'a patched coarse hemp jacket with frayed edges and a rope belt, patched long trousers, a poor village child', 'dan_thuong', 'ngheo', 'dan_gian', ['tay_buong', 'khoanh_tay', 'tay_chong_eo']),
 ('h09', 'Học đồ thợ/ y quán: tạp dề', 'a simple crossed-collar jacket with rolled sleeves under a cloth apron, a young craft or herbal-clinic apprentice', 'hoc_do', 'ngheo', 'dan_gian', ['hai_tay_chong_eo', 'khoanh_tay', 'tay_buong']),
 ('h10', 'Thiếu hiệp: hiệp phục tay hẹp', 'a narrow-sleeved crossed-collar chivalric outfit with leather wrist guards and a belt, long trousers, a young swashbuckler', 'thieu_hiep', 'thuong', 'vo_lam', ['om_kiem', 'tay_chong_eo', 'khoanh_tay']),
]


def main():
    out = [{'id': i, 'nhanh': 'H_thieu_nien', 'ten': t, 'mo_ta': t, 'gioi': ['nam', 'nu'], 'prompt_en': p, 'tags': {'than_phan': tp, 'gia': ga, 'phong': ph, 'tuoi': 'thieu_nien'}, 'poses': po} for i, t, p, tp, ga, ph, po in M]
    json.dump(out, open(D + '/outfit_lib/mau_thieu_nien.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'mẫu')


if __name__ == '__main__':
    main()
