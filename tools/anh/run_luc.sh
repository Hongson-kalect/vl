cd /d/Code/Game/tools/anh
until grep -q DONE run_goicam.log; do sleep 10; done
GIOI=nam NHANH=G_nam_luc_luong PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut
echo DONE
