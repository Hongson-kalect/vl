# python chuan_nom.py <id> <ra>: nom1 rồi thêm mốc và tham số ghép (mau/<id>.json: nom) cho so_que.js DOAN=4; chia khúc 16 khung vào <ra>/p0.. để quay video
import json,os,sys,subprocess
ID,R=sys.argv[1:3];subprocess.run([sys.executable,'nom1.py',ID,R],check=True,capture_output=True);d=json.load(open(R+'/nom.json'));m=json.load(open(f'mau/{ID}.json',encoding='utf-8'));N=len(d['k'])
d['moc']=sorted({0,N-1}|{min(N-1,round(k['t']*60)) for k in m['k']});d.update(m['nom']);json.dump(d,open(R+'/nom.json','w'));n=(N+15)//16
for p in range(n):os.makedirs(f'{R}/p{p}',exist_ok=True);d['video']=[p*16,p*16+16];json.dump(d,open(f'{R}/p{p}/nom.json','w'))
print('khung',N,'khuc',n,'moc',d['moc'])
