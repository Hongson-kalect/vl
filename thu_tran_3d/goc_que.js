/* Ghép thẳng hình nộm (que) vào nhân vật: hướng từng đoạn xương lấy đúng từ que, không qua bảng kênh, không dò gần đúng.
   r: khung cũ (lấy bàn chân, ngón, hướng lòng bàn tay trái); J: vị trí khớp của que (nom.json), đơn vị dài chân.
   p (độ): sR sL xoay khuỷu quanh trục vai - cổ tay; kR kL xoay gối quanh trục háng - cổ chân; yR yL xoay bàn chân; eR xoay lưỡi quanh cẳng tay. Tay, chân, thân không đổi chỗ. */
import * as THREE from 'three';
const RAD = Math.PI / 180, V = a => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), hg = (a, b) => V(b).sub(V(a)).normalize(), Y = new THREE.Vector3(0, 1, 0);
const khung = (x, y) => { x = x.clone().normalize(); y = y.clone().addScaledVector(x, -y.dot(x)).normalize(); return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y))); };
export function thangQue(r, J, p = {}, k = 1.036, mat_ca = .1) {
  const than = hg(J.hong, J.co), len = a => { const v = V(a); v.y -= mat_ca; return v.multiplyScalar(k); }; r.guong = false;
  r.hong = len(J.hong); r.qh = khung(hg(J.hp, J.ht), than.clone().lerp(Y, .5)); r.qn = khung(hg(J.vp, J.vt), than);
  if (J.mat) r.qd = khung(Y.clone().cross(V(J.mat)), Y.clone().lerp(than, .4));
  for (const [s, c, S] of [['Right', 'p', 'R'], ['Left', 't', 'L']]) {
    const h = V(J['h' + c]), g = V(J['g' + c]), a = V(J['a' + c]), C = r.chan[s], tr = a.clone().sub(h).normalize(); C.p = len(J['a' + c]); C.goi = g.sub(h).addScaledVector(tr, -tr.dot(g)).normalize().applyAxisAngle(tr, (p['k' + S] || 0) * RAD); C.theo = 0;
    const y = Q().setFromAxisAngle(Y, (p['y' + S] || 0) * RAD); for (const f of ['F', 'Ft']) if (C[f]) C[f] = C[f].clone().premultiply(y); C.yaw += (p['y' + S] || 0) * RAD;
    const T = r.tay[s]; T.u = hg(J['v' + c], J['k' + c]); T.v = hg(J['k' + c], J['c' + c]); const w = T.u.clone().add(T.v).normalize(), g_ = (p['s' + S] || 0) * RAD; T.u.applyAxisAngle(w, g_); T.v.applyAxisAngle(w, g_); for (const x of ['them', 'gap', 'ngh', 'gl', 'vl', 'cuc', 'dich']) delete T[x]; }
  const m = hg(J.tp, J.mui), T = r.tay.Right; T.song = m; T.goc = T.v.angleTo(m) / RAD; T.vong = true; T.them = (p.eR || 0) * RAD; return r;
}
/* Gỡ xoắn cả đòn: lay(i) trả khung cũ, NOM.k[i].J là que. Mỗi chi dò riêng, phạt vượt tầm khớp + rời que + đổi nhanh so với khung trước; xong làm mượt. */
export function goXoan(n, N, lay, K, chiChan = false) {
  const CHI = [[['sR', 'eR'], /^(cang|vai|khuyu)R$/], [['sL'], /^(cang|vai|khuyu)L$/], [['kR', 'yR'], /^(hang|cochan|goi|dang|dui)R$/], [['kL', 'yL'], /^(hang|cochan|goi|dang|dui)L$/]], GIA = { s: 1.2e-4, e: 1.2e-3, k: 6e-4, y: 1e-3 }, R = [], XG = ['RightArm', 'RightForeArm', 'LeftArm', 'LeftForeArm'], QG = [], VG = [[0, 1], [2, 3], [], []], sg_ = K.map(k => { const J = k.J, a = hg(J.kp, J.cp).dot(hg(J.tp, J.mui)); return Math.max(.04, 1 - a * a); });
  if (chiChan) CHI.splice(0, 2); if (chiChan) VG.splice(0, 2);
  const cho = (i, p) => { n.nhe = true; n.giai(thangQue(lay(i), K[i].J, p)); n.nhe = false; n.g.updateMatrixWorld(true); n.kiem?.updateMatrixWorld(true); const X = N.khop(); X._q = XG.map(b => n.B[b].getWorldQuaternion(Q())); return X; };
  const tim = (i, cs, re, tr, sau, vg = []) => { const gia = q => { const X = cho(i, { ...q }); let e = 0; for (const k in X) if (re.test(k)) e += (Math.max(0, X[k].vuot + 3) / 6) ** 2; for (const [j, w] of [[i - 1, 1], [i + 1, sau ? 1 : 0]]) if (w && QG[j]) for (const b of vg) e += (Math.max(0, X._q[b].angleTo(QG[j][b]) / RAD - 20) / 9) ** 2; for (const c of cs) { e += GIA[c[0]] * q[c] ** 2 * (c === 'eR' ? sg_[i] : 1); if (tr) e += (/[se]R/.test(c) ? 5e-4 : 2.5e-3) * (q[c] - tr[c]) ** 2; if (sau) e += (/[se]R/.test(c) ? 5e-4 : 2.5e-3) * (q[c] - sau[c]) ** 2; } return e; };
    let tot = null; for (const d of [tr, ...(cs[0] === 'sR' ? [[0, 0], [60, 0], [-60, 0], [0, 90], [0, -90], [0, 180], [110, 0], [-110, 0]] : [[0], [45], [-45]]).map(v => ({ [cs[0]]: v[0], [cs[1]]: v[1] }))].filter(Boolean)) { let q = Object.fromEntries(cs.map(c => [c, d[c] || 0])), e = gia(q); for (let b = 24; b > 1.5; b *= .5) for (const c of cs) for (const sg of [1, -1]) for (let l = 0; l < 3; l++) { const q2 = { ...q, [c]: q[c] + sg * b }, e2 = gia(q2); if (e2 < e) { q = q2; e = e2; } else break; } if (!tot || e < tot.e) tot = { e, q }; } return tot.q; };
  for (let i = 0; i < K.length; i++) { R.push({}); CHI.forEach(([cs, re], j) => Object.assign(R[i], tim(i, cs, re, R[i - 1], null, VG[j]))); QG[i] = cho(i, R[i])._q; }
  for (let i = K.length - 2; i >= 0; i--) { CHI.forEach(([cs, re], j) => Object.assign(R[i], tim(i, cs, re, R[i + 1], R[i - 1] || R[i + 1], VG[j]))); QG[i] = cho(i, R[i])._q; }
  const M = R.map((_, i) => { const o = {}; for (const c in R[0]) { let a = 0, b = 0; for (let j = -4; j <= 4; j++) { const w = Math.exp(-j * j / 4.5), x = R[Math.max(0, Math.min(R.length - 1, i + j))][c]; a += w * x; b += w; } o[c] = a / b; } return o; }); return M;
}

