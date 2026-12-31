const {gocDon,lapKenh}=await import('./goc_nga.js'),{gocKhung,lamNan,nhipSua,DIEM}=await import('./goc_nan.js');await BANG([[ID,0,.01,-1.1,AI]],2);const n=NVX(AI),N=lamNan(n),C=lapKenh(gocDon(ID).k),J=await(await fetch('nan/'+ID+'.json',{cache:'no-store'})).json(),B=nhipSua(J.sua),m=Math.round(B.T),r=[];
for(let i=0;i<=m;i++){N.dat(gocKhung(C,B.goc(Math.min(B.T,i))));const o={};for(const k of Object.keys(DIEM)){const p=N.P(k);o[k]=[p.x,p.y,p.z].map(x=>+x.toFixed(4))}r.push(o)}
return{anh:{},so:{txt:'khung '+m,r,chan:n.daiChan??1,moc:J.sua.map(e=>[e.i,e.t||''])}};
