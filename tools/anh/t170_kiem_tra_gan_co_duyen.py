# -*- coding: utf-8 -*-
"""t170: kiểm tra TÍNH KHẢ THI của cách 'gán lúc tạo ván' (t169): thời gian, kích thước, độ phủ nấc × nước, tính xác định, rò tên người, chỗ trống chưa điền,
độ khác nhau giữa các ván, mẫu không bao giờ được chọn, mất thế lực => mất sự kiện, tốc độ tra cứu lúc chơi. Ghi the_gioi/44-kiem-tra-gan-co-duyen.md."""
import os, re, json, time, random, hashlib, collections, statistics
import t169_tao_van_co_duyen as B
D = B.D
SEEDS = list(range(1, 31))
LEADERS = set()
for k, h in B.H.items():
    for s in h['thu_lanh']:
        for part in s.split(' & '):
            nm = part.split(' (')[0].strip()
            if len(nm) >= 4: LEADERS.add(nm)
PH = re.compile(r'\{[a-z_0-9]+\}')
res = {'t': [], 'n': [], 'bytes': [], 'ph': 0, 'leak': 0, 'leak_ten': []}
runs = {}
for s in SEEDS:
    t0 = time.perf_counter(); ev = B.bake_all(s); dt = time.perf_counter() - t0
    txt = json.dumps(ev, ensure_ascii=False)
    res['t'].append(dt * 1000); res['n'].append(len(ev)); res['bytes'].append(len(txt.encode('utf-8')))
    res['ph'] += len(PH.findall(txt))
    lk = [nm for nm in LEADERS if nm in txt]
    if lk: res['leak'] += 1; res['leak_ten'] += lk[:3]
    runs[s] = ev
# xác định
h1 = hashlib.md5(json.dumps(B.bake_all(7), ensure_ascii=False, sort_keys=True).encode()).hexdigest(); h2 = hashlib.md5(json.dumps(B.bake_all(7), ensure_ascii=False, sort_keys=True).encode()).hexdigest()
h3 = hashlib.md5(json.dumps(B.bake_all(8), ensure_ascii=False, sort_keys=True).encode()).hexdigest()
# độ phủ nấc x nước (số sự kiện mà người chơi có thể gặp: nac chứa n, nước đúng), lấy ván 1 và min trên 30 ván
nuoc = sorted({B.H[k]['quoc_gia'] for k in B.ALLF})
def cover(ev):
    c = collections.defaultdict(int)
    for e in ev:
        for n in range(e['nac'][0], e['nac'][1] + 1): c[(e['quoc_gia'], n)] += 1
    return c
cov_min = {}
for s, ev in runs.items():
    c = cover(ev)
    for q in nuoc:
        for n in range(1, 19): cov_min[(q, n)] = min(cov_min.get((q, n), 10 ** 9), c.get((q, n), 0))
zero = sorted((q, n) for (q, n), v in cov_min.items() if v == 0)
zero_by = collections.defaultdict(list)
for q, n in zero: zero_by[q].append(n)
band_min = {n: min(cov_min[(q, n)] for q in nuoc) for n in range(1, 19)}
# phân bố theo mẫu / kiểu
use = collections.Counter(e['mau'] for ev in runs.values() for e in ev)
never = [t['ma'] for t in B.TEMPL if use[t['ma']] == 0]
kieu = collections.Counter(e['kieu'] for e in runs[1]); tv = collections.Counter(e['thanh_vien'] for e in runs[1]); sm = collections.Counter(e['suc_manh_so_voi_vung'] for e in runs[1])
per_f = collections.Counter(e['the_luc'] for e in runs[1]); pf = sorted(per_f.values())
# khác nhau giữa 2 ván
def sig(ev): return {(e['the_luc'], e['mau']) for e in ev if e['suc_manh_so_voi_vung'] == 'vuot_vung'}
sim = [len(sig(runs[a]) & sig(runs[b])) / max(1, len(sig(runs[a]) | sig(runs[b]))) for a, b in zip(SEEDS[:-1], SEEDS[1:])]
# thế lực mất
rnd = random.Random(5); dead = rnd.sample(B.ALLF, 10); ev1 = runs[1]; t0 = time.perf_counter(); after = B.invalidate(ev1, dead); dt_inv = (time.perf_counter() - t0) * 1000
# tra cứu lúc chơi
by, by_nuoc = B.index(ev1); fac = B.ALLF; N = 200000; t0 = time.perf_counter(); r = random.Random(1); x = 0
for _ in range(N):
    q = r.choice(nuoc); n = r.randint(1, 18); x += len([e for e in by_nuoc[q] if e['nac'][0] <= n <= e['nac'][1]])
