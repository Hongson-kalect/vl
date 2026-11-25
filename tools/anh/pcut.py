"""Tách MỘT bộ phận (brows/eyes/nose/mouth) từ ảnh inpaint chỉ vẽ bộ phận đó, so với mặt trống gốc. Có cổng kiểm; trả (kết quả, lý do loại)."""
import numpy as np
from scipy import ndimage as ndi
INK = np.array([30., 30., 34.]); LUM = np.array([.299, .587, .114])
def lum(a): return a @ LUM
def smooth(x, t0, t1): x = np.clip((x - t0) / (t1 - t0), 0, 1); return x * x * (3 - 2 * x)

def skin_mask(orig, cx):
    ref = np.median(orig[150:260, 340:430].reshape(-1, 3), 0)
    m = ndi.binary_opening(np.abs(orig - ref).sum(2) < 40, iterations=2)
    lab, _ = ndi.label(m); m = ndi.binary_fill_holes(lab == lab[200, int(cx)])
    return ndi.binary_erosion(m, iterations=6)

def layers(orig, inp, box, skin, band=None):
    """Alpha 'mực/màu trên nền da' + màu đã tách khỏi nền."""
    x0, y0, x1, y1 = box
    reg = np.zeros(orig.shape[:2], bool); reg[y0:y1, x0:x1] = True; reg &= skin
    ring = reg & ~ndi.binary_erosion(reg, iterations=14)
    ok = ring & (lum(inp) >= np.percentile(lum(inp)[ring], 40))
    gain = np.median(orig[ok], 0) / np.median(inp[ok], 0)
    c = np.clip(inp * gain, 0, 255); L = lum(c)
    B = np.dstack([ndi.gaussian_filter(orig[..., k], 6) for k in range(3)]); Lb = lum(B)
    Dd = c - B
    a_lum = np.clip((Lb - L - 3) / (Lb - lum(INK) - 3), 0, 1)
    a_gam = np.where(Dd > 0, Dd / np.maximum(255 - B, 1), -Dd / np.maximum(B, 1)).max(2)
    Dc = Dd - Dd.mean(2, keepdims=True); a_ch = np.clip(np.linalg.norm(Dc, axis=2) / 50, 0, 1)
    seed = (a_lum > 0.45) | (a_ch > 0.6); nearseed = ndi.distance_transform_edt(~seed) <= 9
    lighter = Dd.mean(2) > 0; a_gam = np.where(lighter, a_gam * nearseed, a_gam)
    a = np.clip(np.maximum.reduce([a_lum, a_gam, a_ch]), 0, 1) * (np.linalg.norm(Dd, axis=2) > 9)
    if band is not None:    # vùng sát mép đầu mà mặt nạ da (theo màu) bỏ sót: chỉ nhận nét ĐẬM hơn hẳn ảnh gốc (bóng mép đầu không đổi nên không tính)
        ext = np.zeros(orig.shape[:2], bool); ext[y0:y1, x0:x1] = True; ext &= band & ~skin
        a_ext = np.clip((lum(orig) - lum(c) - 35) / np.maximum(lum(orig) - lum(INK) - 35, 1), 0, 1) * ext
        inner = a * reg; lab_, _n = ndi.label(np.maximum(inner, a_ext) > 0.1, structure=np.ones((3, 3)))
        a_ext = a_ext * np.isin(lab_, np.unique(lab_[inner > 0.15]))     # vạch rời không liền với nét mày/mắt chính (vết bóng mép đầu): bỏ
        a = np.maximum(inner, a_ext); a = ndi.gaussian_filter(a, 0.6) * (reg | ext)
    else: a = ndi.gaussian_filter(a, 0.6) * reg
    col = np.clip(B + Dd / np.maximum(a, 0.04)[..., None], 0, 255)
    return a, col, c

