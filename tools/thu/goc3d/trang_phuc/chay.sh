#!/bin/bash
# chay.sh nam|nu [màu r,g,b]: may + nướng một bộ, ra thu_tran_3d/nv/tp_truong_bao_<ai>.glb (khoảng 4 phút)
cd "$(dirname "$0")"; ./b.sh tai/log_may_$1.txt ../tai/t$1.blend -P may.py -- $1 tai/may_$1.blend | grep "LUU\|rror" && ./b.sh tai/log_nuong_$1.txt tai/may_$1.blend -P nuong.py -- $1 ../../../../thu_tran_3d/nv/tp_truong_bao_$1.glb $2 | grep "XONG\|MAT\|CHE\|SANG\|rror"
