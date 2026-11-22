"""Trang phục + dáng người + TẠO DÁNG (pose) liền khối, không đầu (đầu gán vào cổ sau), từ đùi lên tới cổ. Thiếu nữ trước. ComfyUI, style C.
-> outfit_lib/pose/<áo>__<dáng>.png (768x1024). Chạy: python t81_pose.py [áo ...]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
import t80_outfit as O
D = O.D; OUT = D + '/outfit_lib/pose'; os.makedirs(OUT, exist_ok=True)
T = ('the clothed body of a slender young woman seen from the front, from the thighs up to the base of the neck, wearing {S}, {P}, '
     'the picture is cropped at the neck so there is NO head, NO face, NO hair visible at all, nothing but the body and clothes, floating on blank paper, front view, no text, no calligraphy, no seal, no ink splatters')
POSE = {
 'khoanh_tay': 'standing with both arms folded across her chest',
 'chap_tay': 'standing with both hands joined in front of her chest in a respectful bow gesture',
 'tay_sau_lung': 'standing with both hands held behind her back, the arms hidden behind the body',
 'cam_quan': 'standing holding a closed folding fan in one hand in front of her chest, the other arm relaxed',
 'tay_chong_eo': 'standing with one hand on her hip and the other arm relaxed at her side',
 'om_kiem': 'standing holding a sheathed sword against her chest with both arms',
 'hai_tay_chong_eo': 'standing with both hands on her hips',
 'tay_buong': 'standing with both arms relaxed at her sides, hands open',
}
OUTFITS = ['nhu_quan_hong', 'hiep_nu', 'tieu_thu_theu', 'y_nu', 'nha_hoan']
if __name__ == '__main__':
    outs = [k for k in OUTFITS if len(sys.argv) < 2 or k in sys.argv[1:]]
    for k in outs:
        for p, pd in POSE.items():
            f = f'{OUT}/{k}__{p}.png'
            if not os.path.exists(f): gen(T.replace('{S}', O.O[k][0]).replace('{P}', pd) + O.STYLE, 768, 1024, 7100 + len(p) * 13 + len(k)).save(f); print('OK', f, flush=True)
    print('done')
