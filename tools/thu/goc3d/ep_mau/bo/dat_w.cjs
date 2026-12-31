// node dat_w.cjs <id> '{"32":0.55,...}' '{"32":"tu","50":"danh"}': đặt trọng số nhịp theo mốc vào nan/<id>.json (thêm mốc trống nếu khung đó chưa có), bật "trong": 1
const fs=require('fs'),[,,ID,W,T]=process.argv,F='D:/Code/Game/thu_tran_3d/nan/'+ID+'.json',J=JSON.parse(fs.readFileSync(F)),w=JSON.parse(W),t=JSON.parse(T||'{}');
for(const i of Object.keys(w).map(Number))if(!J.sua.some(e=>e.i===i))J.sua.push({i,k:{},h:{}});J.sua.sort((a,b)=>a.i-b.i);const X=Object.keys(w).map(Number).sort((a,b)=>a-b);
for(const e of J.sua){delete e.v;delete e.p;delete e.t;let j=0;while(j<X.length-2&&X[j+1]<=e.i)j++;const a=X[j],b=X[j+1],u=Math.max(0,Math.min(1,(e.i-a)/(b-a)));e.w=+Math.exp(Math.log(w[a])*(1-u)+Math.log(w[b])*u).toFixed(3);if(t[e.i])e.t=t[e.i]}
J.trong=1;fs.writeFileSync(F,'{"trong":1,"goc":'+JSON.stringify(J.goc)+',\n"sua":'+JSON.stringify(J.sua)+'}\n');console.log(J.sua.map(e=>e.i+'x'+e.w+(e.t||'')).join(' '));
