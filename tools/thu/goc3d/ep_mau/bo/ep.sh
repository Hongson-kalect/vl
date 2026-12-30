# bash ep.sh <id> <thu muc ra> : bang so -> hinh nom -> than -> hai tay (song song)
set -e; cd "$(dirname "$0")"; python nom1.py $1 $2 | head -1; export GOC=${GOC:-D:/Code/Game/thu_tran_3d}
[ -n "$GIUTHAN" ] || PHAN=than timeout 60 node chay.mjs $2 nam ep1.js $1 > $2/than.txt
PHAN=tk timeout 100 node chay.mjs $2 nam ep1.js $1 > $2/tk.txt & PHAN=tp timeout 100 node chay.mjs $2 nam ep1.js $1 > $2/tp.txt & wait
for f in than tk tp; do echo "== $f"; tail -n +2 $2/$f.txt | paste - - - ; done
