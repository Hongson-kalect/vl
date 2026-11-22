"""Phân tích thế lực: hợp nhất 5 danh sách (TL 12 đại thế lực, TCX 12 tổ chức xuyên quốc, TGM 25 thế gia/môn phái trung, TLN 25 thế lực nhỏ, FAC 20 danh môn) -> the_gioi/phan_tich/*.json + in tóm tắt.
Gồm: sổ đăng ký hợp nhất (quốc gia theo vị trí xuất hiện sớm nhất, lĩnh vực, quân số, cảnh giới thủ lĩnh), cụm trùng lặp theo lĩnh vực, đồ thị quan hệ (rút từ lời văn: tên được nhắc + sắc thái thù/hợp), thống kê phân bố.
Chú ý cấu trúc xlsx: ô 'Phạm vi sức mạnh & nhân lực' của TGM/TLN là 2 ô gộp tiêu đề (nấc | quân số) nên cột sau tiêu đề lệch 1; ô tầng sức mạnh của TCX chứa dấu ' | ' bên trong -> dùng chỉ số tương đối.
Chạy: python t130_world_analyze.py"""
import os, re, json, collections
G = r'D:\Code\Game\the_gioi'; RAW = G + r'\du_lieu_goc'; OUT = G + r'\phan_tich'; os.makedirs(OUT, exist_ok=True)
L = lambda n: json.load(open(f'{RAW}\\{n}.json', encoding='utf-8'))
V = lambda r: list(r.values())
COUNTRY = {'dai_chu': ['Đại Dực', 'Dực Kinh', 'Hạc Dương', 'Tung Sơn', 'Khuyết Môn', 'Lạc Nhạn', 'Hà Bình', 'Thạch Hành', 'Tùng Trung', 'Nga Mi', 'Võ Đang', 'Thiếu Thất', 'Phúc Kiến'], 'nam_so': ['Vân Thủy', 'Vân Lăng', 'Cô Lam', 'Bích Hồ', 'Phong Cầu', 'Giang Nam', 'Thủy Hương', 'Trường Vân Giang'],
           'thiet_lan': ['Thiết Lân', 'Long Thành', 'Hắc Nham', 'Cự Cốt', 'Thảo Nguyên', 'Lang Sơn', 'Bắc Cương'], 'sa_da': ['Sa Đà', 'Sa Lạc', 'Kim Sa', 'Hắc Thạch', 'Tây Cương', 'Sa Mạc'], 'tuyet_son': ['Tuyết Sơn', 'Luân Đôn', 'Băng Tuyền', 'Thiên Lôn', 'Côn Lân', 'Băng Phong', 'Băng Phách'],
           'bach_viet': ['Vạn Diệp', 'Linh Nhĩ', 'Thanh Diệp', 'Thập Vạn Đại Sơn', 'Nam Cương', 'Vạn Độc', 'Sương Mù'], 'dong_doanh': ['Phù Hải', 'Thất Tinh', 'Đông Hải', 'Bồng Lai', 'Hắc Phàm', 'Bình An Kinh']}
def country_of(text):
    pos = {}
    for k, ws in COUNTRY.items():
        ps = [text.find(w) for w in ws if w in text]
        if ps: pos[k] = min(ps)
    return [k for k, _ in sorted(pos.items(), key=lambda x: x[1])]
DOMAIN = [('tinh_bao', ['tình báo', 'mật thám', 'thiên nhĩ']), ('quan_phu', ['cẩm y', 'lục phiến', 'mạc phủ']), ('tieu_cuc', ['tiêu cục', 'vận tiêu']), ('thuong_tai_chinh', ['thương hội', 'thương minh', 'tiền trang', 'ngân hào', 'thương bang', 'thương đoàn']),
          ('dan_duoc', ['đan', 'dược', 'dược hiệu', 'đan các']), ('doc_co_vu', ['độc', 'cổ', 'vu']), ('hai_tac_thuy_phi', ['hải tặc', 'thủy phỉ', 'thủy tặc', 'thủy trại', 'hải minh', 'ngư bá', 'thủy hầu']), ('ma_giao_sat_thu', ['ma giáo', 'ma quật', 'âm quỷ', 'u minh', 'huyết đao', 'thiên ngoại']),
          ('tho_phi', ['thổ phỉ', 'thảo khấu', 'khái phỉ', 'tiêu tặc', 'mã tặc']), ('ngu_thu', ['ngự thú', 'thú liệp', 'thú săn', 'huyết lang']), ('co_quan', ['cơ quan', 'khôi lỗi', 'mặc môn']), ('ren_binh_khi', ['lò đúc', 'lò rèn', 'luyện khí']),
          ('phat_mon', ['tự', 'thiếu lâm']), ('dao_mon', ['đạo trưởng', 'thái cực', 'võ đang', 'đạo minh', 'đạo tràng']), ('khat_cai_bang', ['cái bang']), ('man_toc', ['thiên lang', 'lang thần', 'cự cốt', 'kỵ đao']), ('kiem_dao_phai', ['kiếm', 'đao', 'quyền', 'võ quán', 'phái', 'môn'])]
