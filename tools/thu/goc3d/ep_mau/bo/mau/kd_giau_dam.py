# Bang doc mau KIEM08 phan dau (Shadow Fight 2 Animation Showcase, clip GtTChwLVVdU 1292,40-1293,28) -> kd_giau_dam.json. Mau nhin tu ben PHAI nhan vat, cam hai tay.
# Khep chan, xoan than sang trai giau kiem o hong trai (thay lung, luoi khuat sau than), mui chi ra sau; lat mui ra truoc; chan phai lao, hai tay dam thang, giu dang. Giay = giay mau - 1292,40. Sau 0,86 la tu them: thu chan ve the thu.
# Don vi dai chan; x + trai nhan vat, z + dich; goc tang = quay trai.
import json,os,math,sys,numpy as np
v=lambda *a:np.array(a,float);n1=lambda a:a/np.linalg.norm(a);rd=math.radians
ben=lambda a:v(-math.cos(rd(a)),0,math.sin(rd(a)));hd=lambda a:v(math.sin(rd(a)),0,math.cos(rd(a)))
L0=(.12,-.355,0);L1=(.13,.24,0);LX=(.13,.27,.10);R0=(-.14,.385,0);R1=(-.14,1.50,0)
B=[
(.02,14,14,2,48,-8,.775,.00,1.47,-.03,R0,L0,(-.11,1.04,.45),(-.15,.72,.66),(.16,.98,.36)),
(.10,10,12,1,48,-8,.775,.04,1.46,.02,R0,(.12,-.34,.01),(-.09,1.01,.44),(-.08,.66,.75),(.1,.96,.38)),
(.18,8,12,0,42,-8,.78,.13,1.44,.12,R0,(.12,-.20,.09),(-.03,.96,.44),(.04,.52,.85),(.1,.92,.38)),
(.26,22,18,-2,36,-8,.77,.22,1.40,.20,R0,(.13,.04,.10),(.08,.90,.36),(.42,.42,.80),(.15,.86,.32)),
(.32,50,32,-4,34,-8,.74,.28,1.35,.24,R0,(.13,.20,.04),(.20,.85,.20),(.93,.22,.30),(.25,.80,.18)),
(.36,66,42,-4,36,-10,.71,.36,1.31,.26,(-.14,.50,.05),L1,(.25,.80,.04),(.90,.16,-.40),(.28,.76,.02)),
(.40,74,46,-4,38,-10,.68,.46,1.27,.28,(-.14,.90,.10),L1,(.27,.76,-.08),(.45,.18,-.87),(.30,.72,-.12)),
(.45,76,46,-3,40,-8,.655,.59,1.23,.32,(-.14,1.36,.05),L1,(.27,.74,-.12),(.50,.20,-.84),(.30,.70,-.16)),
(.49,72,42,-2,41,-8,.66,.69,1.22,.36,R1,L1,(.27,.75,-.08),(.97,.10,-.10),(.30,.72,-.14)),
(.53,60,36,-1,42,-8,.67,.80,1.21,.41,R1,(.13,.25,.02),(.24,.80,.06),(.42,.09,.90),(.27,.77,-.04)),
(.57,40,26,0,43,-8,.68,.92,1.19,.45,R1,(.13,.27,.05),(.14,.89,.38),(.14,.08,.98),(.17,.86,.28)),
(.61,18,14,0,44,-8,.69,1.02,1.12,.53,R1,(.13,.29,.07),(.03,.98,.82),(.02,.06,1),(.06,.95,.70)),
(.65,4,8,0,44,-8,.70,1.12,1.03,.605,R1,LX,(-.02,1.03,1.14),(.0,.05,1),(.04,1.0,1.02)),
(.70,-2,6,0,44,-8,.69,1.15,.985,.63,R1,LX,(-.03,1.0,1.25),(.0,.05,1),(.04,.96,1.14)),
(.86,-2,6,0,44,-8,.69,1.15,.985,.63,R1,LX,(-.03,1.0,1.25),(.0,.06,1),(.04,.96,1.14)),
(.95,2,8,0,45,-8,.72,1.09,1.18,.46,R1,(.13,.33,.09),(-.04,1.05,.98),(-.02,.16,.98),(.05,1.0,.86)),
(1.06,8,11,1,46,-8,.75,1.09,1.34,.20,R1,(.12,.55,.06),(-.08,1.05,.66),(-.08,.42,.90),(.1,1.0,.55)),
(1.18,13,14,2,48,-8,.772,1.10,1.45,.01,R1,(.12,.75,.01),(-.11,1.04,.48),(-.14,.66,.73),(.15,.98,.39)),
(1.28,14,14,2,48,-8,.775,1.115,1.47,-.03,R1,(.12,.76,0),(-.11,1.04,.45),(-.15,.72,.66),(.16,.98,.36)),
]
GI=[(.26,.40,1.3),(.45,.65,1.5)]  # kiem quay qua nhanh thi gian ra khi dung, video va kho nen lai
G=lambda t:t+sum((k-1)*(min(t,b)-a) for a,b,k in GI if t>a);K=[]
for r in B:
    t,ng,hg,mat,la,ra,y,z,cy,cz,cR,cL,tR,mk,tL=r
    N=v(0,cy,z+cz);P=v(0,y,z);C=N-n1(N-P)*.115;sR=C+ben(ng)*.248;sL=C-ben(ng)*.248
    gR=v(tR[0],tR[1],z+tR[2]);q=gR-sR;gR=sR+n1(q)*min(np.linalg.norm(q),.69);kR=(sR+gR)/2+v(0,-.4,0)+ben(ng)*.22
    gL=v(tL[0],tL[1],z+tL[2]);kL=(sL+gL)/2-ben(ng)*.25+v(0,-.45,0);m=n1(v(*mk))
    K.append(dict(t=round(G(t),3),p=[round(float(x),4) for x in[ng,hg,0,y,z,cy-y,cz,*gR,*kR,*m,*gL,*kL,cR[1],cR[2],cL[1],cL[2],mat,la,ra,cR[0],cL[0]]]))
M=dict(id='kd_giau_dam',ten='Giấu kiếm bên hông rồi lao đâm thẳng',goc='Shadow Fight 2 KIEM08',clip='GtTChwLVVdU',t0=1292.40,T=round(G(1.32),3),bx=1,duoi=.997,hgmax=460,gh=dict(eo_nghieng=[-40,40]),k=K,
 nom=dict(muon='kd_bo_rap',phai=1,giu=[],traiTheo=dict(vao=[round(G(.03)*60),round(G(.22)*60)],ra=[round(G(1.02)*60),round(G(1.17)*60)],lui=.085,chat=.15)),nhip=[round(G(i/60)*60,2) for i in range(round(1.32*60)+1)])
json.dump(M,open(os.path.dirname(os.path.abspath(__file__))+'/kd_giau_dam.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
