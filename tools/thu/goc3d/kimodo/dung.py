# Dựng một đòn bằng Kimodo từ dáng ghim (không chữ). python dung.py <diem.json> <ra.npz>
import sys,os,json;sys.dont_write_bytecode=True;sys.path.insert(0,'D:/AI/kimodo/ma');os.environ.update(CHECKPOINT_DIR='D:/AI/kimodo/mau',HF_HUB_OFFLINE='1')
import types;_l=types.ModuleType('kimodo.model.llm2vec');_l.LLM2VecEncoder=object;_l.LLM2Vec=object;sys.modules['kimodo.model.llm2vec']=_l
import torch,numpy as np
from kimodo.model.load_model import load_model
from kimodo.constraints import FullBodyConstraintSet,create_pairs
class Rong:
    def __call__(s,t):return torch.zeros(len(t),1,4096),[0]*len(t)
    def to(s,*a,**k):return s
    def eval(s):return s
m=load_model('Kimodo-SOMA-RP-v1.2',device='cuda',text_encoder=Rong());sk=m.skeleton
TEN=[n for n,_ in sk.bone_order_names_with_parents];I={n:i for i,n in enumerate(TEN)};RP=sk.neutral_joints.cpu().numpy();BO=[I[x] for x in('Jaw','LeftEye','RightEye','LeftHandThumbEnd','RightHandThumbEnd')]
n1=lambda a:a/np.linalg.norm(a)
def khungxuong(phai_trai,len_):  # x trai, y len, z truoc
    x=n1(phai_trai);y=n1(len_-x*(len_@x));return np.stack([x,y,np.cross(x,y)],1)
def soma(o,s):
    g=lambda k:np.array(o[k]);J=np.zeros((30,3));H=khungxuong(g('haL')-g('haR'),g('lung')-g('hong'));mid=(g('haL')+g('haR'))/2*s;hg=(RP[I['LeftLeg']]+RP[I['RightLeg']])/2;J[0]=mid-H@hg
    for k in('LeftLeg','RightLeg'):J[I[k]]=J[0]+H@RP[I[k]]
    d1=n1(g('lung')-g('hong'));d2=n1(g('co')-g('lung'));L=lambda a,b:np.linalg.norm(RP[I[a]]-RP[I[b]])
    J[1]=J[0]+d1*L('Hips','Spine1');J[2]=J[1]+n1(d1+d2)*L('Spine1','Spine2');J[3]=J[2]+d2*L('Spine2','Chest');C=khungxuong(g('vaiL')-g('vaiR'),d2)
    for k in('Neck1','LeftShoulder','LeftArm','RightShoulder','RightArm'):J[I[k]]=J[3]+C@(RP[I[k]]-RP[3])
    dn=n1(g('dau')-g('co'));J[I['Neck2']]=J[I['Neck1']]+dn*L('Neck1','Neck2');J[I['Head']]=J[I['Neck2']]+dn*L('Neck2','Head')
    for S,T in(('R','Right'),('L','Left')):
        for c,a,b,x,y in(('ForeArm','Arm','ForeArm','vai','khuyu'),('Hand','ForeArm','Hand','khuyu','tay'),('HandMiddleEnd','Hand','HandMiddleEnd','tay','long'),('Shin','Leg','Shin','ha','goi'),('Foot','Shin','Foot','goi','chan'),('ToeBase','Foot','ToeBase','chan','ngan')):J[I[T+c]]=J[I[T+a]]+n1(g(y+S)-g(x+S))*L(T+a,T+b)
    return J
