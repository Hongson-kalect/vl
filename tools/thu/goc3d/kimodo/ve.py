import sys,numpy as np;from PIL import Image,ImageDraw,ImageFont
d=np.load(sys.argv[1]);cha=d['cha'];ten=list(d['ten']);hs=[('Bản hiện tại',d['goc'])]+[('Kimodo '+k,d[k][int(d['b '+k])]) for k in sys.argv[3].split(',')]
F=[int(x) for x in sys.argv[4].split(',')];W,H,S=1900//len(F),250,95;im=Image.new('RGB',(W*len(F),H*2*len(hs)),'#efe6d2');D=ImageDraw.Draw(im);ft=ImageFont.truetype('arial.ttf',15)
bo={'Jaw','LeftEye','RightEye','LeftHandThumbEnd','RightHandThumbEnd'}
for r,(t,A) in enumerate(hs):
    for v in(0,1):
        for c,k in enumerate(F):
            a=A[k];ox,oy=c*W+W/2,(r*2+v)*H+H-18
            q=lambda p:(ox+((p[2]-a[0,2]) if v==0 else p[0]-a[0,0])*S*(1 if v==0 else 1),oy-p[1]*S)
            D.line((c*W,oy,c*W+W,oy),fill='#b9a')
            for j in range(30):
                if cha[j]<0 or ten[j] in bo:continue
                D.line([q(a[cha[j]]),q(a[j])],fill='#c0392b' if ten[j].startswith('Right') else '#2563b0' if ten[j].startswith('Left') else '#222',width=4)
            D.ellipse([q(a[6])[0]-7,q(a[6])[1]-14,q(a[6])[0]+7,q(a[6])[1]+1],outline='#222',width=2);D.text((c*W+4,(r*2+v)*H+20),f'{k/60:.2f}',fill='#777',font=ft)
        D.text((4,(r*2+v)*H+2),t+(', ngang' if v==0 else ', trước'),fill='#000',font=ft)
im.save(sys.argv[2])