/* Tay lấy độ xoắn từ Kimodo (km: tu_que.py), hướng xương lấy từ que. Cổ tay phải xoay thêm cho lưỡi kiếm đúng hướng que. truc: hướng lưỡi trong khung bàn tay phải. */
export function tayKimodo(r, J, km, i, truc, toiDa = 60, kho = null) {
  const I = Object.fromEntries(km.ten.map((t, j) => [t, j])), q = t => new THREE.Quaternion(...km.q[i][I[t]]), rest = (a, b) => hg(km.nghi[I[a]], km.nghi[I[b]]), m = hg(J.tp, J.mui);
  r.xuong = (B, DAT, R0, P0) => { for (const [s, c] of [['Right', 'p'], ['Left', 't']]) {
    let truoc = null; for (const [b, con, d] of [['Arm', 'ForeArm', hg(J['v' + c], J['k' + c])], ['ForeArm', 'Hand', hg(J['k' + c], J['c' + c])], ['Hand', 'HandMiddle1', null]]) {
      const kq = q(s + (b === 'Hand' && s === 'Left' ? 'ForeArm' : b)), rk = rest(s + b, s + (b === 'Hand' ? 'HandMiddleEnd' : con)), rc = P0[s + con].clone().sub(P0[s + b]).normalize(); const h = rk.clone().applyQuaternion(kq);
      const vay = d ? Q().setFromUnitVectors(h, d) : truoc; const g = vay.clone().multiply(kq); truoc = vay; let w = g.multiply(Q().setFromUnitVectors(rc, rk)).multiply(R0[s + b]);
      if (b === 'Hand' && s === 'Right' && truc) { const n = truc.clone().applyQuaternion(w), sw = Q().setFromUnitVectors(n, m), a = 2 * Math.acos(Math.min(1, Math.abs(sw.w))) / RAD; w = Q().slerp(sw, Math.min(1, toiDa / Math.max(1, a))).multiply(w); r.beCoTay = a; }
      if (kho?.muot) w = kho.muot[i][s + b]; else if (kho) (kho.tho[i] ??= {})[s + b] = w.clone(); DAT(B[s + b], w); } } }; return r;
}
/* làm mượt góc tay theo thời gian (trong khung ngực nên đòn xoay người không bị kéo trễ); sg: độ rộng, tính bằng khung */
export function muotTay(tho, nguc, sg = 1.3) {
  return tho.map((_, i) => Object.fromEntries(Object.keys(tho[0]).map(b => { const g = nguc[i].clone().invert().multiply(tho[i][b]), t = [0, 0, 0, 0]; for (let j = Math.max(0, i - 4); j <= Math.min(tho.length - 1, i + 4); j++) { const x = nguc[j].clone().invert().multiply(tho[j][b]).toArray(), d = x[0] * g.x + x[1] * g.y + x[2] * g.z + x[3] * g.w < 0 ? -1 : 1, w = Math.exp(-((i - j) ** 2) / (2 * sg * sg)) * d; for (let k = 0; k < 4; k++) t[k] += w * x[k]; } return [b, nguc[i].clone().multiply(new THREE.Quaternion(...t).normalize())]; })));
}

