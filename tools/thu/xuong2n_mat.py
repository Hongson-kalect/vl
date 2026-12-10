"""Mặt TRƯỚC / SAU LƯNG (một hình liền, dáng chữ T) cho chiêu xoay người ở thu_tran_3d/dau.html.
Vào: ảnh FLUX nền trắng. Tách nền, khép hai chân, cắt sát, in toạ độ để đặt đúng cỡ nhân vật nhìn ngang.
Chạy: D:/AI/thu-see-through/venv/Scripts/python tools/thu/xuong2n_mat.py <anh_vao> <truoc|sau>"""
import sys, os
import numpy as np, cv2
from PIL import Image

RA = os.path.join(os.path.dirname(__file__), '..', '..', 'thu_tran_3d', 'xuong2n')
a = np.array(Image.open(sys.argv[1]).convert('RGB'))
h, w = a.shape[:2]
trang = (a.min(axis=2) > 238).astype(np.uint8)
k, nhan, st, _ = cv2.connectedComponentsWithStats(trang, connectivity=4)
bien = set(nhan[0]) | set(nhan[-1]) | set(nhan[:, 0]) | set(nhan[:, -1])
nen = np.isin(nhan, [i for i in range(1, k) if i in bien or st[i, 4] > 1500])
alpha = cv2.erode((~nen).astype(np.uint8) * 255, np.ones((3, 3), np.uint8))
r = np.dstack([a, cv2.GaussianBlur(alpha, (3, 3), 0)])

ys, xs = np.nonzero(alpha)
tren, duoi, giua = ys.min(), ys.max(), w // 2
# khép chân: từ đáy quần trở xuống, nửa trái dịch phải, nửa phải dịch trái, nhiều dần về phía bàn chân
hang = int(tren + (duoi - tren) * .6)
cot = np.nonzero(alpha[duoi - 40:duoi].any(axis=0))[0]
tamT, tamP = cot[cot < giua].mean(), cot[cot >= giua].mean()
lech = max(0, ((tamP - tamT) - (cot.max() - cot.min()) * .30) / 2)
kq = r.copy(); kq[hang:] = 0
for y in range(hang, h):
    d = int(round(lech * min(1, (y - hang) / max(1, duoi - 60 - hang))))
    for nua, buoc in ((slice(0, giua), d), (slice(giua, w), -d)):
        dong = np.zeros_like(r[y]); dong[nua] = r[y, nua]
        dong = np.roll(dong, buoc, axis=0)
        che = dong[:, 3] > kq[y, :, 3]
        kq[y][che] = dong[che]

ys, xs = np.nonzero(kq[..., 3] > 30)
x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
# bàn tay hai đầu: tâm điểm ảnh trong dải 40 px ngoài cùng
tay = []
for cotx in (slice(x0, x0 + 40), slice(x1 - 40, x1)):
    yy = np.nonzero(kq[:, cotx, 3] > 30)[0]
    tay.append([int((cotx.start + cotx.stop) / 2 - x0), int(yy.mean() - y0)])
Image.fromarray(kq[y0:y1, x0:x1]).save(f'{RA}/mat_{sys.argv[2]}.png', optimize=True)
print({'rong': int(x1 - x0), 'cao': int(y1 - y0), 'truc': int(giua - x0), 'tay': tay})
