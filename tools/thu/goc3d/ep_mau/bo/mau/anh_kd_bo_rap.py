# anh mau cho ban nan: moi o 1/30 giay cua dong tac goc (da gian), lay khung mau gan nhat; canh theo hong. o(t) dung chung cho vid_canh.py
import json,sys,numpy as np;from PIL import Image,ImageDraw
import importlib.util
T='D:/Code/Game/tools/thu/goc3d/tai/kiem03/';R='D:/Code/Game/thu_tran_3d/nan/';F=[Image.open(f'{T}mau{i}.jpg').convert('RGB') for i in range(3)]
_a=sys.argv;sys.argv=['x'];sp=importlib.util.spec_from_file_location('b','D:/Code/Game/tools/thu/goc3d/ep_mau/bo/mau/kd_bo_rap.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b);sys.argv=_a
M=b.M;tt=np.arange(0,1.34,.001);gg=np.array([b.G(t) for t in tt]);P=52.6;Wc,Hc,G0=354,195,149;x0=-1.35;W0=162.75
O=[(i,j,(i*8+j)*.04) for i in range(2) for j in range(8)]+[(2,j,.64+j*.08) for j in range(8)]
gt=[k['t'] for k in M['k']];zz=[k['p'][4] for k in M['k']];yy=[k['p'][3] for k in M['k']]
def o(t):
    i,j,_=min(O,key=lambda q:abs(q[2]-t));x=int(j%4*W0);y=j//4*191
    c=F[i].crop((x+1,y,min(643,int(x+W0)),y+186));d=ImageDraw.Draw(c);d.rectangle((0,0,34,12),fill='white');a=np.asarray(c.convert('L')).copy()
    d.rectangle((0,165,170,190),fill='white');h=float(np.interp(b.G(t),gt,yy));hy=int(164-h*P);q=np.where((a[hy-4:hy+4]<228).sum(0)>4)[0];return c,float(np.median(q)) if len(q) else 81
def lam():
    n=int(M['T']*30)+1;C=8;H=(n+C-1)//C;out=Image.new('RGB',(C*Wc,H*Hc),'white')
    for i in range(n):
        g=i/30;t=float(np.interp(g,gg,tt));c,hx=o(t);z=float(np.interp(g,gt,zz));e=Image.new('RGB',(Wc,Hc),'white');e.paste(c,(round((z-x0)*P-hx),G0-164));out.paste(e,(i%C*Wc,i//C*Hc))
    out.save(R+'mau_kd_bo_rap.jpg',quality=84);json.dump(dict(n=n,cot=C,hang=H,w=Wc,h=Hc,fps=30,ty=1/P,x0=x0,y0=G0/P),open(R+'mau_kd_bo_rap.json','w'));print(n,out.size);return out
if __name__=='__main__':lam()
