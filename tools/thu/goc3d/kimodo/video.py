# python video.py <k.npz> <diem.json> <ra.mp4>
import sys,json,subprocess,numpy as np;from PIL import Image,ImageDraw,ImageFont
d=np.load(sys.argv[1]);r=json.load(open(sys.argv[2]))['r'];cha=d['cha'];ten=list(d['ten']);I={n:i for i,n in enumerate(ten)};bo={'Jaw','LeftEye','RightEye','LeftHandThumbEnd','RightHandThumbEnd'}
n1=lambda a:a/max(1e-6,np.linalg.norm(a));lay=lambda k:d[k][int(d['b '+k])]
B=[('Bản hiện tại',d['goc'],None),('Kimodo, ghim 4 dáng',lay('4 g3 w2'),[0,34,48,100]),('Kimodo, ghim 10 dáng',lay('10 g2 w2'),[0,8,14,20,26,34,42,48,74,100])]
def kh(a):  # khung cang tay phai: doc cang tay, phu = truc vai
    y=n1(a[I['RightHand']]-a[I['RightForeArm']]);x=a[I['LeftArm']]-a[I['RightArm']];x=n1(x-y*(x@y));return np.stack([x,y,np.cross(x,y)],1)
G=d['goc'];rel=[kh(G[k]).T@n1(np.array(r[k]['mui'])-np.array(r[k]['tayR'])) for k in range(len(G))]
W,H,S=720,1240,128;ft=lambda s:ImageFont.truetype('arialbd.ttf',s);SS=2
def ve(k,nhan):
    im=Image.new('RGB',(W*SS,H*SS),'#2a2320');D=ImageDraw.Draw(im);D.text((16*SS,12*SS),nhan,fill='#e9c46a',font=ft(24*SS))
    for h,(t,A,kf) in enumerate(B):
        y0=50+h*396;D.rectangle((0,y0*SS,W*SS,(y0+390)*SS),fill='#efe6d2');gy=y0+360
        a=A[k];mui=a[I['RightHand']]+kh(a)@rel[k]*1.0
        for v,(ox,ax,dau) in enumerate(((75,2,1),(600,0,1))):
            q=lambda p:((ox+p[ax]*S*dau)*SS,(gy-p[1]*S)*SS)
            D.line((0 if v==0 else 490*SS,gy*SS,(480 if v==0 else W)*SS,gy*SS),fill='#a89',width=2*SS)
            if v==0:
                for m in np.arange(0,2.6,.5):D.line((q([0,0,m])[0],gy*SS,q([0,0,m])[0],(gy+7)*SS),fill='#a89',width=2*SS)
            D.line([q(a[I['RightHand']]),q(mui)],fill='#8a8f98',width=5*SS)
            th=sorted([j for j in range(30) if cha[j]>=0 and ten[j] not in bo],key=lambda j:a[j][0] if v==0 else a[j][2])
            for j in th:
                w=(13 if ten[j] in('Spine1','Spine2','Chest','Neck1') else 9)*SS;c='#c0392b' if ten[j].startswith('Right') else '#2563b0' if ten[j].startswith('Left') else '#3a3330';p,s=q(a[cha[j]]),q(a[j]);D.line([p,s],fill=c,width=w)
                for u in(p,s):D.ellipse((u[0]-w/2,u[1]-w/2,u[0]+w/2,u[1]+w/2),fill=c)
            hd=q(a[I['Head']]);D.ellipse((hd[0]-13*SS,hd[1]-28*SS,hd[0]+13*SS,hd[1]+2*SS),fill='#3a3330')
        D.text((12*SS,(y0+8)*SS),t,fill='#222',font=ft(22*SS));D.text((500*SS,(y0+8)*SS),'từ trước',fill='#776',font=ft(16*SS))
        if kf and min(abs(k-x) for x in kf)<=1:D.text((12*SS,(y0+36)*SS),'dáng ghim',fill='#b3541e',font=ft(17*SS))
    return im.resize((W,H),Image.LANCZOS)
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-movflags','+faststart',sys.argv[3]],stdin=subprocess.PIPE);soi=[]
for cham in(1,1,4,1):
    for k in range(len(G)):
        im=ve(k,'Tốc độ thật' if cham==1 else 'Chậm 1/4');b=im.tobytes()
        if cham==4 and k in(20,34,44,48,74):soi.append(im.resize((380,654)))
        for _ in range(cham):p.stdin.write(b)
    for _ in range(24):p.stdin.write(b)
p.stdin.close();p.wait();s=Image.new('RGB',(380*5,654));[s.paste(x,(i*380,0)) for i,x in enumerate(soi)];s.save(sys.argv[3]+'.jpg')
