"""KIỂU THẾ LỰC (faction_type) -> registry. Chạy lại được.
Mô hình: nhân vật có thế lực (registry kind='faction', parent = kiểu thế lực) + thân phận (kind='role') + giới/tuổi/dạng.
  kiểu thế lực -> bảng màu mặc định (props.palette: main/accent/sash); thế lực cụ thể có thể ghi đè (props.palette).
  kiểu trang phục (outfit_style) gắn tag kind='faction_type' (một hay nhiều) + kind='role' (thân phận).
  pick(faction, role, gioi) -> danh sách kiểu phù hợp (ưu tiên đúng thân phận), kèm số ảnh đã vẽ theo giới/tuổi.
Thêm thế lực mới: INSERT registry(kind='faction', code, label, parent=<kiểu thế lực>, props={'palette':{...}}) rồi dùng pick().
Chạy: PYTHONIOENCODING=utf-8 python t104_faction_type.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
import t47_hair_db as DB
# kiểu thế lực: mã -> (nhãn, palette main/accent/sash)
TYPES = {
 'quan_phu': ('Quan phủ', {'main': '#8c2f2f', 'accent': '#1f3b6e', 'sash': '#6b4a2b'}),
 'quan_doi': ('Quân đội', {'main': '#7a2a2a', 'accent': '#3a3a3a', 'sash': '#6b4a2b'}),
 'hoang_toc': ('Hoàng tộc / cung đình', {'main': '#c9a227', 'accent': '#8c2f2f', 'sash': '#e8d9a0'}),
 'mon_phai': ('Môn phái / võ quán chính phái', {'main': '#3b5b8c', 'accent': '#e8e4d8', 'sash': '#6b6b6b'}),
 'ta_phai': ('Tà phái / ma giáo', {'main': '#1d1d1d', 'accent': '#9c1f1f', 'sash': '#9c1f1f'}),
 'ton_giao': ('Tôn giáo (chùa, đạo quán)', {'main': '#8a8a8a', 'accent': '#d19b2a', 'sash': '#6b6b6b'}),
 'tieu_cuc': ('Tiêu cục / thương đội', {'main': '#1f3b6e', 'accent': '#2a8c8c', 'sash': '#2a8c8c'}),
 'bang_hoi': ('Bang hội', {'main': '#2d4a3a', 'accent': '#2a8c8c', 'sash': '#2a8c8c'}),
 'luc_lam': ('Lục lâm / hắc đạo', {'main': '#4a3626', 'accent': '#6b6b6b', 'sash': '#7a2a2a'}),
 'cai_bang': ('Cái Bang / khất cái', {'main': '#8a6a3a', 'accent': '#a05a2a', 'sash': '#6b4a2b'}),
 'y_duoc': ('Y dược', {'main': '#e8e4d8', 'accent': '#3a6b4a', 'sash': '#6b4a2b'}),
 'thuong_gia': ('Thương gia / phú hộ / thế gia', {'main': '#6b4a2b', 'accent': '#c9a227', 'sash': '#8c2f2f'}),
 'nghe_thu_cong': ('Nghề thủ công', {'main': '#5a4a3a', 'accent': '#8a5a2a', 'sash': '#6b4a2b'}),
 'dan_gian': ('Dân gian / chợ búa', {'main': '#7a8a9a', 'accent': '#b5a58a', 'sash': '#8a7a5a'}),
 'nghe_si': ('Nghệ sĩ / lầu xanh', {'main': '#a04a5a', 'accent': '#c9a227', 'sash': '#6b3fa0'}),
 'ngoai_toc': ('Ngoại tộc / biên cương', {'main': '#3b4a7a', 'accent': '#c9a227', 'sash': '#9c2b2b'}),
 'an_si': ('Ẩn sĩ / kỳ nhân', {'main': '#6b6b4a', 'accent': '#8a7a5a', 'sash': '#6b6b6b'}),
 'ban_cung': ('Bần cùng / tù / lưu dân', {'main': '#7a7468', 'accent': '#5a5448', 'sash': '#6b6458'}),
}
GAME_FAC = {'nha': 'quan_phu', 'binh': 'quan_doi', 'vo': 'mon_phai', 'y': 'y_duoc', 'trieu': 'thuong_gia', 'tlh': 'bang_hoi', 'cai': 'cai_bang', 'thuong': 'tieu_cuc', 'tho': 'nghe_thu_cong', 'cho': 'dan_gian', 'trai': 'luc_lam'}
# tag cũ -> kiểu thế lực (the_luc trước, rồi than_phan); một kiểu trang phục có thể thuộc nhiều kiểu thế lực
FROM_LUC = {'thieu_lam': 'mon_phai', 'vo_dang': 'mon_phai', 'nga_mi': 'mon_phai', 'ma_giao': 'ta_phai', 'cai_bang': 'cai_bang', 'tieu_cuc': 'tieu_cuc', 'bang_hoi': 'bang_hoi', 'tho_phi': 'luc_lam', 'thuy_tac': 'luc_lam', 'buon_lau': 'luc_lam', 'tay_sai': 'luc_lam',
            'trieu_dinh': 'quan_phu', 'quan_doi': 'quan_doi', 'hoang_toc': 'hoang_toc', 'cung_dinh': 'hoang_toc', 'ngoai_toc': 'ngoai_toc', 'y_gia': 'y_duoc', 'doc_gia': 'y_duoc', 'dao_gia': 'ton_giao', 'phat_gia': 'ton_giao', 'ban_cung': 'ban_cung', 'an_si': 'an_si'}
FROM_ROLE = {'thuong_nhan': 'thuong_gia', 'quy_toc': 'thuong_gia', 'phu_ho': 'thuong_gia', 'tru_cot': 'thuong_gia', 'chu_quan': 'thuong_gia', 'tho_thu_cong': 'nghe_thu_cong', 'hoc_do': 'nghe_thu_cong', 'hoc_viec': 'nghe_thu_cong',
             'dan_thuong': 'dan_gian', 'tieu_nhi': 'dan_gian', 'ngu_dan': 'dan_gian', 'nha_hoan': 'dan_gian', 'phu': 'dan_gian', 'tieu_dong': 'dan_gian', 'dan_nu': 'dan_gian', 'hoc_tro': 'dan_gian', 'thu_sinh': 'dan_gian',
             'khat_cai': 'cai_bang', 'ca_nu': 'nghe_si', 'vu_nu': 'nghe_si', 'mi_nu': 'nghe_si', 'yeu_nu': 'ta_phai', 'sat_thu': 'ta_phai', 'giao_do': 'ta_phai', 'ho_phap': 'ta_phai',
             'hiep_khach': 'mon_phai', 'vo_nhan': 'mon_phai', 'do_de': 'mon_phai', 'vo_tang': 'mon_phai', 'vo_si': 'mon_phai', 'thieu_hiep': 'mon_phai', 'dao_si': 'ton_giao', 'ni_co': 'ton_giao', 'tieu_tang': 'ton_giao', 'dao_dong': 'ton_giao',
             'y_su': 'y_duoc', 'thay_lang': 'y_duoc', 'doc_nu': 'y_duoc', 'doc_su': 'y_duoc', 'bo_khoai': 'quan_phu', 'quan_lai': 'quan_phu', 'binh_linh': 'quan_doi', 'son_tac': 'luc_lam', 'tieu_su': 'tieu_cuc', 'cung_nu': 'hoang_toc', 'tieu_thu': 'thuong_gia',
             'tho_moc': 'nghe_thu_cong', 'tho_may': 'nghe_thu_cong', 'tho_gom': 'nghe_thu_cong', 'nong_dan': 'dan_gian', 'tho_san': 'dan_gian', 'hang_rong': 'dan_gian', 'thay_do': 'dan_gian', 'nha_dich': 'quan_phu', 'dau_bep': 'dan_gian', 'thu_lai': 'quan_phu', 'thay_boi': 'an_si', 'ky_nhan': 'an_si', 'hoa_thuong': 'ton_giao', 'tu_nhan': 'ban_cung', 'luu_dan': 'ban_cung', 'nguoi_benh': 'ban_cung'}


# màu riêng của thế lực game (ghi đè màu theo kiểu); thế lực không có ở đây dùng màu của kiểu
FAC_PAL = {'tlh': {'main': '#1f6b3a', 'accent': '#2a8c8c', 'sash': '#2a8c8c'}, 'trai': {'main': '#2b2b2b', 'accent': '#7a2a2a', 'sash': '#7a2a2a'}, 'thuong': {'main': '#1f3b6e', 'accent': '#c9a227', 'sash': '#c9a227'},
           'vo': {'main': '#5a5a5a', 'accent': '#8c2f2f', 'sash': '#8c2f2f'}, 'y': {'main': '#e8e4d8', 'accent': '#3a6b4a', 'sash': '#3a6b4a'}, 'trieu': {'main': '#8c5a2a', 'accent': '#c9a227', 'sash': '#c9a227'}, 'nha': {'main': '#8c2f2f', 'accent': '#1f3b6e', 'sash': '#6b4a2b'}, 'binh': {'main': '#7a2a2a', 'accent': '#3a3a3a', 'sash': '#3a3a3a'}}


def reg(cur, kind, code, label, parent=None, props=None):
    cur.execute("INSERT INTO registry (kind,code,label,parent,props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT (kind,code) DO UPDATE SET label=EXCLUDED.label, parent=EXCLUDED.parent, props=registry.props || EXCLUDED.props", (kind, code, label, parent, json.dumps(props or {})))


def pick(cur, faction, role=None, gioi=None, tuoi=None):
    """Kiểu trang phục hợp (thế lực, thân phận, giới, tuổi/dạng): [(style, label, score, số ảnh khớp)].
    tuoi: None (người lớn thường) hoặc thieu_nien | lao | tre_em | beo | gay | truong_thanh... -> chỉ trả kiểu có ảnh đã nạp đúng tuổi/dạng (và giới nếu có)."""
    cur.execute("SELECT parent FROM registry WHERE kind='faction' AND code=%s", (faction,)); r = cur.fetchone(); ft = r[0] if r else None
    cond = "d.face_location_type='outfit' AND d.props->>'style'=s.code AND (%s::text IS NULL OR d.props->'tags'->>'gioi'=%s::text) AND (%s::text IS NULL OR d.props->'tags'->>'tuoi'=%s::text)"
    cur.execute(f"""SELECT s.code, s.label, (CASE WHEN %s::text IS NOT NULL AND EXISTS (SELECT 1 FROM outfit_style_tag t WHERE t.style=s.code AND t.kind='role' AND t.code=%s) THEN 2 ELSE 0 END) AS sc,
                   (SELECT count(*) FROM details d WHERE {cond}) AS n
                   FROM outfit_style s WHERE EXISTS (SELECT 1 FROM outfit_style_tag t WHERE t.style=s.code AND t.kind='faction_type' AND t.code=%s) AND (%s::text IS NULL OR %s::text = ANY(s.gioi))
                   AND (%s::text IS NULL OR (SELECT count(*) FROM details d WHERE {cond}) > 0) ORDER BY sc DESC, n DESC, s.code""",
                (role, role, gioi, gioi, tuoi, tuoi, ft, gioi, gioi, tuoi, gioi, gioi, tuoi, tuoi))
    return ft, cur.fetchall()


def palette(cur, faction):
    """Bảng màu của thế lực: màu riêng của thế lực (props.palette) ghi đè màu mặc định của kiểu thế lực."""
    cur.execute("SELECT f.props->'palette', t.props->'palette' FROM registry f LEFT JOIN registry t ON t.kind='faction_type' AND t.code=f.parent WHERE f.kind='faction' AND f.code=%s", (faction,)); r = cur.fetchone()
    return {**((r[1] if r else None) or {}), **((r[0] if r else None) or {})}


def main():
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for c, (lb, pal) in TYPES.items(): reg(cur, 'faction_type', c, lb, None, {'palette': pal})
        for f, t in GAME_FAC.items(): cur.execute("UPDATE registry SET parent=%s WHERE kind='faction' AND code=%s", (t, f))
        for f, pal in FAC_PAL.items(): cur.execute("UPDATE registry SET props = props || %s WHERE kind='faction' AND code=%s", (json.dumps({'palette': pal}), f))
        reg(cur, 'faction', 'hoang_toc_a', 'Hoàng tộc A (ví dụ)', 'hoang_toc', {'example': True})
        cur.execute("DROP TABLE IF EXISTS faction_link"); cur.execute("DELETE FROM registry WHERE kind='outfit_faction'") if False else None
        cur.execute("DELETE FROM outfit_style_tag WHERE kind='faction_type'")
        cur.execute("SELECT code, branch FROM outfit_style"); styles = cur.fetchall(); n = 0
        for sc, br in styles:
            cur.execute("SELECT kind, code FROM outfit_style_tag WHERE style=%s", (sc,)); tags = cur.fetchall(); ts = set()
            for k, c in tags:
                if k == 'outfit_faction' and c in FROM_LUC: ts.add(FROM_LUC[c])
            if not ts:
                for k, c in tags:
                    if k == 'role' and c in FROM_ROLE: ts.add(FROM_ROLE[c])
            if not ts: ts.add('dan_gian')
            for t in ts: cur.execute("INSERT INTO outfit_style_tag (style,kind,code) VALUES (%s,'faction_type',%s) ON CONFLICT DO NOTHING", (sc, t)); n += 1
        cur.execute("SELECT t.code, count(*) FROM outfit_style_tag t WHERE kind='faction_type' GROUP BY 1 ORDER BY 2 DESC"); print('kiểu trang phục theo kiểu thế lực:', cur.fetchall())
        for fac, role, g in [('hoang_toc_a', 'cung_nu', 'nu'), ('trai', 'son_tac', 'nam'), ('tlh', None, 'nam'), ('vo', 'do_de', 'nam')]:
            ft, rows = pick(cur, fac, role, g); print(f'\n{fac} ({ft}) / {role} / {g}:', [(r[0], r[2], r[3]) for r in rows[:6]])


if __name__ == '__main__':
    main()
