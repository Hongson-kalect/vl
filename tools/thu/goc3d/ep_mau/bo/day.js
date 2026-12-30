// Day lung + goc lan that cua xuong tren ban phat lai. In khop nao vuot tam luc nao; anh phong to tay kiem, tay phu co day. DOAN 0 phai, 1 trai, 2 chan
const T=THREE_,m2=await import('./goc_2d.js'),{doKhop,lamDay}=await import('./goc_day.js');await BANG([[ID,0,.01,-1.1,AI]],2);let n=NVX(AI);const TT=m2.dai2(ID,AI),N=Math.floor(TT*60),X={},so={};
for(let i=0;i<=N;i++){const r=m2.khung2(ID,n,i/60);r.guong=false;n.giai(r);const K=doKhop(n);for(const k in K){(so[k]||=[]).push(Math.round(K[k].x));if(K[k].vuot>1)(X[k]||=[]).push([i,Math.round(K[k].x)])}}
const gom=a=>{const o=[];for(const [i,x] of a){const c=o.at(-1);if(c&&i-c[1]<=1){c[1]=i;if(Math.abs(x)>Math.abs(c[2]))c[2]=x}else o.push([i,i,x])}return o.map(([a,b,x])=>(a/60).toFixed(2)+'-'+(b/60).toFixed(2)+':'+x).join(' ')};
const txt=Object.keys(X).map(k=>k+' '+gom(X[k])).join('\n')||'DAY: dat';
const D=lamDay(n),S0=n.g.parent;S0.add(D.g);const ds=[],KH=(typeof KHUNG_!=='undefined'?KHUNG_:null)||Array.from({length:16},(_,i)=>Math.round(N*(i+.5)/16));for(const i of KH)ds.push([ID,i/60,i,AI]);
await CHUP(ds,8,250,300,(cam,m)=>{D.ve();const w=b=>new T.Vector3().setFromMatrixPosition(n.B[b].matrixWorld),q=n.B.Spine2.getWorldQuaternion(new T.Quaternion()).multiply(n.R0.Spine2.clone().invert());const s=DOAN_===1?'Left':'Right',sg=s==='Left'?1:-1;
 if(DOAN_===2){const p=w('Hips');cam.position.set(p.x-3.4,p.y+.1,p.z+1.8);cam.lookAt(p.x,p.y-.35,p.z);cam.fov=32}else{const p=w(s+'ForeArm').lerp(w(s+'Arm'),.4),d=new T.Vector3(sg*.75,.35,-.75).applyQuaternion(q).normalize();if(d.y<.1)d.y=.1;cam.position.copy(p).addScaledVector(d,2.1);cam.lookAt(p);cam.fov=26}cam.updateProjectionMatrix()});
S0.remove(D.g);return{anh:{day:document.querySelector('canvas').toDataURL('image/jpeg',.88)},so:{txt,so}};
