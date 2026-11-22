"""Các DẠNG NGƯỜI khác (người dùng chốt 2026-11-18): dùng lại kiểu/thế lực đã có, chỉ đổi thân hình + pose; chỉ thêm kiểu riêng khi đặc thù cho dạng đó.
Cấu hình DANGS dùng bởi t89_outfit_v3.py (biến môi trường DANG=<mã>). Chạy file này để sinh outfit_lib/mau_dang_nguoi.json (kiểu đặc thù).
Vẽ: DANG=lao GIOI=nu|nam python t89_outfit_v3.py gen cut  -> ảnh *__<giới>_<mã>.png"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
FIG_NU = 'A slender young woman with a clearly feminine figure (narrow waist, softly defined hips and a slightly fuller, rounded bust under the clothes, moderate size)'
POSE_NEW = {'chong_gay': 'both hands resting on top of a wooden walking stick held upright in front of the body, slightly stooped posture'}
DANGS = {
 'lao': {'ten': 'Người già (lão)', 'tuoi': 'lao',
         'fig': {'nam': 'An elderly man (about 70 years old) with a thin frail body, narrow sloping stooped shoulders and a slightly hunched back, thin wrinkled bare forearms', 'nu': 'An elderly woman (about 70 years old) with a thin frail body, narrow sloping stooped shoulders and a slightly hunched back, thin wrinkled bare forearms'},
         'poses': ['chong_gay', 'tay_sau_lung'],
         'ids': ['m06', 'vl07', 'as01', 'as02', 'as03', 'yd01', 'td01', 'm24']},
 'beo': {'ten': 'Người béo', 'tuoi': 'beo',
         'fig': {'nam': 'A very stout, heavy-set adult man with a round belly, thick soft arms, a thick neck and wide round shoulders', 'nu': 'A very plump, heavy-set adult woman with a round soft belly, thick soft arms, a thick neck and wide round shoulders'},
         'poses': ['hai_tay_chong_eo', 'khoanh_tay'],
         'ids': ['m06', 'm07', 'm09', 'tc05', 'll04', 'yd01']},
 'gay': {'ten': 'Người gầy yếu', 'tuoi': 'gay',
         'fig': {'nam': 'A very thin, frail, gaunt adult man with narrow shoulders, visible collarbones and bony thin arms and wrists', 'nu': 'A very thin, frail, delicate adult woman with narrow shoulders, visible collarbones and thin bony arms and wrists'},
         'poses': ['tay_buong', 'khoanh_tay'],
         'ids': ['m05', 'm22', 'bc01', 'bc03', 'as02', 'yd02']},
}
# kiểu đặc thù của dạng (id, tên, prompt, giới, dạng, than_phan, gia)
SPECIFIC = [
 ('dn_lao01', 'Lão phu: áo thọ gấm', 'a long auspicious (shou longevity pattern) brocade robe in dark red-brown with a wide sash, a prosperous grandfather', ['nam', 'nu'], 'lao', 'tru_cot', 'giau'),
 ('dn_lao02', 'Lão bà: áo vải thô, khăn quàng', 'a plain coarse cotton jacket with a woollen shawl across the shoulders and a long skirt or trousers, a village grandmother', ['nu'], 'lao', 'dan_thuong', 'ngheo'),
 ('dn_te01', 'Trẻ em: yếm, quần hở đũng thô', 'a little cotton bib-top (doudou) with a bright embroidered pattern over long trousers, a village toddler-child', ['nam', 'nu'], 'te', 'dan_thuong', 'ngheo'),
 ('dn_te02', 'Trẻ em: áo thêu hổ, mũ không hiện', 'a bright small jacket embroidered with a tiger pattern and a red sash, long trousers, a pampered child', ['nam', 'nu'], 'te', 'quy_toc', 'giau'),
 ('dn_gay01', 'Thư sinh gầy: áo xanh vá', 'a faded blue scholar robe with neat patches at the elbows and a thin cloth sash, a poor starving scholar', ['nam', 'nu'], 'gay', 'thu_sinh', 'ngheo'),
 ('dn_beo01', 'Chủ tửu lầu béo: áo gấm, tạp dề', 'a rich silk jacket with a stained apron tied under a round belly and a cloth belt, a jolly tavern owner', ['nam', 'nu'], 'beo', 'thuong_nhan', 'kha'),
]
POSES_ALL = ['tay_buong', 'khoanh_tay', 'tay_sau_lung', 'tay_chong_eo', 'chong_gay', 'hai_tay_chong_eo']


def main():
    out = [{'id': i, 'nhanh': 'S_dang_nguoi', 'ten': t, 'mo_ta': t, 'gioi': g, 'prompt_en': p, 'dang': d, 'tags': {'than_phan': tp, 'gia': ga, 'dang_nguoi': d}, 'poses': DANGS[d]['poses']} for i, t, p, g, d, tp, ga in SPECIFIC]
    json.dump(out, open(D + '/outfit_lib/mau_dang_nguoi.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(out), 'kiểu đặc thù')


if __name__ == '__main__':
    main()
