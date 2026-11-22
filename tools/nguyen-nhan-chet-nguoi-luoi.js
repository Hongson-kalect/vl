const E=require(__dirname+'/../game/engine.js');
const N=200;
for(const org of ['hao_mon','dan_thuong','mo_coi']){const c={},surv={};let dead=0;
 for(let i=1;i<=N;i++){const s=E.newGame(org,i*7919+13);let k=0;
  while(!s.ended&&k++<6000){if(s.pending){E.resolvePending(s,E.choose(s));continue}const p=E.PLANS.tu_luyen.pick(s)||['luyen_cong'];const r=E.doAction(s,p[0],p[1]);if(r.err)E.fallback(s);}
  if(s.ended&&s.ended.id==='chet'){dead++;const l=s.log.filter(x=>/chết|giết|đánh chết/.test(x.t)).pop();const key=l?l.t.slice(0,30):'?';c[key]=(c[key]||0)+1;}}
 console.log(org.padEnd(11),'Lười chết',Math.round(dead/N*100)+'%',JSON.stringify(c));}
