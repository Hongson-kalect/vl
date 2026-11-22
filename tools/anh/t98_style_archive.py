"""Tổng hợp mọi STYLE trang phục đã có -> outfit_lib/STYLE-TRANG-PHUC.json + STYLE-TRANG-PHUC.md (file lưu trữ).
Nguồn: trang-phuc-cay.json (kieu ds*), mau26.json, mau_nu_goi_cam.json, mau_nam_luc_luong.json + DB (details loại 'outfit': số ảnh nữ/nam theo kiểu + pose đã nạp).
Chạy: PYTHONIOENCODING=utf-8 python t98_style_archive.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
import t47_hair_db as DB
D = os.path.dirname(os.path.abspath(__file__)); L = D + '/outfit_lib'
SRC = [('trang-phuc-cay.json', lambda d: d['kieu']), ('mau26.json', lambda d: d), ('mau_nu_goi_cam.json', lambda d: d), ('mau_nam_luc_luong.json', lambda d: d), ('mau_thieu_nien.json', lambda d: d), ('mau_the_luc.json', lambda d: d), ('mau_dang_nguoi.json', lambda d: d), ('mau_bo_sung.json', lambda d: d)]


def main():
    styles = []
    for f, get in SRC:
        for k in get(json.load(open(f'{L}/{f}', encoding='utf-8'))): k['nguon'] = f; styles.append(k)
    got = {}                                                  # (kiểu, giới) -> [pose đã nạp]
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("SELECT props FROM details WHERE face_location_type='outfit'")
        for (pr,) in cur.fetchall():
            if pr.get('style'): got.setdefault((pr['style'], pr.get('tags', {}).get('gioi', 'nu')), []).append(pr.get('pose'))
    out = []
    for k in styles:
        nu, nam = sorted(got.get((k['id'], 'nu'), [])), sorted(got.get((k['id'], 'nam'), []))
        out.append({'id': k['id'], 'nhanh': k['nhanh'], 'ten': k['ten'], 'gioi_ve': k.get('gioi'), 'prompt_en': k['prompt_en'], 'tags': k.get('tags', {}), 'poses_ke_hoach': k.get('poses', []), 'da_nap_nu': nu, 'da_nap_nam': nam, 'nguon': k['nguon']})
    json.dump(out, open(f'{L}/STYLE-TRANG-PHUC.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    by = {}
    for s in out: by.setdefault(s['nhanh'], []).append(s)
    n_nu = sum(len(s['da_nap_nu']) for s in out); n_nam = sum(len(s['da_nap_nam']) for s in out)
    md = ['# Style trang phục đã có trong game', '', f'Sinh tự động bởi `t98_style_archive.py`. {len(out)} kiểu; trong DB: {n_nu} ảnh nữ + {n_nam} ảnh nam (trạng thái pending trừ khi ghi khác). Ảnh gốc ở `styles7/`, bản cắt ở `cut4/`.', '',
          'Thân phận/tag mỗi kiểu: `than_phan`, `gia` (giàu nghèo), `phong` (phong cách), có thể thêm `dang` (day_dan, luc_luong), `do_che` (it_vai). Khi nạp DB thêm `gioi`, `tuoi`, `nhanh`, `pose`.', '']
    for nh, ss in by.items():
        md += [f'## {nh}', '', '| Mã | Tên | Thân phận | Giàu | Phong | Dáng | Pose | Nữ | Nam |', '|---|---|---|---|---|---|---|---|---|']
        for s in ss:
            t = s['tags']; md.append(f"| {s['id']} | {s['ten']} | {t.get('than_phan', '')} | {t.get('gia', '')} | {t.get('phong', '')} | {t.get('dang', '')} | {', '.join(s['poses_ke_hoach'])} | {len(s['da_nap_nu'])} | {len(s['da_nap_nam'])} |")
        md.append('')
    md += ['## Prompt từng kiểu', ''] + [f"- **{s['id']}** {s['ten']}: {s['prompt_en']}" for s in out]
    open(f'{L}/STYLE-TRANG-PHUC.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n'); print(len(out), 'kiểu;', n_nu, 'nữ,', n_nam, 'nam')


if __name__ == '__main__':
    main()
