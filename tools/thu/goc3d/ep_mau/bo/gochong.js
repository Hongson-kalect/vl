// So: goc dui so voi chau (gap +, duoi -; dang +, khep -), eo (gap, nghieng, van nguc so voi chau). Anh: tu the don gian, gap/duoi mot dui, xem da co keo cap quan khong
const m2=await import('./goc_2d.js'),T=THREE_,L=[],X=[];await BANG([[ID,0,.01,-1.1,AI]],2);let nn=null,moc=null;
const ds=[];for(let i=0;i<=78;i+=3)ds.push([ID,i/60,i,AI]);
await CHUP(ds,9,60,60,(cam,n,i)=>{nn=n;const w=b=>new T.Vector3().setFromMatrixPosition(n.B[b].matrixWorld),hx=w('LeftUpLeg').sub(w('RightUpLeg')).normalize(),up=w('Spine1').sub(w('Hips')),q=new T.Quaternion();
 // khung chau: tu khop hai dui va xuong Hips so voi luc nghi
 const qh=n.B.Hips.getWorldQuaternion(new T.Quaternion()).multiply(n.R0.Hips.clone().invert()),iq=qh.clone().invert(),R=Math.round,g=x=>R(x*57.3);
 const dui=S=>{const d=w(S+'Leg').sub(w(S+'UpLeg')).normalize().applyQuaternion(iq),sg=S==='Left'?1:-1;return[g(Math.atan2(d.z,d.y>0?Math.abs(d.x)-d.y:Math.hypot(d.y,d.x))),g(Math.asin(d.x*sg))]};
 const qc=n.B.Spine2.getWorldQuaternion(new T.Quaternion()).multiply(n.R0.Spine2.clone().invert()),e=new T.Euler().setFromQuaternion(iq.clone().multiply(qc),'YXZ');
 for(const S of ['Left','Right']){const [a,b]=dui(S);if(a<-38||a>125||b<-22)X.push((i/60).toFixed(2)+S[0]+a+','+b)}if(Math.abs(g(e.y))>52)X.push((i/60).toFixed(2)+' eo'+g(e.y));
 L.push((i/60).toFixed(2)+' T '+dui('Left')+' P '+dui('Right')+' eo van '+g(e.y)+' gap '+g(e.x)+' ngh '+g(e.z))});
return{anh:{},so:{txt:'HANG, EO: '+(X.join(' ')||'dat')+'\n'+L.join('\n')}};
