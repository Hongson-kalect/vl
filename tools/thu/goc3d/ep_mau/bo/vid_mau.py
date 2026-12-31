# Thêm tham số thứ 5 <ra của bản mới> (đuôi ảnh a5, b5): ba cột mẫu và que | bản trước | bản mới
# python vid_mau.py <id> <ra> <thư mục mẫu> <mp4>: mẫu | que (hàng trên), nhân vật ngang | chéo trước (hàng dưới); nhịp thật (mau/<id>.json: nhip) rồi chậm 1/4. Mẫu: mau0.png, mau1.png lưới 4x3, giây trong mau.json
import sys,json,subprocess,numpy as np;from PIL import Image,ImageDraw,ImageFont
ID,R,T,F=sys.argv[1:5];M=json.load(open(f'mau/{ID}.json',encoding='utf-8'));D=json.load(open(R+'/nom.json'));K=D['k'];G=M['nhip'];C=400;H=386;ft=lambda s:ImageFont.truetype('arialbd.ttf',s);MJ=json.load(open(T+'/mau.json'));sg=1 if D.get('phai') else -1
S=[]
for f,(a,b,*wh) in MJ['tam'].items():
    im=Image.open(f'{T}/{f}').convert('RGB');w,h=wh or MJ['o']
    for i in range(12):x,y=i%4*w,i//4*h;S.append((a+i*b,im.crop((round(x),round(y),round(x+w)-MJ.get('mep',2),round(y+h)-1))))
I={(v,p):Image.open(f'{R}/p{p}/nam_{v}{5 if R.rstrip(chr(47)).endswith("mink") else 4}.jpg').convert('RGB') for v in 'ab' for p in range((len(K)+15)//16)};R2=sys.argv[5] if len(sys.argv)>5 else None;COT=3 if R2 else 2
if R2:I.update({(v+'2',p):Image.open(f'{R2}/p{p}/nam_{v}5.jpg').convert('RGB') for v in 'ab' for p in range((len(K)+15)//16)})
o=lambda v,i:I[v,i//16].crop((i%8*420,i%16//8*420+14,i%8*420+420,i%16//8*420+420)).resize((C,H))
X=[('hong','co','#222'),('vt','vp','#222'),('ht','hp','#222'),('vt','kt','#2563b0'),('kt','ct','#2563b0'),('ht','gt','#2563b0'),('gt','at','#2563b0'),('hp','gp','#c0392b'),('gp','ap','#c0392b'),('vp','kp','#c0392b'),('kp','cp','#c0392b'),('tp','mui','#888')]
def que(i):
    im=Image.new('RGB',(C*2,H*2),'#efe6d2');d=ImageDraw.Draw(im);J=K[i]['J'];z=J['hong'][2];q=lambda p:(C+sg*(p[2]-z)*.822*C*2/1.12,H*2-40-(p[1]*.822)*C*1.72/1.12*1.12/1.0*.9)
    q=lambda p:(C+sg*(p[2]-z)*300,H*2-50-p[1]*300)
    for a,b,c in X:d.line([q(J[a]),q(J[b])],fill=c,width=11)
    t=q(J['dau']);d.ellipse((t[0]-28,t[1]-34,t[0]+28,t[1]+28),fill='#222');return im.resize((C,H))
def mau(t):
    im=min(S,key=lambda s:abs(s[0]-t))[1];w,h=im.size;k=C/w;im=im.resize((C,round(h*k)),Image.LANCZOS);o=Image.new('RGB',(C,H),im.getpixel((3,im.height//3)));o.paste(im,(0,H-im.height));return o
W,HH=C*COT,H*2+46;p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{HH}','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',F],stdin=subprocess.PIPE);soi=[]
for ch in(1,1,4,1):
    for n,g in enumerate(G):
        i=min(len(K)-1,round(g));im=Image.new('RGB',(W,HH),'#2a2320');d=ImageDraw.Draw(im);d.text((14,8),{1:'Tốc độ thật',4:'Chậm 1/4'}[ch],fill='#e9c46a',font=ft(24))
        for a,(t,x) in enumerate((('Mẫu',mau(M['t0']+n/60)),('Bản trước',o('a',i)),('Bản mink',o('a2',i)),('Dáng que',que(i)),('Bản trước',o('b',i)),('Bản mink',o('b2',i))) if R2 else (('Mẫu',mau(M['t0']+n/60)),('Dáng que',que(i)),('Nhân vật',o('a',i)),('Nhìn chéo trước',o('b',i)))):
            q=(a%COT*C,46+a//COT*H);im.paste(x,q);w=d.textlength(t,ft(20));d.rectangle((*q,q[0]+w+18,q[1]+30),fill='#2a2320');d.text((q[0]+9,q[1]+3),t,fill='white',font=ft(20))
        for _ in range(ch):p.stdin.write(im.tobytes())
        if ch==4 and n%8==5:soi.append(im.resize((300,204 if R2 else 306)))
    for _ in range(24):p.stdin.write(im.tobytes())
p.stdin.close();p.wait();s=Image.new('RGB',(1800,612));[s.paste(x,(i%6*300,i//6*306)) for i,x in enumerate(soi[:12])];s.save(R+'/soi.jpg',quality=88)
