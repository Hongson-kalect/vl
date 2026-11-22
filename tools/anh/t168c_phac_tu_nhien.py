"""t168c: đổi mặt nạ màu giả (t168) thành bản phác màu tự nhiên, mềm mép, có nhiễu -> đầu vào ổn định hơn cho ComfyUI."""
import os, numpy as np, json
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = r'D:\Code\Game\the_gioi\ban_do'
NAT = {'hai':(24,52,110),'ven_bien':(80,168,196),'dong_bang':(138,184,86),'thao_nguyen':(190,184,98),'rung':(58,108,54),
 'rung_ram':(28,78,44),'nui':(120,108,98),'nui_tuyet':(242,244,248),'bang_nguyen':(205,218,228),'sa_mac':(228,192,118),
 'hoang_mac':(158,118,80),'oc_dao':(70,170,110),'nui_lua':(112,44,34),'dam_lay':(84,92,56),'ho':(60,130,190),
 'dao':(196,176,112),'san_ho':(110,200,196)}
BIO = [b['id'] for b in json.load(open(r'D:\Code\Game\the_gioi\du_lieu\dia_hinh.json', encoding='utf8'))['sinh_thai']]
ids = np.asarray(Image.open(os.path.join(OUT, 'dia_hinh_id.png')))
pal = np.array([NAT[b] for b in BIO], np.float32)
img = pal[ids]
# mềm mép: làm mờ từng kênh, rồi thêm nhiễu hạt loang
img = np.stack([gaussian_filter(img[..., c], 7) for c in range(3)], -1)
rng = np.random.default_rng(5)
n = gaussian_filter(rng.standard_normal(ids.shape), 14) * 140 + gaussian_filter(rng.standard_normal(ids.shape), 4) * 25
img = (img + n[..., None] * 0.35).clip(0, 255).astype(np.uint8)
Image.fromarray(img).save(os.path.join(OUT, 'phac_tu_nhien.png'))