def anchors(kind, core, rect, cx):
    x0, y0, x1, y1 = rect; c = core[y0:y1, x0:x1]; ys, xs = np.mgrid[y0:y1, x0:x1]
    if kind in ('eyes', 'brows'):
        L = xs < cx; pts = []
        for side in (L, ~L):
            ww = (c ** 2) * side
            if kind == 'eyes': ww = ww * (c > 0.8)
            pts.append(((xs * ww).sum() / max(ww.sum(), 1e-9), (ys * ww).sum() / max(ww.sum(), 1e-9)))
        return [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2], pts
    if kind == 'nose':
        yy = np.where(c.sum(1) > 0)[0]; lo = y0 + yy.min() + int(0.65 * (yy.max() - yy.min())); ww = c * (ys >= lo)
        return [(xs * ww).sum() / ww.sum(), (ys * ww).sum() / ww.sum()], None
    prof = c.sum(1); yl = y0 + int(np.argmax(prof)); xx = np.where(c.sum(0) > 0)[0]
    return [x0 + (xx.min() + xx.max()) / 2, yl], None

def _runs(m):
    prof = ndi.gaussian_filter1d(m.sum(1).astype(float), 1.0); on = prof > 0.8; runs = []; i = 0; n = len(on)
    while i < n:
        if on[i]:
            j = i
            while j < n and on[j]: j += 1
            runs.append([i, j]); i = j
        else: i += 1
    out = []
    for r in runs:
        if out and r[0] - out[-1][1] < 4: out[-1][1] = r[1]
        else: out.append(r)
    return out

