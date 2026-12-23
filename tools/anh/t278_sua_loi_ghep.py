# Cảnh chân dung cận của người dùng: klein bê áo + khung hình từ ảnh mẫu sang. So lời ghép cũ/mới và ảnh mẫu nguyên/cắt sát đầu.
from PIL import Image
import comfy
from t269_hires_giu_mat import GOC, bang
from t274_ghep_nhan_vat import RA
from t276_mot_flow_nhieu_mau import mot_flow

CANH = ('z-realism. A cinematic, pensive portrait of a young woman with dark hair and pale skin, illuminated by strong, high-contrast afternoon sunlight. '
        'Chiaroscuro lighting: one side of her face is bathed in soft golden light while the other remains in deep, moody shadow. Hazy, ethereal atmosphere '
        'with a soft bloom effect on the highlights. Stray hair strands are catching the light and blowing across her face. Looking upwards with a melancholic '
        'expression. 35mm film photography, fine grain, nostalgic vintage aesthetic, muted tones, high detail on skin texture.')
SEED = 97611688318574
MOI = ('Image 1 is the photo to edit. Change only who the woman is: give her the face and hairstyle of the woman in image 2. '
       'Keep the exact framing and close-up crop of image 1, the same head size, head angle, gaze direction and expression, the same clothing, '
       'lighting, shadows on the face, film grain and colour grading. Take nothing else from image 2. Photorealistic.')


def flow(mat, moi, seed=SEED):
    g = mot_flow(CANH, [mat], seed)
    g['z7']['inputs']['sampler_name'] = 'euler_ancestral'
    if moi:
        g['4']['inputs']['text'] = MOI
    return g


if __name__ == '__main__':
    goc = Image.open(GOC).convert('RGB')
    W, H = goc.size
    dau = goc.crop((int(.25 * W), int(.05 * H), int(.75 * W), int(.40 * H)))
    dau = dau.resize((768, round(768 * dau.height / dau.width)), Image.LANCZOS)
    dau.save(f'{RA}/mat_cat_dau.png')
    mats = {'nguyen': comfy.upload(goc, 'thanhha_mat_hu_cau.png'), 'dau': comfy.upload(dau, 'thanhha_mat_cat_dau.png')}
    ra = {}
    for m, ten in mats.items():
        for moi in (False, True):
            ma = f'{m}_{"moi" if moi else "cu"}'
            g = flow(ten, moi)
            comfy.run(g, '13').save(f'{RA}/l_{ma}.png')
            if not ra:
                comfy.run(g, 'z9').save(f'{RA}/l_canh.png')
            ra[ma] = f'{RA}/l_{ma}.png'
            print(ma, flush=True)
    bang('b_loi', [('canh Z-Image', [f'{RA}/l_canh.png']), ('anh nguyen, loi cu', [ra['nguyen_cu']]), ('anh nguyen, loi moi', [ra['nguyen_moi']]),
                   ('cat dau, loi cu', [ra['dau_cu']]), ('cat dau, loi moi', [ra['dau_moi']])], (320, 424), RA)