/* Tay theo giải phẫu (không cần Kimodo). Giữ vị trí bàn tay của que (tính từ vai), tìm lại HƯỚNG KHUỶU và CÁCH NẮM cho cả đòn bằng quy hoạch động:
   khuỷu là bản lề nên mặt phẳng gập quyết định độ xoắn bắp tay (xoay trong/ngoài có tầm), cẳng tay chỉ sấp ngửa trong tầm, cổ tay bẻ có tầm, góc đổi chậm nhất.
   K: khung que, nguc: góc xoay ngực từng khung, kiem: hướng lưỡi ở dáng nghỉ. Trả { tho, bao } */
export function tayKhop(K, nguc, R0, P0, kiem, { sap = 75, be = 55, muotTrai = 2.5, muotPhai = 1.1, doiTrai = null, dt = null, traiTai = null } = {}) {
  const N = K.length, tho = K.map(() => ({})), bao = {}, v3 = (x, y, z) => new THREE.Vector3(x, y, z), khung = (a, b) => { const x = a.clone().normalize(), z = b.clone().addScaledVector(x, -b.dot(x)).normalize(); return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z)); };
  const nn = nguc.map(q => q.clone().invert()), qua = (x, g, r) => (Math.max(0, x - g) / r) ** 2;
  for (const [s, c] of traiTai ? [['Left', 't']] : [['Right', 'p'], ['Left', 't']]) {   // traiTai: cổ tay trái so với vai trái (thế giới, đơn vị nhân vật): bám chuôi kiếm
    const ph = s === 'Right', ng = ph ? -1 : 1, d0 = (a, b) => P0[s + b].clone().sub(P0[s + a]).normalize(), u0 = d0('Arm', 'ForeArm'), v0 = d0('ForeArm', 'Hand'), t0 = d0('Hand', 'HandMiddle1'), h0 = u0.clone().cross(v0).normalize(), kU = khung(u0, h0).invert(), kV = khung(v0, h0).invert();
    const l1 = traiTai ? P0[s + 'Arm'].distanceTo(P0[s + 'ForeArm']) : hg2(K[0].J['v' + c], K[0].J['k' + c]), l2 = traiTai ? P0[s + 'ForeArm'].distanceTo(P0[s + 'Hand']) : hg2(K[0].J['k' + c], K[0].J['c' + c]);
    let w = K.map((k, i) => v3(...k.J['c' + c]).sub(v3(...k.J['v' + c])).applyQuaternion(nn[i]));   // cổ tay so với vai, trong khung ngực
    if (traiTai) w = traiTai.map((x, i) => x.clone().applyQuaternion(nn[i]));
    // doiTrai: { tu: [bắt đầu, xong], ve: [bắt đầu, xong], den: [x, y, z] }: đưa cổ tay trái tới chỗ den so với vai (hướng thế giới) trong đoạn đó
    if (!ph && doiTrai) { const m = (i, [a, b]) => { const t = Math.max(0, Math.min(1, ((dt ? dt[i] : i) - a) / (b - a))); return t * t * (3 - 2 * t); }; w = w.map((x, i) => x.clone().lerp(v3(...doiTrai.den).applyQuaternion(nn[i]), m(i, doiTrai.tu) * (1 - m(i, doiTrai.ve)))); }
    if (!dt) { const sg = ph ? muotPhai : muotTrai; w = w.map((_, i) => { const t = v3(0, 0, 0); let m = 0; for (let j = Math.max(0, i - 7); j <= Math.min(N - 1, i + 7); j++) { const g = Math.exp(-((i - j) ** 2) / (2 * sg ** 2)); t.addScaledVector(w[j], g); m += g; } return t.multiplyScalar(1 / m); }); }
    const A = 36, M = ph ? 36 : 1, GIU = 260, O = K.map((k, i) => {
      const D = Math.max(Math.abs(l1 - l2) + .02, Math.min(w[i].length(), (l1 + l2) * .999)), d = w[i].clone().normalize(), x = (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), y = Math.sqrt(Math.max(0, 1 - x * x)), uq = hg(k.J['v' + c], k.J['k' + c]).applyQuaternion(nn[i]);
      const e1 = v3(0, 0, -1).addScaledVector(d, d.z).normalize(), e2 = d.clone().cross(e1), W = d.clone().multiplyScalar(D), m = ph ? hg(k.J.tp, k.J.mui).applyQuaternion(nn[i]) : null, q0 = ph ? Q().setFromUnitVectors(kiem, m) : null, L = [];
      for (let a = 0; a < A; a++) {
        const g = a * 2 * Math.PI / A, cuc = e1.clone().multiplyScalar(Math.cos(g)).addScaledVector(e2, Math.sin(g)), u = d.clone().multiplyScalar(x).addScaledVector(cuc, y).normalize(), v = W.clone().addScaledVector(u, -l1).normalize(), h = cuc.clone().cross(d).normalize();   // h cùng chiều u x v
        const chuan = v3(-1, 0, 0).applyQuaternion(Q().setFromUnitVectors(v3(0, -1, 0), u)), xoay = Math.atan2(chuan.clone().cross(h).dot(u), chuan.dot(h)) / RAD * -ng;   // + là xoay ngoài
        const cao = Math.max(0, u.y), gap = u.angleTo(v) / RAD; let cc = (u.angleTo(uq) / RAD / (ph ? 28 : 45)) ** 2 + (1 - cao) * ((xoay / 80) ** 2 + qua(xoay, 40, 8) + qua(-xoay, 80, 8)) + qua(-u.x * ng, .1, .12) + qua(gap, 140, 5);
        if (!ph) cc += qua(u.y, .1, .15) + qua(u.clone().applyQuaternion(nguc[i]).y, -.35, .3); if (cc > 400) continue;
        const qU = khung(u, h).multiply(kU), qV = khung(v, h).multiply(kV), them = (qH, sp, bb, z) => L.push({ qU, qV, qH, sp, bb, xoay, gap, cao: Math.asin(Math.max(-1, Math.min(1, u.y))) / RAD, c: cc + z });
        if (!ph) { them(qV, 0, 0, 0); continue; }
        for (let j = 0; j < M; j++) { const H = Q().setFromAxisAngle(m, j * 2 * Math.PI / M).multiply(q0), r = qV.clone().invert().multiply(H); let sp = 2 * Math.atan2(r.x * v0.x + r.y * v0.y + r.z * v0.z, r.w) / RAD; sp = ((sp + 540) % 360) - 180; const bb = t0.clone().applyQuaternion(H).angleTo(v) / RAD; them(H, sp, bb, (sp / 70) ** 2 + (bb / 45) ** 2 + qua(Math.abs(sp), sap, 6) + qua(bb, be, 6)); }
      }
      return L.sort((p, q) => p.c - q.c).slice(0, GIU);
    });
    const kc = (p, q) => 8 * (1 - Math.min(1, Math.abs(p.dot(q)))) / RAD / RAD; let F = O[0].map(x => x.c); const lui = [];
    for (let i = 1; i < N; i++) { const dd = dt ? dt[i] - dt[i - 1] : 1, G = [], L = []; for (const x of O[i]) { let t = 1e9, k = 0; O[i - 1].forEach((y, j) => { const z = F[j] + (kc(x.qU, y.qU) / 200 + kc(x.qH, y.qH) / 500 + ((x.sp - y.sp) / 14) ** 2) / dd; if (z < t) { t = z; k = j; } }); G.push(t + x.c); L.push(k); } F = G; lui.push(L); }
    let j = F.indexOf(Math.min(...F)); const B = bao[s] = { xoay: [], sap: [], be: [], gap: [], cao: [], khop: [] };
    for (let i = N - 1; i >= 0; i--) { const x = O[i][j], n = nguc[i], r = Q().setFromAxisAngle(v0, x.sp * RAD); if (x.bb > 60) { const t = t0.clone().applyQuaternion(x.qH), v = v0.clone().applyQuaternion(x.qV); x.qH = Q().slerp(Q().setFromUnitVectors(t, v), 1 - 60 / x.bb).multiply(x.qH); x.bb = 60; } /* cổ tay kịch tầm thì lưỡi kiếm chịu lệch */ tho[i][s + 'Arm'] = n.clone().multiply(x.qU).multiply(R0[s + 'Arm']); tho[i][s + 'ForeArm'] = n.clone().multiply(x.qV).multiply(r).multiply(R0[s + 'ForeArm']); tho[i][s + 'Hand'] = n.clone().multiply(x.qH).multiply(R0[s + 'Hand']);
      B.xoay[i] = Math.round(x.xoay); B.sap[i] = Math.round(x.sp); B.be[i] = Math.round(x.bb); B.gap[i] = Math.round(x.gap); B.cao[i] = Math.round(x.cao); B.khop[i] = { qU: x.qU.clone(), gap: x.gap, sp: x.sp, qC: x.qV.clone().multiply(r).invert().multiply(x.qH) }; if (i) j = lui[i - 1][j]; }
  }
  return { tho, bao };
}
const hg2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/* dùng góc tay tính sẵn: kho[i] = { RightArm: q, ... } */
export function datTay(r, kho) { r.xuong = (B, DAT) => { for (const s of ['Right', 'Left']) for (const b of ['Arm', 'ForeArm', 'Hand']) DAT(B[s + b], kho[s + b]); }; return r; }

