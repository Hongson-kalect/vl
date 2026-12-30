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
const VV={khuyu150:{},goi150:{},hong130:{},chan_lech45:{},khuyu_nguoc:{},co_tay80:{}};const them=(k,id,v)=>{VV[k][id]=Math.max(VV[k][id]||0,v|0)};let tg=0;
for(const id of m2.DON_NOI){const L=m2.dai2(id,AI);for(let t=0;t<=L;t+=.05){tg++;n.giai(m2.khung2(id,n,t));n.g.updateMatrixWorld(true);const up=o('Neck').sub(o('Hips')).normalize();for(const s of ['Left','Right']){const a=o(s+'Arm'),e=o(s+'ForeArm'),w=o(s+'Hand'),h=o(s+'UpLeg'),kk=o(s+'Leg'),c=o(s+'Foot'),m=o(s+'ToeBase'),md=o(s+'HandMiddle1');
const g=e.clone().sub(a).angleTo(w.clone().sub(e))*57.3;if(g>150)them('khuyu150',id,g);const u=kk.clone().sub(h).normalize(),v=c.clone().sub(kk).normalize(),gg=u.angleTo(v)*57.3;if(gg>150)them('goi150',id,gg);const hh=180-u.angleTo(up)*57.3;if(hh>130)them('hong130',id,hh);
if(gg>25){const truc=u.clone().cross(v).normalize(),mz=m.clone().sub(c);mz.addScaledVector(v,-mz.dot(v));if(mz.length()>.03){const l=Math.abs(Math.asin(Math.max(-1,Math.min(1,mz.normalize().dot(truc))))*57.3);if(l>45)them('chan_lech45',id,l)}}
const ct=w.clone().sub(e).angleTo(md.sub(w))*57.3;if(ct>80)them('co_tay80',id,ct)}}}
for(const k in VV){const l=Object.entries(VV[k]).sort((a,b)=>b[1]-a[1]);out.push(k+': '+l.length+' dong tac: '+l.slice(0,14).map(e=>e.join(' ')).join(', '))}
return{anh:{},so:{txt:out.join("\n")}};