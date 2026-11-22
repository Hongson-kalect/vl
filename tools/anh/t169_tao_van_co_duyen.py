# -*- coding: utf-8 -*-
"""t169: 'TẠO VÁN' cho cơ duyên thế lực nhỏ: theo seed, gán mẫu (co_duyen_mau_the_luc.json) vào thế lực thật đủ điều kiện, điền chỗ trống, sinh instance.
Tên nhiệm vụ chỉ theo thế lực (không tên người). Dùng như module (bake) hoặc CLI: python t169_tao_van_co_duyen.py <seed>  -> tools/anh/van_thu/co_duyen_van_<seed>.json"""
import json, os, sys, zlib, random, collections
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
ld = lambda f: json.load(open(DL + '/' + f, encoding='utf-8'))
H = ld('ho_so_the_luc.json')['the_luc']; CV = ld('chuc_vu_the_luc.json')['the_luc']; NG = ld('nguong_nguy_hiem.json')['the_luc']
MAU = ld('co_duyen_mau_the_luc.json'); TEMPL = MAU['mau']; VOCAB = MAU['vocab_linh_vuc']
LV2A = {l: a for a, v in VOCAB.items() for l in v['lv']}
SMALL = sorted(k for k in H if NG[k]['tang'] in ('C3', 'C4') and k in CV and H[k]['linh_vuc'] in LV2A)
NODES = {k: {n['id_noi'] for n in H[k]['phan_da']['noi']} for k in SMALL}
NEIGH_NUT = {k: [q for q in SMALL if q != k and NODES[k] & NODES[q]] for k in SMALL}
NEIGH_NUOC = {k: [q for q in SMALL if q != k and H[q]['quoc_gia'] == H[k]['quoc_gia']] for k in SMALL}
def title(cv, *caps):
    for c in caps:
        for x in cv:
            if x['cap'] == c: return x['ten'].split(' / ')[0].split(' (')[0]
    return cv[0]['ten'].split(' / ')[0].split(' (')[0]
def cao_hon(k):
    h = H[k]
    best = [q for q, v in H.items() if v['tang'] in ('C0', 'C1', 'C2') and v['linh_vuc'] == h['linh_vuc'] and v['quoc_gia'] == h['quoc_gia']] or [q for q, v in H.items() if v['tang'] in ('C1', 'C2') and v['quoc_gia'] == h['quoc_gia']] or [q for q, v in H.items() if v['tang'] in ('C1', 'C2') and v['linh_vuc'] == h['linh_vuc']]
    return sorted(best, key=lambda q: H[q]['tang'], reverse=True)[0] if best else None
CAO = {k: cao_hon(k) for k in SMALL}
def dai(n): return 1 if n <= 4 else 2 if n <= 7 else 3 if n <= 11 else 4 if n <= 15 else 5
def nac_of(t, k):
    ng = NG[k]; lo = max(1, ng['linh'][0]); top = ng['thu_linh']
    if t['suc_manh_so_voi_vung'] == 'trong_vung': return [lo, top]
    if top + 1 > 17: return None
    return [top + 1, min(18, top + (5 if NG[k]['tang'] == 'C3' else 6))]
def eligible(t, k, alive):
    if t['tang'] and NG[k]['tang'] not in t['tang']: return None
    lv = t['linh_vuc']
    if lv not in ('archetype', None) and H[k]['linh_vuc'] not in lv: return None
    n = nac_of(t, k)
    if n is None: return None
    phu = None
    if t.get('the_luc_phu'):
        pool = [q for q in NEIGH_NUT[k] if q in alive] or [q for q in NEIGH_NUOC[k] if q in alive]
        if not pool: return None
        phu = pool
    if t.get('can_the_luc_cao') and not (CAO[k] and CAO[k] in alive): return None
    return n, phu
def render(o, ctx):
    if isinstance(o, str):
        for a, b in ctx.items():
            if a != '__dai__': o = o.replace(a, b)
        return o
    if isinstance(o, list): return [render(x, ctx) for x in o]
    if isinstance(o, dict):
        r = {k: render(v, ctx) for k, v in o.items()}
        if r.get('dai') == 'auto': r['dai'] = ctx['__dai__']
        return r
    return o
