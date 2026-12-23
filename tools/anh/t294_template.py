# Dựng 6 template ComfyUI (graph API + bố cục). Ghi ra thanhha_tam_wf.json để trang ComfyUI nạp và lưu.
import json
from t266_zimage import zimage
from t275_ghep_2_model import hai_model, KLEIN, F3
from t288_workflow_20 import graph, MAT

USER = 'D:/AI/A/ComfyUI/user/default/'
CHON = 'Select the Wildcard to add to the text'


def wc(text, seed=1):
    return {'class_type': 'ImpactWildcardProcessor', 'inputs': {'wildcard_text': text, 'populated_text': '', 'mode': 'populate',
                                                                'seed': seed, 'Select to add Wildcard': CHON}}


def lora(g, goc, ds, ten='L'):
    """Chuỗi LoRA sau node model `goc`; trả liên kết model cuối."""
    truoc = [goc, 0]
    for i, (f, m) in enumerate(ds, 1):
        g[f'{ten}{i}'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': truoc, 'lora_name': f, 'strength_model': m}}
        truoc = [f'{ten}{i}', 0]
    return truoc


def o_lora(ds):
    return [(f'L{i}', f'LoRA {i}', 400, 90) for i in range(1, len(ds) + 1)]


def t1():
    g = graph(False)
    del g['15']
    g['w'] = wc('__thanhha/canh__，__thanhha/dang__，__thanhha/goc_may__，__thanhha/nhan_vat__，__thanhha/trang_phuc__，__thanhha/toc__，__thanhha/phong_cach__')
    g['z4']['inputs']['text'] = ['w', 0]
    ds = [('Z-Real-v1.0.safetensors', 1.0), ('Z-Detail-Slider.safetensors', 0.0), ('Z-Detail-Slider.safetensors', 0.0)]
    g['z10']['inputs']['model'] = lora(g, 'z1', ds)
    g['z7']['inputs'].update(sampler_name='res_multistep', scheduler='simple', steps=5)
    g['h7']['inputs'].update(sampler_name='res_multistep', scheduler='simple', steps=3, denoise=0.3)
    g['a1']['inputs']['image'] = MAT
    g['z9']['inputs']['filename_prefix'] = 'thanhha/ve_goc'
    g['h9']['inputs']['filename_prefix'] = 'thanhha/ve_net'
    cot = [('① Nội dung', '#3f789e', [('w', 'Prompt + wildcard (mode fixed để tự gõ ở ô dưới)', 520, 460), ('z6', 'Cỡ ảnh gốc', 520, 110),
                                      ('z7', 'Vẽ gốc: seed, 5 bước', 520, 280)]),
           ('② LoRA (strength 0 = tắt)', '#8e5ea2', o_lora(ds)),
           ('③ Đổi mặt + làm nét', '#a1773a', [('18', 'Đổi mặt: bật / tắt', 340, 60), ('a1', 'Ảnh mặt mẫu', 340, 340),
                                               ('4', 'Lệnh đổi mặt', 340, 160), ('h7', 'Vẽ lại: 3 bước, denoise 0.3', 340, 280)]),
           ('④ Kết quả', '#3a8a4e', [('h9', 'Ảnh cuối 1.5×', 560, 1000)]),
           ('Ảnh gốc', '#555', [('z9', 'Trước khi làm nét', 380, 700)])]
    return g, cot


def t2():
    g = hai_model('example.png', MAT, 'doi_toc')
    g['f4' if 'f4' in g else '4']['class_type']  # kiểm tra nhánh FLUX 3 có mặt
    g['4']['inputs']['text'] = KLEIN['doi_toc']
    g['f4']['inputs']['text'] = F3['giu_toc']
    klein, f3 = g.pop('13')['inputs']['images'], g.pop('f9')['inputs']['images']
    g['k'] = {'class_type': 'PrimitiveBoolean', 'inputs': {'value': False}}
    g['sw'] = {'class_type': 'ComfySwitchNode', 'inputs': {'switch': ['k', 0], 'on_false': klein, 'on_true': f3}}
    g['ra'] = {'class_type': 'SaveImage', 'inputs': {'images': ['sw', 0], 'filename_prefix': 'thanhha/doi_mat'}}
    # ảnh đích quá lớn thì chậm / tràn VRAM: thu về số triệu điểm ảnh chọn được (cả hai nhánh dùng chung)
    for n in g.values():
        n['inputs'] = {a: (['co', 0] if b == ['20', 0] else b) for a, b in n['inputs'].items()}
    g['co'] = {'class_type': 'ImageScaleToTotalPixels', 'inputs': {'image': ['20', 0], 'upscale_method': 'lanczos', 'megapixels': ['mp', 0], 'resolution_steps': 16}}
    g['mp'] = {'class_type': 'PrimitiveFloat', 'inputs': {'value': 1.6}}
    g['f12']['inputs']['resolution.megapixels'] = ['mp', 0]
    cot = [('① Ảnh vào', '#3f789e', [('20', 'Ảnh cần đổi mặt', 400, 480), ('23', 'Ảnh mặt mẫu', 400, 400), ('mp', 'Cỡ xử lý (triệu điểm ảnh)', 400, 60)]),
           ('② Tuỳ chọn', '#a1773a', [('k', 'Tắt: FLUX 2 (đổi cả tóc) / Bật: FLUX 3 (giữ tóc)', 440, 60),
                                      ('4', 'Lệnh cho FLUX 2 klein', 440, 200), ('f4', 'Lệnh cho FLUX 3', 440, 200)]),
           ('③ Kết quả', '#3a8a4e', [('ra', 'Ảnh đã đổi mặt', 600, 900)])]
    return g, cot


def t3(cu):
    g = cu['04_klein_sua_anh']
    ds = [('klein4b_kleinreal.safetensors', 0.0), ('klein4b_rh_skin.safetensors', 0.0), ('klein4b_consistence_edit.safetensors', 0.0)]
    g['5']['inputs']['model'] = lora(g, '1', ds)
    g['w'] = wc('Change the clothes to __thanhha/mau_ao__ hanfu. Keep the face, pose and background unchanged.')
    g['4']['inputs']['text'] = ['w', 0]
    cot = [('① Ảnh và lệnh', '#3f789e', [('20', 'Ảnh cần sửa', 440, 480), ('w', 'Lệnh sửa (tiếng Anh)', 440, 320), ('9', 'Seed', 440, 90)]),
           ('② LoRA (strength 0 = tắt)', '#8e5ea2', o_lora(ds)),
           ('③ Kết quả', '#3a8a4e', [('13', 'Ảnh đã sửa', 600, 900)])]
    return g, cot


def t4(cu):
    g = cu['05_klein_inpaint']
    g['4']['inputs']['text'] = 'Add a small white songbird perched on the branch.'
    cot = [('① Ảnh, vùng vẽ, lệnh', '#3f789e', [('20', 'Chuột phải > Open in MaskEditor để tô vùng vẽ lại', 520, 600), ('4', 'Lệnh cho vùng tô (Add ... / Change ...)', 520, 180),
                                              ('9', 'Seed', 520, 90)]),
           ('② Kết quả', '#3a8a4e', [('13', 'Ảnh sau vẽ lại', 600, 900)])]
    return g, cot


def t5(cu):
    g = cu['01_krea2_ve_anh']
    ds = [('krea2_darkbrush.safetensors', 0.0), ('krea2_softwatercolor.safetensors', 0.0)]
    g['7']['inputs']['model'] = lora(g, '1', ds)
    g['w'] = wc('__thanhha/muc_phong_cach__, __thanhha/muc_canh__')
    g['4']['inputs']['text'] = ['w', 0]
    cot = [('① Nội dung', '#3f789e', [('w', 'Prompt + wildcard (tiếng Anh)', 480, 380), ('6', 'Cỡ ảnh', 480, 110), ('7', 'Seed, số bước', 480, 280)]),
           ('② LoRA (strength 0 = tắt)', '#8e5ea2', o_lora(ds)),
           ('③ Kết quả', '#3a8a4e', [('9', 'Ảnh', 760, 560)])]
    return g, cot


def t6(cu):
    g = cu['18_zimage_go_tieng_viet']
    cot = [('① Gõ tiếng Việt', '#3f789e', [('dv', 'Mô tả cảnh bằng tiếng Việt', 460, 220), ('d4', 'Bản tiếng Anh máy dịch ra', 460, 220),
                                          ('6', 'Cỡ ảnh', 460, 110), ('7', 'Seed', 460, 280)]),
           ('② Từ điển cho máy dịch', '#a1773a', [('dl', 'Lệnh dịch + từ hay sai', 420, 420)]),
           ('③ Kết quả', '#3a8a4e', [('9', 'Ảnh', 600, 820)])]
    return g, cot


def tat_ca():
    cu = json.load(open(USER + 'thanhha_tam_cu.json', encoding='utf-8'))
    return {'1_ve_zimage': t1(), '2_doi_mat_flux': t2(), '3_sua_anh_klein': t3(cu), '4_ve_lai_vung_klein': t4(cu),
            '5_ve_krea2': t5(cu), '6_zimage_go_tieng_viet': t6(cu)}


if __name__ == '__main__':
    ra = {k: {'g': g, 'cot': cot} for k, (g, cot) in tat_ca().items()}
    json.dump(ra, open(USER + 'thanhha_tam_wf.json', 'w', encoding='utf-8'), ensure_ascii=False)
    for k, v in ra.items():
        thieu = [i for _, _, ds in v['cot'] for i, *_ in ds if i not in v['g']]
        print(k, len(v['g']), 'thieu', thieu, [x for x in ('20', '23') if x in v['g']] if k == '2_doi_mat_flux' else '')
