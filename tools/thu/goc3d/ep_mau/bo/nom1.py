# Doc bang so cua mot don (mau/<id>.json) -> hinh nom khop cau 60 khung/giay. Dung: python nom1.py <id> <thu muc ra>
# x + ben trai nhan vat (phia nguoi xem), y len, z ve phia dich; don vi = dai chan. px = o luoi LUOI2 tren clip mau.
import json,math,sys,os,numpy as np
v=lambda *a:np.array(a,float);n1=lambda a:a/max(1e-9,np.linalg.norm(a))
def ik(a,h,e,l1,l2):  # a goc, h dich, e goi y khuyu
    d=h-a;L=np.linalg.norm(d);m=(l1+l2)*DUOI
    if L>m:h=a+d/L*m;L=m
    u=n1(h-a);k=(l1*l1-l2*l2+L*L)/(2*L);r=math.sqrt(max(0,l1*l1-k*k));p=e-a;p=p-u*(p@u);return a+u*k+n1(p)*r,h
DUOI=.985
D=dict(dui=.47,ong=.53,hang=.121,lung=.697,vai=.248,vdc=.115,bap=.313,cang=.313,nam=.08,kiem=1.06)
# goc toi da (do) o tung khop
GH=dict(eo_xoay=(-50,62),eo_cui=(-20,42),eo_nghieng=(-22,22),co_xoay=(-72,72),vai_ra_sau=(-90,55),vai_qua_nguc=(-180,42),vai_nang=(0,165),khuyu=(4,142),co_tay=(0,100),hang_gap=(-25,115),hang_dang=(-25,60),goi=(3,140))
clip=lambda x,k:max(GH[k][0],min(GH[k][1],x));dg=math.degrees;rd=math.radians

GH['eo_xoay']=(-55,62)
HERE=os.path.dirname(os.path.abspath(__file__));ID,RA=sys.argv[1:3];M=json.load(open(f'{HERE}/mau/{ID}.json',encoding='utf-8'))
def phang(k):
    if 'p' in k:return k['p']  # bang ghi thang bang don vi dai chan (mau/kd_xoay_chem.py), co them hoanh do hai ban chan
    bx=M.get('bx',k['chan_sau'][0]);Z=lambda X:(X-bx)/178-.355;Y=lambda u:(380-u)/178;q=lambda p:[p[2],Y(p[1]),Z(p[0])]
    m=np.array(q(k['mui']))-np.array(q(k['tay']));m=m/np.linalg.norm(m);y,z=Y(k['hong'][1]),Z(k['hong'][0])
    return [k['nguc'],k['xhong'],k.get('ngh',0),y,z,Y(k['co'][1])-y,Z(k['co'][0])-z]+q(k['tay'])+q(k['khuyu'])+list(m)+q(k['tay2'])+q(k['khuyu2'])+[Z(k['chan_truoc'][0]),k['chan_truoc'][1],Z(k['chan_sau'][0]) if 'bx' in M else -.355,k['chan_sau'][1],k.get('dau',0),k.get('la',M.get('la',70)),k.get('ra',M.get('ra_chan',0))]
GH.update({k:tuple(x) for k,x in M.get('gh',{}).items()});DUOI=M.get('duoi',DUOI);K=M['k'];TH=[0.]+[k['t'] for k in K]+[M['T']];BD=np.array([phang(K[0])]+[phang(k) for k in K]+[phang(K[-1])])
def noi(t):  # Hermite, doc = trung binh dieu hoa (khong vot qua moc)
    T=np.array(TH);i=min(len(T)-2,max(0,np.searchsorted(T,t,'right')-1));h=np.diff(T);d=np.diff(BD,axis=0)/h[:,None]
    def m(j):
        if j==0 or j==len(T)-1:return np.zeros(BD.shape[1])
        return (d[j-1]*h[j]+d[j]*h[j-1])/(h[j]+h[j-1])
    u=min(1,max(0,(t-T[i])/h[i]));return (2*u**3-3*u*u+1)*BD[i]+(u**3-2*u*u+u)*h[i]*m(i)+(3*u*u-2*u**3)*BD[i+1]+(u**3-u*u)*h[i]*m(i+1)
