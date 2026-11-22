cd /d/Code/Game/tools/anh
until grep -q DONE run_mau26.log; do sleep 10; done
for b in A_dan_lao_dong B_thuong_phu_quy D_vo_lam E_quan_binh_ta; do GIOI=nam NHANH=$b PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut; done
echo DONE
