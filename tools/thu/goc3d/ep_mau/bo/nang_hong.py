# python nang_hong.py <id> <thư mục ra>: tính độ nâng hông để gối chân trụ đạt góc mong muốn ở từng mốc (GOI trong mau/<id>.py), ghi lại dòng NANG
import sys,re,json,subprocess,math,numpy as np
ID,RA=sys.argv[1:3];P=f'mau/{ID}.py'
for lan in range(4):
    s=open(P,encoding='utf-8').read();g={"np":np};exec(re.search(r'^NANG=.*$',s,re.M)[0]+'\n'+re.search(r'^GOI=.*$',s,re.M)[0]+'\n'+re.search(r'^GI=.*?(?=#|$)',s,re.M)[0]+'\n'+re.search(r'^G=lambda t:[^;]*',s,re.M)[0],g);N=g['NANG']
    subprocess.run([sys.executable,P]);subprocess.run([sys.executable,'nom1.py',ID,RA],capture_output=True);K=json.load(open(RA+'/nom.json'))['k'];o=[]
    for t,(c,goi) in g['GOI'].items():
        J={a:np.array(b) for a,b in K[min(len(K)-1,round(g['G'](t)*60))]['J'].items()};h,a=J['h'+c],J['a'+c];x=math.degrees(math.acos((J['g'+c]-h)@(a-J['g'+c])/.47/.53));L=math.sqrt(.47**2+.53**2+2*.47*.53*math.cos(math.radians(goi)));ng=math.hypot(h[0]-a[0],h[2]-a[2]);y=a[1]+math.sqrt(max(.01,L*L-ng*ng));N[t]=round(float(N.get(t,0)+(y-h[1])*.9),3);o.append((t,c,round(x),goi))
    print(o);s=re.sub(r'^NANG=.*$',lambda m:'NANG='+repr(N),s,flags=re.M);open(P,'w',encoding='utf-8').write(s)
subprocess.run([sys.executable,P]);subprocess.run([sys.executable,'nom1.py',ID,RA],capture_output=True);print(N);K=json.load(open(RA+'/nom.json'))['k'];print('hong cao',[round(k['J']['hong'][1],2) for k in K[::3]])
