# bash ghi_nan.sh <id> <ra>: ghi ban nan thu_tran_3d/nan/<id>.json vao goc_ep.js (goc_ep.js cu nam trong muc "goc" cua tep nan)
cd "$(dirname "$0")"; export GOC=${GOC:-D:/Code/Game/thu_tran_3d}; mkdir -p $2; for a in nu nam; do TEN=_nan timeout 100 node chay.mjs $2 $a ghi_nan.js $1 & done; wait; node ghi_nan.cjs $1 $2
