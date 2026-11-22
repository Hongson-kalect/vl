"""Thế lực động (tầng 5): sự kiện cái cớ + bộ sinh tên + quy tắc thăng cấp / soán ngôi / đồng đội.
Ra: du_lieu/su_kien_ca_co.json, du_lieu/ten_the_luc_dong.json, 10-su-kien-ca-co-va-ten.md.  Số liệu tham khảo, cần test."""
import json, random, collections, statistics
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
T = json.load(open(D + r'\the_luc.json', encoding='utf-8')); EXIST = {d['ten'] for d in T} | {c for d in T for c in d['ten_cu']}
# ---------------- SỰ KIỆN CÁI CỚ ----------------
# (id, tên, nhóm, kiểu băng, điều kiện, tín hiệu báo trước, mô tả, người chơi có thể, nếu bỏ mặc)
E = [
 ('SK-01', 'Mất mùa liên tiếp', 'kinh_te', ['tho_phi', 'lang_nhan'], 'vùng nông nghiệp/làng; mùa đông hoặc hạn; ≥ 2 mùa xấu', 'giá lương thực tăng, dân bỏ làng', 'Hai mùa liền thất bát; thuế vẫn như cũ. Một nhóm nông dân khoẻ mạnh lên núi.', ['trợ giúp lương thực', 'xin quan miễn thuế', 'dẫn dắt nhóm (trở thành thủ lĩnh)', 'dẹp ngay khi mới nổi'], 'sinh băng thổ phỉ nhỏ, ở lại 1–2 năm'),
 ('SK-02', 'Thuế nặng, sưu cao', 'chinh_tri', ['tho_phi'], 'nước có quan phủ tham nhũng (Đại Dực, Vân Thủy); nút có Tri Huyện/Thành Chủ', 'tin dán cáo thị tăng thuế, quan lại cưỡng đoạt', 'Quan địa phương tăng thuế để bù lỗ; một nhóm hào kiệt làng tụ tập chống thuế.', ['kiện lên cấp trên', 'giúp quan thu thuế', 'ủng hộ nhóm', 'dẫn nhóm đi chỗ khác'], 'băng chống thuế, dễ được dân ủng hộ'),
 ('SK-03', 'Lính đào ngũ', 'chien_su', ['tho_phi', 'linh_danh_thue'], 'quanh biên ải (Khuyết Môn) hoặc sau chiến dịch; lương quân đội bị nợ', 'tin lương quân bị nợ, lính gầy yếu', 'Một đội lính bị nợ lương bỏ doanh trại, mang theo binh khí.', ['chiêu hàng', 'thuê làm hộ vệ', 'báo quan', 'dẫn dắt'], 'băng có kỷ luật, nấc đồng đều, nguy hiểm hơn thổ phỉ thường'),
 ('SK-04', 'Chiến sự kết thúc, mất hợp đồng', 'chien_su', ['linh_danh_thue'], 'sau xung đột Khuyết Môn / hải lộ; đoàn đánh thuê không còn việc', 'giá thuê hạ, nhiều đao khách trên đường', 'Hợp đồng chấm dứt; một đoàn đánh thuê vẫn còn quân nhưng hết tiền.', ['thuê họ', 'giới thiệu thương hội cần người', 'để họ đi', 'chiêu mộ'], 'đoàn thuê thành băng tự lập hoặc tản mát'),
 ('SK-05', 'Môn phái bị diệt', 'chinh_tri', ['tan_du_mon_phai'], 'thế lực C3/C4 bị diệt (bởi thế lực lớn, nội loạn); còn ≥ 3 đệ tử sống', 'tin hỏa hoạn sơn môn, người chạy nạn', 'Sơn môn bị phá; vài đệ tử thoát, mang theo bí kíp hoặc mối thù.', ['che chở', 'giúp phục hận', 'giao cho thế lực mạnh hơn', 'lấy bí kíp'], 'băng tàn dư; có thể xin quy phục hoặc lập lại phái'),
 ('SK-06', 'Bị oan án, truy nã', 'chinh_tri', ['sat_thu_luc_lam', 'tho_phi'], 'NPC bị Ngân Hình Môn / Huyền Ảnh Vệ truy nã; có bạn cùng cảnh', 'cáo thị truy nã, người bỏ trốn', 'Một người bị vu oan, trốn vào rừng, tập hợp những người cùng cảnh.', ['minh oan', 'giúp trốn', 'báo quan nhận thưởng', 'lập nhóm cùng'], 'băng truy nã, quan phủ tăng áp lực'),
 ('SK-07', 'Tù binh trốn thoát', 'chien_su', ['sat_thu_luc_lam', 'tho_phi'], 'nút có nhà ngục (Chiếu Ngục, đại lao); thủ lĩnh bị bắt', 'tin vượt ngục', 'Một nhóm vượt ngục tập hợp lại.', ['bắt lại', 'giúp trốn', 'thương lượng', 'đi cùng'], 'băng liều mạng, nấc cao hơn trung bình khu'),
 ('SK-08', 'Thế lực lớn chèn ép bến', 'kinh_te', ['thuy_tac', 'lang_nhan'], 'bến sông/hồ/cảng; thương hội hoặc thủy quân độc quyền', 'giá thuê thuyền tăng, ngư dân phản ứng', 'Một nhóm thuyền chài bị chèn ép chuyển sang cướp đường thuỷ.', ['đứng về thương hội', 'trợ giúp ngư dân', 'thương lượng mở bến', 'lập bang'], 'băng thủy tặc vùng bến'),
 ('SK-09', 'Cạnh tranh bến cảng', 'kinh_te', ['thuy_tac'], 'giữa hai nhóm; hải lộ Đông', 'nhiều vụ đánh nhau ở cảng', 'Hai bang tranh bến; bên thua tách ra lập nhóm.', ['dàn xếp', 'giúp bên thua', 'giúp bên thắng'], 'băng tách từ bang cũ'),
 ('SK-10', 'Tách khỏi thế lực mẹ', 'chinh_tri', ['tho_phi', 'thuy_tac', 'sat_thu_luc_lam'], 'thành viên cấp 3–4 bất mãn; thủ lĩnh yếu đi hoặc chết', 'tin nội bộ chia rẽ', 'Một đường chủ đem theo vài người ra đi, lập băng riêng.', ['ủng hộ', 'giúp thế lực mẹ', 'làm trung gian'], 'băng con của C4/C3, quan hệ thù với mẹ'),
 ('SK-11', 'Thương nhân bị cướp liên tiếp', 'kinh_te', ['tho_phi', 'thuy_tac'], 'đường thương lộ; nút có bậc ≥ 3; tiêu cục yếu', 'giá hộ tống tăng, tiêu sư bị thương', 'Vài vụ cướp thành công gây tiếng; nhiều người muốn bắt chước.', ['nhận hộ tống', 'dẹp', 'điều tra', 'liên kết'], 'cảm hứng cho băng mới ở nút kề'),
 ('SK-12', 'Dịch bệnh, đói kém', 'kinh_te', ['lang_nhan', 'tho_phi'], 'làng, thị trấn; sau dịch', 'người bệnh, giá thuốc tăng', 'Dịch làm làng mất người; những người sống sót đi lang thang cướp bóc.', ['cứu chữa', 'cấp lương', 'dẫn đi lập làng mới', 'bỏ mặc'], 'nhóm lang thang, tan nhanh hoặc đóng thành băng'),
 ('SK-13', 'Chướng khí, cấm địa mở', 'tu_nhien', ['sat_thu_luc_lam', 'tho_phi'], 'gần cấm địa (CĐ-01…06); đêm trăng khuyết', 'báo cáo thú lạ, người mất tích', 'Cấm địa mở lối; vài kẻ liều mạng vào rồi trở ra, mang theo của lạ và thay đổi.', ['theo vào', 'báo quan', 'bán thông tin', 'bắt giữ'], 'băng nhỏ liều mạng sống quanh cấm địa'),
 ('SK-14', 'Thương hội thuê rồi bỏ', 'kinh_te', ['linh_danh_thue', 'tho_phi'], 'thương hội quỵt tiền người thuê', 'tin quỵt lương, kiện cáo', 'Một nhóm võ sĩ bị quỵt lương tìm cách đòi nợ bằng đao.', ['thay thế trả nợ', 'đứng về thương hội', 'dẫn họ đi'], 'băng thù thương hội; đánh vào hàng của họ'),
 ('SK-15', 'Thủ lĩnh cũ chết, quyền lực bỏ trống', 'chinh_tri', ['tho_phi', 'thuy_tac', 'sat_thu_luc_lam'], 'băng C5/C4 có thủ lĩnh chết; ≥ 2 phó cạnh tranh', 'tin thủ lĩnh bị hại hoặc già yếu', 'Nhóm chia làm hai phe; một phe lập băng mới.', ['chọn phe', 'đứng ngoài', 'soán quyền'], 'băng tách đôi'),
 ('SK-16', 'Nợ máu chưa trả', 'ca_nhan', ['sat_thu_luc_lam', 'tan_du_mon_phai'], 'NPC có thù (huyết cừu trở lên); người nhà bị giết', 'tin có người lùng thủ phạm', 'Một người mang mối thù tập hợp bạn bè để trả thù.', ['giúp báo thù', 'ngăn lại', 'tố cáo', 'thương lượng bồi thường'], 'băng sát thủ nhỏ, tan khi xong thù'),
 ('SK-17', 'Khởi nghĩa nông dân', 'chinh_tri', ['tho_phi'], 'chuỗi SK-01 + SK-02 liên tiếp; ≥ 2 nút kề', 'tin nổi dậy lan', 'Nhiều băng nhỏ liên kết, có người đủ uy tín đứng đầu.', ['theo', 'dẹp', 'đàm phán', 'khai thác'], 'băng lớn tạm thời; có thể nâng cấp lên C4'),
 ('SK-18', 'Người ngoại quốc lưu lạc', 'ca_nhan', ['lang_nhan', 'linh_danh_thue'], 'người từ nước khác (Thiết Lân, Phù Hải…) lạc sang', 'người lạ, tiếng lạ', 'Một nhóm lưu lạc không nơi nương tựa tập hợp quanh thủ lĩnh.', ['kết bạn', 'cho việc', 'tố cáo', 'bỏ đi'], 'nhóm nhỏ, ít gây hại'),
 ('SK-19', 'Tù nhân lưu đày', 'chinh_tri', ['sat_thu_luc_lam', 'lang_nhan'], 'nút biên cương; lệnh lưu đày', 'đoàn lưu đày đi qua', 'Một số tù lưu đày trốn khỏi áp giải.', ['bắt', 'giúp', 'giả mù'], 'nhóm nhỏ liều mạng'),
 ('SK-20', 'Sa mạc cạn nước', 'tu_nhien', ['tho_phi', 'lang_nhan'], 'vùng Sa Đà; nguồn nước giảm', 'giếng cạn, đoàn lạc đà tăng giá', 'Ốc đảo thiếu nước; một nhóm thợ mỏ thất nghiệp đi chặn đoàn lạc đà.', ['mang nước', 'dẹp', 'dẫn đường nước', 'bán nước'], 'băng sa mạc, thù Hội Kỵ Mã'),
 ('SK-21', 'Bão lớn phá thuyền', 'tu_nhien', ['thuy_tac'], 'ven biển, hải lộ; sau bão', 'bão lớn, thuyền hỏng', 'Một số thuyền buôn mất tàu, thủy thủ không việc.', ['thuê làm thủy thủ', 'cứu trợ', 'lập đoàn', 'bỏ qua'], 'băng thủy tặc nhỏ, ít bền'),
 ('SK-22', 'Phát hiện mỏ / bảo vật', 'tu_nhien', ['tho_phi', 'sat_thu_luc_lam'], 'vùng núi, hoang dã; có tin đồn', 'đồn đại, người lạ vào núi', 'Một nhóm giữ mỏ/bảo vật và đuổi người khác.', ['chia phần', 'dẹp', 'bán tin', 'tranh đoạt'], 'băng giữ mỏ, thù người ngoài'),
 ('SK-23', 'Thế lực lớn sụp đổ, đệ tử tản mác', 'chinh_tri', ['tan_du_mon_phai', 'linh_danh_thue'], 'thế lực C2/C3 mất thủ lĩnh hoặc bị diệt', 'tin biến cố nội bộ', 'Cán bộ cấp trung ra đi; ai có năng lực tự lập băng.', ['chiêu mộ', 'giúp họ', 'tố cáo', 'khai thác tình huống'], 'nhiều băng nhỏ cùng lúc, cạnh tranh nhau'),
 ('SK-24', 'Người chơi bị chèn ép', 'ca_nhan', ['tho_phi', 'thuy_tac', 'sat_thu_luc_lam', 'linh_danh_thue', 'lang_nhan'], 'người chơi có ≥ 3 NPC thân (hảo cảm ≥ 25) cùng bị đe doạ', 'bạn bè bị truy nã hoặc đuổi khỏi làng', 'Cơ hội để người chơi lập băng của riêng mình (xem mục 4 trong 09).', ['lập băng', 'đưa bạn đến nơi an toàn', 'tìm thế lực che chở'], 'mở khung "băng của người chơi"')]
