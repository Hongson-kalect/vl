# bash kiem.sh <id> <ra>: CONG BAT BUOC truoc khi gui. Do ban phat lai nam, nu: xoan bap, xoan cang, khop hang, eo, xuong quay nhanh.
# Dong XOAN / HANG phai la "dat" (bap tay kiem duoc toi -95 khi tay duoi ra sau). Sau do van phai xem.sh va mo tung anh phong to.
cd "$(dirname "$0")"; export GOC=${GOC:-D:/Code/Game/thu_tran_3d}; for a in nam nu; do TEN=_do timeout 60 node chay.mjs $2 $a do1.js $1 > $2/do_$a.txt & TEN=_k timeout 60 node chay.mjs $2 $a gochong.js $1 > $2/hang_$a.txt & done; wait; for a in nam nu; do cat $2/do_$a.txt; sed -n 2p $2/hang_$a.txt; done
