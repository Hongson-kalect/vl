// khung phat lai -> khung goc (theo nhip dang luu trong nan/<id>.json), cho vid_canh.py: TEN=_vc node chay.mjs <ra> nam vid_canh.js <id>
const {nhipSua}=await import('./goc_nan.js'),J=await(await fetch('nan/'+ID+'.json',{cache:'no-store'})).json(),B=nhipSua(J.sua),n=Math.round(B.T);
return{anh:{},so:{txt:'T '+(B.T/60).toFixed(3),goc:Array.from({length:n+1},(_,i)=>+B.goc(Math.min(B.T,i)).toFixed(2))}};
