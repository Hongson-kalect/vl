# bash kiem.sh <id> <ra>: do ban phat lai, nam va nu, song song
cd "$(dirname "$0")"; export GOC=${GOC:-D:/Code/Game/thu_tran_3d}; for a in nam nu; do TEN=_do timeout 60 node chay.mjs $2 $a do1.js $1 > $2/do_$a.txt & done; wait; cat $2/do_nam.txt $2/do_nu.txt
