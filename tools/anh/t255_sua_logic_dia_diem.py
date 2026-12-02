"""t255: SỬA LOGIC địa điểm trong demo/data.js (người dùng 2026-12-02; nhật ký: the_gioi/93-nhat-ky-sua-logic-dia-diem.md).
Chạy SAU t254 (t182_xuat_demo -> t186 -> t191/t194 -> t253 -> t254 -> t255); chạy lại được (điều kiện đã hết thì không làm gì).
Luật:
 R1 Tông môn / thế gia là khu KÍN: bỏ chợ phường; ở tông môn bỏ thêm khách điếm (quan_tro) và nơi tu luyện (noi_tu_luyen); khu đệ tử là nhà (nghỉ, học, tham ngộ công pháp). Thế gia giữ 'Phòng khách'.
 R2 Văn phòng thế lực chính quyền / tình báo / băng nhóm / võ phái đối địch KHÔNG nằm trong khu tông môn / thế gia (trừ chủ khu): chuyển sang khu mở gần nhất cùng nước
    (trấn / thành / trung tâm). Cho phép ở lại: thế lực kinh tế và văn hoá (ALLOW). Sự kiện gắn văn phòng đó đổi theo nút mới.
 R3 Văn phòng trùng chức năng với dịch vụ có sẵn thì GỘP: quan phủ ↔ huyện nha, rèn binh khí ↔ tiệm rèn, dược ↔ y quán. Văn phòng thế chỗ dịch vụ (dong_vai), dịch vụ chung bị xoá.
 R4 Gộp loại: điểm nhận nhiệm vụ + nhà lao → huyện nha; xưởng chế tác → tiệm rèn; dược các → y quán. (gop = các loại đã gộp; sự kiện / hành động theo loại cũ vẫn khớp)
 R5 Đổi tên: khách điếm / tửu lâu; y quán / dược các; tiệm rèn / xưởng chế tác.
 R6 Tính lại ô Tab 1 theo bảng khuôn mới (khuon_dia_diem.json bang_tab) sau khi gộp."""
import json, os, re, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(HERE + '/../..')
DL = ROOT + '/the_gioi/du_lieu'; P = ROOT + '/demo/data.js'
ECON = {'thuong_tai_chinh', 'van_tai_lac_da', 'ngoc_trai_hai_san', 'dan_duoc', 'ren_binh_khi', 'det_may_am_khi'}
CULT = {'phat_mon', 'dao_mon', 'tu_hanh'}
ALLOW = ECON | CULT                      # thế lực được ở trong khu kín (kinh tế, văn hoá); ĐỔI Ở ĐÂY nếu muốn khác
OWNER_HANG = {'chu_khu', 'tong_dan'}
CLOSED = {'tong_mon', 'the_gia'}; OPEN = {'tran', 'thanh', 'trung_tam'}
MERGE_SVC = [('nha_mon', {'quan_phu'}), ('tiem_ren', {'ren_binh_khi'}), ('y_quan', {'dan_duoc'})]
GOP = {'nha_mon': ['diem_nhiem_vu', 'nha_lao'], 'tiem_ren': ['xuong_che_tac'], 'y_quan': ['duoc_cac']}
TEN = {'quan_tro': 'Khách điếm / Tửu lâu', 'y_quan': 'Y quán / Dược các', 'tiem_ren': 'Tiệm rèn / Xưởng chế tác', 'khu_de_tu': 'Khu đệ tử (nhà ở, học & tham ngộ công pháp)'}
CN_THEM = {'nha_mon': ' · gồm bảng nhiệm vụ / treo thưởng và nhà lao', 'tiem_ren': ' · gồm xưởng chế tác', 'y_quan': ' · gồm bán thuốc (dược các)', 'quan_tro': ' · gồm tửu lâu (ăn uống, nghe kể chuyện); nơi nghỉ ngơi và ký gửi đồ', 'khu_de_tu': ' · nhà của đệ tử: nghỉ ngơi (sang tháng), học và tham ngộ công pháp, ký gửi đồ'}


