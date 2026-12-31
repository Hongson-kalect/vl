# python xem_khung.py <ra>/mink <ra.jpg> <tối đa 8 khung,...>: phóng to nhân vật, hàng trên nhìn ngang, hàng dưới chéo trước
import sys;from PIL import Image
R,O,F=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3].split(',')];o=Image.new('RGB',(230*len(F),520))
for r,v in enumerate('ab'):
    for c,i in enumerate(F):x,y=i%8*420,i%16//8*420;o.paste(Image.open(f'{R}/p{i//16}/nam_{v}5.jpg').crop((x+95,y+90,x+325,y+350)),(c*230,r*260))
o.save(O,quality=92)
