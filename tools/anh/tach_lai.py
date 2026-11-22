import os, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t229_dia_diem_hinh as D
L = os.path.dirname(os.path.abspath(__file__)) + '/figure_lib'
n = 0
for sub, pat in (('dia_diem', 'dia_diem/*/*.png'), ('the_luc_lon', 'the_luc_lon/*.png'), ('dia_diem_trong', 'dia_diem_trong/*/*.png')):
    D.OUT = f'{L}/{sub}'
    for fn in glob.glob(f'{L}/{pat}'):
        if os.path.basename(fn).startswith(('thu', 'bang')): continue
        D.cat(fn, hong=True); n += 1
print(n, 'ảnh tách lại')
