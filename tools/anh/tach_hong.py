import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t229_dia_diem_hinh as D
L = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib'
for sub, fs in (('dia_diem', ['tong_mon/tong_mon_van_thuy_a', 'tong_mon/tong_mon_van_thuy_b', 'trung_tam/trung_tam_dai_duc_a', 'trung_tam/trung_tam_dai_duc_b']),
                ('the_luc_lon', ['C1-03_a', 'C1-03_b', 'C1-03_c']), ('dia_diem_trong', ['tran_bao_cac/tran_bao_cac_' + x for x in 'abc'])):
    D.OUT = f'{L}/{sub}'
    for f in fs: D.cat(f'{L}/{sub}/{f}.png', hong=True)
print('xong')
