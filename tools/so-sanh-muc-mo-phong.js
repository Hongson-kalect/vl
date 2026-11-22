const E=require(__dirname+'/../game/engine.js');
const W=E.W,N=+process.argv[2]||100;
function play(org,plan,seed,every){const s=E.newGame(org,seed);let g=0,sims=0;
 while(!s.ended&&g++<700){if(s.pending){E.resolvePending(s,E.choose(s));continue}const m=s.main;
  if(every&&s.day%every===1&&m.simsToday<1){const d=E.maxDepth(s);if(m.gold>=E.simCost(s)+8){const rp=E.runSim(s,'tham_do',d);if(!rp.err){sims++;let i=rp.rewards.findIndex(x=>x.type==='skill');if(i<0)i=rp.rewards.findIndex(x=>x.type==='pw');E.claimSimReward(s,rp,i);}}}
  const pk=E.PLANS[plan].pick(s)||['luyen_cong'];const r=E.doAction(s,pk[0],pk[1]);if(r.err)E.fallback(s);}
 return {s,sims};}
const cases=[['không mô phỏng',0],['ít (15 ngày/lần)',15],['vừa (6 ngày/lần)',6],['nhiều (2 ngày/lần)',2]];
const good=new Set(['anh_hung','thanh_qua','vuot_gioi','dep_trai','phu_giap','phan_do']);
console.log('Ending:',Object.entries(W.endings).map(([k,v])=>k+'='+v.title).join(' | '));
for(const org of Object.keys(W.origins)){console.log('\n== '+W.origins[org].name);
 for(const plan of ['thong_minh','tu_luyen']){
  for(const [nm,ev] of cases){const c={};let rk=0,sims=0,gd=0;
   for(let i=1;i<=N;i++){const {s,sims:n}=play(org,plan,i*104729,ev);const id=s.ended?s.ended.id:'none';c[id]=(c[id]||0)+1;rk+=s.main.rk;sims+=n;if(good.has(id))gd++;}
   const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+Math.round(v/N*100)+'%').join(', ');
   console.log((plan+' / '+nm).padEnd(34),'rkTB',(rk/N).toFixed(1),'| mô phỏng/ván',(sims/N).toFixed(1),'| kết cục tốt',Math.round(gd/N*100)+'% |',top);}}}
