"""t186: nạp địa điểm con (59, 61, 62) vào demo/data.js -> DATA.dia_diem[nút]. Chạy SAU t182_xuat_demo.py; chạy lại được.
Mỗi nút demo: khuôn, danh sách địa điểm (bỏ hub), cạnh. Id văn phòng thế lực = 'vp:<mã thế lực>'; địa điểm đặc thù giữ 'dt:...'."""
import json, re

DL = r'D:\Code\Game\the_gioi\du_lieu'
P = r'D:\Code\Game\demo\data.js'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))

txt = open(P, encoding='utf8').read()
m = re.match(r'const DATA = (.*);\s*$', txt, re.S)
data = json.loads(m.group(1))
ids = [n['id'] for n in data['ban_do']['nut']]
cat = ld('khuon_dia_diem')['danh_muc']
ten_dc = ld('khuon_dia_diem')['ten_theo_nuoc']['dai_chu']
TL = {t['id']: t for t in ld('the_luc')}
DP = {d['id']: d for d in ld('dai_chu_khu')['the_luc_dia_phuong']}
by = {x['khu']: x for x in ld('dia_diem_khu')['khu']}
GAN0 = ld('gan_su_kien_dia_diem')['bang']
ids = [i for i in ids if i in by]   # vùng yêu thú (VY-*) và khu do sự kiện (KS-*) do t194 nạp riêng
VP_LIM = 6   # tối đa văn phòng hiển thị trong demo để khỏi tràn
out = {}
for nid in ids:
    x = by[nid]
    lst, seen = [], set()
    vp_n = 0
    must = {t for t, b in GAN0.items() if b['khu'] == nid}
    for d in x['dia_diem']:
        i = d['id']
        if i == 'hub': continue
        if i == 'van_phong_the_luc':
            if vp_n >= VP_LIM and d['the_luc'] not in must: continue   # luôn giữ văn phòng của thế lực có nhà tại khu
            vp_n += 1
            t = TL.get(d['the_luc']) or DP.get(d['the_luc'], {})
            e = {'id': 'vp:' + d['the_luc'], 'ten': 'Văn phòng ' + t.get('ten', d['the_luc']), 'nhom': 'tl', 'the_luc': d['the_luc'],
                 'chuc_nang': 'Chi nhánh/phân đà (%s, tầng %s): gia nhập, nhận nhiệm vụ, quản lý' % (d.get('hang', ''), d.get('tang', '')),
                 'quyen_vao': 'thanh_vien|cong_khai', 'hien': 'cong_khai', 'gio': d['gio_tu_hub']}
        elif i.startswith('dt:'):
            c = cat.get(i[3:], {})
            e = {'id': i, 'ten': d['ten'], 'nhom': d['nhom'], 'chuc_nang': d.get('chuc_nang') or '', 'quyen_vao': d['quyen_vao'], 'hien': d['hien_thi_ban_dau'], 'gio': d['gio_tu_hub']}
            if d.get('npc_quay'): e['npc'] = d['npc_quay']
            if d.get('the_luc'): e['the_luc'] = d['the_luc']
        else:
            c = cat.get(i, {})
            e = {'id': i, 'ten': ten_dc.get(i, c.get('ten', i)), 'nhom': c.get('nhom', 'dv'), 'chuc_nang': c.get('chuc_nang', ''), 'quyen_vao': c.get('quyen_vao', 'cong_khai'),
                 'hien': 'cong_khai', 'gio': d['gio_tu_hub']}
            if c.get('npc_quay'): e['npc_cs'] = c['npc_quay']
        if e['id'] in seen: continue
        seen.add(e['id']); lst.append(e)
    # chức năng cho địa điểm đặc thù: lấy từ file bậc 1/2 (dia_diem_khu không lưu chuc_nang)
    out[nid] = {'khuon': x['khuon'], 'dia_diem': lst,
                'canh': []}
# cạnh phụ: chỉ các cạnh không nối hub (đường tắt); cạnh hub-địa điểm đã nằm trong 'gio'
for nid in ids:
    x = by[nid]
    out[nid]['canh'] = [{'a': c['a'], 'b': c['b'].replace('van_phong:', 'vp:'), 'gio': c['gio']} for c in x['canh'] if c['a'] != 'hub']
# bổ sung chuc_nang cho địa điểm đặc thù từ file viết tay
spec = {}
for f in ('dia_diem_dac_thu', 'dia_diem_bac2'):
    j = ld(f)
    if f == 'dia_diem_dac_thu':
        for khu, p in j['khu'].items():
            for d in p['dia_diem']: spec['dt:' + d['id']] = d['chuc_nang']
    else:
        for src in (j['bac2_viet_tay'], j['bac2_linh_vuc']):
            for khu, ds in src.items():
                for d in ds: spec['dt:' + d['id']] = d['chuc_nang']
