"""Trích động tác 2D (xuong2n/dong_tac.json) cho goc_2d.js. Chạy ở gốc dự án: python tools/thu/goc3d/lay_2d.py kd_dam_giua kd_nhay_bo ..."""
import json, sys
J = json.load(open('thu_tran_3d/xuong2n/dong_tac.json', encoding='utf-8')); G = ('ten', 'cham', 'moc', 'k')
json.dump({'DUNG': J['DUNG'], 'THE': J['THE'], 'DONG': {k: {g: J['DONG'][k][g] for g in G if g in J['DONG'][k]} for k in sys.argv[1:]}}, open('thu_tran_3d/dong_that/don_2d.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('xong', sys.argv[1:])