# ---------------- BỘ SINH TÊN ----------------
NAME = {
 'tho_phi': {'dinh_dang': '{a} {b} {c}', 'a': ['Hắc', 'Bạch', 'Xích', 'Thanh', 'Hoàng', 'Tử', 'Hổ', 'Lang', 'Ưng', 'Xà', 'Báo', 'Bạch Hổ', 'Hắc Lang', 'Xích Báo', 'Thanh Lang'], 'b': ['Phong', 'Lĩnh', 'Nham', 'Cốc', 'Khê', 'Sơn', 'Đỉnh', 'Pha', 'Lâm', 'Giản', 'Nguyệt Lĩnh'], 'c': ['Trại', 'Sơn Trại', 'Đường', 'Lũy', 'Đảng', 'Bang', 'Doanh']},
 'thuy_tac': {'dinh_dang': '{a} {b} {c}', 'a': ['Thanh', 'Hắc', 'Xích', 'Bạch', 'Hải', 'Giao', 'Kình', 'Ngư', 'Đằng', 'Triều'], 'b': ['Giang', 'Hồ', 'Hải', 'Đầm', 'Hà', 'Khẩu', 'Đảo', 'Bến', 'Loan'], 'c': ['Thủy Trại', 'Phỉ Đoàn', 'Bang', 'Hội', 'Thủy Tặc Doanh', 'Hải Đạo Đoàn']},
 'sat_thu_luc_lam': {'dinh_dang': '{a} {b} {c}', 'a': ['Dạ', 'Nguyệt', 'Ảnh', 'Vô Thanh', 'Hàn', 'U', 'Huyết', 'Độc', 'Mặc'], 'b': ['Ảnh', 'Nha', 'Ngạc', 'Đao', 'Kiếm', 'Phi', 'Hồn', 'Huyệt'], 'c': ['Môn', 'Lâu', 'Các', 'Hội', 'Đường', 'Tổ']},
 'linh_danh_thue': {'dinh_dang': '{a} {b} {c}', 'a': ['Thiết', 'Hồng', 'Cuồng', 'Kim', 'Ngân', 'Hắc', 'Tứ Hải', 'Thiên Lý', 'Bách Chiến'], 'b': ['Đao', 'Kiếm', 'Mâu', 'Kỳ', 'Cung', 'Kỵ', 'Lang'], 'c': ['Đoàn', 'Binh Đoàn', 'Đội', 'Doanh']},
 'lang_nhan': {'dinh_dang': '{a} {b} {c}', 'a': ['Phiêu', 'Lãng', 'Tản', 'Vô Gia', 'Hành', 'Nhàn', 'Lưu'], 'b': ['Nhân', 'Khách', 'Du', 'Lữ', 'Bộ'], 'c': ['Hội', 'Quán', 'Nhóm', 'Đoàn']},
 'tan_du_mon_phai': {'dinh_dang': 'Tàn Dư {a}', 'a': ['(tên phái cũ)']}}
