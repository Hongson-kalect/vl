# Template anime Illustrious: dựng mới theo phần kỹ thuật của workflow người dùng (model, LoRA, 3 lượt KSampler, sửa mặt); prompt viết mới.
import json, sys
from PIL import Image
import comfy
from t284_zimage_tre_zreal import RA
from t294_template import USER, wc, lora, o_lora

LORA = [("_illu\\_illu-People'sWorks_v9_Illusv1.0_128dim.safetensors", 0.7), ("_illu\\_illu-Shiiro's Styles.safetensors", 0.7),
        ('_illu\\_illu-lightingSlider.safetensors', 1.0), ('_illu\\_illu-DetailerILv2-000008.safetensors', 0.55),
        ('_illu\\_ilu-KRGRLv2-000003.safetensors', 0.55), ('_illu\\_illu-chrome-3d.safetensors', 0.4)]
DUONG = ('masterpiece, best quality, amazing quality, 1girl, solo, adult, mature female, __thanhha/anime_nhan_vat__, '
         '__thanhha/anime_trang_phuc__, __thanhha/anime_dang__, __thanhha/anime_canh__')
AM = 'lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, text, watermark, child, loli, nsfw, nude'


def n(loai, **vao):
    return {'class_type': loai, 'inputs': vao}


def ks(g, buoc, cfg, sampler, denoise, latent, seed=1):
    return n('KSampler', model=g['_m'], positive=['p', 0], negative=['am', 0], latent_image=latent, seed=seed, steps=buoc, cfg=cfg,
             sampler_name=sampler, scheduler='karras', denoise=denoise)


def graph():
    g = {'ck': n('CheckpointLoaderSimple', ckpt_name='illu-2.5D-8FP-lumachrome.safetensors')}
    g['_m'] = lora(g, 'ck', LORA)
    g['w'] = wc(DUONG)
    g['p'] = n('CLIPTextEncode', text=['w', 0], clip=['ck', 1])
    g['am'] = n('CLIPTextEncode', text=AM, clip=['ck', 1])
    g['co'] = n('EmptyLatentImage', width=832, height=1216, batch_size=1)
    g['k1'] = ks(g, 20, 6.0, 'dpmpp_2m_sde', 1.0, ['co', 0])
    g['k2'] = ks(g, 8, 7.0, 'dpmpp_2m', 0.5, ['k1', 0])
    g['len'] = n('LatentUpscaleBy', samples=['k2', 0], upscale_method='nearest-exact', scale_by=1.5)
    g['k3'] = ks(g, 6, 4.0, 'dpmpp_2m', 0.6, ['len', 0])
    g['d'] = n('VAEDecode', samples=['k3', 0], vae=['ck', 2])
    g['sam'] = n('SAMLoader', model_name='sam_vit_b_01ec64.pth', device_mode='AUTO')
    g['yolo'] = n('UltralyticsDetectorProvider', model_name='bbox/face_yolov8m.pt')
    g['mat'] = n('FaceDetailer', image=['d', 0], model=g['_m'], clip=['ck', 1], vae=['ck', 2], positive=['p', 0], negative=['am', 0],
                 bbox_detector=['yolo', 0], sam_model_opt=['sam', 0], guide_size=360, guide_size_for=True, max_size=768, seed=1,
                 steps=20, cfg=8.0, sampler_name='euler', scheduler='normal', denoise=0.5, feather=5, noise_mask=True,
                 force_inpaint=False, bbox_threshold=0.5, bbox_dilation=15, bbox_crop_factor=3.0, sam_detection_hint='center-1',
                 sam_dilation=0, sam_threshold=0.93, sam_bbox_expansion=0, sam_mask_hint_threshold=0.7,
                 sam_mask_hint_use_negative='False', drop_size=10, wildcard='', cycle=1)
    g['bat'] = n('PrimitiveBoolean', value=True)
    g['sw'] = n('ComfySwitchNode', switch=['bat', 0], on_false=['d', 0], on_true=['mat', 0])
    g['ra'] = n('SaveImage', images=['sw', 0], filename_prefix='thanhha/anime_illu')
    del g['_m']
    return g


COT = [('① Nội dung', '#3f789e', [('w', 'Prompt + wildcard (tag tiếng Anh)', 480, 380), ('am', 'Prompt âm', 480, 170), ('co', 'Cỡ ảnh gốc', 480, 110),
                                  ('k1', 'Vẽ gốc: seed, số bước', 480, 280)]),
       ('② LoRA (strength 0 = tắt)', '#8e5ea2', o_lora(LORA)),
       ('③ Sửa mặt', '#a1773a', [('bat', 'Sửa mặt: bật / tắt', 320, 60), ('ck', 'Model (checkpoint)', 320, 130)]),
       ('④ Kết quả', '#3a8a4e', [('ra', 'Ảnh', 620, 940)])]

if __name__ == '__main__':
    import time
    for i, manh in enumerate((None, 0.0)):
        g = graph()
        if manh is not None:
            for k in range(1, len(LORA) + 1):
                g[f'L{k}']['inputs']['strength_model'] = manh
        t = time.time()
        comfy.run(g, 'ra').save(f'{RA}/anime_{i}.png')
        print('lora', 'bat' if manh is None else 'tat', round(time.time() - t, 1), 's', flush=True)
    a, b = (Image.open(f'{RA}/anime_{i}.png').convert('RGB') for i in (0, 1))
    c = Image.new('RGB', (1020, 745))
    c.paste(a.resize((510, 745)), (0, 0))
    c.paste(b.resize((510, 745)), (510, 0))
    c.save(f'{RA}/b_anime.jpg', quality=90)
    json.dump({'7_anime_illustrious': {'g': graph(), 'cot': COT}}, open(USER + 'thanhha_tam_wf.json', 'w', encoding='utf-8'), ensure_ascii=False)
