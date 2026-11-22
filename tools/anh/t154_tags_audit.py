"""Kiểm tra TAGS của game (game/data.js, engine.js) + tags của dữ liệu thế giới (the_gioi/du_lieu), nêu tác dụng, tìm chỗ thiếu và đề xuất bổ sung.
Ra: du_lieu/tags_he_thong.json, 28-tags-he-thong.md.  Phần "đề xuất" chỉ là CƠ CHẾ (chưa có số)."""
import re, json, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'; GM = r'D:\Code\Game\game'
data = open(GM + r'\data.js', encoding='utf-8').read(); eng = open(GM + r'\engine.js', encoding='utf-8').read()
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))

def block(src, key, open_ch='{', close_ch='}'):
    i = src.index(key + ': ' + open_ch); j = src.index(open_ch, i); depth = 0
    for k in range(j, len(src)):
        if src[k] == open_ch: depth += 1
        elif src[k] == close_ch:
            depth -= 1
            if depth == 0: return src[j + 1:k]
tagNames = dict(re.findall(r"(\w+): '([^']*)'", block(data, 'tagNames')))
tagDesc = dict(re.findall(r"(\w+): '((?:[^'\\]|\\.)*)'", block(data, 'tagDesc')))
tfx = block(data, 'tagFx'); tagFx = {}
for m in re.finditer(r"(\w+): \{([^}]*)\}", tfx): tagFx[m.group(1)] = {k: (int(float(v)) if float(v) == int(float(v)) else float(v)) for k, v in re.findall(r"(\w+): (-?[\d.]+)", m.group(2))}
rel = re.findall(r"'(\w+)\|(\w+)': (-?[\d.]+)", block(data, 'tagRel'))
traitNames = dict(re.findall(r"(\w+): '([^']*)'", block(data, 'traitNames'))); traitDesc = dict(re.findall(r"(\w+): '((?:[^'\\]|\\.)*)'", block(data, 'traitDesc')))
npc_tags = collections.Counter(re.findall(r"'(\w+)'", ' '.join(re.findall(r"\btags: \[([^\]]*)\]", data))))
npc_traits = collections.Counter(re.findall(r"'(\w+)'", ' '.join(re.findall(r"traits: \[([^\]]*)\]", data))))
goals = collections.Counter(re.findall(r"goal: '(\w+)'", data)); paths = collections.Counter(re.findall(r"path: '(\w+)'", data))
FXDESC = {'watchInfo': 'mức bị chú ý khi bán tin', 'infoPrice': 'giá bán tin', 'intel': 'độ nhạy nghe tin', 'tradeWatch': 'mức bị chú ý khi mua bán', 'loan': 'hạn mức vay', 'loanRate': 'lãi vay', 'buyMul': 'giá mua',
          'sellMul': 'giá bán', 'hold': 'sức chứa hàng', 'potMul': 'giá thuốc', 'weaponMul': 'giá rèn vũ khí'}
relcnt = collections.Counter(); [relcnt.update([a, b]) for a, b, _ in rel]
# dùng trong engine (số lần xuất hiện của khoá)
def use(k): return len(re.findall(r"['\"]" + k + r"['\"]", eng)) + len(re.findall(r"\b" + k + r"\b", eng))
tags_old = {k: {'ten': v, 'mo_ta': tagDesc.get(k, ''), 'tac_dung_so': {a: {'gia_tri': b, 'y_nghia': FXDESC.get(a, a)} for a, b in tagFx.get(k, {}).items()}, 'so_cap_tuong_tac': relcnt.get(k, 0), 'so_npc_goc_co_the': npc_tags.get(k, 0)} for k, v in tagNames.items()}
traits_old = {k: {'ten': v, 'mo_ta': traitDesc.get(k, ''), 'so_npc': npc_traits.get(k, 0), 'dung_trong_engine': use(k)} for k, v in traitNames.items()}
no_fx = [k for k, v in tags_old.items() if not v['tac_dung_so']]

