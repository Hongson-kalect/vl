"""t219: lô pose CHIẾN ĐẤU 1 tư thế cho mỗi trong 17 kiểu dáng (doc 71 §3, doc 74): mỗi kiểu 5 ảnh (a-e, 5 seed) để người dùng chọn.
Tay không cầm vũ khí (hình tay cầm đúng loại, vũ khí vẽ lớp riêng sau). Gốc tham chiếu: mặt trống, áo xanh lam-lục + viền cam, nền magenta (figure_lib/hinh_dong_l2/goc/trong_<giới>_102.png).
Chạy: python t219_lo_chien_dau_17_kieu.py            (vẽ tất cả, bỏ qua ảnh đã có)
      python t219_lo_chien_dau_17_kieu.py 05 07 12   (chỉ các số kiểu đó)
      python t219_lo_chien_dau_17_kieu.py sheet      (chỉ dựng lại bảng + DANH-SACH.md)
Ra: figure_lib/lo_chien_dau/<NN>_<kiểu>/<NN><a-e>.png, bảng <NN>_<kiểu>.jpg, tong_1.jpg.., DANH-SACH.md, prompts.json"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

HERE = os.path.dirname(os.path.abspath(__file__))
GOC = HERE + '/figure_lib/hinh_dong_l2/goc'
OUT = HERE + '/figure_lib/lo_chien_dau'; os.makedirs(OUT, exist_ok=True)
STEPS = 8
LET = 'abcde'

HEAD = ("The exact same character from the reference image, same size and proportions, blank featureless faceless face with no eyes no nose no mouth, pale skin, "
        "flat solid medium teal main robe color, flat solid saturated orange trim, black boots, ink wash painting style with thin black outlines, ")
TAIL = ("both hands are bare closed fists or open palms with nothing inside them, perfectly uniform solid flat magenta background #ff00ff, zero floor, zero ground shadow, zero text, full body from head to boots.")

# (số, mã kiểu, giới, tên, mô tả trang phục/tóc, tư thế)
S = [
 (1, 'dan_thuong', 'nu', 'Dân thường', "plain short work tunic with rolled sleeves, trousers tied at the calves, a simple cloth headscarf over short hair",
  "deep wide stance with knees bent, the body leaning slightly forward, both fists closed one above the other in front of the right hip as if holding a long pole angled upward to the right"),
 (2, 'van_nhan', 'nu', 'Văn nhân', "long scholar robe with wide flowing sleeves, hair in a neat small topknot with a cloth ribbon",
  "elegant three quarter stance, the right fist raised before the chest with the thumb and fingers pinched together, the left arm swept behind the back, weight on the back foot"),
 (3, 'quan_lai', 'nu', 'Quan lại', "formal official robe with wide sleeves and a broad belt, a black winged official hat",
  "upright dignified stance, both fists held together before the chest with elbows out, the shoulders square, feet together"),
 (4, 'binh_si', 'nam', 'Binh sĩ', "leather chest armor over a short robe, leather bracers, a plain soldier cap",
  "deep forward lunge turned three quarters to the right, front knee bent deeply, back leg straight, both fists clenched on one imaginary horizontal line, the front fist at chest height extended forward, the back fist at the right hip"),
 (5, 'kiem_khach', 'nu', 'Kiếm khách', "slim long robe with narrow cuffs, black hair tied in a high ponytail",
  "deep low lunge turned three quarters to the right, knees deeply bent, the right arm extended straight forward at shoulder height with the fist closed, the left arm pulled back with two fingers pointing forward, leaning forward"),
 (6, 'dao_khach', 'nu', 'Đao khách', "open short jacket over a sash, forearm wraps, a headband, broad strong shoulders",
  "very wide low stance turned three quarters to the right, knees deeply bent, both fists clenched together beside the right hip with the elbows back, the body twisted to the right as if winding up a heavy swing"),
 (7, 'quyen_su', 'nu', 'Quyền sư', "short martial jacket with wrapped wrists and wide trousers, hair tied back tight",
  "low boxing guard turned three quarters to the right, knees bent, both fists raised in front of the chest, the front fist higher, elbows tucked in"),
 (8, 'dao_si', 'nu', 'Đạo sĩ', "layered taoist robe with wide sleeves and a cloth belt, hair in a topknot with a wooden hairpin",
  "balanced stance standing on the left leg with the right knee lifted, the right hand open with two fingers pointing forward at shoulder height, the left arm curved in front of the belly with the palm up"),
 (9, 'tang_nhan', 'nu', 'Tăng nhân', "buddhist monk robe with an orange sash draped over one shoulder, a completely shaved bald head, prayer beads on the chest",
  "grounded horse stance with knees wide and bent, the right fist closed at the hip, the left palm raised upright at the chest, the body square and heavy"),
 (10, 'doc_su', 'nu', 'Độc sư', "loose layered dark-trimmed robe with a hooded collar, a patterned cloth tied around the hair, small pouches hanging from the belt",
  "crouched sideways stance with knees bent, the right fist closed at the hip, the left hand extended forward with the fingers pinched together, the head turned to the front"),
 (11, 'thich_khach', 'nu', 'Thích khách', "close-fitting dark sleeves and trousers, tight wrapped forearms, hair tied tightly back",
  "very low crouch turned three quarters to the right, the body hunched forward, the right fist closed beside the hip with the thumb down, the left arm extended forward for balance, one foot ahead"),
 (12, 'thuong_gia', 'nu', 'Thương gia', "rich long robe with a wide embroidered belt, a round merchant hat",
  "upright stance with a slight lean, both hands held side by side in front of the belly with the fingers spread as if counting, a confident posture"),
 (13, 'tho_ren', 'nu', 'Thợ rèn', "short robe with a long leather apron, sleeves rolled up above muscular forearms, hair tied under a cloth",
  "wide stance with knees bent, both fists closed together raised above the right shoulder with the elbows bent, the body arched back as if about to swing down"),
 (14, 'khat_cai', 'nu', 'Khất cái', "ragged patched robe with a rope belt, messy tied hair with a worn cloth band",
  "hunched wary stance with knees bent, the right fist closed diagonally in front of the body, the left hand held low with the palm up as if begging"),
 (15, 'man_toc', 'nu', 'Man tộc', "fur-trimmed leather vest over a short tunic, braided hair, beaded straps across the chest",
  "wide fighting stance turned three quarters to the right, knees bent, the right fist closed low behind the right hip, the left arm extended forward with the palm open, leaning forward"),
 (16, 'hai_dao', 'nu', 'Hải đạo', "short sailor jacket, rolled trousers, a bandana headband, a rope sash",
  "side-leaning swaying stance with knees bent, the right fist closed near the right hip with the thumb down, the left hand forward with the fingers curled, the body rolling like on a ship"),
 (17, 'cung_nu', 'nu', 'Cung nữ', "elegant palace dress with long wide sleeves and a high waist sash, hair in two ornate buns",
  "graceful standing pose with a slight turn of the body, both hands held in front of the waist with the fingertips together and the palms up, the shoulders relaxed"),
]


def duong(n, ma): return f'{OUT}/{n:02d}_{ma}'


def prompt(row):
    n, ma, g, ten, ao, tt = row
    return f"{HEAD}{'man' if g == 'nam' else 'woman'}, {ao}, {tt}, {TAIL}"


def seeds(n): return [20000 + n * 10 + k for k in range(5)]


def ve(row):
    n, ma, g, ten, ao, tt = row
    os.makedirs(duong(n, ma), exist_ok=True)
    ref = Image.open(f'{GOC}/trong_{g}_102.png').convert('RGB')
    p = prompt(row)
    for k, sd in enumerate(seeds(n)):
        fn = f'{duong(n, ma)}/{n:02d}{LET[k]}.png'
        if os.path.exists(fn): continue
        comfy.edit(ref, p, seed=sd, steps=STEPS).save(fn); print('ok', fn, flush=True)


def sheet():
    W, H = 256, 384
    for row in S:
        n, ma = row[0], row[1]
        sh = Image.new('RGB', (5 * W, H + 18), (255, 255, 255)); d = ImageDraw.Draw(sh)
        for k in range(5):
            fn = f'{duong(n, ma)}/{n:02d}{LET[k]}.png'
            if os.path.exists(fn): sh.paste(Image.open(fn).resize((W, H)), (k * W, 18))
            d.text((k * W + 4, 3), f'{n:02d}{LET[k]}  {ma}', fill=(0, 0, 0))
        sh.save(f'{OUT}/{n:02d}_{ma}.jpg', quality=88)
    # bảng tổng: 3 kiểu mỗi trang (mỗi kiểu 1 hàng 5 ảnh)
    for pg in range(0, len(S), 3):
        rows = S[pg:pg + 3]; im = Image.new('RGB', (5 * W, len(rows) * (H + 18)), (255, 255, 255))
        for j, r in enumerate(rows): im.paste(Image.open(f'{OUT}/{r[0]:02d}_{r[1]}.jpg'), (0, j * (H + 18)))
        im.save(f'{OUT}/tong_{pg // 3 + 1}.jpg', quality=86)
    L = ['# Lô pose chiến đấu 17 kiểu (t219)', '', 'Mỗi kiểu 5 ảnh: `<số><a-e>` (ví dụ 05c = kiếm khách, ảnh c). Chọn 1 ảnh mỗi kiểu. Bảng: `tong_1..6.jpg`, từng kiểu `<NN>_<kiểu>.jpg`.', '',
         '| Số | Kiểu | Giới | Seed a-e | Tư thế |', '|---|---|---|---|---|']
    for r in S: L.append(f'| {r[0]:02d} | {r[1]} ({r[3]}) | {r[2]} | {seeds(r[0])[0]}-{seeds(r[0])[-1]} | {r[5]} |')
    open(OUT + '/DANH-SACH.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    json.dump([{'id': f'{r[0]:02d}{LET[k]}', 'kieu': r[1], 'gioi': r[2], 'seed': seeds(r[0])[k], 'tham_chieu': f'trong_{r[2]}_102', 'kich_thuoc': [512, 768], 'prompt': prompt(r)}
               for r in S for k in range(5)], open(OUT + '/prompts.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] != ['sheet']:
        want = {int(x) for x in a} if a else None
        for r in S:
            if want is None or r[0] in want: ve(r)
    sheet(); print('xong', OUT)
