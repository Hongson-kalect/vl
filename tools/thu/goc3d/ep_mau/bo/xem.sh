# bash xem.sh <id> <ra>: 4 viec song song: phong to tay phai, tay trai, hong + so goc hang va eo; <ra>/nam_gan_*.jpg, nam_hong.jpg, goc.txt
cd "$(dirname "$0")"; export GOC=${GOC:-D:/Code/Game/thu_tran_3d}; A=${AI:-nam}
DOAN=0 TEN=_g0 timeout 55 node chay.mjs $2 $A gan.js $1 >/dev/null & DOAN=1 TEN=_g1 timeout 55 node chay.mjs $2 $A gan.js $1 >/dev/null & TEN=_h timeout 55 node chay.mjs $2 $A hong.js $1 >/dev/null & TEN=_k timeout 55 node chay.mjs $2 $A gochong.js $1 > $2/goc.txt & wait
