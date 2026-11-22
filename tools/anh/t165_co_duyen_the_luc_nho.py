# -*- coding: utf-8 -*-
"""t165: chuỗi cơ duyên KHÔNG LẶP LẠI gắn THẾ LỰC NHỎ (tầng C3, C4; 59 thế lực thật trên bản đồ), ghi the_gioi/du_lieu/co_duyen_the_luc_nho.json.
Ba loại theo quan hệ người chơi - thế lực: chi_thanh_vien | chi_ngoai | bat_ky. Hai mức sức mạnh so với vùng: trong_vung | vuot_vung (kiểu A, B, C).
Sinh theo mẫu theo lĩnh vực + dữ liệu thế lực thật (tên, thủ lĩnh, chức vụ, nơi, thế lực tầng cao liên quan). Chạy lại được, không ngẫu nhiên."""
import json, os
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
H = json.load(open(DL + '/ho_so_the_luc.json', encoding='utf-8'))['the_luc']
CV = json.load(open(DL + '/chuc_vu_the_luc.json', encoding='utf-8'))['the_luc']
NG = json.load(open(DL + '/nguong_nguy_hiem.json', encoding='utf-8'))['the_luc']
NLJ = json.load(open(DL + '/nguyen_lieu.json', encoding='utf-8'))['nguyen_lieu']

