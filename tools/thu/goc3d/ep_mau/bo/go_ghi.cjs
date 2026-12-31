// node go_ghi.cjs <id> <ra> [nhip]: kết quả go_xoan.js (nam_go.json) -> thu_tran_3d/nan/<id>.json + ds.json. nhip: [[từ khung, tới khung, gấp mấy lần], ...]
const fs=require('fs'),[,,ID,RA,V]=process.argv,G='D:/Code/Game/thu_tran_3d/nan/',J=JSON.parse(fs.readFileSync(RA+'/nam_go.json')).J;
for(const c of Object.keys(J.goc.k[0][1]))if(new Set(J.goc.k.map(x=>x[1][c])).size===1)J.goc.k.forEach((x,i)=>{if(i)delete x[1][c]});
for(const e of J.sua){const r=JSON.parse(V||'[]').find(x=>e.i>=x[0]&&e.i<x[1]);if(r)e.v=r[2]}
fs.writeFileSync(G+ID+'.json','{"goc":'+JSON.stringify(J.goc)+',\n"sua":'+JSON.stringify(J.sua)+'}\n');const D=JSON.parse(fs.readFileSync(G+'ds.json'));if(!D.don.includes(ID))D.don.push(ID);if(fs.existsSync(G+'mau_'+ID+'.json')&&!D.mau.includes(ID))D.mau.push(ID);fs.writeFileSync(G+'ds.json',JSON.stringify(D)+'\n');console.log(J.sua.map(e=>e.i+(e.v?'x'+e.v:'')).join(' '));