NICK_A = ['Nhất Nhãn', 'Độc Nhãn', 'Thiết Chưởng', 'Cửu Chỉ', 'Hắc Diện', 'Bạch Phát', 'Xích Mi', 'Lão', 'Tiểu', 'Mãnh', 'Phi', 'Đại', 'Nhị']
NICK_B = ['Hổ', 'Lang', 'Xà', 'Ưng', 'Báo', 'Quy', 'Hùng', 'Kiếm', 'Đao', 'Nhẫn', 'Bộ']
def gen(kind, rng):
    t = NAME[kind]
    if kind == 'tan_du_mon_phai': return None
    return t['dinh_dang'].format(a=rng.choice(t['a']), b=rng.choice(t['b']), c=rng.choice(t['c']))
rng = random.Random(40); samples = {}; collisions = 0
for k in NAME:
    if k == 'tan_du_mon_phai': continue
    s = set()
    while len(s) < 6:
        n = gen(k, rng)
        if n in EXIST: collisions += 1; continue
        s.add(n)
    samples[k] = sorted(s)
def total(k): t = NAME[k]; return len(t['a']) * len(t['b']) * len(t['c'])
COMBOS = {k: total(k) for k in NAME if k != 'tan_du_mon_phai'}
nicks = [f'{a} {b}' for a, b in [(rng.choice(NICK_A), rng.choice(NICK_B)) for _ in range(6)]]
ban_name = lambda k, taken: next(n for n in iter(lambda: gen(k, rng), None) if n not in taken and n not in EXIST)
# ---------------- QUY TẮC THĂNG CẤP ----------------
st = {}
for t in ['C1', 'C2', 'C3', 'C4']:
    q = [d['quan_so'] for d in T if d['tang'] == t and d['quan_so']]; n = [d['nac_thu_lanh'] for d in T if d['tang'] == t and d['nac_thu_lanh']]
    st[t] = {'quan_so': [min(q), int(statistics.median(q)), max(q)], 'nac': [min(n), max(n)], 'so_the_luc': len(q)}
