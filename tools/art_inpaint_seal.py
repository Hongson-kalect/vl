"""Xoá con dấu nhạt ở góc dưới phải bg_town.png bằng ComfyUI inpaint (chạy sau art_fix.py)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anh'))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'art', 'bg_town.png')
im = Image.open(p).convert('RGB'); W, H = im.size
m = np.zeros((H, W)); m[672:712, 1238:1290] = 1; m = ndi.gaussian_filter(m, 4); m = (m / m.max()).clip(0, 1)
r = inpaint(im, Image.fromarray((m * 255).astype(np.uint8)), 'Chinese ink wash painting, grey tiled roof ridge and grey stone wall continuing seamlessly, plain empty area, no seal, no stamp, no text, no red mark.', 7, refmode=False)
out = (np.asarray(r.resize(im.size)).astype(float) * m[..., None] + np.asarray(im).astype(float) * (1 - m[..., None])).astype(np.uint8)
Image.fromarray(out).save(p); print('ok')
