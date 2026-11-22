"""Áp GỘP ROLE (t122 MERGE) vào: registry/outfit_style_tag, kế hoạch (ke-hoach-trang-phuc.json + md), ảnh đã vẽ (đổi tên file/mã) và DB (details). Chạy 1 lần.
Ô cũ -> ô mới trùng khoá (role mới, tuổi, giới, pose) thì GIỮ ảnh đổi tên (ưu tiên role không bị gộp); trùng khoá thứ hai thì bỏ; ô mới chưa có ảnh -> in ra danh sách cần vẽ (outfit_lib/can-ve-them.json).
Sao lưu trước: backup/gop_role_2026-11-19/ (kế hoạch cũ + dump details)."""
import os, sys, json, shutil, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg, t47_hair_db as DB
import t122_outfit_plan as P
import t123_outfit_draw as X
D = os.path.dirname(os.path.abspath(__file__)); OL = D + '/outfit_lib'; BK = D + '/../../backup/gop_role_2026-11-19'
def mv(a, b):
    if os.path.exists(a):
        os.makedirs(os.path.dirname(b), exist_ok=True); shutil.move(a, b)
def main():
    os.makedirs(BK, exist_ok=True); shutil.copy(OL + '/ke-hoach-truoc-gop.json', BK + '/ke-hoach-truoc-gop.json')
    with open(BK + '/details_outfit.sql', 'wb') as f: f.write(subprocess.check_output(['docker', 'exec', 'thanhha-pg', 'pg_dump', '-U', 'thanhha', '-d', 'thanhha_art', '-t', 'details', '-t', 'image_assets', '-t', 'outfit_style_tag', '-t', 'registry']))
    old = json.load(open(OL + '/ke-hoach-truoc-gop.json', encoding='utf-8')); newc = P.cells(); M = P.MERGE
    R, lab = X.styles(); ST = X.all_styles()
    for c in old: c['style'] = X.garment(c['role'], c['age'], c['gender'], R, ST)[0]      # kiểu áo đã dùng khi vẽ (trước khi gộp tag)
    key = lambda r, a, g, p: (r, a, g, p)
    newkeys = {key(c['role'], c['age'], c['gender'], c['pose']): c for c in newc}; claimed = {}
    for c in sorted(old, key=lambda c: c['role'] in M):          # ưu tiên role không bị gộp
        k = key(M.get(c['role'], c['role']), c['age'], c['gender'], c['pose'])
        if k in newkeys and k not in claimed: claimed[k] = c
    with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
        for o, n in M.items():
            cur.execute("UPDATE outfit_style_tag SET code=%s WHERE kind='role' AND code=%s", (n, o)); cur.execute("DELETE FROM registry WHERE kind='role' AND code=%s", (o,))
        for code, (l, g, ages) in P.SPEC.items(): cur.execute("UPDATE registry SET label=%s WHERE kind='role' AND code=%s", (l, code))
        cur.execute("SELECT code, style FROM outfit_style_tag WHERE kind='role'"); R2 = {}
        for c_, s in cur.fetchall(): R2.setdefault(c_, []).append(s)
        used = {}
        for k, o in claimed.items(): used.setdefault(k[:3], set()).add(o['style'])
        lab2 = {c_: v[0] for c_, v in P.SPEC.items()}
        # xử lý ảnh
        keep = {o['file'] for o in claimed.values()}; moved = dropped = 0
        for o in old:
            if o['file'] in keep: continue
            for f in (f"{OL}/draw/{o['file']}.png", f"{OL}/cut/{o['file']}.webp", f"{OL}/cut/{o['file']}_skin.webp", f"{OL}/cut/{o['file']}.json"):
                if os.path.exists(f): os.remove(f)
            shutil.rmtree(f"{OL}/detail/{o['file']}", ignore_errors=True)
            cur.execute("DELETE FROM details WHERE face_location_type='outfit' AND props->>'source'=%s", (f"outfit_lib/cut/{o['file']}.webp",)); dropped += 1
        todo = []
        for k, n in newkeys.items():
            o = claimed.get(k)
            if o:
                n['style'] = o['style']
                if o['file'] != n['file']:
                    for ext in ('.png',): mv(f"{OL}/draw/{o['file']}{ext}", f"{OL}/draw/{n['file']}{ext}")
                    for suf in ('.webp', '_skin.webp', '.json'): mv(f"{OL}/cut/{o['file']}{suf}", f"{OL}/cut/{n['file']}{suf}")
                    mv(f"{OL}/detail/{o['file']}", f"{OL}/detail/{n['file']}")
                    srcn = f"outfit_lib/cut/{n['file']}.webp"; reln = f"outfit_lib/detail/{n['file']}/core.webp"; relo = f"outfit_lib/detail/{o['file']}/core.webp"
                    cur.execute("UPDATE image_assets SET path=%s WHERE path=%s", (reln, relo))
                    nm = f"{lab2[n['role']]} / {P.AGE[n['age']].lower()} {'nam' if n['gender'] == 'nam' else 'nữ'} / {n['pose']}  ·  #{n['file']}"
                    cur.execute("""UPDATE details SET name=%s, props = props || %s::jsonb WHERE face_location_type='outfit' AND props->>'source'=%s""",
                                (nm, json.dumps({'source': srcn, 'style': f"{n['role']}__{n['age']}__{n['gender']}"}), f"outfit_lib/cut/{o['file']}.webp")); moved += 1
                cur.execute("UPDATE details SET props = jsonb_set(props, '{tags,role}', to_jsonb(%s::text)) WHERE face_location_type='outfit' AND props->>'source'=%s", (n['role'], f"outfit_lib/cut/{n['file']}.webp"))
            else:
                cands = [s for s in R2.get(n['role'], []) if s in ST]
                comp = X.garment(n['role'], n['age'], n['gender'], {n['role']: cands}, ST)[0]            # kiểu ưu tiên theo giới/tuổi
                ordered = sorted(cands, key=lambda s: (n['gender'] not in ST[s].get('gioi', ['nam', 'nu']), s != comp))
                free = [s for s in ordered if s not in used.get(k[:3], set())]; n['style'] = (free or ordered)[0]; used.setdefault(k[:3], set()).add(n['style']); todo.append(n['file'])
        con.commit()
    # tags: bỏ khoá tags=null do UPDATE merge ở trên (jsonb null) -> khôi phục từ DB không cần; kiểm lại ở dưới
    json.dump(newc, open(OL + '/ke-hoach-trang-phuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); json.dump(todo, open(OL + '/can-ve-them.json', 'w'), indent=1)
    P.main()
    json.dump(newc, open(OL + '/ke-hoach-trang-phuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)        # P.main ghi đè không có 'style'
    print('role', len(P.SPEC), '| ô mới', len(newc), '| đổi tên', moved, '| bỏ', dropped, '| cần vẽ thêm', len(todo))
main()
