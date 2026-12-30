# Nguoi que 3D: x + ve phia nguoi xem (ben trai nhan vat), y len, z ve phia dich. Don vi = dai chan.
import json,math,glob,numpy as np
from PIL import Image,ImageDraw,ImageFont
U=178;Z=lambda X:(X-195)/U-.355;Y=lambda v:(380-v)/U
BAP,CANG,NAM,LUNG,VAI,KIEM,DUI,ONG,HANG=.38,.30,.08,.65,.21,1.05,.5,.5,.11
# t, nguc, hong(do, + sang trai), nghieng vai kiem xuong, hong(y,z), co(px), tay kiem(px,x), khuyu(px,x), mui(px,x), tay kia(px,x), khuyu kia(px,x), chan truoc(z,cao)
K=[
(.10,-14,6,0,(.775,.00),(258,100),(318,160,-.08),(262,190,-.28),(405,-20,-.15),(341,199,.14),(290,175,.30),(.45,.03)),
(.16,-46,-10,0,(.76,.02),(280,112),(262,102,-.34),(225,165,-.40),(292,-60,-.34),(374,188,.10),(320,180,.24),(.55,.05)),
(.205,-58,-14,0,(.73,.07),(290,118),(236,100,-.34),(232,152,-.44),(196,-60,-.36),(384,200,.06),(342,186,.20),(.70,.04)),
(.25,-30,12,0,(.70,.14),(305,130),(283,92,-.30),(300,150,-.42),(104,-32,-.36),(320,222,.16),(290,200,.34),(.80,0)),
(.30,34,34,.05,(.69,.20),(322,148),(385,110,-.12),(372,162,-.24),(292,0,-.20),(258,222,.10),(246,176,.20),(.80,0)),
(.333,70,44,.1,(.685,.225),(327,155),(470,164,.02),(420,195,-.08),(500,40,.05),(210,205,.02),(243,165,.06),(.80,0)),
(.367,90,50,.18,(.68,.24),(328,160),(500,218,.18),(440,208,.10),(700,232,.32),(196,186,-.10),(238,164,-.06),(.80,0)),
(.40,100,53,.22,(.67,.245),(325,163),(462,270,.38),(410,238,.30),(640,330,.75),(197,180,-.18),(240,164,-.12),(.80,0)),
(.433,108,56,.26,(.665,.245),(320,163),(375,298,.54),(360,250,.46),(410,385,1.30),(214,182,-.24),(244,164,-.16),(.80,0)),
(.467,115,58,.28,(.665,.24),(315,163),(297,300,.60),(335,255,.54),(270,392,1.30),(236,187,-.30),(250,165,-.20),(.80,0)),
(.50,120,60,.28,(.67,.235),(312,162),(243,296,.56),(326,258,.58),(110,372,.95),(242,196,-.32),(252,170,-.22),(.80,0)),
(.55,122,60,.26,(.675,.23),(310,160),(222,280,.50),(312,258,.58),(30,320,.68),(240,210,-.32),(248,176,-.24),(.80,0)),
(.60,122,60,.24,(.68,.225),(306,157),(222,268,.46),(306,254,.56),(17,275,.52),(232,226,-.30),(240,184,-.26),(.80,0)),
(.68,116,56,.2,(.69,.21),(298,150),(232,250,.42),(318,246,.52),(28,205,.44),(214,234,-.26),(222,196,-.26),(.80,0)),
(.74,96,48,.12,(.715,.16),(285,140),(258,240,.42),(330,238,.44),(60,165,.46),(198,238,-.14),(212,200,-.16),(.79,.0)),
(.80,72,38,.05,(.745,.09),(270,128),(312,214,.38),(338,208,.30),(145,100,.55),(196,243,.02),(206,200,.02),(.68,.04)),
(.867,50,28,0,(.765,.04),(258,112),(350,172,.18),(318,196,.04),(330,-20,.42),(240,240,.22),(232,200,.20),(.52,.035)),
(.933,28,18,0,(.77,.01),(254,100),(345,180,.02),(290,200,-.14),(470,40,.08),(300,225,.16),(262,196,.28),(.40,.01)),
]
v=lambda *a:np.array(a,float);n1=lambda a:a/max(1e-9,np.linalg.norm(a))
def ik(a,h,e,l1,l2):  # a goc, h dich, e goi y khuyu
    d=h-a;L=np.linalg.norm(d);m=(l1+l2)*.985
    if L>m:h=a+d/L*m;L=m
    u=n1(h-a);k=(l1*l1-l2*l2+L*L)/(2*L);r=math.sqrt(max(0,l1*l1-k*k));p=e-a;p=p-u*(p@u);return a+u*k+n1(p)*r,h
