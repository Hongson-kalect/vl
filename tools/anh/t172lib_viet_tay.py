# -*- coding: utf-8 -*-
"""t172lib: thư viện helper cho chuỗi VIẾT TAY (đặt lib.TL = mã thế lực trước khi tạo chuỗi).
Khác mẫu tham số: truyện riêng, không dùng cho thế lực khác. Dùng CHỨC VỤ, không dùng tên người (người giữ chức vụ có thể chết hoặc đổi).
Ghi the_gioi/du_lieu/co_duyen_viet_tay_the_luc.json (thêm vào đó khi viết cho thế lực khác) và kiểm đồ thị nhánh. Chạy lại được."""
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
OUTP = DL + '/co_duyen_viet_tay_the_luc.json'
TL = 'C0-02'   # đặt lại bằng lib.TL = '...' trước khi gọi chain()
CYV, CKDM, TNL, HNKP, KHB, HCT = 'C0-01', 'C1-01', 'C1-03', 'C2-02', 'C2-03', 'C2-01'   # Huyền Ảnh Vệ, Càn Khôn Đạo Minh, Thiên Ngoại Lâu, Hạo Nhạc Kiếm Phái, Khất Hành Bang, Huyền Cực Tông
# ---- helper thưởng ----
def hoi(c, p): return {'loai': 'hoi', 'chi_so': c, 'ti_le': p}
def vv(c, p): return {'loai': 'tang_vinh_vien', 'chi_so': c, 'ti_le': p}
def buff(c, p, n): return {'loai': 'buff', 'chi_so': c, 'ti_le': p, 'ngay': n}
def tru(c, p): return {'loai': 'tru', 'chi_so': c, 'ti_le': p}
def debuff(c, p, n): return {'loai': 'debuff', 'chi_so': c, 'ti_le': -p, 'ngay': n}
def nl(nhom, dai, so=1): return {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': dai, 'so': so}
def tt(b): return {'loai': 'thuong_tich', 'bac': b}
def mv(m): return {'loai': 'mat_vat', 'muc': m}
def pk(k): return {'loai': 'phuc_kich', 'do_kho': k}
def da(ma, mo=''): return {'loai': 'dau_an', 'ma': ma, 'mo_ta': mo}
def bac(h): return {'loai': 'bac_theo_dai', 'he_so': h}
def tin(x): return {'loai': 'tiet_lo_tin', 'noi_dung': x}
def ch(n): return {'loai': 'cong_hien', 'diem': n}
def qh(tl, hc=0, th=0): return {'loai': 'doi_quan_he', 'the_luc': tl, 'hao_cam': hc, 'thu_han': th}
def gia_nhap(tl): return {'loai': 'gia_nhap', 'the_luc': tl}
def chuc(ten): return {'loai': 'de_nghi_chuc_vu', 'the_luc': TL, 'chuc_vu': ten}
def ke_vi(ten, nguoi=''): return {'loai': 'ke_vi', 'the_luc': TL, 'chuc_vu': ten, 'ghi': nguoi}
def phe(p): return {'loai': 'chon_phe', 'the_luc': TL, 'phe': p}
def sinh_sat(ten): return {'loai': 'quyen_sinh_sat', 'the_luc': TL, 'doi_tuong': ten}
def thu_cuoi(i): return {'loai': 'thu_cuoi', 'id': i}
def nhan(i): return {'loai': 'nhan_tru_vat', 'id': i}
# ---- helper bước ----
def noi(ten, nut='NODE_01'): return {'kieu': 'khu_con_cua_nut', 'ten': ten, 'nut': nut}
def ra_ngoai(r, mt): return {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': r, 'tranh': 'cong_trinh_co_san', 'moi_truong': mt, 'bien_mat_khi': 'xong_buoc'}
def S(i, loai, mo, tiep=None, npc=None, vi=None, yc=None, thuong=None, **kw):
    d = {'id': i, 'loai': loai, 'mo_ta': mo, 'npc': {'chuc_vu': npc, 'the_luc': TL} if npc else None, 'vi_tri': vi, 'yeu_cau': yc, 'thuong_buoc': thuong or [], 'tiep': tiep}; d.update(kw); return d
def NC(i, mo, npc, tiep, vi=None, thuong=None): return S(i, 'noi_chuyen', mo, tiep, npc, vi, thuong=thuong)
def CD(i, mo, kho, loai, tiep, vi=None): return S(i, 'chien_dau', mo, tiep, None, vi, {'thuc_the_nhiem_vu': loai, 'do_kho': kho})
def DV(i, mo, vi, tiep): return S(i, 'den_vi_tri', mo, tiep, None, vi)
def LC(i, mo, opts, npc=None, vi=None):
    return S(i, 'lua_chon', mo, None, npc, vi, {'lua_chon': [{'nhan': n, 'thuong': t, 'tiep': tp} for n, t, tp in opts]})
_HS = json.load(open(DL + '/ho_so_the_luc.json', encoding='utf-8'))['the_luc']
CHAINS = []
def chain(ma, ten, tv, nac, kieu, mo_ta, dieu_kien, steps, thuong_cuoi=None, canh='', ghi='', xs=0.03):
    CHAINS.append({'id': ma, 'loai': 'khong_lap_lai', 'che_do_gan': 'co_dinh', 'the_luc': TL, 'ten': ten, 'kieu': kieu, 'thanh_vien': tv, 'suc_manh_so_voi_vung': 'trong_vung', 'nac': nac, 'xac_suat': xs, 'kich_hoat': 'vao_khu',
                   'khu': {'the_luc': TL, 'noi': [n['id_noi'] for n in _HS[TL]['phan_da']['noi'][:3]]}, 'mo_ta': mo_ta, 'dieu_kien_trang_thai': dieu_kien, 'the_luc_lien_quan': sorted({t['the_luc'] for b in steps for o in ((b.get('yeu_cau') or {}).get('lua_chon') or []) for t in o['thuong'] if t.get('loai') == 'doi_quan_he' and t['the_luc'] != TL}), 'buoc_dau': steps[0]['id'], 'buoc': steps, 'thuong_hoan_thanh': thuong_cuoi or [], 'canh_bao': canh or None, 'ghi_chu': ghi})
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:Hoàng Đế', 'chuc_vu_con_nguoi:Thái Tử', 'chuc_vu_con_nguoi:Vương Gia', 'chuc_vu_con_nguoi:Đại Nội Tổng Quản', 'chuc_vu_con_nguoi:Thủ Phụ Nội Các']

# ---------- kiểm đồ thị ----------
def kiem(c):
    ids = {s['id'] for s in c['buoc']}; err = []
    for s in c['buoc']:
        ts = [s['tiep']] if s['tiep'] else []
        if s['yeu_cau'] and 'lua_chon' in s['yeu_cau']: ts += [o['tiep'] for o in s['yeu_cau']['lua_chon']]
        for t in ts:
            if t not in ids: err.append((s['id'], t))
    seen = set(); st = [c['buoc_dau']]
    while st:
        x = st.pop()
        if x in seen: continue
        seen.add(x); s = next(b for b in c['buoc'] if b['id'] == x)
        ts = [s['tiep']] if s['tiep'] else []
        if s['yeu_cau'] and 'lua_chon' in s['yeu_cau']: ts += [o['tiep'] for o in s['yeu_cau']['lua_chon']]
        st += [t for t in ts if t]
    ends = [b['id'] for b in c['buoc'] if b['loai'] == 'ket_thuc']
    return err, sorted(ids - seen), ends, len(ids)
def luu(tl=None):
    tl = tl or TL; mine = [c for c in CHAINS if c['the_luc'] == tl]; rep = {}
    for c in mine:
        err, un, ends, n = kiem(c); rep[c['id']] = (n, err, un, ends)
    data = json.load(open(OUTP, encoding='utf-8')) if os.path.exists(OUTP) else {'chuoi': []}
    data['chuoi'] = [x for x in data.get('chuoi', []) if x['the_luc'] != tl] + mine
    data.update({'trang_thai': 'de_xuat_2026-11-20_viet_tay_chua_duyet', 'ghi_chu': 'Chuỗi VIẾT TAY riêng từng thế lực (khác mẫu tham số). Có nhánh rẽ thật: lựa chọn có trường tiep. Dùng chức vụ, không tên người. buoc_dau là bước bắt đầu; loại ket_thuc kết thúc. khu_con_cua_nut: địa điểm trong nút bản đồ (không sinh mới).'})
    json.dump(data, open(OUTP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for k, (n, err, un, ends) in rep.items(): print(k, 'bước', n, '| lỗi tiep:', err, '| không tới được:', un, '| kết:', ends)
