cd /d/Code/Game/tools/anh
for b in "$@"; do NHANH=$b PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut; done
echo DONE
