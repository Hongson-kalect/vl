const id='kd_cheo_xuong',s=.822,m2=await import('./goc_2d.js');await BANG([[id,0,.01]],2);const N=68,anh={};
for(let a=0,j=0;a<N;a+=20,j++){const ds=[];for(let i=a;i<Math.min(N,a+20);i++)ds.push([id,i/60,i,AI]);await CHUP(ds,4,720,500,(cam)=>{cam.position.set(20*s,1.05*s,.42*s);cam.lookAt(0,1.05*s,.42*s);cam.fov=2*Math.atan(1.14/20)*57.3;cam.updateProjectionMatrix()});anh['q'+j]=document.querySelector('canvas').toDataURL('image/jpeg',.9)}
return{anh,so:{txt:id+' '+m2.dai2(id,AI),N}};