def bake(seed, alive=None, max_vuot=3):
    alive = set(alive) if alive is not None else set(H)
    use = collections.Counter(); out = []; n = 0
    for k in SMALL:
        if k not in alive: continue
        rng = random.Random(zlib.crc32(('%s:%s' % (seed, k)).encode()))
        els = [(t, eligible(t, k, alive)) for t in TEMPL]; els = [(t, e) for t, e in els if e]
        trong = [(t, e) for t, e in els if t['suc_manh_so_voi_vung'] == 'trong_vung']
        vuot = [(t, e) for t, e in els if t['suc_manh_so_voi_vung'] == 'vuot_vung']
        chosen = list(trong); kieu = set()
        for _ in range(rng.randint(1, max_vuot)):
            cand = [(t, e) for t, e in vuot if t['kieu'] not in kieu and t['ma'] not in {c[0]['ma'] for c in chosen}]
            if not cand: break
            w = [t['trong_so'] / (1 + 0.5 * use[t['ma']]) for t, e in cand]
            t, e = rng.choices(cand, w)[0]; chosen.append((t, e)); kieu.add(t['kieu'])
        cv = CV[k]['chuc_vu']; ar = VOCAB[LV2A[H[k]['linh_vuc']]]
        for t, (nac, phu) in chosen:
            use[t['ma']] += 1; n += 1
            p2 = rng.choice(phu) if phu else None
            ctx = {'{the_luc}': H[k]['ten'], '{id}': k, '{chuc_vu_thu_linh}': title(cv, 1), '{chuc_vu_giao}': title(cv, 4, 3, 5, 2), '{chuc_vu_thieu_chu}': title(cv, 4, 3, 2), '{chuc_vu_phan}': title(cv, 3, 2, 4),
                   '{su_vat}': rng.choice(ar['su_vat']), '{bi_mat}': rng.choice(ar['bi_mat']), '{ke_gay_roi}': rng.choice(ar['ke_gay_roi']), '{ke_manh}': rng.choice(ar['ke_manh']), '{moi_truong}': rng.choice(ar['moi_truong']), '{nl1}': ar['nl'][0], '{nl2}': ar['nl'][1], '__dai__': dai(nac[1])}
            for sk, sv in t['slots'].items(): ctx['{%s}' % sk] = rng.choice(sv)
            if p2: ctx.update({'{the_luc_phu}': H[p2]['ten'], '{id_phu}': p2})
            c = CAO[k]
            if c: ctx.update({'{the_luc_cao}': H[c]['ten'], '{id_cao}': c})
            ev = {'id': 'EV-%s-%03d' % (seed, n), 'mau': t['ma'], 'kieu': t['kieu'], 'the_luc': k, 'the_luc_phu': p2, 'the_luc_cao': c if t.get('can_the_luc_cao') else None, 'quoc_gia': H[k]['quoc_gia'], 'tang': NG[k]['tang'],
                  'thanh_vien': t['thanh_vien'], 'suc_manh_so_voi_vung': t['suc_manh_so_voi_vung'], 'kieu_vuot': t['kieu_vuot'], 'nac': nac, 'xac_suat': 0.03 if t['suc_manh_so_voi_vung'] == 'trong_vung' else 0.02,
                  'khu': {'the_luc': k, 'noi': sorted(NODES[k])[:3]}, 'ten': render(t['ten'], ctx), 'mo_ta': render(t['mo_ta'], ctx), 'buoc': render(t['buoc'], ctx), 'thuong_hoan_thanh': render(t['thuong_hoan_thanh'], ctx), 'canh_bao': t['canh_bao'],
                  'trang_thai': 'san_sang', 'dieu_kien_trang_thai': ['the_luc_con_ton_tai'] + (['the_luc_phu_con_ton_tai'] if p2 else []) + (['the_luc_cao_con_ton_tai'] if t.get('can_the_luc_cao') else [])}
            out.append(ev)
    return out
def index(evs):
    by = collections.defaultdict(list); by_nuoc = collections.defaultdict(list)
    for e in evs:
        by[e['the_luc']].append(e)
        if e['the_luc_phu']: by[e['the_luc_phu']].append(e)
        by_nuoc[e['quoc_gia']].append(e)
    return by, by_nuoc
def invalidate(evs, dead):
    """Thế lực mất thì sự kiện mất (không còn tên chủ). Trả về danh sách còn lại."""
    dead = set(dead); return [e for e in evs if e['the_luc'] not in dead and e['the_luc_phu'] not in dead and e['the_luc_cao'] not in dead]