UP = [{'tu': 'C5', 'len': 'C4', 'quan_so_toi_thieu': 20, 'nac_thu_linh_toi_thieu': 5, 'nut_kiem_soat_toi_thieu': 1, 'thanh_tich': 'giữ ≥ 1 năm, thắng ≥ 3 lần đụng độ, không bị diệt', 'chi_phi': 'có tiền/địa bàn ổn định', 'xac_suat_moi_nam': 0.15},
      {'tu': 'C4', 'len': 'C3', 'quan_so_toi_thieu': 120, 'nac_thu_linh_toi_thieu': 9, 'nut_kiem_soat_toi_thieu': 1, 'thanh_tich': 'giữ ≥ 3 năm, có 3 cấp 3 (trưởng lão) đạt nấc ≥ 8, có công pháp riêng hoặc truyền thừa', 'chi_phi': 'quỹ ≥ ngưỡng, có cơ sở (sơn môn, trại, lò, quán)', 'xac_suat_moi_nam': 0.04},
      {'tu': 'C3', 'len': 'C2', 'quan_so_toi_thieu': 1500, 'nac_thu_linh_toi_thieu': 13, 'nut_kiem_soat_toi_thieu': 2, 'thanh_tich': 'giữ ≥ 8 năm, thủ lĩnh nấc ≥ 13, có ≥ 1 chi nhánh ngoài nút nhà', 'chi_phi': 'ngân quỹ lớn, có đồng minh C2/C1', 'xac_suat_moi_nam': 0.01, 'ghi_chu': 'rất hiếm; nên mở như sự kiện lớn, không tự động'},
      {'tu': 'C2', 'len': 'C1', 'quan_so_toi_thieu': 8000, 'nac_thu_linh_toi_thieu': 17, 'nut_kiem_soat_toi_thieu': 3, 'thanh_tich': 'xuyên quốc: có mặt ở ≥ 2 nước', 'chi_phi': 'điều kiện đặc biệt (Đại Tông Sư, biến cố lớn)', 'xac_suat_moi_nam': 0.0, 'ghi_chu': 'chỉ qua sự kiện kịch bản, không tự động'}]