XOAY={1:(-78,75),-1:(-50,72)}  # tay kiem, tay phu;  # xoay bap tay: 0 cang tay ra truoc khi tay buong, + vao trong, - ra ngoai
def xoay_bap(U,V):  # U, V trong khung nguc (x = ben ngoai canh tay do, y len, z truoc)
    a=v(0,-1,0);c=a@U
    if c<-.999:return 0.
    k=np.cross(a,U);rot=lambda p:p*c+np.cross(k,p)+k*(k@p)/(1+c)
    f=V-U*(V@U);return dg(math.atan2(f@rot(v(-1,0,0)),f@rot(v(0,0,1))))
def khung(t):
    G=np.arange(-3,4)*.007;W=np.exp(-(G/.010)**2);p=sum(w*noi(min(TH[-1],max(0,t+g))) for g,w in zip(G,W))/W.sum()
    ng,hg,ngh,y,z=p[:5];b={};hg=min(hg,M.get('hgmax',55));ng=hg+clip(ng-hg,'eo_xoay');b['eo_xoay']=ng-hg
    P=v(0,y,z);a=rd(ng);F=v(math.sin(a),0,math.cos(a));R=v(-math.cos(a),0,math.sin(a))
    # nga nguoi: giu do nga thay tren hinh, phan huong ve nguoi xem suy ra tu huong nguc
    dy,dz=p[5],p[6];cz=math.atan2(dz,dy);h=v(0,math.cos(cz),math.sin(cz));sau=max(0,1-(math.hypot(dy,dz)/D['lung'])**2);h=n1(h+v(min(.32,math.sqrt(sau))*F[0],0,0))
    cui=clip(dg(math.asin(max(-1,min(1,h@F)))),'eo_cui');ngr=clip(dg(math.asin(max(-1,min(1,h@R)))),'eo_nghieng');b['eo_cui']=cui;b['eo_nghieng']=ngr
    h=n1(F*math.sin(rd(cui))+R*math.sin(rd(ngr))+v(0,1,0)*math.sqrt(max(.1,1-math.sin(rd(cui))**2-math.sin(rd(ngr))**2)))
    N=P+h*D['lung'];Fz=n1(F-h*(F@h));Rz=np.cross(Fz,h)*1.;Rz=Rz if Rz@R>0 else -Rz;Rz=n1(Rz-h*ngh);C=N-h*D['vdc']
    J={'hong':P,'co':N,'nguc':C,'vp':C+Rz*D['vai'],'vt':C-Rz*D['vai']}
    cx=clip(p[26]-ng,'co_xoay');b['co_xoay']=cx;J['dau']=N+n1(h+v(0,.7,.15))*.2;q=rd(ng+cx);J['mat']=v(math.sin(q),0,math.cos(q))
    def tay(S,gp,gk,sg):
        a=J[S];d=n1(gp-a)*min(np.linalg.norm(gp-a),(D['bap']+D['cang']+D['nam'])*DUOI);e,g=ik(a,a+d,gk,D['bap'],D['cang']+D['nam']);kt=lambda p:v((p@Rz)*sg,p@h,p@Fz);x0=xoay_bap(kt(n1(e-a)),kt(n1(g-e)))
        xa_,xb_=XOAY[sg]
        if not xa_<=x0<=xb_:
            u_=n1(g-a);m_=a+u_*((e-a)@u_);p0=e-m_;p1=np.cross(u_,p0);tot=None
            for w in range(-180,181,3):
                e1=m_+p0*math.cos(rd(w))+p1*math.sin(rd(w));x1=xoay_bap(kt(n1(e1-a)),kt(n1(g-e1)));lo=max(0,xa_-x1,x1-xb_)*4+abs(w)
                if tot is None or lo<tot[0]:tot=(lo,e1,x1)
            e,x0=tot[1:]
        b[S+'_xoay']=x0
        U=n1(e-a);ra=(U@Rz)*sg;tr=U@Fz;le=U@h
        # vai: dua ra sau / qua nguc / nang
        gs=dg(math.asin(max(-1,min(1,-tr))));gs2=clip(gs,'vai_ra_sau');gq=dg(math.asin(max(-1,min(1,-ra))));gq2=clip(gq,'vai_qua_nguc');nang=dg(math.acos(max(-1,min(1,-le))));
        if gs2!=gs or gq2!=gq:
            tr2,ra2=-math.sin(rd(gs2)),-math.sin(rd(gq2));l2=math.sqrt(max(0,1-tr2**2-ra2**2))*(1 if le>0 else -1);U=n1(Rz*sg*ra2+Fz*tr2+h*l2)
        e=a+U*D['bap'];V=n1(g-e);k0=dg(math.acos(max(-1,min(1,U@V))));k=clip(k0,'khuyu');
        if k!=k0:p_=n1(V-U*(V@U));V=n1(U*math.cos(rd(k))+p_*math.sin(rd(k)))
        b[S+'_ra_sau']=gs2;b[S+'_qua_nguc']=gq2;b[S+'_nang']=nang;b[S+'_khuyu']=k;return e,e+V*D['cang'],e+V*(D['cang']+D['nam']),V
    J['kp'],J['cp'],J['tp'],V=tay('vp',p[7:10],p[10:13],1);J['kt'],J['ct'],J['tt'],_=tay('vt',p[16:19],p[19:22],-1)
    m=n1(p[13:16]);J['mg']=J['tp']+m;g0=dg(math.acos(max(-1,min(1,m@V))));g=clip(g0,'co_tay')
    if g!=g0:q=n1(m-V*(m@V));m=n1(V*math.cos(rd(g))+q*math.sin(rd(g)))
    b['co_tay']=g;b['_ctho']=g0;J['mui']=J['tp']+m*D['kiem']
    bh=rd(hg);r=v(-math.cos(bh),0,math.sin(bh))*D['hang'];fh=v(math.sin(bh),0,math.cos(bh));J['hp'],J['ht']=P+r,P-r
    ap,at=v(p[29] if len(p)>29 else -.15,.10+p[23],p[22]),v(p[30] if len(p)>29 else .12,.10+p[25],p[24]);gp_,gt_=(J['hp']+fh+v(0,.3,0),J['ht']+fh+v(0,.3,0)) if len(p)>29 else (J['hp']+v(-.12,0,1),J['ht']+v(.75,0,.65));J['gp'],J['ap']=ik(J['hp'],ap,gp_,D['dui'],D['ong']);J['gt'],J['at']=ik(J['ht'],at,gt_,D['dui'],D['ong'])
    for S,H_,G_,A_ in(('p','hp','gp','ap'),('t','ht','gt','at')):
        U=n1(J[G_]-J[H_]);V=n1(J[A_]-J[G_]);b['goi_'+S]=dg(math.acos(max(-1,min(1,U@V))));b['hang_gap_'+S]=dg(math.atan2(U@fh,-U[1]));b['hang_dang_'+S]=dg(math.asin(max(-1,min(1,(U@n1(r))*(1 if S=='p' else -1)))))
    return J,b,dict(ng=ng,hg=hg,dau=p[26],la=p[27],ra=p[28])
