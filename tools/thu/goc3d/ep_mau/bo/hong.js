// Phong to hong: hang 1 nhin ngang (+x), 2 ben kia (-x), 3 cheo truoc, 4 cheo sau. Moc theo M_.soi hoac mac dinh; ID co the la id khac de so
await BANG([[ID,0,.01,-1.1,AI]],2);const T=THREE_,L=[0,.2,.27,.33,.43,.6,.77,.9],ds=[];for(const g of [90,-90,35,215])for(const t of L)ds.push([ID,t,g/57.3,AI]);
await CHUP(ds,8,300,280,(cam,n,g)=>{const p=new T.Vector3().setFromMatrixPosition(n.B.Hips.matrixWorld);cam.position.set(p.x+Math.sin(g)*5,p.y+.5,p.z+Math.cos(g)*5);cam.lookAt(p.x,p.y-.02,p.z);cam.fov=10;cam.updateProjectionMatrix()});
return{anh:{hong:document.querySelector('canvas').toDataURL('image/jpeg',.9)},so:{txt:'ok'}};
