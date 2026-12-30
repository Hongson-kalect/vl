const T=THREE_,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),gx=await import('./goc_xuong.js'),m2=await import('./goc_2d.js');
window.KHONG_CAP=1;await BANG([['q_dam_truoc',0,.01,-1.1,AI]],2);const n=NVX(AI),B=n.B;
let da=null;n.g.traverse(o=>{if(o.isSkinnedMesh&&!o.vien&&(!da||o.geometry.attributes.position.count>da.geometry.attributes.position.count))da=o});
const sk=da.skeleton,ten=sk.bones.map(b=>b.name.replace(/^mixamorig:?/,'')),G=da.geometry.attributes,N=G.position.count,out=[];
const J={};sk.boneInverses.forEach((m,i)=>{J[ten[i]]=V().setFromMatrixPosition(m.clone().invert())});
const P=Array.from({length:N},(_,i)=>V().fromBufferAttribute(G.position,i).applyMatrix4(da.bindMatrix));
const W=(i,re)=>{let s=0;for(let k=0;k<4;k++)if(re.test(ten[G.skinIndex.getComponent(i,k)]))s+=G.skinWeight.getComponent(i,k);return s};
let bb=new T.Box3().setFromPoints(P);const H=bb.max.y-bb.min.y;out.push('cao '+H.toFixed(3)+' dinh '+N+' xuong '+ten.length+': '+ten.filter(x=>!/Hand[A-Z]/.test(x)).join(' '));
const f=(a,k=1)=>(a*k).toFixed(k==100?1:3);
// ti le co the
const y=b=>J[b]?(J[b].y-bb.min.y)/H:NaN,d=(a,b)=>J[a].distanceTo(J[b])/H;
out.push('cao/H: co chan '+f(y('LeftFoot'))+' (.039) goi '+f(y('LeftLeg'))+' (.285) hang '+f(y('LeftUpLeg'))+' (.530) vai '+f(y('LeftArm'))+' (.818) co '+f(y('Neck'))+' dau '+f(y('Head'))+' (.87-.90)');
out.push('dai/H: bap tay '+f(d('LeftArm','LeftForeArm'))+' (.186) cang tay '+f(d('LeftForeArm','LeftHand'))+' (.146) dui '+f(d('LeftUpLeg','LeftLeg'))+' (.245) cang chan '+f(d('LeftLeg','LeftFoot'))+' (.246) rong hang '+f(d('LeftUpLeg','RightUpLeg'))+' (.10-.11) rong vai '+f(d('LeftArm','RightArm'))+' (.21-.23)');
// lech tam khop so voi mat cat
const cat=(j,dir,re,h=.012)=>{const c=J[j],u=dir.clone().normalize(),e1=Math.abs(u.x)<.8?V(1,0,0):V(0,1,0);e1.addScaledVector(u,-e1.dot(u)).normalize();const e2=u.clone().cross(e1);const a=[],b=[];for(let i=0;i<N;i++){const r=P[i].clone().sub(c);if(Math.abs(r.dot(u))<h&&W(i,re)>.5){a.push(r.dot(e1));b.push(r.dot(e2))}}if(a.length<4)return j+' it diem '+a.length;const q=v=>[Math.min(...v),Math.max(...v)],[a0,a1]=q(a),[b0,b1]=q(b);const g=v=>v.toArray().map(x=>x.toFixed(1)).join(',');return `${j}: n${a.length} truc1(${g(e1)}) ${f(a0*100,1)}..${f(a1*100,1)}cm khop o ${f(-a0/(a1-a0)*100,1)}% | truc2(${g(e2)}) ${f(b0*100,1)}..${f(b1*100,1)}cm khop o ${f(-b0/(b1-b0)*100,1)}%`};
const D=(a,b)=>J[b].clone().sub(J[a]);
for(const s of ['Left','Right']){const t=/^(Left|Right)/;for(const [j,a,b,re] of [['Arm','Arm','ForeArm',/Arm|Shoulder|Spine2|Vai|Bap/],['ForeArm','Arm','Hand',/Arm/],['Hand','ForeArm','Hand',/Arm|Hand/],['UpLeg','UpLeg','Leg',/UpLeg|Hips/],['Leg','UpLeg','Foot',/Leg/],['Foot','Leg','Foot',/Leg|Foot/]])out.push(cat(s+j,D(s+a,s+b),re))}
for(const j of ['Hips','Spine','Spine1','Spine2','Neck','Head'])out.push(cat(j,V(0,1,0),/Hips|Spine|Neck|Head|UpLeg/));
out.push('doi xung (trai-phai, cm): '+['Arm','ForeArm','Hand','UpLeg','Leg','Foot'].map(j=>{const a=J['Left'+j],b=J['Right'+j];return j+' '+f(a.x+b.x,100)+'/'+f(a.y-b.y,100)+'/'+f(a.z-b.z,100)}).join('  '));
out.push('toa do z cm: '+['Hips','Spine','Spine1','Spine2','Neck','Head','LeftArm','LeftForeArm','LeftHand','LeftUpLeg','LeftLeg','LeftFoot'].map(j=>j+' '+f(J[j].z,100)).join('  '));
out.length=0;const o=b=>V().setFromMatrixPosition(B[b].matrixWorld),X={};
// anh
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),C=240;R.setSize(C,C);const S=new T.Scene();S.background=new T.Color(0xe9e2cf);S.add(new T.HemisphereLight(0xf2f4ff,0x8a86a8,1.6));const dl=new T.DirectionalLight(0xfff1dc,2.4);dl.position.set(2.5,4,4);S.add(dl);const cha=n.g.parent;S.add(n.g);if(n.kiem)n.kiem.visible=false;
const XG=gx.ganXuong(S,n),cam=new T.PerspectiveCamera(26,1,.05,30);
const nghi=()=>{n.g.position.set(0,0,0);n.g.quaternion.identity();n.g.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.pose()});n.g.updateMatrixWorld(true)};
const quay=(b,ax,g)=>{const x=B[b],p=x.parent.getWorldQuaternion(new T.Quaternion()),q=new T.Quaternion().setFromAxisAngle(ax,g/57.2958);x.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p));n.g.updateMatrixWorld(true);n.khopVai.dat();n.g.updateMatrixWorld(true)};
const anh={},ve=(kk,hang,cot)=>{const c=document.createElement('canvas');c.width=C*cot;c.height=C*Math.ceil(hang.length/cot);const x=c.getContext('2d');hang.forEach(([t,dat,b,goc,xa,x_,cao=0],i)=>{nghi();dat();XG.dat(!!x_);XG.ve();const p=o(b);p.y+=cao;cam.position.set(p.x+Math.sin(goc)*xa,p.y+.12*xa,p.z+Math.cos(goc)*xa);cam.lookAt(p);R.render(S,cam);const X=i%cot*C,Y=Math.floor(i/cot)*C;x.drawImage(R.domElement,X,Y);x.fillStyle='#000';x.font='15px sans-serif';x.fillText(t,X+5,Y+17)});anh[kk]=c.toDataURL('image/jpeg',.86);XG.dat(false)};
const kg=()=>{},ax=V(1,0,0),az=V(0,0,1),tay=J.LeftForeArm.clone().sub(J.LeftArm).normalize(),kh=tay.clone().cross(V(0,0,1)).normalize();

