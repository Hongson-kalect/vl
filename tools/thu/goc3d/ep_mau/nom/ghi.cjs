const fs=require('fs'),P='D:/Code/Game/thu_tran_3d/',BO=(process.env.BO||'').split(',').map(Number);const out=JSON.parse(fs.readFileSync((process.env.TU||'e3')+'/nam_c2.json')).out.filter(x=>!BO.includes(x.i));
for(const x of out)if(x.i>=42){for(const q of ['b','f','bx','fx','np','hp','dp','nr','nt','la','ra'])delete x.o[q];if(x.i>=54)for(const q of ['y','z','ny','hy','rz','ry'])delete x.o[q]}
for(const x of out)if([18,26,27,28,30].includes(x.i))for(const q of ['b','f','bx','fx'])delete x.o[q];
const THEM=[[.86,{b:104,f:84,bx:.42,fx:.22}],[.98,{b:99,f:42,bx:.46,fx:.05}]];
const L=out.map(x=>`[${+(x.t-.03).toFixed(3)}, ${JSON.stringify(x.o).replace(/"/g,'').replace(/,/g,', ').replace(/:/g,': ')}]`);for(const [t,o] of THEM){let k=L.findIndex(l=>+l.slice(1).split(',')[0]>t);if(k<0)k=L.length;L.splice(k,0,`[${t}, ${JSON.stringify(o).replace(/"/g,'').replace(/,/g,', ').replace(/:/g,': ')}]`)}const c=out.at(-1).o,CV=c.v>180?', v: DUNG.v + 360':c.v<-180?', v: DUNG.v - 360':'';
const ma=`  // one_handed_sword_slash: khung do máy ép theo hình nộm khớp cầu (tools/thu/goc3d/ep_mau/nom.py), không sửa tay
  R.kd_cheo_xuong = { ten: 'Chém xả chéo', vao: .20, cham: .33, ra: .68, thuc: 1, kv: [.23, .50], k: [[0, { ...DUNG, kt: 1 }],\n    ${L.join(',\n    ')},\n    [1.10, ${CV?'{ ...DUNG'+CV+' }':'DUNG'}]] };\n`;
let s=fs.readFileSync(P+'goc_kiem_c.js','utf8');const a=s.indexOf('  // KIEM01'),a2=a<0?s.indexOf('  // one_handed_sword_slash'):a,b=s.indexOf('  // KIEM05');s=s.slice(0,a2)+ma+s.slice(b);fs.writeFileSync(P+'goc_kiem_c.js',s);
let g=fs.readFileSync(P+'goc_nga.js','utf8');if(!g.includes('KEY[id].thuc'))g=g.replace('DC[id] = haY(lapKenh(KEY[id].k));','DC[id] = KEY[id].thuc ? lapKenh(KEY[id].k) : haY(lapKenh(KEY[id].k));');fs.writeFileSync(P+'goc_nga.js',g);
