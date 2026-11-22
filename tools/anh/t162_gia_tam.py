# -*- coding: utf-8 -*-
"""t162: bảng giá TẠM (đại khái theo dải cảnh giới) để chơi thử; bot test sẽ chỉnh. Ghi the_gioi/du_lieu/gia_tam.json."""
import json, os
P = os.path.normpath(os.path.dirname(os.path.abspath(__file__)) + '/../../the_gioi/du_lieu/gia_tam.json')
BASE = {1: 1000, 2: 5000, 3: 25000, 4: 125000, 5: 600000}                 # bạc cho 1 món "chuẩn" theo dải (nấc 1-4,5-7,8-11,12-15,16-18)
HE_SO = {'dan_hoi_hp': 0.1, 'nguyen_lieu_pho_thong': 0.05, 'nguyen_lieu_it_gap': 0.15, 'nguyen_lieu_hiem': 0.5, 'nguyen_lieu_ky_tran': 2.0, 'vu_khi': 1.0, 'phap_bao': 2.0, 'phap_bao_ho_than': 3.0,
         'thu_cuoi': 3.0, 'nhan_tru_vat': 2.0, 'trang_phuc_an_than': 0.5, 'cong_phap': 1.5}
MAU = {'trang': 1.0, 'xanh': 1.5, 'tim': 2.5, 'vang': 5.0, 'do': None}     # đỏ không bán thường
json.dump({'trang_thai': 'tam_2026-11-20_de_choi_thu', 'ghi_chu': 'Giá = BASE[dải] x HE_SO[loại] x MAU[phẩm]. Thu mua = 50% (hàng ngoài chuyên môn của Các -10% nữa, 36 §2.1b). Chỉ để chơi thử; bot test chỉnh sau. Đỏ không bán thường.',
           'base_theo_dai': BASE, 'he_so_theo_loai': HE_SO, 'he_so_mau': MAU, 'ty_le_thu_mua': 0.5,
           'vi_du': {'Thú cưỡi dải 3 (trắng)': BASE[3] * HE_SO['thu_cuoi'], 'Nhẫn trữ vật dải 2 (trắng)': BASE[2] * HE_SO['nhan_tru_vat'], 'Đồ ẩn thân dải 1 (trắng)': BASE[1] * HE_SO['trang_phuc_an_than']}},
          open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('ok')
