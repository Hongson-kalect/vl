"""t253: NÂNG CẤP dữ liệu địa điểm theo Tab 1 / Tab 2 (the_gioi/84 §9; luồng mới bước 1).
 - khuon_dia_diem.json : +8 loại địa điểm mới (bai_dat, dau_truong, cho_den_an, mieu, nha_dan, nghia_dia, ruong_vuon, ben_nuoc),
                         `bang_tab` theo khuôn (ô cố định + ô thế lực), `loi_ra`, `tab_toi_da`, xác suất khuôn đã chỉnh.
 - dia_diem_khu.json   : mỗi địa điểm có `tab` (1 = vẽ trên bản đồ, 2 = danh sách, 0 = hub / lối ra) và `o` (số ô nếu Tab 1);
                         thêm địa điểm mới theo khuôn (đánh dấu nguon='tab_o'); mỗi khu có `tab1` {co_dinh, the_luc, o_trong_the_luc, tong}.
 - KHÔNG xoá / sửa địa điểm cũ (gồm 278 địa điểm đặc thù dt:*, bậc 1/2/C2); chạy lại được (xoá phần nguon='tab_o' rồi thêm lại).
 - Ghi the_gioi/86-khuon-tab-o-ket-qua.md (thống kê + kiểm tự động).
Chạy: python t253_nang_cap_dia_diem_tab.py        (thoát mã 1 nếu có lỗi kiểm; vẫn ghi file để xem)
Số liệu tạm (ghi trong the_gioi/84 §9.4, người dùng duyệt 2026-12-02): ô thế lực thon 1 / tran 4 / thanh 6 / trung_tam 8 / tong_mon 2 / the_gia 3 / can_cu 2 / hac_thi 2 / cam_dia 0."""
import json, os, random, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(HERE + '/../..'); DL = ROOT + '/the_gioi/du_lieu'
TOI_DA = 20
LOI_RA = ['cong', 'cong_gia_toc', 'cua_vao_an', 'son_mon']          # lối ra, không là ô (người dùng 2026-12-02)

NEW_LOAI = {
    'bai_dat': {'ten': 'Bãi đất luyện võ', 'nhom': 'tu', 'chuc_nang': 'Sân đất trống công khai: luyện võ, đấu tập (người chơi luyện kĩ năng chú tâm)', 'npc_quay': None, 'quyen_vao': 'cong_khai', 'nguon_doc': '84 §9.2'},
    'dau_truong': {'ten': 'Đấu trường / lôi đài', 'nhom': 'tu', 'chuc_nang': 'Thách đấu, đăng ký giải, bảng xếp hạng', 'npc_quay': 'Chủ lôi đài', 'quyen_vao': 'cong_khai+tra_phi', 'nguon_doc': '84 §3.3'},
    'cho_den_an': {'ten': 'Chợ đen nhỏ (ẩn)', 'nhom': 'dv', 'chuc_nang': 'Hàng hiếm / hàng cấm; lộ bằng Mua tin', 'npc_quay': 'Đầu mối', 'quyen_vao': 'quen', 'nguon_doc': '84 §3.3'},
    'mieu': {'ten': 'Miếu / đền', 'nhom': 'dv', 'chuc_nang': 'Tĩnh tâm, quyên góp, tin, cơ duyên', 'npc_quay': 'Người trông miếu', 'quyen_vao': 'cong_khai', 'nguon_doc': '84 §3.3'},
    'nha_dan': {'ten': 'Nhà dân có chủ', 'nhom': 'dv', 'chuc_nang': 'Mẫu nhà riêng NPC; lộ khi có việc (manh mối, vật giấu)', 'npc_quay': 'Chủ nhà', 'quyen_vao': 'quen', 'nguon_doc': '84 §3.2'},
    'nghia_dia': {'ten': 'Nghĩa địa / mộ địa', 'nhom': 'hd', 'chuc_nang': 'Cơ duyên, vật giấu, mộ cổ nhỏ', 'npc_quay': None, 'quyen_vao': 'cong_khai', 'nguon_doc': '84 §3.3'},
    'ruong_vuon': {'ten': 'Ruộng / vườn thuốc', 'nhom': 'ct', 'chuc_nang': 'Thu hoạch nông sản, dược liệu', 'npc_quay': None, 'quyen_vao': 'cong_khai', 'nguon_doc': '84 §3.3'},
    'ben_nuoc': {'ten': 'Bến nước / bờ sông', 'nhom': 'dc', 'chuc_nang': 'Câu cá, thu hoạch ven nước (theo địa hình; chưa đặt vào khu nào — cần dữ liệu địa hình theo khu)', 'npc_quay': None, 'quyen_vao': 'cong_khai', 'nguon_doc': '84 §3.3'},
}
BANG = {   # khuôn -> ô cố định (Tab 1, theo thứ tự ô) + số ô thế lực
    'thon': (['nha_truong_thon', 'quan_tro', 'bai_dat', 'y_quan', 'phuong_thi'], 1),
    'tran': (['nha_mon', 'phuong_thi', 'quan_tro', 'y_quan', 'tiem_ren', 'vo_quan'], 4),
    'thanh': (['nha_mon', 'phuong_thi', 'quan_tro', 'y_quan', 'tiem_ren', 'vo_quan', 'cong_phap_cac'], 6),
    'trung_tam': (['nha_mon', 'phuong_thi', 'quan_tro', 'y_quan', 'tiem_ren', 'vo_quan', 'cong_phap_cac', 'tran_bao_cac'], 8),
    'tong_mon': (['dien_chinh', 'dien_vo_truong', 'tang_kinh_cac', 'y_duong', 'nhiem_vu_duong', 'khu_de_tu'], 2),
    'the_gia': (['dai_sanh', 'vo_duong', 'quan_tro', 'kho_vat_tu'], 3),
    'can_cu': (['sanh_chinh', 'bai_tap', 'kho_vat_tu', 'khu_de_tu'], 2),
    'hac_thi': (['hac_thi', 'quan_tro'], 2),
    'cam_dia': (['vung_ngoai', 'vung_sau'], 0),
}
# xác suất thêm địa điểm (1 = luôn có): ô cố định còn thiếu + Tab 2 mới. Chỉ thêm id chưa có trong khu.
THEM = {
    'thon': {'bai_dat': 1, 'y_quan': 1, 'phuong_thi': 1, 'mieu': .35, 'nha_dan': .5, 'nghia_dia': .15, 'ruong_vuon': .5},
    'tran': {'y_quan': 1, 'tiem_ren': 1, 'vo_quan': 1, 'mieu': .4, 'nha_dan': .6, 'nghia_dia': .2, 'cho_den_an': .2},
    'thanh': {'vo_quan': 1, 'cong_phap_cac': 1, 'dau_truong': .6, 'cho_den_an': .4, 'mieu': .3, 'nghia_dia': .3, 'nha_dan': .5},
    'trung_tam': {'dau_truong': 1, 'cho_den_an': .7, 'mieu': .5, 'nghia_dia': .5, 'nha_dan': 1},
    'cam_dia': {'nghia_dia': .3},
}
AN = {'cho_den_an': 'quen', 'nha_dan': 'quen'}          # địa điểm ẩn ban đầu: id -> quyen_vao
HANG = {'chu_khu': 0, 'T1': 1, 'T2': 2, 'tong_dan': 3, 'chi_da': 4, 'KDB': 5}


