"""VẼ LẠI 14 TRANG PHỤC NỮ GẦY (bản cut4 cũ trông như thân nam) bằng style hiện tại của t123 (nét mực đậm, màu đầy).
Kiểu + tư thế giữ nguyên (7 kiểu x khoanh_tay/tay_buong), dáng: nữ rất gầy nhưng vẫn rõ nữ tính.
  python tools/anh/t180_redraw_nu_gay.py test        # 2 ô thử -> outfit_lib/draw_test/nu_gay_*.png
  python tools/anh/t180_redraw_nu_gay.py gen         # vẽ 14 ô x 3 seed -> outfit_lib/draw/<tên>__s<seed>.png (bỏ qua ô đã có)
  python tools/anh/t180_redraw_nu_gay.py pick        # chọn seed vai hẹp nhất -> outfit_lib/draw/<tên>.png + bảng out/nu_gay_pick.jpg
     (muốn chọn seed khác: chép tay draw/<tên>__s<seed>.png thành draw/<tên>.png rồi chạy apply)
  python tools/anh/t180_redraw_nu_gay.py apply       # cắt nền, ghi cut/<tên>.webp, detail/<tên>/core_r1.webp, cập nhật DB, da cổ, tỉ lệ
Ảnh cũ: outfit_lib/cut4/*__nu_gay.png (nguồn gốc, không bị xoá).
"""
import os, sys, json, zlib, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t123_outfit_draw as A
import t89_outfit_v3 as T
import t101_dang_nguoi as DG

FIG = ("A slender, thin young woman with a clearly feminine figure (narrow waist, softly defined hips and a small rounded bust under the clothes), "
       "narrow sloping shoulders, thin arms and thin wrists, visible collarbones; the sash is tied tightly so the narrow waist and the bust are clearly shaped through the cloth")
OL = A.OL
STY = {'as02': 'thay_boi', 'bc01': 'tu_nhan', 'bc03': 'nguoi_benh', 'dn_gay01': 'thu_sinh', 'm05': 'khat_cai', 'm22': 'y_su', 'yd02': 'doc_su'}
POSES = ['khoanh_tay', 'tay_buong']
SEEDS = (101, 202, 404)


def cells():
    return [{'sid': s, 'role': r, 'pose': p, 'file': f'{r}__gay__nu__{p}'} for s, r in STY.items() for p in POSES]


def prompt(c, ST, poses):
    pr = A.S.prompt_nu(ST[c['sid']]['prompt_en'])
    for a, b in (('a prisoner', 'a female prisoner'), ('ancient Chinese beggar', 'ancient Chinese beggar woman'), ('a poor starving scholar', 'a poor starving young woman scholar')):
        pr = pr.replace(a, b)
    pr = "a woman's garment (women's cut, fitted to a woman's body): " + pr + ", worn by a woman"
    return T.T5.replace(DG.FIG_NU, FIG).replace('{S}', pr).replace('{P}', poses[c['pose']]['prompt_en']) + A.STYLE


