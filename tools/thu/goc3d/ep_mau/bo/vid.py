# python vid.py <id> <ra> <ra chuoi|-> <tep mp4> <anh mau> ...: tren = mau, duoi = nhan vat; roi toi chuoi
import sys,json,os,subprocess;from PIL import Image,ImageDraw,ImageFont,ImageOps
ID,RA,CB,F=sys.argv[1:5];M=json.load(open(os.path.dirname(os.path.abspath(__file__))+f'/mau/{ID}.json',encoding='utf-8'));mau=[]
for p in sys.argv[5:]:
    im=Image.open(p).convert('RGB');cw=im.width/4 if im.width<1250 else 313.3;ch=cw*.45/.8
    for i in range(16):
        x,y=i%4*cw,i//4*ch
        if y+ch>im.height+3:break
        c=im.crop((round(x),round(y),round(x+cw)-2,round(y+ch)));ImageDraw.Draw(c).rectangle((0,0,80,17),fill='white');mau.append(c.resize((720,405),Image.LANCZOS))
mau=mau[:36]
def doc(r):
    n=json.load(open(r+'/nam_do.json'))['N'];o=[]
    for k in range(n):
        im=TAM.setdefault((r,k//20),None) or TAM.update({(r,k//20):Image.open(f'{r}/nam_q{k//20}.jpg').convert('RGB')}) or TAM[(r,k//20)];i=k%20;c=im.crop((i%4*720,i//4*500,i%4*720+720,i//4*500+500));ImageDraw.Draw(c).rectangle((0,0,200,16),fill=c.getpixel((400,20)));o.append(ImageOps.mirror(c))
    return o
TAM={};A=doc(RA);B=doc(CB) if CB!='-' else [];f=lambda s:ImageFont.truetype('arialbd.ttf',s)
os.makedirs(os.path.dirname(F),exist_ok=True);p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','720x1280','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-movflags','+faststart',F],stdin=subprocess.PIPE);soi=[]
def khung(t,trai,phai,lop):
    o=Image.new('RGB',(720,1280),'#2a2320');d=ImageDraw.Draw(o);d.text((16,18),t,fill='white',font=f(32));d.text((704-d.textlength(phai,f(24)),25),phai,fill='#e9c46a',font=f(24))
    for y,im,l in lop:o.paste(im,(0,y));w=d.textlength(l,f(24));d.rectangle((0,y,w+22,y+34),fill='#2a2320');d.text((11,y+3),l,fill='white',font=f(24))
    return o
for cham in(1,4,1):
    for k in range(len(A)):
        o=khung(M['ten'],'',{1:'Tốc độ thật',4:'Chậm 1/4'}[cham],[(140,mau[min(35,k//2)],'Mẫu (lật gương)'),(620,A[k],'Nhân vật')])
        for _ in range(cham):p.stdin.write(o.tobytes())
        if cham==4 and k in(6,14,19,22,27,40,56):soi.append(o.resize((225,400)))
for cham in(1,3,1):
    for k,im in enumerate(B):
        o=khung('Nối thử thành chuỗi','',{1:'Tốc độ thật',3:'Chậm 1/3'}[cham],[(390,im,os.environ.get('CHUOI',''))])
        for _ in range(cham):p.stdin.write(o.tobytes())
p.stdin.close();p.wait();g=Image.new('RGB',(225*len(soi),400))
for i,x in enumerate(soi):g.paste(x,(i*225,0))
g.save(RA+'/soi.jpg')
