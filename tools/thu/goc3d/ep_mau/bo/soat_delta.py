# python soat_delta.py <nom.json> [<nam_sq3.json>]: soát góc, delta góc, delta xoắn giữa các khung. Có tệp 2 thì soát luôn góc tay đã ghép (bao).
# Ba phép: TẦM (vượt giới hạn), NHANH (đổi quá nhiều một khung), GAI (vọt ra rồi quay lại trong 8 khung: so với đường thẳng nối hai bên)
import sys,json,numpy as np
n=lambda v:v/max(1e-9,np.linalg.norm(v));g=lambda a,b:float(np.degrees(np.arccos(np.clip(n(a)@n(b),-1,1))))
def quay(a,b):  # xoay ít nhất đưa a về b
    c=np.cross(a,b);d=a@b;K=np.array([[0,-c[2],c[1]],[c[2],0,-c[0]],[-c[1],c[0],0]]);return np.eye(3)+K+K@K/(1+d+1e-6)
def goc(K):
    o={}
    def them(k,v):o.setdefault(k,[]).append(v)
    for k in K:
        J={a:np.array(b,float) for a,b in k['J'].items()}
        for s,c,m in(('trái','t',1),('phải','p',-1)):
            y=n(J['co']-J['hong']);x=n(J['vt']-J['vp']);x=n(x-y*(x@y));R=np.stack([x,y,np.cross(x,y)]);u=R@n(J['k'+c]-J['v'+c]);v=R@n(J['c'+c]-J['k'+c]);h=np.cross(u,v);h0=quay(np.array([0,-1.,0]),u)@np.array([-1.,0,0])
            them('khuỷu '+s,g(u,v));them('xoay vai '+s,-m*float(np.degrees(np.arctan2(np.cross(h0,h)@u,h0@h))));them('khuỷu cao '+s,float(np.degrees(np.arcsin(np.clip(u[1],-1,1)))))
            a=J['g'+c]-J['h'+c];b=J['a'+c]-J['g'+c];them('gối '+s,g(a,b));them('đùi '+s,g(a,J['hong']-J['co']))
    return o
TAM={'khuỷu':(0,140),'xoay vai':(-80,45),'gối':(0,150),'sấp ngửa':(-85,85),'cổ tay':(0,65)};NHANH={'khuỷu':18,'xoay vai':30,'khuỷu cao':25,'gối':18,'đùi':18,'sấp ngửa':25,'cổ tay':18}
def soat(o):
    t=0
    # hướng xoay vai không xác định khi khuỷu gần thẳng hoặc bắp tay chĩa lên: bỏ qua các khung đó
    mo={s:[g_<18 or c>40 for g_,c in zip(o['khuỷu '+s],o['khuỷu cao '+s])] for s in('trái','phải')}
    for k,a in o.items():
        l,ten=k.rsplit(' ',1);v=l.startswith(('xoay','sấp'));a=np.degrees(np.unwrap(np.radians(a))) if v else np.array(a,float);N=len(a);r=[]
        if l in TAM:r+=[('TẦM',i,a[i]) for i in range(N) if not TAM[l][0]-3<=(a[i]+180)%360-180<=TAM[l][1]+3]
        d=np.abs(np.diff(a));r+=[('NHANH',i+1,d[i]) for i in range(N-1) if d[i]>NHANH[l]]
        r+=[('GAI',i,a[i]-(a[i-4]+a[i+4])/2) for i in range(4,N-4) if abs(a[i]-(a[i-4]+a[i+4])/2)>25 and abs(a[i]-a[i-4])>25 and abs(a[i]-a[i+4])>25]
        if l=='xoay vai':r=[x for x in r if not any(mo[ten][max(0,x[1]-(4 if x[0]=='GAI' else 1)):x[1]+(5 if x[0]=='GAI' else 1)])]
        for L in('TẦM','NHANH','GAI'):
            q=[x for x in r if x[0]==L]
            if q:t+=len(q);m=max(q,key=lambda x:abs(x[2]));print(f'  {L:6}{k:16}{len(q):3} khung {sorted({x[1] for x in q})[:14]} nhất {m[2]:.0f}° ở {m[1]}')
    print('  tổng',t)
print('QUE');soat(goc(json.load(open(sys.argv[1],encoding='utf-8'))['k']))
if len(sys.argv)>2:
    B=json.load(open(sys.argv[2],encoding='utf-8'))['bao'];o={}
    for s,t in(('Right','phải'),('Left','trái')):
        for a,b in(('gap','khuỷu'),('cao','khuỷu cao'),('xoay','xoay vai'),('sap','sấp ngửa'),('be','cổ tay')):o[b+' '+t]=B[s][a]
    print('ĐÃ GHÉP');soat(o)