DOWN = [{'tu': 'C4', 'xuong': 'C5', 'khi': 'quân số < 12 hoặc mất cơ sở và thủ lĩnh'}, {'tu': 'C3', 'xuong': 'C4', 'khi': 'quân số < 60 hoặc thủ lĩnh chết không người kế thừa nấc ≥ 9'}, {'tu': 'C2', 'xuong': 'C3', 'khi': 'quân số < 800 hoặc mất ≥ 2 nút nhà'}]
SOAN = {'dieu_kien_chung': 'Người chơi hoặc thủ lĩnh một thế lực khác muốn thay thủ lĩnh một thế lực có sẵn (mọi tầng C0–C4).',
        'cach_thuc': [{'ten': 'Tỷ võ đoạt chức', 'hop_voi': ['kiem_dao_phai', 'dao_mon', 'khat_cai_bang', 'man_toc'], 'dieu_kien': 'thắng thủ lĩnh trong thách đấu; nấc ≥ nấc thủ lĩnh − 1; cấp 2–3 chấp nhận'},
                      {'ten': 'Ám sát, đảo chính', 'hop_voi': ['ma_giao_sat_thu', 'hai_tac_thuy_phi', 'tho_phi', 'sat_thu_mat_dao'], 'dieu_kien': 'hạ thủ lĩnh; ≥ 50% cấp 3–4 theo; cấp 2 bị khống chế'},
                      {'ten': 'Kế vị chính thống', 'hop_voi': ['hao_toc_khai_mo', 'thuong_tai_chinh', 'phat_mon'], 'dieu_kien': 'được thủ lĩnh chọn hoặc có quan hệ huyết thống/thầy trò; cần ≥ 2 trưởng lão ủng hộ'},
                      {'ten': 'Mua lại / cổ phần', 'hop_voi': ['thuong_tai_chinh', 'tieu_cuc', 'dan_duoc'], 'dieu_kien': 'trả ≥ giá trị thế lực; hội đồng đồng ý'},
                      {'ten': 'Chiêu an, nhập vào', 'hop_voi': ['tho_phi', 'linh_danh_thue', 'lang_nhan'], 'dieu_kien': 'thế lực yếu quy phục thế lực mạnh, thủ lĩnh cũ chuyển thành cấp 2–3'}],
        'hau_qua': ['thế lực cha/con phản ứng (cha_chua_duyet → quan hệ cha–con có thể đứt)', 'quan hệ theo luật mặc định tính lại theo khối của thủ lĩnh mới', 'thủ lĩnh cũ nếu còn sống: mối thù hoặc quy phục', 'thế lực cùng khối: hảo cảm đổi theo "chính thống" (soán đoạt thì giảm, kế vị chính thống thì tăng)', 'người chơi mất tự do nếu giữ chức: phải gánh nhiệm vụ thủ lĩnh'],
        'gioi_han': 'người chơi chỉ soán thế lực có nấc thủ lĩnh ≤ nấc người chơi + 2 (tham khảo); C0/C1 chỉ qua kịch bản hoặc điều kiện rất cao'}