# ---- tags từ dữ liệu thế giới ----
TL = J('the_luc'); PHE = J('dai_cuc_phe'); KH = J('ky_nang_khung')
world = {'the_luc': {'tang': sorted({d['tang'] for d in TL}), 'linh_vuc': sorted({d['linh_vuc'] for d in TL}), 'phe_goc': sorted({str(d.get('phe')) for d in TL}), 'co_dts_quoc_gia': sum(1 for d in TL if d.get('dts_quoc_gia')), 'co_trung_voi': 'có ở chuc_vu_the_luc'},
         'nuoc': {'thai_do_dai_cuc': 'dai_cuc_phe.json (4 kiểu), mới có phân phe thế lực cho Đại Chu (35 thế lực)', 'chung_toc_chu_dao': 'quoc_gia.json', 'van_hoa': 'van_hoa.json (6 vùng)'},
         'dia_diem': {'dia_tang': ['T1', 'T2', 'T3', 'T4', 'KDB'], 'noi_tu_luyen_hop': sorted({x for v in KH['nguyen_to'].values() for x in v['noi_tu_luyen_hop']}), 'khu_yeu_thu': 'vung_yeu_thu.json (21 vùng)'},
         'ky_nang': {'loai': ['vo_ki', 'cong_phap', 'tam_phap'], 'nguyen_to': list(KH['nguyen_to']), 'pham_cap': list(KH['pham_cap']), 'trang_thai_xau': list(KH['trang_thai']), 'khac': ['do_kin', 'lai', 'ban_cong_khai', 'huyet_mach', 'than_phan_uu_tien', 'trang_thai_so_huu']}}
phe_cover = 35