/* Nối tay bằng GÓC KHỚP giữa các mốc (không nối vị trí bàn tay): vai (góc xoay so với ngực), gập khuỷu, sấp ngửa, cổ tay; đường cong không vọt quá mốc, khung nào cũng kẹp trong tầm.
   moc: số khung của các mốc. bo: mốc bỏ cho từng tay, null = tự bỏ mốc ép tay vọt. Trả { tho, bao, bo } */
export function tayMoc(K, moc, nguc, R0, P0, kiem, opt = {}) {
  const N = K.length, sap = 85, be = 60, g1 = tayKhop(moc.map(i => K[i]), moc.map(i => nguc[i]), R0, P0, kiem, { ...opt, dt: moc }), tho = K.map(() => ({})), bao = {}, bo = {}, v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const cong = (T, Y) => { const n = T.length, d = Y.slice(1).map((y, i) => (y - Y[i]) / (T[i + 1] - T[i])), m = Y.map((_, i) => i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])); return t => { let i = 0; while (i < n - 2 && t > T[i + 1]) i++; const h = T[i + 1] - T[i], u = Math.max(0, Math.min(1, (t - T[i]) / h)); return Y[i] * (1 + 2 * u) * (1 - u) ** 2 + h * m[i] * u * (1 - u) ** 2 + Y[i + 1] * u * u * (3 - 2 * u) + h * m[i + 1] * u * u * (u - 1); }; };
  const congQ = (T, Y) => { const A = Y.map(q => q.toArray()); for (let i = 1; i < A.length; i++) if (A[i].reduce((s, x, k) => s + x * A[i - 1][k], 0) < 0) A[i] = A[i].map(x => -x); const f = [0, 1, 2, 3].map(k => cong(T, A.map(a => a[k]))); return t => new THREE.Quaternion(...f.map(g => g(t))).normalize(); };
  for (const s of ['Right', 'Left']) {
    const ng = s === 'Right' ? -1 : 1, d0 = (a, b) => P0[s + b].clone().sub(P0[s + a]).normalize(), u0 = d0('Arm', 'ForeArm'), v0 = d0('ForeArm', 'Hand'), t0 = d0('Hand', 'HandMiddle1'), h0 = u0.clone().cross(v0).normalize(), gap0 = u0.angleTo(v0) / RAD, X = g1.bao[s].khop;
    const dung = giu => { const T = giu.map(i => moc[i]), L = giu.map(i => X[i]), fU = congQ(T, L.map(x => x.qU)), fC = congQ(T, L.map(x => x.qC)), fg = cong(T, L.map(x => x.gap)), fs = cong(T, L.map(x => x.sp));
      return K.map((_, i) => { const qU = fU(i), gap = Math.max(4, Math.min(140, fg(i))), sp = Math.max(-sap, Math.min(sap, fs(i))); let u = u0.clone().applyQuaternion(qU), h = h0.clone().applyQuaternion(qU);
        const ch = v3(-1, 0, 0).applyQuaternion(Q().setFromUnitVectors(v3(0, -1, 0), u)), xo = () => Math.atan2(ch.clone().cross(h).dot(u), ch.dot(h)) / RAD * -ng; let xoay = xo(); const du = (xoay - Math.max(-80, Math.min(45, xoay))) * Math.max(0, Math.min(1, (.6 - u.y) / .4)); if (Math.abs(du) > .1) { qU.premultiply(Q().setFromAxisAngle(u, du * ng * RAD)); xoay -= du; }
        const qV = qU.clone().multiply(Q().setFromAxisAngle(h0, (gap - gap0) * RAD)).multiply(Q().setFromAxisAngle(v0, sp * RAD)), qC = fC(i), t = t0.clone().applyQuaternion(qC), b = t.angleTo(v0) / RAD; if (b > be) qC.premultiply(Q().slerp(Q().setFromUnitVectors(t, v0), 1 - be / b));
        return { qU, qV, qH: qV.clone().multiply(qC), gap, sp, xoay, be: Math.min(b, be), cao: Math.asin(Math.max(-1, Math.min(1, u.y))) / RAD }; }); };
    // điểm xấu: xương đổi nhanh quá 22 độ một khung, và đổi chiều gắt
    const goc = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.dot(b)))) / RAD, xau = F => { let t = 0; for (let i = 1; i < N; i++) for (const k of ['qU', 'qV', 'qH']) { const a = goc(F[i][k], F[i - 1][k]); t += Math.max(0, a - 22) ** 2 / 40; if (i > 1) { const q = F[i][k].clone().multiply(F[i - 1][k].clone().invert()), p = F[i - 1][k].clone().multiply(F[i - 2][k].clone().invert()); t += Math.max(0, goc(q, p) - 9) ** 2 / 40; } } return t; };
    let giu = moc.map((_, i) => i), F = dung(giu), d = xau(F); bo[s] = []; const d_ = d;
    if (opt.bo) { giu = giu.filter(i => !opt.bo[s].includes(moc[i])); F = dung(giu); bo[s] = opt.bo[s]; }
    else for (let lan = 0; lan < 6; lan++) { let t = null; for (const i of giu.slice(1, -1)) { if (opt.giu?.includes(moc[i])) continue; const g = giu.filter(j => j !== i), f = dung(g), e = xau(f) + (goc(f[moc[i]].qU, X[i].qU) / 25) ** 2 + (goc(f[moc[i]].qH, X[i].qU.clone().multiply(X[i].qU.clone().invert()).multiply(F[moc[i]].qH)) / 40) ** 2; if (!t || e < t.e) t = { e, i, g, f }; } if (!t || t.e > d - 2) break; giu = t.g; F = t.f; d = xau(F); bo[s].push(moc[t.i]); }
    const B = bao[s] = { xoay: [], sap: [], be: [], gap: [], cao: [], diem: [Math.round(d_), Math.round(d)] }; F.forEach((x, i) => { const n = nguc[i]; for (const [b, q] of [['Arm', x.qU], ['ForeArm', x.qV], ['Hand', x.qH]]) tho[i][s + b] = n.clone().multiply(q).multiply(R0[s + b]); B.xoay[i] = Math.round(x.xoay); B.sap[i] = Math.round(x.sp); B.be[i] = Math.round(x.be); B.gap[i] = Math.round(x.gap); B.cao[i] = Math.round(x.cao); });
  }
  return { tho, bao, bo };
}

