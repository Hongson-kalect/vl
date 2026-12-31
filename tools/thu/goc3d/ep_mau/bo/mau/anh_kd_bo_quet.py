# anh mau cho ban nan: moi o 1/30 giay cua dong tac goc (da gian), lay khung mau gan nhat; canh theo hong
import json,sys,numpy as np;from PIL import Image,ImageDraw
sys.argv=['x'];import importlib.util
T='D:/Code/Game/tools/thu/goc3d/tai/kiem02/';R='D:/Code/Game/thu_tran_3d/nan/';F=[Image.open(f'{T}mau{i}.jpg').convert('RGB') for i in range(7)]
sp=importlib.util.spec_from_file_location('b','D:/Code/Game/tools/thu/goc3d/ep_mau/bo/mau/kd_bo_quet.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
M=b.M;tt=np.arange(0,2.1,.001);gg=np.array([b.G(t) for t in tt]);P=52.6;Wc,Hc,G0=354,195,149;x0=-1.35
W0=162.75
O=[(i,j,.04+(i*8+j)/30) for i in range(6) for j in range(8)]+[(6,j,.04+48/30+j*2/30) for j in range(8)]
def o(t):
    i,j,_=min(O,key=lambda q:abs(q[2]-t));x=int(j%4*W0);y=j//4*187
    c=F[i].crop((x+1,y,min(643,int(x+W0)),y+186));d=ImageDraw.Draw(c);d.rectangle((0,0,34,12),fill='white');d.rectangle((70,0,170,6),fill='white');a=np.asarray(c.convert('L')).copy()
    d.rectangle((0,162,170,190),fill='white');hy=int(161-.78*P);q=np.where((a[hy-5:hy+5]<228).sum(0)>5)[0];return c,float(np.median(q)) if len(q) else 81
gt=[k['t'] for k in M['k']];zz=[k['p'][4] for k in M['k']];n=int(M['T']*30)+1;C=8;H=(n+C-1)//C;out=Image.new('RGB',(C*Wc,H*Hc),'white')
for i in range(n):
    g=i/30;t=float(np.interp(g,gg,tt));c,hx=o(t);z=float(np.interp(g,gt,zz));e=Image.new('RGB',(Wc,Hc),'white');e.paste(c,(round((z-x0)*P-hx),G0-161));out.paste(e,(i%C*Wc,i//C*Hc))
out.save(R+'mau_kd_bo_quet.jpg',quality=84);json.dump(dict(n=n,cot=C,hang=H,w=Wc,h=Hc,fps=30,ty=1/P,x0=x0,y0=G0/P),open(R+'mau_kd_bo_quet.json','w'));print(n,out.size)
