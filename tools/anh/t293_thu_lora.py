# Thử LoRA thêm trên nền Z-Real (res_multistep/simple, gốc 8 + vẽ lại 3, không ghép mặt). Dùng: t293_thu_lora.py
import os, time
import comfy
from t284_zimage_tre_zreal import RA
from t290_buoc_ve_goc import luoi, nhanh
from t292_goc_x_velai import CANH, g_

LORA = 'D:/AI/A/ComfyUI/models/loras/'
# (nhãn, [(file, độ mạnh)], chữ thêm vào đầu prompt)
BO = [
    ('khong them', [], ''),
    ('detail +1', [('Z-Detail-Slider.safetensors', 1.0)], ''),
    ('detail +2', [('Z-Detail-Slider.safetensors', 2.0)], ''),
    ('perfection 0.8', [('Hands_+_Feet_+_skin_v1.1.safetensors', 0.8)], 'ultra detailed, detailed photorealistic cinematic style, '),
    ('hanfu 0.8', [('zyd232_Hanfu_WeiJin_BanXiu_RuQun.safetensors', 0.8)], 'wearing hanfu WeiJin_BanXiu_RuQun, '),
]


def g_lora(ten, loras, them):
    g = g_(ten, 8, 3)
    g['z4']['inputs']['text'] = them + g['z4']['inputs']['text']
    truoc = g['z10']['inputs']['model']
    for i, (f, m) in enumerate(loras):
        g[f'L{i}'] = {'class_type': 'LoraLoaderModelOnly', 'inputs': {'model': truoc, 'lora_name': f, 'strength_model': m}}
        truoc = [f'L{i}', 0]
    g['z10']['inputs']['model'] = truoc
    return g


if __name__ == '__main__':
    co = [b for b in BO if all(os.path.exists(LORA + f) for f, _ in b[1])]
    for ten in CANH:
        ds = []
        for nhan, loras, them in co:
            t = time.time()
            im = comfy.run(g_lora(ten, loras, them), 'h9').convert('RGB')
            t = round(time.time() - t, 1)
            im.save(f'{RA}/l_{ten}_{nhan.replace(" ", "_")}.png')
            ds.append((im, f'{nhan}  {t}s'))
            print(ten, nhan, t, 's', flush=True)
        luoi(ds, f'b_l_{ten}', len(ds), (340, 604))