THEO = {'thang': 'hảo cảm −100…100 (đã có trong engine); ngưỡng "quen biết" 25', 'gia_nhap_khi': 'hảo cảm ≥ 25 với người chơi (hoặc thủ lĩnh băng nhận người chơi làm thủ lĩnh)', 'o_lai_khi': 'hảo cảm ≥ 0 và không bị bỏ đói/bỏ rơi quá lâu',
        'roi_di_khi': 'hảo cảm < 0 (mỗi tuần kiểm tra); ở mức −1…−24 là cảnh báo, rời đi sau 1–2 kỳ; < −25: rời ngay, có thể trở thành đối thủ', 'tac_nhan_giam_hao_cam': ['bỏ mặc khi bị truy nã', 'chia chiến lợi phẩm không công bằng', 'đưa vào trận nguy hiểm mà không cứu', 'trái đạo nghĩa của họ (tính cách)'], 'tac_nhan_tang': ['cứu mạng', 'chia sẻ chiến lợi phẩm', 'trả thù cho họ', 'cho chỗ nương thân'],
        'ghi_chu': 'Mỗi NPC có tính cách riêng nên ngưỡng rời đi chỉnh theo trung thành (tính cách); thủ lĩnh băng cũ có thể giữ nhóm nếu thắng thương lượng.'}
