"""Bảng đăng ký (registry) khoá dùng chung giữa game và công cụ ảnh -> DB thanhha_art. Chạy lại được (upsert).
Bảng:
  registry(kind, code, label, parent, props)     — mọi khoá có nhãn: faction (thế lực game), trait (tính cách game), outfit_faction (thế lực của trang phục), role (thân phận),
                                                   wealth, vibe (phong), build (dáng), exposure, age, gender, body (dạng người), branch (nhánh trang phục)
  faction_link(game_faction, outfit_faction)      — thế lực trong game -> thế lực trang phục (một thế lực game có thể ứng nhiều kiểu thế lực trang phục)
  outfit_style(code, label, branch, gioi, prompt_en, props) + outfit_style_tag(style, kind, code) — mỗi kiểu trang phục và các khoá của nó (link tới registry)
Thêm thế lực/tính cách/style mới: INSERT vào registry / outfit_style (hoặc sửa mảng trong script này). Ghép nhân vật: NPC chỉ cần fac + traits + body + age + gender -> truy vấn outfit_style_tag.
Nguồn game: game/data.js (factions, traitNames). Chạy: PYTHONIOENCODING=utf-8 python t102_registry.py"""
import os, sys, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
import t47_hair_db as DB
D = os.path.dirname(os.path.abspath(__file__)); L = D + '/outfit_lib'; DATA = os.path.abspath(D + '/../../game/data.js')
KIND = {'than_phan': 'role', 'gia': 'wealth', 'phong': 'vibe', 'the_luc': 'outfit_faction', 'dang': 'build', 'do_che': 'exposure', 'tuoi': 'age', 'dang_nguoi': 'body'}
LINK = {}    # đã thay bằng kiểu thế lực: xem t104_faction_type.py (registry.parent của thế lực = kiểu thế lực)
SQL = """
CREATE TABLE IF NOT EXISTS registry (kind text NOT NULL, code text NOT NULL, label text NOT NULL, parent text, props jsonb NOT NULL DEFAULT '{}', PRIMARY KEY (kind, code));
CREATE TABLE IF NOT EXISTS outfit_style (code text PRIMARY KEY, label text NOT NULL, branch text, gioi text[], prompt_en text, props jsonb NOT NULL DEFAULT '{}');
CREATE TABLE IF NOT EXISTS outfit_style_tag (style text NOT NULL REFERENCES outfit_style(code) ON DELETE CASCADE, kind text NOT NULL, code text NOT NULL, PRIMARY KEY (style, kind, code), FOREIGN KEY (kind, code) REFERENCES registry(kind, code));
"""


def reg(cur, kind, code, label=None, parent=None, props=None):
    cur.execute("INSERT INTO registry (kind,code,label,parent,props) VALUES (%s,%s,%s,%s,%s) ON CONFLICT (kind,code) DO UPDATE SET label=CASE WHEN registry.props->>'auto'='true' THEN EXCLUDED.label ELSE registry.label END, props=registry.props || EXCLUDED.props",
                (kind, code, label or code, parent, json.dumps(props or {'auto': True})))


def main():
    src = open(DATA, encoding='utf-8').read()
    facs = re.findall(r"\{ id: '(\w+)', name: '([^']+)', align: '([^']*)', desc: '([^']*)' \}", src[src.index('factions: ['):src.index('BƯỚC 2/3')])
    tn = src[src.index('traitNames: {'):src.index('traitDesc:')]; traits = re.findall(r"(\w+): '([^']+)'", tn)
    n_styles = 0
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute(SQL)
        for i, nm, al, ds in facs: reg(cur, 'faction', i, nm, None, {'align': al, 'desc': ds, 'source': 'game/data.js'})
        for c, lb in traits: reg(cur, 'trait', c, lb, None, {'source': 'game/data.js'})
        for g in ('nam', 'nu'): reg(cur, 'gender', g, {'nam': 'Nam', 'nu': 'Nữ'}[g], None, {})
        for c, lb in [('thieu_nien', 'Thanh niên trẻ (18+)'), ('thieu_nu', 'Thanh niên trẻ (18+)'), ('thanh_nien', 'Thanh niên'), ('truong_thanh', 'Trưởng thành'), ('lao', 'Già'), ('tre_em', 'Trẻ em'), ('beo', 'Béo'), ('gay', 'Gầy yếu')]: reg(cur, 'age', c, lb, None, {})
        files = ['trang-phuc-cay.json', 'mau26.json', 'mau_nu_goi_cam.json', 'mau_nam_luc_luong.json', 'mau_thieu_nien.json', 'mau_the_luc.json', 'mau_dang_nguoi.json', 'mau_bo_sung.json']
        styles = []
        for f in files:
            d = json.load(open(f'{L}/{f}', encoding='utf-8')); styles += d['kieu'] if isinstance(d, dict) else d
        for k in styles:
            reg(cur, 'branch', k['nhanh'], k['nhanh'])
            cur.execute("INSERT INTO outfit_style (code,label,branch,gioi,prompt_en,props) VALUES (%s,%s,%s,%s,%s,%s) ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label, branch=EXCLUDED.branch, gioi=EXCLUDED.gioi, prompt_en=EXCLUDED.prompt_en",
                        (k['id'], k['ten'], k['nhanh'], k.get('gioi'), k['prompt_en'], json.dumps({'poses': k.get('poses', [])})))
            for tk, tv in (k.get('tags') or {}).items():
                kind = KIND.get(tk)
                if not kind: continue
                reg(cur, kind, tv); cur.execute("INSERT INTO outfit_style_tag (style,kind,code) VALUES (%s,%s,%s) ON CONFLICT DO NOTHING", (k['id'], kind, tv))
            if k.get('dang'): reg(cur, 'body', k['dang']); cur.execute("INSERT INTO outfit_style_tag (style,kind,code) VALUES (%s,'body',%s) ON CONFLICT DO NOTHING", (k['id'], k['dang']))
            n_styles += 1
        for gf, ofs in LINK.items():
            for of in ofs: reg(cur, 'outfit_faction', of); cur.execute("INSERT INTO faction_link (game_faction,outfit_faction) VALUES (%s,%s) ON CONFLICT DO NOTHING", (gf, of))
        cur.execute("SELECT kind, count(*) FROM registry GROUP BY 1 ORDER BY 1"); print(cur.fetchall())
        cur.execute("SELECT count(*) FROM outfit_style_tag"); print('style_tag', cur.fetchone(), 'styles', n_styles)


if __name__ == '__main__':
    main()
