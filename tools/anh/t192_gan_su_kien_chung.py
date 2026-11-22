"""t192: gán sự kiện LẶP LẠI (kích vao_khu) và CHUỖI CHUNG vào LOẠI địa điểm (doc 67).
Sự kiện chung không thuộc thế lực nên không gắn một địa điểm cụ thể mà gắn LOẠI địa điểm (ví dụ quán trọ, bãi ngoài, y quán...);
khi người chơi vào một địa điểm đúng loại trong khu hợp điều kiện thì có thể kích hoạt. Khu không có địa điểm đúng loại: vẫn kích theo khu như cũ.
Sự kiện kích theo đường đi, mỗi ngày, sau trận, khi bị thương: không phải sự kiện tại địa điểm, giữ nguyên.
Ra: du_lieu/gan_su_kien_chung.json. Chạy lại được."""
import json, re, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
D = r'D:\Code\Game\demo\data.js'
data = json.loads(re.match(r'const DATA = (.*);\s*$', open(D, encoding='utf8').read(), re.S).group(1))

# từ khoá trong tên + mô tả -> khoá địa điểm (khớp chuỗi con với khoá địa điểm, ví dụ 'tang_kinh' khớp 'tang_kinh_cac')
KW = [
    (r'thầy thuốc|thuốc|y sư|băng bó|chẩn mạch|bệnh|lang trung|thương binh', ['y_quan', 'y_duong', 'duoc_cac', 'phuong_thi']),
    (r'thương nhân|bán|trà|chợ|hàng hóa|buôn|rượu|túi tiền|hồ ly', ['phuong_thi', 'quan_tro']),
    (r'ăn mày|ăn xin|khất|lão ăn|bữa cơm|lão nông|nông dân', ['quan_tro', 'phuong_thi', 'mieu_hoang']),
    (r'tàng kinh|kinh thư|sách|ba câu hỏi', ['tang_kinh', 'bat_nha', 'truyen_cong']),
    (r'rèn|thép|binh khí|đúc|thợ rèn', ['tiem_ren', 'lo_duc', 'xuong_che_tac']),
    (r'quan thanh liêm|vu oan|tù|ngục|rương|án|truy nã|treo thưởng', ['nha_mon', 'diem_nhiem_vu', 'nha_lao']),
    (r'mộ|di cốt|cổ mộ|xương|oan hồn|huyết quan', ['di_tich', 'bai_chien_truong', 'vung_sau']),
    (r'thần thú|linh thú|thú|hổ|sói|chim ưng|ưng|báo|rắn', ['bai_ngoai', 'o_thu', 'vung_ngoai']),
    (r'suối|hang|thác|rừng|cây thuốc|mưa|hồ|sông|linh khí|ráng|thợ săn|băng|tảng băng', ['bai_ngoai', 'diem_thu_thap', 'vung_ngoai']),
    (r'đạo sĩ|đạo đồng|luận đạo|đan hạ', ['dan_phong', 'tri_khach', 'chinh_dien']),
    (r'sư lão|chùa|phật|nước thanh tâm|thiền', ['bat_nha', 'tri_khach', 'tang_kinh', 'chua_nho']),
    (r'kiếm|vết kiếm|chiêu', ['luan_kiem_dai', 'vo_duong', 'kiem_trung', 'dien_vo', 'bai_ngoai']),
    (r'đàn|nhạc|sáo|ca', ['quan_tro', 'phuong_thi', 'bai_ngoai']),
    (r'cơ quan|khôi lỗi', ['xuong_co_quan', 'khoi_loi', 'phong_che_tao', 'vung_ngoai']),
    (r'cổ trùng|độc|trùng', ['co_trung', 'doc_tri', 'bai_ngoai']),
    (r'thần công|phép thử', ['vung_sau', 'di_tich', 'dien_vo', 'luan_kiem_dai']),
    (r'thư|nợ|ân tình|cứu|trở lại', ['quan_tro', 'phuong_thi', 'nha_truong_thon', 'diem_nhiem_vu']),
]
# gợi ý theo bộ lọc khu của sự kiện
LV = {'phat_mon': ['bat_nha', 'tri_khach', 'tang_kinh', 'chua_nho'], 'dao_mon': ['dan_phong', 'tri_khach', 'tang_kinh'], 'dan_duoc': ['duoc_cac', 'duoc_vien', 'dan_phong', 'duoc_duong'],
      'ma_giao_sat_thu': ['mat_dan', 'sat_thu_duong', 'hang_o'], 'ren_binh_khi': ['tiem_ren', 'lo_duc', 'xuong_che_tac'], 'quan_phu': ['nha_mon', 'diem_nhiem_vu', 'nha_lao'],
      'kiem_dao_phai': ['luan_kiem_dai', 'vo_duong', 'kiem_trung', 'dien_vo']}
MT = {'rừng': ['bai_ngoai', 'diem_thu_thap', 'vung_ngoai'], 'núi': ['bai_ngoai', 'vung_ngoai', 'diem_thu_thap'], 'hang': ['di_tich', 'vung_sau'], 'sông': ['bai_ngoai'], 'sa mạc': ['bai_ngoai', 'vung_ngoai'],
      'chiến trường': ['bai_chien_truong', 'vung_ngoai']}
KHONG_DIA_DIEM = {'duong_di', 'moi_ngay', 'sau_tran', 'dang_bi_thuong'}   # không phải sự kiện tại địa điểm


