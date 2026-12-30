# Doc dong_tac.txt + chuoi.txt -> DANH-SACH-HOC-SF.md va trang tai/hoc_sf.html (co dai khung hinh, khong commit)
import re,glob,base64,io,html,os
from PIL import Image
G=os.path.dirname(os.path.abspath(__file__)); P=G+'/../'; SF=P+'tai/sf/'
VID={'v1':'GtTChwLVVdU','v2':'KK3tHTT-fD4','v3':'5jFJoWegTv8','v4':'28GUREpbFjk','v5':'thP1mSk_nq4'}
DANG={'O':'thủ thế','C':'trên cao','H':'sát đất','S':'phía sau','T':'vươn trước','K':'trên không'}
B={} # tam: (video,t0,buoc,cot,cw,ch,so khung)
for n,t,b in [(52,28,.1625),(53,47.5,.15625),(54,60,.175),(55,74,.1875),(56,89,.18125),(57,801.5,.13125),(58,812,.1375),(59,1250.5,.14375),(60,1262,.14375),(61,1275,.1375),(62,1286,.1375),(63,1085,.1625),(64,1098,.1875),(65,1038,.1875),(66,453,.21875),(67,1324,.25),(68,583,.2),(69,1015,.2625),(71,1062.5,.10625),(72,1209,.25),(74,104,.3125),(75,390,.1875),(76,411,.25),(77,431,.225),(78,664,.25),(79,684,.25),(80,760,.25),(81,780,.25),(82,880,.25),(83,622,.2875),(84,994,.225),(85,599,.25),(86,486,.3125),(87,536,.3),(88,560,.1625),(89,724,.4375),(90,903,.3125),(91,928,.3125),(92,953,.5125),(93,1112,.2375),(94,1131,.4),(95,1163,.4125),(96,1229,.2375),(97,1344,.25),(98,1364,.575),(99,1410,.5875),(100,129,.5375),(101,338,.65)]:
    B[glob.glob(SF+'%03d_*'%n)[0]]=('v1',t,b,10,121.2,91.6,80)
for n,t,b,h,k in [(12,5,1/6,101.5,56),(13,17,1/6,101.5,56),(14,29,1/6,101.5,56),(15,41,1/6,85,64),(16,50.9,.1,85,48),(17,55.5,.15,85,64),(18,67.5,.15,85,64),(19,90,.15,85,64),(20,102,.15,85,64),(21,114,.3,85,64)]:
    B[glob.glob(SF+'%03d_*'%n)[0]]=('v3',t,b,8,151.4,h,k)
for n,t,b in [('t9xqfb',470,.25),('ykpqsp',514,22/104),('ccr15u',645,18/64),('cahust',704,21/104),('eh4kos',827,22/104),('zdgbb4',850,30/104),('h8tmzv',1052,33/104),('40hed4',1297,.25),('sly4yj',572,11/64),('uhclsm',172,44/104),('buco0v',216,46/104),('4uiqe2',281,41/104),('06pgcn',40,.125)]:
    f=glob.glob(SF+'bu_*%s*'%n)
    if f: B[f[0]]=('v1',t,b,8,128,60,56 if f[0].endswith('png') else 96)
for n,t,b in [(4,5,.4444),(5,32,.5556),(6,88,.5926),(7,120,.7595)]:
    B[glob.glob(SF+'%03d_*'%n)[0]]=('v4',t,b,6,201.3,68.4,54)
M={}
def mo(f,w):
    im=Image.open(f).convert('RGB')
    if w==128: im.paste((255,255,255),(1006,0,im.width,im.height)) # che thanh cuon
    return im
