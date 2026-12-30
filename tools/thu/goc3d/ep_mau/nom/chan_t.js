const T=THREE_,ng=await import('./goc_nga.js');await BANG([['kd_giua',0,.01,-1.1,AI]],2).catch(()=>BANG([['kd_dam_giua',0,.01,-1.1,AI]],2));const n=NVX(AI),B=n.B,w=b=>new T.Vector3().setFromMatrixPosition(B[b].matrixWorld);
const D=ng.DUNG,LZ=-.355;
let QN=null;const dung=o=>{if(o.ny!==undefined&&o.ny-(o.dw??0)>66)o={...o,dw:o.ny-66};const C=ng.lapKenh([[0,{...D,lz:LZ,...o}]]);const r=ng.khungKenh(C,0,1);r.guong=false;QN=r.qn.clone();return r};
n.g.position.set(0,0,0);n.g.quaternion.identity();
const dat=o=>{n.giai(dung(o));n.g.updateMatrixWorld(true);n.kiem.updateMatrixWorld(true)};
dat({});const s=w('LeftUpLeg').distanceTo(w('LeftLeg'))+w('LeftLeg').distanceTo(w('LeftFoot'));
// mui kiem: dinh xa tay nhat
let mui=null,xa=0;{const h=w('RightHand');n.kiem.traverse(m=>{if(m.isMesh&&m.geometry){const g=m.geometry.attributes.position;for(let i=0;i<g.count;i+=1){const p=new T.Vector3().fromBufferAttribute(g,i).applyMatrix4(m.matrixWorld),d=p.distanceTo(h);if(d>xa){xa=d;mui=n.kiem.worldToLocal(p.clone())}}}})}
const ank=w('LeftFoot').y/s,L0=xa/s;
const px=([x,y])=>[(x-142)/116+LZ,(266-y)/106];
const J=()=>{const q=b=>{const p=w(b).divideScalar(s);return[p.z,p.y]},m=mui.clone().applyMatrix4(n.kiem.matrixWorld).divideScalar(s);return{h:q('Hips'),c:q('Neck'),d:q('Head'),tk:q('RightHand'),mu:[m.z,m.y],tt:q('LeftHand'),gt:q('RightLeg'),gs:q('LeftLeg')}};
dat({});const J0=J(),bien={y:[.4,1.05],z:[-.5,1.2],hp:[-8,22],np:[-5,42],dp:[-15,25],nr:[-10,10],u:[-120,230],v:[-190,250],ux:[-1.3,1.3],vx:[-1.3,1.3],goc:[-40,120],b:[-60,230],f:[-90,240],bx:[-.3,1.3],fx:[-.9,1.2]};
const buoc0={la:15,ra:10,y:.05,z:.05,hp:5,np:8,dp:6,nr:5,u:20,v:20,ux:.2,vx:.2,goc:12,b:20,f:20,bx:.2,fx:.2};

// ---- gioi han khop co the (do, tinh trong khung nguc). Tra tong phat + bang so do
const GH={gapKhuyu:[5,142],xoayVai:[-85,60],bapQuaNguc:.55,bapRaSau:.55,lung:45,co:68,coTay:[-5,115],than:[.24,.21],dui:.17};
const vuot=(x,a,b)=>x<a?a-x:x>b?x-b:0,gocD=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a.dot(b))))*57.3;
const khop=(o,ghi)=>{let e=0;const iq=QN.clone().invert(),hg=w('Hips'),ng=w('Neck');
  const diem=[];
  for(const [S,sg] of [['Right',-1],['Left',1]]){const a=w(S+'Arm'),b=w(S+'ForeArm'),c=w(S+'Hand'),U=b.clone().sub(a).normalize().applyQuaternion(iq),Vv=c.clone().sub(b).normalize().applyQuaternion(iq);
    const gap=gocD(U,Vv),ra=sg*U.x,tr=U.z;const R=new T.Vector3(0,0,1).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),U)),f=Vv.clone().addScaledVector(U,-Vv.dot(U)).normalize(),trong=new T.Vector3().crossVectors(U,R).multiplyScalar(-sg);
    // xoay trong duong: cang tay huong vao bung khi bap tha xuong
    const vao=new T.Vector3(-sg,0,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),U));const xv=Math.atan2(f.dot(vao),f.dot(R))*57.3;
    e+=((vuot(gap,...GH.gapKhuyu)/57.3)**2)*2+((vuot(xv,...GH.xoayVai)/57.3)**2)*.8*Math.sin(gap/57.3)**2;
    e+=vuot(-ra,-9,GH.bapQuaNguc)**2*1.5+vuot(-tr,-9,GH.bapRaSau)**2*1.5;
    if(ghi)ghi[S]={gap:Math.round(gap),xoay:Math.round(xv),ngang:+ra.toFixed(2),truoc:+tr.toFixed(2)};
    for(const k of [0,.25,.5,.75,1])diem.push([b.clone().lerp(c,k),k?1:.6]);}
  const m=mui.clone().applyMatrix4(n.kiem.matrixWorld),t=w('RightHand');for(const k of [.12,.25,.4,.55,.7,.85])diem.push([t.clone().lerp(m,k),1]);
  let sau=0;for(const [p,he] of diem){const ax=ng.clone().sub(hg),h=Math.max(-.12,Math.min(.92,p.clone().sub(hg).dot(ax)/ax.lengthSq())),q=p.clone().sub(hg.clone().addScaledVector(ax,h)).applyQuaternion(iq).divideScalar(s);const y=q.y;if(Math.abs(y)>.08)continue;const r=Math.hypot(q.x/GH.than[0],q.z/GH.than[1]);if(r<1){e+=(1-r)**2*4*he;sau=Math.max(sau,1-r)}}
  for(const [S,F] of [['LeftUpLeg','LeftLeg'],['RightUpLeg','RightLeg'],['LeftLeg','LeftFoot'],['RightLeg','RightFoot']]){const a=w(S),b=w(F),ax=b.clone().sub(a);for(const [p] of diem){const h=Math.max(0,Math.min(1.05,p.clone().sub(a).dot(ax)/ax.lengthSq())),r=p.distanceTo(a.clone().addScaledVector(ax,h))/s/(S.length>9?GH.dui:.11);if(r<1)e+=(1-r)**2*2.5}}
  e+=((vuot(o.goc,...GH.coTay)/57.3)**2)*.5;if(ghi){ghi.xuyen=+sau.toFixed(2);ghi.lung=Math.round(o.ny-o.hy);ghi.co=Math.round(o.ny-o.dw)}
  return e};