for khu, ds in ld('dia_diem_c2')['khu'].items():
    for d in ds: spec['dt:' + d['id']] = d['chuc_nang']
for nid in ids:
    for e in out[nid]['dia_diem']:
        if e['id'] in spec: e['chuc_nang'] = spec[e['id']]
# ---- vai trò của NPC quầy (để demo chọn hành động) ----
cvtl = ld('chuc_vu_the_luc')['the_luc']
vai_of = lambda tid, cv: next((c['vai_tro'] for c in (cvtl.get(tid, {}).get('chuc_vu') or []) if c['ten'] == cv or cv in c['ten'].split(' / ')), None)
for nid in ids:
    for e in out[nid]['dia_diem']:
        q = e.get('npc') or e.get('npc_cs')
        if isinstance(q, dict) and q.get('the_luc'): e['vai'] = vai_of(q['the_luc'], q['chuc_vu'])
# ---- gán sự kiện C2 vào địa điểm (t189) ----
gan = ld('gan_su_kien_dia_diem')['bang']
def _parts(n): return {x.strip() for x in re.sub(r'\(.*?\)', '', n or '').strip().lower().split('/') if x.strip()}
def giai(tid, cv):
    b = gan.get(tid)
    if not b: return None
    if cv in b['giai']: return b['giai'][cv]
    for k, d in b['giai'].items():
        if _parts(k) & _parts(cv): return d
    return b['chinh']
n_ev = n_st = 0
for ev in data['su_kien']:   # đặt lại để chạy lại được
    ev.pop('dd_vao', None)
    for b in list(ev.get('buoc') or []) + [b for nh in (ev.get('nhanh') or []) for b in (nh.get('buoc') or [])]: b.pop('dd', None)
for ev in data['su_kien']:
    tid = ev.get('the_luc')
    if tid not in gan: continue
    if gan[tid]['khu'] not in out:
        continue   # thế lực có nhà ngoài Đại Chu: giữ kích theo khu như cũ
    steps = list(ev.get('buoc') or []) + [b for nh in (ev.get('nhanh') or []) for b in (nh.get('buoc') or [])]
    for s in steps:
        npc = s.get('npc')
        if npc and npc.get('the_luc') in gan:
            s['dd'] = giai(npc['the_luc'], npc.get('chuc_vu')); n_st += 1
    home_khu = gan[tid]['khu']
    pl = {e['id']: e for e in out[home_khu]['dia_diem']} if home_khu in out else {}
    vao_duoc = lambda i: i in pl and any('chuc_vu' not in g.split('+') for g in pl[i]['quyen_vao'].split('|'))
    first = next((s for s in (ev.get('buoc') or []) if s.get('dd') and vao_duoc(s['dd'])), None)
    cands = [lambda e: e.get('vai') == 'ngoai_giao', lambda e: e['nhom'] == 'cq', lambda e: True]
    entry = 'hub'
    for f in cands:
        hit = next((i for i, e in pl.items() if e.get('the_luc') == tid and f(e) and vao_duoc(i)), None)
        if hit: entry = hit; break
    ev['dd_vao'] = (first or {}).get('dd') or entry   # nếu mọi bước đầu cần chức vụ: bắt đầu ở cửa mở của thế lực, bước sau đưa người chơi vào trong
    ev['khu_demo'] = [gan[tid]['khu']] if gan[tid]['khu'] in ids else ev.get('khu_demo')
    n_ev += 1
print('gán sự kiện vào địa điểm: %d/%d sự kiện, %d bước' % (n_ev, len(data['su_kien']), n_st))
# ---- sự kiện lặp lại và chuỗi chung: gắn LOẠI địa điểm (t192) ----
try: chung = ld('gan_su_kien_chung')['ket']
except FileNotFoundError: chung = {}
n_loai = 0
for nhom in ('lap_lai', 'chuoi_chung'):
    for e in data[nhom]:
        r = chung.get(e['id'])
        if r and r.get('dd_loai'): e['dd_loai'] = r['dd_loai']; n_loai += 1
        else: e.pop('dd_loai', None)
print('gắn loại địa điểm cho sự kiện chung: %d' % n_loai)
out.update({k: v for k, v in (data.get('dia_diem') or {}).items() if k.startswith('VY-') or k.startswith('KS-')})   # giữ dữ liệu t194
data['dia_diem'] = out
data['dd_ten_khuon'] = {k: v for k, v in {t: ld('khuon_dia_diem')['khuon'][t]['ten'] for t in ld('khuon_dia_diem')['khuon']}.items()}
open(P, 'w', encoding='utf8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('nạp địa điểm cho', len(out), 'nút demo:', {k: len(v['dia_diem']) for k, v in out.items()})
print('địa điểm ẩn:', sum(1 for v in out.values() for e in v['dia_diem'] if e['hien'] == 'an'), '| khoá:', sum(1 for v in out.values() for e in v['dia_diem'] if e['hien'] == 'lo_khoa'))
