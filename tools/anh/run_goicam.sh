cd /d/Code/Game/tools/anh
until grep -q DONE run_nam.log; do sleep 10; done
NHANH=F_nu_goi_cam PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut
echo DONE
