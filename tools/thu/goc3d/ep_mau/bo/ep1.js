// Ep nhan vat trung hinh nom tung khung 60 hinh/giay. Moi khung: than -> tay kiem -> tay phu. Co chan xoan cang tay, chan xuong quay nhanh.
const T=THREE_,ng=await import('./goc_nga.js');await BANG([['kd_dam_giua',0,.01,-1.1,AI]],2);const n=NVX(AI),B=n.B,w=b=>new T.Vector3().setFromMatrixPosition(B[b].matrixWorld),D=ng.DUNG;
let QN=null;const dung=o=>{const r=ng.khungKenh(ng.lapKenh([[0,o]]),0,1);r.guong=false;QN=r.qn.clone();return r};n.g.position.set(0,0,0);n.g.quaternion.identity();
const dat=o=>{n.giai(dung(o));n.g.updateMatrixWorld(true);n.kiem.updateMatrixWorld(true)};dat(D);const s=w('LeftUpLeg').distanceTo(w('LeftLeg'))+w('LeftLeg').distanceTo(w('LeftFoot'));
let mui=null,xa=0;{const h=w('RightHand');n.kiem.traverse(m=>{if(m.isMesh&&m.geometry){const g=m.geometry.attributes.position;for(let i=0;i<g.count;i+=1){const p=new T.Vector3().fromBufferAttribute(g,i).applyMatrix4(m.matrixWorld),d=p.distanceTo(h);if(d>xa){xa=d;mui=n.kiem.worldToLocal(p.clone())}}}})}
const ank=w("LeftFoot").y/s;
// ---- gioi han khop co the (do, tinh trong khung nguc). Tra tong phat + bang so do
const GH={gapKhuyu:[5,142],xoayVai:[-80,75],xoayVai2:[-50,75],bapQuaNguc:.8,bapRaSau:.85,lung:64,co:74,coTay:[-15,115],than:[.24,.21],dui:.17};
const vuot=(x,a,b)=>x<a?a-x:x>b?x-b:0,gocD=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a.dot(b))))*57.3;
const khop=(o,ghi)=>{let e=0;const iq=QN.clone().invert(),hg=w('Hips'),ng=w('Neck');
  const diem=[];
  for(const [S,sg] of [['Right',-1],['Left',1]]){const a=w(S+'Arm'),b=w(S+'ForeArm'),c=w(S+'Hand'),U=b.clone().sub(a).normalize().applyQuaternion(iq),Vv=c.clone().sub(b).normalize().applyQuaternion(iq);
    const gap=gocD(U,Vv),ra=sg*U.x,tr=U.z;const R=new T.Vector3(0,0,1).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),U)),f=Vv.clone().addScaledVector(U,-Vv.dot(U)).normalize(),trong=new T.Vector3().crossVectors(U,R).multiplyScalar(-sg);
    // xoay trong duong: cang tay huong vao bung khi bap tha xuong
    const vao=new T.Vector3(-sg,0,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),U));const xv=Math.atan2(f.dot(vao),f.dot(R))*57.3;
    e+=((vuot(gap,...GH.gapKhuyu)/57.3)**2)*2+((vuot(xv,...(sg>0?GH.xoayVai2:GH.xoayVai))/57.3)**2)*4*Math.max(.4,Math.sin(gap/57.3)**2);
    e+=vuot(-ra,-9,GH.bapQuaNguc)**2*1.5+vuot(-tr,-9,GH.bapRaSau)**2*1.5;
    if(ghi)ghi[S]={gap:Math.round(gap),xoay:Math.round(xv),ngang:+ra.toFixed(2),truoc:+tr.toFixed(2)};
    for(const k of [0,.25,.5,.75,1])diem.push([b.clone().lerp(c,k),k?1:.6]);}
  const m=mui.clone().applyMatrix4(n.kiem.matrixWorld),t=w('RightHand');for(const k of [.12,.25,.4,.55,.7,.85])diem.push([t.clone().lerp(m,k),1]);
  let sau=0;for(const [p,he] of diem){const ax=ng.clone().sub(hg),h=Math.max(-.12,Math.min(.92,p.clone().sub(hg).dot(ax)/ax.lengthSq())),q=p.clone().sub(hg.clone().addScaledVector(ax,h)).applyQuaternion(iq).divideScalar(s);const y=q.y;if(Math.abs(y)>.08)continue;const r=Math.hypot(q.x/GH.than[0],q.z/GH.than[1]);if(r<1){e+=(1-r)**2*4*he;sau=Math.max(sau,1-r)}}
  for(const [S,F] of [['LeftUpLeg','LeftLeg'],['RightUpLeg','RightLeg'],['LeftLeg','LeftFoot'],['RightLeg','RightFoot']]){const a=w(S),b=w(F),ax=b.clone().sub(a);for(const [p] of diem){const h=Math.max(0,Math.min(1.05,p.clone().sub(a).dot(ax)/ax.lengthSq())),r=p.distanceTo(a.clone().addScaledVector(ax,h))/s/(S.length>9?GH.dui:.11);if(r<1)e+=(1-r)**2*2.5}}
  e+=((vuot(o.goc,...GH.coTay)/57.3)**2)*.5;if(ghi){ghi.xuyen=+sau.toFixed(2);ghi.lung=Math.round(o.ny-o.hy);ghi.co=Math.round(o.ny-o.dw)}
  return e};


