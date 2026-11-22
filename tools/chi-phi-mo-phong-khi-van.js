const E=require(__dirname+'/../game/engine.js');
for(const [org,rk] of [['hao_mon',3],['hao_mon',5]])for(const depth of [10,20,30,42]){let pw=0,dead=0,adv=0,N=150,days=0;
 for(let i=1;i<=N;i++){const s=E.newGame(org,i*13);s.main.rk=rk;s.main.hp=E.mainStats(s).maxhp;s.main.potions={tieu:4,dai:4,linh:0};s.main.gold=9999;s.sched.assault=999;s.sched.extort=999;
  const r=E.runSim(s,'tu_luyen',Math.min(depth,E.maxDepth(s)));pw+=r.summary.pw;if(r.died)dead++;adv+=r.luck;days+=r.days;}
 console.log('rk',rk,'ngày',depth,'| công lực/ngày',(pw/days).toFixed(2),'| chết',(dead/N*100).toFixed(0)+'%','| khí vận cuối TB',(adv/N).toFixed(2));}
