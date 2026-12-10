"""Vẽ lại khung 3D theo nét 2D bằng FLUX.2 klein (2 ảnh tham chiếu: dáng + nhân vật). Chạy: python tools/thu/hy3d/ve_lai.py <khung.png> <ra.png> [seed]"""
import sys, os
sys.path.insert(0, 'tools/anh'); import comfy
from PIL import Image

def nen_trang(path, size=None):
    im = Image.open(path).convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('RGB')
    return im if not size else im.resize(size, Image.LANCZOS)

PROMPT2 = ("Image 1 is the character design (face, hair, outfit colors, ink-wash wuxia line art). Image 2 is a pose and camera-angle reference only. "
           "Draw the character of image 1 in exactly the body pose, limb positions, head direction and viewing angle shown in image 2. Do NOT copy the arms-out T-pose of image 1. Plain white background, full body.")
PROMPT = ("Redraw the character of image 2 in exactly the pose, body angle and viewing direction of image 1. "
          "Keep image 2's face, hair, clothing colors and its ink-wash wuxia comic line art. Plain white background, full body, same framing as image 1.")

def ve(pose, nv, prompt=PROMPT, seed=1, steps=4, dau_nv=False):
    n1, n2 = comfy.upload(pose), comfy.upload(nv)
    if dau_nv: n1, n2 = n2, n1
    g = comfy._base(prompt, pose.width, pose.height, seed, ref=n1, steps=steps)
    g['23'] = {'class_type': 'LoadImage', 'inputs': {'image': n2}}
    g['24'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['23', 0], 'vae': ['3', 0]}}
    g['25'] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': ['22', 0], 'latent': ['24', 0]}}
    g['5']['inputs']['conditioning'] = ['25', 0]
    return comfy.run(g, '13')

if __name__ == '__main__':
    pose = nen_trang(sys.argv[1]); nv = nen_trang('thu_tran_3d/xuong2n/mat_truoc.png', (768, 768))
    ve(pose, nv, prompt=PROMPT2 if os.environ.get('P2') else PROMPT, seed=int(sys.argv[3]) if len(sys.argv) > 3 else 1, dau_nv=bool(os.environ.get('P2'))).save(sys.argv[2])


PROMPT3 = ("Redraw image 2 as clean ink-wash wuxia comic art in exactly the same style, face, hair, clothing colors and line art as image 1. "
           "Keep image 2's exact pose, body angle, head direction and framing. Plain white background.")

def ve_i2i(pose, nv, prompt=PROMPT3, seed=1, steps=8, saltu=3):
    """img2img: khung 3D là latent khởi đầu (giữ dáng, góc, khung), ảnh nhân vật 2D là tham chiếu nét; saltu = số bước bỏ qua (denoise = 1 - saltu/steps)."""
    n1, n2 = comfy.upload(nv), comfy.upload(pose)
    g = comfy._base(prompt, pose.width, pose.height, seed, ref=n1, steps=steps)
    g['23'] = {'class_type': 'LoadImage', 'inputs': {'image': n2}}
    g['24'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['23', 0], 'vae': ['3', 0]}}
    g['25'] = {'class_type': 'ReferenceLatent', 'inputs': {'conditioning': ['22', 0], 'latent': ['24', 0]}}
    g['5']['inputs']['conditioning'] = ['25', 0]
    g['26'] = {'class_type': 'SplitSigmas', 'inputs': {'sigmas': ['7', 0], 'step': saltu}}
    g['11']['inputs']['sigmas'] = ['26', 1]; g['11']['inputs']['latent_image'] = ['24', 0]
    return comfy.run(g, '13')


PROMPT4 = ("Clean ink-wash wuxia comic illustration of a martial artist, bold clean black outlines, flat cel colors, detailed handsome adult male face. "
           "Keep the exact pose, body angle, head direction, clothing colors and framing. Plain white background.")

def ve_solo(img, prompt=PROMPT4, seed=1, steps=8, saltu=3):
    """img2img KHÔNG tham chiếu (tham chiếu làm lộ dáng chữ T): chỉ làm sạch / vẽ lại nét."""
    n2 = comfy.upload(img)
    g = comfy._base(prompt, img.width, img.height, seed, steps=steps)
    g['24'] = {'class_type': 'LoadImage', 'inputs': {'image': n2}}
    g['25'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['24', 0], 'vae': ['3', 0]}}
    g['26'] = {'class_type': 'SplitSigmas', 'inputs': {'sigmas': ['7', 0], 'step': saltu}}
    g['11']['inputs']['sigmas'] = ['26', 1]; g['11']['inputs']['latent_image'] = ['25', 0]
    return comfy.run(g, '13')

def cat_vuong(im, S=768, le=.08):
    """cắt vuông quanh người (nền trắng), trả (ảnh S×S, hộp) để dán lại."""
    bb = Image.eval(im.convert('L'), lambda v: 255 if v < 245 else 0).getbbox()
    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2; L = max(bb[2] - bb[0], bb[3] - bb[1]) * (1 + le * 2)
    box = (int(cx - L / 2), int(cy - L / 2), int(cx + L / 2), int(cy + L / 2))
    return im.crop(box).resize((S, S), Image.LANCZOS), box
