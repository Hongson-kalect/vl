# Dang que xem truoc cua KIEM02 bo xuong roi quet ngang hai nhat (nguoi dung duyet xong moi dung). Don vi = dai chan; x + ve nguoi xem, z + ve dich, do so voi hong; goc nguc/hong do lien tuc, giam = quay phai.
import numpy as np, math
from PIL import Image,ImageDraw,ImageFont
T='D:/Code/Game/tools/thu/goc3d/tai/kiem02/'  # anh mau 8 o moi tam, chi co tren may (gitignore)
F=[Image.open(f'{T}mau{i}.jpg').convert('RGB') for i in range(7)]
v=lambda *a:np.array(a,float);n1=lambda a:a/max(1e-9,np.linalg.norm(a));rd=math.radians
def ik(a,h,e,l1,l2):
    d=h-a;L=np.linalg.norm(d);m=(l1+l2)*.99
    if L>m:h=a+d/L*m;L=m
    u=n1(h-a);k=(l1*l1-l2*l2+L*L)/(2*L);r=math.sqrt(max(0,l1*l1-k*k));p=e-a;p=p-u*(p@u);return a+u*k+n1(p)*r,h
# ảnh(tấm,ô), giây, nguc, hong, hong y, cổ (y,z so hông), tay phải(x,y,z), huong kiem, tay trái, chân phải(z,cao), chân trái(z,cao), tên, chữ
P=[
((0,0),'804,40',60,65,.80,(1.55,-.05),(.32,1.05,.15),(.05,.86,.5),(.25,1.14,.42),(.4,0),(-.42,0),'1  Vào đòn','Từ thế thủ, tay trái buông\nchuôi, kiếm nhấc lên'),
((0,4),'804,54',35,50,.84,(1.5,.17),(-.28,1.8,-.32),(-.05,.72,-.7),(.12,.98,.42),(.66,0),(-.53,.05),'2  TRƯỚC KHI BỔ','Kiếm qua vai phải ra sau,\nchân phải bước dài, tay trái\nche trước ngực'),
((1,0),'804,67',95,75,.79,(1.38,.28),(.05,1.1,1.6),(.03,.18,1),(-.05,1.18,-.55),(.68,0),(-.5,0),'3  Bổ xuống','Vai phải lao tới, tay kiếm\nduỗi thẳng, tay trái\nvăng ra sau'),
((1,6),'804,87',118,85,.75,(1.37,.2),(.36,.6,-.18),(.08,-.05,-1),(-.32,1.18,-.25),(.78,0),(-.53,0),'4  Thu về hông trái','Kiếm lướt qua trước bụng,\nchĩa ra sau bên TRÁI;\ngiữ khoảng 0,15 giây'),
((2,7),'805,17',100,80,.80,(1.42,.36),(.36,1.52,.34),(.1,-.15,-1),(-.12,1.08,-.45),(.95,0),(-.6,0),'5  TRƯỚC QUÉT 1','Tay kiếm lên ngang mặt,\nkhuỷu chĩa về địch, kiếm\nnằm ngang trên vai trái'),
((3,2),'805,27',98,75,.74,(1.32,.48),(.05,1.08,1.9),(.03,0,1),(-.05,1.08,-.4),(.95,0),(-.85,0),'6  Quét ngang 1','Vung từ trái ra trước, tay\nduỗi thẳng, chân sau đạp\nthẳng, người chồm tới'),
((4,1),'805,50',106,80,.70,(1.27,.45),(.45,.95,.34),(.12,.25,-1),(-.1,.82,-.36),(.68,0),(-.78,0),'7  Cuộn cổ tay','Co khuỷu, kiếm vòng phía\nngực rồi chĩa ra sau;\nchân không nhấc'),
((4,5),'805,64',104,80,.72,(1.32,.32),(.38,1.44,.2),(.1,-.1,-1),(-.1,1.0,-.44),(.6,0),(-.88,0),'8  TRƯỚC QUÉT 2','Như dáng 5 nhưng người\nthấp hơn, chân rộng hơn'),
((5,1),'805,77',100,75,.71,(1.29,.48),(.05,1.04,1.9),(.03,0,1),(-.05,1.18,-.42),(.78,0),(-.88,0),'9  Quét ngang 2','Tay duỗi thẳng, giữ dáng\nkhoảng 0,2 giây cho rõ'),
((6,5),'806,34',65,70,.82,(1.5,.0),(.32,1.04,.33),(.05,.6,.8),(.36,.98,.12),(.5,0),(-.42,0),'10  Thu về','Đứng lên, hai tay cầm lại,\nđúng thế thủ thường'),
]
W,H=300,300;fo=lambda s,b=0:ImageFont.truetype('C:/Windows/Fonts/segoeui'+('b' if b else '')+'.ttf',s)
BG='#efe8d6';MU='#2f241a';DO='#b3301c';XA='#1f5fa8';A=Image.new('RGB',(5*W,2*880),BG);d=ImageDraw.Draw(A)
def ve(ox,oy,pr,p,U):
    (_,_,ng,hg,hy,co,tR,mk,tL,cR,cL,_,_)=p
    hd=lambda a:v(math.sin(rd(a)),0,math.cos(rd(a)));ben=lambda a:v(-math.cos(rd(a)),0,math.sin(rd(a)))  # ben phai
    Pv=v(0,hy,0);N=v(.0,co[0],co[1]);C=N-n1(N-Pv)*.08;sR,sL=C+ben(ng)*.24,C-ben(ng)*.24;hR,hL=Pv+ben(hg)*.12,Pv-ben(hg)*.12
    eR,gR=ik(sR,v(*tR),(sR+v(*tR))/2+(v(.1,.05,.6) if tR[0]>.3 and tR[1]>1.4 else v(0,-.5,0)-hd(ng)*.1),.313,.393);eL,gL=ik(sL,v(*tL),(sL+v(*tL))/2+v(0,(.3 if tL[1]>1.4 else -.5),0)-ben(ng)*.4,.313,.393)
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
        mt=hd(ng) if 0 else n1(hd(ng)*.5+v(0,0,1)) if abs((ng+180)%360-180)>40 else hd(ng);d.line([(x,y),(x+mt[2]*r*1.6,y)],fill=MU,width=3)
    else:
        q=v(0,0,0)+C;q2=q+hd(ng)*.62;a,b=M(q),M(q2);d.line([a,b],fill='#d08a00',width=5);u=n1(v(b[0]-a[0],b[1]-a[1]));p_=v(-u[1],u[0]);d.polygon([tuple(v(*b)+u*12),tuple(v(*b)+p_*8),tuple(v(*b)-p_*8)],fill='#d08a00')
for i,p in enumerate(P):
    X=i%5*W;Y=i//5*880;s,o=p[0];c=F[s].crop((int(o%4*162.75),o//4*187+12,min(643,int(o%4*162.75+162)),o//4*187+166)).resize((290,276),Image.LANCZOS)
    chinh=i in(1,4,7)
    if chinh:d.rectangle((X+3,Y+3,X+W-3,Y+874),outline=DO,width=4)
    d.text((X+12,Y+10),p[11],font=fo(22,1),fill=DO if chinh else MU);A.paste(c,(X+5,Y+42));d.text((X+12,Y+48),'mẫu',font=fo(15),fill='#7c6b55')
    gy=Y+570;d.line((X+14,gy,X+W-14,gy),fill='#8f7d5e',width=3);ve(X+125,gy,'ngang',p,88)
    d.text((X+12,Y+580),'nhìn từ trên',font=fo(15),fill='#7c6b55');ve(X+125,Y+690,'tren',p,76)
    d.multiline_text((X+12,Y+782),p[12],font=fo(18),fill=MU,spacing=4)
A.save(T+'dang_que.png')