# ======================= CAO TẦNG (thế lực C2, C1, C0) =======================
CAO_F = ld('co_duyen_mau_cao_tang.json'); TEMPL_CAO = CAO_F['mau']
VOCAB_ALL = dict(VOCAB); VOCAB_ALL.update(CAO_F['vocab_linh_vuc_them'])
LV2A_ALL = {l: a for a, v in VOCAB_ALL.items() for l in v['lv']}
HIGH = sorted(k for k in H if NG[k]['tang'] in ('C0', 'C1', 'C2') and k in CV and H[k]['linh_vuc'] in LV2A_ALL)
ALLF = HIGH + SMALL
NODES_ALL = {k: {n['id_noi'] for n in H[k]['phan_da']['noi']} for k in ALLF}
NEIGH_NUT_ALL = {k: [q for q in ALLF if q != k and NODES_ALL[k] & NODES_ALL[q]] for k in HIGH}
NEIGH_NUOC_ALL = {k: [q for q in ALLF if q != k and H[q]['quoc_gia'] == H[k]['quoc_gia']] for k in HIGH}
def eligible_cao(t, k, alive):
    ng = NG[k]; lo = max(1, ng['linh'][0], t['nac_min']); hi = min(18, t['nac_max']) if t['nhom'] == 'dinh_cao' else min(ng['thu_linh'], t['nac_max'])   # đỉnh cao: trần có thể cao hơn nấc cao nhất của vùng (quy tắc 42 §2)
    if lo > hi: return None
    phu = None
    if t.get('the_luc_phu'):
        pool = [q for q in NEIGH_NUT_ALL[k] if q in alive] or [q for q in NEIGH_NUOC_ALL[k] if q in alive]
        if not pool: return None
        phu = pool
    return [lo, hi], phu
def bake_cao(seed, alive=None):
    alive = set(alive) if alive is not None else set(H)
    use = collections.Counter(); out = []; n = 0
    for k in HIGH:
        if k not in alive: continue
        rng = random.Random(zlib.crc32(('%s:cao:%s' % (seed, k)).encode()))
        els = [(t, eligible_cao(t, k, alive)) for t in TEMPL_CAO]; els = [(t, e) for t, e in els if e]
        def pick(cands, kieu=None):
            cands = [(t, e) for t, e in cands if not kieu or t['kieu'] not in kieu]
            if not cands: return None
            w = [t['trong_so'] / (1 + 0.5 * use[t['ma']]) for t, e in cands]; return rng.choices(cands, w)[0]
        chosen = []
        for tv in ('chi_thanh_vien', 'chi_ngoai', 'bat_ky'):
            c = pick([(t, e) for t, e in els if t['nhom'] == 'thuong' and t['thanh_vien'] == tv])
            if c: chosen.append(c); use[c[0]['ma']] += 1
        kieu = set()
        for _ in range(rng.randint(1, 2)):
            c = pick([(t, e) for t, e in els if t['nhom'] == 'dac_biet'], kieu)
            if c: chosen.append(c); kieu.add(c[0]['kieu']); use[c[0]['ma']] += 1
        c = pick([(t, e) for t, e in els if t['nhom'] == 'dinh_cao'])
        if c: chosen.append(c); use[c[0]['ma']] += 1
        cv = CV[k]['chuc_vu']; ar = VOCAB_ALL[LV2A_ALL[H[k]['linh_vuc']]]
        for t, (nac, phu) in chosen:
            n += 1; p2 = rng.choice(phu) if phu else None
            ctx = {'{the_luc}': H[k]['ten'], '{id}': k, '{chuc_vu_thu_linh}': title(cv, 1), '{chuc_vu_giao}': title(cv, 4, 3, 5, 2), '{chuc_vu_thieu_chu}': title(cv, 4, 3, 2), '{chuc_vu_phan}': title(cv, 3, 2, 4),
                   '{su_vat}': rng.choice(ar['su_vat']), '{bi_mat}': rng.choice(ar['bi_mat']), '{ke_gay_roi}': rng.choice(ar['ke_gay_roi']), '{ke_manh}': rng.choice(ar['ke_manh']), '{moi_truong}': rng.choice(ar['moi_truong']), '{nl1}': ar['nl'][0], '{nl2}': ar['nl'][1], '__dai__': dai(nac[1])}
            for sk, sv in t['slots'].items(): ctx['{%s}' % sk] = rng.choice(sv)
            if p2: ctx.update({'{the_luc_phu}': H[p2]['ten'], '{id_phu}': p2})
            ev = {'id': 'EVC-%s-%03d' % (seed, n), 'mau': t['ma'], 'kieu': t['kieu'], 'nhom': t['nhom'], 'the_luc': k, 'the_luc_phu': p2, 'the_luc_cao': None, 'quoc_gia': H[k]['quoc_gia'], 'tang': NG[k]['tang'],
                  'thanh_vien': t['thanh_vien'], 'suc_manh_so_voi_vung': 'trong_vung', 'kieu_vuot': None, 'nac': nac, 'xac_suat': {'thuong': 0.03, 'dac_biet': 0.02, 'dinh_cao': 0.015}[t['nhom']],
                  'khu': {'the_luc': k, 'noi': sorted(NODES_ALL[k])[:3]}, 'ten': render(t['ten'], ctx), 'mo_ta': render(t['mo_ta'], ctx), 'buoc': render(t['buoc'], ctx), 'thuong_hoan_thanh': render(t['thuong_hoan_thanh'], ctx), 'canh_bao': t['canh_bao'],
                  'trang_thai': 'san_sang', 'dieu_kien_trang_thai': ['the_luc_con_ton_tai'] + (['the_luc_phu_con_ton_tai'] if p2 else [])}
            out.append(ev)
    return out