const m2=await import('./goc_2d.js'),P={};let gan=[9,0];const kc=(p,q,a,b)=>{let m=9;for(let i=0;i<=30;i++){const x=p.clone().lerp(q,i/30),c=new T.Line3(a,b).closestPointToPoint(x,true,new T.Vector3());m=Math.min(m,c.distanceTo(x))}return m};const N=Math.floor(m2.dai2('kd_cheo_xuong',AI)*60);
let mu2=null,xa2=0;for(let i=0;i<=N;i++){const r=m2.khung2('kd_cheo_xuong',n,i/60);r.guong=false;n.giai(r);n.g.updateMatrixWorld(true);n.kiem.updateMatrixWorld(true);if(!mu2){const h=w('RightHand');n.kiem.traverse(m=>{if(m.isMesh){const g=m.geometry.attributes.position;for(let j=0;j<g.count;j++){const p=new T.Vector3().fromBufferAttribute(g,j).applyMatrix4(m.matrixWorld),d=p.distanceTo(h);if(d>xa2){xa2=d;mu2=n.kiem.worldToLocal(p.clone())}}}})}
const u=mu2.clone().applyMatrix4(n.kiem.matrixWorld),h=w('RightHand');for(const [a,b] of [['RightUpLeg','RightLeg'],['RightLeg','RightFoot'],['LeftUpLeg','LeftLeg'],['LeftLeg','LeftFoot']]){const c=kc(h,u,w(a),w(b));if(i/60>.28&&i/60<.9&&c<gan[0])gan=[+c.toFixed(3),+(i/60).toFixed(2),a]}for(const [k,p] of [['tayPhai',h],['khuyuPhai',w('RightForeArm')],['mui',u],['tayTrai',w('LeftHand')],['khuyuTrai',w('LeftForeArm')],['co',w('Neck')],['hong',w('Hips')],['goiP',w('RightLeg')]])(P[k]=P[k]||[]).push(p)}
const TT=P.tayTrai.map((p,i)=>i>38?(i/60).toFixed(2)+':'+[p.x,p.y,p.z].map(v=>(v*100).toFixed(0)).join(',')+(i&&i<P.tayTrai.length-1?' a'+Math.round(P.tayTrai[i-1].clone().add(P.tayTrai[i+1]).addScaledVector(p,-2).length()*3600):''):'').filter(Boolean).join(' | ');const g={};for(const k in P)g[k]=P[k].slice(1,-1).map((p,i)=>[Math.round(P[k][i].clone().add(P[k][i+2]).addScaledVector(p,-2).length()*3600),+((i+1)/60).toFixed(2)]).sort((a,b)=>b[0]-a[0]).slice(0,4).map(x=>x.join('@')).join(' ');
return{anh:{},so:{txt:TT+'\nkiem gan chan nhat m '+gan+' | mui thap nhat '+Math.min(...P.mui.map(p=>p.y)).toFixed(2)+'\n'+Object.entries(g).map(x=>x.join(': ')).join('\n')}};