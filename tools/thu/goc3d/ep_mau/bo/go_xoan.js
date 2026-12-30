// Gỡ xoắn tự động cả đòn: đặt mốc, đưa từng mốc về trong tầm khớp (giữ chỗ bàn chân, tay, mũi kiếm), thêm mốc ở khung còn vượt nhiều nhất. Phần gỡ cộng vào đường gốc (không nối thẳng giữa mốc nên giữ đường kiếm của mẫu), ra nền mới, mốc để trống cho người dùng nắn
const {khungCong,lamNan,chonMoc,gocKhung,lapSua}=await import('./goc_nan.js'),{lapKenh,gocDon}=await import('./goc_nga.js'),G=gocDon(ID),C=lapKenh(G.k),SO=Math.round(G.T*60);
await BANG([[ID,0,.01,-1.1,AI]],2);const n=NVX(AI),N=lamNan(n),ghim=new Set(['chanR','chanL']),D=['tayR','tayL','mui','chanR','chanL','dau','khuyuR','khuyuL'],t=[];
const quaMuc=o=>{N.dat(o);const K=N.khop();let m=0,w='';for(const k in K)if(K[k].vuot>m){m=K[k].vuot;w=k}return[m,w]};
const go=i=>{const o=gocKhung(C,i);let r=o;for(let l=0;l<3&&quaMuc(r)[0]>.8;l++)r=N.giai(r,{keo:'go',ghim,vong:10}).o;return lapSua(o,r,i)};
let S=chonMoc(N,C,SO,[G.vao*60,G.cham*60,G.ra*60],11).map(i=>i===0||i===SO?{i,k:{},h:{}}:go(i));
for(let l=0;l<26;l++){let m=0,x=-1;for(let i=1;i<SO;i++){if(S.some(e=>Math.abs(e.i-i)<2))continue;const q=quaMuc(khungCong(C,S,i))[0];if(q>m){m=q;x=i}}if(m<1.2)break;S.push(go(x));S.sort((a,b)=>a.i-b.i)}
for(const e of S){const o=gocKhung(C,e.i);N.dat(o);const a=D.map(d=>N.P(d)),q0=quaMuc(o),b=khungCong(C,S,e.i),q=quaMuc(b);t.push('mốc '+e.i+' vượt '+q0[0].toFixed(0)+q0[1]+' → '+q[0].toFixed(1)+q[1]+' dời cm '+D.map((d,i)=>d+' '+(N.P(d).distanceTo(a[i])*100).toFixed(0)).join(' '))}
const K=[],nhay={};let tr=null,xa=[0,0],con=0;const P=i=>['mui','tayR'].map(d=>N.P(d));for(let i=0;i<=SO;i++){const o0=gocKhung(C,i),o=khungCong(C,S,i);N.dat(o0);const a=P();con=Math.max(con,quaMuc(o)[0]);const b=P(),k=N.khop();a.forEach((p,j)=>xa[j]=Math.max(xa[j],p.distanceTo(b[j])*100));if(tr)for(const c in k){const d=Math.abs(((k[c].x-tr[c].x+540)%360+360)%360-180);if(d>(nhay[c]?.[0]||0))nhay[c]=[Math.round(d),i]}tr=k;const r={};for(const c in o)r[c]=+o[c].toFixed(4);K.push([+(i/60).toFixed(4),r])}
t.push('cả đòn còn vượt '+con.toFixed(1)+'; mũi, tay kiếm dời tối đa cm '+xa.map(v=>v.toFixed(0))+'; nhảy/khung '+Object.entries(nhay).filter(e=>e[1][0]>25).map(e=>e[0]+' '+e[1].join('@')).join(', '));
const M=chonMoc(N,lapKenh(K),SO,[G.vao*60,G.cham*60,G.ra*60],12);
return{anh:{},so:{J:{goc:{...G,k:K},sua:M.map(i=>({i,k:{},h:{}}))},txt:t.join('\n')}};
