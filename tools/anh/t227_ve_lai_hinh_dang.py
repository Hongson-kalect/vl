"""t227: VẼ LẠI trang phục 14 kiểu theo HÌNH DÁNG khác nhau (áo dài chấm gót, váy dài, áo ngắn + quần, giáp, tạp dề, rách...), màu khoá xanh lam-lục + cam (màu thế lực đổi sau).
Nguồn: nền trần figure_lib/nen_tran/<loại>_<giới>.png (đã có; loại = kiem, dao, tay_khong, thuong, bua, quat, dung_im). Chế độ EDIT (comfy.edit), không inpaint.
Chạy: python t227_ve_lai_hinh_dang.py [loại,loại,...]   (mặc định: dung_im + 6 pose chiến đấu; bỏ qua ảnh đã có)
Ra: figure_lib/dung_im/<kiểu>/dung_im_<giới>.png ; figure_lib/chien_dau/<kiểu>/<loại>_<giới>.png ; bảng pose_<loại>.jpg ; chien_dau/manifest.json"""
import os, sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy
import t221_inpaint_trang_phuc as X

HERE = os.path.dirname(os.path.abspath(__file__)); L = HERE + '/figure_lib'; BASE = L + '/nen_tran'
KIEU = list(X.STYLE); NUM = {k: i for i, k in enumerate(KIEU, 1)}
LONG = ('van_nhan', 'quan_lai', 'dao_si', 'tang_nhan', 'thuong_gia', 'cung_nu')      # hình dáng dài chấm gót/chạm sàn: phải che chân

# HÌNH DÁNG TRƯỚC, rồi chi tiết (chi tiết lấy từ mota_v2.tsv: màu khoá xanh lam-lục + cam, mũ ôm sát)
SIL = {
 'dan_thuong': "a SHORT plain hemp tunic ending at the hips with sleeves rolled to the elbows over loose trousers tied below the knees, a compact orange headscarf, black cloth shoes",
 'van_nhan': "a single very long loose scholar ROBE reaching down to the ankles with a straight hem and extremely wide hanging sleeves, a high collar with orange trim, an orange belt with a jade-shaped plaque, a compact black scholar cap; NO trousers visible at all, the legs are completely hidden under the long robe, only black cloth shoe tips show at the hem",
 'quan_lai': "a single long formal official ROBE with broad padded shoulders reaching the ankles with a straight hem, a plain orange square chest panel, a very broad stiff orange belt, a compact black official cap with short flat side wings; NO trousers visible, the legs are completely hidden under the long robe, only black shoe tips show at the hem",
 'binh_si': "a short tunic covered by lamellar chest armor and shoulder guards over long trousers, a short armor skirt, orange bracers on both forearms, a compact iron-gray soldier cap, an orange belt, black boots",
 'dao_si': "a single long layered taoist ROBE reaching the ankles with wide flowing sleeves, orange collar trim and a long orange cloth belt with hanging tassels, a small compact black and orange taoist cap on top of short cap-like hair; NO trousers visible, the legs are hidden under the long robe, only black cloth shoe tips show",
 'tang_nhan': "a long monk ROBE reaching the ankles with a broad orange kasaya cloth wrapped diagonally across the chest and over the left shoulder, bare right shoulder, a string of dark wooden prayer beads around the neck, completely bald shaved head; NO trousers visible, the legs are hidden under the long robe, only cloth shoes show",
 'doc_su': "a loose hip-length layered coat with a high collar, long wide sleeves and a jagged tattered hem edged with orange trim, worn over long trousers, an orange belt with small pouches and a small dark gourd, a compact dark cloth wrap fitting closely over the head, black cloth shoes",
 'thich_khach': "a tight sleeveless cross-collar wrap top with orange trim, dark cloth-wrapped forearms, long fitted trousers reaching the ankles with orange leg wraps, an orange belt with small pouches, short cropped black hair, black soft boots",
 'thuong_gia': "a rich thick long ankle-length ROBE with fat sleeves and broad orange embroidered trim bands along the collar, cuffs and hem, a very wide orange belt, a compact round black merchant cap with a small orange ornament on front; NO trousers visible, the legs are hidden under the long robe, only black shoe tips show",
 'tho_ren': "a short sleeveless tunic with long baggy trousers down to the ankles, a long dark brown leather work apron hanging from the chest down to below the knees clearly visible in front, bare thick forearms with orange wristbands, a tight orange sweatband around the forehead, black work boots",
 'khat_cai': "a ragged tattered knee-length robe with torn sleeves and a torn hem edged in orange, long ragged trousers, a frayed orange rope belt, bare feet, a worn orange cloth headband over short cropped hair",
 'man_toc': "a sleeveless vest with a dark gray fur collar over a short tunic, bare arms with dark bead bracelets, crossed orange straps across the chest, trousers with orange leg wraps, short cropped black hair, black boots",
 'hai_dao': "a short open sailor jacket with orange lapels showing the chest, long loose trousers down to the ankles, a wide orange rope sash, a compact orange bandana tied tightly over the head, black cloth shoes",
 'cung_nu': "an elegant palace gown with very long trailing sleeves and a long full pleated SKIRT reaching the floor, a high chest-line waist with an orange sash and long hanging orange ribbons, an orange shawl over the shoulders, short cropped black hair with small orange hairpins; NO trousers at all, the legs and feet are completely hidden under the long skirt hem",
}
DONG = ("In the motion the long hem and sleeves flare and swing with the movement but still completely cover the legs.")      # chỉ cho kiểu dài + pose chuyển động
CHUYEN_DONG = ('kiem', 'dao', 'tay_khong', 'thuong', 'bua')
VK = ['dung_im', 'kiem', 'dao', 'tay_khong', 'thuong', 'bua', 'quat']