def cut(part, orig, inp, box, v, relax=False):   # relax=True: nới điều kiện cho miệng nam (nhỏ, nhạt, gần màu da)
    top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top
    skin = skin_mask(orig, cx)
    band = np.abs(np.arange(orig.shape[1])[None, :] - cx) <= 0.53 * hw * np.ones((orig.shape[0], 1)) if part in ('eyes', 'brows') else None
    a, col, c = layers(orig, inp, box, skin, band); a[a < 0.08] = 0
    runs = _runs(a > 0.3)
    if not runs: return None, 'rỗng'
    mass = [a[r[0]:r[1]].sum() for r in runs]; mx = max(mass)
    sig = [i for i, q in enumerate(mass) if q >= 0.25 * mx]
    i = sig[0] if part == 'brows' else sig[-1] if part == 'eyes' else int(np.argmax(mass))
    lo = max(runs[i][0] - 6, runs[i - 1][1] if i > 0 else 0); hi = min(runs[i][1] + 6, runs[i + 1][0] if i + 1 < len(runs) else a.shape[0])
    aa = np.zeros_like(a); aa[lo:hi] = a[lo:hi]
    lab, n = ndi.label(ndi.binary_dilation(aa > 0.12, iterations=5), structure=np.ones((3, 3)))
    if n == 0: return None, 'rỗng'
    ms = np.array(ndi.sum(aa, lab, range(1, n + 1))); cxs = np.array(ndi.center_of_mass(aa, lab, range(1, n + 1)))[:, 1]
    order = np.argsort(-ms)
    chosen = [order[0]]
    if part in ('eyes', 'brows'):
        for j in order[1:]:
            if (cxs[j] < cx) != (cxs[order[0]] < cx) and ms[j] >= 0.2 * ms[order[0]]: chosen.append(j); break
    sel = np.isin(lab, [j + 1 for j in chosen]); aa = aa * sel
    core = smooth(aa, 0.30, 0.62); shade = aa * (1 - core); shade = ndi.gaussian_filter(shade, 1.2) * sel; shade[shade < 0.035] = 0
    cm = core > 0.3
    if cm.sum() < 30: return None, 'quá nhạt'
    strong = a > 0.3; near = ndi.binary_dilation(sel, iterations=8)
    if (strong & ~near).sum() > (0.5 if relax and part == 'mouth' else 0.12) * max(1, (strong & sel).sum()): return None, 'lẫn bộ phận khác'
    ys, xs = np.where(cm); h = ys.max() - ys.min() + 1; w = xs.max() - xs.min() + 1
    X = np.arange(a.shape[1])[None, :] * np.ones((a.shape[0], 1)); Y = np.arange(a.shape[0])[:, None] * np.ones((1, a.shape[1]))
    dark = ((lum(c) < 90) & (aa > 0.5)).sum()
    if part in ('eyes', 'brows'):
        sides = [cm & (X < cx), cm & (X >= cx)]
        if not sides[0].any() or not sides[1].any(): return None, 'thiếu một bên'
        mm = [s.sum() for s in sides]; cy = [Y[s].mean() for s in sides]; wd = [np.ptp(np.where(s.any(0))[0]) for s in sides]
        if max(mm) > 3.2 * min(mm): return None, 'hai bên lệch khối'
        if abs(cy[0] - cy[1]) > 0.05 * hh: return None, 'hai bên lệch độ cao'
        if min(wd) < 0.13 * hw: return None, 'quá hẹp'
        if abs((xs.min() + xs.max()) / 2 - cx) > 0.12 * hw: return None, 'lệch giữa'
        if part == 'brows' and h > 0.13 * hh: return None, 'dính mắt (cao)'
        if part == 'eyes' and h > 0.15 * hh: return None, 'dính mày (cao)'
        if part == 'eyes' and (dark < 60 or (aa > 0.6).sum() < 150): return None, 'mắt nhạt'
        if part == 'eyes' and ((lum(col) > 185) & (aa > 0.3) & sel).sum() < 80: return None, 'không có tròng trắng'
        if part == 'brows' and (aa > 0.6).sum() < 200: return None, 'mày nhạt'
        if part == 'brows':
            lb, nb = ndi.label(cm, structure=np.ones((3, 3))); big = sum(1 for q in ndi.sum(cm, lb, range(1, nb + 1)) if q >= 40)
            wh = ((lum(col) > 185) & (aa > 0.3) & sel).sum()
            if big > 3: return None, 'mày dính mắt'
    elif part == 'nose':
        if abs((xs.min() + xs.max()) / 2 - cx) > 0.07 * hw: return None, 'lệch giữa'
        if not (0.12 * hw <= w <= 0.5 * hw) or h < 0.07 * hh: return None, 'kích thước sai'
        yb = ys.max(); bt = cm & (Y > yb - 0.35 * h); l_, r_ = (bt & (X < cx)).sum(), (bt & (X >= cx)).sum()
        if min(l_, r_) < 15 or max(l_, r_) > 3.5 * min(l_, r_) or dark < 40: return None, 'thiếu lỗ mũi/đáy mũi'
    else:
        if not ((0.12 if relax else 0.2) * hw <= w <= 0.6 * hw) or h > 0.18 * hh: return None, f'kích thước sai w={w/hw:.2f} h={h/hh:.2f}'
        if abs((xs.min() + xs.max()) / 2 - cx) > 0.07 * hw: return None, 'lệch giữa'
        chroma = ((col.max(2) - col.min(2)) > 28) & (aa > 0.3)
        if not relax and (chroma.sum() < 120 or dark < 30) or relax and (aa > 0.3).sum() < 60: return None, 'môi không màu/không nét'
    rect = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    sy, sx = np.where((core + shade) > 0.04)
    full = [int(max(0, sx.min() - 2)), int(max(0, sy.min() - 2)), int(sx.max() + 3), int(sy.max() + 3)]
    pad = 8; arect = [max(0, rect[0] - pad), max(0, rect[1] - pad), rect[2] + pad, rect[3] + pad]
    axy, pts = anchors(part, core, arect, cx)
    def mk(al):
        x0, y0, x1, y1 = full; return np.dstack([np.clip(col[y0:y1, x0:x1], 0, 255), np.clip(al[y0:y1, x0:x1] * 255, 0, 255)]).astype(np.uint8)
    res = {'core': mk(core), 'shade': mk(shade), 'rect': full, 'anchor_abs': [float(axy[0]), float(axy[1])],
           'anchor': [float(axy[0] - full[0]), float(axy[1] - full[1])], 'size': [full[2] - full[0], full[3] - full[1]], 'ink': float(core.sum())}
    if pts: res['sides'] = [[float(p[0]), float(p[1])] for p in pts]
    return res, None
