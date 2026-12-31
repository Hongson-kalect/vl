# Dang que xem truoc cua KIEM03 xoay nguoi bo rap sat dat (nguoi dung duyet xong moi dung). Don vi = dai chan; x + ve nguoi xem, z + ve dich, do so voi hong; goc nguc/hong do lien tuc, giam = quay phai.
import numpy as np, math
from PIL import Image,ImageDraw,ImageFont
T='D:/Code/Game/tools/thu/goc3d/tai/kiem03/'  # anh mau 8 o moi tam, chi co tren may (gitignore)
F=[Image.open(f'{T}mau{i}.jpg').convert('RGB') for i in range(3)]
v=lambda *a:np.array(a,float);n1=lambda a:a/max(1e-9,np.linalg.norm(a));rd=math.radians
def ik(a,h,e,l1,l2):
    d=h-a;L=np.linalg.norm(d);m=(l1+l2)*.99
    if L>m:h=a+d/L*m;L=m
    u=n1(h-a);k=(l1*l1-l2*l2+L*L)/(2*L);r=math.sqrt(max(0,l1*l1-k*k));p=e-a;p=p-u*(p@u);return a+u*k+n1(p)*r,h
# ảnh(tấm,ô), giây, nguc, hong, hong y, cổ (y,z so hông), tay phải(x,y,z), huong kiem, tay trái, chân phải(z,cao), chân trái(z,cao), tên, chữ
P=[
((0,1),'806,76',60,65,.80,(1.55,-.02),(.32,1.05,.33),(.05,.6,.8),(.36,.98,.12),(.42,0),(-.42,0),'1  Thế thủ','Như thế thủ kiếm thường'),
((0,3),'806,84',100,95,.76,(1.42,.18),(.22,.92,.68),(.05,.4,.92),(-.1,1.5,-.42),(.4,0),(-.5,0),'2  Hạ kiếm','Buông tay trái ra sau, tay\nkiếm hạ thấp về trước'),
((0,5),'806,92',175,150,.82,(1.5,.1),(.36,.8,.12),(.1,-.62,.78),(-.2,1.75,-.05),(.32,0),(-.5,0),'3  Quay lưng lại','Quay TRÁI, lưng về phía\nđịch, kiếm quét thấp sát\nchân, tay trái vung lên'),
((0,6),'806,96',225,205,.90,(1.62,.08),(.3,.95,-.28),(.05,-1,.08),(-.15,1.7,.42),(.3,.04),(.02,.1),'4  Bật lên','Nhún mũi chân, kiếm\ndựng dọc thân'),
((0,7),'807,00',275,255,1.02,(1.74,.04),(-.05,1.72,-.66),(0,-.35,-.94),(.0,1.3,.68),(-.3,.12),(-.02,.2),'5  Trên không','Hai chân rời đất, hai tay\ndang rộng, kiếm lên cao'),
((1,2),'807,12',405,395,1.0,(1.68,.04),(-.05,2.25,-.1),(0,.1,-1),(.3,1.1,-.12),(-.32,.34),(.2,0),'6  TRƯỚC KHI BỔ','Chân trái chạm đất trước,\nkiếm qua đầu chĩa ra sau,\nthân ưỡn'),
((1,5),'807,24',455,435,.72,(1.32,.16),(.0,1.78,.6),(0,.86,-.5),(-.05,1.32,-.55),(.55,0),(-.5,0),'7  Bước dài','Chân phải bước dài, người\nhạ nhanh, kiếm còn dựng;\ntay kiếm đi sau thân'),
((1,7),'807,32',455,430,.5,(1.02,.36),(.05,.42,1.1),(0,-.22,.97),(-.1,1.2,-.32),(.42,0),(-.82,0),'8  Bổ rạp xuống','Tay duỗi thẳng, thân gập\ntheo, tay trái văng ra sau'),
((2,1),'807,44',450,428,.46,(.93,.36),(.06,.17,.98),(0,-.1,1),(-.1,1.02,-.34),(.42,0),(-.85,0),'9  Ghìm sát đất','Kiếm nằm sát đất, giữ\nkhoảng 0,2 giây cho nặng'),
((2,7),'807,92',420,425,.80,(1.55,-.02),(.32,1.05,.33),(.05,.6,.8),(.36,.98,.12),(.42,0),(-.42,0),'10  Thu về','Đứng lên, hai tay cầm lại,\nđúng thế thủ'),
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
        mt=hd(ng) if 0 else n1(hd(ng)*.5+v(0,0,1)) if abs((ng+180)%360-180)>40 else hd(ng)
        if 90<ng%360<270:mt=hd(ng)
        d.line([(x,y),(x+mt[2]*r*1.6,y)],fill=MU,width=3)
    else:
        q=v(0,0,0)+C;q2=q+hd(ng)*.62;a,b=M(q),M(q2);d.line([a,b],fill='#d08a00',width=5);u=n1(v(b[0]-a[0],b[1]-a[1]));p_=v(-u[1],u[0]);d.polygon([tuple(v(*b)+u*12),tuple(v(*b)+p_*8),tuple(v(*b)-p_*8)],fill='#d08a00')
for i,p in enumerate(P):
    X=i%5*W;Y=i//5*880;s,o=p[0];c=F[s].crop((int(o%4*162.75),o//4*191+12,min(643,int(o%4*162.75+162)),o//4*191+170)).resize((290,276),Image.LANCZOS)
    chinh=i in(5,6,8)
    if chinh:d.rectangle((X+3,Y+3,X+W-3,Y+874),outline=DO,width=4)
    d.text((X+12,Y+10),p[11],font=fo(22,1),fill=DO if chinh else MU);A.paste(c,(X+5,Y+42));d.text((X+12,Y+48),'mẫu',font=fo(15),fill='#7c6b55')
    gy=Y+570;d.line((X+14,gy,X+W-14,gy),fill='#8f7d5e',width=3);ve(X+125,gy,'ngang',p,88)
    d.text((X+12,Y+580),'nhìn từ trên',font=fo(15),fill='#7c6b55');ve(X+125,Y+690,'tren',p,76)
    d.multiline_text((X+12,Y+782),p[12],font=fo(18),fill=MU,spacing=4)
A.save(T+'dang_que.png')