const V=a=>new T.Vector3(...a),hg=(a,b)=>w(b).sub(w(a)).normalize(),qx=b=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(B[b].matrixWorld)),em=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const giua=()=>w('LeftUpLeg').add(w('RightUpLeg')).multiplyScalar(.5),dm=()=>mui.clone().applyMatrix4(n.kiem.matrixWorld);
const DOC=()=>{const P=giua(),h=w('RightHand'),t=w('LeftHand');return{P:P.clone().divideScalar(s),hong:hg('LeftUpLeg','RightUpLeg'),vai:hg('LeftArm','RightArm'),lung:w('Neck').sub(P).normalize(),b1:hg('RightArm','RightForeArm'),c1:hg('RightForeArm','RightHand'),b2:hg('LeftArm','LeftForeArm'),c2:hg('LeftForeArm','LeftHand'),k:dm().sub(h).normalize(),tk:h.sub(P).divideScalar(s),tt:t.sub(P).divideScalar(s)}};
const DD=DOC(),M=NOM.M,N=NOM.k.length;
const dich=j=>{const h=(a,b)=>V(j[b]).sub(V(j[a])).normalize(),P=V(j.hong);return{P,hong:h('ht','hp'),vai:h('vt','vp'),lung:h('hong','co'),b1:h('vp','kp'),c1:h('kp','cp'),b2:h('vt','kt'),c2:h('kt','ct'),k:h('tp','mui'),tk:V(j.cp).sub(P),tt:V(j.ct).sub(P)}};
// thu ve cham hon mau mot chut: doan sau M.cham_thu gian ra
const giay=i=>{const t=i/60,a=M.thu_tu??9,g=M.thu_gian??1;return t<=a?t:a+(t-a)*g},lay=t=>{const x=Math.min(N-1,t*60),a=Math.floor(x),b=Math.min(N-1,a+1),f=x-a,A=NOM.k[a],C=NOM.k[b];return{J:Object.fromEntries(Object.keys(A.J).map(k=>[k,A.J[k].map((v,j)=>v+(C.J[k][j]-v)*f)])),ng:A.ng+(C.ng-A.ng)*f,hg:A.hg+(C.hg-A.hg)*f,...Object.fromEntries(['dau','la','ra'].map(c=>[c,A[c]+(C[c]-A[c])*f]))}};
const TT=M.T2??M.T,NN=Math.round(TT*60),ve0=M.ve_tu??TT-.27;
const BI={y:[.35,1.05],z:[-.5,1.4],hp:[-8,34],np:[-5,74],dp:[-20,30],nr:[-28,28],ny:[-100,100],hy:[-45,60],u:[-900,900],v:[-900,900],ux:[-1.3,1.3],vx:[-1.3,1.3],goc:[2,115],ph:[-1,1],pn:[-1.5,1.5],b:[-900,900],f:[-900,900],bx:[-1.3,1.3],fx:[-1.3,1.3]};
Object.assign(BI,M.bi);const BU={y:.03,z:.03,hp:4,np:6,dp:5,nr:5,ny:6,hy:5,u:14,v:14,ux:.15,vx:.15,goc:10,ph:.3,pn:.3,b:14,f:14,bx:.15,fx:.15};
const WM={y:.5,z:.5,hp:3e-5,np:3e-5,dp:3e-5,nr:3e-5,ny:1e-5,hy:1e-5,u:3e-6,v:3e-6,ux:.01,vx:.01,goc:4e-6,ph:.004,pn:.002,b:4e-6,f:4e-6,bx:.012,fx:.012};
const NH={than:['y','z','hp','np','dp','nr','ny','hy'],tk:['u','v','ux','vx','goc','ph','pn'],tp:['b','f','bx','fx']};
const tim=(o,cs,gia,dau,V0)=>{let tot=null;for(const them of dau){let q={...o};for(const c in them)q[c]=Math.max(BI[c][0],Math.min(BI[c][1],q[c]+them[c]));let e=gia(q);const st={...BU};for(let v=0;v<V0;v++)for(const c of cs){let an=0;for(const sg of [1,-1]){const q2={...q,[c]:Math.max(BI[c][0],Math.min(BI[c][1],q[c]+sg*st[c]))},e2=gia(q2);if(e2<e-1e-9){q=q2;e=e2;an=1;break}}st[c]*=an?1.25:.62}if(!tot||e<tot.e)tot={e,o:q}}return tot};
const CH=[['RightUpLeg','RightLeg'],['RightLeg','RightFoot'],['LeftUpLeg','LeftLeg'],['LeftLeg','LeftFoot']],out=[];let tr={...D},tr2=null,Q0=null,vt=null,H1=null,H2=null;
const PH=typeof PHAN==='undefined'?'than':PHAN,TR=typeof TRUOC==='undefined'?null:TRUOC;
for(let i=1;i<NN;i++){const t=i/60,k=lay(giay(i)),q=dich(k.J),va=1-em(t/(M.vao_mau??.13)),ve=em((t-ve0)/(TT-ve0)),vm=Math.max(va,ve);
  const cu=t>TT/2?M.vong||{}:{},DV=c=>D[c]+(cu[c]||0);for(const c in q)q[c].lerp(c==='P'?DD.P.clone().add(new T.Vector3(0,0,cu.z||0)):DD[c],vm);const mix=(a,b)=>a+(b-a)*vm,nh=Math.max(0,k.J.at[1]-.10);
  let o={...tr,...(M.vong?{rx:mix(k.J.ap[0],D.rx),lx:mix(k.J.at[0],D.lx),qg:mix(k.hg,DV('qg'))}:{}),rz:mix(k.J.ap[2],DV('rz')),ry:mix(Math.max(0,k.J.ap[1]-.10),0),lz:M.bx?mix(k.J.at[2],DV('lz')):D.lz,ly:M.bx?mix(nh,0):0,lp:mix(nh*(M.nhon??380),0),la:mix(k.la,DV('la')),ra:mix(k.ra,DV('ra')),nt:mix(.8,D.nt)};
  const muot=(p,cs)=>{let e=0;for(const c of cs){const du=tr2?2*tr[c]-tr2[c]:tr[c],m=.55*tr[c]+.45*du;e+=WM[c]*(p[c]-m)**2}return e},cd=(p,ng_)=>({...p,dw:Math.max(ng_-62,Math.min(ng_+62,M.vong?mix(k.dau-k.hg,D.dw):mix(k.dau,D.dw)))});
  // khop hang va eo trong tam that: gap toi 118, duoi toi 28, khep toi 12, van eo toi 46 do
  const HANG=()=>{const iq=n.B.Hips.getWorldQuaternion(new T.Quaternion()).multiply(n.R0.Hips.clone().invert()).invert();return['Left','Right'].map(S=>{const d=w(S+'Leg').sub(w(S+'UpLeg')).normalize().applyQuaternion(iq);return[Math.atan2(d.z,Math.hypot(d.y,d.x)*(d.y>0?-1:1))*57.3,Math.asin(Math.max(-1,Math.min(1,d.x*(S==='Left'?1:-1))))*57.3]})};
  const phHang=p=>{let e=0;for(const [g,d] of HANG())e+=vuot(g,-28,118)**2+vuot(d,-12,60)**2;return 3*(e+vuot(p.ny-p.hy,-46,46)**2)/57.3**2};
  const g1=p=>{dat(cd(p,p.ny));const P=giua(),x=P.clone().divideScalar(s);let e=phHang(p)+6*x.distanceToSquared(q.P)-6*(x.x-q.P.x)**2+.5*hg('LeftUpLeg','RightUpLeg').distanceToSquared(q.hong)+hg('LeftArm','RightArm').distanceToSquared(q.vai)+2*w('Neck').sub(P).normalize().distanceToSquared(q.lung);return e+1e-5*(p.hp-(p.np-4)*.4)**2+1e-5*(p.dp-p.np*.2)**2+muot(p,NH.than)+(vm>.6?2e-5*vm*((p.np-D.np)**2+(p.hp-D.hp)**2+(p.dp-D.dp)**2+(p.nr)**2):0)};
  let r;if(PH==='than'){r=tim(o,NH.than,g1,[{}],20);o=cd(r.o,r.o.ny);dat(o);const y=DOC(),g=(a,b)=>Math.round(gocD(a,b));tr2=tr;tr=o;out.push({i,o,sai:{vai:g(y.vai,q.vai),lung:g(y.lung,q.lung),hong:Math.round(100*Math.hypot(y.P.y-q.P.y,y.P.z-q.P.z))},chan:w('LeftFoot').y});continue}
  o={...TR[i-1].o,...Object.fromEntries([...NH.tk,...NH.tp].map(c=>[c,tr[c]??0]))};
  dat(o);const chan=CH.map(([a,b])=>new T.Line3(w(a),w(b))),P=giua(),quay=(x,g)=>{const a=qx(x).angleTo(Q0[x])*57.3;const d=Math.max(0,a-g);return d<16?d*d:16*(2*d-16)},veD=(p,cs,v360)=>{if(vm<.3||t<TT/2)return 0;let e=0;for(const c of cs){let d=p[c]-(D[c]||0);if(v360.includes(c))d=((d+540)%360+360)%360-180;e+=vm*vm*({u:1e-5,v:1e-5,goc:1e-5,ph:.02,pn:.02,b:1e-5,f:1e-5}[c]??.05)*d*d}return e};
  const giong=(p,[a1,x1,a2,x2],[X1,X2,X3],d1,d2)=>{p={...p};for(const [a,x,b,c,d] of [[a1,x1,X1,X2,d1],[a2,x2,X2,X3,d2]]){let tot=null;const L=(A,X)=>{const e=(dat({...p,[a]:A,[x]:X}),hg(b,c).distanceToSquared(d));if(!tot||e<tot.e)tot={e,A,X}};for(let A=-180;A<180;A+=45)for(const X of [-.7,0,.7])L(A,X);let bA=22,bX=.35;for(let v=0;v<8;v++){const {A,X}=tot;L(A+bA,X);L(A-bA,X);L(tot.A,tot.X+bX);L(tot.A,tot.X-bX);bA*=.6;bX*=.6}p[a]=tr[a]+(((tot.A-tr[a]+180)%360+360)%360-180);p[x]=Math.max(-1.3,Math.min(1.3,tot.X))}return p};
  const tuGiong=(p,cs)=>Object.fromEntries(cs.map(c=>[c,p[c]-o[c]]));
  let e2=0;const g2=p=>{dat(p);const h=w('RightHand'),m=dm(),kk=m.clone().sub(h).normalize(),f=hg('RightForeArm','RightHand'),b=hg('RightArm','RightForeArm'),van=n.do.van,hs=h.clone().sub(P).divideScalar(s);let e=1.3*kk.distanceToSquared(q.k)+.35*b.distanceToSquared(q.b1)+.3*f.distanceToSquared(q.c1)+1.5*hs.distanceToSquared(q.tk);
    const l=Math.max(0,-55-van,van-75);e+=.0012*l*l;if(vt!==null)e+=.00012*(van-vt)**2;if(H1)e+=5*hs.distanceToSquared(H2?H1.clone().multiplyScalar(2).sub(H2):H1);
    for(const L of chan)for(let z=.12;z<1.01;z+=.18){const x=h.clone().lerp(m,z),r=L.closestPointToPoint(x,true,new T.Vector3()).distanceTo(x)/s;if(r<.2)e+=(.2-r)**2*12*(1-vm)}
    if(m.y<.03)e+=(.03-m.y)**2*30;const gp=gocD(b,f);const gm=M.khuyu_min??25;if(gp<gm)e+=.0012*(gm-gp)**2;if(Q0)e+=.0005*(quay('RightArm',22)+quay('RightForeArm',22));return e+.35*khop(p)+muot(p,NH.tk)+veD(p,NH.tk,['u','v'])};
  if(PH==='tk'){const sg=tuGiong(giong(o,['u','ux','v','vx'],['RightArm','RightForeArm','RightHand'],q.b1,q.c1),['u','ux','v','vx']);r=tim(o,NH.tk,g2,[{},{v:20,vx:.2,ph:-.4},sg],22);o=r.o}
  const g3=p=>{dat(p);const h=w('LeftHand'),b=hg('LeftArm','LeftForeArm'),f=hg('LeftForeArm','LeftHand');let e=.5*b.distanceToSquared(q.b2)+.4*f.distanceToSquared(q.c2)+1.2*h.sub(P).divideScalar(s).distanceToSquared(q.tt);const gp=gocD(b,f);if(gp<34)e+=.0012*(34-gp)**2;if(Q0)e+=.0007*(quay('LeftArm',22)+quay('LeftForeArm',24));return e+.35*khop(p)+muot(p,NH.tp)+veD(p,NH.tp,['b','f'])};
  if(PH==='tp'){const g=giong(o,['b','bx','f','fx'],['LeftArm','LeftForeArm','LeftHand'],q.b2,q.c2),sg=tuGiong(g,NH.tp);r=tim(o,NH.tp,g3,[{},sg,Object.fromEntries(NH.tp.map(c=>[c,sg[c]*.5]))],22);o=r.o}dat(o);
  const X=['RightArm','RightForeArm','LeftArm','LeftForeArm'],go=Q0?X.map(x=>Math.round(qx(x).angleTo(Q0[x])*57.3)):[0,0,0,0];Q0=Object.fromEntries(X.map(x=>[x,qx(x)]));vt=n.do.van;H2=H1;H1=w('RightHand').sub(P).divideScalar(s);tr2=tr;tr=o;
  const kh={};khop(o,kh);const y=DOC(),g=(a,b)=>Math.round(gocD(a,b));out.push({i,kh,t:+t.toFixed(3),o:Object.fromEntries(Object.entries(o).filter(([c])=>['y','z','hp','np','dp','nr','ny','hy','dw','rz','ry','lz','ly','lp','la','ra','nt','rx','lx','qg',...NH.tk,...NH.tp].includes(c)).map(([c,v])=>[c,+v.toFixed(BU[c]<1||'rz ry lz ly nt rx lx'.split(' ').includes(c)?3:1)])),van:Math.round(vt),go,sai:{vai:g(y.vai,q.vai),lung:g(y.lung,q.lung),b1:g(y.b1,q.b1),c1:g(y.c1,q.c1),kiem:g(y.k,q.k),b2:g(y.b2,q.b2),c2:g(y.c2,q.c2),tk:Math.round(100*y.tk.distanceTo(q.tk)),tt:Math.round(100*y.tt.distanceTo(q.tt)),hong:Math.round(100*Math.hypot(y.P.y-q.P.y,y.P.z-q.P.z))},chan:+w('LeftFoot').y.toFixed(3)})}
const cot=PH==='than'?x=>Object.values(x.sai).join(' ')+' | '+x.chan.toFixed(3):PH==='tk'?x=>x.van+' | '+x.go.slice(0,2).join(' ')+' | '+[x.sai.b1,x.sai.c1,x.sai.kiem,x.sai.tk].join(' ')+' | bap '+x.kh.Right.xoay:x=>x.go.slice(2).join(' ')+' | '+[x.sai.b2,x.sai.c2,x.sai.tt].join(' ')+' | bap '+x.kh.Left.xoay;
return{anh:{},so:{txt:{than:'khung sai vai lung hong | co chan sau',tk:'khung xoan | quay bap cang | sai bap cang kiem tay',tp:'khung quay bap cang | sai bap cang tay'}[PH]+'\n'+out.filter(x=>x.i%3==0).map(x=>x.i+' '+cot(x)).join('\n'),out}};
