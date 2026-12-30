# python the_don.py <thu muc ket qua the.js>: gop chu (the_don.json, nguoi sua duoc) voi so do may -> THE-DON.md
import json,sys,os
H=os.path.dirname(os.path.abspath(__file__));C=json.load(open(H+'/the_don.json',encoding='utf-8'));D=json.load(open(sys.argv[1]+'/nam.json',encoding='utf-8'));T=D['the']
s=lambda x:str(x).replace('.',',');q=lambda a:f'{s(a[0])}–{s(a[1])}'
o=['# Thẻ đòn','','Sinh bởi `ep_mau/bo/the_don.py`. Chữ sửa ở `the_don.json`; số do máy đo trên bản phát lại (giây, mét), không sửa tay.','']
for i,c in C['don'].items():
    t=T.get(i)
    o+=[f"## {c['ten']} (`{i}`)",'',c['mo_ta'],'',f"- Mẫu: {c['mau']}",f"- Vũ khí: {c['vu_khi']}",f"- Tag: {', '.join(c['tag'])}"]
    if t:o+=[f"- Quãng bắt đầu {q(t['bat_dau'])}, đánh {q(t['danh'])}, quãng kết thúc {q(t['ket_thuc'])}",f"- Lấy đà: {t['the_lay_da']}. Dừng: {t['the_dung']}",f"- Tầm {s(t['tam_m'])} m, người dời tới {s(t['tien_m'])} m"]
    o+=['']
o+=['## Chỗ nối','','Khớp thẳng = trong quãng kết thúc của đòn trước có dáng gần trùng một dáng trong quãng bắt đầu của đòn sau (kiếm lệch dưới 35 độ, tay dưới 0,22 m, ngực dưới 35 độ, hông dưới 0,14 m). Không khớp thì đi từ đầu quãng kết thúc, qua một dáng trung gian.','','| Đòn trước | Đòn sau | Cách nối | Rời ở | Vào ở |','|---|---|---|---|---|']
ten=lambda i:C['don'][i]['ten'] if i in C['don'] else i
for n in D['noi']:o+=[f"| {ten(n['a'])} | {ten(n['b'])} | {'khớp thẳng' if n['khop'] else 'qua dáng trung gian'} | {s(n['roi_a'])} | {s(n['vao_b'])} |"]
o+=['','## Thứ tự làm đòn kiếm','','Đòn giống đòn đã xong thì làm trước, để dùng lại bảng số.','']+[f'{k+1}. {x}' for k,x in enumerate(C['thu_tu'])]+['']
open(H+'/../../THE-DON.md','w',encoding='utf-8',newline='\n').write('\n'.join(o))
