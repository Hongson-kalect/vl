"""Lớp vùng yêu thú (trong nước / vô chủ) + bản đồ lớn tô màu (HTML tự chứa).
Vào: du_lieu/ban_do.json, the_luc.json, pham_vi.json, hung_thu.json, vung_dem_cam_dia.json.
Ra: du_lieu/vung_yeu_thu.json, 07-vung-yeu-thu.md, ban_do/ban_do_lon.html.  Chạy sau t137.
Toạ độ vùng yêu thú là BẢN NHÁP (cùng hệ toạ độ tạm của bản đồ)."""
import json, base64, io, math, collections
import numpy as np
from PIL import Image, ImageFilter
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda p: json.load(open(p, encoding='utf-8'))
B = J(D + r'\ban_do.json'); T = {d['id']: d for d in J(D + r'\the_luc.json')}; SC = J(D + r'\pham_vi.json'); HT = {h['ten']: h for h in J(D + r'\hung_thu.json')}; CD = {c['ma']: c for c in J(D + r'\vung_dem_cam_dia.json')}
NODE = {n['id']: n for n in B['nut']}
# ---------- vùng yêu thú ----------
# (id, tên, loại 'vo_chu'|'trong_nuoc', nước (trong_nuoc) hoặc None, (x,y,r) hoặc None, [loài], nguồn)
Z = [('VY-01', 'Nhạn Môn Huyết Quan Cổ Chiến Trường', 'vo_chu', None, (43.7, 33, 5), ['Kim Điêu Liệp Phong'], 'CĐ-01'),
     ('VY-02', 'Hắc Thủy Độc Chướng Đầm Lầy', 'vo_chu', None, (58, 80, 7), ['Xích Lân Cự Mãng', 'Huyết Chu Độc Tướng'], 'CĐ-02'),
     ('VY-03', 'Tử Vực Bão Cát Vàng Cổ Thành', 'vo_chu', None, (16, 44, 6), ['Hắc Giáp Địa Tích', 'Viêm Nham Cự Quy'], 'CĐ-03'),
     ('VY-04', 'Vạn Kiếp Tuyệt Bích Hạp Cốc (Thập Vạn Đại Sơn)', 'vo_chu', None, (22, 90, 6), ['Bạch Mao Viễn Cổ Viên'], 'CĐ-04'),
     ('VY-05', 'Ma Quỷ Tiêu Thất Tinh Hải Vực', 'vo_chu', None, (82, 66, 8), ['Cự Thể Kình Ngư'], 'CĐ-05'),
     ('VY-06', 'Hoàng Tuyền Phong Ma Cổ Mộ (Hoàng Long)', 'vo_chu', None, (52, 25, 4), ['Kim Điêu Liệp Phong'], 'CĐ-06'),
     ('VY-07', 'Động Băng Vĩnh Cửu (vùng đệm Thiết Lân–Tuyết Sơn)', 'vo_chu', None, (24, 12, 5), ['Băng Tinh Mãng Xà'], 'hung_thu.dia_ban'),
     ('VY-08', 'Cực Bắc Vô Chủ Cấm Địa', 'vo_chu', None, (15, 5, 5), ['Bạch Hổ Thú Vương'], 'hung_thu.dia_ban'),
     ('VY-09', 'Tuyệt Đỉnh Vân Tiêu Cực Cảnh', 'vo_chu', None, (50, 5, 5), ['Kim Sí Điêu Hoàng'], 'nút 39'),
     ('VY-10', 'Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy', 'vo_chu', None, (58, 58, 4), ['Huyết Bức Vương'], 'hung_thu.dia_ban'),
     ('VY-11', 'Miệng núi lửa ranh giới Sa Đà–Vạn Diệp', 'vo_chu', None, (30, 64, 5), ['Viêm Nham Cự Quy'], 'hung_thu.dia_ban'),
     ('VY-12', 'Hẻm Núi Nham Hỏa (Sa Đà–Vân Thủy)', 'vo_chu', None, None, ['Xích Viêm Liệp Báo'], 'hung_thu.dia_ban (vị trí mâu thuẫn: hai nước không giáp nhau)'),
     ('VY-13', 'Vô Cực Phong – Mê Động Hắc Cương', 'vo_chu', None, None, ['Huyết Chu Độc Tướng'], 'hung_thu.dia_ban (chưa rõ vị trí)'),
     ('VY-14', 'Rừng Thần Mộc & Rặng Hắc Lĩnh', 'trong_nuoc', 'dai_chu', (56, 34, 5), ['Thiết Bì Hắc Hùng'], 'hung_thu.dia_ban'),
     ('VY-15', 'Vách Hoàng Long & Bắc Dực Sơn Lăng', 'trong_nuoc', 'dai_chu', (57, 26, 4), ['Kim Điêu Liệp Phong'], 'hung_thu.dia_ban'),
     ('VY-16', 'Dãy Thiết Lĩnh', 'trong_nuoc', 'thiet_lan', (48, 15, 5), ['Thương Ưng Móng Thép'], 'hung_thu.dia_ban'),
     ('VY-17', 'Thảo nguyên biên thùy', 'trong_nuoc', 'thiet_lan', (40, 12, 6), ['Thiết Lân Cự Tê'], 'hung_thu.dia_ban'),
     ('VY-18', 'Rừng rậm Dạ Tộc U Cốc', 'trong_nuoc', 'bach_viet', (33, 80, 6), ['U Ảnh Báo Ma'], 'hung_thu.dia_ban'),
     ('VY-19', 'Đầm Vạn Độc nội cảnh', 'trong_nuoc', 'bach_viet', (40, 88, 4), ['Cửu Tiết Thiết Ngô Công'], 'hung_thu.dia_ban'),
     ('VY-20', 'Đỉnh Vạn Tuyết', 'trong_nuoc', 'tuyet_son', (12, 30, 5), ['Băng Phách Huyền Hùng'], 'hung_thu.dia_ban'),
     ('VY-21', 'Cổ Tháp Hoang Mạc', 'trong_nuoc', 'sa_da', (25, 50, 5), ['Hắc Giáp Địa Tích'], 'hung_thu.dia_ban')]
