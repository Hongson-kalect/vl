"""VẼ LẠI THƯ VIỆN TRANG PHỤC theo STYLE ĐẦU (nét mực đậm, dứt khoát) -> outfit_lib/styles_hs2 (ảnh vẽ) + cut_hs2 (đã cắt).
Dùng đúng danh sách kiểu/pose/prompt của t89_outfit_v3 (biến môi trường GIOI, TUOI, DANG như cũ); bỏ ảnh đã loại khi duyệt (EXCL, dup_drop) và không vẽ lại ảnh đã có.
  GIOI=nu python t121_outfit_hs.py            # người lớn nữ (trừ h01-h10)
  GIOI=nam TUOI=tn python t121_outfit_hs.py   # thiếu niên (chỉ h01-h10)
  DANG=lao GIOI=nu python t121_outfit_hs.py   # dạng người khác
Nạp DB: python t121_outfit_hs.py load (xoá outfit trong DB, chuyển outfit_lib/detail -> detail_style_cu)"""
import os, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t89_outfit_v3 as T
import t81_pose as P
import t93_outfit_db as X
from comfy import gen
D = T.D; GEN = D + '/outfit_lib/styles_hs2'; CUT = D + '/outfit_lib/cut_hs2'; os.makedirs(GEN, exist_ok=True); os.makedirs(CUT, exist_ok=True)
S_HEAD = ("\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush outlines, dry brush, flat pale skin colour, muted colours with grey ink wash shading, "
          "the entire background is one flat solid pure magenta (#ff00ff), nothing but the figure, no text, no calligraphy, no seal")
TEEN = {f'h{i:02d}' for i in range(1, 11)}
def todo():
    its = T.items()
    if not T.DANG: its = [(k, p) for k, p in its if (k['id'] in TEEN) == (T.TUOI == 'tn')]
    out = []; seen = set(); cover = set(json.load(open(D + '/outfit_lib/role_cover.json'))) if os.environ.get('ROLE') else None
    for k, p in its:
        if cover is not None:      # chế độ role: mỗi kiểu trong bộ phủ role chỉ 1 pose, 1 giới (nữ ưu tiên)
            if k['id'] not in cover or k['id'] in seen: continue
            g = k.get('gioi', ['nam', 'nu'])
            if T.GIOI == 'nam' and 'nu' in g: continue
        n = f'{k["id"]}__{p}__{T.SUF}'
        if n in X.EXCL: continue
        seen.add(k['id']); out.append((k, p, n))
    return out
def run():
    L = todo(); print(len(L), 'ảnh', T.SUF, flush=True)
    for k, p, n in L:
        f = f'{GEN}/{n}.png'
        if os.path.exists(f): continue
        gen(T.mk_prompt(k).replace('{P}', P.POSE[p]) + S_HEAD, 768, 1152, 9500 + len(k['id']) * 5 + len(p) * 3 + ord(k['id'][-1])).save(f); print('OK', n, flush=True)
    for k, p, n in L:
        if os.path.exists(f'{CUT}/{n}.png'): continue
        try: im, skm, info = T.process(f'{GEN}/{n}.png')
        except Exception as e: print('LỖI cắt', n, e, flush=True); continue
        im.save(f'{CUT}/{n}.png'); skm.save(f'{CUT}/{n}_skin.png'); json.dump(info, open(f'{CUT}/{n}.json', 'w'), indent=1)
    print('DONE', T.SUF, flush=True)
def load():
    import psycopg, t47_hair_db as DB
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("DELETE FROM details WHERE face_location_type='outfit'"); con.commit()
    old = D + '/outfit_lib/detail'
    if os.path.isdir(old) and not os.path.exists(D + '/outfit_lib/detail_style_cu'): os.rename(old, D + '/outfit_lib/detail_style_cu')
    X.CUT = CUT; X.main()
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        cur.execute("UPDATE details SET props = jsonb_set(props, '{source}', to_jsonb(replace(props->>'source', 'cut4', 'cut_hs2'))) WHERE face_location_type='outfit'")
        cur.execute("SELECT count(*) FROM details WHERE face_location_type='outfit'"); print('outfit trong DB:', cur.fetchone())
if __name__ == '__main__':
    load() if sys.argv[1:] == ['load'] else run()
