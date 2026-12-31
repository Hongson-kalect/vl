# Ve hinh nom: hang tren nhin ngang (o luoi 100 px nhu clip mau), hang duoi nhin tu tren. python ve_que.py <id> <ra>
import json,sys,os;from PIL import Image,ImageDraw
ID,RA=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));M=json.load(open(f'{H}/mau/{ID}.json',encoding='utf-8'));N=json.load(open(RA+'/nom.json'))['k']
G=[('hong','co','#333'),('co','dau','#333'),('vp','vt','#333'),('hp','ht','#333'),('vt','kt','#2f7fd0'),('kt','tt','#2f7fd0'),('ht','gt','#2f7fd0'),('gt','at','#2f7fd0'),('hp','gp','#c22'),('gp','ap','#c22'),('vp','kp','#c22'),('kp','tp','#c22'),('tp','mui','#e08a00')]
W,HH=290,410;C=7;n=len(M['k']);o=Image.new('RGB',(W*C,HH*((n+C-1)//C)),'white');d=ImageDraw.Draw(o)
for i,k in enumerate(M['k']):
    X0,Y0=i%C*W,i//C*HH;j=N[min(len(N)-1,round(k['t']*60))]['J'];bx=M.get('bx',k['chan_sau'][0]);f=.45
    for g in range(0,700,100):
        d.line((X0+10+g*f,Y0,X0+10+g*f,Y0+180),fill='#f0b0b0')
        if g<=400:d.line((X0,Y0+g*f,X0+W,Y0+g*f),fill='#f0b0b0')
    for a,e,m in G:
        p=lambda q:(X0+10+((j[q][2]+.355)*178+bx)*f,Y0+(380-j[q][1]*178)*f);t=lambda q:(X0+90+j[q][2]*75,Y0+290+j[q][0]*75);d.line(p(a)+p(e),fill=m,width=3);d.line(t(a)+t(e),fill=m,width=3)
    q=p('dau');d.ellipse((q[0]-7,q[1]-7,q[0]+7,q[1]+7),outline='#333',width=2);d.text((X0+4,Y0+2),f"{k['t']:.3f} (clip {M['t0']+k['t']:.2f})",fill='red');d.rectangle((X0,Y0,X0+W,Y0+HH),outline='#ccc')
o.save(RA+'/que.png')
