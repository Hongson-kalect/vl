# python dotay.py <ra> <khung> ...: do vi tri khuyu, ban tay phu thap va dung tam khop tai cac khung (toa do hinh nom), in ra px de chep vao bang so
import json,sys,math,numpy as np
d=json.load(open(sys.argv[1]+'/nom.json'));D=d['D'];n1=lambda a:a/np.linalg.norm(a);dg=math.degrees;v=lambda *a:np.array(a,float)
def xoay(U,V):
    a=v(0,-1,0);c=a@U
    if c<-.999:return 0
    k=np.cross(a,U);rot=lambda p:p*c+np.cross(k,p)+k*(k@p)/(1+c);f=V-U*(V@U);return dg(math.atan2(f@rot(v(-1,0,0)),f@rot(v(0,0,1))))
for i in map(int,sys.argv[2:]):
    J={k:np.array(x) for k,x in d['k'][i]['J'].items()};a=J['vt'];h=n1(J['co']-J['hong']);R=n1(J['vp']-J['vt']);F=np.cross(h,R);kt=lambda p:v(-(p@R),p@h,p@F);L2=D['cang']+D['nam'];tot=[]
    for th in range(0,180,10):
        for ph in range(0,360,10):
            U=v(math.sin(math.radians(th))*math.cos(math.radians(ph)),-math.cos(math.radians(th)),math.sin(math.radians(th))*math.sin(math.radians(ph)));e=a+U*D['bap']
            if e[1]>a[1]-.12:continue
            ku=kt(U)
            if ku[2]<-.5 or ku[0]<-.45:continue
            for t2 in range(20,170,15):
                for p2 in range(0,360,15):
                    V=v(math.sin(math.radians(t2))*math.cos(math.radians(p2)),-math.cos(math.radians(t2)),math.sin(math.radians(t2))*math.sin(math.radians(p2)));g=dg(math.acos(max(-1,min(1,U@V))));x=xoay(ku,kt(V))
                    if not(60<g<115 and -35<x<60):continue
                    c=e+V*L2;q=c-J['hong'];ch=kt(c-J['co'])
                    if ch[2]<.16:continue
                    # tay thu: ban tay truoc nguc ve phia dich, cao ngang nguc
                    s=2*abs(c[1]-(J['co'][1]-.16))+abs(c[2]-(J['co'][2]+.42))+.4*abs(e[2]-a[2]-.12)+.004*abs(x-15)+.3*abs(c[0]-J['co'][0]);tot.append((s,e,c,x,g))
    tot.sort(key=lambda z:z[0]);px=lambda p:[round((p[2]+.355)*178+203),round(380-p[1]*178),round(float(p[0]),2)]
    for s,e,c,x,g in tot[:2]:print(i,round(s,2),'tay2',px(c),'khuyu2',px(e),'xoay',round(x),'gap',round(g))
