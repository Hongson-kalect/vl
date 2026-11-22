const E=require(__dirname+'/../game/engine.js');
const W=E.W,N=+process.argv[2]||150;
// Người chơi "biết cách": dùng mô phỏng có kế hoạch, giữ quỹ ăn uống, nhận thưởng hợp lý
function smart(s,stats){const m=s.main,A=E.A;
 if(m.simsToday<1&&s.day%2===1&&s.day<26){const cost=E.simCost(s),reserve=40+(m.rk>=3?60:0);
  if(m.gold>=cost+reserve){const k=m.known;
   let plan=!k.assault_day||!k.secret_deal?'tham_do':'tu_luyen';
   const rp=E.runSim(s,plan,E.maxDepth(s));
   if(!rp.err){stats.sims++;const R=rp.rewards;let i=R.findIndex(x=>x.type==='skill');
    if(i<0)i=R.findIndex(x=>x.type==='canh_gioi');
    if(i<0&&m.gold<80)i=R.findIndex(x=>x.type==='gold');
    if(i<0)i=R.findIndex(x=>x.type==='pw');
    if(i<0)i=0;E.claimSimReward(s,rp,i);}}}
 const ok=(id,a)=>!A[id].ok(s,a);const k=m.known;
 if(k.assault_day&&!s.flags.warned){if(s.npcs.bo_dau.aff<10&&m.gold>=10&&ok('ket_giao','bo_dau'))return['ket_giao','bo_dau'];if(ok('canh_bao'))return['canh_bao'];}
 if(k.secret_deal&&k.secret_deal.val===true&&!s.flags.exposed){if(m.evidence<3&&ok('tham_nha_mon'))return['tham_nha_mon'];if(ok('vach_tran'))return['vach_tran'];}
 if(E.potCount(m)<2&&m.gold>=60&&ok('mua_dan','tieu'))return['mua_dan','tieu'];
 return E.PLANS.tu_luyen.pick(s)||['luyen_cong'];}
for(const org of ['mo_coi','dan_thuong','hao_mon']){const c={},days=[];let dead=0;const N=150;
 for(let i=1;i<=N;i++){const s=E.newGame(org,i*7919+13);let k=0;const st={sims:0};
  while(!s.ended&&k++<6000){if(s.pending){E.resolvePending(s,E.choose(s));continue}const p=smart(s,st)||['luyen_cong'];const r=E.doAction(s,p[0],p[1]);if(r.err)E.fallback(s);}
  if(s.ended&&s.ended.id==='chet'){dead++;days.push(s.day);const l=s.log.filter(x=>/chết|giết|đánh chết/.test(x.t)).pop();const key=l?l.t.slice(0,32):'?';c[key]=(c[key]||0)+1;}}
 console.log(org.padEnd(11),'Giỏi chết',Math.round(dead/N*100)+'%','ngày chết TB',days.length?(days.reduce((a,b)=>a+b)/days.length).toFixed(0):'-',JSON.stringify(c));}
