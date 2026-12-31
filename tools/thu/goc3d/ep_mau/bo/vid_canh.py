# python vid_canh.py <id> <ra> <mp4>: tren = anh mau canh theo khung goc (nan/mau_<id>.jpg), duoi = nhan vat nhin ngang va nhin truoc; toc do that, cham 1/4, that
import sys,json,os,subprocess;from PIL import Image,ImageDraw,ImageFont,ImageOps
ID,RA,F=sys.argv[1:4];N_='D:/Code/Game/thu_tran_3d/nan/';M=json.load(open(N_+f'mau_{ID}.json'));I=Image.open(N_+f'mau_{ID}.jpg').convert('RGB');G=json.load(open(RA+'/nam_vc.json'))['goc'];ten=json.load(open(os.path.dirname(os.path.abspath(__file__))+f'/mau/{ID}.json',encoding='utf-8'))['ten']
def mau(k):
    i=min(M['n']-1,round(G[min(k,len(G)-1)]/60*M['fps']));x,y=i%M['cot']*M['w'],i//M['cot']*M['h'];return I.crop((x,y,x+M['w'],y+M['h'])).resize((720,396),Image.LANCZOS)
C={}
def o(t,k):
    p=f'{RA}/nam_v{t}{k//20}.jpg'
    if p not in C:C[p]=Image.open(p).convert('RGB')
    i=k%20;w=C[p].width//4;h=C[p].height//-(-20//4) if k//20<n_//20 else round(w*420/720);c=C[p].crop((i%4*w,i//4*h,i%4*w+w,i//4*h+h));ImageDraw.Draw(c).rectangle((0,0,200,16),fill=c.getpixel((400,20)));return c.resize((720,420))
n_=json.load(open(RA+'/nam_v0.json'))['N'];f=lambda s:ImageFont.truetype('arialbd.ttf',s);soi=[]
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','720x1330','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-movflags','+faststart',F],stdin=subprocess.PIPE)
for cham in(1,1,4,1):
    for k in range(n_+1):
        im=Image.new('RGB',(720,1330),'#2a2320');d=ImageDraw.Draw(im);d.text((16,14),ten,fill='white',font=f(30));s={1:'Tốc độ thật',4:'Chậm 1/4'}[cham];d.text((704-d.textlength(s,f(24)),18),s,fill='#e9c46a',font=f(24))
        for y,c,l in((60,mau(k),'Mẫu'),(470,ImageOps.mirror(o('a',k)) if os.environ.get('LAT') else o('a',k),'Nhìn ngang'),(900,o('b',k),'Nhìn từ trước')):im.paste(c,(0,y));w=d.textlength(l,f(22));d.rectangle((0,y,w+20,y+32),fill='#2a2320');d.text((10,y+3),l,fill='white',font=f(22))
        for _ in range(cham):p.stdin.write(im.tobytes())
        if cham==4 and k%7==0:soi.append(im.resize((216,399)))
    for _ in range(24):p.stdin.write(im.tobytes())
p.stdin.close();p.wait();S=Image.new('RGB',(216*8,399*2))
for i,c in enumerate(soi[:16]):S.paste(c,(i%8*216,i//8*399))
S.save(RA+'/soi.jpg',quality=88)