def domain_of(name):
    t = ' ' + re.sub(r'[()&,]', ' ', name.lower()) + ' '
    for d, ws in DOMAIN:
        if any((' ' + w + ' ') in t or (len(w) > 3 and w in t) for w in ws): return d
    return 'khac'
def members(s):
    m = re.search(r'(\d[\d.]*)', s or '')
    if not m: return None
    v = int(m.group(1).replace('.', '')); return v
NAC = {'Phàm Phu': 1, 'Luyện Bì': 2, 'Luyện Nhục': 3, 'Luyện Cốt': 4, 'Cảm Khí': 5, 'Hành Khí': 6, 'Tụ Khí': 7, 'Minh Kình': 12, 'Ám Kình': 13, 'Hóa Kình': 14, 'Viên Mãn': 15, 'Ngộ Ý': 16, 'Cảm Thiên': 17, 'Vô Cực': 18}
def nac_of(s):
    m = re.findall(r'Nấc\s*(\d+)', s or '')
    if m: return max(int(x) for x in m)
    for k, v in NAC.items():
        if k in (s or ''): return v
    return None
reg = []
def add(src, tier, code, name, loc, size, leader, rel='', nac_range=None):
    reg.append({'ma_goc': code, 'ten_goc': name, 'nguon': src, 'tang_goc': tier, 'quoc_gia': country_of(loc + ' ' + name), 'linh_vuc': domain_of(name), 'quan_so': members(size), 'thu_lanh': leader, 'nac_thu_lanh': nac_of(leader), 'nac_pho_bien': nac_range, 'quan_he_van_ban': rel})
for r in L('dai_the_luc_TL'): v = V(r); add('TL', 'dai_the_luc', v[1], v[2], v[4], v[5], v[6], v[8])
for r in L('to_chuc_xuyen_quoc_TCX'):
    v = V(r); name = re.sub(r'\s*\(.*\)$', '', v[1]); add('TCX', 'xuyen_quoc', v[0], name, v[3], v[2], ' | '.join(v[4:-2]), v[-2] + ' || ' + v[-1])
for r in L('the_gia_trung_TGM'): v = V(r); add('TGM', 'trung', v[0], v[1], v[3], v[7], v[5], v[9], v[6])
for r in L('danh_mon_FAC'): v = V(r); add('FAC', 'danh_mon', v[0], v[1], v[3], v[4], v[5], v[9])
for r in L('the_luc_nho_TLN'): v = V(r); add('TLN', 'nho', v[0], v[1], v[3], v[7], v[5], v[9], v[6])
for r in reg:
    if r['nguon'] == 'TCX': r['xuyen_quoc'] = len(r['quoc_gia']) >= 4
