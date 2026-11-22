cd /d/Code/Game/tools/anh
export PYTHONIOENCODING=utf-8
GIOI=nu python t121_outfit_hs.py
GIOI=nam python t121_outfit_hs.py
GIOI=nu TUOI=tn python t121_outfit_hs.py
GIOI=nam TUOI=tn python t121_outfit_hs.py
for d in lao te beo gay; do for g in nu nam; do DANG=$d GIOI=$g python t121_outfit_hs.py; done; done
echo ALLDONE
