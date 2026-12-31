# bash quay.sh <id> <ra>: chụp nhân vật từng khúc 16 khung (sau chuan_nom.py), 4 khúc một lượt. Ra <ra>/p*/nam_a4.jpg, b4
mot(){ DOAN=${DOAN:-4} TEN=_q4 timeout 150 node chay.mjs $2/p$3 nam so_que.js $1 > $2/p$3/l.txt 2>&1; }; export -f mot
ls -d $2/p[0-9]* | sed 's/.*p//' | xargs -P 4 -I{} bash -c "mot $1 $2 {}"; ls $2/p*/nam_a4.jpg | wc -l
