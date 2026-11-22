cd /d/Code/Game/tools/anh
until grep -q DONE run_luc.log; do sleep 15; done
PYTHONIOENCODING=utf-8 python t93_outfit_db.py && PYTHONIOENCODING=utf-8 python t98_style_archive.py
echo DONE
