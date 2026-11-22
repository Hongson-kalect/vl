cd /d/Code/Game/tools/anh
export PYTHONIOENCODING=utf-8 ROLE=1
GIOI=nu python t121_outfit_hs.py
GIOI=nam python t121_outfit_hs.py
GIOI=nu TUOI=tn python t121_outfit_hs.py
GIOI=nam TUOI=tn python t121_outfit_hs.py
for g in nu nam; do DANG=lao GIOI=$g python t121_outfit_hs.py; done
echo ALLDONE
