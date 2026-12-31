# Que (nom.json) -> Kimodo -> góc xoay xương có độ xoắn. python tu_que.py <nom.json> <ra.json> [khung ghim cách nhau]
import sys,json;sys.argv,A_=[sys.argv[0]],sys.argv
from dung import *
from kimodo.skeleton import SOMASkeleton77
M=json.load(open(A_[1],encoding='utf-8'));K=M['k'];cach=int(A_[3]) if len(A_)>3 else 0;s=.854
def diem(k):
    J={a:np.array(b,float) for a,b in k['J'].items()};v=n1(J['cp']-J['kp']);m=n1(J['mui']-J['tp']);lg=n1(v-m*(v@m)*.6);vt=n1(J['ct']-J['kt']);o=dict(hong=J['hong'],lung=(J['hong']+J['co'])/2,co=J['co'],dau=J['dau'])
    for S,c in(('R','p'),('L','t')):
        o['vai'+S],o['khuyu'+S],o['tay'+S]=J['v'+c],J['k'+c],J['c'+c];o['ha'+S],o['goi'+S],o['chan'+S]=J['h'+c],J['g'+c],J['a'+c]
        y=np.radians(k['ra' if S=='R' else 'la']);h=max(0,J['a'+c][1]-.1);p=np.arcsin(min(.95,h/.16+.35));o['ngan'+S]=J['a'+c]+np.array([np.sin(y)*np.cos(p),-np.sin(p),np.cos(y)*np.cos(p)])*.15
    o['longR']=J['cp']+lg*.1;o['longL']=J['ct']+vt*.1;return o,lg,m
KS=n1(np.array(json.load(open(os.path.dirname(A_[1])+'/nam_tr.json'))['kiem_soma'])) if os.path.exists(os.path.dirname(A_[1])+'/nam_tr.json') else None
from scipy.spatial.transform import Rotation as Ro,Slerp
rk=RP[I['RightHandMiddleEnd']]-RP[I['RightHand']];rt=RP[I['RightHandThumbEnd']]-RP[I['RightHand']]
def cam_kiem(m,v):  # huong ban tay cho luoi dung huong m, co tay be it nhat so voi cang tay v
    a=np.cross(KS,m);c=KS@m;q0=Ro.from_rotvec(n1(a)*np.arctan2(np.linalg.norm(a),c)) if np.linalg.norm(a)>1e-6 else Ro.identity();L=[Ro.from_rotvec(m*g)*q0 for g in np.linspace(0,2*np.pi,180,endpoint=False)];return max(L,key=lambda q:n1(q.apply(rk))@v)
A=[];be=[]
for k in K:
    o,lg,m_=diem(k);a=soma(o,s);v=n1(a[I['RightHand']]-a[I['RightForeArm']]);q=cam_kiem(m_,v);a[I['RightHandMiddleEnd']]=a[I['RightHand']]+q.apply(rk);a[I['RightHandThumbEnd']]=a[I['RightHand']]+q.apply(rt);be.append(round(np.degrees(np.arccos(min(1,n1(q.apply(rk))@v)))));A.append(a)
A=np.stack(A);A[:,:,1]+=.02-A[:,[I['LeftToeBase'],I['RightToeBase']],1].min();goc=A[0,0]*[1,0,1];A-=goc
print('co tay be theo que',be[::3]);BO.remove(I['RightHandThumbEnd']);BO.append(I['LeftForeArm']);BO.append(I['RightForeArm'])
if 'long' not in sys.argv[0]:BO.append(I['LeftHandMiddleEnd'])
vt=np.linalg.norm(np.diff(A[:,[I['RightHand'],I['LeftHand'],0,I['LeftFoot'],I['RightFoot']]],axis=0),axis=2).max(1)*60;vt=np.convolve(np.pad(vt,3,'edge'),np.ones(7)/7,'valid');g=np.maximum(1,vt/2.2);G=np.concatenate([[0],np.cumsum(g)])/2;N=int(round(G[-1]))+1
n77=[n for n,_ in SOMASkeleton77().bone_order_names_with_parents];ix=[n77.index(n) for n in TEN];co=[j for j in range(30) if j not in BO];tot=None
moc=sorted({min(len(K)-1,round(k['t']*60)) for k in json.load(open(f"D:/Code/Game/tools/thu/goc3d/ep_mau/bo/mau/{M['M']['id']}.json",encoding='utf-8'))['k']}|{0,len(K)-1})
# bo moc sat nhau (duoi 3 khung dung)
ds=[moc[0]]
for a in moc[1:]:
    if G[a]-G[ds[-1]]>=3:ds.append(a)
ds[-1]=len(K)-1
print('khung dung',N,'moc',ds)
f=torch.tensor([int(round(G[a])) for a in ds],device='cuda');P=torch.tensor(A[ds],dtype=torch.float32,device='cuda');c=Ghim(sk,f,P,torch.eye(3,device='cuda').expand(len(ds),30,3,3).clone())
torch.manual_seed(1);o=m(['']*16,[N]*16,num_denoising_steps=100,constraint_lst=[c],cfg_weight=[0.,3.],return_numpy=True,progress_bar=lambda x,*a,**k:x)
X=o['posed_joints'];R=o['global_rot_mats']
if X.shape[2]!=30:X=X[:,:,ix];R=R[:,:,ix]
def nen(b):
    x=np.stack([np.stack([np.interp(G,np.arange(N),X[b][:,j,c]) for c in range(3)],1) for j in range(30)],1);q=np.stack([Slerp(np.arange(N),Ro.from_matrix(R[b][:,j]))(np.clip(G,0,N-1)).as_quat() for j in range(30)],1);return x,q
L=[]
for b in range(16):
    x,q=nen(b);e=np.linalg.norm(x-A,axis=2)[:,co]*100;j=max(np.degrees((Ro.from_quat(q[1:,I[k]])*Ro.from_quat(q[:-1,I[k]]).inv()).magnitude()).max() for k in('RightForeArm','RightArm','LeftForeArm','LeftArm'));mk=np.stack([Ro.from_quat(q[i,I['RightHand']]).apply(KS) for i in range(len(K))]);md=np.stack([n1(np.array(k['J']['mui'])-np.array(k['J']['tp'])) for k in K]);lk=np.degrees(np.arccos(np.clip((mk*md).sum(1),-1,1)));L.append((e.mean()+j*.1+lk.mean()*.15,b,round(np.median(lk)),round(lk.max()),round(e.mean(),1),round(e[ds].mean(),1),round(j)))
L.sort();print('ban, kiem lech giua / nhat do, lech ca don cm, o moc, tay quay nhanh nhat do/khung',[l[1:] for l in L]);x,q=nen(L[0][1])
json.dump(dict(ten=TEN,q=np.round(q,5).tolist(),x=np.round((x+goc)/s,4).tolist(),nghi=RP.tolist()),open(A_[2],'w'))