def bake_vt(seed, alive=None):
    """Chuỗi VIẾT TAY (co_dinh) gắn một thế lực: có mặt trong mọi ván nếu thế lực còn tồn tại; không điền chỗ trống (đã là truyện riêng)."""
    alive = set(alive) if alive is not None else set(H)
    f = DL + '/co_duyen_viet_tay_the_luc.json'
    if not os.path.exists(f): return []
    out = []
    for c in json.load(open(f, encoding='utf-8'))['chuoi']:
        if c['the_luc'] not in alive: continue
        e = dict(c); e['id'] = 'EVT-%s-%s' % (seed, c['id']); e['mau'] = c['id']; e['nhom'] = 'viet_tay'; e['quoc_gia'] = H[c['the_luc']]['quoc_gia']; e['tang'] = NG[c['the_luc']]['tang']
        e['the_luc_phu'] = None; e['the_luc_cao'] = None; e['trang_thai'] = 'san_sang'; e['kieu_vuot'] = None; out.append(e)
    return out
def bake_tg(seed, alive=None):
    """Sự sự kiện THẾ GIỚI (co_dinh, không gắn một thế lực): có mặt nếu >= 3 trong 6 thế lực C0 liên quan còn tồn tại."""
    alive = set(alive) if alive is not None else set(H)
    f = DL + '/co_duyen_the_gioi.json'
    if not os.path.exists(f): return []
    out = []
    for c in json.load(open(f, encoding='utf-8'))['chuoi']:
        lq = c['khu']['the_luc']
        if sum(1 for x in lq if x in alive) < 3: continue
        e = dict(c); e['id'] = 'EVW-%s-%s' % (seed, c['id']); e['mau'] = c['id']; e['nhom'] = 'the_gioi'; e['quoc_gia'] = None; e['tang'] = 'TG'; e['the_luc_phu'] = None; e['the_luc_cao'] = None
        e['the_luc_lien_quan'] = [x for x in lq if x in alive]; e['trang_thai'] = 'san_sang'; e['kieu_vuot'] = None; out.append(e)
    return out
_UNI = {'thu_cuoi': 'id', 'nhan_tru_vat': 'id', 'hoc_than_cong': 'id', 'hoc_cong_thuc': 'id'}
def _uni(o, acc):
    if isinstance(o, dict):
        if o.get('loai') in _UNI and o.get(_UNI[o['loai']]): acc.add('%s:%s' % (o['loai'], o[_UNI[o['loai']]]))
        for v in o.values(): _uni(v, acc)
    elif isinstance(o, list):
        for v in o: _uni(v, acc)
def annotate(evs):
    """Gắn nhóm loại trừ (thưởng độc nhất) và tag ẩn theo mã sự kiện lên mọi instance (quy tắc đã duyệt 2026-11-20, t181)."""
    for e in evs:
        acc = set(); _uni(e.get('buoc'), acc); _uni(e.get('thuong_hoan_thanh'), acc); _uni(e.get('ket_qua'), acc)
        e['nhom_loai_tru'] = sorted(acc); e['tag_an_khi_xong'] = 'ky_uc:%s' % e.get('mau', e['id']); e['mo_phong'] = 'dung_o_lua_chon'
    return evs
def bake_all(seed, alive=None): return annotate(bake(seed, alive) + bake_cao(seed, alive) + bake_vt(seed, alive) + bake_tg(seed, alive))

if __name__ == '__main__':
    seed = sys.argv[1] if len(sys.argv) > 1 else '1'
    evs = bake_all(seed); os.makedirs(D + '/van_thu', exist_ok=True)
    json.dump({'seed': seed, 'so_su_kien': len(evs), 'su_kien': evs}, open(D + '/van_thu/co_duyen_van_%s.json' % seed, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('seed', seed, '->', len(evs), 'sự kiện')
