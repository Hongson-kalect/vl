cd /d/Code/Game/tools/anh
until grep -q DONE run_theluc.log; do sleep 10; done
for d in lao te beo gay; do for g in nu nam; do DANG=$d GIOI=$g PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut; done; done
echo DONE