json.dump({'trang_thai': 'de_xuat_2026-11-19', 'so_lieu_tham_khao': True, 'su_kien': [dict(id=a, ten=b, nhom=c, kieu_bang=d, dieu_kien=e, tin_hieu=f, mo_ta=g, nguoi_choi_co_the=h, neu_bo_mac=i) for a, b, c, d, e, f, g, h, i in E]}, open(D + r'\su_kien_ca_co.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'de_xuat_2026-11-19', 'bo_ten': NAME, 'biet_hieu': {'a': NICK_A, 'b': NICK_B, 'dinh_dang': '{a} {b}'}, 'so_to_hop': COMBOS, 'mau_6_ten_moi_loai': samples, 'quy_tac': 'tên không trùng 99 thế lực cố định (kể cả tên cũ) và không trùng băng đang sống; tàn dư môn phái lấy tên môn phái gốc + "Tàn Dư"'}, open(D + r'\ten_the_luc_dong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'de_xuat_2026-11-19', 'so_lieu_tham_khao': True, 'thong_ke_hien_co': st, 'thang_cap': UP, 'ha_cap': DOWN, 'soan_ngoi': SOAN, 'dong_doi': THEO}, open(D + r'\the_luc_dong_quy_tac.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---------------- tài liệu ----------------
L = ['# Thế lực động (tầng 5): sự kiện cái cớ, bộ sinh tên, thăng cấp, soán ngôi, đồng đội', '', 'Bổ sung cho `09-the-luc-dong.md`. Sinh bởi `tools/anh/t140_the_luc_dong_data.py`. **Đề xuất, cần test; số liệu tham khảo.** Dữ liệu: `du_lieu/su_kien_ca_co.json`, `ten_the_luc_dong.json`, `the_luc_dong_quy_tac.json`.', '',
     f'## 1. Sự kiện cái cớ ({len(E)} sự kiện)', '', 'Mỗi sự kiện là một storylet: có điều kiện kích hoạt, **tín hiệu báo trước** (để nguy hiểm công bằng), lựa chọn của người chơi, và hệ quả nếu bỏ mặc. Nhóm: kinh tế, chính trị, chiến sự, tự nhiên, cá nhân.', '',
     '| Mã | Sự kiện | Nhóm | Kiểu băng | Điều kiện | Tín hiệu báo trước | Nếu bỏ mặc |', '|---|---|---|---|---|---|---|']
for a, b, c, d, e, f, g, h, i in E: L.append(f"| {a} | {b} | {c} | {', '.join(d)} | {e} | {f} | {i} |")
L += ['', 'Chi tiết mô tả và các lựa chọn của người chơi: trong `su_kien_ca_co.json`. Hai sự kiện đặc biệt:', '', '- **SK-17 Khởi nghĩa nông dân:** chỉ kích hoạt khi SK-01 và SK-02 xảy ra liên tiếp ở ≥ 2 nút kề; cho phép nhiều băng nhỏ gộp thành một băng lớn tạm thời.', '- **SK-24 Người chơi bị chèn ép:** mở khung *băng của người chơi* (mục 4).', '',
      '## 2. Bộ sinh tên', '', 'Tên = ghép thành phần theo định dạng của từng kiểu băng, **không trùng 99 thế lực cố định** (kể cả tên cũ) và không trùng băng đang sống. Biệt hiệu thủ lĩnh = {tiền tố} + {con vật/vũ khí}.', '', '| Kiểu | Số tổ hợp | Mẫu |', '|---|---|---|']
for k, ss in samples.items(): L.append(f"| {k} | {COMBOS[k]} | {'; '.join(ss[:6])} |")
L += ['| tan_du_mon_phai | = số thế lực bị diệt | "Tàn Dư " + tên phái gốc |', '', f'Biệt hiệu thủ lĩnh (mẫu): {", ".join(nicks)}. Số tổ hợp từ 140 (lãng nhân) đến 1.155 (thổ phỉ): đủ cho trần 25–40 băng cùng lúc. Một vài tổ hợp nghe gượng (ví dụ "Bạch Bến Thủy Trại"), nên cần lọc tay bảng thành phần khi duyệt.', '',
      '## 3. Thăng cấp / hạ cấp (mọi tầng, tuỳ chọn)', '', 'Thống kê hiện có (từ dữ liệu 99 thế lực):', '', '| Tầng | Số thế lực | Quân số (min / trung vị / max) | Nấc thủ lĩnh |', '|---|---|---|---|']
for t in ['C1', 'C2', 'C3', 'C4']: L.append(f"| {t} | {st[t]['so_the_luc']} | {st[t]['quan_so'][0]} / {st[t]['quan_so'][1]} / {st[t]['quan_so'][2]} | {st[t]['nac'][0]}–{st[t]['nac'][1]} |")
L += ['', '**Điều kiện thăng (đề xuất):**', '', '| Từ → lên | Quân số tối thiểu | Nấc thủ lĩnh tối thiểu | Nút kiểm soát | Thành tích | Xác suất/năm khi đủ điều kiện |', '|---|---|---|---|---|---|']
for u in UP: L.append(f"| {u['tu']} → {u['len']} | {u['quan_so_toi_thieu']} | {u['nac_thu_linh_toi_thieu']} | {u['nut_kiem_soat_toi_thieu']} | {u['thanh_tich']}{' ('+u['ghi_chu']+')' if u.get('ghi_chu') else ''} | {u['xac_suat_moi_nam']} |")
L += ['', '**Điều kiện hạ:** ' + '; '.join(f"{d['tu']}→{d['xuong']} khi {d['khi']}" for d in DOWN) + '.', '', 'Chú ý: hai bậc cao (C3→C2, C2→C1) **rất hiếm** và nên là sự kiện lớn, không phải tự động; thăng C5→C4 và C4→C3 có thể tự động. Khi thăng, thế lực nhận mẫu chức vụ của tầng mới (`08-chuc-vu.md`), mở thêm vị trí cho NPC.', '',
      '## 4. Băng của người chơi và soán ngôi', '', '**Lập băng:** khi SK-24 hoặc khi người chơi chủ động đủ điều kiện (≥ 3 NPC theo, có chỗ đứng). Người chơi là thủ lĩnh (cấp 1) của một thế lực tầng 5 và chịu hậu quả giống băng NPC.', '',
      '**Đồng đội theo hay rời:**', '', f"- Gia nhập khi hảo cảm ≥ 25 (ngưỡng \"quen biết\" của engine, thang −100…100).", '- Ở lại khi hảo cảm ≥ 0.', '- Rời đi khi hảo cảm < 0 (kiểm tra mỗi tuần): −1…−24 cảnh báo, rời sau 1–2 kỳ; < −25 rời ngay, có thể thành đối thủ.', '- Tăng hảo cảm: cứu mạng, chia chiến lợi phẩm, trả thù cho họ, cho chỗ nương thân. Giảm: bỏ mặc khi bị truy nã, chia không công bằng, đưa vào trận nguy hiểm mà không cứu, trái đạo nghĩa của họ.', '',
      '**Soán ngôi:** người chơi hoặc thủ lĩnh khác có thể thay thủ lĩnh một thế lực có sẵn (mọi tầng) nếu đủ khả năng. Năm cách, mỗi cách hợp với một số lĩnh vực:', '', '| Cách | Hợp với | Điều kiện |', '|---|---|---|']
for c in SOAN['cach_thuc']: L.append(f"| {c['ten']} | {', '.join(c['hop_voi'])} | {c['dieu_kien']} |")
L += ['', 'Hậu quả: ' + '; '.join(SOAN['hau_qua']) + '.', '', f"Giới hạn: {SOAN['gioi_han']}.", '', '## 5. Việc còn lại', '', '- **Bản demo** để đo số lượng (trần 25–40) và cảm giác sinh/diệt băng (bạn đã nêu cần demo).', '- Soạn chi tiết lời văn và hệ quả từng sự kiện (hiện mới ở mức khung).', '- Rà tay danh sách "điểm hở" của bản đồ trước khi gắn sự kiện theo vùng.', '- Quyết giá trị `xac_suat_moi_nam` sau khi chạy mô phỏng.', '']
open(G + r'\10-su-kien-ca-co-va-ten.md', 'w', encoding='utf-8').write('\n'.join(L))
print('sk', len(E), 'collisions', collections.Counter({'x': collisions}), COMBOS)