dt_q = (time.perf_counter() - t0) / N * 1e6
t0 = time.perf_counter()
for _ in range(N): x += len(by[r.choice(fac)])
dt_f = (time.perf_counter() - t0) / N * 1e6
# kiểm khởi tạo thế lực chết trước ván
alive = set(B.H) - set(dead[:5]); evd = B.bake_all(1, alive=alive); chet = [e for e in evd if e['the_luc'] in dead[:5] or e['the_luc_phu'] in dead[:5] or e['the_luc_cao'] in dead[:5]]
nb = lambda k, a, b: (a[k] if k in a else b[k])
phu_sai = [e for e in ev1 if e['the_luc_phu'] and e['the_luc_phu'] not in nb(e['the_luc'], B.NEIGH_NUT, B.NEIGH_NUT_ALL) and e['the_luc_phu'] not in nb(e['the_luc'], B.NEIGH_NUOC, B.NEIGH_NUOC_ALL)]
# 3 lĩnh vực không có mẫu nào hợp?
lv_cov = collections.defaultdict(set)
for t in B.TEMPL:
    for k in B.ALLF:
        if (B.eligible(t, k, set(B.H)) if k in B.SMALL else None): lv_cov[B.H[k]['linh_vuc']].add(t['ma'])
thin = sorted((lv, len(v)) for lv, v in lv_cov.items())[:5]
M = lambda l: '%.1f' % statistics.mean(l)
gr = collections.Counter(k for e in runs[1] for k in e.get('nhom_loai_tru', [])); gr_ev = sum(1 for e in runs[1] if e.get('nhom_loai_tru'))
R = ['# Kiểm tra tính khả thi: gán cơ duyên lúc tạo ván (t169, t170) — 2026-11-20', '',
     '> Sinh bởi `tools/anh/t170_kiem_tra_gan_co_duyen.py`. Cách làm: `t168` (35 mẫu thế lực nhỏ) + `t171` (23 mẫu cao tầng) → `t169` (tạo ván theo seed: `bake_all`) → instance cho 59 thế lực nhỏ và 40 thế lực trung / lớn. Chạy %d ván (seed 1–%d).' % (len(SEEDS), SEEDS[-1]), '',
     '## 1. Kết quả tóm tắt', '', '| Chỉ tiêu | Kết quả | Đánh giá |', '|---|---|---|',
     '| Thời gian tạo một ván | trung bình %s ms, tối đa %.0f ms | rất nhẹ, chạy một lần lúc tạo thế giới |' % (M(res['t']), max(res['t'])),
     '| Số sự kiện mỗi ván | %s–%s (TB %s) | %d thế lực (59 nhỏ + 40 trung / lớn), mỗi thế lực %d–%d sự kiện |' % (min(res['n']), max(res['n']), M(res['n']), len(B.ALLF), pf[0], pf[-1]),
     '| Dung lượng mỗi ván | TB %.0f KB, tối đa %.0f KB | nhỏ, lưu thẳng vào file ván |' % (statistics.mean(res['bytes']) / 1024, max(res['bytes']) / 1024),
     '| Chỗ trống chưa điền | **%d** | %s |' % (res['ph'], 'đạt' if res['ph'] == 0 else 'LỖI, cần sửa'),
     '| Rò tên người vào tên / văn bản sự kiện | **%d ván / %d** (tên thủ lĩnh trong dữ liệu: %d) | %s |' % (res['leak'], len(SEEDS), len(LEADERS), 'đạt: văn bản chỉ dùng thế lực + chức vụ' if res['leak'] == 0 else 'LỖI: ' + ', '.join(res['leak_ten'][:5])),
     '| Cùng seed → cùng kết quả | %s | %s |' % ('giống' if h1 == h2 else 'KHÁC', 'đạt, test lặp được' if h1 == h2 else 'LỖI'),
     '| Khác seed → khác kết quả | %s | %s |' % ('khác' if h1 != h3 else 'GIỐNG', 'đạt' if h1 != h3 else 'LỖI'),
     '| Độ trùng sự kiện vượt vùng giữa hai ván liền nhau | TB %.0f%% | thấp = chơi lại thấy khác |' % (100 * statistics.mean(sim)),
     '| Mẫu không bao giờ được chọn trong %d ván | %s | %s |' % (len(SEEDS), ', '.join(never) or 'không có', 'mọi mẫu đều dùng được' if not never else 'cần xem điều kiện'),
     '| Thế lực mất sau khi tạo ván (10 thế lực chết) | giữ %d / %d sự kiện, lọc %.2f ms | đạt: đủ một lượt lọc theo id |' % (len(after), len(ev1), dt_inv),
     '| Thế lực chết TRƯỚC khi tạo ván (5 thế lực) | %d sự kiện còn nhắc thế lực chết | %s |' % (len(chet), 'đạt' if not chet else 'LỖI'),
     '| Thế lực láng giềng (phụ) hợp lệ | %d sai / %d sự kiện có thế lực phụ | %s |' % (len(phu_sai), sum(1 for e in ev1 if e['the_luc_phu']), 'đạt' if not phu_sai else 'LỖI'),
     '| Nhóm loại trừ (thưởng độc nhất) trong một ván | %d nhóm, %d / %d sự kiện thuộc ít nhất một nhóm | mỗi nhóm chỉ kích hoạt một sự kiện cho mỗi người chơi |' % (len(gr), gr_ev, len(runs[1])),
     '| Tra sự kiện theo thế lực lúc chơi | %.2f µs / lần | đủ nhanh (chỉ so id, không so khớp điều kiện cả kho) |' % dt_f,
     '| Tra sự kiện theo (nước, nấc) lúc chơi | %.2f µs / lần | đủ nhanh |' % dt_q, '',
     '## 2. Độ phủ nấc × nước', '', 'Số sự kiện tối thiểu mà người chơi có thể gặp ở mỗi nấc, trên cả 7 nước, trong 30 ván:', '', '| Nấc | ' + ' | '.join(str(n) for n in range(1, 19)) + ' |', '|---|' + '---|' * 18,
     '| min | ' + ' | '.join(str(band_min[n]) for n in range(1, 19)) + ' |', '',
     '**Ô (nước, nấc) không có sự kiện nào ở ít nhất một ván:** %d trên %d ô.' % (len(zero), len(nuoc) * 18)]
