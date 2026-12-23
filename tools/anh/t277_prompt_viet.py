# Z-Image đọc prompt tiếng Việt tới đâu: cùng nội dung, cùng seed, tiếng Việt so với tiếng Anh.
import os
import comfy
from t266_zimage import zimage
from t269_hires_giu_mat import bang

RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'viet')
BAI = [('ba_hang', 'Một bà cụ bán hàng rong đội nón lá, gánh hai thúng xoài chín vàng, đi qua cầu gỗ lúc sáng sớm có sương, ảnh chụp thực tế',
        'An elderly woman street vendor wearing a conical leaf hat, carrying two baskets of ripe yellow mangoes on a shoulder pole, crossing a wooden bridge in the misty early morning, realistic photograph'),
       ('chang_trai', 'Một chàng trai mặc áo dài màu xanh rêu đang thổi sáo, ngồi trên lưng con trâu đen giữa ruộng lúa chín, hoàng hôn',
        'A young man in a moss green ao dai playing a bamboo flute, sitting on the back of a black water buffalo in a ripe rice field at sunset'),
       ('dem', 'Ba cái đèn lồng đỏ treo trước quán nước, một con mèo trắng nằm ngủ trên ghế tre, trời mưa đêm, không có người',
        'Three red lanterns hanging in front of a small tea stall, a white cat sleeping on a bamboo chair, rainy night, no people')]

if __name__ == '__main__':
    os.makedirs(RA, exist_ok=True)
    for i, (ma, vi, en) in enumerate(BAI):
        comfy.run(zimage(vi, 896, 1216, 60 + i), '9').save(f'{RA}/{ma}_vi.png')
        comfy.run(zimage(en, 896, 1216, 60 + i), '9').save(f'{RA}/{ma}_en.png')
        print(ma, flush=True)
    bang('bang', [('tieng Viet', [f'{RA}/{m}_vi.png' for m, *_ in BAI]), ('tieng Anh', [f'{RA}/{m}_en.png' for m, *_ in BAI])], (360, 480), RA)


# --- Dịch prompt sang tiếng Anh ngay trong ComfyUI (node TextGenerate có sẵn, không cần mạng) ---
LENH = ('Translate the following Vietnamese image description into English. Keep every detail, colour, number and object exactly; '
        'do not add anything. Reply with the English translation only.\n'
        'Use this glossary: con trâu = water buffalo; nón lá = conical leaf hat; xanh rêu = moss green; quán nước = small roadside tea stall; '
        'đòn gánh = shoulder pole with two hanging baskets; áo dài = ao dai; chàng trai = young man; cô gái = young woman.\n\n')


def dich_nut(vi, model='qwen_3_4b.safetensors', kieu='lumina2'):
    """Graph dịch: node 'd4' trả chuỗi tiếng Anh."""
    return {'d1': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': model, 'type': kieu, 'device': 'default'}},
            'd2': {'class_type': 'StringConcatenate', 'inputs': {'string_a': LENH, 'string_b': vi, 'delimiter': ''}},
            'd3': {'class_type': 'TextGenerate', 'inputs': {'clip': ['d1', 0], 'prompt': ['d2', 0], 'max_length': 300,
                                                          'sampling_mode': 'off', 'thinking': False, 'use_default_template': True}},
            'd4': {'class_type': 'PreviewAny', 'inputs': {'source': ['d3', 0]}}}


def chay_chu(g, node='d4'):
    import json, time, urllib.request
    req = urllib.request.Request('http://127.0.0.1:8188/prompt', json.dumps({'prompt': g}).encode(), {'Content-Type': 'application/json'})
    try:
        pid = json.load(urllib.request.urlopen(req))['prompt_id']
    except urllib.error.HTTPError as e:
        return 'LOI ' + e.read().decode()[:600]
    while True:
        h = json.load(urllib.request.urlopen('http://127.0.0.1:8188/history/' + pid)).get(pid)
        if h:
            if h['status']['status_str'] != 'success':
                return 'LOI ' + json.dumps(h['status']['messages'][-1])[:600]
            return h['outputs'][node]['text'][0]
        time.sleep(0.5)


def zimage_viet(vi, w=896, h=1216, seed=60):
    """Gõ tiếng Việt -> dịch (qwen3vl 4B + bảng từ) -> Z-Image. Ảnh ra node '9', câu tiếng Anh node 'd4'."""
    g = zimage('', w, h, seed)
    g.update(dich_nut('', 'qwen3vl_4b_fp8_scaled.safetensors', 'krea2'))
    g['dv'] = {'class_type': 'PrimitiveStringMultiline', 'inputs': {'value': vi}}
    g['dl'] = {'class_type': 'PrimitiveStringMultiline', 'inputs': {'value': LENH}}
    g['d2']['inputs'].update({'string_a': ['dl', 0], 'string_b': ['dv', 0]})
    g['4']['inputs']['text'] = ['d3', 0]
    g['9']['inputs']['filename_prefix'] = 'thanhha/zimage_viet'
    return g
