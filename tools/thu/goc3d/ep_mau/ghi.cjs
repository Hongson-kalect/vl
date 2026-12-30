const fs=require('fs'),P='D:/Code/Game/thu_tran_3d/';const out=JSON.parse(fs.readFileSync('f2/nam.json')).out;
const L=out.map(x=>{const o={...x.o};if(x.t===.20)o.ry=.05;if(x.t===.867)o.v+=360;if(x.t===.80&&o.v<0)o.v+=360;return `[${+(x.t-.03).toFixed(3)}, ${JSON.stringify(o).replace(/"/g,'').replace(/,/g,', ').replace(/:/g,': ')}]`});
const ma=`  // one_handed_sword_slash: khung do máy ép khớp điểm trên từng hình mẫu (tools/thu/goc3d/ep_mau), không sửa tay
  R.kd_cheo_xuong = { ten: 'Chém xả chéo', vao: .20, cham: .33, ra: .72, thuc: 1, kv: [.23, .50], k: [[0, DUNG],\n    ${L.join(',\n    ')},\n    [.97, { ...DUNG, v: DUNG.v + 360 }]] };\n`;
let s=fs.readFileSync(P+'goc_kiem_c.js','utf8');const a=s.indexOf('  // KIEM01'),a2=a<0?s.indexOf('  // one_handed_sword_slash'):a,b=s.indexOf('  // KIEM05');s=s.slice(0,a2)+ma+s.slice(b);fs.writeFileSync(P+'goc_kiem_c.js',s);
let g=fs.readFileSync(P+'goc_nga.js','utf8');if(!g.includes('KEY[id].thuc'))g=g.replace('DC[id] = haY(lapKenh(KEY[id].k));','DC[id] = KEY[id].thuc ? lapKenh(KEY[id].k) : haY(lapKenh(KEY[id].k));');fs.writeFileSync(P+'goc_nga.js',g);
