const T=THREE_,ng=await import('./goc_nga.js');await BANG([['kd_giua',0,.01,-1.1,AI]],2).catch(()=>BANG([['kd_dam_giua',0,.01,-1.1,AI]],2));const n=NVX(AI),B=n.B,w=b=>new T.Vector3().setFromMatrixPosition(B[b].matrixWorld);
const D=ng.DUNG,LZ=-.355;
const dung=o=>{const C=ng.lapKenh([[0,{...D,lz:LZ,...o}]]);const r=ng.khungKenh(C,0,1);r.guong=false;return r};
n.g.position.set(0,0,0);n.g.quaternion.identity();
const dat=o=>{n.giai(dung(o));n.g.updateMatrixWorld(true);n.kiem.updateMatrixWorld(true)};
dat({});const s=w('LeftUpLeg').distanceTo(w('LeftLeg'))+w('LeftLeg').distanceTo(w('LeftFoot'));
// mui kiem: dinh xa tay nhat
let mui=null,xa=0;{const h=w('RightHand');n.kiem.traverse(m=>{if(m.isMesh&&m.geometry){const g=m.geometry.attributes.position;for(let i=0;i<g.count;i+=1){const p=new T.Vector3().fromBufferAttribute(g,i).applyMatrix4(m.matrixWorld),d=p.distanceTo(h);if(d>xa){xa=d;mui=n.kiem.worldToLocal(p.clone())}}}})}
const ank=w('LeftFoot').y/s,L0=xa/s;
const px=([x,y])=>[(x-142)/116+LZ,(266-y)/116];
const J=()=>{const q=b=>{const p=w(b).divideScalar(s);return[p.z,p.y]},m=mui.clone().applyMatrix4(n.kiem.matrixWorld).divideScalar(s);return{h:q('Hips'),c:q('Neck'),d:q('Head'),tk:q('RightHand'),mu:[m.z,m.y],tt:q('LeftHand'),gt:q('RightLeg'),gs:q('LeftLeg')}};
dat({});const J0=J(),bien={y:[.4,1.05],z:[-.5,1.2],hp:[-12,25],np:[-5,75],dp:[-15,25],nr:[-10,10],u:[-120,230],v:[-190,250],ux:[-1.3,1.3],vx:[-1.3,1.3],goc:[-40,120],b:[-60,230],f:[-90,240],bx:[-.3,1.3],fx:[-.9,1.2]};
const buoc0={la:15,ra:10,y:.05,z:.05,hp:5,np:8,dp:6,nr:5,u:20,v:20,ux:.2,vx:.2,goc:12,b:20,f:20,bx:.2,fx:.2};
const out=[];let truoc=null;
for(const [t,h,c,d,tk,mu,tt,gt,gs,co,doan] of M){
  const P={h:px(h),c:px(c),d:px(d),tk:px(tk),mu:px(mu),tt:px(tt),gt:px(gt),gs:px(gs)};
  const E0={.267:[184,163],.3:[171,137],.35:[157,133],.4:[156,131],.45:[176,134],.5:[176,136],.567:[177,140],.7:[172,146]}[t],ET=E0&&px(E0);const mk=Math.hypot(mu[0]-tk[0],mu[1]-tk[1])/116/1.14,ang=Math.atan2(P.mu[1]-P.tk[1],P.mu[0]-P.tk[0]);
  const gia=o=>{dat(o);const j=J();let e=0;const k=(a,b,w)=>{e+=w*((a[0]-b[0])**2+(a[1]-b[1])**2)};k(j.h,P.h,3);k(j.c,P.c,3);k(j.d,P.d,.5);k(j.tk,P.tk,6);k(j.tt,P.tt,2);if(ET){const p=w('LeftForeArm').divideScalar(s);k([p.z,p.y],ET,1.2)}k(j.gt,P.gt,1.2);k(j.gs,P.gs,1.2);
    const vx=(j.mu[0]-j.tk[0])/L0,vy=(j.mu[1]-j.tk[1])/L0,l=Math.min(1,mk);k([vx,vy],[Math.cos(ang)*l,Math.sin(ang)*l],1.6);
    for(const q of ['ux','vx','bx','fx'])e+=.012*(o[q]-doan[q])**2;e+=.00002*((o.hp-(o.np-4)*.4)**2)+.00004*o.nr**2+.00001*(o.dp-o.np*.3)**2+.000006*(o.goc-doan.goc)**2;
    if(truoc)e+=.000002*((o.u-truoc.u)**2+(o.v-truoc.v)**2+(o.b-truoc.b)**2+(o.f-truoc.f)**2)+.00001*((o.np-truoc.np)**2+(o.hp-truoc.hp)**2+(o.nr-truoc.nr)**2+(o.dp-truoc.dp)**2)+.003*((o.ux-truoc.ux)**2+(o.vx-truoc.vx)**2+(o.bx-truoc.bx)**2+(o.fx-truoc.fx)**2);return e};
  let tot=null;
  for(const kd of [0,1,2]){let o={...co,y:.7,z:px(h)[0],hp:8,np:20,dp:5,nr:0,la:t<.12?70:t<.85?98:75,ra:t<.12?-4:t<.85?6:0,...doan};if(kd===1&&truoc)for(const q in bien)o[q]=truoc[q];if(kd===2){o.u+=25;o.v-=25;o.b-=25}
    let e=gia(o),st={...buoc0};for(let v=0;v<34;v++){for(const q in bien){let an=0;for(const sg of [1,-1]){const o2={...o,[q]:Math.max(bien[q][0],Math.min(bien[q][1],o[q]+sg*st[q]))},e2=gia(o2);if(e2<e-1e-9){o=o2;e=e2;an=1;break}}st[q]*=an?1.25:.62}}
    if(!tot||e<tot.e)tot={e,o}}
  truoc=tot.o;dat(tot.o);const j=J(),sai={};for(const q in P)if(q!=='mu')sai[q]=Math.round(100*Math.hypot(j[q][0]-P[q][0],j[q][1]-P[q][1]));sai.kiem=Math.round(((Math.atan2(j.mu[1]-j.tk[1],j.mu[0]-j.tk[0])-ang)*57.3+540)%360-180);
  out.push({t,o:Object.fromEntries(Object.entries(tot.o).map(([k,v])=>[k,+v.toFixed(Math.abs(v)<3&&!['hp','np','dp','nr','u','v','goc','b','f','la','ra'].includes(k)?3:0)])),sai});
}
const mod={khungCan:(id,_,t)=>dung(out[t].o)};
await CHUP(out.map((x,i)=>[['x',mod],i,0,AI]),4,470,433,(cam)=>{cam.fov=9;cam.position.set(20*s,1.05*s,.42*s);cam.lookAt(0,1.05*s,.42*s);cam.fov=2*Math.atan(1.24/20)*57.3;cam.updateProjectionMatrix()});
const anh={fit:document.querySelector('canvas').toDataURL('image/jpeg',.9)};
const sc=n.g.parent,an=[];sc.children.forEach(c=>{if(c!==n.g&&c!==n.kiem&&!c.isLight&&c.visible&&(c.geometry)){an.push(c);c.visible=false}});const nen=sc.background;sc.background=new T.Color(0xff00ff);await CHUP(out.map((x,i)=>[['x',mod],i,0,AI]),4,470,433,(cam)=>{cam.position.set(20*s,1.05*s,.42*s);cam.lookAt(0,1.05*s,.42*s);cam.fov=2*Math.atan(1.24/20)*57.3;cam.updateProjectionMatrix()});anh.bong=document.querySelector('canvas').toDataURL('image/jpeg',.95);an.forEach(c=>c.visible=true);sc.background=nen;
return{anh,so:{txt:'s '+s.toFixed(3)+' ank '+ank.toFixed(3)+' kiem '+L0.toFixed(2)+' J0 '+JSON.stringify(J0)+'\n'+out.map(x=>x.t+' '+JSON.stringify(x.sai)).join('\n'),out}};
