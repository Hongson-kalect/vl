# cham.txt + tai/kho/*.jpg -> CHAM-KHO.md va tai/cham_kho.html
import json,re,io,base64,os,html
from PIL import Image
G=os.path.dirname(os.path.abspath(__file__));P=G+'/../'
D=json.load(open(P+'tai/kho/do.json',encoding='utf-8'));T={e['k']:e for e in D}
sf=open(P+'tai/hoc_sf.html',encoding='utf-8').read()
U=dict(re.findall(r'\| (\w+) \| \[[^\]]+\]\(([^)]+)\)',open(P+'DANH-SACH-HOC-SF.md',encoding='utf-8').read()))
TEN={'dat':'Đạt','sua':'Cần sửa','lam':'Làm lại','bo':'Bỏ'};R={}
for l in open(G+'/cham.txt',encoding='utf-8'):
    if l[0]=='#' or not l.strip(): continue
    m,ly,ds=[x.strip() for x in l.split('|')]
    for x in ds.split():
        k,_,s=x.partition(':');assert k in T,k;assert k not in R,'trùng '+k;assert not s or s in U,s;R[k]=(m,ly,s)
thieu=[k for k in T if k not in R];assert not thieu,thieu
def nh(k):
    if k.startswith(('kd_','sf_')) or k in 'phi_xoay_dam kk_manh kk_nhe dam_ba xoay_toi thanh_phong gat_phan'.split(): return 'Kiếm'
    for a,b in (('dao_','Đao'),('th_','Thương'),('cn_','Côn'),('cy_','Chùy'),('dn_','Song chủy'),('sk_','Song kiếm'),('qt_','Quạt'),('nh_','Kiếm Nhật'),('pd_','Phi đao'),('vq_','Vật, quật'),('tr_','Trúng đòn, đứng dậy')):
        if k.startswith(a): return b
    if re.match(r'da_|q_(da|dap|xoay_dap|xoay_liem)(_|$)',k) and not k.startswith(('q_dam')): return 'Đá'
    if k.startswith(('q_dam','q_moc','q_cho','q_xoay','q_chuong','q_song','q_goi','q_nhay','q_luot')) or k in('ket_an','van_khi','diem_chi'): return 'Quyền, chưởng'
    return 'Thế, di chuyển, sinh hoạt'
NH={}
for e in D: NH.setdefault(nh(e['k']),[]).append(e['k'])
tong={m:sum(r[0]==m for r in R.values()) for m in TEN}
md=['# Chấm kho động tác so với Shadow Fight (2026-12-30)','','299 động tác trong trang nối đòn, mỗi cái xem 8 khung, đặt cạnh mẫu ở `DANH-SACH-HOC-SF.md`. Chấm dáng, biên độ, lực. Ảnh tĩnh không lộ giật hay rung, nên «đạt» là đạt về dáng, chưa phải đã duyệt chuyển động.','',
'Trang có hình: `tai/cham_kho.html` (chỉ ở máy). Sửa ở `sf/cham.txt`, chạy `python sf/cham.py`; chụp lại kho: `node sf/chup_kho.mjs <thư mục> 0` và `… 1` chạy song song.','','| Nhóm | Đạt | Cần sửa | Làm lại | Bỏ |','|---|---|---|---|---|']
for g,ks in NH.items(): md.append('| %s | '%g+' | '.join(str(sum(R[k][0]==m for k in ks)) for m in TEN)+' |')
md.append('| **Tổng** | '+' | '.join('**%d**'%tong[m] for m in TEN)+' |')
for m in ('lam','sua','bo','dat'):
    md+=['','## %s (%d)'%(TEN[m],tong[m]),'']; L={}
    for k,(mm,ly,s) in R.items():
        if mm==m: L.setdefault(ly,[]).append('%s `%s`%s'%(T[k]['ten'],k,' (mẫu [%s](%s))'%(s,U[s]) if s else ''))
    md+=['- **%s:** %s.'%(a,'; '.join(b)) for a,b in L.items()]
open(P+'CHAM-KHO.md','w',encoding='utf-8',newline='\n').write('\n'.join(md)+'\n')
def anh(k):
    im=Image.open(P+'tai/kho/'+k+'.jpg').convert('RGB');im=im.crop((0,12,im.width,168)).resize((960,110));b=io.BytesIO();im.save(b,'WEBP',quality=60);return base64.b64encode(b.getvalue()).decode()
h=[]
for g,ks in NH.items():
    h.append('<h2 id="n%d">%s <small>%d</small></h2>'%(len(h),g,len(ks)));
    for k in sorted(ks,key=lambda k:('lam','sua','bo','dat').index(R[k][0])):
        m,ly,s=R[k];mau=re.search(r'<article id="%s".*?</article>'%s,sf,re.S) if s else None;b=re.search(r'base64,([^"]+)',mau[0]) if mau else None
        h.append('<article data-m="%s"><div class=t><b>%s</b><i class=%s>%s</i></div><p>%s</p><div class=k><img loading=lazy src="data:image/webp;base64,%s"></div>%s</article>'%(m,html.escape(T[k]['ten']),m,TEN[m],ly,anh(k),('<p class=m>Mẫu %s · <a href="%s" target=_blank>▶ xem video</a></p>'%(s,U[s])+('<div class=k><img loading=lazy src="data:image/webp;base64,%s"></div>'%b[1] if b else '')) if s else ''))
nh_=[x for x in h if x.startswith('<h2')]
open(P+'tai/cham_kho.html','w',encoding='utf-8').write('''<!DOCTYPE html><html lang=vi><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Chấm kho động tác</title><style>body{margin:0;font:15px/1.45 system-ui;background:#f4f1ea;color:#23211d}header{position:sticky;top:0;background:#f4f1ea;border-bottom:1px solid #cfc8b8;padding:8px 12px;z-index:2;display:flex;gap:8px}select{font:inherit;padding:8px;flex:1;min-width:0;background:#fff;border:1px solid #b9b09c;border-radius:4px;color:inherit}main{max-width:1000px;margin:auto;padding:0 12px 60px}h2{margin:28px 0 8px;scroll-margin-top:64px}small{color:#857c69;font-weight:400}article{border-top:1px solid #d9d2c3;padding:10px 0}.t{display:flex;gap:12px;align-items:center}i{font-style:normal;color:#fff;border-radius:3px;padding:0 8px}.dat{background:#3f6b45}.sua{background:#9a6a12}.lam{background:#8c2f22}.bo{background:#5d5a55}p{margin:4px 0 6px}.m{color:#6b6352;margin-top:8px}a{color:#8c2f22}.k{overflow-x:auto}.k img{display:block;height:92px}[hidden]{display:none}</style><header><select onchange="document.getElementById(this.value).scrollIntoView()">'''+''.join('<option value=%s>%s</option>'%(re.search(r'id="(\w+)"',x)[1],re.search(r'>([^<]+) <',x)[1]) for x in nh_)+'</select><select onchange="document.querySelectorAll(\'article\').forEach(a=>a.hidden=this.value&&a.dataset.m!=this.value)"><option value="">Tất cả (299)</option>'+''.join('<option value=%s>%s (%d)</option>'%(m,TEN[m],tong[m]) for m in ('lam','sua','bo','dat'))+'</select></header><main>'+''.join(h)+'</main></html>')
print(tong);print('\n'.join(md[6:25]))
