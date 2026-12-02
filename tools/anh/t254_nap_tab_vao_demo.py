"""t254: NẠP Tab 1 / Tab 2 vào demo/data.js -> DATA.dia_diem[nút] (luồng mới bước 3; the_gioi/84 §9, 86).
 - Chạy SAU t253 (dữ liệu the_gioi/du_lieu) và SAU t186 / t191 / t194 (nạp địa điểm vào demo); chạy lại được (xoá phần nguon='tab_o' rồi thêm lại).
 - Mỗi địa điểm demo có `tab` (1 = bản đồ ghép, 2 = danh sách ngoại vi) và `o` (số ô Tab 1). Văn phòng thế lực 'vp:<mã>' lấy tab / ô từ bản gốc ('van_phong_the_luc' + the_luc).
 - Thêm địa điểm mới (tuu_lau, bai_dat, ...) theo bản gốc; khu có `tab1` = {co_dinh, the_luc, n_tl, o_trong, tong}.
 - KHÔNG đụng nút VY-* / KS-* (không có khu gốc) và không xoá địa điểm nào.
Chạy: python t254_nap_tab_vao_demo.py"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(HERE + '/../..')
DL = ROOT + '/the_gioi/du_lieu'; P = ROOT + '/demo/data.js'
ld = lambda f: json.load(open(f'{DL}/{f}.json', encoding='utf-8'))


def main():
    txt = open(P, encoding='utf-8').read(); data = json.loads(re.match(r'const DATA = (.*);\s*$', txt, re.S).group(1))
    K = ld('khuon_dia_diem'); by = {x['khu']: x for x in ld('dia_diem_khu')['khu']}
    cat = K['danh_muc']; ten_dc = K['ten_theo_nuoc']['dai_duc']; bang = K['bang_tab']; TOI_DA = K['tab_toi_da']
    loi = []; st = {}
    for nid, kd in data['dia_diem'].items():
        x = by.get(nid)
        if not x: continue
        kd['dia_diem'] = [e for e in kd['dia_diem'] if e.get('nguon') != 'tab_o']
        for e in kd['dia_diem']:
            for f in ('tab', 'o'): e.pop(f, None)
        # bảng tab từ bản gốc
        tb = {}
        for d in x['dia_diem']:
            i = 'vp:' + d['the_luc'] if d['id'] == 'van_phong_the_luc' else d['id']
            tb[i] = d
        have = {e['id'] for e in kd['dia_diem']}
        for d in x['dia_diem']:
            if d.get('nguon') != 'tab_o' or d['id'] in have: continue
            c = cat.get(d['id'], {})
            e = {'id': d['id'], 'ten': ten_dc.get(d['id'], c.get('ten', d['id'])), 'nhom': c.get('nhom', 'dv'), 'chuc_nang': c.get('chuc_nang', ''), 'quyen_vao': d.get('quyen_vao', c.get('quyen_vao', 'cong_khai')),
                 'hien': d.get('hien_thi_ban_dau', 'cong_khai'), 'gio': d['gio_tu_hub'], 'nguon': 'tab_o'}
            if c.get('npc_quay'): e['npc_cs'] = c['npc_quay']
            kd['dia_diem'].append(e); have.add(e['id'])
        n_tl = bang[kd['khuon']]['o_the_luc']; fixed = []; tl = []
        for e in kd['dia_diem']:
            d = tb.get(e['id'])
            if d and d.get('tab') == 1:
                e['tab'] = 1; e['o'] = d['o']
                (tl if e['id'].startswith('vp:') else fixed).append(e)
            else: e['tab'] = 2
        fixed.sort(key=lambda e: e['o']); tl.sort(key=lambda e: e['o'])
        kd['tab1'] = {'co_dinh': [e['id'] for e in fixed], 'the_luc': [e['id'] for e in tl], 'n_tl': n_tl, 'o_trong': max(0, n_tl - len(tl)), 'tong': len(fixed) + len(tl) + max(0, n_tl - len(tl))}
        s = st.setdefault(kd['khuon'], [0, 0, 0, 0]); s[0] += 1; s[1] += kd['tab1']['tong']; s[2] = max(s[2], kd['tab1']['tong']); s[3] += sum(1 for e in kd['dia_diem'] if e['tab'] == 2)
        if kd['tab1']['tong'] > TOI_DA: loi.append(f'{nid}: Tab 1 = {kd["tab1"]["tong"]} > {TOI_DA}')
        if kd['khuon'] == 'thon' and 'bai_dat' not in kd['tab1']['co_dinh']: loi.append(f'{nid}: thôn thiếu bai_dat ở Tab 1')
        if kd['khuon'] == 'tran' and 'tuu_lau' not in kd['tab1']['co_dinh']: loi.append(f'{nid}: trấn thiếu tuu_lau ở Tab 1')
    open(P, 'w', encoding='utf-8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    for k, s in st.items(): print(k, 'khu', s[0], 'tab1 tb', round(s[1] / s[0], 1), 'max', s[2], 'tab2 tb', round(s[3] / s[0], 1))
    print('lỗi', len(loi)); [print(' -', m) for m in loi[:20]]
    return 1 if loi else 0


if __name__ == '__main__': sys.exit(main())
