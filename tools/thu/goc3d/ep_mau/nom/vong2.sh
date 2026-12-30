python - <<'E'
s=open('fite.js',encoding='utf-8').read()
a=s.index("let tot=null;for(const kd");b=s.index("truoc=tot.o;dat(tot.o)")
t=s[:a]+"const o0=RA1[VT];let o={...o0},e=gia(o),st={...buoc0};for(const c in st)st[c]*=.4;for(let v=0;v<16;v++){for(const c in bien){let an=0;for(const sg of [1,-1]){const o2={...o,[c]:Math.max(bien[c][0],Math.min(bien[c][1],o[c]+sg*st[c]))},e2=gia(o2);if(e2<e-1e-9){o=o2;e=e2;an=1;break}}st[c]*=an?1.25:.6}}const tot={e,o};RA1[VT]=o;\n  "+s[b:]
t=t.replace("for(const i of IS){","for(let LUOT=0;LUOT<3;LUOT++)for(let VT=0;VT<IS.length;VT++){const i=IS[VT];if(LUOT===2&&VT===0)out.length=0;")
t=t.replace("if(truoc)for(const c in bien)e+=(i>=28?(c==='ph'?40:4):1)*WM[c]*(o[c]-truoc[c])**2;","if(VT>0&&VT<IS.length-1){const A=RA1[VT-1],B=RA1[VT+1],f=(i-IS[VT-1])/(IS[VT+1]-IS[VT-1]);for(const c in bien)e+=(i>=28?16:5)*WM[c]*(o[c]-A[c]-(B[c]-A[c])*f)**2}")
import json;o=[x['o'] for x in json.load(open('e2/nam.json'))['out']];[a.setdefault('lz',-.355) for a in o]
open('fitf.js','w',encoding='utf-8').write('const RA1='+json.dumps(o)+';\n'+t)
E
GOC=$PWD/mo5 timeout 60 node kx2.mjs e3 nam fitf.js | awk '{print $1,$2}' | cut -c1-120 | tr '\n' ' '
BO=47,50 node ghi5.cjs; cp /d/Code/Game/thu_tran_3d/goc_*.js mo5/
for a in "g1 nam dogk.js" "x5 nam chan.js" "x5n nu chan.js" "q5 nam quay.js" "q5n nu quay.js"; do echo "$a"; done | xargs -P4 -L1 sh -c 'mkdir -p $0;GOC=$PWD/mo5 timeout 55 node kx2.mjs $0 $1 $2 > lg_$0_$2.txt'
tail -9 lg_x5_chan.js.txt;echo NU;tail -9 lg_x5n_chan.js.txt|head -4; python -c "
import json;d=json.load(open('g1/nam.json'));print(d.get('kq',d)['kd_cheo_xuong'])
for x in json.load(open('e3/nam.json'))['out']:
  print(x['i'],*[x['o'].get(k) for k in('u','v','ux','vx','goc','ph','pn','b','f','bx','fx')])
from PIL import Image
o=Image.new('RGB',(2000,1920))
for r,(p,js) in enumerate((('q5/nam',range(3)),('q5n/nu',range(1,3)))):
 for j in js:
  im=Image.open(f'{p}_q{j}.jpg')
  for i in range(20):
    n=(j*20+i) if r==0 else 60+(j-1)*20+i;c=im.crop((i%4*720,i//4*500,i%4*720+720,i//4*500+500)).crop((60,0,660,500)).resize((200,167));o.paste(c,(n%10*200,n//10*175))
o.save('tam.jpg')"
