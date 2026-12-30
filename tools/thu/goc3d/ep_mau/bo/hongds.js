// hong o nhieu dong tac: moi dong tac 3 moc x 2 goc
const ng=await import('./goc_nga.js');const g2=await import('./goc_2d.js'),Q_=(await import('./goc_quyen.js')).QUYEN,N_=ng.NGA,co=i=>i in Q_||i in N_;let B=['q_da_truoc','da_vong','da_ngang','da_quet','da_hai_chan','da_truot','da_xoay_bay','kd_cheo_xuong','da_ong_chan','da_truoc'].filter(co).slice(0,7);{const k=Object.keys(N_).filter(i=>/nga|day|ngoi|quy|xoac/.test(i));B=B.concat(k.slice(0,8-B.length))}
await BANG([[B[0],0,.01,-1.1,AI]],2);const T=THREE_,ds=[];for(const g of [70,215])for(const f of [.35,.6])for(const b of B)ds.push([b,f,g/57.3,AI]);
await CHUP(ds,8,280,260,(cam,n,g)=>{const p=new T.Vector3().setFromMatrixPosition(n.B.Hips.matrixWorld);cam.position.set(p.x+Math.sin(g)*5,p.y+.6,p.z+Math.cos(g)*5);cam.lookAt(p.x,p.y,p.z);cam.fov=12;cam.updateProjectionMatrix()});
return{anh:{hongds:document.querySelector('canvas').toDataURL('image/jpeg',.88)},so:{txt:B.join(' ')}};
