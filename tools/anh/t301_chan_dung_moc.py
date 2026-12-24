"""t301: chân dung nét mới bản mộc cho mẫu giao diện (the_gioi/190 §4.0 bản 6): ghép lại từ lớp gốc (hàm của ghep_thu/xuat_thon.py), lấy tới thắt lưng, bớt bóng, gộp mảng màu, hạ màu, thêm thớ giấy; giữ nét mực.
Chạy: D:\\AI\\thu-see-through\\venv\\Scripts\\python tools/anh/t301_chan_dung_moc.py [mã…]   Ra: demo/xem/cd/<mã>.webp (nền trong, 640x905) + bảng so ở figure_lib/mau_2d/bang_cd.jpg. Không đụng demo/thon/cd."""
import os, sys, cv2, numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/'); R = H + '/../../demo/xem/cd/'; os.makedirs(R, exist_ok=True)
G = {'__file__': H + '/ghep_thu/xuat_thon.py'}; exec(open(G['__file__'], encoding='utf-8').read().split('\ntat = ')[0], G)     # chỉ lấy hàm và bảng người, không chạy phần ghi file
HOP, CO = (200, 30, 1084, 1280), (640, 905); W0, H0 = CO
rs = np.random.RandomState(5); n = lambda s: cv2.resize(cv2.GaussianBlur(rs.rand(H0 // s + 2, W0 // s + 2).astype(np.float32), (0, 0), 1), CO, interpolation=cv2.INTER_CUBIC)
GIAY = (n(1) - .5) * 1.0 + (n(3) - .5) * .7 + (n(24) - .5) * .5                      # thớ giấy: hạt mịn, hạt vừa, loang rộng
def moc(im):
    a = np.array(im); al = a[..., 3]; rgb = a[..., :3].copy(); m = al > 8
    rgb[~m] = np.median(rgb[m], axis=0)                                                 # tránh nền đen lem vào mép khi lọc
    # nét mực: điểm tối hơn hẳn quanh nó
    L0 = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB)[..., 0].astype(np.float32); net = np.clip((cv2.morphologyEx(L0, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) - L0 - 14) / 60, 0, 1)
    # mảng màu: lọc giữ mép nhiều lượt rồi hạ chỗ sáng về mức da/vải quanh nó (mất đốm bóng)
    s = rgb
    for _ in range(4): s = cv2.bilateralFilter(s, 0, 22, 7)
    lab = cv2.cvtColor(s, cv2.COLOR_RGB2LAB).astype(np.float32); L = lab[..., 0]
    nen = cv2.GaussianBlur(cv2.medianBlur(np.clip(L, 0, 255).astype(np.uint8), 41).astype(np.float32), (0, 0), 7); L = np.where(L > nen, nen + (L - nen) * .4, nen + (L - nen) * .8)      # so với mức giữa quanh điểm: hạ đốm sáng mạnh, nâng bóng đổ nhẹ
    b = L / 24; k = np.floor(b); L = (k + np.clip((b - k - .3) / .4, 0, 1)) * 24 * .5 + L * .5          # bậc sáng tối mềm, như lớp màu nước chồng nhau
    lab[..., 0] = np.clip(L * .84 + 38, 0, 238); C = lab[..., 1:] - 128; lab[..., 1:] = 128 + C * .7 + np.array([.5, 4])
    c = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB).astype(np.float32)
    c = c * (1 + GIAY[..., None] * .17); muc = np.array([44, 36, 30], np.float32); c = c * (1 - net[..., None] * .85) + muc * net[..., None] * .85
    return Image.fromarray(np.dstack([np.clip(c, 0, 255), al]).astype(np.uint8), 'RGBA')
if __name__ == '__main__':
    tat = {**{k: (G['ghep'], v) for k, v in G['NG'].items()}, **{k: (G['nguyen'], v) for k, v in G['NGUYEN'].items()}}; ds = sys.argv[1:] or list(tat); B = Image.new('RGB', (W0 * 5, H0 * 2), (232, 223, 200))
    for i, k in enumerate(ds):
        f, v = tat[k]; goc = f(v).crop(HOP).resize(CO, Image.LANCZOS); m = moc(goc); m.save(R + k + '.webp', quality=86)
        if i < 5: B.paste(goc, (i * W0, 0), goc); B.paste(m, (i * W0, H0), m)
    B.resize((B.width // 2, B.height // 2), Image.LANCZOS).save(H + '/figure_lib/mau_2d/bang_cd.jpg', quality=90)
    # nền chìm dùng chung cho mọi người: giấy cũ + núi mực rất nhạt
    nui = cv2.GaussianBlur(np.array(Image.open(H + '/../../demo/thon/cd/nen_duong.webp').convert('L').resize((W0, H0), Image.LANCZOS)).astype(np.float32), (0, 0), 1.6); nui = np.clip((nui - np.percentile(nui, 2)) / (np.percentile(nui, 90) - np.percentile(nui, 2)), 0, 1)
    y, x = np.mgrid[0:H0, 0:W0]; toi = 1 - .16 * np.clip(np.hypot((x - W0 / 2) / W0, (y - H0 / 2) / H0) * 1.6 - .35, 0, 1)
    Image.fromarray(np.clip(np.array([226, 214, 186], np.float32) * (1 - .17 * (1 - nui[..., None])) * (1 + GIAY[..., None] * .2) * toi[..., None], 0, 255).astype(np.uint8)).save(R + 'nen.webp', quality=80)
