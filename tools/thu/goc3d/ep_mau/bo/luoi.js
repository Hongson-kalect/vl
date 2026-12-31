// Chụp các khung cần xem ở hai góc, một lần mở trang: DOAN=<cách mấy khung> TEN=_luoi node chay.mjs <ra> nam luoi.js <id>, rồi python luoi.py <ra>
const {gocDon}=await import('./goc_nga.js'),G=gocDon(ID),N=Math.round(G.T*60),B=DOAN_||4,ds=[],anh={};for(let i=0;i<=N;i++)if(i%B===0||(i/60>=G.vao&&i/60<=G.cham+.12&&i%2===0))ds.push(i);
await BANG([[ID,0,.01,-1.1,AI]],2);const s=AI==='nu'?.95:1,zc=.42+(M_.vong?.z||0)/2,rg=1.25+(M_.vong?.z||0)/4;
for(const [t,dx,dz] of [['a',20,0],['b',5,19]]){for(let p=0;p*24<ds.length;p++){const L=ds.slice(p*24,p*24+24);await CHUP(L.map(i=>[ID,i/60,i,AI]),6,400,400,cam=>{const z=zc*s;cam.position.set(dx*s,1.25*s,z+dz*s);cam.lookAt(0,1.1*s,z);cam.fov=2*Math.atan(rg/20)*57.3;cam.updateProjectionMatrix()});anh[t+p]=document.querySelector('canvas').toDataURL('image/jpeg',.9)}}
return{anh,so:{ds}};
