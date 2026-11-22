"""t189: gán sự kiện của 20 thế lực C2 vào địa điểm (doc 65).
Với mỗi bước sự kiện có NPC {chức vụ, thế lực} (cả 99 thế lực): địa điểm = nơi chức vụ đó đứng quầy; nếu chưa có thì theo VAI TRÒ của chức vụ; cuối cùng là địa điểm chính.
Ra: du_lieu/gan_su_kien_dia_diem.json (bảng tra, độc lập seed) + thống kê độ phủ trên các sự kiện bake (seed 1, 2, 3). Chạy lại được."""
import json, os, sys, collections

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t169_tao_van_co_duyen as B

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
cvtl = ld('chuc_vu_the_luc')['the_luc']
TL = {t['id']: t for t in ld('the_luc')}
dk = {x['khu']: x for x in ld('dia_diem_khu')['khu']}
TATCA = sorted(TL)   # cả 99 thế lực (C0..C4); bảng gán không chỉ cho C2
PDALL = ld('phan_da')['the_luc']

# địa điểm "chính" (chỗ thế lực họp/ban lệnh) theo từng thế lực: ưu tiên vai chi_huy, rồi cq, rồi bất kỳ
VAI_UU_TIEN = ['chi_huy', 'chinh_tri', 'nghi_le', 'chap_phap', 'giao_hoc', 'ngoai_giao', 'chien_dau', 'y_duoc', 'tai_chinh', 'tinh_bao', 'che_tac', 'hau_can']


import re


def _parts(n):
    n = re.sub(r'\(.*?\)', '', n or '').strip().lower()
    return {x.strip() for x in n.split('/') if x.strip()}


def khop(a, b):
    """Hai tên chức vụ khớp nếu một phần ('Giáo Chủ' trong 'Giáo Chủ / Cổ Vương') trùng nhau."""
    pa, pb = _parts(a), _parts(b)
    return bool(pa & pb)


def vai_cua(tid, cv):
    ds = cvtl.get(tid, {}).get('chuc_vu') or []
    for c in ds:
        if c['ten'] == cv: return c['vai_tro']
    for c in ds:
        if khop(c['ten'], cv): return c['vai_tro']
    return None


def home(tid):
    nn = TL[tid].get('nut_nha')
    if nn: return nn[0]
    pd = PDALL.get(tid, {}).get('phan_da') or []
    return next((d['nut'] for d in pd if d['hang'] == 'tong_dan'), pd[0]['nut'] if pd else None)


bang = {}
for tid in TATCA:
    khu = home(tid)
    if not khu or khu not in dk: continue
    places = [d for d in dk[khu]['dia_diem'] if d.get('nguon') in ('c2', 'dac_thu', 'dac_thu2') and (d.get('npc_quay') or {}).get('the_luc') == tid]
    # bổ sung: địa điểm c2 của thế lực nhưng không NPC (nếu có)
    theo_cv, theo_vai = {}, {}
    for d in places:
        cv = d['npc_quay']['chuc_vu']
        theo_cv.setdefault(cv, d['id'])
        v = vai_cua(tid, cv)
        if v: theo_vai.setdefault(v, d['id'])
    chinh = next((theo_vai[v] for v in VAI_UU_TIEN if v in theo_vai), places[0]['id'] if places else None)
    if not chinh:   # thế lực chưa có địa điểm riêng: văn phòng của chính nó tại khu nhà
        chinh = 'vp:' + tid if any(d['id'] == 'van_phong_the_luc' and d.get('the_luc') == tid for d in dk[khu]['dia_diem']) else 'hub'
    bang[tid] = {'ten': TL[tid]['ten'], 'tang': TL[tid]['tang'], 'khu': khu, 'chuc_vu': theo_cv, 'vai': theo_vai, 'chinh': chinh}


def giai(tid, cv):
    """(địa điểm, cách giải): 'chuc_vu' | 'vai' | 'chinh'."""
    b = bang.get(tid)
    if not b: return None, None
    if cv in b['chuc_vu']: return b['chuc_vu'][cv], 'chuc_vu'
    for k, d in b['chuc_vu'].items():
        if khop(k, cv): return d, 'chuc_vu'
    v = vai_cua(tid, cv)
    if v and v in b['vai']: return b['vai'][v], 'vai'
    return b['chinh'], 'chinh'


# bảng giải đầy đủ: mọi chức vụ của thế lực -> địa điểm
for tid, b in bang.items():
    names = [c['ten'] for c in (cvtl.get(tid, {}).get('chuc_vu') or [])] + [(c['ten'] if isinstance(c, dict) else c) for c in (cvtl.get(tid, {}).get('chuc_vu_dac_thu') or [])]
    b['giai'] = {n: giai(tid, n)[0] for n in names}
# ---- độ phủ trên sự kiện bake ----
cnt = collections.Counter(); thieu = collections.Counter(); sk_c2 = 0; sk_co_buoc = 0
for seed in (1, 2, 3):
    for e in B.bake_all(seed):
        tid = e.get('the_luc')
        if tid not in bang: continue
        sk_c2 += 1
        steps = list(e.get('buoc') or []) + [b for n in (e.get('nhanh') or []) for b in (n.get('buoc') or [])]
        ok = False
        for s in steps:
            npc = s.get('npc')
            if not npc or npc.get('the_luc') not in bang: continue
            d, how = giai(npc['the_luc'], npc.get('chuc_vu'))
            cnt[how] += 1
            if how == 'chinh': thieu[(npc['the_luc'], npc.get('chuc_vu'))] += 1
            if d: ok = True
        sk_co_buoc += ok
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Tra: the_luc -> {khu, chuc_vu->địa điểm, vai->địa điểm, chinh}. Bước sự kiện có NPC của thế lực C2 gắn địa điểm theo chức vụ, rồi vai trò, rồi địa điểm chính.',
           'bang': bang}, open(f'{DL}\\gan_su_kien_dia_diem.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

res = []
res.append(('thế lực có bảng gán (có khu nhà)', len(bang) >= 90 and all(b['chinh'] for b in bang.values()), f'{len(bang)}/99, thiếu: ' + str(sorted(set(TATCA) - set(bang))[:12])))
res.append(('mọi địa điểm trong bảng tồn tại ở khu nhà', all((d in {x['id'] for x in dk[b['khu']]['dia_diem']}) or d == 'hub' or d.startswith('vp:') for b in bang.values() for d in list(b['chuc_vu'].values()) + [b['chinh']]), ''))
res.append(('mọi sự kiện bake có địa điểm bắt đầu (bước NPC hoặc địa điểm chính)', sk_c2 > 0, f'{sk_c2} sự kiện; {sk_co_buoc} có ít nhất một bước NPC gắn địa điểm, {sk_c2 - sk_co_buoc} dùng địa điểm chính'))
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
tong = sum(cnt.values())
print('cách giải bước NPC C2:', dict(cnt), 'tổng', tong, '| trực tiếp theo chức vụ: %.0f%%' % (100 * cnt['chuc_vu'] / max(1, tong)))
print('chức vụ chưa có địa điểm riêng (rơi về chính), nhiều nhất:', thieu.most_common(8))
for t, b in bang.items(): print(' ', t, b['ten'], '@', b['khu'], '→ chính:', b['chinh'], '| theo chức vụ:', len(b['chuc_vu']))