/* Tay trái bám chuôi kiếm: từ góc tay phải đã nối (tho) tính chỗ chuôi, rồi giải tay trái theo khớp từng khung.
   vaiP, vaiT: vị trí hai vai nhân vật từng khung; nam0: từ cổ tay phải tới lòng bàn tay ở dáng nghỉ. theo: { vao: [a, b], ra: [c, d], lui } khung bắt đầu / xong. */
export function traiBamChuoi(tho, K, nguc, R0, P0, kiem, nam0, vaiP, vaiT, theo, namT, bu = null) {   // bu: khoảng hụt đo được trên nhân vật, cộng vào chỗ chuôi
  const d = (a, b) => P0['Right' + b].clone().sub(P0['Right' + a]), ve = (i, b, x) => x.clone().applyQuaternion(tho[i]['Right' + b].clone().multiply(R0['Right' + b].clone().invert())), ln = nam0.length();
  const chuoi = K.map((_, i) => vaiP[i].clone().add(ve(i, 'Arm', d('Arm', 'ForeArm'))).add(ve(i, 'ForeArm', d('ForeArm', 'Hand'))).add(ve(i, 'Hand', nam0)).addScaledVector(ve(i, 'Hand', kiem).normalize(), -theo.lui).sub(vaiT[i]).add(bu?.[i] || new THREE.Vector3()));
  const tam = P0.LeftArm.distanceTo(P0.LeftForeArm) + P0.LeftForeArm.distanceTo(P0.LeftHand), giaiT = w => tayKhop(K, nguc, R0, P0, kiem, { traiTai: w, muotTrai: .8 }), m = (i, [a, b]) => { const t = Math.max(0, Math.min(1, (i - a) / (b - a))); return t * t * (3 - 2 * t); };
  let g = giaiT(chuoi.map(x => x.clone().addScaledVector(x.clone().normalize(), -ln))); for (let lan = 0; lan < 3; lan++) g = giaiT(chuoi.map((x, i) => x.clone().sub(namT.clone().applyQuaternion(g.tho[i].LeftHand.clone().multiply(R0.LeftHand.clone().invert())))));   // lòng bàn tay (không phải cổ tay) nằm đúng chuôi
  const hut = K.map((_, i) => Math.max(0, chuoi[i].length() - ln - tam)); K.forEach((_, i) => { const w = m(i, theo.vao) * (1 - m(i, theo.ra)); for (const b of ['LeftArm', 'LeftForeArm', 'LeftHand']) { const n = nguc[i].clone().invert(); tho[i][b] = nguc[i].clone().multiply(n.clone().multiply(tho[i][b]).slerp(n.multiply(g.tho[i][b]), w)); } });
  return { bao: g.bao.Left, hut };
}
