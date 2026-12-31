# bash ghep_mink.sh <id> <ra>: sau chuan_nom.py. Xuất số liệu, giải mink, ghép, đo lại vai theo dáng mới, giải lần hai, chụp khúc
P=${MINK:-/d/AI/mink/env/Scripts/python}; [ -n "$LAI" ] || DOAN=4 TEN=_x4 node chay.mjs $2 nam so_que.js $1 >/dev/null; m=$2/mink; mkdir -p $m
nhet(){ $P - $2 $1 <<'P'
import json,sys,glob,os
r,t=sys.argv[1:3];q=json.load(open(t))
for f in [r+'/nom.json']+glob.glob(r+'/p*/nom.json'):
    d=json.load(open(f));d['mink']=q;g=f.replace(r,r+'/mink');os.makedirs(os.path.dirname(g),exist_ok=True);json.dump(d,open(g,'w'))
P
}
$P mink_tay.py giai $2/nam_x4.json $2/nom.json $m/l1.json | tail -9 | head -3; nhet $m/l1.json $2
DOAN=5 TEN=_x5 node chay.mjs $m nam so_que.js $1 >/dev/null; cp $m/l1.json.npy $m/l2.json.npy; LAI=1 $P mink_tay.py giai $m/nam_x5.json $2/nom.json $m/l2.json | tail -8; nhet $m/l2.json $2
DOAN=5 TEN=_x5 node chay.mjs $m nam so_que.js $1 | tail -4; $P mink_tay.py do $m/nam_x5.json $2/nom.json "mink, đo trên nhân vật"
