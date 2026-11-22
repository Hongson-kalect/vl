"""t221: INPAINT 17 kiểu trang phục lên 7 pose vũ khí đã chốt (figure_lib/pose_vu_khi/chot/<loại>_<giới>.png).
Mặt nạ = vùng áo (xanh lam-lục + cam, nở vài px) + tóc (điểm tối ở phần đầu); tay, da, mặt trống, tư thế, nền magenta giữ nguyên.
Chạy: python t221_inpaint_trang_phuc.py thu                      (3 ảnh thử -> figure_lib/trang_phuc_inpaint/thu/)
      python t221_inpaint_trang_phuc.py all [kiểu...] [--vk kiem,dao] [--g nu,nam]   (lô; bỏ qua ảnh đã có)
Ra: figure_lib/trang_phuc_inpaint/<kiểu>/<loại>_<giới>.png, bảng <kiểu>.jpg"""
import os, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t219_lo_chien_dau_17_kieu as T

HERE = os.path.dirname(os.path.abspath(__file__))
CHOT = HERE + '/figure_lib/pose_vu_khi/chot'
OUT = HERE + '/figure_lib/trang_phuc_inpaint'; os.makedirs(OUT, exist_ok=True)
VK = ['kiem', 'dao', 'tay_khong', 'thuong', 'bua', 'quat']
STYLE = {r[1]: r for r in T.S if r[1] not in ('kiem_khach', 'dao_khach', 'quyen_su')}   # kiểu trang phục không đặt theo vũ khí (14 kiểu)
MODE = 'inpaint'   # hoặc 'edit' (chỉnh cả ảnh theo lời chỉ dẫn, đổi hình áo mạnh hơn nhưng dáng có thể lệch nhẹ)

# Mô tả MẠNH theo kiểu: đổi hẳn hình dáng/chất liệu áo (vẫn giữ áo chính xanh lam-lục + viền cam để đổi màu thế lực sau)
MOTA = {
 'dan_thuong': "a short plain hemp work tunic ending at the hips with sleeves rolled to the elbows, bare forearms, loose short trousers tied at the knees with straw ties, a cloth sash, a white cloth headscarf, patched with small cloth squares",
 'van_nhan': "a very long flowing scholar robe with extremely wide billowing sleeves reaching the knees, a high stand collar, a jade pendant hanging from the belt, a tall black scholar cap with a ribbon tail, elegant and clean",
 'quan_lai': "a formal wide-shouldered official robe with a square embroidered rank badge on the chest, a very broad stiff belt with plaques, and a black winged official hat with two long flat wings",
 'binh_si': "a short robe covered by brown leather lamellar chest armor with shoulder guards and long trousers under a short leather armor skirt, leather bracers on both forearms, an iron-banded soldier cap, a belt with a short cloth banner",
 'kiem_khach': "a slim close-fitting long robe with narrow cuffs, a long swallow-tail back panel, a crossed leather strap over the chest, a black high ponytail with a silver hair clasp",
 'dao_khach': "a sleeveless open vest showing bare muscular arms, a wide leather belt with a big buckle, black cloth forearm wraps, a red-trim headband, rough baggy trousers tucked into boots, a heavy fierce outlaw look",
 'quyen_su': "a short-sleeved fitted martial jacket with a cloth belt knotted at the front, bare strong forearms with white hand wraps, wide trousers tied at the ankles, hair in a tight topknot",
 'dao_si': "a layered taoist robe with a yin-yang style chest panel, very wide sleeves, a long cloth belt with hanging tassels, a tall topknot with a wooden hairpin and a small taoist crown",
 'tang_nhan': "a teal monk robe with a broad orange kasaya cloth wrapped diagonally across the chest and over the left shoulder, a bare right shoulder, a string of large wooden prayer beads around the neck, a completely bald shaved head, no hair at all",
 'doc_su': "a loose layered robe with a hooded high collar and long sleeves, a belt covered with small pouches and hanging gourds, a patterned cloth tied over the hair, tattered edges on the hem, dark mysterious look",
 'thich_khach': "a tight dark cross-collar wrap top with sleeveless arms, tight wrapped forearms, long fitted trousers reaching the ankles with cloth leg wraps, no shorts, many small throwing pouches on the belt, hair tied tightly back, lean silent assassin look",
 'thuong_gia': "a rich thick long robe with embroidered coin pattern bands, a very wide ornate belt, a round merchant hat with a jade ornament, fat sleeves, prosperous look",
 'tho_ren': "a short rough tunic with the sleeves removed, long baggy trousers down to the ankles, a long brown leather work apron hanging from the chest down to below the knees over the tunic, clearly visible in front, soot stains, bare thick forearms with leather wristbands, a sweatband cloth around the head",
 'khat_cai': "a ragged patched tattered long robe with torn sleeves and torn hem, long ragged trousers under it, a frayed rope belt, bare feet, messy tangled hair with a worn cloth band, a small cloth bag on the hip",
 'man_toc': "a fur-collared leather vest over a short sleeveless tunic, bare arms with bead bracelets, beaded straps across the chest, braided hair with feathers, trousers with leg wraps",
 'hai_dao': "a short open sailor jacket showing the chest, long loose trousers down to the ankles, a wide rope sash, a red bandana tied over the head",
 'cung_nu': "an elegant palace dress with very long trailing sleeves, a long full skirt covering both legs down to the ground, a high chest-line waist with long hanging ribbons, a shawl over the shoulders, hair in two ornate buns with golden hairpins and flowers",
}


def hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn + 1e-6; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
    return h, d / (mx + 1e-6), mx


def mask(im, hair=True):
    a = np.asarray(im.convert('RGB')).astype(float) / 255; h, s, v = hsv(a)
    bg = (h > 0.8) & (h < 0.95) & (s > 0.4)                     # nền magenta
    main = (h > 0.36) & (h < 0.72) & (s > 0.05) & (v > 0.25) & ~bg
    acc = (h > 0.04) & (h < 0.13) & (s > 0.55) & (v > 0.5)
    m = main | acc
    ys = np.where(~bg)[0] if False else np.where((~bg).any(1))[0]; top, bot = ys.min(), ys.max(); H = bot - top
    if hair:
        dark = (v < 0.28) & ~bg; dark[int(top + 0.22 * H):] = False; m = m | dark           # tóc: phần tối ở 22% trên của hình
    M = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(1.5))
    M = M.point(lambda x: 255 if x > 100 else 0)
    if hair:                                                    # chỗ trống phía trên đầu cho mũ/búi
        cols = np.where((~bg)[top:top + max(6, int(0.06 * H))].any(0))[0]; cx = int(cols.mean()); hw = int(0.11 * H)
        ImageDraw.Draw(M).ellipse([cx - hw, max(0, top - int(0.07 * H)), cx + hw, top + int(0.10 * H)], fill=255)
    return M


def prompt(ma, g):
    ao = MOTA[ma]
    return (f"Completely replace the clothing and hair of this {'man' if g == 'nam' else 'woman'} as: {ao}. Keep exactly the same body pose, same hands, same pale skin, same blank featureless faceless face with no eyes no nose no mouth. "
            "The main cloth color is flat solid medium teal and the trim and belt cloth are flat solid saturated orange, other materials such as leather, fur or bare skin keep natural colors, boots black, ink wash painting style with thin black outlines, "
            "perfectly uniform solid flat magenta background #ff00ff, no weapon, no props, no text.")


_tsv = HERE + '/figure_lib/nen_tran/mota_v2.tsv'          # mô tả v2 (người dùng đưa 2026-11-22): màu khoá + mũ ôm sát, không phụ kiện sau đầu
if os.path.exists(_tsv):
    for _l in open(_tsv, encoding='utf-8'):
        _p = _l.strip().split(chr(9), 1)
        if len(_p) == 2: MOTA[_p[0]] = _p[1]
REF = True

def prompt_edit(ma, g):
    return (f"Change the clothing and hair of this {'man' if g == 'nam' else 'woman'} completely into a different outfit: {MOTA[ma]}. Do not keep the old robe; the new outfit must have a clearly different silhouette and cut. "
            "Keep exactly the same body pose, same hands and fists, same pale skin, same blank featureless faceless face with no eyes no nose no mouth, same size and position. "
            "Main cloth color flat solid medium teal, trim and belt cloth flat solid saturated orange, other materials natural colors, boots black, ink wash painting style with thin black outlines, "
            "perfectly uniform solid flat magenta background #ff00ff, no weapon, no props, no text.")


def ve(ma, vk, g, seed=7, force=False, d=None):
    d = d or f'{OUT}/{ma}'; os.makedirs(d, exist_ok=True); fn = f'{d}/{vk}_{g}.png'
    if os.path.exists(fn) and not force: return fn
    im = Image.open(f'{CHOT}/{vk}_{g}.png').convert('RGB')
    (comfy.edit(im, prompt_edit(ma, g), seed=seed, steps=8) if MODE == 'edit' else comfy.inpaint(im, mask(im, hair=True), prompt(ma, g), seed=seed, refmode=REF)).save(fn); print('ok', fn, flush=True); return fn


def sheet_vk(vk, gs=('nu', 'nam')):
    CW, CH = 192, 288; ks = list(STYLE); im = Image.new('RGB', (len(ks) * CW, len(gs) * (CH + 16)), (255, 255, 255)); d = ImageDraw.Draw(im)
    for r, g in enumerate(gs):
        for c, ma in enumerate(ks):
            fn = f'{OUT}/{ma}/{vk}_{g}.png'
            if os.path.exists(fn): im.paste(Image.open(fn).resize((CW, CH)), (c * CW, r * (CH + 16) + 16))
            d.text((c * CW + 3, r * (CH + 16) + 2), f'{c + 1:02d} {ma} {g}', fill=(0, 0, 0))
    im.save(f'{OUT}/pose_{vk}.jpg', quality=86); print('->', f'{OUT}/pose_{vk}.jpg')


