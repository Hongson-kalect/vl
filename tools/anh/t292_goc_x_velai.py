# Full flow (không ghép mặt), cả vẽ gốc lẫn vẽ lại dùng res_multistep/simple: số bước gốc x số bước vẽ lại.
import time
import comfy
from t284_zimage_tre_zreal import RA
from t287_nam_dang import NV, DUOI
from t288_workflow_20 import graph
from t290_buoc_ve_goc import luoi, nhanh

CANH = {
    'phong': ('深秋的红枫林，石阶小径，落叶纷飞，她提着裙摆走下石阶，回头看向镜头，全身像，午后暖阳', 211),
    'mai': ('冬日雪后的梅园，红梅盛开，枝头积雪，古亭一角，她站在梅树下抬手轻抚花枝，半身到全身像，清冷天光', 853),
}
CAU = [(8, 3), (5, 3), (8, 5), (5, 5)]  # xen kẽ số bước gốc để lượt sau không dùng lại ảnh gốc trong cache


def g_(ten, a, b):
    canh, seed = CANH[ten]
    g = graph(False, seed, canh + '，' + NV + DUOI)
    for k, n in (('z7', a), ('h7', b)):
        g[k]['inputs'].update(sampler_name='res_multistep', scheduler='simple', steps=n)
    g['h9']['inputs']['filename_prefix'] = 'thanhha/t292'
    return nhanh(g, 'h9')


if __name__ == '__main__':
    comfy.run(g_('mai', 4, 2), 'h9')  # nạp sẵn model
    for ten in CANH:
        kq = {}
        for a, b in CAU:
            t = time.time()
            im = comfy.run(g_(ten, a, b), 'h9').convert('RGB')
            t = round(time.time() - t, 1)
            im.save(f'{RA}/k_{ten}_{a}_{b}.png')
            kq[(a, b)] = (im, f'goc {a} + ve lai {b}   {t}s')
            print(ten, a, b, t, 's', flush=True)
        luoi([kq[k] for k in ((5, 3), (5, 5), (8, 3), (8, 5))], f'b_k_{ten}')