# ---- đề xuất bổ sung (cơ chế, chưa số) ----
P = {
 'than_phan': [  # nhóm 1: thân phận
  ('quan_nhan', 'Quân nhân', 'binh sĩ, tướng; hợp quan lại, võ nhân; kỵ sơn tặc; dễ bị trưng binh khi đại kiếp; tham gia phòng thủ thành'),
  ('tang_nhan', 'Tăng nhân / tu sĩ phật môn', 'khó bị mua chuộc; dễ nhận việc cứu người; hợp y gia, bình dân; học kĩ năng quang, thổ dễ hơn'),
  ('dao_si', 'Đạo sĩ', 'hợp tăng nhân, y gia; học kĩ năng lôi, phong dễ; bị ma đạo thù'),
  ('ma_dao', 'Ma đạo / tà phái', 'kỵ chính phái (võ nhân, quan lại, tăng nhân, đạo sĩ); hợp sơn tặc, giang hồ, sát thủ; dễ thuộc phe huyết tẩy'),
  ('sat_thu', 'Sát thủ', 'ẩn mình; học kĩ năng ám dễ; bị quan lại truy; dễ nhận việc thuê'),
  ('doc_su', 'Độc / cổ sư', 'học kĩ năng mộc/ám độc dễ; hợp y gia (đối nghịch), ma đạo; mua bán độc có chú ý cao'),
  ('tho_san', 'Thợ săn', 'hợp bình dân; săn thú ít tốn thể lực; bán thảo dược, thú; ít bị nghi'),
  ('thuyen_nhan', 'Dân sông biển', 'hợp thương nhân, bình dân; học kĩ năng thuỷ dễ; thạo đường thuỷ'),
  ('hai_tac', 'Hải tặc', 'kỵ quan lại, quân nhân; hợp giang hồ, sơn tặc; học đao, thuỷ'),
  ('nho_si', 'Nho sĩ / thư sinh', 'hợp quan lại, công tử; giá tin cao khi biết chữ; kém võ ban đầu'),
  ('hoang_toc', 'Hoàng tộc / quý tộc', 'vay dễ; hợp quan lại; là mục tiêu của kẻ cướp, phe nội chiến'),
  ('lang_nhan', 'Lãng nhân / tán tu', 'không thuộc thế lực, không phe; dễ bị chiếm bí kíp; hợp nhiều nơi nhưng không ai bảo hộ'),
  ('co_quan_su', 'Cơ quan sư / thợ máy', 'hợp thợ thủ công; học cơ quan, thổ dễ; làm bẫy (trận phòng thủ)'),
 ],
 'tinh_cach': [
  ('trung_thanh', 'Trung thành', 'ít đổi phe, bám chức vụ, không phản chủ; ở lại bảo vệ'),
  ('hai_long', 'Hai lòng / phản trắc', 'dễ đổi phe khi thế bất lợi hoặc có lợi lớn; khác "cơ hội" (cơ hội chỉ ảnh hưởng hảo cảm)'),
  ('tan_bao', 'Tàn bạo / khát máu', 'sẵn sàng đồ sát, không tha người chạy, thù hận nặng; dễ thuộc phe huyết tẩy'),
  ('cuong_tin', 'Cuồng tín', 'theo phe tuyệt đối, khó lay chuyển; đẩy thế lực sang tay sai hoặc phản thiên cực đoan'),
  ('dung_cam', 'Dũng cảm', 'đối lập nhút nhát: ở lại bảo vệ khi bị đồ, thách đấu kẻ mạnh'),
  ('tham_vo', 'Ham võ công', 'muốn chiếm bí kíp, thần công; có thể đánh chiếm người giữ'),
  ('bao_thu', 'Bảo thủ bản môn', 'truy cứu người ngoài dùng bản môn mạnh hơn mức thế lực'),
  ('nhan_nai', 'Nhẫn nại', 'chịu nhục chờ thời, lập kế dài; khó bị khiêu khích'),
  ('vi_tha', 'Vị tha / đại nghĩa', 'dễ gia nhập Phản Thiên, cứu người, che chở người chạy'),
 ],
 'muc_tieu': [('tra_thu', 'Trả thù', 'ưu tiên báo thù; dễ đi theo kẻ thù của thù'), ('san_cong_phap', 'Săn công pháp', 'tìm kiếm bí kíp, thần công vô chủ; có thể thành kẻ chiếm đoạt'), ('an_dat', 'Ẩn dật', 'tránh thế sự, ẩn thế; giữ bí mật'), ('sinh_ton', 'Sinh tồn', 'sống sót trong đại kiếp; sẵn sàng chạy hoặc quy thuận'), ('dai_nghia', 'Bảo vệ phàm giới', 'chống huyết tẩy; chủ động đến cứu khu bị đồ')],
 'trang_thai_dong': [
  ('dang_giao_chien', 'Đang giao chiến', 'thế lực hoặc NPC đang trong trận: **đây là thứ duy nhất người chơi nhìn thấy trước vụ đồ** (đã chốt)'),
  ('bi_truy_na', 'Bị truy nã', 'bị nha môn hoặc thế lực săn; ảnh hưởng đi lại, trọ, tin'), ('mang_cuu_han', 'Mang cừu hận', 'có thù với một thế lực (kèm mức, nhân chứng, lan truyền)'),
  ('giu_than_cong', 'Đang giữ thần công', 'là mục tiêu của kẻ ham võ; nếu bị lộ thì lan truyền qua người bán tin'), ('dang_ti_nan', 'Đang tị nạn / chạy trốn', 'người sống sót vụ đồ; có thể sinh băng tầng 5'),
  ('da_xuat_mon', 'Đã xuất môn', 'rời thế lực hợp lệ: được dùng bản môn, nhưng không còn quyền lợi'), ('da_ha_hang', 'Đã hàng', 'đầu hàng, giao nộp; có thể bị giữ hoặc tha'), ('ke_vi_cho', 'Đang chờ kế vị', 'được chọn kế vị chức vụ giữ thần công')],
 'the_luc': [
  ('kieu_thang_cap', 'Kiểu thăng cấp', 'thực lực (thách đấu + điểm) hoặc chờ vị trí trống (đã chốt cơ chế, chưa có tag)'),
  ('thai_do_dai_cuc', 'Phe và động cơ đại cục', 'Phản Thiên / theo chỉ thị / trung lập / chia rẽ + động cơ; **hiện chỉ có cho 35 thế lực Đại Chu**, cần cho cả 99'),
  ('xu_huong_gay_chien', 'Xu hướng gây chiến / đồ', 'mức sẵn sàng đồ khi có cơ hội (hung hăng ↔ phòng thủ)'),
  ('do_cua_ngoai', 'Độ mở với người ngoài', 'cởi mở (bán công pháp, nhận người) ↔ khép kín (chỉ thành viên)'),
  ('muc_bao_thu', 'Mức bảo thủ bản môn', '0–5: đã có trong hồ sơ thế lực (`26`) nhưng chưa là tag dùng chung'),
  ('ban_cong_khai', 'Có bán công pháp công khai', 'cờ ở mức kĩ năng (đã có), thêm cờ mức thế lực cho dễ lọc'),
  ('giu_than_cong_the_luc', 'Có thần công', 'thế lực đang có người nắm thần công (vị thế, mục tiêu bị săn)'),
 ],
 'nuoc': [('thai_do_dai_kiep', 'Thái độ đại kiếp', 'nội chiến / ngoài cuộc / thuần phản / quy thuận (đã duyệt, có ở `17`)'), ('doi_the', 'Đổi thế theo pha', 'ví dụ Tuyết Sơn ở P3; cần là cờ chung'), ('ap_luc_dai_kiep', 'Áp lực đại kiếp', 'giá trị theo đồng hồ n ngày, nâng xác suất đồ (đã chốt cơ chế)'), ('chinh_sach_dan', 'Chính sách với dân thấp', 'bảo vệ ↔ giao nộp (tay sai) ↔ mặc kệ; quyết định nước có tự đồ hay không')],
 'dia_diem': [('trang_thai_khu', 'Trạng thái khu', 'bình thường / bị nhắm / đang giao tranh / đổi chủ / thành ổ / bị diệt'), ('co_nguoi_ban_tin', 'Có người bán tin', 'Khất Hành Bang, tửu quán, Thiên Nhĩ Các (độ phủ, độ trễ)'), ('chien_truong', 'Chiến trường / tuyến giao tranh', 'đi lại nguy hiểm, đồ có thể xảy ra'), ('co_di_tich_vo_chu', 'Có di tích / thần công vô chủ', 'điểm cơ duyên có thể bị NPC săn'), ('can_quyen_han', 'Cần quyền hạn', 'nơi cửa quan (đã có ở `11`, chưa là tag)')],
}
rows = {k: [{'id': i, 'ten': t, 'tac_dung': d} for i, t, d in v] for k, v in P.items()}
OUT = {'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'da_co_trong_game': {'than_phan': tags_old, 'tinh_cach': traits_old, 'muc_tieu': dict(goals), 'duong_di': dict(paths)}, 'da_co_trong_du_lieu_the_gioi': world, 'de_xuat_bo_sung': rows,
       'phat_hien': {'than_phan_khong_co_tac_dung_so': no_fx, 'phe_dai_cuc_chi_co_cho_so_the_luc': phe_cover, 'tong_the_luc': len(TL)}}