def _tim(txt):
    for pat, keys in KW:
        m = re.search(r'(?<!\w)(?:' + pat + r')(?!\w)', txt)   # biên từ (tránh 'mộ' khớp 'một')
        if m: return keys, 'từ khoá: ' + m.group(0)
    return [], ''


def loai_cho(e):
    out, why = [], []
    keys, w = _tim((e.get('ten') or '').lower())          # tên ưu tiên
    if not keys: keys, w = _tim((e.get('mo_ta') or '').lower())   # rồi mới tới mô tả
    if keys: out += keys; why.append(w)
    k = e.get('khu') or {}
    for lv in k.get('linh_vuc') or []:
        if lv in LV: out += LV[lv]; why.append('lĩnh vực ' + lv)
    for m in k.get('moi_truong') or []:
        if m in MT: out += MT[m]; why.append('môi trường ' + m)
    if not out:
        dt = k.get('dia_tang') or []
        if dt and set(dt) <= {'T3', 'T4'}: out = ['quan_tro', 'phuong_thi', 'nha_truong_thon']; why.append('địa tầng nhỏ')
        elif dt and set(dt) <= {'T1', 'T2'}: out = ['phuong_thi', 'quan_tro', 'nha_mon']; why.append('địa tầng lớn')
        elif dt: out = ['quan_tro', 'phuong_thi']; why.append('địa tầng hỗn hợp')
    return list(dict.fromkeys(out)), '; '.join(why)


ket = {}
thong_ke = collections.Counter()
for nhom in ('lap_lai', 'chuoi_chung'):
    for e in data[nhom]:
        kich = e.get('kich_hoat') or 'vao_khu'
        if kich in KHONG_DIA_DIEM:
            ket[e['id']] = {'nhom': nhom, 'ten': e['ten'], 'kich': kich, 'dd_loai': None, 'ly_do': 'kích theo đường đi/ngày/trận/thương, không phải địa điểm'}
            thong_ke[(nhom, 'giữ nguyên')] += 1; continue
        keys, why = loai_cho(e)
        ket[e['id']] = {'nhom': nhom, 'ten': e['ten'], 'kich': kich, 'dd_loai': keys or None, 'ly_do': why or 'không đoán được loại địa điểm'}
        thong_ke[(nhom, 'gắn loại' if keys else 'không gắn')] += 1

# độ phủ: với mỗi khu, sự kiện gắn loại có địa điểm khớp không
dd = data['dia_diem']
NUT = {x['id']: x for x in data['ban_do']['nut']}
khop = lambda keys, d: any(k in d['id'].replace('dt:', '') for k in keys)
khu_ok = collections.Counter(); khong_khop = collections.Counter(); n_cap = 0
for eid, r in ket.items():
    if not r['dd_loai']: continue
    ev = next(x for x in data[r['nhom']] if x['id'] == eid)
    kh = ev.get('khu') or {}
    for nid, v in dd.items():
        n = NUT.get(nid)
        if n is None: continue   # dữ liệu VY/KS còn sót từ lần nạp trước
        # khu hợp bộ lọc địa tầng (nếu có)
        if kh.get('dia_tang') and n.get('tier') not in kh['dia_tang'] and not (n.get('tier') == 'KDB' and 'KDB' in kh['dia_tang']): continue
        n_cap += 1
        if any(khop(r['dd_loai'], d) for d in v['dia_diem']): khu_ok[eid] += 1
        else: khong_khop[eid] += 1
res = []
def chk(n, o, d=''): res.append((n, o, d))
gan = [r for r in ket.values() if r['dd_loai']]
chk('sự kiện chung kích theo khu đều có loại địa điểm', all(r['dd_loai'] for r in ket.values() if r['kich'] == 'vao_khu'), [(i, r['ten']) for i, r in ket.items() if r['kich'] == 'vao_khu' and not r['dd_loai']][:5])
chk('mỗi sự kiện gắn loại có khu hợp lệ (có địa điểm khớp, hoặc rơi về kích theo khu)', all(khu_ok[i] + khong_khop[i] > 0 for i, r in ket.items() if r['dd_loai']), [i for i, r in ket.items() if r['dd_loai'] and not (khu_ok[i] + khong_khop[i])][:6])
chk('(thông tin) sự kiện chỉ chạy theo khu vì không khu hợp lệ nào có địa điểm khớp', True, [i for i, r in ket.items() if r['dd_loai'] and not khu_ok[i]][:8])
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Gắn LOẠI địa điểm (khớp chuỗi con với khoá địa điểm). Khu không có địa điểm đúng loại thì sự kiện vẫn kích theo khu.', 'ket': ket},
          open(f'{DL}\\gan_su_kien_chung.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('thống kê:', dict(thong_ke))
tong_khop = sum(khu_ok.values()); tong_khong = sum(khong_khop.values())
print('cặp (sự kiện, khu hợp lệ): có địa điểm khớp %d, không khớp (rơi về kích theo khu) %d' % (tong_khop, tong_khong))
c = collections.Counter(k for r in gan for k in r['dd_loai'][:1]); print('loại địa điểm chính nhiều nhất:', c.most_common(8))
for eid, r in list(ket.items())[:0]: pass
print('ví dụ:'); [print('  ', i, '|', r['ten'][:34], '|', r['dd_loai'], '|', r['ly_do']) for i, r in list(ket.items())[:6]]
sinh = [(e['id'], e['ten']) for e in data['chuoi_chung'] if any(b.get('loai') == 'sinh_khu' for b in (e.get('buoc') or []))]
print('chuỗi có bước sinh_khu (thôn ẩn?):', sinh)
