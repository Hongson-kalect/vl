"""Trích dữ liệu thiết kế thế giới từ bản chữ xlsx (tools/anh/xlsx_dump, tạo bởi t128) -> the_gioi/du_lieu_goc/*.json (giữ NGUYÊN tên gốc, khoá = tiêu đề cột).
Mỗi bảng: dòng có ô đầu khớp mã (TLN-01, NODE_01...) được ghép với dòng tiêu đề gần nhất phía trên. Chạy: python t129_world_extract.py"""
import os, re, json, glob
D = os.path.dirname(os.path.abspath(__file__)); DUMP = D + '/xlsx_dump'; OUT = r'D:\Code\Game\the_gioi\du_lieu_goc'; os.makedirs(OUT, exist_ok=True)
def sheet(prefix):
    fs = [f for f in glob.glob(DUMP + '/*.txt') if prefix in os.path.basename(f)]; assert len(fs) == 1, (prefix, fs); return [[c.strip() for c in l.split(' | ')] for l in open(fs[0], encoding='utf-8').read().split('\n') if l.strip()]
def table(rows, code_re, ci=0, header_starts=('Mã', 'STT', 'ID', 'Đại Cảnh', 'Bước', 'Cấp', 'Quy Mô')):
    out = []; hdr = None; rx = re.compile(code_re)
    for i, r in enumerate(rows):
        if len(r) > ci and rx.match(r[ci]):
            if hdr is None:      # tiêu đề = dòng gần nhất phía trên có nhiều ô và không khớp mã
                for j in range(i - 1, -1, -1):
                    if len(rows[j]) >= 5 and not (len(rows[j]) > ci and rx.match(rows[j][ci])) and rows[j][0].split(' ')[0] in header_starts + ('Mã',): hdr = rows[j]; break
                if hdr is None: hdr = rows[i - 1]
            out.append({(hdr[k] if k < len(hdr) and hdr[k] else f'c{k}'): v for k, v in enumerate(r)})
    return out
def save(name, obj): json.dump(obj, open(f'{OUT}/{name}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(f'{name}: {len(obj)}')
W1 = 'Chủng Tộc'; W2 = 'Cảnh Giới'; W3 = 'Thế Lực Nhỏ, Trung Bình'
save('the_luc_nho_TLN', table(sheet(W3 + ' & Bản Đồ Địa Phương__1'), r'^TLN-\d+'))
save('the_gia_trung_TGM', table(sheet(W3 + ' & Bản Đồ Địa Phương__2'), r'^TGM-\d+'))
save('to_chuc_xuyen_quoc_TCX', table(sheet(W3 + ' & Bản Đồ Địa Phương__3'), r'^TCX-\d+'))
r4 = sheet(W1 + ', Quốc Gia & Địa Chính Trị__4'); save('dai_the_luc_TL', table(r4, r'^TL-\d+', 1)); save('cam_dia_vung_dem_CD', table(r4, r'^CĐ-\d+', 1))
r7 = sheet(W2 + ', Sức Mạnh & Cơ Chế__7'); save('danh_mon_FAC', table(r7, r'^FAC_\d+'))
save('hung_thu_BST_ban1', table(sheet(W1 + ', Quốc Gia & Địa Chính Trị__1'), r'^BST-\d+', 1))
save('chung_toc_RAC_ban1', table(sheet(W1 + ', Quốc Gia & Địa Chính Trị__1'), r'^RAC-\d+', 1))
r5 = sheet(W2 + ', Sức Mạnh & Cơ Chế__5'); save('quoc_gia', table(r5, r'^\d+\.0$')[:7])
r6 = sheet(W2 + ', Sức Mạnh & Cơ Chế__6'); save('nut_ban_do_NODE', table(r6, r'^NODE_\d+'))
r1 = sheet('Mô Phỏng Nhân Sinh__1_He_Thong'); save('canh_gioi_CG', table(r1, r'^CG_\d+'))
r2 = sheet(W2 + ', Sức Mạnh & Cơ Chế__2'); save('chenh_lech_suc_manh', table(r2, r'^\d+\.0$')[:19])
r4b = sheet(W2 + ', Sức Mạnh & Cơ Chế__4'); t = table(r4b, r'^\d+\.0$'); save('chung_toc_ban2', t[:5]); save('hung_thu_loai_ban2', t[5:])