json.dump(OUT, open(D + r'\tags_he_thong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- tài liệu ----
L = ['# Kiểm tra TAGS: hiện có, tác dụng, thiếu (sinh bởi t154_tags_audit.py, 2026-11-19)', '', '> Phần "hiện có" **lấy tự động từ `game/data.js` và `game/engine.js`**; phần "đề xuất" chỉ là **cơ chế** (chưa có số). Dữ liệu: `du_lieu/tags_he_thong.json`.', '',
     '## 1. Tóm tắt phát hiện', '',
     f'- Game hiện có **5 hệ "tag"**: thân phận ({len(tags_old)}), tính cách ({len(traits_old)}), mục tiêu ({len(goals)}), đường đi ({len(paths)}), cùng các thuộc tính NPC (tham vọng, thiện ác, hận…). Dữ liệu thế giới (`the_gioi/`) có thêm tag cho **thế lực, nước, địa điểm, kĩ năng**, nhưng chưa nối vào game.',
     f'- **Thân phận không có tác dụng số riêng** (chỉ có tương tác với tag khác): {", ".join(tagNames[k] for k in no_fx)}. Chúng chỉ ảnh hưởng qua bảng hợp/khắc.', f'- **Phân phe đại cục** chỉ mới có cho **{phe_cover}/{len(TL)}** thế lực (Đại Chu); các nước khác chưa có.',
     '- Tính cách **đủ cho tương tác hằng ngày** (hảo cảm, mua bán, tin tức) nhưng **thiếu tính cách cho hành vi tự hành lớn**: đồ sát, bảo vệ hay bỏ chạy, phản bội, trung thành, ham võ công.', '- Thân phận **thiếu nhiều kiểu người của thế giới mới** (ma đạo, sát thủ, tăng nhân, đạo sĩ, độc sư, quân nhân, hải tặc…).',
     '- **Trạng thái động** (đang giao chiến, bị truy nã, mang cừu hận, giữ thần công, tị nạn…) chưa là tag: chưa có cách hệ thống để mô phỏng và hiển thị.', '',
     '## 2. Thân phận (hiện có)', '', '| Tag | Tên | Tác dụng số | Cặp tương tác | Mô tả trong game |', '|---|---|---|---|---|']
for k, v in tags_old.items(): L.append(f"| `{k}` | {v['ten']} | {', '.join(f'{x['y_nghia']} {y['gia_tri']:+g}' if False else x + ' ' + str(y['gia_tri']) for x, y in v['tac_dung_so'].items()) or '(không)'} | {v['so_cap_tuong_tac']} | {v['mo_ta']} |")
L += ['', '## 3. Tính cách (hiện có)', '', '| Tag | Tên | Số NPC gốc | Dùng trong engine | Tác dụng |', '|---|---|---|---|---|']
for k, v in traits_old.items(): L.append(f"| `{k}` | {v['ten']} | {v['so_npc']} | {v['dung_trong_engine']} | {v['mo_ta']} |")
L += ['', f"Mục tiêu NPC: {', '.join(f'`{k}` ({n})' for k, n in goals.items())}. Đường đi: {', '.join(f'`{k}` ({n})' for k, n in paths.items())}.", '',
      '## 4. Tags trong dữ liệu thế giới (đã có, chưa nối vào game)', '', f"- **Thế lực:** tầng {', '.join(world['the_luc']['tang'])}; {len(world['the_luc']['linh_vuc'])} lĩnh vực; phe gốc; cờ `dts_quoc_gia`, `trung_voi`; hồ sơ (`26`): kiểu cấp, mức bảo thủ, tầm ảnh hưởng.", '- **Nước:** thái độ đại cục (4 kiểu), chủng tộc chủ đạo, vùng văn hoá (6), thể chế.', f"- **Địa điểm:** địa tầng T1–T4/KDB; nơi tu luyện hợp ({', '.join(world['dia_diem']['noi_tu_luyen_hop'])}); 21 vùng yêu thú.", '- **Kĩ năng:** loại, nguyên tố (10), phẩm cấp (5), 15 trạng thái xấu, độ kín, lai, bán công khai, huyết mạch, thân phận ưu tiên, trạng thái sở hữu.', '',
      '## 5. Đề xuất bổ sung (cơ chế)', '']
TITLE = {'than_phan': 'Thân phận (thêm)', 'tinh_cach': 'Tính cách (thêm, cho hành vi tự hành)', 'muc_tieu': 'Mục tiêu (thêm)', 'trang_thai_dong': 'Trạng thái động (mới)', 'the_luc': 'Thế lực (chuẩn hoá thành tag)', 'nuoc': 'Nước', 'dia_diem': 'Địa điểm'}
for k, v in rows.items():
    L += [f'### {TITLE[k]} ({len(v)})', '', '| Tag | Tên | Tác dụng (cơ chế) |', '|---|---|---|'] + [f"| `{x['id']}` | {x['ten']} | {x['tac_dung']} |" for x in v] + ['']
L += ['## 6. Cách nối với hệ tự hành "đồ"', '', '- **Quyết định đồ** của một NPC hoặc thế lực: dựa trên `tan_bao`, `tham_vo`, `cuong_tin`, `xu_huong_gay_chien`, phe và động cơ, áp lực đại kiếp.', '- **Phản ứng của dân:** `dung_cam` / `trung_thanh` (ở lại bảo vệ), `nhat_gan` / `sinh_ton` (chạy), `vi_tha` (che chở); sống sót thành `dang_ti_nan` và có thể sinh băng tầng 5.',
      '- **Thần công vô chủ:** NPC có `tham_vo` hoặc mục tiêu `san_cong_phap` có thể tìm; thế lực của họ thành `giu_than_cong_the_luc`; lộ thì lan qua `co_nguoi_ban_tin`; kẻ khác `tham_vo` đến đánh chiếm.', '- **Bản môn:** `bao_thu`, `muc_bao_thu`, `da_xuat_mon`, `ban_cong_khai` quyết định có cừu hận hay không (`26`).', '', '## 7. Đã chốt (người dùng, 2026-11-19)', '', '1. **Duyệt hết 51 tag đề xuất** (mục 5).', '2. **Thân phận không bắt buộc có tác dụng số:** số hiện có (giá, vay, chú ý) chỉ là **lợi thế nghề/xuất thân của người chơi** trong kinh tế và tin tức; thân phận chủ yếu dùng để **hợp/khắc, nguồn học kĩ năng, truy cập**. Giữ 4 thân phận không số (bình dân, võ nhân, giang hồ, sơn tặc); chỉ thêm số khi có cơ chế dùng nó (mục 8).', '3. **Phân phe đại cục cho tất cả 99 thế lực** (phe theo thế lực, không theo từng NPC vì quá nhiều); xem `17a-phan-phe-99-the-luc.md`. NPC theo phe thế lực; NPC của thế lực chia rẽ chọn phe theo tag và tính cách.', '4. **Tag trạng thái động chỉ nằm trên NPC**, **hết trạng thái thì xoá tag**. Trạng thái "của thế lực" (ví dụ đang giao chiến) là **suy ra** từ NPC của thế lực, không lưu trên thế lực.', '5. **Tính cách (`traits`) tách riêng khỏi tag; tính cách KHÔNG luôn hiển thị** (người dùng đổi ý 2026-11-19: luôn hiện thì NPC dễ lợi dụng, bắt nạt nhau): hiện theo mức hiểu biết (`lv`), dò hỏi, quan sát. Tag cũng có thuộc tính hiển thị riêng (luôn / khi tìm hiểu / ẩn). Kiểm tra tính cách: `29-tinh-cach-kiem-tra.md`.', '6. **Chấp nhận phe sinh tự động cho các thế lực** (`17a`).', '',
      '## 8. Tag khác gì xu hướng tính cách?', '', 'Trong **code game**, tag (thân phận) và tính cách (`traits`) là **hai trường riêng**; về **bản chất đều là nhãn gắn vào NPC có tác dụng**. Khác nhau ở **vai trò và vòng đời**:', '',
      '| Loại nhãn | Trả lời câu hỏi | Vòng đời | Tác dụng chính | Ví dụ |', '|---|---|---|---|---|', '| **Thân phận** (tag) | "người này là ai trong xã hội" | đổi được khi đổi nghề, gia nhập, xuất môn | hợp/khắc giữa nhóm; lợi thế nghề (giá, vay, tin); nguồn học kĩ năng | thương nhân, quân nhân, ma đạo |', '| **Tính cách** (traits) | "người này thường hành xử thế nào" | **bền**, gần như cố định | hảo cảm, gây sự, báo tin, phản ứng khi bị đồ | tham, dũng cảm, tàn bạo |',
      '| **Mục tiêu / đường đi** | "người này đang theo đuổi gì" | đổi theo hoàn cảnh | chọn hành động tự hành | trả thù, săn công pháp |', '| **Trạng thái động** | "người này đang ở tình trạng gì" | **tạm thời**, có thời hạn, **xoá khi hết** | điều kiện cho hành động và hiển thị | đang giao chiến, bị truy nã |', '',
      'Với **thế lực và nước** thì "tính cách" là các tag như `xu_huong_gay_chien`, `do_cua_ngoai`, `muc_bao_thu` và thái độ đại kiếp (tính cách ở cấp tổ chức). **Đã chốt: tách riêng.** Cả tính cách lẫn tag đều **không luôn hiển thị**; mỗi nhãn có mức hiển thị riêng (xem `29` về cách NPC biết tính cách nhau).', '',
      '## 9. Còn mở', '1. ~~Hợp nhất `tags` và `traits`~~ → **giữ tách riêng** (đã chốt).', '2. Thân phận nào cần tác dụng số: đề xuất chỉ khi có cơ chế dùng (ví dụ tốc độ học kĩ năng theo thân phận ưu tiên).', '3. NPC thế lực **chia rẽ** chọn phe theo công thức nào (đề xuất: `trung_thanh`, `hai_long`, `cuong_tin`, `vi_tha`, `tan_bao` và cấp bậc).', '']
open(G + r'\28-tags-he-thong.md', 'w', encoding='utf-8').write('\n'.join(L))
print(len(tags_old), 'thân phận;', len(traits_old), 'tính cách;', 'không tác dụng số:', no_fx, '; đề xuất:', {k: len(v) for k, v in rows.items()})