def prompt(ma, vk, g):
    p = (f"Dress this bare figure as a real {'man' if g == 'nam' else 'woman'} wearing {SIL[ma]}. The silhouette of the garment must be clearly its own cut, not a plain tunic with trousers unless stated. "
         "Very pale ivory skin on hands and neck, blank featureless faceless face with no eyes no nose no mouth, exactly the same pose, position and size. "
         "All main cloth is flat solid medium teal, all trim and belt cloth flat solid saturated orange, other materials in natural colors, ink wash painting style with thin black outlines, "
         "perfectly uniform solid flat magenta background #ff00ff, no weapon, no props, no text.")
    if ma in LONG and vk in CHUYEN_DONG: p += ' ' + DONG
    return p


def dst(ma, vk, g):
    d = f'{L}/dung_im/{ma}' if vk == 'dung_im' else f'{L}/chien_dau/{ma}'; os.makedirs(d, exist_ok=True)
    return f'{d}/dung_im_{g}.png' if vk == 'dung_im' else f'{d}/{vk}_{g}.png'


def ve(vk):
    for ma in KIEU:
        for g in ('nu', 'nam'):
            fn = dst(ma, vk, g)
            if os.path.exists(fn): continue
            base = Image.open(f'{BASE}/{vk}_{g}.png').convert('RGB')
            comfy.edit(base, prompt(ma, vk, g), seed=60000 + NUM[ma] * 10 + VK.index(vk), steps=8).save(fn); print('ok', fn, flush=True)
    sheet(vk)


def sheet(vk):
    W, H = 192, 288; sh = Image.new('RGB', (len(KIEU) * W, 2 * (H + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for r, g in enumerate(('nu', 'nam')):
        for c, ma in enumerate(KIEU):
            fn = dst(ma, vk, g)
            if os.path.exists(fn): sh.paste(Image.open(fn).resize((W, H)), (c * W, r * (H + 16) + 16))
            d.text((c * W + 3, r * (H + 16) + 2), f'{c + 1:02d} {ma} {g}', fill=(0, 0, 0))
    out = f'{L}/dung_im/pose_dung_im.jpg' if vk == 'dung_im' else f'{L}/chien_dau/pose_{vk}.jpg'; sh.save(out, quality=86); print('->', out, flush=True)


def manifest():
    man = [{'id': f'HD.{k}.{g}.{"dung_im" if v == "dung_im" else "chien_dau." + v}', 'kieu': k, 'gioi': g, 'tu_the': 'dung_im' if v == 'dung_im' else 'chien_dau', 'loai_cam': None if v == 'dung_im' else v,
            'file': os.path.relpath(dst(k, v, g), L).replace(chr(92), '/'), 'duyet': 'chua_duyet'} for k in KIEU for v in VK for g in ('nu', 'nam') if os.path.exists(dst(k, v, g))]
    json.dump(man, open(L + '/chien_dau/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(man), 'ảnh trong manifest')


if __name__ == '__main__':
    for v in (sys.argv[1].split(',') if len(sys.argv) > 1 else VK): ve(v)
    manifest()
