"""t208: vẽ cả bộ hình hành động (doc 71): 7 vũ khí x (đứng im, tấn công, phòng ngự) + (ngã, bỏ chạy: tay không) x 2 giới = 46 ảnh."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t206_ve_hinh_hanh_dong as V
SEED = 31
for g in ('nam', 'nu'):
    for vk in V.VU_KHI:
        ts = ['dung_im', 'tan_cong', 'phong_ngu'] + (['nga', 'bo_chay'] if vk == 'tay_khong' else [])
        V.ve(vk, g, SEED, ts)
print('XONG')
