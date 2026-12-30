# python bang.py <ra> <nam|nu> [buoc]: ghep khung phat lai thanh mot anh ra/bang.jpg
import sys,glob;from PIL import Image
RA,AI=sys.argv[1:3];B=int(sys.argv[3]) if len(sys.argv)>3 else 2;import json;N=json.load(open(f'{RA}/{AI}_do.json'))['N'];L=list(range(0,N+1,B));C=8
o=Image.new('RGB',(C*250,177*((len(L)+C-1)//C)))
for k,n in enumerate(L):
    im=Image.open(f'{RA}/{AI}_q{n//20}.jpg');i=n%20;o.paste(im.crop((i%4*720,i//4*500,i%4*720+720,i//4*500+500)).resize((250,174)),(k%C*250,k//C*177))
o.save(RA+'/bang.jpg')
