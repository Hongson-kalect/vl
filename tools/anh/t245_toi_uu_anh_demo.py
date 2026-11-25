"""t245: giảm dung lượng ảnh hình chiến đấu của demo (demo/anh_hd): PNG (đã tách nền, t210) -> WebP có alpha, thu về cao <= CAO_MAX.
Nguồn: demo/anh_hd/*.png (nếu có), không thì backup/anh_hd_png/*.png (PNG gốc được chuyển vào đây, backup/ bị gitignore).
Toạ độ trong manifest (neo.mat, dinh, r) giữ nguyên theo cỡ GỐC; ghi thêm w,h (cỡ logic) vào mỗi mục; info_hd.js vẽ theo w,h.
Cập nhật: demo/hinh_dong.js (const HD = {...}), the_gioi/du_lieu/hinh_dong_manifest.json (file -> .webp).
  python tools/anh/t245_toi_uu_anh_demo.py
Chú ý: t210 xuất lại PNG (file=.png) -> chạy t245 lại sau đó."""
import os, json, glob, shutil, re
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(D + '/../..'); DEMO = ROOT + '/demo'; ANH = DEMO + '/anh_hd'; BK = ROOT + '/backup/anh_hd_png'
CAO_MAX = 640      # cao tối đa (px); viewer hiển thị cao <= 520, 640 ~ 1,2x
QUALITY = 82
MAN = ROOT + '/the_gioi/du_lieu/hinh_dong_manifest.json'
def main():
    os.makedirs(BK, exist_ok=True)
    for f in glob.glob(ANH + '/*.png'): shutil.move(f, BK + '/' + os.path.basename(f))
    man = json.load(open(MAN, encoding='utf8')); tot0 = tot1 = 0
    for a in man['ids']:
        aid = a['id']; src = BK + '/' + aid + '.png'
        if not os.path.exists(src): print('thiếu', src); continue
        im = Image.open(src).convert('RGBA'); w, h = im.size; tot0 += os.path.getsize(src)
        if h > CAO_MAX: im = im.resize((round(w * CAO_MAX / h), CAO_MAX), Image.LANCZOS)
        dst = ANH + '/' + aid + '.webp'; im.save(dst, 'WEBP', quality=QUALITY, method=4); tot1 += os.path.getsize(dst)
        a['file'] = f'anh_hd/{aid}.webp'; a['w'] = w; a['h'] = h
    json.dump(man, open(MAN, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    js = DEMO + '/hinh_dong.js'; s = open(js, encoding='utf8', newline='').read()
    i = s.index('const HD = ') + len('const HD = '); j = s.rindex(';')
    old = json.loads(s[i:j]); mp = {a['id']: a for a in man['ids']}
    for a in old['ids']:
        if a['id'] in mp: a.update(file=mp[a['id']]['file'], w=mp[a['id']]['w'], h=mp[a['id']]['h'])
    new = old
    open(js, 'w', encoding='utf8', newline='').write(s[:i] + json.dumps(new, ensure_ascii=False) + s[j:])
    print('PNG %.1f MB -> WebP %.1f MB (%d ảnh)' % (tot0 / 1e6, tot1 / 1e6, len(man['ids'])))
main()
