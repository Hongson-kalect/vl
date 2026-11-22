"""t235: HÀNG ĐỢI vẽ ẢNH NỀN LỚN (1344x768) cho các ảnh đã chọn trong trang chọn (figure_lib/chon_anh.json).
 - loại 'diem'  (điểm bản đồ + C0/C1): cảnh tổng cả khu nhìn xiên, có đường/sân trống để đặt biểu tượng địa điểm và NPC nhỏ.
 - loại 'trong' (địa điểm bên trong): cảnh nhìn ngang tầm mắt, KHÔNG có người, nửa dưới là nền trống rộng cho NPC đứng.
Tham chiếu = ảnh nhỏ đã chọn (bản tách nền đặt trên giấy). Hàng đợi lưu ở figure_lib/nen_lon/queue.json (chạy lại được, bỏ qua việc đã xong).
Chạy: python t235_nen_lon.py build            (tạo/cập nhật hàng đợi từ lựa chọn hiện tại; giữ trạng thái việc đã làm)
      python t235_nen_lon.py thu              (vẽ 4 mẫu -> nen_lon/thu.jpg, không ghi hàng đợi)
      python t235_nen_lon.py run [n]          (xử lý các việc 'cho'; n = tối đa n việc)
      python t235_nen_lon.py status           (đếm theo trạng thái)
Ra: figure_lib/nen_lon/<tab>/<khoá>.png ; bảng nen_lon/bang_<tab>.jpg khi xong"""
import os, sys, json, time
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ast
import comfy, t229_dia_diem_hinh as D


def _bang(file, ten):
    """Lấy bảng mô tả (dict literal) từ script t230/t231 mà không chạy script (chúng vẽ ngay khi import)."""
    src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), file), encoding='utf-8').read()
    for n in ast.parse(src).body:
        if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', None) == ten: return ast.literal_eval(n.value)


TL = _bang('t230_the_luc_lon_hinh.py', 'TL'); P = _bang('t231_dia_diem_trong_hinh.py', 'P')

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; OUT = L + '/nen_lon'; os.makedirs(OUT, exist_ok=True)
Q = OUT + '/queue.json'; W, H = 1344, 768
PAPER = (239, 232, 216)
STY = ("traditional Chinese ink wash painting (thuy mac) with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, wide 16:9 composition filling the whole frame edge to edge, "
       "completely deserted and uninhabited, not a single person or animal anywhere, no text. ")


def prompt(task):
    k = task['khoa']
    if task['tab'] == 'nut':
        kh = next(x for x in sorted(D.KHUON, key=len, reverse=True) if k.startswith(x + '_')); nuoc = k[len(kh) + 1:]
        return (STY + f"A wide three-quarter aerial establishing view of {D.KHUON[kh]}. {D.NUOC.get(nuoc, '')}. The same place and architecture as the reference picture, shown larger and fully filling the frame. "
                "Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.")
    if task['tab'] == 'thelucl':
        return (STY + f"A wide three-quarter aerial establishing view of {TL[k][1]}. The same place and architecture as the reference picture, shown larger and fully filling the frame, with wide open courtyards and clear open ground "
                "where small figures could stand and where markers can be placed.")
    return (STY + f"A ground-level eye-height wide view of {P[k]}. The same place and design as the reference picture. The lower half of the picture is a large clear empty floor or open ground area with nothing on it, "
            "leaving plenty of room for people to stand in the foreground. Buildings and props only along the sides and in the background.")


def ref_img(task):
    fn = f"{L}/{ {'nut': 'dia_diem', 'thelucl': 'the_luc_lon', 'trong': 'dia_diem_trong'}[task['tab']] }/cat/{task['ref']}.webp"
    a = Image.open(fn).convert('RGBA'); cv = Image.new('RGB', (W, H), PAPER); a.thumbnail((H - 80, H - 80)); cv.paste(a, ((W - a.width) // 2, (H - a.height) // 2), a); return cv


def build():
    S = json.load(open(L + '/chon_anh.json', encoding='utf-8')) if os.path.exists(L + '/chon_anh.json') else {}
    old = {t['id']: t for t in json.load(open(Q, encoding='utf-8'))} if os.path.exists(Q) else {}
    tasks = []
    for i, (key, v) in enumerate(sorted(S.items())):
        tab, khoa = key.split(':', 1); tid = f'{tab}:{khoa}'
        t = {'id': tid, 'tab': tab, 'khoa': khoa, 'ref': f'{khoa}_{v}', 'loai': 'trong' if tab == 'trong' else 'diem', 'seed': 13000 + i, 'out': f'nen_lon/{tab}/{khoa}.png', 'trang_thai': 'cho'}
        if tid in old and old[tid]['ref'] == t['ref']: t['trang_thai'] = old[tid]['trang_thai']
        tasks.append(t)
    json.dump(tasks, open(Q, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(tasks), 'việc trong hàng đợi'); status()


def ve(t):
    g = comfy._base(prompt(t), W, H, t['seed'], ref=comfy.upload(ref_img(t), name='nen_ref.png'), steps=8)
    im = comfy.run(g, '13'); w, h = im.size   # cắt viền an toàn (bỏ dấu ấn/chữ ký ở góc, rìa dưới), giữ tỉ lệ 16:9 rồi phóng về cỡ cũ
    return im.crop((int(w * 0.05), int(h * 0.02), int(w * 0.95), int(h * 0.92))).resize((w, h), Image.LANCZOS)


def status():
    from collections import Counter
    print(dict(Counter(t['trang_thai'] for t in json.load(open(Q, encoding='utf-8')))))


def run(n=None):
    tasks = json.load(open(Q, encoding='utf-8')); done = 0
    for t in tasks:
        if t['trang_thai'] != 'cho': continue
        if n is not None and done >= n: break
        fn = f"{L}/{t['out']}"; os.makedirs(os.path.dirname(fn), exist_ok=True)
        try:
            if not os.path.exists(fn): ve(t).save(fn)
            t['trang_thai'] = 'xong'
        except Exception as e: t['trang_thai'] = 'loi'; t['loi'] = str(e)[:200]
        json.dump(tasks, open(Q, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); done += 1; print(t['trang_thai'], t['id'], flush=True)


def thu():
    mau = [('nut', 'thon_dai_duc', 'b'), ('nut', 'tran_van_thuy', 'a'), ('trong', 'tiem_ren', 'a'), ('trong', 'nha_mon', 'a')]
    sh = Image.new('RGB', (2 * 672, 2 * 384)); os.makedirs(OUT + '/thu', exist_ok=True)
    for i, (tab, k, v) in enumerate(mau):
        t = {'tab': tab, 'khoa': k, 'ref': f'{k}_{v}', 'seed': 13999 + i}; im = ve(t); im.save(f'{OUT}/thu/{tab}_{k}.png'); sh.paste(im.resize((672, 384)), ((i % 2) * 672, (i // 2) * 384))
    sh.save(OUT + '/thu.jpg', quality=88)


if __name__ == '__main__':
    a = sys.argv[1:2]
    if a == ['build']: build()
    elif a == ['thu']: thu()
    elif a == ['run']: run(int(sys.argv[2]) if len(sys.argv) > 2 else None)
    elif a == ['status']: status()
