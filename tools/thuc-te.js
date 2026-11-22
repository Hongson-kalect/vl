const E=require(__dirname+'/../game/engine.js');
const W=E.W,N=+process.argv[2]||150;
if(process.env.PW)W.pace.pw=+process.env.PW;if(process.env.LVB)W.lvBase=+process.env.LVB;
// Người chơi "biết cách": dùng mô phỏng có kế hoạch, giữ quỹ ăn uống, nhận thưởng hợp lý
function smart(s,stats){const m=s.main,A=E.A;
 if(m.simsToday<1&&s.day%3===1&&s.day<s.sched.assault-3){const dep=E.maxDepth(s),cost=E.simCost(s),reserve=40+(m.rk>=3?60:0);
  if(m.gold>=cost+reserve){const k=m.known;
   let plan=!k.assault_day||!k.secret_deal?'tham_do':'tu_luyen';
   const rp=E.runSim(s,plan,dep);
   if(!rp.err){stats.sims++;const R=rp.rewards;let i=-1;{const gi=R.findIndex(x=>x.type==='gold');if(gi>=0&&R[gi].amt>=cost*0.9&&m.gold<cost*2.5+60)i=gi;}if(i<0)i=R.findIndex(x=>x.type==='skill');
    if(i<0)i=R.findIndex(x=>x.type==='canh_gioi');
    const gi=R.findIndex(x=>x.type==='gold');if(gi>=0&&R[gi].amt>=cost*0.8&&m.gold<cost*3+80)i=gi;
    if(i<0)i=R.findIndex(x=>x.type==='pw');
    if(i<0)i=0;E.claimSimReward(s,rp,i);}}}
 const ok=(id,a)=>!A[id].ok(s,a);const k=m.known;
 if(k.assault_day&&!s.flags.warned){if(s.npcs.bo_dau.aff<10&&m.gold>=10&&ok('ket_giao','bo_dau'))return['ket_giao','bo_dau'];if(ok('canh_bao'))return['canh_bao'];}
 if(k.secret_deal&&k.secret_deal.val===true&&!s.flags.exposed){if(m.evidence<3&&ok('tham_nha_mon'))return['tham_nha_mon'];if(ok('vach_tran'))return['vach_tran'];}
 if(E.potCount(m)<2&&m.gold>=60&&ok('mua_dan','tieu'))return['mua_dan','tieu'];
 return E.PLANS.tu_luyen.pick(s)||['luyen_cong'];}
const styles={
 'Tà đạo (quy phục)':(s,st)=>E.PLANS.quy_phuc.pick(s)||['luyen_cong'],
 'Chính đạo (vạch tội)':(s,st)=>E.PLANS.vach_tran.pick(s)||['luyen_cong'],
 'Rời thành sớm':(s,st)=>E.PLANS.roi_thanh.pick(s)||['luyen_cong'],
 'Lười (chỉ tu luyện, không mô phỏng)':(s,st)=>E.PLANS.tu_luyen.pick(s)||['luyen_cong'],
 'Vừa (thông minh, không mô phỏng)':(s,st)=>E.PLANS.thong_minh.pick(s)||['luyen_cong'],
 'Giỏi (thông minh + mô phỏng có kế hoạch)':smart};
const GOOD=new Set(['anh_hung','thanh_qua','vuot_gioi','dep_trai','phu_giap','phan_do']);
const GROUP={anh_hung:'Tốt',thanh_qua:'Tốt',vuot_gioi:'Tốt',dep_trai:'Tốt',phu_giap:'Tốt',binh_di:'Sống sót',bong_toi:'Lép vế',hac_dao:'Hắc đạo',phan_do:'Phản đồ',that_thu:'Thành phá',chet:'Chết',mac_dinh:'?'};
const diffs=[['hao_mon','DỄ'],['dan_thuong','VỪA'],['mo_coi','KHÓ']];
for(const [org,dn] of diffs){console.log('\n===== '+dn+' — '+W.origins[org].name+' ('+N+' ván/kiểu) =====');
 for(const [sn,pol] of Object.entries(styles)){if(process.env.STYLE&&!sn.includes(process.env.STYLE))continue;const g={},stats={sims:0};let rk=0,days=0,dead=0,deadDay=0;
  for(let i=1;i<=N;i++){const s=E.newGame(org,i*7919+13);let k=0;
   while(!s.ended&&k++<6000){if(s.pending){E.resolvePending(s,E.choose(s));continue}const p=pol(s,stats)||['luyen_cong'];const r=E.doAction(s,p[0],p[1]);if(r.err)E.fallback(s);}
   const id=s.ended?s.ended.id:'mac_dinh';g[GROUP[id]]=(g[GROUP[id]]||0)+1;rk+=s.main.rk;days+=s.day;if(id==='chet'){dead++;deadDay+=s.day;}}
  const pct=x=>Math.round((g[x]||0)/N*100)+'%';
  console.log(sn.padEnd(44),'| Tốt',pct('Tốt').padEnd(4),'Sống sót',pct('Sống sót').padEnd(4),'Lép vế',pct('Lép vế').padEnd(4),'Thành phá',pct('Thành phá').padEnd(4),'Hắc đạo',pct('Hắc đạo').padEnd(4),'Phản đồ',pct('Phản đồ').padEnd(3),'Chết',pct('Chết').padEnd(3),'| cảnh giới TB',(rk/N).toFixed(1),'| mô phỏng/ván',(stats.sims/N).toFixed(1));}}