for q, ns in sorted(zero_by.items()): R.append('- %s: nấc %s' % (q, ', '.join(map(str, ns))))
cao = [e for e in runs[1] if e['tang'] in ('C0', 'C1', 'C2')]; nho = [e for e in runs[1] if e['tang'] in ('C3', 'C4')]
def covn(evs, n): return sum(1 for e in evs if e['nac'][0] <= n <= e['nac'][1])
R += ['', '## 2b. Đóng góp theo tầng (ván 1)', '', '| Nấc | ' + ' | '.join(str(n) for n in range(10, 19)) + ' |', '|---|' + '---|' * 9, '| thế lực nhỏ | ' + ' | '.join(str(covn(nho, n)) for n in range(10, 19)) + ' |', '| thế lực trung / lớn | ' + ' | '.join(str(covn(cao, n)) for n in range(10, 19)) + ' |', '',
      'Cao tầng: %d sự kiện (%d thế lực), nhóm: %s; thành viên: %s.' % (len(cao), len({e['the_luc'] for e in cao}), ', '.join('%s %d' % kv for kv in collections.Counter(e['nhom'] for e in cao).items()), ', '.join('%s %d' % kv for kv in collections.Counter(e['thanh_vien'] for e in cao).items()))]
R += ['', '## 3. Phân bố (ván 1)', '', '- Theo kiểu: ' + ', '.join('%s %d' % kv for kv in kieu.most_common()), '- Theo loại thành viên: ' + ', '.join('%s %d' % kv for kv in tv.most_common()), '- Theo sức mạnh so với vùng: ' + ', '.join('%s %d' % kv for kv in sm.most_common()),
      '- Số mẫu hợp lệ thấp nhất theo lĩnh vực: ' + ', '.join('%s (%d mẫu)' % t for t in thin), '']
open(os.path.normpath(D + '/../../the_gioi/44-kiem-tra-gan-co-duyen.md'), 'w', encoding='utf-8').write('\n'.join(R) + '\n')
print('\n'.join(R[6:24]))
print('ô thiếu', len(zero), '| leaders', len(LEADERS), '| never', never)
