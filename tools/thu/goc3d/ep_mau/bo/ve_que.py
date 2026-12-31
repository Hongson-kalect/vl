# python ve_que.py <nom.json> <ra.jpg> <khung,khung..> [phai]: vẽ que hai góc (ngang, chéo trước)
import sys,json,numpy as np;from PIL import Image,ImageDraw
K=json.load(open(sys.argv[1]))['k'];F=[int(x) for x in sys.argv[3].split(',')];sg=1 if 'phai' in sys.argv else -1;C=230;X=[('hong','co','#222'),('vt','vp','#222'),('ht','hp','#222'),('vt','kt','#2563b0'),('kt','ct','#2563b0'),('ht','gt','#2563b0'),('gt','at','#2563b0'),('hp','gp','#c0392b'),('gp','ap','#c0392b'),('vp','kp','#c0392b'),('kp','cp','#c0392b'),('tp','mui','#888')]
n=min(8,len(F));o=Image.new('RGB',(n*C,(len(F)+n-1)//n*C*2),'#efe6d2');d=ImageDraw.Draw(o)
for j,i in enumerate(F):
    J=K[i]['J'];z=J['hong'][2]
    for w in(0,1):
        a,b=j%n*C,(j//n*2+w)*C;q=lambda p:(a+C/2+(sg*(p[2]-z) if w==0 else p[0]*.967-(p[2]-z)*.254)*92,b+C-12-p[1]*92)
        for s,e,c in X:d.line([q(J[s]),q(J[e])],fill=c,width=5)
        t=q(J['dau']);d.ellipse((t[0]-11,t[1]-13,t[0]+11,t[1]+11),fill='#222');d.text((a+4,b+3),str(i),fill='#000')
o.save(sys.argv[2],quality=88)
