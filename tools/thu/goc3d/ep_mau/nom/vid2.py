import glob,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageOps
R='C:/Users/mouse/.claude/projects/D--Code-Game/bdcbc30d-a214-456b-b755-9fc65d46c31c/tool-results/*';mau=[];Z=.824;U=500/2.28*Z
for k,n,t0,w in(('9bff2w',12,803.0,1247),('23t1l2',12,803.4,1253),('xmn4yq',8,803.8,1253)):
    im=Image.open(glob.glob(R+k+'.jpg')[0]).convert('RGB');cw=w/4*(1 if w==1247 else 1);cw=315 if w==1247 else 313.3;ch=252*cw/375
    for i in range(n):
        x=i%4*cw;y=i//4*ch;c=im.crop((round(x)+1,round(y)+2,round(x+cw)-2,round(y+ch)-1));e=ImageDraw.Draw(c);e.rectangle((0,0,82,14),fill='white');e.rectangle((c.width-70,0,c.width,5),fill='white')
        if i%4==3:
            gy=round(ch*((.06+.46*266/288-.05)/.47))-1;e.rectangle((c.width-13,0,c.width,gy),fill='white')
        c=ImageOps.mirror(c);k_=U/(116*(.5/.7)*(cw/313.3));c=c.resize((round(c.width*k_),round(c.height*k_)),Image.LANCZOS);o=Image.new('RGB',(720,412),'white')
        px=c.width-(143/626+.13)/.7*cw*k_;o.paste(c,(round(360+.775*U-px),round(395-c.height*((.06+.46*266/288-.05)/.47))));ImageDraw.Draw(o).rectangle((0,396,720,412),fill=(198,198,198));mau.append((t0-803+i/30-.03,o))
def doc(p):
    L=[]
    for j in range(4 if 'q5' in p else 3):
        im=Image.open(p+f'_q{j}.jpg')
        for i in range(8 if j==3 else 20):
            c=im.crop((i%4*720,i//4*500,i%4*720+720,i//4*500+500));ImageDraw.Draw(c).rectangle((0,0,190,18),fill=c.getpixel((400,6)));c=c.resize((593,412),Image.LANCZOS)
            o=c.crop((592,0,593,412)).resize((720,412));o.paste(c,(63,0));L.append(o)
    return L
A,B=doc('qn/nam'),doc('q5/nam');f=lambda s:ImageFont.truetype('arialbd.ttf',s);seq=[]
for _ in range(3):seq+=[(i/60,0) for i in range(60)]+[(59/60,0)]*12
seq+=[(i/240,1) for i in range(236)]+[(59/60,1)]*20
O='D:/Code/Game/tools/thu/goc3d/tai/chem_xa_cheo_hinh_nom.mp4'
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','720x1280','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','22','-preset','veryfast','-movflags','+faststart',O],stdin=subprocess.PIPE);soi=[]
for q,(t,ch) in enumerate(seq):
    m=[im for a,im in mau if a<=t+.004] or [mau[0][1]];n=min(59,round(t*60));o=Image.new('RGB',(720,1280),'#2a2320');d=ImageDraw.Draw(o);d.text((14,5),'Chém xả chéo',fill='white',font=f(28));s='Chậm 1/4' if ch else 'Tốc độ thật';d.text((706-d.textlength(s,f(22)),9),s,fill='#e9c46a',font=f(22))
    for r,(im,l) in enumerate(((m[-1],'Mẫu (lật gương)'),(A[min(59,max(0,n+2))],'Hình nộm khớp cầu'),(B[n],'Nhân vật'))):
        y=44+r*412;o.paste(im,(0,y));w=d.textlength(l,f(24));d.rectangle((0,y,w+22,y+34),fill='#8c2f22' if r==2 else '#2a2320');d.text((11,y+3),l,fill='white',font=f(24))
    p.stdin.write(o.tobytes())
    if not ch and q in(0,8,13,17,20,24,34,45):soi.append(o.resize((225,400)))
p.stdin.close();p.wait();g=Image.new('RGB',(1800,400))
for i,x in enumerate(soi):g.paste(x,(i*225,0))
g.save('soi.jpg')