def kc(p,q,a,b):
    m=9
    for i in range(41):
        x=p+(q-p)*i/40;d=b-a;t=max(0,min(1,(x-a)@d/(d@d)));m=min(m,np.linalg.norm(x-a-d*t))
    return m
if __name__=='__main__':
    RAK=[]
    for i in range(round(M['T']*60)+1):
        J,b,x=khung(i/60);RAK.append(dict(J={k:[round(float(c),4) for c in a] for k,a in J.items()},b={k:round(float(c),1) for k,c in b.items()},**{k:float(c) for k,c in x.items()}))
    os.makedirs(RA,exist_ok=True);json.dump(dict(k=RAK,D=D,M={k:M[k] for k in M if k!='k'}),open(RA+'/nom.json','w'))
    P=lambda i,k:np.array(RAK[i]['J'][k]);N=len(RAK)
    print('kiem gan chan',min((round(float(min(kc(P(i,'tp'),P(i,'mui'),P(i,a),P(i,c)) for a,c in(('hp','gp'),('gp','ap'),('ht','gt'),('gt','at')))),3),round(i/60,2)) for i in range(12,N-12)))
    for nm in('tp','mui','co','kt','tt','kp'):
        ac=[(round(float(np.linalg.norm(P(i+1,nm)-2*P(i,nm)+P(i-1,nm)))*3600),round(i/60,2)) for i in range(1,N-1)];print('gia toc',nm,sorted(ac)[-3:])
    for k in sorted(RAK[0]['b']):
        x=[r['b'][k] for r in RAK];print(k,round(min(x)),round(max(x)),end=' | ')