def main():
    w = (sys.argv[1:] or ['test'])[0]
    ST = A.all_styles(); poses = json.load(open(OL + '/pose_lib.json', encoding='utf-8')); C = cells()
    if w == 'test':
        for c in (C[2], C[9]):          # tù nhân khoanh tay, khất cái tay buông
            f = f"{A.TST}/nu_gay_{c['file']}.png"; A.gen(prompt(c, ST, poses), 768, 1152, zlib.crc32(c['file'].encode()) % 100000).save(f); print('vẽ', f, flush=True)
    elif w == 'gen':                    # mỗi ô vẽ 3 seed -> draw/<tên>__s<seed>.png
        for c in C:
            for s in SEEDS:
                f = f"{A.DRAW}/{c['file']}__s{s}.png"
                if os.path.exists(f): continue
                A.gen(prompt(c, ST, poses), 768, 1152, s).save(f); print('vẽ', f, flush=True)
    elif w == 'pick':                   # chọn seed có vai hẹp nhất (shoulder_w của bước cắt nền) -> draw/<tên>.png + bảng xem
        import shutil
        from PIL import Image, ImageDraw
        rows = []
        for c in C:
            cand = []
            for s in SEEDS:
                f = f"{A.DRAW}/{c['file']}__s{s}.png"
                if not os.path.exists(f): continue
                try: im, _, info = T.process(f); cand.append((info['shoulder_w'], s, im))
                except Exception as e: print('lỗi cắt', f, e)
            if not cand: continue
            cand.sort(key=lambda x: x[0]); shutil.copy(f"{A.DRAW}/{c['file']}__s{cand[0][1]}.png", f"{A.DRAW}/{c['file']}.png")
            print('chọn', c['file'], 'seed', cand[0][1], [(round(w), s) for w, s, _ in cand], flush=True); rows.append((c['file'], cand))
        CW, CH = 220, 420; sh = Image.new('RGB', (CW * (1 + len(SEEDS)), CH * len(rows)), (236, 233, 226)); dr = ImageDraw.Draw(sh)
        for r, (fid, cand) in enumerate(rows):
            dr.text((6, r * CH + 6), fid.replace('__gay__nu__', '\n'), fill='black')
            for k, (wd, s, im) in enumerate(cand):
                t = im.copy(); t.thumbnail((CW - 10, CH - 30)); sh.paste(t, (CW * (k + 1) + 5, r * CH + 5), t)
                dr.text((CW * (k + 1) + 6, r * CH + CH - 20), f"seed {s} vai {round(wd)}{'  << CHỌN' if k == 0 else ''}", fill='red' if k == 0 else 'black')
        sh.save(os.path.join(A.D, 'out', 'nu_gay_pick.jpg'), quality=82); print('bảng: out/nu_gay_pick.jpg')
    elif w == 'apply':
        import psycopg, t47_hair_db as DB, t93_outfit_db as X, t170_outfit_neck_skin as NS
        from PIL import Image
        done = []
        with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
            for c in C:
                f = f"{A.DRAW}/{c['file']}.png"
                if not os.path.exists(f): print('chưa vẽ', c['file']); continue
                try: im, skm, info = T.process(f)
                except Exception as e: print('LỖI cắt', c['file'], e); continue
                o = f"{A.CUT}/{c['file']}"; im.save(o + '.webp', 'WEBP', quality=90, alpha_quality=90, method=6); skm.save(o + '_skin.webp', 'WEBP', lossless=True); json.dump(info, open(o + '.json', 'w'), indent=1)
                pts = X.pts_from(info['neck'][0], info['src_shoulder_y'], info['shoulder_w']); pts['bottom'][1] = round(min(pts['bottom'][1], 0.96 * im.height), 1)
                rel = f"outfit_lib/detail/{c['file']}/core_r1.webp"; os.makedirs(os.path.join(A.D, os.path.dirname(rel)), exist_ok=True)
                im.save(os.path.join(A.D, rel), 'WEBP', quality=90, alpha_quality=90, method=6); ca = DB.asset(cur, rel, 'detail_core')
                patch = {'pts': pts, 'shoulder_w': info['shoulder_w'], 'cut_top': 0, 'cut_bottom': 0, 'cut_ver': 0, 'scale': 1.0, 'redraw_t180': 1}
                out, npx, d0 = NS.process(im.convert('RGBA'), pts)
                if out is not None and d0 >= 0.8:
                    r1 = rel.replace('core_r1', 'core_r1_s1'); out.save(os.path.join(A.D, r1), 'WEBP', quality=90, alpha_quality=90, method=6); data = open(os.path.join(A.D, r1), 'rb').read()
                    cur.execute("INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'detail_core',%s,%s,%s,%s) ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width,height=EXCLUDED.height,sha256=EXCLUDED.sha256 RETURNING id",
                                (r1, out.width, out.height, len(data), hashlib.sha256(data).hexdigest())); ca = cur.fetchone()[0]
                    patch.update({'neck_skin_orig': rel, 'neck_skin': {'px': npx, 'dist_truoc': round(d0, 1)}})
                cur.execute("""UPDATE details SET core_asset_id=%s, w=%s, h=%s, anchor_x=%s, anchor_y=%s, status='pending',
                               props = (props - 'source_full' - 'anchor_method' - 'neck_skin_orig' - 'neck_skin') || %s::jsonb
                               WHERE face_location_type='outfit' AND props->>'source'=%s RETURNING id""",
                            (ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps(patch), f"outfit_lib/cut/{c['file']}.webp"))
                r = cur.fetchone(); done.append(r[0] if r else None); print('cập nhật', c['file'], r, flush=True)
            con.commit()
            import t173_neck_normalize as N
            M = {m[0]: m for m in N.measure()}
            for i in filter(None, done):
                if i not in M: continue
                wd, ds = M[i][4], M[i][3]; s = round(ds * min(1.4, max(0.7, 0.54 * 0.88 / wd)), 3)
                cur.execute("update details set props = props || jsonb_build_object('scale', %s::float) where id=%s", (s, i)); print(f'  tỉ lệ {i}: cổ {wd:.3f} -> x{s}')
            con.commit()


if __name__ == '__main__':
    main()