def dai(v,a,b):
    best=None
    for f,(vv,t,s,c,w,h,k) in B.items():
        if vv!=v: continue
        ks=[i for i in range(k) if a-.02<=t+i*s<=b+.02]
        diem=len(ks)
        if diem>=2 and (best is None or min(diem,8)*w>best[0]): best=(min(diem,8)*w,f,ks)
    if not best: return None
    _,f,ks=best; vv,t,s,c,w,h,k=B[f]
    if len(ks)>8: ks=[ks[round(i*(len(ks)-1)/7)] for i in range(8)]
    im=M.get(f) or M.setdefault(f,mo(f,w)); H=92; W=round(w*H/h) if w==128 else round(w); hh=H if w==128 else round(h)
    o=Image.new('RGB',(W*len(ks),hh))
    for i,x in enumerate(ks):
        X=x%c*w; Y=x//c*h; o.paste(im.crop((round(X),round(Y),round(X+w),round(Y+h))).resize((W,hh)),(i*W,0))
    q=io.BytesIO(); o.save(q,'WEBP',quality=62); return base64.b64encode(q.getvalue()).decode()
nhom=[]; D={}
for l in open(G+'/dong_tac.txt',encoding='utf-8'):
    l=l.strip()
    if l.startswith('## '): _,m,t=l.split(' ',2); nhom.append((m,t,[])); continue
    if not l or l[0]=='#': continue
    p=[x.strip() for x in l.split('|')]; v,a,b,goc=p[0].split(' ',3); d,z=p[3].split()
    m,_,ds=nhom[-1]; e=dict(id='%s%02d'%(m,len(ds)+1),v=v,a=float(a),b=float(b),goc=goc,mo=p[1],vai=p[2],d=d,z=z,url='https://youtu.be/%s?t=%d'%(VID[v],int(float(a))))
    assert e['b']>e['a'] and d in DANG and z in DANG,l
    ds.append(e); D[e['id']]=e
ch=[]
for l in open(G+'/chuoi.txt',encoding='utf-8'):
    if not l.strip(): continue
    t,s=l.split('|'); m,t=t.strip().split(' ',1); ch.append((m,t,s.strip()))
def tach(s): # tach phan '=...' o cuoi
    a,_,r=s.partition('='); return a.split(),r.strip()
hop=lambda x,y: x==y or 'O' in (x,y) or (x,y) in (('T','S'),('C','K'),('K','C'))
def mot(m,t,s):
    ids,r=tach(s); o=[]
    for i,x in enumerate(ids):
        e=D[x]
        if i: o.append('→' if hop(D[ids[i-1]]['z'],e['d']) else '⇢')
        o.append(x)
    return o+(['→',r] if r else [])
g=lambda x:('%.1f'%x).replace('.',',')
n=sum(len(x[2]) for x in nhom); duy=len({(e['v'],e['a']) for e in D.values()})
md=['# Danh sách động tác nên học từ Shadow Fight (2026-12-30)','',
'Chỉ nhìn vào Shadow Fight, chưa đối chiếu với kho đang có. %d dòng, %d đoạn video khác nhau (một đoạn có thể dùng cho vài loại vũ khí).'%(n,duy),'',
'- Bản có dải khung hình: `tools/thu/goc3d/tai/hoc_sf.html` (ở máy, không commit vì là hình của người khác). Sửa danh sách ở `sf/dong_tac.txt`, `sf/chuoi.txt` rồi chạy `python sf/dung.py`.',
'- Link mở đúng giây nguyên; cột «Giây» là khoảng chính xác. Trên YouTube bấm `,` `.` để đi từng khung.',
'- «Đà → dừng»: vũ khí ở đâu lúc lấy đà và lúc xong đòn. Dừng của đòn trước trùng đà của đòn sau thì ghép thẳng.',
'- Mô tả là do Claude nhìn khung hình (cách nhau 0,1 đến 0,6 giây). Trước khi dựng đòn nào vẫn phải xem lại đoạn đó ở bước dày hơn. Các dòng video đá có hiệu ứng (v4) nhìn ở khung thưa nhất.',
'- Chỉ học dáng và nhịp, tự dựng lại; không lấy dữ liệu, tên chiêu, hình của họ.','','## Chuỗi combo mẫu','',
'→ ghép thẳng; ⇢ cần một nhịp chuyển ngắn (dáng dừng khác dáng lấy đà).','']
for m,t,s in ch: md.append('- **%s**: %s'%(t,' '.join(mot(m,t,s))))
for m,t,ds in nhom:
    md+=['','## %s (%d)'%(t,len(ds)),'','| Mã | Giây | Trong video | Động tác | Vai | Đà → dừng |','|---|---|---|---|---|---|']
    for e in ds: md.append('| %s | [%s–%s](%s) | %s | %s | %s | %s → %s |'%(e['id'],g(e['a']),g(e['b']),e['url'],e['goc'],e['mo'],e['vai'],DANG[e['d']],DANG[e['z']]))