def doc(f): return json.load(open(f'{DL}/{f}', encoding='utf-8'))
def ghi(f, o, indent):
    s = json.dumps(o, ensure_ascii=False, indent=indent)
    open(f'{DL}/{f}', 'w', encoding='utf-8', newline='\n').write(s + '\n')


def diem_the_luc(e):   # ưu tiên ô thế lực: chủ khu, rồi cấp C mạnh (C0..C4), rồi hạng; tạm (84 §7 câu 3)
    t = int(str(e.get('tang', 'C9'))[1:] or 9) if str(e.get('tang', 'C9'))[1:].isdigit() else 9
    return ((0 if e.get('hang') == 'chu_khu' else 1) * 100 + t * 10 + HANG.get(e.get('hang'), 9), e.get('the_luc', ''))


def main():
    K = doc('khuon_dia_diem.json'); D = doc('dia_diem_khu.json')
    # ---- khuôn ----
    for k, v in NEW_LOAI.items(): K['danh_muc'][k] = v
    K['danh_muc'].pop('tuu_lau', None)                                         # 2026-12-02: tửu lâu gộp vào khách điếm
    K['danh_muc']['quan_tro']['ten'] = 'Khách điếm / Tửu lâu'                  # gộp chức năng (người dùng 2026-12-02)
    K['danh_muc']['y_quan']['ten'] = 'Y quán / Dược các'
    K['danh_muc']['tiem_ren']['ten'] = 'Tiệm rèn / Xưởng chế tác'
    K['danh_muc']['nha_mon']['chuc_nang'] = (K['danh_muc']['nha_mon'].get('chuc_nang', '').split(' · gồm')[0]) + ' · gồm bảng nhiệm vụ / treo thưởng và nhà lao'
    K['danh_muc']['khu_de_tu']['ten'] = 'Khu đệ tử (nhà ở, học và tham ngộ công pháp)'
    K['loi_ra'] = LOI_RA; K['tab_toi_da'] = TOI_DA
    K['ghi_chu_tab'] = 'Tab 1 = vẽ trên bản đồ hub (ô cố định + ô thế lực, ≤ tab_toi_da); Tab 2 = danh sách; tab 0 = hub / lối ra (cổng không là ô). the_gioi/84 §9, sinh bởi t253.'
    K['bang_tab'] = {kh: {'co_dinh': c, 'o_the_luc': n, 'tong': len(c) + n} for kh, (c, n) in BANG.items()}
    for kh, them in THEM.items():
        lst = K['khuon'][kh]['dia_diem']; gio = K['khuon'][kh].get('gio_hub_mac_dinh', 0.5)
        for i, xs in them.items():
            e = next((x for x in lst if x['id'] == i), None)
            if e: e['xac_suat'] = max(e['xac_suat'], xs) if xs >= 1 else e['xac_suat']
            else: lst.append({'id': i, 'xac_suat': xs, 'gio_tu_hub': gio, 'nguon': 'tab_o'})
    # ---- khu ----
    truoc = {}; moi = 0; loi = []
    for x in D['khu']:
        x['dia_diem'] = [e for e in x['dia_diem'] if e.get('nguon') != 'tab_o']
        for e in x['dia_diem']:
            for f in ('tab', 'o', 'loai_cho', 'tran_o'): e.pop(f, None)
        x['canh'] = [c for c in x['canh'] if not c.get('tab_o')]
        truoc[x['khu']] = len(x['dia_diem'])
        kh = x['khuon']; co_dinh, n_tl = BANG[kh]; gio0 = K['khuon'][kh].get('gio_hub_mac_dinh', 0.5)
        co = {e['id'] for e in x['dia_diem']}; rng = random.Random('t253:' + x['khu'])
        for i, xs in THEM.get(kh, {}).items():
            if i in co: continue
            if xs >= 1 or rng.random() < xs:
                tab1 = i in co_dinh; gio = gio0 if tab1 else round(max(.5, gio0 * 1.5) * 4) / 4
                e = {'id': i, 'gio_tu_hub': gio, 'nguon': 'tab_o'}
                if i in AN: e['hien_thi_ban_dau'] = 'an'; e['quyen_vao'] = AN[i]
                x['dia_diem'].append(e); x['canh'].append({'a': 'hub', 'b': i, 'gio': gio, 'tab_o': True}); moi += 1
        # ---- gán tab / ô ----
        vps = sorted([e for e in x['dia_diem'] if e['id'] == 'van_phong_the_luc'], key=diem_the_luc)
        o = 0; dd_co_dinh = []
        for i in co_dinh:
            e = next((e for e in x['dia_diem'] if e['id'] == i and 'tab' not in e), None)
            if e: o += 1; e['tab'] = 1; e['o'] = o; dd_co_dinh.append(i)
        tl_o = []
        for e in vps[:n_tl]: o += 1; e['tab'] = 1; e['o'] = o; tl_o.append(e.get('the_luc'))
        for e in x['dia_diem']:
            if 'tab' in e: continue
            if e['id'] == 'hub': e['tab'] = 0; e['loai_cho'] = 'hub'
            elif e['id'] in LOI_RA: e['tab'] = 0; e['loai_cho'] = 'loi_ra'
            else:
                e['tab'] = 2
                if e['id'] == 'van_phong_the_luc': e['tran_o'] = True       # văn phòng thế lực không có ô → danh sách
        x['tab1'] = {'co_dinh': dd_co_dinh, 'the_luc': tl_o, 'o_trong_the_luc': max(0, n_tl - len(tl_o)), 'tong': o}
        x['tab2_so'] = sum(1 for e in x['dia_diem'] if e['tab'] == 2)
    # ---- kiểm ----
    dt = sum(1 for x in D['khu'] for e in x['dia_diem'] if e['id'].startswith('dt:'))
    if dt != 278: loi.append(f'địa điểm đặc thù dt:* = {dt}, phải 278')
    goc = sum(truoc.values())
    if goc != 2523: loi.append(f'địa điểm cũ = {goc}, phải 2523')
    st = {}
    for x in D['khu']:
        kh = x['khuon']; s = st.setdefault(kh, {'khu': 0, 't1': [], 't2': [], 'trong': 0, 'tran_o': 0})
        s['khu'] += 1; s['t1'].append(x['tab1']['tong']); s['t2'].append(x['tab2_so']); s['trong'] += x['tab1']['o_trong_the_luc']
        s['tran_o'] += sum(1 for e in x['dia_diem'] if e.get('tran_o'))
        ids = [e['id'] for e in x['dia_diem']]
        if sum(1 for i in ids if i == 'hub') != 1: loi.append(f"{x['khu']}: hub ≠ 1")
        if x['tab1']['tong'] > TOI_DA: loi.append(f"{x['khu']}: Tab 1 = {x['tab1']['tong']} > {TOI_DA}")
        if any(e['id'] in LOI_RA and e['tab'] != 0 for e in x['dia_diem']): loi.append(f"{x['khu']}: lối ra thành ô")
        if any('tab' not in e for e in x['dia_diem']): loi.append(f"{x['khu']}: thiếu tab")
        if kh == 'thon' and not any(e['id'] == 'bai_dat' and e['tab'] == 1 for e in x['dia_diem']): loi.append(f"{x['khu']}: thôn thiếu bãi đất luyện võ ở Tab 1")
        nodes = set(ids) | {'van_phong:' + str(e.get('the_luc')) for e in x['dia_diem'] if e['id'] == 'van_phong_the_luc'}
        for c in x['canh']:
            if c['b'] not in nodes and c['a'] not in nodes: loi.append(f"{x['khu']}: cạnh lạc {c['a']}-{c['b']}")
        for e in x['dia_diem']:
            if not (e['id'] in K['danh_muc'] or e['id'].startswith(('dt:', 'vp:'))): loi.append(f"{x['khu']}: id lạ {e['id']}")
    D['trang_thai'] = 'DE XUAT 2026-12-02 chua duyet; da nang cap tab/o (t253)'
    ghi('khuon_dia_diem.json', K, 1); ghi('dia_diem_khu.json', D, 0)
    # ---- báo cáo ----
    L = ['# Nâng cấp khuôn địa điểm: Tab 1 / Tab 2 — kết quả — 2026-12-02', '',
         '> **[SINH TỰ ĐỘNG bởi `tools/anh/t253_nang_cap_dia_diem_tab.py`; chưa duyệt]** Luồng mới bước 1. Thiết kế: `the_gioi/84` §9. Dữ liệu: `du_lieu/khuon_dia_diem.json` (`bang_tab`, `loi_ra`, 9 loại mới) và `du_lieu/dia_diem_khu.json` (`tab`, `o`, `tab1`, `tab2_so`).', '',
         f'Địa điểm cũ giữ nguyên: {goc} (gồm {dt} đặc thù dt:*). Địa điểm mới thêm: {moi}. Chưa nối vào demo.', '',
         '| Khuôn | Số khu | Ô cố định | Ô thế lực | Tab 1 TB / max | Tab 2 TB / max | Ô thế lực còn trống | VP thế lực dư → Tab 2 |', '|---|---|---|---|---|---|---|---|']
    for kh, s in st.items():
        L.append(f"| {kh} | {s['khu']} | {len(BANG[kh][0])} | {BANG[kh][1]} | {sum(s['t1'])/s['khu']:.1f} / {max(s['t1'])} | {sum(s['t2'])/s['khu']:.1f} / {max(s['t2'])} | {s['trong']} | {s['tran_o']} |")
    L += ['', f'Kiểm tự động: {len(loi)} lỗi.'] + [f'- {m}' for m in loi[:40]]
    L += ['', '## Sai khác so với bảng §9.4 (cần biết)',
          '- Cổng (`cong`, `cong_gia_toc`, `cua_vao_an`) và **sơn môn** (`son_mon`) là **lối ra**, không là ô → tông môn còn 8 ô cố định (bảng §9.4 ghi 9 kể cả sơn môn), thế gia 4 (bảng ghi 7: "khu nhà ở", "từ đường", phòng khách chưa là loại địa điểm — thêm sau nếu muốn), cứ điểm ngầm 4, hắc thị 2, cấm địa 2.',
          '- Thôn: nhà thuốc (`y_quan`) và sạp chợ (`phuong_thi`) thành **luôn có** (92 thôn), cộng bãi đất luyện võ.',
          '- Ưu tiên ô thế lực (tạm, chờ §7 câu 3): chủ khu → cấp C mạnh (C0 trước) → hạng. Thế lực không có ô: `tran_o = true`, vào Tab 2.',
          '- `ben_nuoc` đã là loại địa điểm nhưng **chưa đặt vào khu nào** (cần địa hình theo khu).',
          '- Chưa đụng demo: `demo/` vẫn chạy bản cũ (t186). Nối vào demo ở bước 3.']
    open(f'{ROOT}/the_gioi/86-khuon-tab-o-ket-qua.md', 'w', encoding='utf-8', newline='\n').write('\n'.join(L) + '\n')
    print(f'địa điểm cũ {goc}, đặc thù {dt}, thêm {moi}; lỗi {len(loi)}')
    for kh, s in st.items(): print(kh, s['khu'], 'tab1 tb', round(sum(s['t1']) / s['khu'], 1), 'max', max(s['t1']), 'tab2 tb', round(sum(s['t2']) / s['khu'], 1), 'trống', s['trong'], 'tran_o', s['tran_o'])
    for m in loi[:20]: print(' -', m)
    return 1 if loi else 0


if __name__ == '__main__': sys.exit(main())