// do day khop khi gap: tu khop toi da phia ngoai, theo huong phan giac
const daNgoai=(b,re,fn,hg)=>{nghi();fn();const c=o(b),h=hg();let mx=0;const p=V();for(let i=0;i<N;i++){if(W(i,re)<.6)continue;da.getVertexPosition(i,p);p.applyMatrix4(da.matrixWorld).sub(c);const l=p.dot(h);if(l>0&&p.clone().addScaledVector(h,-l).length()<.035)mx=Math.max(mx,l)}return (mx*100).toFixed(1)};
const pg=(a,b,c)=>()=>{const x=o(b);return x.clone().sub(o(a)).normalize().sub(o(c).sub(x).normalize()).normalize()};
const kn=g=>()=>quay('LeftLeg',ax,g),el=g=>()=>quay('LeftForeArm',kh,g);
out.push('goi, da phia truoc (cm): '+[20,60,90,120,150].map(g=>g+'do '+daNgoai('LeftLeg',/LeftUpLeg|LeftLeg|GoiH/,kn(g),pg('LeftUpLeg','LeftLeg','LeftFoot'))).join('  '));
out.push('khuyu, da phia ngoai (cm): '+[20,60,90,120,150].map(g=>g+'do '+daNgoai('LeftForeArm',/LeftArm|LeftForeArm|LeftVaiT|KhuyuH/,el(g),pg('LeftArm','LeftForeArm','LeftHand'))).join('  '));

const fr=(id,t)=>()=>{n.giai(m2.khung2(id,n,t));n.g.updateMatrixWorld(true)},hg=g=>()=>quay('LeftUpLeg',ax,-g),M=Math.PI/2;
ve('so',[['goi 60',kn(60),'LeftLeg',M,1.1],['goi 100',kn(100),'LeftLeg',M,1.1],['goi 140',kn(140),'LeftLeg',M,1.1],['goi 100 truoc',kn(100),'LeftLeg',.6,1.1],['khuyu 60',el(60),'LeftForeArm',2.4,.9],['khuyu 100',el(100),'LeftForeArm',2.4,.9],['khuyu 140',el(140),'LeftForeArm',2.4,.9],['khuyu 140 trong',el(140),'LeftForeArm',.9,.9],
['co chan gap 30',()=>quay('LeftFoot',ax,-30),'LeftFoot',M,.8],['co chan duoi 45',()=>quay('LeftFoot',ax,45),'LeftFoot',M,.8],['co chan xuong',kg,'LeftFoot',M,.8,1],['thuc chuoi',fr('kd_thuc_chuoi',.2),'RightForeArm',-1.6,1],['ngoi khoanh',fr('toa_cong',2),'Hips',0,1.5],['ngoi bay',fr('tp_ngoi_bay',.7),'Hips',-.4,1.8],['hup',fr('kn_hup',.25),'Hips',-1.2,2.2],['da vong',fr('q_da_vong',.35),'Hips',-.3,2.2],
['hong gap 100',hg(100),'LeftUpLeg',1,1.8],['hong dang 50',()=>quay('LeftUpLeg',az,50),'Hips',0,1.8],['chan ra sau 40',hg(-40),'LeftUpLeg',2.2,1.8],['duoi hang',()=>{hg(90)();quay('RightUpLeg',ax,-90)},'Hips',.5,1.6,0,-.1],['chay',fr('chay_kiem',.6),'Hips',-1.2,3],['quy',fr('quy_tho',1.5),'Hips',-1.2,2.2],['xoac',fr('cn_xoac_quet',.4),'Hips',-1.2,2.6],['dung',kg,'Hips',.5,4]],8);
cha.add(n.g);R.dispose();return{anh,so:{txt:out.join('\n'),J:Object.fromEntries(Object.entries(J).map(([k,v])=>[k,v.toArray()]))}};