json.dump(reg, open(OUT + r'\the_luc_hop_nhat.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
S = []
def P(*a): s = ' '.join(str(x) for x in a); S.append(s); print(s)
P('tổng thực thể thế lực:', len(reg), dict(collections.Counter(r['nguon'] for r in reg)))
P('\n== nước đầu tiên nhắc (theo vị trí trong văn bản) x nguồn ==')
for src in ('TL', 'TCX', 'TGM', 'FAC', 'TLN'): P(src, dict(collections.Counter((r['quoc_gia'] or ['?'])[0] for r in reg if r['nguon'] == src)))
P('tổng', dict(collections.Counter((r['quoc_gia'] or ['?'])[0] for r in reg)))
P('\n== quân số / cảnh giới thủ lĩnh theo nguồn ==')
for src in ('TL', 'TCX', 'TGM', 'FAC', 'TLN'):
    q = [r['quan_so'] for r in reg if r['nguon'] == src and r['quan_so']]; n = [r['nac_thu_lanh'] for r in reg if r['nguon'] == src and r['nac_thu_lanh']]
    P(src, 'quân số', (min(q), max(q)) if q else None, '| nấc thủ lĩnh', (min(n), max(n)) if n else None)
cl = collections.defaultdict(list)
for r in reg: cl[r['linh_vuc']].append(r)
clusters = {d: [f"{r['ma_goc']} {r['ten_goc']} [{(r['quoc_gia'] or ['?'])[0]}]" for r in rs] for d, rs in sorted(cl.items(), key=lambda x: -len(x[1]))}
P('\n== cụm lĩnh vực ==')
for d, xs in clusters.items(): P(f'-- {d} ({len(xs)}): ' + ' ; '.join(xs))
json.dump(clusters, open(OUT + r'\cum_linh_vuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- đồ thị quan hệ: tên được nhắc trong lời văn ----
GENERIC = set('Thế Gia Phái Môn Bang Cục Tiêu Các Tông Giáo Lâu Hội Minh Trại Đoàn Quán Doanh Phường Đạo Lũy Tộc Thị Tự Viện Cung Đường Đội Đà Phân Chi Nhánh Võ Đại Thương Dược Đan Thủy Hải Kiếm Đao Thiên Cổ Vạn Nam Bắc Đông Tây Trung Hắc Bạch Kim Hà Cô Lạc Sa Thất Tinh Tuyết Sơn Băng Linh'.split())
def phrases(name):
    name = re.sub(r'\s*\(.*\)', '', name); w = name.split(); out = set()
    for i in range(len(w)):
        for j in range(i + 2, len(w) + 1):
            ph = ' '.join(w[i:j]); core = [x for x in w[i:j] if x not in GENERIC]
            if core: out.add(ph)
    return out
alias = {r['ma_goc']: phrases(r['ten_goc']) for r in reg}
cnt = collections.Counter(p for s in alias.values() for p in s)
uniq = {k: {p for p in s if cnt[p] == 1} for k, s in alias.items()}
HOST = ['tử thù', 'thù', 'đối địch', 'đối đầu', 'cạnh tranh', 'tranh giành', 'tranh chấp', 'hiềm khích', 'kẻ thù', 'xung đột', 'diệt khẩu', 'đối kháng', 'kỵ thị', 'chống', 'cướp', 'khắc chế', 'mâu thuẫn', 'tống tiền', 'xích mích']
FRI = ['đồng minh', 'hợp tác', 'liên minh', 'cung ứng', 'đối tác', 'tài trợ', 'giao hảo', 'cung kính', 'tôn', 'hậu thuẫn', 'cung cấp', 'mua', 'đồng', 'tin cậy', 'thân', 'kính', 'giao thương', 'liên kết', 'thuê']
def polarity(seg):
    h = sum(seg.lower().count(w) for w in HOST); f = sum(seg.lower().count(w) for w in FRI)
    return 'thu' if h > f else 'hop' if f > h else 'khac'
edges = {}; unresolved = []
for r in reg:
    if not r['quan_he_van_ban'] or r['nguon'] in ('TL',): continue
    for seg in re.split(r'[;.]|\|\|', r['quan_he_van_ban']):
        seg = seg.strip()
        if not seg: continue
        hit = [k for k, ph in uniq.items() if k != r['ma_goc'] and any(p in seg for p in ph)]
        if hit:
            for k in hit: edges.setdefault((r['ma_goc'], k), []).append(polarity(seg))
        else: unresolved.append((r['ma_goc'], seg[:90]))
E = [{'tu': a, 'den': b, 'sac_thai': collections.Counter(p).most_common(1)[0][0], 'so_lan': len(p)} for (a, b), p in edges.items()]
json.dump(E, open(OUT + r'\quan_he_the_luc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
name = {r['ma_goc']: r['ten_goc'] for r in reg}
P('\n== đồ thị quan hệ (rút từ lời văn) ==')
P('cạnh có hướng:', len(E), dict(collections.Counter(e['sac_thai'] for e in E)), '| đoạn văn không gắn được thế lực nào:', len(unresolved))
deg = collections.Counter(); indeg = collections.Counter()
for e in E: deg[e['tu']] += 1; indeg[e['den']] += 1
P('được nhắc nhiều nhất (in-degree):', [(k, name[k], v) for k, v in indeg.most_common(8)])
isol = [r['ma_goc'] for r in reg if r['ma_goc'] not in deg and r['ma_goc'] not in indeg and r['nguon'] != 'TL']
P('thế lực KHÔNG có quan hệ nào gắn được (cô lập trong dữ liệu):', len(isol), isol)
tier_pairs = collections.Counter((next(x['nguon'] for x in reg if x['ma_goc'] == e['tu']), next(x['nguon'] for x in reg if x['ma_goc'] == e['den'])) for e in E)
P('cạnh theo nguồn (từ -> đến):', dict(tier_pairs))
P('ví dụ đoạn văn chưa gắn được (để xem tên bị nhắc nhưng không được định nghĩa):')
for c, s in unresolved[:40]: P('  ', c, '|', s)
open(OUT + r'\tom_tat_phan_tich.txt', 'w', encoding='utf-8').write('\n'.join(S))