def sheet(ma, gs=('nu', 'nam')):
    CW, CH = 224, 336; im = Image.new('RGB', (len(VK) * CW, len(gs) * (CH + 16)), (255, 255, 255)); d = ImageDraw.Draw(im)
    for r, g in enumerate(gs):
        for c, vk in enumerate(VK):
            fn = f'{OUT}/{ma}/{vk}_{g}.png'
            if os.path.exists(fn): im.paste(Image.open(fn).resize((CW, CH)), (c * CW, r * (CH + 16) + 16))
            d.text((c * CW + 3, r * (CH + 16) + 2), f'{ma} {vk} {g}', fill=(0, 0, 0))
    im.save(f'{OUT}/{ma}.jpg', quality=86)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'thu3':        # so sánh: inpaint (hàng 1) và edit toàn ảnh (hàng 2)
        D = OUT + '/thu3'; os.makedirs(D, exist_ok=True); ks = ['tho_ren', 'cung_nu', 'tang_nhan', 'khat_cai', 'quan_lai', 'hai_dao', 'doc_su']
        sh = Image.new('RGB', (len(ks) * 256, 2 * 392), (255, 255, 255)); dd = ImageDraw.Draw(sh); base = Image.open(f'{CHOT}/kiem_nu.png').convert('RGB')
        for c, ma in enumerate(ks):
            a1 = comfy.inpaint(base, mask(base), prompt(ma, 'nu'), seed=7); a2 = comfy.edit(base, prompt_edit(ma, 'nu'), seed=7, steps=8)
            a1.save(f'{D}/{ma}_inpaint.png'); a2.save(f'{D}/{ma}_edit.png')
            sh.paste(a1.resize((256, 384)), (c * 256, 16)); sh.paste(a2.resize((256, 384)), (c * 256, 408)); dd.text((c * 256 + 3, 2), f'{ma} inpaint', fill=(0, 0, 0)); dd.text((c * 256 + 3, 394), f'{ma} edit', fill=(0, 0, 0))
        sh.save(D + '/thu3.jpg', quality=88)
    elif a and a[0] == 'thu2':
        D = OUT + '/thu2'; os.makedirs(D, exist_ok=True); ks = ['tho_ren', 'khat_cai', 'tang_nhan', 'quan_lai', 'cung_nu']
        sh = Image.new('RGB', (len(ks) * 256, 2 * 384 + 16), (255, 255, 255)); dd = ImageDraw.Draw(sh)
        for r, rf in enumerate((True, False)):
            REF = rf
            for c, ma in enumerate(ks):
                fn = ve(ma, 'tay_khong', 'nu', d=f'{D}/ref{int(rf)}', force=True); sh.paste(Image.open(fn).resize((256, 384)), (c * 256, r * 392 + 16)); dd.text((c * 256 + 3, r * 392 + 2), f'{ma} ref={rf}', fill=(0, 0, 0))
        sh.save(D + '/thu2.jpg', quality=88)
    elif a and a[0] == 'thu':
        D = OUT + '/thu'
        for ma, vk, g in (('thuong_gia', 'kiem', 'nu'), ('binh_si', 'thuong', 'nam'), ('dao_si', 'quat', 'nu')):
            Image.open(ve(ma, vk, g, d=D, force=True)).save(f'{D}/{ma}_{vk}_{g}.png')
        Image.open(f'{CHOT}/kiem_nu.png')  # sanity
        ms = [Image.open(f'{D}/{m}_{v}_{g}.png').resize((256, 384)) for m, v, g in (('thuong_gia', 'kiem', 'nu'), ('binh_si', 'thuong', 'nam'), ('dao_si', 'quat', 'nu'))]
        orig = [Image.open(f'{CHOT}/{v}_{g}.png').resize((256, 384)) for v, g in (('kiem', 'nu'), ('thuong', 'nam'), ('quat', 'nu'))]
        sh = Image.new('RGB', (768, 768)); [sh.paste(x, (i * 256, 0)) for i, x in enumerate(orig)]; [sh.paste(x, (i * 256, 384)) for i, x in enumerate(ms)]; sh.save(D + '/thu.jpg', quality=88)
    elif a and a[0] == 'pose':
        if '--edit' in a: MODE = 'edit'; a = [x for x in a if x != '--edit']     # python t221 pose kiem  -> 17 kiểu x 2 giới cho 1 pose + bảng pose_<loại>.jpg
        for v in a[1].split(','):
            for ma in STYLE:
                for g in ('nu', 'nam'): ve(ma, v, g)
            sheet_vk(v)
    elif a and a[0] == 'all':
        kieu = [x for x in a[1:] if not x.startswith('--') and x in STYLE] or list(STYLE)
        vk = VK; gs = ['nu', 'nam']
        for i, x in enumerate(a):
            if x == '--vk': vk = a[i + 1].split(',')
            if x == '--g': gs = a[i + 1].split(',')
        for ma in kieu:
            for g in gs:
                if ma == 'binh_si' and g == 'nu': pass
                for v in vk: ve(ma, v, g)
            sheet(ma)
