# Đo thời gian, VRAM, RAM của klein / Krea 2 / Anima ở cùng cỡ ảnh. ComfyUI phải đang chạy ở 8188.
import json, os, threading, time, subprocess, urllib.request
import comfy
from t257_krea2_wf import krea, klein
from t259_anima_selfie import anima

W, H = 896, 1216
P = 'portrait of an adult woman with long black hair, red and white jacket, old town street with lanterns, golden hour'


def anima1(seed):  # chỉ lượt 1, không phóng 1.5x
    g = anima(P, W, H, seed)
    del g['11'], g['12']
    g['8']['inputs']['samples'] = ['7', 0]
    return g


DS = [('klein 4B, 4 buoc', lambda s: (klein(P, W, H, s), '13')),
      ('Krea 2 Turbo, 8 buoc', lambda s: (krea(P, W, H, s), '9')),
      ('Anima DeltaMix, 15 buoc', lambda s: (anima1(s), '9')),
      ('Anima DeltaMix, 2 luot 15+6 (x1.5)', lambda s: (anima(P, W, H, s), '9')),
      ('Anima miAnima, 2 luot 15+6 (x1.5)', lambda s: (anima(P, W, H, s, unet='miAnimaModels_v20.safetensors'), '9'))]


def do_nho():
    v = int(subprocess.check_output(['nvidia-smi', '--query-gpu=memory.used', '--format=csv,noheader,nounits']).split()[0])
    s = json.loads(urllib.request.urlopen(comfy.H + '/system_stats').read())['system']
    return v / 1024, (s['ram_total'] - s['ram_free']) / 2**30


def giai_phong():
    urllib.request.urlopen(urllib.request.Request(comfy.H + '/free', data=json.dumps({'unload_models': True, 'free_memory': True}).encode(),
                                                  headers={'Content-Type': 'application/json'}))
    time.sleep(8)


def chay(g, ra):
    dinh = list(do_nho())
    xong = threading.Event()

    def theo():
        while not xong.is_set():
            v, r = do_nho()
            dinh[0], dinh[1] = max(dinh[0], v), max(dinh[1], r)
            xong.wait(0.5)
    t = threading.Thread(target=theo); t.start()
    t0 = time.time()
    try:
        comfy.run(g, ra)
    finally:
        xong.set(); t.join()
    return time.time() - t0, dinh[0], dinh[1]


if __name__ == '__main__':
    kq = []
    for ten, f in DS:
        giai_phong()
        v0, r0 = do_nho()
        lan = [chay(*f(100 + i)) for i in range(3)]
        d = {'ten': ten, 'lan_dau_s': round(lan[0][0], 1), 'sau_do_s': round((lan[1][0] + lan[2][0]) / 2, 1),
             'vram_dinh_GB': round(max(x[1] for x in lan), 1), 'vram_nen_GB': round(v0, 1),
             'ram_may_dinh_GB': round(max(x[2] for x in lan), 1), 'ram_tang_GB': round(max(x[2] for x in lan) - r0, 1)}
        print(json.dumps(d), flush=True)
        kq.append(d)
    ra = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'do_model.json')
    json.dump(kq, open(ra, 'w'), indent=1)