md+=['','## Nguồn','']+['- %s: https://www.youtube.com/watch?v=%s'%(k,VID[k]) for k in ('v1','v3','v4')]+['- Chiêu vũ khí Shadow Fight 3 (nền tối, chưa bóc từng động tác): https://www.youtube.com/watch?v='+VID['v5']]
open(P+'DANH-SACH-HOC-SF.md','w',encoding='utf-8',newline='\n').write('\n'.join(md)+'\n')
thieu=[]; h=[]
for m,t,ds in nhom:
    h.append('<section id="%s"><h2>%s <small>%d</small></h2>'%(m,t,len(ds)))
    for mm,tt,s in ch:
        if mm==m: h.append('<p class=c><b>%s</b> '%html.escape(tt)+' '.join('<a href="#%s">%s</a>'%(x,x) if x in D else html.escape(x) for x in mot(mm,tt,s))+'</p>')
    for e in ds:
        a=dai(e['v'],e['a'],e['b'])
        if not a: thieu.append((e['id'],e['v'],e['a']))
        h.append('<article id="%s" data-v="%s"><div class=t><b>%s</b><i>%s</i><span>%s → %s</span><a href="%s" target=_blank>▶ %s–%s</a></div><p>%s <em>(%s)</em></p>%s</article>'%(e['id'],e['vai'],e['id'],e['vai'],DANG[e['d']],DANG[e['z']],e['url'],g(e['a']),g(e['b']),html.escape(e['mo']),e['goc'],'<div class=k><img loading=lazy src="data:image/webp;base64,%s"></div>'%a if a else ''))
    h.append('</section>')
vai=sorted({e['vai'] for e in D.values()})
open(P+'tai/hoc_sf.html','w',encoding='utf-8').write('''<!DOCTYPE html><html lang=vi><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Động tác học từ Shadow Fight</title><style>
body{margin:0;font:15px/1.45 system-ui;background:#f4f1ea;color:#23211d}header{position:sticky;top:0;background:#f4f1ea;border-bottom:1px solid #cfc8b8;padding:8px 12px;z-index:2;display:flex;gap:8px}select{font:inherit;padding:8px;flex:1;min-width:0;background:#fff;border:1px solid #b9b09c;border-radius:4px;color:inherit}
main{max-width:1000px;margin:auto;padding:0 12px 60px}h2{margin:28px 0 8px;scroll-margin-top:64px}h2 small{color:#857c69;font-weight:400}section{scroll-margin-top:50px}article{border-top:1px solid #d9d2c3;padding:10px 0;scroll-margin-top:60px}article:target{background:#ffeebf}.t{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}.t i{font-style:normal;background:#8c2f22;color:#fff;border-radius:3px;padding:0 7px}.t span{color:#6b6352}.t a{margin-left:auto;padding:6px 0}a{color:#8c2f22}p{margin:4px 0 8px}em{color:#857c69;font-style:normal}.k{overflow-x:auto}.k img{display:block;height:92px}.c{background:#e9e2d2;padding:8px 10px;border-radius:4px}[hidden]{display:none}</style>
<header><select id=n onchange="document.getElementById(this.value).scrollIntoView()">'''+''.join('<option value=%s>%s (%d)</option>'%(m,t,len(d)) for m,t,d in nhom)+'</select><select id=v onchange="document.querySelectorAll(\'article\').forEach(a=>a.hidden=this.value&&a.dataset.v!=this.value)"><option value="">Mọi vai</option>'+''.join('<option>%s</option>'%x for x in vai)+'</select></header><main>'+''.join(h)+'</main></html>')
print(n,'dong,',duy,'doan;', {t:len(d) for _,t,d in nhom}); print('thieu hinh',thieu)
for m,t,s in ch: print(t,'|',' '.join(mot(m,t,s)))
