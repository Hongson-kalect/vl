# python vid_que.py <ra (nam_a0 b0 a2 b2.jpg)> <nam_vc.json> <nom.json> <mp4>: que | bản cũ | bản ghép thẳng, đúng nhịp thật rồi chậm 1/4
import sys,json,subprocess,numpy as np;from PIL import Image,ImageDraw,ImageFont
CU='a4';RA,VC,NOM,F=sys.argv[1:5];G=json.load(open(VC))['goc'];K=json.load(open(NOM))['k'];I={(k,p):Image.open(f'{RA}/p{p}/nam_{k}.jpg').convert('RGB') for k in(CU+'','b'+CU[1:],'a3','b3') for p in range(6)};C=360;ft=lambda s:ImageFont.truetype('arialbd.ttf',s);S=.822
o=lambda k,i:I[k,i//16].crop((i%8*420,i%16//8*420+14,i%8*420+420,i%16//8*420+420)).resize((C,348))
X=[('hong','co','#222'),('vt','vp','#222'),('ht','hp','#222'),('vt','kt','#2563b0'),('kt','ct','#2563b0'),('ht','gt','#2563b0'),('gt','at','#2563b0'),('hp','gp','#c0392b'),('gp','ap','#c0392b'),('vp','kp','#c0392b'),('kp','cp','#c0392b'),('tp','mui','#888')]
def que(i,v):
    im=Image.new('RGB',(C*2,696),'#efe6d2');d=ImageDraw.Draw(im);J=K[i]['J'];z=J['hong'][2]
    def q(p):
        x,y,w=p;h=-(w-z) if v=='a' else x*.967-(w-z)*-.0 ;h=(-(w-z) if v=='a' else x*.967-(w-z)*.254);return(C+h*S*C/1.12,348-(y*S-1)*C/1.12)
    for a,b,c in X:d.line([q(J[a]),q(J[b])],fill=c,width=9)
    t=q(J['dau']);d.ellipse((t[0]-20,t[1]-26,t[0]+20,t[1]+20),fill='#222');return im.resize((C,348))
W,H=C*2,348*3+50;p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',F],stdin=subprocess.PIPE);soi=[]
for ch in(1,1,4,1):
    for n,g in enumerate(G):
        i=min(len(K)-1,round(g));im=Image.new('RGB',(W,H),'#2a2320');d=ImageDraw.Draw(im);d.text((14,10),{1:'Tốc độ thật',4:'Chậm 1/4'}[ch],fill='#e9c46a',font=ft(24))
        for r,(t,x,y) in enumerate((('Dáng que',que(i,'a'),que(i,'b')),('Lần trước',o('a4',i),o('b4',i)),('Sửa lần này',o('a3',i),o('b3',i)))):
            im.paste(x,(0,50+r*348));im.paste(y,(C,50+r*348));w=d.textlength(t,ft(22));d.rectangle((0,50+r*348,w+20,82+r*348),fill='#2a2320');d.text((10,53+r*348),t,fill='white',font=ft(22))
        for _ in range(ch):p.stdin.write(im.tobytes())
        if ch==4 and n%9==4:soi.append(im.resize((300,456)))
    for _ in range(24):p.stdin.write(im.tobytes())
p.stdin.close();p.wait();s=Image.new('RGB',(300*6,456*2));[s.paste(x,(i%6*300,i//6*456)) for i,x in enumerate(soi[:12])];s.save(RA+'/soi.jpg',quality=88)
