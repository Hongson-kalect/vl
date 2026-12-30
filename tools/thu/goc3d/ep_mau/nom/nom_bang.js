const TS=[6,10,13,15,17,19,21,23,25,27,29,33,40,45,49,54],ds=[];for(const m of [0,1,2])for(let a=0;a<16;a++)ds.push({i:TS[a],g:[1.571,.5][m]||0,tren:m===2});
const thu=[];for(const p of [0,8])for(const m of [0,1,2])for(let a=0;a<8;a++)thu.push(ds[m*16+p+a]);
return{anh:{bang:VENOM.ve(thu,8,220,230).toDataURL('image/jpeg',.92)},so:{txt:'ok'}};
