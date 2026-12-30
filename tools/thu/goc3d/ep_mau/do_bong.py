import glob,sys,numpy as np
from PIL import Image,ImageDraw
R='C:/Users/mouse/.claude/projects/D--Code-Game/bdcbc30d-a214-456b-b755-9fc65d46c31c/tool-results/*'
S=[Image.open(glob.glob(R+k+'.jpg')[0]).convert('RGB') for k in('5s0sk3','qzqjk4','nkcdnq')]
C=[(0,1),(0,2),(0,4),(0,5),(0,6),(1,0),(1,2),(1,3),(1,4),(1,6),(2,0),(2,2),(2,3)]
F=Image.open(sys.argv[1]).convert('RGB');cw,ch=470,433;o=Image.new('RGB',(5*376,3*346),'white');kq=[]
for i,(s,q) in enumerate(C):
    x=q%4*313.3;y=q//4*288;m=S[s].crop((round(x),round(y)+18,round(x)+312,round(y)+266));m=m.resize((312*4//3,248*4//3),Image.LANCZOS)
    a=np.asarray(m.convert('L')).astype(int);A=a<243
    f=F.crop((i%4*cw,i//4*ch,i%4*cw+cw,i//4*ch+ch));b=np.asarray(f).astype(int);bg=(b[...,0]>170)&(b[...,2]>170)&(b[...,1]<120);bg=bg[:,::-1];bg[:20,-150:]=True
    # cung ti le: px mau /116 don vi ; anh dung: 2.48 don vi cao / 433
    k=433/2.48;z0=.42-(cw/2)/k;yt=1.05+1.24
    f2=Image.fromarray((~bg*255).astype('uint8'));r=(116*4/3)/k;f2=f2.resize((round(cw*r),round(ch*r)));B=np.asarray(f2)>128
    # goc toa do: mau x=142 -> z=-.355 ; y=266 -> 0
    W,H=416,330;ma=np.zeros((H,W),bool);mb=ma.copy();h=min(H,A.shape[0]);ma[:h,:A.shape[1]]=A[:h,:W]
    dx=round((142+(z0+.355)*116)*4/3);dy=round((266-yt*116-18)*4/3)
    for yy in range(H):
        sy=yy-dy
        if 0<=sy<B.shape[0]:
            a0=max(0,dx);b0=min(W,dx+B.shape[1]);mb[yy,a0:b0]=B[sy,a0-dx:b0-dx]
    mb[326:]=0;ma[326:]=0;ma[:, 404:]=0;mb[:,404:]=0;iou=(ma&mb).sum()/max(1,(ma|mb).sum());kq.append(iou)
    im=np.full((H,W,3),255,'uint8');im[ma]=(120,160,230);im[mb]=(235,130,110);im[ma&mb]=(70,70,70)
    p=Image.fromarray(im).resize((376,298));d=ImageDraw.Draw(p);d.text((250,4),f'{i} trung {iou*100:.0f}%',fill='black');o.paste(p,(i%5*376,i//5*300))
o.save(sys.argv[2]);print('trung TB',round(np.mean(kq)*100),[round(v*100) for v in kq])
