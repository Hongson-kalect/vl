# python luoi.py <ra> [nam|nu]: ghép ảnh của luoi.js thành <ra>/luoi.jpg; mỗi cặp hàng: nhìn ngang (đã lật cho địch ở bên phải), nhìn từ trước
import sys,json,math;from PIL import Image,ImageOps,ImageDraw
R=sys.argv[1];A=sys.argv[2] if len(sys.argv)>2 else 'nam';ds=json.load(open(f'{R}/{A}_luoi.json'))['ds'];C=8;w=240;H=math.ceil(len(ds)/C);o=Image.new('RGB',(C*w,H*w*2));d=ImageDraw.Draw(o);M={}
for n,i in enumerate(ds):
    X,Y=n%C*w,n//C*w*2
    for r,t in enumerate('ab'):
        k=t+str(n//24);S=M.setdefault(k,Image.open(f'{R}/{A}_{k}.jpg'));c=S.width//6;j=n%24;q=S.crop((j%6*c,j//6*c,j%6*c+c,j//6*c+c));q=(ImageOps.mirror(q) if t=='a' else q).resize((w,w));o.paste(q,(X,Y+r*w))
    d.text((X+4,Y+24),f'{i}  {i/60:.2f}s',fill='red')
o.save(f'{R}/luoi.jpg',quality=88);print(o.size)
