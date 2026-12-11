# Ghép liên kích đao 10 nhát từ các đao pháp đã duyệt. Chạy lại sau khi sửa đòn gốc: python bo/ghep_lk.py
import json
p='xuong2n/dong_tac.json'; d=json.load(open(p,encoding='utf-8')); D=d['DONG']; THE=D['thu_dao']['k'][0][1]
# (đòn gốc, từ giây, đến giây, hệ số thời gian, giây nối)
DOAN=[(0,0.00,0.35,.90,0),      # 1 bổ
      (0,0.54,0.70,.90,.09),    # 2 hất ngược
      (2,0.13,0.86,.80,.08),    # 3 4 5 lướt ba nhát
      (5,0.45,0.85,.85,.09),    # 6 hất cao, 7 quét ngang
      (3,0.80,0.97,.95,.12),    # 8 quét thấp
      (4,0.77,0.93,1.0,.10),    # 9 hất tung
      (7,0.21,2.10,1.0,.12)]    # 10 trảm nhạc
CO_GX=.55   # thu ngắn quãng tiến để cả chuỗi không chạy khỏi sân
ra,cham,t,x,truoc=[],[],0.0,0.0,None
for i,(m,a,b,he,noi) in enumerate(DOAN):
    G=D[f'dm_dao_chieu{m}']; ks=[k for k in G['k'] if a-1e-6<=k[0]<=b+1e-6]
    t0=t+noi; g0=ks[0][1].get('gx',0); bu={}
    if truoc:                     # góc tay đi đường ngắn nhất khi nối (một số đòn gốc lệch 360°)
        for c in ('au','af','bu','bf'): bu[c]=360*round((truoc[c]-ks[0][1].get(c,THE[c]))/360)
    for j,k in enumerate(ks):
        o={**THE,**k[1]}
        for c,v in bu.items(): o[c]=o[c]+v
        o['gx']=round(x+(k[1].get('gx',0)-g0)*CO_GX,1)
        t=round(t0+(k[0]-ks[0][0])*he,4)
        if ra and t<=ra[-1][0]: t=round(ra[-1][0]+.001,4)
        ra.append([t,o,'tron' if j==0 else (k[2] if len(k)>2 else 'thang')]+k[3:])
        truoc=o
    x=truoc['gx']
    cham+=[round(t0+(c-ks[0][0])*he,3) for c in G['cham'] if a<=c<=b]
assert len(cham)==10, cham
D['lk_dao10']={'ten':'Cuồng Đao Thập Liên Trảm','vk':'dao','tien':True,'sua':True,'luong_bong':True,'cham':cham,'k':ra}
json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('dài',ra[-1][0],'gx',x,'chạm',cham)
