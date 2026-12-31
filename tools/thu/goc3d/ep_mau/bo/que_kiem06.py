# Dang que xem truoc cua KIEM06 xoay chem (nguoi dung duyet xong moi dung). Don vi = dai chan; x + ve nguoi xem, z + ve dich, do so voi hong; goc nguc/hong do lien tuc, giam = quay phai.
import numpy as np, math
from PIL import Image,ImageDraw,ImageFont
T='D:/Code/Game/tools/thu/goc3d/tai/kiem06/'  # anh mau 6 o moi tam, chi co tren may (gitignore)
F=[Image.open(f'{T}mau{i}.jpg').convert('RGB') for i in range(6)]
v=lambda *a:np.array(a,float);n1=lambda a:a/max(1e-9,np.linalg.norm(a));rd=math.radians
def ik(a,h,e,l1,l2):
    d=h-a;L=np.linalg.norm(d);m=(l1+l2)*.99
    if L>m:h=a+d/L*m;L=m
    u=n1(h-a);k=(l1*l1-l2*l2+L*L)/(2*L);r=math.sqrt(max(0,l1*l1-k*k));p=e-a;p=p-u*(p@u);return a+u*k+n1(p)*r,h
# ảnh(tấm,ô), giây, nguc, hong, hong y, cổ (y,z so hông), tay phải(x,y,z), huong kiem, tay trái, chân phải(z,cao), chân trái(z,cao), tên, chữ
P=[
((0,0),'817,73',65,70,.78,(1.45,-.12),(.34,1.08,.36),(.1,.65,.75),(.36,.95,.1),(.3,0),(-.43,0),'1  Thế thủ','Ngực quay về người xem,\nchân phải trước,\nhai tay cầm kiếm'),
((1,0),'817,93',-85,-90,.84,(1.5,0),(-.32,1.36,-.02),(-.1,.7,.7),(-.3,1.45,.22),(0,0),(.42,.12),'2  Bước chân trái','Quay phải, lưng về\nngười xem, chân trái\nbước qua'),
((1,4),'818,07',-195,-200,.8,(1.47,-.05),(.12,1.08,-.55),(.05,1,-.05),(.3,1.45,-.3),(-.1,.03),(.2,0),'3  Quay lưng về địch','Kiếm dựng ở phía sau,\ntay trái đưa lên mặt'),
((2,1),'818,17',-265,-265,.66,(1.28,.2),(.36,1.12,-.14),(.05,.4,-.9),(.33,1.45,.1),(.82,0),(-.5,0),'4  TRƯỚC KHI CHÉM','Chân phải bước dài, hạ thấp.\nKiếm vắt sang TRÁI, dưới\ntay trái; ngực chưa mở'),
((2,3),'818,23',-320,-310,.72,(1.26,.36),(.02,1.02,.98),(.12,-.02,1),(.33,1.3,.35),(.42,0),(-.92,.04),'5  Chém ngang','Hông rồi ngực bung về địch,\ntay phải duỗi thẳng,\nchân trái đạp thẳng'),
((3,0),'818,33',-405,-380,.82,(1.47,.12),(-.62,1.2,-.1),(-.85,0,-.5),(-.1,1.08,.62),(0,0),(-.55,.2),'6  Theo đà','Kiếm quét hết sang phải,\nchân trái kéo lên'),
((3,4),'818,47',-445,-435,.84,(1.5,.06),(-.3,1.28,-.72),(-.05,.12,-1),(-.3,1.02,.3),(-.15,0),(.4,.02),'7  SAU KHI CHÉM','Tay kiếm duỗi ngang vai ra\nSAU, lưng về người xem, mặt\nnhìn địch, chân trái trước'),
((5,3),'818,90',-445,-440,.8,(1.47,.02),(-.32,1.08,.36),(-.1,.85,.45),(-.33,.98,.22),(-.3,0),(.42,0),'8  Thu về','Thế thủ ĐẢO: chân trái\ntrước, lưng về người xem'),
]
W,H=300,300;fo=lambda s,b=0:ImageFont.truetype('C:/Windows/Fonts/segoeui'+('b' if b else '')+'.ttf',s)
BG='#efe8d6';MU='#2f241a';DO='#b3301c';XA='#1f5fa8';A=Image.new('RGB',(4*W,2*880),BG);d=ImageDraw.Draw(A)
def ve(ox,oy,pr,p,U):
    (_,_,ng,hg,hy,co,tR,mk,tL,cR,cL,_,_)=p
    hd=lambda a:v(math.sin(rd(a)),0,math.cos(rd(a)));ben=lambda a:v(-math.cos(rd(a)),0,math.sin(rd(a)))  # ben phai
    Pv=v(0,hy,0);N=v(.0,co[0],co[1]);C=N-n1(N-Pv)*.08;sR,sL=C+ben(ng)*.24,C-ben(ng)*.24;hR,hL=Pv+ben(hg)*.12,Pv-ben(hg)*.12
    eR,gR=ik(sR,v(*tR),(sR+v(*tR))/2+v(0,-.5,0)-hd(ng)*.1,.313,.393);eL,gL=ik(sL,v(*tL),(sL+v(*tL))/2+v(0,(.3 if tL[1]>1.4 else -.5),0)-ben(ng)*.4,.313,.393)
    aR,aL=v(hR[0],.08+cR[1],cR[0]),v(hL[0],.08+cL[1],cL[0]);kR,aR=ik(hR,aR,hR+hd(hg)*.6+v(0,0,.35 if cR[0]>-.2 else .1),.47,.5);kL,aL=ik(hL,aL,hL+hd(hg)*.6+v(0,0,.35 if cL[0]>-.2 else .1),.47,.5)
    mui=gR+n1(v(*mk))*1.0;dau=N+n1(N-Pv)*.17
    M=(lambda q:(ox+q[2]*U,oy-q[1]*U)) if pr=='ngang' else (lambda q:(ox+q[2]*U,oy+q[0]*U))
    sau=(lambda q:q[0]) if pr=='ngang' else (lambda q:q[1]);L=[]
    for a,b,c,w in[(hR,kR,DO,9),(kR,aR,DO,8),(hL,kL,XA,9),(kL,aL,XA,8),(Pv,C,MU,11),(sR,sL,MU,10),(hR,hL,MU,10),(C,N,MU,8),(sR,eR,DO,9),(eR,gR,DO,8),(sL,eL,XA,9),(eL,gL,XA,8),(gR,mui,'#6d6d6d',5)]:L.append((sau((a+b)/2),a,b,c,w))
    if pr=='tren':L=[l for l in L if l[3]!=MU or l[4]==10]
    for _,a,b,c,w in sorted(L,key=lambda l:l[0]):
        d.line([M(a),M(b)],fill=c,width=w)
        for q in(a,b):x,y=M(q);d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=c)
    x,y=M(dau);r=.12*U;d.ellipse((x-r,y-r,x+r,y+r),fill=BG,outline=MU,width=4)
    if pr=='ngang':  # mat luon nhin ve dich tru luc quay lung
        mt=hd(ng) if p[2]==-195 else n1(hd(ng)*.5+v(0,0,1)) if abs((ng+180)%360-180)>40 else hd(ng);d.line([(x,y),(x+mt[2]*r*1.6,y)],fill=MU,width=3)
    else:
        q=v(0,0,0)+C;q2=q+hd(ng)*.62;a,b=M(q),M(q2);d.line([a,b],fill='#d08a00',width=5);u=n1(v(b[0]-a[0],b[1]-a[1]));p_=v(-u[1],u[0]);d.polygon([tuple(v(*b)+u*12),tuple(v(*b)+p_*8),tuple(v(*b)-p_*8)],fill='#d08a00')
for i,p in enumerate(P):
    X=i%4*W;Y=i//4*880;s,o=p[0];c=F[s].crop((o%3*217,o//3*195+ (14 if o<3 else 14),min(651-8,o%3*217+217),o//3*195+165)).resize((290,int(151*290/217)),Image.LANCZOS)
    chinh=i in(3,6)
    if chinh:d.rectangle((X+3,Y+3,X+W-3,Y+874),outline=DO,width=4)
    d.text((X+12,Y+10),p[11],font=fo(22,1),fill=DO if chinh else MU);A.paste(c,(X+5,Y+44));d.text((X+12,Y+48),'mẫu',font=fo(15),fill='#7c6b55')
    gy=Y+480;d.line((X+14,gy,X+W-14,gy),fill='#8f7d5e',width=3);ve(X+140,gy,'ngang',p,104)
    d.text((X+12,Y+495),'nhìn từ trên',font=fo(15),fill='#7c6b55');ve(X+145,Y+635,'tren',p,92)
    d.multiline_text((X+12,Y+772),p[12],font=fo(18),fill=MU,spacing=4)
A.save(T+'dang_que.png')