# ---------- helpers thưởng ----------
def hoi(cs, p): return {'loai': 'hoi', 'chi_so': cs, 'ti_le': p}
def vv(cs, p): return {'loai': 'tang_vinh_vien', 'chi_so': cs, 'ti_le': p}
def buff(cs, p, ng): return {'loai': 'buff', 'chi_so': cs, 'ti_le': p, 'ngay': ng}
def tru(cs, p): return {'loai': 'tru', 'chi_so': cs, 'ti_le': p}
def debuff(cs, p, ng): return {'loai': 'debuff', 'chi_so': cs, 'ti_le': -p, 'ngay': ng}
def nlieu(nhom, dai, so=1): return {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': dai, 'so': so}
def tt(bac): return {'loai': 'thuong_tich', 'bac': bac}
def mv(muc): return {'loai': 'mat_vat', 'muc': muc}
def pk(kho): return {'loai': 'phuc_kich', 'do_kho': kho}
def da(ma, mo=''): return {'loai': 'dau_an', 'ma': ma, 'mo_ta': mo}
def bac(he): return {'loai': 'bac_theo_dai', 'he_so': he}
def tin(x): return {'loai': 'tiet_lo_tin', 'noi_dung': x}
def ch(n): return {'loai': 'cong_hien', 'diem': n}                      # điểm cống hiến với thế lực (36 §4)
def qh(tl, hc=0, th=0): return {'loai': 'doi_quan_he', 'the_luc': tl, 'hao_cam': hc, 'thu_han': th}   # đổi quan hệ THẬT với thế lực
def gia_nhap(tl): return {'loai': 'gia_nhap', 'the_luc': tl}              # gia nhập (mở thân phận, 37 §3, 33 §3)
def chuc(tl, ten): return {'loai': 'de_nghi_chuc_vu', 'the_luc': tl, 'chuc_vu': ten}
def thay_chu(tl, ten): return {'loai': 'ke_vi', 'the_luc': tl, 'chuc_vu': ten}   # hệ quả: chức vụ bị bỏ trống -> kế vị 37 §3
def mo_chuoi(tl, ma): return {'loai': 'mo_chuoi_cao', 'the_luc': tl, 'chuoi': ma}   # mở sự kiện của thế lực tầng cao hơn

def vt(r, mt=''): return {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': r, 'tranh': 'cong_trinh_co_san', 'moi_truong': mt or None, 'bien_mat_khi': 'xong_buoc'}
def build(steps, tl, titles):
    out = []
    for i, st in enumerate(steps):
        sid = 'S%d' % (i + 1); nxt = ('S%d' % (i + 2)) if i + 1 < len(steps) else None; k = st[0]
        if k == 'nc': out.append({'id': sid, 'loai': 'noi_chuyen', 'mo_ta': st[1], 'npc': {'chuc_vu': st[2], 'the_luc': tl} if len(st) > 2 and st[2] else None, 'vi_tri': None, 'yeu_cau': None, 'thuong_buoc': st[3] if len(st) > 3 else [], 'tiep': nxt})
        elif k == 'dv': out.append({'id': sid, 'loai': 'den_vi_tri', 'mo_ta': st[1], 'npc': None, 'vi_tri': vt(st[2], st[3] if len(st) > 3 else ''), 'yeu_cau': None, 'thuong_buoc': [], 'tiep': nxt})
        elif k == 'cd': out.append({'id': sid, 'loai': 'chien_dau', 'mo_ta': st[1], 'npc': None, 'vi_tri': None, 'yeu_cau': {'thuc_the_nhiem_vu': st[3], 'do_kho': st[2]}, 'thuong_buoc': [], 'tiep': nxt})
        elif k == 'lc': out.append({'id': sid, 'loai': 'lua_chon', 'mo_ta': st[1], 'npc': None, 'vi_tri': None, 'yeu_cau': {'lua_chon': [{'nhan': n, 'thuong': t} for n, t in st[2]]}, 'thuong_buoc': [], 'tiep': nxt})
        elif k == 'cho': out.append({'id': sid, 'loai': 'cho', 'mo_ta': st[1], 'npc': None, 'vi_tri': None, 'yeu_cau': None, 'thuong_buoc': [], 'thoi_gian_ngay': st[2], 'tiep': nxt})
        else: raise ValueError(k)
    return out

# ---------- lĩnh vực -> kiểu mẫu ----------
ARCH = {
 'mon_phai': dict(lv=['kiem_dao_phai', 'phat_mon', 'tu_hanh'], sp='bí kíp truyền thừa', bm='một trang tâm pháp bị xé mất', loi='nhóm đệ tử bất mãn', nguy='một cao thủ ngoại đạo nấc cao', mt='núi', nl=('khoang', 'tai_dia_bao')),
 'duoc': dict(lv=['dan_duoc'], sp='mẻ thảo dược quý', bm='công thức đan thất truyền', loi='bọn trộm thuốc', nguy='một đan sư độc hành đem theo độc dược mạnh', mt='rừng', nl=('duoc_lieu', 'tai_dia_bao')),
 'ma_sat': dict(lv=['ma_giao_sat_thu', 'sat_thu_mat_dao'], sp='huyết lệnh', bm='sổ ghi tên các mục tiêu', loi='kẻ phản bội trong hàng ngũ', nguy='một sát thủ kỳ cựu đã lùi khỏi giang hồ', mt='hang', nl=('khoang', 'tai_dia_bao')),
 'tac': dict(lv=['tho_phi', 'hai_tac_thuy_phi'], sp='kho chiến lợi phẩm', bm='bản đồ tới một kho lớn hơn', loi='băng nhóm đối thủ', nguy='một thủ lĩnh hải đạo nấc cao', mt='bờ biển', nl=('khoang', 'tai_dia_bao')),
 'thuong': dict(lv=['thuong_tai_chinh', 'tieu_cuc', 'van_tai_lac_da'], sp='chuyến hàng lớn', bm='một cuốn sổ ghi các khoản nợ không minh bạch', loi='đám cướp đường', nguy='một thương nhân ngầm có hậu thuẫn mạnh', mt='đường', nl=('khoang', 'duoc_lieu')),
 'tho': dict(lv=['ren_binh_khi', 'co_quan', 'det_may_am_khi'], sp='mẻ thép đặc biệt', bm='bản vẽ một cơ quan thất truyền', loi='kẻ cạnh tranh phá lò', nguy='một cơ quan sư lạc lối với khôi lỗi nấc cao', mt='núi', nl=('khoang', 'tai_dia_bao')),
 'thu_doc': dict(lv=['ngu_thu', 'doc_co_vu'], sp='thú non quý', bm='phương pháp thuần thú / nuôi cổ thất truyền', loi='kẻ săn trộm', nguy='một cổ vương mất khống chế', mt='rừng', nl=('duoc_lieu', 'tai_dia_bao')),
 'dan_nghe': dict(lv=['hao_toc_khai_mo', 'ngoc_trai_hai_san', 'lang_nhan', 'man_toc'], sp='mạch khoáng / mẻ ngọc / mùa vụ', bm='một mạch lộ thiên chưa ai biết', loi='toán người xâm chiếm', nguy='một đội quân thám hiểm nấc cao', mt='núi', nl=('khoang', 'duoc_lieu')),
}
LV2A = {l: a for a, v in ARCH.items() for l in v['lv']}

def ten_nguoi(s): return s.split(' (')[0].split(' & ')[0]
def pick(cv, *caps, vt_=None):
    for c in caps:
        for x in cv:
            if x['cap'] == c: return x['ten'].split(' / ')[0].split(' (')[0]
    return cv[0]['ten'].split(' / ')[0].split(' (')[0]
def cao_hon(k):
    h = H[k]
    best = [q for q, v in H.items() if v['tang'] in ('C0', 'C1', 'C2') and v['linh_vuc'] == h['linh_vuc'] and v['quoc_gia'] == h['quoc_gia']]
    if not best: best = [q for q, v in H.items() if v['tang'] in ('C1', 'C2') and v['quoc_gia'] == h['quoc_gia']]
    if not best: best = [q for q, v in H.items() if v['tang'] in ('C1', 'C2') and v['linh_vuc'] == h['linh_vuc']]
    return sorted(best, key=lambda q: H[q]['tang'], reverse=True)[0] if best else None

CH = []
SUB = {}; IDS = {}
def _walk(o):
    if isinstance(o, str):
        for v, ph in sorted(SUB.items(), key=lambda kv: -len(kv[1])):
            if v and v in o: o = o.replace(v, ph)
        for v, ph in IDS.items():
            if o == v: o = ph
        return o
    if isinstance(o, list): return [_walk(x) for x in o]
    if isinstance(o, dict): return {k: _walk(v) for k, v in o.items()}
    return o
def tpl(c):
    for f in ('ten', 'mo_ta', 'buoc', 'thuong_hoan_thanh', 'ghi_chu', 'canh_bao'): c[f] = _walk(c[f])
    c['tham_so_mac_dinh'] = {ph: v for v, ph in list(SUB.items()) + list(IDS.items()) if ph in json.dumps(c, ensure_ascii=False)}
def add(k, ten, nac, thanh_vien, sm, kieu, mo_ta, steps, thuong, ghi='', canh='', cao=None):
    tl = k; cv = CV[k]['chuc_vu']
    CH.append({'id': 'KD-T%03d' % (len(CH) + 1), 'loai': 'khong_lap_lai', 'ten': ten, 'the_luc': k, 'ten_the_luc': H[k]['ten'], 'tang': H[k]['tang'], 'quoc_gia': H[k]['quoc_gia'],
               'thanh_vien': thanh_vien, 'suc_manh_so_voi_vung': sm, 'kieu_vuot': kieu, 'nac': nac, 'xac_suat': 0.03 if sm == 'trong_vung' else 0.02, 'kich_hoat': 'vao_khu',
               'khu': {'the_luc': k, 'noi': [n['id_noi'] for n in H[k]['phan_da']['noi'][:3]]}, 'mo_ta': mo_ta, 'buoc': build(steps, tl, cv), 'thuong_hoan_thanh': thuong,
               'the_luc_cao_lien_quan': cao, 'canh_bao': canh or None, 'ghi_chu': ghi,
               'che_do_gan': 'dieu_kien', 'the_luc_goi_y': k,
               'dieu_kien_the_luc': {'tang': ['C3', 'C4'], 'linh_vuc': ARCH[LV2A[H[k]['linh_vuc']]]['lv'], 'quoc_gia': None},
               'dieu_kien_trang_thai': ['the_luc_con_ton_tai', 'chuc_vu_phu_hop_con_nguoi'] + (['the_luc_cao_con_ton_tai'] if cao else [])})
    tpl(CH[-1])

for i, k in enumerate(sorted(H)):
    h = H[k]; ng = NG[k]
    if ng['tang'] not in ('C3', 'C4') or k not in CV or ng['thu_thap' if False else 'tang'] not in ('C3', 'C4'): continue
    a = ARCH[LV2A[h['linh_vuc']]]; cv = CV[k]['chuc_vu']; F = h['ten']; tl_name = ten_nguoi(h['thu_lanh'][0]) if h['thu_lanh'] else pick(cv, 1)
    lo = max(1, ng['linh'][0]); top = ng['thu_linh']; G = pick(cv, 4, 3, 5, 2); Y = pick(cv, 4, 3, 2); T = pick(cv, 3, 2, 4); L1 = pick(cv, 1)
    cao = cao_hon(k); tc = ten_nguoi(H[cao]['thu_lanh'][0]) if cao and H[cao]['thu_lanh'] else (pick(CV[cao]['chuc_vu'], 1) if cao else None)
    tcn = H[cao]['ten'] if cao else 'một thế lực lớn hơn'
    mt = a['mt']; sp = a['sp']; bm = a['bm']; loi = a['loi']; ngu = a['nguy']
    nl1, nl2 = a['nl']
    nac_in = [lo, top]
    SUB.clear(); IDS.clear()
    for v, ph in ((F, '{the_luc}'), (tl_name, '{thu_lanh}'), (tcn, '{the_luc_cao}'), (L1, '{chuc_vu_thu_linh}'), (G, '{chuc_vu_giao}'), (Y, '{chuc_vu_thieu_chu}'), (T, '{chuc_vu_phan}'), (sp, '{su_vat}'), (bm, '{bi_mat}'), (loi, '{ke_gay_roi}'), (ngu, '{ke_manh}')):
        if v and v not in SUB: SUB[v] = ph
    IDS[k] = '{the_luc_id}'
    if cao: IDS[cao] = '{the_luc_cao_id}'
    # ---- 1. chỉ thành viên, trong vùng ----
    add(k, 'Việc nội bộ của %s' % F, nac_in, 'chi_thanh_vien', 'trong_vung', None, '%s giao riêng cho bạn một việc nhạy cảm của %s, không muốn người ngoài biết.' % (G, F),
        [('nc', '%s dặn bạn đi tìm lại %s bị thất lạc, đừng để người ngoài đồn thổi.' % (G, sp), G), ('dv', 'Đến nơi cuối cùng thấy %s.' % sp, 4, mt), ('cd', 'Dọn %s đang canh giữ.' % loi, 'vua', 'npc_truy_sat'),
         ('lc', 'Bạn tìm lại được %s nhưng cũng thấy bằng chứng một người trong %s đã bán nó. Bạn làm gì?' % (sp, F), [('Giao lại đúng cho %s' % G, [ch(5), qh(k, 2), da('trung_thanh_voi_the_luc', '')]), ('Giữ lại bằng chứng, nói riêng với %s' % L1, [ch(3), qh(k, 1), da('khong_che_giau_bang_chung', ''), tin('Bằng chứng về kẻ bán đứng nội bộ')]), ('Bí mật bán bằng chứng cho đối thủ', [qh(k, 0, 2), bac(0.5), da('ban_dung_the_luc_minh', 'bạn đã phản bội thế lực của mình')])])],
        [ch(8), qh(k, 2), vv('thuc_hai', 0.004), nlieu(nl1, 2, 2)], 'Thành viên: cống hiến tăng; phản bội thì quan hệ thật xấu đi.')
    # ---- 2. chỉ người ngoài, trong vùng ----
    add(k, 'Lời nhờ vả vượt khỏi bức tường %s' % F, nac_in, 'chi_ngoai', 'trong_vung', None, 'Một người của %s tìm tới bạn vì bạn không thuộc thế lực nào, nhờ làm điều người trong không tiện làm.' % F,
        [('nc', 'Người đó nhờ bạn mang %s ra khỏi %s trước khi bị phát hiện.' % (sp, F), Y), ('dv', 'Tới điểm giao hẹn.', 4, mt), ('cd', 'Có kẻ đã đánh hơi, dẫn %s tới chặn.' % loi, 'vua', 'npc_truy_sat'),
         ('lc', 'Người nhờ bạn đã chết hoặc bị bắt. Bạn xử lý %s ra sao?' % sp, [('Trả về cho %s' % F, [qh(k, 3), ch(0), da('tra_do_cho_chu', '')]), ('Giữ lấy', [nlieu(nl2, 2, 1), qh(k, 0, 1), da('giu_do_nguoi_chet', '')]), ('Mang tới nơi người đó dặn', [qh(k, 1), tin('Nơi người đó muốn giao tới'), da('giu_loi_hua_voi_nguoi_cu', '')])]),
         ('nc', '%s mời bạn gia nhập vì thấy bạn đáng tin.' % L1, L1)],
        [qh(k, 1), nlieu(nl1, 2, 1), gia_nhap(k)], 'Người ngoài: có thể nhận lời mời gia nhập (mở thân phận).')
    # ---- 3. bất kỳ, trong vùng ----
    add(k, 'Biến cố ở %s' % F, nac_in, 'bat_ky', 'trong_vung', None, 'Chuyện ở %s vỡ ra: cả thành viên lẫn người ngoài đều có thể can dự.' % F,
        [('nc', 'Một người của %s hớt hải kể: %s vừa bị cướp, kẻ cướp chạy về phía %s.' % (F, sp, mt), G), ('dv', 'Lần theo dấu kẻ cướp.', 4, mt), ('cd', 'Đánh với %s.' % loi, 'vua', 'npc_truy_sat'),
         ('lc', 'Lấy lại được, nhưng kẻ cướp xin tha vì còn gia đình. Bạn làm gì?', [('Giao nộp cho %s' % F, [qh(k, 2), ch(4)]), ('Tha', [da('tha_ke_cuop_vi_gia_dinh', ''), qh(k, 0, 0)]), ('Giết', [da('giet_ke_cuop_xin_tha', ''), qh(k, 1, 0)])])],
        [qh(k, 1), ch(3), nlieu(nl1, 2, 1)], 'Thành viên: tăng cống hiến; người ngoài: tăng hảo cảm thế lực.')
    # ---- 4. vượt vùng: A / B / C luân phiên, loại thành viên luân phiên ----
    kieu = 'ABC'[i % 3]; nv = top + 1; hi = min(18, top + 5)
    if nv > 17: continue
    if kieu == 'A':
        add(k, 'Kẻ vượt quá tầm của %s' % F, [nv, hi], 'bat_ky', 'vuot_vung', 'A', '%s đang gặp rắc rối vượt xa khả năng của cả thế lực; bạn đủ mạnh để nhận ra điều đó.' % F,
            [('nc', '%s thú nhận: %s đã xuất hiện ở lãnh địa, đe dọa cả %s, họ không dám động tay.' % (L1, ngu, F), L1), ('dv', 'Đến nơi hắn tạm trú.', 5, mt), ('cd', 'Giao chiến với %s.' % ngu, 'rat_kho', 'yeu_thu'),
             ('lc', 'Hắn trước khi gục nói ra một bí mật. Bạn làm gì?', [('Nghe hết, ghi nhớ', [tin('Bí mật về một cơ duyên gần đó'), vv('thuc_hai', 0.01)]), ('Giữ vật hắn để lại', [nlieu(nl2, 4, 2), da('lay_do_nguoi_chet', '')]), ('Báo cho %s' % L1, [qh(k, 3), ch(10)])])],
            [vv('noi_cong', 0.01), nlieu(nl2, 4, 1), qh(k, 2)], 'Rắc rối mạnh hơn hẳn vùng; thường có cơ duyên.', 'Một sức mạnh vượt xa vùng này đang ẩn nấp.', cao)
    elif kieu == 'B':
        tv = 'chi_thanh_vien' if (i // 3) % 2 == 0 else 'chi_ngoai'
        add(k, 'Phán quyết ở %s' % F, [nv, hi], tv, 'vuot_vung', 'B', '%s nhờ người mạnh nhất ngoài tầm họ quyết một việc sinh sát.' % F if tv == 'chi_ngoai' else '%s trao cho bạn, người mạnh nhất, quyền quyết một việc sinh sát của thế lực.' % L1,
            [('nc', 'Có kẻ bị bắt vì %s: %s và %s trình bày hai phía khác nhau.' % (bm, T, G), L1), ('dv', 'Tới nơi giam giữ.', 4, mt),
             ('lc', 'Bạn nghe cả hai bên; người bị bắt có vẻ vừa có tội vừa có lý. Bạn quyết định thế nào?', [('Xử tử', [da('quyet_dinh_tu', 'bạn đã quyết một cái chết'), qh(k, 2, 1), thay_chu(k, T)]), ('Tha và đuổi khỏi thế lực', [da('tha_ke_pham_loi', ''), qh(k, 1, 0)]), ('Giữ lại, giao điều kiện', [da('cho_co_hoi_thu_hai', ''), qh(k, 2, 0)]), ('Trả quyền lại cho %s' % L1, [da('khong_nhan_quyen_sinh_sat', ''), qh(k, 0, 0)])]),
             ('cho', 'Chờ ba ngày để xem hệ quả lan ra.', 3)],
            [qh(k, 1), ch(6) if tv == 'chi_thanh_vien' else tin('Lời cảm tạ của thế lực'), vv('thuc_hai', 0.008)], 'Người quyết định: nắm sinh sát; hệ quả: kế vị (37 §3).', 'Quyết định của bạn không rút lại được.', cao)
    else:
        mo = mo_chuoi(cao, 'KD-T-' + cao) if cao else tin('Dấu vết dẫn ra ngoài vùng')
        add(k, 'Sợi chỉ nối tới %s' % tcn, [nv, hi], 'bat_ky', 'vuot_vung', 'C', 'Điều bạn thấy ở %s chỉ là một đầu của sợi chỉ dài hơn.' % F,
            [('nc', '%s kể rằng gần đây có kẻ lạ ghé %s rồi để lại dấu của %s.' % (L1, F, tcn), L1), ('dv', 'Lần theo dấu xuống địa điểm gần đó.', 5, mt), ('cd', 'Chặn đường %s của đối phương.' % loi, 'kho', 'npc_truy_sat'),
             ('lc', 'Trong thư của đối phương có dấu của %s. Bạn làm gì?' % tcn, [('Báo cho %s' % F, [qh(k, 3), ch(8)]), ('Giữ thư làm bằng chứng', [tin('Thư có dấu của %s' % tcn), da('giu_bang_chung_ve_the_luc_cao', '')]), ('Đích thân tới %s hỏi rõ' % tcn, [pk('kho'), mo])]),
             ('nc', '%s nói thêm: điều này còn dẫn tới nơi xa hơn.' % L1, L1)],
            [mo, vv('thuc_hai', 0.008), qh(k, 2)], 'Chuỗi liên hoàn; kẻ địch mạnh hơn vùng; dẫn lên thế lực tầng cao hơn.', 'Dấu vết dẫn tới nơi vượt tầm vùng này.', cao)

out = {'trang_thai': 'de_xuat_2026-11-20_mau_theo_linh_vuc_chua_duyet', 'ghi_chu': 'Chuỗi gắn THẾ LỰC NHỎ (C3, C4); CHẾ ĐỘ GÁN LÀ dieu_kien (chốt lai 2026-11-20): văn bản dùng chỗ trống {the_luc}, {thu_lanh}, {chuc_vu_*}, {the_luc_cao}…; tham_so_mac_dinh là giá trị của thế lực gợi ý (the_luc_goi_y). Mẫu theo lĩnh vực; tên, thủ lĩnh, chức vụ, nơi lấy từ dữ liệu thế lực thật. thanh_vien: chi_thanh_vien | chi_ngoai | bat_ky. suc_manh_so_voi_vung: nac tối thiểu >= nấc nhỏ nhất của vùng (linh[0]); vuot_vung khi nac > nấc thủ lĩnh của vùng. Nhắc tới quan hệ THẬT: doi_quan_he, gia_nhap, ke_vi, mo_chuoi_cao.',
       'chuoi': CH}
json.dump(out, open(DL + '/co_duyen_the_luc_nho.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import collections
print('chuỗi', len(CH), collections.Counter(c['thanh_vien'] for c in CH), collections.Counter((c['suc_manh_so_voi_vung'], c['kieu_vuot']) for c in CH), 'thế lực', len({c['the_luc'] for c in CH}))