class Ghim(FullBodyConstraintSet):
    def update_constraints(s,D,X):
        super().update_constraints(D,X);j=torch.tensor([i for i in range(30) if i not in BO],device=s.frame_indices.device);D['global_joints_positions'][-1]=s.global_joints_positions[:,j].reshape(-1,3);X['global_joints_positions'][-1]=create_pairs(s.frame_indices,j)
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));r=d['r'];A=np.stack([soma(o,1.036) for o in r]);dt=np.clip(A[:,:,1].min(),None,.05);A[:,:,1]+=.02-A[:,:,1].min();goc=A[0,0]*[1,0,1];A-=goc;N=(len(r)-1)//2+1
    print('mui chan thap nhat',dt,'tay cao nhat o',int(np.argmax(A[:60,I['RightHand'],1]))/60,'huong hong',[round(float(np.degrees(np.arctan2(*(np.cross(a[I['LeftLeg']]-a[I['RightLeg']],[0,1,0])[[0,2]])))) ) for a in A[::6]])
    M=len(r)-1;co=[j for j in range(30) if j not in BO];R=I['RightHand'];out=dict(goc=A,ten=np.array(TEN),cha=sk.joint_parents.cpu().numpy())
    # w = thoi gian gian: cho nao tay/hong di qua nhanh thi gian (toc do nguoi that), dung xong nen lai dung nhip cu
    vt=np.linalg.norm(np.diff(A[:,[R,I['LeftHand'],0,I['LeftFoot'],I['RightFoot']]],axis=0),axis=2).max(1)*60;vt=np.convolve(np.pad(vt,3,'edge'),np.ones(7)/7,'valid')
    KB={'4':[0,34,48,M],'7':[0,14,24,34,42,48,M],'10':[0,8,14,20,26,34,42,48,74,M]}
    for ten,gian,wc in(('4',3,2),('4',2,2),('7',3,2),('7',2,2),('10',3,2),('10',2,2),('10',3,4)):
        g=np.maximum(1,vt/gian);G=np.concatenate([[0],np.cumsum(g)])/2;N=int(round(G[-1]))+1;kf=[int(round(G[k])) for k in KB[ten]]
        f=torch.tensor(kf,device='cuda');P=torch.tensor(A[KB[ten]],dtype=torch.float32,device='cuda');c=Ghim(sk,f,P,torch.eye(3,device='cuda').expand(len(kf),30,3,3).clone())
        torch.manual_seed(1);o=m(['']*8,[N]*8,num_denoising_steps=100,constraint_lst=[c],cfg_weight=[0.,float(wc)],return_numpy=True,progress_bar=lambda x,*a,**k:x);X=o['posed_joints']
        if X.shape[2]!=30:
            from kimodo.skeleton import SOMASkeleton77;n77=[n for n,_ in SOMASkeleton77().bone_order_names_with_parents];X=X[:,:,[n77.index(n) for n in TEN]]
        Y=np.stack([np.stack([np.stack([np.interp(G,np.arange(N),x[:,j,c]) for c in range(3)],1) for j in range(30)],1) for x in X]);tt=f'{ten} g{gian} w{wc}';out[tt]=Y;q=[]
        for y in Y:
            e=np.linalg.norm(y-A,axis=2)[:,co]*100;fe=y[:,[I['LeftToeBase'],I['RightToeBase']]];sl=sum(np.linalg.norm(np.diff(fe[:,j][:,[0,2]],axis=0),axis=1)[(fe[1:,j,1]<.05)&(fe[:-1,j,1]<.05)].sum()*100 for j in(0,1));v=np.linalg.norm(np.diff(y[:,R],axis=0),axis=1)*60;q.append([e[KB[ten]].mean(),e.mean(),e[KB[ten]].max(),sl,v.max()])
        q=np.array(q);b=q[:,0].argmin();print(tt,'khung dung',N,'| sai o moc cm tung ban',q[:,0].round(0),'| ban',b,'tot nhat: moc',q[b,0].round(1),'ca don',q[b,1].round(1),'lon nhat',q[b,2].round(0),'truot',q[b,3].round(0),'tay m/s',q[b,4].round(0));out['b '+tt]=b
    fe=A[:,[I['LeftToeBase'],I['RightToeBase']]];print('goc: truot',sum(np.linalg.norm(np.diff(fe[:,j][:,[0,2]],axis=0),axis=1)[(fe[1:,j,1]<.05)&(fe[:-1,j,1]<.05)].sum()*100 for j in(0,1)).round(0),'tay',(np.linalg.norm(np.diff(A[:,R],axis=0),axis=1)*60).max().round(0))
    np.savez(sys.argv[2],**out)