QN = {'dai_chu': 'Đại Dực', 'nam_so': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Vạn Diệp', 'dong_doanh': 'Đông Doanh'}
ZO = []
for i, ten, lo, q, xyr, sp, src in Z:
    bac = [HT[s]['bac'] for s in sp if s in HT]; cd = CD.get(src)
    ZO.append({'id': i, 'ten': ten, 'loai': lo, 'quoc_gia': q, 'x': xyr[0] if xyr else None, 'y': xyr[1] if xyr else None, 'r': xyr[2] if xyr else None, 'loai_thu': sp, 'bac': [min(bac), max(bac)] if bac else None, 'nguon': src,
               'canh_gioi_khuyen_nghi': cd['canh_gioi_khuyen_nghi'] if cd else None, 'co_duyen': cd['co_duyen'] if cd else None, 'trang_thai': 'ban_nhap'})
json.dump({'ghi_chu': 'loai: vo_chu = không thuộc nước nào (cấm địa/vùng đệm); trong_nuoc = nằm trong lãnh thổ, nước đó có thể tuần tra/khai thác. Bậc 0 (dã thú thường) ở mọi nơi nên không liệt kê; bậc 6 chưa có loài.', 'vung': ZO}, open(D + r'\vung_yeu_thu.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------- tài liệu vùng yêu thú ----------
L = ['# Vùng yêu thú (bản nháp, sinh bởi t138_beast_zones_bigmap.py)', '', '**Trả lời "đã có chưa?":** dữ liệu gốc có 6 *cấm địa vùng đệm* (CĐ-01…06, đều vô chủ) và mỗi loài hung thú có một dòng *địa bàn* bằng văn. Chưa có lớp bản đồ vùng yêu thú. Bản này gom hai nguồn trên thành 21 vùng, chia hai loại:', '',
     '- **Vô chủ (13):** không thuộc nước nào, nguy hiểm cao; người chơi tự chịu rủi ro, thế lực không bảo kê.', '- **Trong nước (8):** nằm trong lãnh thổ, bậc thú thấp–trung; nước đó có thể dùng làm nguồn nguyên liệu săn bắn, nhiệm vụ diệt thú, nơi đóng quân.', '',
     '| Mã | Vùng | Loại | Nước | Loài (bậc) | Cảnh giới khuyến nghị | Vị trí |', '|---|---|---|---|---|---|---|']
for z in ZO:
    L.append(f"| {z['id']} | {z['ten']} | {'vô chủ' if z['loai'] == 'vo_chu' else 'trong nước'} | {QN.get(z['quoc_gia'], '—')} | " + ', '.join(f"{s} ({HT[s]['bac']})" for s in z['loai_thu'] if s in HT) + f" | {z['canh_gioi_khuyen_nghi'] or '—'} | " + (f"({z['x']}, {z['y']}) r{z['r']}" if z['x'] is not None else '**chưa rõ**') + ' |')
cnt = collections.Counter(z['quoc_gia'] for z in ZO if z['loai'] == 'trong_nuoc')
L += ['', '## Chỗ trống cần quyết', '', f"- **Vùng trong nước**: Đại Dực {cnt['dai_chu']}, Thiết Lân {cnt['thiet_lan']}, Vạn Diệp {cnt['bach_viet']}, Tuyết Sơn {cnt['tuyet_son']}, Sa Đà {cnt['sa_da']}, **Vân Thủy 0, Đông Doanh 0** (Đông Doanh chỉ có biển vô chủ). Cần thêm rừng/núi cho Vân Thủy và đảo hoang cho Đông Doanh, hoặc chấp nhận hai nước này ít thú.",
      '- **Hai vùng chưa có vị trí:** Hẻm Núi Nham Hỏa (văn bản đặt giữa Sa Đà và Vân Thủy, hai nước không giáp nhau) và Vô Cực Phong – Mê Động Hắc Cương.', '- **Bậc 0 và bậc 6:** dã thú thường chưa có loài; bậc 6 (Thái Cổ Dị Chủng) chưa có loài, coi là boss ẩn.', '- **Bậc thú theo vùng:** vùng trong nước nên giới hạn bậc ≤ 3–4; bậc 5 chỉ ở vô chủ. Chưa áp quy tắc vào dữ liệu (tham khảo).', '- Thế lực ngự thú (Thập Vạn Đại Sơn Thú Vương Điện, Khắc Liệt Huyết Lang Tộc, Phù Dung Ngự Thú Các…) nên gắn với vùng cùng nước để có sự kiện "chiến thú / bắt thú".', '']
open(G + r'\07-vung-yeu-thu.md', 'w', encoding='utf-8').write('\n'.join(L))
# ---------- tô màu nền lãnh thổ ----------
COL = {'dai_chu': (192, 96, 80), 'nam_so': (90, 150, 205), 'thiet_lan': (150, 155, 160), 'sa_da': (225, 190, 80), 'tuyet_son': (170, 190, 230), 'bach_viet': (95, 175, 110), 'dong_doanh': (170, 120, 200), 'vung_dem': (110, 120, 135)}
CLS = list(COL); N = 500
xs = (np.arange(N) + 0.5) * 100 / N; X, Y = np.meshgrid(xs, xs)
score = np.zeros((len(CLS), N, N))
for n in B['nut']:
    c = CLS.index(n['quoc_gia']); score[c] += np.exp(-((X - n['x']) ** 2 + (Y - n['y']) ** 2) / (2 * 6.5 ** 2))
tot = score.sum(0); cls = score.argmax(0); land = tot > 0.12
img = np.zeros((N, N, 4), np.uint8); img[..., :] = (244, 236, 216, 255)
for i, k in enumerate(CLS):
    m = land & (cls == i); img[m] = (*COL[k], 255)
# viền biên: ô khác lớp với ô kề
edge = np.zeros((N, N), bool)
edge[:-1] |= (cls[:-1] != cls[1:]) & land[:-1] & land[1:]; edge[:, :-1] |= (cls[:, :-1] != cls[:, 1:]) & land[:, :-1] & land[:, 1:]
edge[:-1] |= land[:-1] != land[1:]; edge[:, :-1] |= land[:, :-1] != land[:, 1:]
img[edge] = (70, 60, 50, 255)
im = Image.fromarray(img).resize((1500, 1500), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
buf = io.BytesIO(); im.convert('RGB').save(buf, 'PNG', optimize=True); BG = base64.b64encode(buf.getvalue()).decode()
# ---------- dữ liệu cho HTML ----------
PHE_COL = {'trieu_dinh': '#c0392b', 'chanh_phai': '#2e86c1', 'hac_dao': '#34495e', 'bi_truyen': '#8e44ad', 'thuong_dich_vu': '#d4a017'}
PHE_NAME = {'trieu_dinh': 'Triều đình', 'chanh_phai': 'Chánh phái', 'hac_dao': 'Hắc đạo', 'bi_truyen': 'Bí truyền', 'thuong_dich_vu': 'Thương - dịch vụ'}
nodes = []
for n in B['nut']:
    f3 = [(i, v) for i, v in SC.items() if v['nut'].get(n['id']) == 3]
    f2 = [(i, v) for i, v in SC.items() if v['nut'].get(n['id']) == 2]
    pres = [(i, v['nut'][n['id']]) for i, v in SC.items() if n['id'] in v['nut']]
    rank = {'C0': 0, 'C1': 1, 'C2': 2, 'C3': 3, 'C4': 4}
    f3.sort(key=lambda t: rank[t[1]['tang']])
    nodes.append({'id': n['id'], 'ten': n['ten'], 'x': n['x'], 'y': n['y'], 'loai': n['loai'], 'qg': n['quoc_gia'], 'moi': bool(n.get('them_moi')),
                  'tru_so': [{'id': i, 'ten': v['ten'], 'tang': v['tang'], 'phe': T[i]['phe']} for i, v in f3],
                  'manh': [{'id': i, 'ten': v['ten'], 'tang': v['tang'], 'phe': T[i]['phe']} for i, v in f2], 'co_mat': len(pres)})
DATA = {'nodes': nodes, 'edges': [{'a': e['a'], 'b': e['b'], 'km': e['km'], 'sl': e['nguon'] == 'sua_loi'} for e in B['canh']], 'zones': [z for z in ZO if z['x'] is not None], 'pheCol': PHE_COL, 'pheName': PHE_NAME, 'qgCol': {k: '#%02x%02x%02x' % v for k, v in COL.items()}, 'qgName': {**QN, 'vung_dem': 'Vùng đệm'}, 'kmPerUnit': B['ti_le_km_moi_100_don_vi'] / 100}
HTML = '''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bản đồ lớn (nháp)</title>
<style>:root{color-scheme:light dark}body{margin:0;font-family:system-ui,sans-serif;background:#1d1a16;color:#eee;display:flex;height:100vh;overflow:hidden}#map{flex:1;position:relative;overflow:hidden;cursor:grab;touch-action:none}#side{width:340px;max-width:44vw;overflow:auto;padding:10px 12px;background:#2a2620;font-size:13px;line-height:1.4}
svg{width:100%;height:100%;display:block}.lbl{font-size:10.5px;fill:#1a1a1a;paint-order:stroke;stroke:#fffdf3;stroke-width:3px;pointer-events:none}.n{cursor:pointer}.ctl label{display:block;margin:2px 0}.ctl{margin-bottom:8px}h3{margin:6px 0 4px;font-size:14px}.k{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}small{opacity:.7}.t{font-size:11px;opacity:.75}</style></head><body>
<div id="map"><svg id="svg" viewBox="0 0 1000 1000"><image href="data:image/png;base64,@@BG@@" x="0" y="0" width="1000" height="1000" id="bg"/><g id="zones"></g><g id="edges"></g><g id="nodes"></g></svg></div>
<div id="side"><b>Bản đồ lớn — NHÁP</b><br><small>Toạ độ và tỉ lệ km chỉ là giả định. Kéo để di chuyển, lăn chuột để phóng, bấm nút để xem thế lực.</small>
<div class="ctl"><h3>Lớp hiển thị</h3><label><input type="checkbox" id="c_bg" checked> Màu lãnh thổ</label><label><input type="checkbox" id="c_e" checked> Đường đi (km)</label><label><input type="checkbox" id="c_z" checked> Vùng yêu thú</label><label><input type="checkbox" id="c_f" checked> Chấm thế lực mức 3 (màu theo khối)</label><label><input type="checkbox" id="c_l" checked> Nhãn</label></div>
<div id="leg"></div><div id="info"><h3>Chọn một nút…</h3></div></div>
<script>const D=@@DATA@@;const S=document.getElementById('svg'),sx=x=>x*10,gz=document.getElementById('zones'),ge=document.getElementById('edges'),gn=document.getElementById('nodes'),NS='http://www.w3.org/2000/svg';
const NM=Object.fromEntries(D.nodes.map(n=>[n.id,n]));const E=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||S).appendChild(e);return e};
const defs=E('defs',{});const pat=E('pattern',{id:'h',width:8,height:8,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs);E('rect',{width:8,height:8,fill:'rgba(120,0,0,.12)'},pat);E('line',{x1:0,y1:0,x2:0,y2:8,stroke:'rgba(160,20,20,.55)','stroke-width':2.4},pat);
D.zones.forEach(z=>{const c=E('circle',{cx:sx(z.x),cy:sx(z.y),r:z.r*10,fill:z.loai=='vo_chu'?'url(#h)':'rgba(230,140,30,.22)',stroke:z.loai=='vo_chu'?'#a31515':'#d07a10','stroke-width':1.6,'stroke-dasharray':z.loai=='vo_chu'?'0':'5 3',class:'z'},gz);const t=E('title',{},c);t.textContent=z.id+' '+z.ten+' · '+z.loai_thu.join(', ')+(z.bac?' · bậc '+z.bac.join('–'):'')});
D.edges.forEach(e=>{const a=NM[e.a],b=NM[e.b];E('line',{x1:sx(a.x),y1:sx(a.y),x2:sx(b.x),y2:sx(b.y),stroke:e.sl?'#e74c3c':'rgba(60,45,30,.55)','stroke-width':e.sl?2.4:1.4,'stroke-dasharray':e.sl?'7 4':'0'},ge).append(Object.assign(document.createElementNS(NS,'title'),{textContent:a.ten+' ↔ '+b.ten+' · '+e.km+' km'}))});
const SZ=l=>l.startsWith('Thành')?9:l.startsWith('Lãnh')?8:l.startsWith('Sơn')?8:7;const dotG=[],lblG=[];
D.nodes.forEach(n=>{const g=E('g',{class:'n'},gn),x=sx(n.x),y=sx(n.y),r=SZ(n.loai);const sq=n.loai.startsWith('Sơn')||n.loai.startsWith('Căn');
 const sh=sq?E('rect',{x:x-r,y:y-r,width:2*r,height:2*r,fill:D.qgCol[n.qg],stroke:'#111','stroke-width':n.moi?1:2.2,'stroke-dasharray':n.moi?'3 2':'0'},g):E('circle',{cx:x,cy:y,r:r,fill:D.qgCol[n.qg],stroke:'#111','stroke-width':n.moi?1:2.2,'stroke-dasharray':n.moi?'3 2':'0'},g);
 const k=n.tru_so.length;n.tru_so.forEach((f,i)=>{const a=-Math.PI/2+i*2*Math.PI/Math.max(k,1),rr=r+7;const d=E('circle',{cx:x+rr*Math.cos(a),cy:y+rr*Math.sin(a),r:4.2,fill:D.pheCol[f.phe],stroke:'#fff','stroke-width':.8,class:'f'},g);d.append(Object.assign(document.createElementNS(NS,'title'),{textContent:f.ten+' ('+f.tang+')'}));dotG.push(d)});
 const t=E('text',{x:x+r+11,y:y+4,class:'lbl'},g);t.textContent=n.ten.slice(0,22);lblG.push(t);g.addEventListener('click',ev=>{ev.stopPropagation();show(n)})});
function show(n){const li=a=>a.map(f=>`<div><span class="k" style="background:${D.pheCol[f.phe]}"></span>${f.ten} <small>${f.tang}</small></div>`).join('')||'<small>—</small>';
 document.getElementById('info').innerHTML=`<h3>${n.ten}</h3><div class="t">${D.qgName[n.qg]} · ${n.loai} · (${n.x}, ${n.y})${n.moi?' · <b>nút đề xuất thêm</b>':''}</div><h3>Chi phối (mức 3)</h3>${li(n.tru_so)}<h3>Mạnh (mức 2)</h3>${li(n.manh)}<div class="t">Tổng thế lực có mặt: ${n.co_mat}</div>`}
const leg=document.getElementById('leg');leg.innerHTML='<h3>Chú giải</h3>'+Object.entries(D.pheName).map(([k,v])=>`<div><span class="k" style="background:${D.pheCol[k]}"></span>${v}</div>`).join('')+'<div class="t" style="margin-top:4px">Nút: tròn = thành trì/thế gia, vuông = sơn môn/căn cứ; nét đứt = nút đề xuất. Đường đỏ đứt = cạnh sửa lỗi. Vùng gạch đỏ = yêu thú vô chủ, cam nét đứt = yêu thú trong nước.</div><h3>Nước</h3>'+Object.entries(D.qgName).map(([k,v])=>`<div><span class="k" style="background:${D.qgCol[k]}"></span>${v}</div>`).join('');
const tg=(id,fn)=>document.getElementById(id).addEventListener('change',e=>fn(e.target.checked));tg('c_bg',v=>document.getElementById('bg').style.display=v?'':'none');tg('c_e',v=>ge.style.display=v?'':'none');tg('c_z',v=>gz.style.display=v?'':'none');tg('c_f',v=>dotG.forEach(d=>d.style.display=v?'':'none'));tg('c_l',v=>lblG.forEach(d=>d.style.display=v?'':'none'));
let vb=[0,0,1000,1000],drag=null;const ap=()=>S.setAttribute('viewBox',vb.join(' '));const M=document.getElementById('map');
M.addEventListener('wheel',e=>{e.preventDefault();const r=S.getBoundingClientRect(),f=e.deltaY<0?.85:1.18,px=vb[0]+(e.clientX-r.left)/r.width*vb[2],py=vb[1]+(e.clientY-r.top)/r.height*vb[3];const w=Math.min(1000,Math.max(120,vb[2]*f)),h=w;vb=[px-(px-vb[0])*w/vb[2],py-(py-vb[1])*h/vb[3],w,h];ap()},{passive:false});
M.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,...vb];M.style.cursor='grabbing'});addEventListener('pointerup',()=>{drag=null;M.style.cursor='grab'});addEventListener('pointermove',e=>{if(!drag)return;const r=S.getBoundingClientRect();vb[0]=drag[2]-(e.clientX-drag[0])/r.width*vb[2];vb[1]=drag[3]-(e.clientY-drag[1])/r.height*vb[3];ap()});</script></body></html>'''
html = HTML.replace('@@BG@@', BG).replace('@@DATA@@', json.dumps(DATA, ensure_ascii=False))
open(G + r'\ban_do\ban_do_lon.html', 'w', encoding='utf-8').write(html)
print('vùng', len(ZO), 'html', len(html) // 1024, 'KB', '| chưa vị trí', [z['id'] for z in ZO if z['x'] is None])
