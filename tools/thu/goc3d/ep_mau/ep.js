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
const out=[];let truoc=null;
for(const [t,h,c,d,tk,mu,tt,gt,gs,co,doan] of M){
  const don=t<.12?0:t<.18?-.02:t<.22?.02:t<.27?.08:t<.32?.14:t<.75?.17:t<.83?.09:.03,nhun={.35:-.01,.4:-.035,.45:-.03,.5:-.01}[t]||0,cong=(p,dz,dy)=>[p[0]+dz,p[1]+dy];const P={h:cong(px(h),don,.10+nhun),c:cong(px(c),don,nhun),d:cong(px(d),don,nhun),tk:cong(px(tk),don,0),mu:cong(px(mu),don,0),tt:cong(px(tt),don,0),gt:px(gt),gs:px(gs)};
  const E0={.25:[184,163],.3:[171,137],.35:[157,133],.4:[156,131],.45:[176,134],.5:[176,136],.567:[177,140],.7:[172,146]}[t],ET=E0&&cong(px(E0),don,0);const mk=Math.hypot(mu[0]-tk[0],mu[1]-tk[1])/116/1.14,ang=Math.atan2(P.mu[1]-P.tk[1],P.mu[0]-P.tk[0]);
  const gia=o=>{dat(o);const j=J();let e=0;const k=(a,b,w)=>{e+=w*((a[0]-b[0])**2+(a[1]-b[1])**2)};k(j.h,P.h,6);k(j.c,P.c,3);k(j.d,P.d,.5);k(j.tk,P.tk,t>.48&&t<.75?2:6);k(j.tt,P.tt,2);if(ET){const p=w('LeftForeArm').divideScalar(s);k([p.z,p.y],ET,1.2)}k(j.gt,P.gt,.4);k(j.gs,P.gs,.4);
    const vx=(j.mu[0]-j.tk[0])/L0,vy=(j.mu[1]-j.tk[1])/L0,l=Math.min(1,mk);k([vx,vy],[Math.cos(ang)*l,Math.sin(ang)*l],1.6);
    for(const q of ['ux','vx','bx','fx'])e+=(t>.42&&t<.75?.06:.015)*(o[q]-doan[q])**2;e+=.00002*((o.hp-(o.np-4)*.4)**2)+.00004*o.nr**2+.00001*(o.dp-o.np*.3)**2+.000006*(o.goc-doan.goc)**2;
    e+=khop(o);if(truoc)e+=.000002*((o.u-truoc.u)**2+(o.v-truoc.v)**2+(o.b-truoc.b)**2+(o.f-truoc.f)**2)+.00001*((o.np-truoc.np)**2+(o.hp-truoc.hp)**2+(o.nr-truoc.nr)**2+(o.dp-truoc.dp)**2)+.008*((o.ux-truoc.ux)**2+(o.vx-truoc.vx)**2+(o.bx-truoc.bx)**2+(o.fx-truoc.fx)**2);return e};
  let tot=null;
  for(const kd of [0,1,2,3]){let o={...co,y:.7,z:px(h)[0],hp:8,np:20,dp:5,nr:0,nt:.8,la:t<.12?70:t<.85?98:75,ra:t<.12?-4:t<.85?6:0,...doan};if(kd===1&&truoc)for(const q in bien)o[q]=truoc[q];if(kd===3){o.ux=(o.ux||0)+.5;o.vx-=.3;o.bx+=.4}if(kd===2){o.u+=25;o.v-=25;o.b-=25}
    let e=gia(o),st={...buoc0};for(let v=0;v<34;v++){for(const q in bien){let an=0;for(const sg of [1,-1]){const o2={...o,[q]:Math.max(bien[q][0],Math.min(bien[q][1],o[q]+sg*st[q]))},e2=gia(o2);if(e2<e-1e-9){o=o2;e=e2;an=1;break}}st[q]*=an?1.25:.62}}
    if(!tot||e<tot.e)tot={e,o}}
  truoc=tot.o;dat(tot.o);const j=J(),sai={},kh={};khop(tot.o,kh);for(const q in P)if(q!=='mu')sai[q]=Math.round(100*Math.hypot(j[q][0]-P[q][0],j[q][1]-P[q][1]));sai.kiem=Math.round(((Math.atan2(j.mu[1]-j.tk[1],j.mu[0]-j.tk[0])-ang)*57.3+540)%360-180);
  out.push({kh,t,o:Object.fromEntries(Object.entries(tot.o).map(([k,v])=>[k,+v.toFixed(Math.abs(v)<3&&!['hp','np','dp','nr','u','v','goc','b','f','la','ra'].includes(k)?3:0)])),sai});
}
const mod={khungCan:(id,_,t)=>dung(out[t].o)};
await CHUP(out.map((x,i)=>[['x',mod],i,0,AI]),4,470,433,(cam)=>{cam.fov=9;cam.position.set(20*s,1.05*s,.42*s);cam.lookAt(0,1.05*s,.42*s);cam.fov=2*Math.atan(1.24/20)*57.3;cam.updateProjectionMatrix()});
const anh={fit:document.querySelector('canvas').toDataURL('image/jpeg',.9)};
{const ds=[];for(const m of [0,1])out.forEach((x,i)=>{ds.push([['x',mod],i,m,AI])});await CHUP(ds,13,200,290,(cam,_,m)=>{const g=m?-2.2:1.0;cam.position.set(Math.sin(g)*9,1.35,.12+Math.cos(g)*9);cam.lookAt(0,.98,.12);cam.fov=11.5;cam.updateProjectionMatrix()});anh.can=document.querySelector('canvas').toDataURL('image/jpeg',.9)}const sc=n.g.parent,an=[];sc.children.forEach(c=>{if(c!==n.g&&c!==n.kiem&&!c.isLight&&c.visible&&(c.geometry)){an.push(c);c.visible=false}});const nen=sc.background;sc.background=new T.Color(0xff00ff);await CHUP(out.map((x,i)=>[['x',mod],i,0,AI]),4,470,433,(cam)=>{cam.position.set(20*s,1.05*s,.42*s);cam.lookAt(0,1.05*s,.42*s);cam.fov=2*Math.atan(1.24/20)*57.3;cam.updateProjectionMatrix()});anh.bong=document.querySelector('canvas').toDataURL('image/jpeg',.95);an.forEach(c=>c.visible=true);sc.background=nen;
return{anh,so:{txt:'s '+s.toFixed(3)+' ank '+ank.toFixed(3)+' kiem '+L0.toFixed(2)+' J0 '+JSON.stringify(J0)+'\n'+out.map(x=>x.t+' '+JSON.stringify(x.sai)+' '+JSON.stringify(x.kh)).join('\n'),out}};
