// node ghi.cjs <id> <ra>: gop than + hai tay thanh khung day, ghi vao thu_tran_3d/goc_ep.js (moi don mot muc, khong sua tay)
const fs=require('fs'),[,,ID,RA]=process.argv,F=process.env.TEP||'D:/Code/Game/thu_tran_3d/goc_ep.js',M=JSON.parse(fs.readFileSync(__dirname+'/mau/'+ID+'.json','utf8'));
const doc=f=>JSON.parse(fs.readFileSync(RA+'/'+f+'.json','utf8')).out,A=doc('than'),B=doc('tk'),C=doc('tp'),TK=['u','v','ux','vx','goc','ph','pn'],TP=['b','f','bx','fx'],TH=['y','z','hp','np','dp','nr','ny','hy','dw','rz','ry','lp','la','ra','nt'];
const ba=new Set(['y','z','rz','ry','nt','ux','vx','bx','fx','ph','pn']),r=(c,v)=>+v.toFixed(ba.has(c)?3:1),k=A.map((x,i)=>{const o={};for(const c of TH)o[c]=r(c,x.o[c]);for(const c of TK)o[c]=r(c,B[i].o[c]);for(const c of TP)o[c]=r(c,C[i].o[c]);return o});
// bo moc ma noi thang hai ben da dung (sai so nho) cho tep gon
const EPS={y:.002,z:.002,rz:.003,ry:.003,nt:.02,ux:.006,vx:.006,bx:.006,fx:.006,ph:.015,pn:.03},L=k.map((o,i)=>[+((i+1)/60).toFixed(4),{}]);
for(const c of [...TH,...TK,...TP]){const bo=new Set((M.bo||{})[TK.includes(c)?'tk':TP.includes(c)?'tp':'than']||[]);for(let j=1;j<k.length;j++)if(bo.has(j+1)){let e=j;while(bo.has(e+2))e++;const x=k[j-1][c],y=k[Math.min(e+1,k.length-1)][c];for(let z=j;z<=e;z++)k[z][c]=r(c,x+(y-x)*(z-j+1)/(e-j+2));j=e}
  let a=0;L[0][1][c]=k[0][c];while(a<k.length-1){let b=a+1;for(let e=a+2;e<Math.min(k.length,a+7);e++){let ok=1;for(let j=a+1;j<e;j++)if(Math.abs(k[a][c]+(k[e][c]-k[a][c])*(j-a)/(e-a)-k[j][c])>(EPS[c]||.35))ok=0;if(!ok)break;b=e}L[b][1][c]=k[b][c];a=b}}
const cuoi=k.at(-1),vong=(c)=>Math.round((cuoi[c]-({u:102,v:30,b:100.5,f:28.7})[c])/360)*360,D=Object.fromEntries(['u','v','b','f'].map(c=>[c,vong(c)]).filter(x=>x[1]));
const muc=`{ ten: ${JSON.stringify(M.ten)}, vao: ${M.vao}, cham: ${M.cham}, ra: ${M.ra}, thuc: 1, kv: ${JSON.stringify(M.kv||[M.vao+.03,M.cham+.17])}, vong: ${JSON.stringify(D)}, T: ${M.T2||M.T}, k: ${JSON.stringify(L.filter(x=>Object.keys(x[1]).length)).replace(/"/g,'')} }`;
const DAU='// Đòn ép theo clip mẫu: sinh bởi tools/thu/goc3d/ep_mau/bo/ghi.cjs, không sửa tay\nexport const EP = {\n',cu=fs.existsSync(F)?fs.readFileSync(F,'utf8').slice(DAU.length).split('\n').filter(l=>/^  \w+: \{/.test(l)&&!l.startsWith('  '+ID+':')):[];
fs.writeFileSync(F,DAU+[...cu,`  ${ID}: ${muc},`].sort().join('\n')+'\n};\n');console.log(ID,'moc',L.length,'dai',muc.length);