def que(k):
    t,ng,hg,ngh,(y,z),co,tk,kh,mu,tt,kt,(cz,cc)=k;P=v(0,y,z);H=P+v(0,.148,0)
    N=v(0,Y(co[1]),Z(co[0]));dz,dy=N[2]-z,N[1]-H[1];x2=LUNG**2-dz*dz-dy*dy;tr=math.sin(math.radians(ng))
    x=min(.34,math.sqrt(max(0,x2)))*(1 if tr>0 else -1)*min(1,abs(tr)*1.1);N[0]=x;N=H+n1(v(x,math.sqrt(max(.05,LUNG**2-x*x-dz*dz)),dz))*LUNG
    a=math.radians(ng);len_=n1(N-H);R=v(-math.cos(a),0,math.sin(a));R=n1(R-len_*(R@len_)*.6);R=n1(R-v(0,ngh,0));C=N-len_*.10
    J={'hong':P,'hips':H,'co':N,'dau':N+n1(len_+v(0,.6,.1))*.17,'vp':C+R*VAI,'vt':C-R*VAI}
    J['kp'],g=ik(J['vp'],v(tk[2],Y(tk[1]),Z(tk[0])),v(kh[2],Y(kh[1]),Z(kh[0])),BAP,CANG+NAM);J['tp']=g;w=n1(g-J['kp']);J['cp']=J['kp']+w*CANG
    J['kt'],g2=ik(J['vt'],v(tt[2],Y(tt[1]),Z(tt[0])),v(kt[2],Y(kt[1]),Z(kt[0])),BAP,CANG+NAM);J['tt']=g2;J['ct']=J['kt']+n1(g2-J['kt'])*CANG
    d=n1(v(mu[2],Y(mu[1]),Z(mu[0]))-v(tk[2],Y(tk[1]),Z(tk[0])));J['mui']=g+d*KIEM
    b=math.radians(hg);r=v(-math.cos(b),0,math.sin(b))*HANG;J['hp'],J['ht']=P+r,P-r;J['ap'],J['at']=v(-.14,.08+cc,cz),v(.14,.08,-.355)
    J['gp'],J['ap']=ik(J['hp'],J['ap'],J['hp']+v(-.1,0,1),DUI,ONG);J['gt'],J['at']=ik(J['ht'],J['at'],J['ht']+v(.75,0,.65),DUI,ONG);J['t']=t;J['nguc'],J['xhong']=ng,hg;return J
if __name__=='__main__':
    JS=[que(k) for k in K];json.dump([{q:(list(map(float,a)) if hasattr(a,'shape') else a) for q,a in j.items()} for j in JS],open('que.json','w'))
    R='C:/Users/mouse/.claude/projects/D--Code-Game/bdcbc30d-a214-456b-b755-9fc65d46c31c/tool-results/*';S=[]
    for k,n,t0,cw in(('9bff2w',12,.0,315),('23t1l2',12,.4,313.3),('xmn4yq',8,.8,313.3)):
        im=Image.open(glob.glob(R+k+'.jpg')[0]).convert('RGB');ch=252*cw/375
        for i in range(n):x=i%4*cw;y=i//4*ch;S.append((t0+i/30,im.crop((round(x)+1,round(y)+2,round(x+cw)-3,round(y+ch)-1)),cw))
    XG=[('hips','co','#333'),('co','dau','#333'),('vp','vt','#333'),('hp','ht','#333'),('hips','hong','#333'),('vt','kt','#2f7fd0'),('kt','tt','#2f7fd0'),('ht','gt','#2f7fd0'),('gt','at','#2f7fd0'),('hp','gp','#c22'),('gp','ap','#c22'),('vp','kp','#c22'),('kp','tp','#c22'),('tp','mui','#e08a00')]
    W,Hh=300,250;o=Image.new('RGB',(W*6,Hh*9),'white')
    for i,j in enumerate(JS):
        im=min(S,key=lambda s:abs(s[0]-j['t']-.0));c,cw=im[1],im[2];sc=cw/.7/(417.7/.4)  # px cu -> px 178
        z0=lambda p:(( (p[2]+.355)*U+195)*.4/417.7+.2-.03)/.7*cw;y0=lambda p:((380-p[1]*U)*.4/417.7+.12-.05)*cw/.7
        col,row=i%6,i//6
        f=.95;b=c.resize((round(c.width*f),round(c.height*f)));o.paste(b,(col*W,row*3*Hh));d=ImageDraw.Draw(o)
        def ve(px,py,ox,oy,wd=4):
            for a,e,m in XG:d.line((ox+px(j[a]),oy+py(j[a]),ox+px(j[e]),oy+py(j[e])),fill=m,width=wd)
            r=11;d.ellipse((ox+px(j['dau'])-r,oy+py(j['dau'])-r,ox+px(j['dau'])+r,oy+py(j['dau'])+r),outline='#333',width=3)
        ve(lambda p:z0(p)*f,lambda p:y0(p)*f,col*W,row*3*Hh,3);d.text((col*W+4,row*3*Hh+14),f"{j['t']:.3f} (mau {im[0]:.2f})",fill='red')
        s=88;ve(lambda p:130+(p[2]-.1)*s*1.0,lambda p:225-p[1]*s,col*W,row*3*Hh+Hh)      # nhin ngang
        ve(lambda p:150+(p[2]-.1)*s,lambda p:110+p[0]*s,col*W,row*3*Hh+2*Hh);d.text((col*W+4,row*3*Hh+2*Hh+4),'nhin tu tren',fill='#888')
        sp=np.linalg.norm(j['tp']-v(0,0,0))
    o.save('que.png')