def main():
    txt = open(P, encoding='utf-8').read(); data = json.loads(re.match(r'const DATA = (.*);\s*$', txt, re.S).group(1))
    K = json.load(open(DL + '/khuon_dia_diem.json', encoding='utf-8')); bang = K['bang_tab']
    raw = {x['khu']: x for x in json.load(open(DL + '/dia_diem_khu.json', encoding='utf-8'))['khu']}
    rhang = {(nid, 'vp:' + d['the_luc']): d.get('hang') for nid, x in raw.items() for d in x['dia_diem'] if d['id'] == 'van_phong_the_luc'}
    NODE = {n['id']: n for n in data['ban_do']['nut']}; TL = data['thu_the_luc']; DD = data['dia_diem']
    khu = {nid: kd for nid, kd in DD.items() if 'tab1' in kd}
    LOG = Counter(); EX = {}

    def log(rule, msg):
        LOG[rule] += 1; EX.setdefault(rule, [])
        if len(EX[rule]) < 6: EX[rule].append(msg)

    lv = lambda e: (TL.get(e.get('the_luc')) or {}).get('linh_vuc')
    tangn = lambda e: int(str((TL.get(e.get('the_luc')) or {}).get('tang', 'C9'))[1:] or 9) if str((TL.get(e.get('the_luc')) or {}).get('tang', 'C9'))[1:].isdigit() else 9
    score = lambda nid, e: (0 if rhang.get((nid, e['id'])) == 'chu_khu' else 1) * 100 + tangn(e) * 10 + 5
    # ---- R1 khu kín ----
    for nid, kd in khu.items():
        if kd['khuon'] not in CLOSED: continue
        bo = ('quan_tro', 'noi_tu_luyen', 'phuong_thi') if kd['khuon'] == 'tong_mon' else ('phuong_thi',)       # khu kín: không chợ phường; tông môn không khách điếm / nơi tu luyện
        n0 = len(kd['dia_diem']); kd['dia_diem'] = [e for e in kd['dia_diem'] if e['id'] not in bo]
        if len(kd['dia_diem']) != n0: log('R1', f"{NODE[nid]['ten']}: bỏ {', '.join(b for b in bo)} (khu kín)")
    # ---- R2 chuyển văn phòng ra khỏi khu kín ----
    moves = []
    for nid, kd in khu.items():
        if kd['khuon'] not in CLOSED: continue
        owners = {lv(e) for e in kd['dia_diem'] if e['id'].startswith('vp:') and rhang.get((nid, e['id'])) in OWNER_HANG}      # cùng lĩnh vực với chủ khu thì ở lại (vd. Ngân Hình Môn Tổng Nha giữ quan phủ)
        for e in kd['dia_diem']:
            if e['id'].startswith('vp:') and lv(e) not in ALLOW | owners and rhang.get((nid, e['id'])) not in OWNER_HANG: moves.append((nid, e))
    pool = [i for i, kd in khu.items() if kd['khuon'] in OPEN]
    for nid, e in moves:
        n = NODE[nid]; cand = [i for i in pool if NODE[i]['quoc_gia'] == n['quoc_gia'] and not any(x['id'] == e['id'] for x in khu[i]['dia_diem'])]
        if not cand: log('R2_khong_co_cho', f"{e['ten']}"); continue
        d = min(cand, key=lambda i: (NODE[i]['x'] - n['x']) ** 2 + (NODE[i]['y'] - n['y']) ** 2)
        khu[nid]['dia_diem'] = [x for x in khu[nid]['dia_diem'] if x is not e]
        e2 = {k: v for k, v in e.items() if k not in ('tab', 'o')}; e2['chuyen_tu'] = nid; khu[d]['dia_diem'].append(e2)
        for ev in data['su_kien']:
            if ev.get('dd_vao') != e['id']: continue
            for fld in ('noi',):
                kk = ev.get('khu') or {}; L = kk.get(fld)
                if L and nid in L: kk[fld] = [d if x == nid else x for x in L]; kk[fld] = list(dict.fromkeys(kk[fld]))
            if ev.get('khu_demo') and nid in ev['khu_demo']: ev['khu_demo'] = list(dict.fromkeys([d if x == nid else x for x in ev['khu_demo']]))
        rhang[(d, e['id'])] = rhang.get((nid, e['id']))
        log('R2', f"{e['ten']}: {n['ten']} → {NODE[d]['ten']}")
    # ---- R3 gộp văn phòng vào dịch vụ trùng chức năng ----
    for nid, kd in khu.items():
        if kd['khuon'] in CLOSED: continue
        ents = kd['dia_diem']
        for svc, lvs in MERGE_SVC:
            if any(e.get('dong_vai') == svc for e in ents): continue
            g = next((e for e in ents if e['id'] == svc), None); vps = [e for e in ents if e['id'].startswith('vp:') and lv(e) in lvs and not e.get('dong_vai')]
            if not g or not vps: continue
            v = min(vps, key=lambda e: score(nid, e)); fac = (TL.get(v['the_luc']) or {}).get('ten', v['the_luc'])
            v['dong_vai'] = svc; v['ten'] = f"{g['ten']} ({fac})"; v['chuc_nang'] = (g.get('chuc_nang') or '') + ' — do ' + fac + ' điều hành'; v['quyen_vao'] = g.get('quyen_vao', v.get('quyen_vao'))
            if g.get('npc_cs'): v['npc_cs'] = g['npc_cs']
            v['gop'] = list(g.get('gop') or [])
            kd['dia_diem'] = [e for e in ents if e is not g]; ents = kd['dia_diem']
            log('R3', f"{NODE[nid]['ten']}: {svc} ← văn phòng {fac}")
    # ---- R4 gộp loại + R5 đổi tên ----
    for nid, kd in khu.items():
        ents = kd['dia_diem']
        for svc, olds in GOP.items():
            host = next((e for e in ents if e['id'] == svc or e.get('dong_vai') == svc), None)
            if not host: continue
            for o in olds:
                g = [e for e in ents if e['id'] == o]
                if not g: continue
                kd['dia_diem'] = ents = [e for e in ents if e['id'] != o]; host.setdefault('gop', [])
                if o not in host['gop']: host['gop'].append(o)
                log('R4', f"{NODE[nid]['ten']}: {o} → {svc}")
            if 'gop' in host and '(gộp)' not in host.get('chuc_nang', ''): host['chuc_nang'] = (host.get('chuc_nang') or '') + CN_THEM.get(svc, '') + ' (gộp)'
        for e in ents:
            tn = 'Phòng khách (nghỉ chân)' if (e['id'] == 'quan_tro' and kd['khuon'] == 'the_gia') else TEN.get(e['id'])
            if tn and e['ten'] != tn: e['ten'] = tn; log('R5', f"{e['id']} → {tn}")
            if e['id'] in ('quan_tro', 'khu_de_tu') and '(gộp)' not in e.get('chuc_nang', '') and 'gồm tửu lâu' not in e.get('chuc_nang', '') and 'nhà của đệ tử' not in e.get('chuc_nang', ''): e['chuc_nang'] = (e.get('chuc_nang') or '') + CN_THEM[e['id']]
    # ---- R6 tính lại ô Tab 1 ----
    for nid, kd in khu.items():
        ents = kd['dia_diem']; B = bang[kd['khuon']]; fixed = []
        for cid in B['co_dinh']:
            e = next((x for x in ents if (x['id'] == cid or x.get('dong_vai') == cid) and x not in fixed), None)
            if e: fixed.append(e)
        fac = [e for e in ents if e['id'].startswith('vp:') and e not in fixed]
        fac.sort(key=lambda e: (0 if e.get('tab') == 1 else 1, e.get('o', 99), score(nid, e)))
        pick = fac[:B['o_the_luc']]
        for e in ents: e['tab'] = 2; e.pop('o', None)
        for i, e in enumerate(fixed + pick, 1): e['tab'] = 1; e['o'] = i
        kd['tab1'] = {'co_dinh': [e['id'] for e in fixed], 'the_luc': [e['id'] for e in pick], 'n_tl': B['o_the_luc'], 'o_trong': B['o_the_luc'] - len(pick), 'tong': len(fixed) + B['o_the_luc']}
    open(P, 'w', encoding='utf-8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    # ---- nhật ký ----
    L = ['# Nhật ký sửa logic địa điểm — 2026-12-02', '', '> **[SINH TỰ ĐỘNG bởi `tools/anh/t255_sua_logic_dia_diem.py`]** theo phản hồi người dùng khi thử bản xem / game. Sửa trên `demo/data.js` (sau t254). Cấu hình thế lực được ở lại khu kín: `ALLOW` (kinh tế + văn hoá) đầu file.', '',
         '| Luật | Nội dung | Số lần |', '|---|---|---|']
    ND = {'R1': 'Khu tông môn / thế gia là khu kín: bỏ chợ phường; tông môn bỏ thêm khách điếm và nơi tu luyện (khu đệ tử là nhà)', 'R2': 'Văn phòng chính quyền / tình báo / băng nhóm / võ phái đối địch ra khỏi khu tông môn, thế gia → khu mở gần nhất cùng nước', 'R3': 'Văn phòng trùng chức năng thế chỗ dịch vụ (quan phủ ↔ huyện nha, rèn ↔ tiệm rèn, dược ↔ y quán)', 'R4': 'Gộp loại: nhiệm vụ + nhà lao → huyện nha; xưởng → tiệm rèn; dược các → y quán', 'R5': 'Đổi tên: khách điếm / tửu lâu; y quán / dược các; tiệm rèn / xưởng chế tác', 'R2_khong_co_cho': 'Văn phòng không tìm được khu mở để chuyển (giữ nguyên)'}
    for r in sorted(LOG): L.append(f'| {r} | {ND.get(r, "")} | {LOG[r]} |')
    L.append('')
    for r in sorted(EX): L += [f'## Ví dụ {r}'] + ['- ' + m for m in EX[r]] + ['']
    L += ['## Còn lại / ghi chú', '- Tab 1 đã tính lại theo `bang_tab` mới; thành: 7 ô cố định + 6 thế lực; kinh đô 8 + 8; tông môn 6 + 2.', '- Văn phòng "thế chỗ" dịch vụ (R3) có `dong_vai`; mã game (`ddK`, `ddKhopD`, `npcLoc`) đã đọc `dong_vai` và `gop` để hành động / sự kiện theo loại cũ vẫn khớp.', '- Văn phòng chuyển khu (R2) có `chuyen_tu`; sự kiện nội bộ của thế lực đó đã đổi `khu.noi` / `khu_demo` sang nút mới.', '- Khu thế gia giữ "phòng khách" (khách điếm) vì có người ngoài vào được; nếu muốn bỏ như tông môn thì sửa R1.']
    doi = sum(v for k, v in LOG.items() if k not in ('R2_khong_co_cho', 'R5'))
    MD = ROOT + '/the_gioi/93-nhat-ky-sua-logic-dia-diem.md'
    if doi or not os.path.exists(MD): open(MD, 'w', encoding='utf-8', newline='\n').write('\n'.join(L) + '\n')   # chạy lại không còn gì để sửa thì giữ nhật ký của lần chạy thật
    print(dict(LOG)); return 0


if __name__ == '__main__': sys.exit(main())
