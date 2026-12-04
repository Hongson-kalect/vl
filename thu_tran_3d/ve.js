/* VẼ — nền 3D (Three.js), nhân vật và thú là hình 2D dựng đứng quay về máy quay. Chỉ đọc trạng thái của luat.js. */
import * as THREE from 'three';
const L = window.LUAT, CF = L.CF;
const CAO_NGUOI = 2.5, NGHIENG = 0.72, PHONG_THU = 1.15;           // máy quay nhìn xuống ~41°

export function taoCanh(canvas) {
  const rd = new THREE.WebGLRenderer({ canvas, antialias: true }); rd.setPixelRatio(Math.min(2, devicePixelRatio));
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xd8cdb2); sc.fog = new THREE.Fog(0xd8cdb2, 30, 62);
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
  sc.add(new THREE.HemisphereLight(0xfff6e2, 0x6a604e, 1.5)); const nang = new THREE.DirectionalLight(0xfff0d8, 1.1); nang.position.set(-6, 12, 5); sc.add(nang);
  const R = Math.random;
  const phang = (g, m, x, z, y) => { const o = new THREE.Mesh(g, m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); sc.add(o); return o; };
  const mo = (c, a) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false, side: THREE.DoubleSide });

  // đất: giấy dó + vệt mực loang
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 768; const x = cv.getContext('2d');
  x.fillStyle = '#d3c7a9'; x.fillRect(0, 0, 1024, 768);
  for (let i = 0; i < 240; i++) { const px = R() * 1024, py = R() * 768, r = 12 + R() * 90, g = x.createRadialGradient(px, py, 0, px, py, r); const c = R() < 0.6 ? '84,92,66' : '110,92,68'; g.addColorStop(0, `rgba(${c},${0.05 + R() * 0.09})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
  x.strokeStyle = 'rgba(60,66,44,.4)'; x.lineWidth = 0.8;
  for (let i = 0; i < 520; i++) { const px = R() * 1024, py = R() * 768; for (let j = -2; j <= 2; j++) { x.beginPath(); x.moveTo(px + j * 1.5, py); x.quadraticCurveTo(px + j * 2, py - 3, px + j * 3, py - 4 - R() * 3.5); x.stroke(); } }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  phang(new THREE.PlaneGeometry(64, 48), new THREE.MeshBasicMaterial({ map: tx }), 0, 0, 0);
  const vien = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new THREE.Vector3(a * CF.san.w / 2, 0.02, b * CF.san.h / 2))), new THREE.LineDashedMaterial({ color: 0x6b5d45, dashSize: 0.5, gapSize: 0.4 }));
  vien.computeLineDistances(); sc.add(vien);

  CF.dam.forEach(z => { phang(new THREE.CircleGeometry(z.r, 40), mo(0x3f5a57, 0.5), z.x, z.y, 0.015); phang(new THREE.RingGeometry(z.r * 0.55, z.r * 0.6, 40), mo(0xcfe0d8, 0.4), z.x + 0.2, z.y, 0.02); });
  const khoi = (r, c) => { const g = new THREE.DodecahedronGeometry(r, 0), a = g.attributes.position, nhieu = {}; for (let i = 0; i < a.count; i++) { const k = [a.getX(i), a.getY(i), a.getZ(i)].map(v => v.toFixed(2)).join(); const f = nhieu[k] = nhieu[k] || 0.82 + R() * 0.32; a.setXYZ(i, a.getX(i) * f, a.getY(i) * f, a.getZ(i) * f); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 1 })); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 20), new THREE.LineBasicMaterial({ color: 0x2e2a22 }))); return m; };
  CF.da.forEach(z => { const m = khoi(z.r, 0x8d8a7e); m.scale.y = 0.9; m.position.set(z.x, z.r * 0.45, z.y); m.rotation.y = R() * 6; sc.add(m); });
  // cảnh ngoài sân: tre, đá, núi mờ
  const la = new THREE.MeshStandardMaterial({ color: 0x4e5a41, flatShading: true }), than = new THREE.MeshStandardMaterial({ color: 0x6d6a45 });
  for (let i = 0; i < 90; i++) {
    let px, pz; do { px = -22 + R() * 44; pz = -17 + R() * 24; } while (Math.abs(px) < CF.san.w / 2 + 1.2 && pz > -CF.san.h / 2 - 1.2);
    if (R() < 0.7) { const h = 1.6 + R() * 2.6, g = new THREE.Group(), t = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, h, 5), than); t.position.y = h / 2; g.add(t); for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.75 - j * 0.15, 0.9, 6), la); c.position.y = h * 0.65 + j * 0.55; g.add(c); } g.position.set(px, 0, pz); sc.add(g); }
    else { const m = khoi(0.3 + R() * 0.8, 0x938e7f); m.position.set(px, 0.2, pz); sc.add(m); }
  }
  for (let i = 0; i < 11; i++) { const h = 7 + R() * 9, m = new THREE.Mesh(new THREE.ConeGeometry(4 + R() * 5, h, 7), new THREE.MeshBasicMaterial({ color: 0x7d8078, transparent: true, opacity: 0.55 })); m.position.set(-30 + i * 6 + R() * 3, h / 2 - 1, -24 - R() * 10); sc.add(m); }

  // hình dựng đứng
  const loader = new THREE.TextureLoader(), kho = {};
  const anh = ten => { if (!kho[ten]) { const t = loader.load(`hinh/${ten}.webp`); t.colorSpace = THREE.SRGBColorSpace; kho[ten] = t; } return kho[ten]; };
  const hinh = () => {
    const g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.05, side: THREE.DoubleSide, fog: false })); m.renderOrder = 2; sc.add(m);
    const bong = phang(new THREE.CircleGeometry(1, 24), mo(0x2a241a, 0.32), 0, 0, 0.03);
    return { m, bong };
  };
  const nguoi = hinh(), thu = hinh();
  // người cầm kiếm: dựng xương trên canvas, dùng canvas làm chất liệu (xuong.js)
  const rig = window.XUONG && XUONG.tao(), rigTx = rig && new THREE.CanvasTexture(rig.cv); if (rigTx) rigTx.colorSpace = THREE.SRGBColorSpace;
  const rg = { chem: 9, pose: 0, che: { xuong: true, choang: false } };
  function veXuong(s, dt) {
    const u = s.p, H = nguoi, X = XUONG, n = nay.p, thua = s.xong === 'thua';
    n.rung = Math.max(0, n.rung - dt); n.chop = Math.max(0, n.chop - dt);
    if (u.pose === 'tan_cong' && u.poseT > rg.pose + 1e-4) rg.chem = 0; else rg.chem += dt; rg.pose = u.pose === 'tan_cong' ? u.poseT : 0;
    const ten = thua ? 'nga' : u.khung > 0 ? 'gong' : n.rung > 0 ? 'trung' : u.mien > 0 ? 'thu' : rg.chem < 0.6 ? 'chem' : u.di ? 'di' : 'tho';
    rig.ve(ten, dt, { t: ten === 'chem' ? rg.chem + 0.2 : ten === 'trung' ? 0.22 - n.rung : undefined, x: u.x * u.mat * X.CAO / CAO_NGUOI, choang: rg.che.choang }); rigTx.needsUpdate = true;
    if (H.m.material.map !== rigTx) { H.m.material.map = rigTx; H.m.material.needsUpdate = true; }
    const cao = CAO_NGUOI * X.CO / X.CAO, lech = (X.CO / 2 - X.NEO.x) / X.CO * cao, day = (X.CO - X.NEO.y) / X.CO * cao;
    H.m.quaternion.copy(cam.quaternion); H.m.scale.set(cao * u.mat, cao, 1);
    H.m.position.set(u.x + lech * u.mat, 0, u.y); H.m.translateY(-day);
    const c = H.m.material.color; if (n.chop > 0) c.setRGB(3, 1.3, 1.1); else if (u.mien > 0) c.setRGB(1.5, 1.5, 1.5); else c.setRGB(1, 1, 1);
    H.m.material.opacity = u.mien > 0 ? 0.6 : 1; H.m.visible = true; H.bong.visible = true; H.bong.position.set(u.x, 0.03, u.y); H.bong.scale.set(u.r * 1.25, u.r * 0.8, 1);
  }
  const tamTa = phang(new THREE.RingGeometry(0.985, 1, 80), mo(0x2f5f66, 0.55), 0, 0, 0.035);
  const dich = phang(new THREE.RingGeometry(0.22, 0.34, 24), mo(0x2f5f66, 0.9), 0, 0, 0.04);
  const vongTroi = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 40), new THREE.MeshBasicMaterial({ color: 0x7a5a2a })); vongTroi.rotation.x = Math.PI / 2; sc.add(vongTroi);
  const vung = new THREE.Group(); sc.add(vung); let vungG = null, vungDay = null;
  const dung = g => { g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); };
  function veVung(s) {
    const g = s.b.gong;
    if (g !== vungG) {
      vung.children.slice().forEach(c => { vung.remove(c); dung(c); }); vungG = g; vungDay = null; if (!g) return;
      const d = g.d, hinhVung = () => {
        if (d.kieu === 'quat') return new THREE.CircleGeometry(d.tam + g.r, 32, -d.goc / 2, d.goc);
        if (d.kieu === 'tron') return new THREE.CircleGeometry(d.tam, 48);
        const dai = d.kieu === 'lao' ? d.dai : d.den, rong = d.kieu === 'lao' ? d.rong : 1.2, p = new THREE.PlaneGeometry(dai, rong); p.translate(dai / 2, 0, 0); return p;
      };
      const nen = new THREE.Mesh(hinhVung(), mo(0xa8321f, 0.22)), day = new THREE.Mesh(hinhVung(), mo(0xa8321f, 0.42));
      [nen, day].forEach(o => { o.rotation.order = 'YXZ'; o.rotation.x = -Math.PI / 2; o.rotation.y = -g.goc; o.position.set(g.x, 0.045, g.y); vung.add(o); }); vungDay = day;
    }
    if (g && vungDay) { const f = Math.min(1, g.t / g.d.gong); if (g.d.kieu === 'lao' || g.d.kieu === 'nem') vungDay.scale.set(f, 1, 1); else vungDay.scale.set(f, f, 1); }
  }

  const danM = new Map();
  const taoDan = o => {
    let m;
    if (o.id === 'da') m = khoi(0.35, 0x77746a);
    else { m = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: o.id === 'cham' ? 0x3f8fb4 : o.id === 'troi' ? 0x8a642c : 0x23201b })); if (o.id === 'troi') m.scale.set(0.7, 3, 3); }
    sc.add(m); return m;
  };

  const nay = { p: { rung: 0, chop: 0, chet: null }, b: { rung: 0, chop: 0, chet: null } };
  function veHinh(s, k, H, ten, cao, u, t, dt) {
    const n = nay[k], tex = anh(ten), im = tex.image; if (H.m.material.map !== tex) { H.m.material.map = tex; H.m.material.needsUpdate = true; }
    const tiLe = im && im.height ? im.width / im.height : k === 'p' ? 0.6 : 1.5;
    n.rung = Math.max(0, n.rung - dt); n.chop = Math.max(0, n.chop - dt);
    const gong = k === 'b' && u.gong, lao = u.pose === 'tan_cong' && u.poseT > 0 ? Math.sin(Math.min(1, u.poseT / 0.3) * Math.PI) * 0.35 : 0;
    const buoc = u.di ? Math.abs(Math.sin(t * 11)) * 0.09 : 0, tho = 1 + Math.sin(t * 2.6 + (k === 'b' ? 2 : 0)) * 0.012;
    let sx = cao * tiLe * u.mat, sy = cao * tho, y = buoc, ox = u.mat * lao + (n.rung > 0 ? Math.sin(t * 90) * 0.12 : 0);
    if (gong) { const f = Math.min(1, u.gong.t / u.gong.d.gong); sy *= 1 - 0.1 * f; sx *= 1 + 0.06 * f; ox += Math.sin(t * 55) * 0.05 * f - u.mat * 0.3 * f; }
    H.m.scale.set(sx, sy, 1); H.m.position.set(u.x + ox, y, u.y); H.m.quaternion.copy(cam.quaternion);
    if (u.khung > 0) H.m.rotateZ(Math.sin(t * 7) * 0.12 - u.mat * 0.18);
    const c = H.m.material.color; if (n.chop > 0) c.setRGB(3, 1.3, 1.1); else if (k === 'b' && u.cham > 0) c.setRGB(0.55, 0.8, 1.25); else if (u.mien > 0) c.setRGB(1.5, 1.5, 1.5); else c.setRGB(1, 1, 1);
    H.m.material.opacity = u.mien > 0 ? 0.6 : 1; H.m.visible = true; H.bong.visible = true;
    H.bong.position.set(u.x, 0.03, u.y); H.bong.scale.set(u.r * 1.25, u.r * 0.8, 1);
    const thua = s.xong === (k === 'p' ? 'thua' : 'thang');
    if (thua) { if (n.chet == null) n.chet = 0; n.chet += dt; H.m.position.y = Math.max(0, Math.sin(Math.min(1, n.chet / 0.7) * Math.PI) * 1.4); H.m.visible = n.chet < 1.6 && Math.floor(n.chet * 14) % 2 === 0; H.bong.visible = n.chet < 1.6; } else n.chet = null;
  }

  // máy quay giữ góc, bám điểm giữa hai bên và lùi ra khi hai bên cách xa (đủ chỗ thấy vùng đỏ)
  const nhin = { x: 0, z: 0, xa: 24 }; let moi = true;
  function co(s, dt) {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (canvas.width !== Math.round(w * rd.getPixelRatio()) || canvas.height !== Math.round(h * rd.getPixelRatio())) rd.setSize(w, h, false);
    cam.aspect = w / h; const tg = Math.tan(cam.fov * Math.PI / 360), dx = Math.abs(s.p.x - s.b.x), dz = Math.abs(s.p.y - s.b.y);
    const xa = Math.min(68, Math.max(17, (dx / 2 + 2.5 + 1.5 * Math.min(1.3, cam.aspect)) / (tg * cam.aspect), (dz / 2 + 4.5) / tg * 0.95)), f = moi ? 1 : Math.min(1, dt * 2.5); moi = false;
    nhin.x += ((s.p.x + s.b.x) / 2 - nhin.x) * f; nhin.z += ((s.p.y + s.b.y) / 2 - nhin.z) * f; nhin.xa += (xa - nhin.xa) * f;
    cam.position.set(nhin.x, nhin.xa * Math.sin(NGHIENG), nhin.z + nhin.xa * Math.cos(NGHIENG) + 0.4); cam.lookAt(nhin.x, 0.6, nhin.z + 0.4); cam.updateProjectionMatrix(); sc.fog.near = nhin.xa + 8; sc.fog.far = nhin.xa + 40; cam.far = nhin.xa + 90; cam.updateProjectionMatrix();
  }

  const tia = new THREE.Raycaster(), mat = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v = new THREE.Vector3();
  return {
    rd, che: rg.che,
    trung(k) { nay[k].rung = 0.22; nay[k].chop = 0.1; },
    lamLai() { rg.chem = 9; rg.pose = 0; nay.p.chet = nay.b.chet = null; vungG = undefined; moi = true; },
    // điểm trên mặt đất dưới con trỏ + có trúng hình con thú không
    chon(px, py, s) {
      const r = canvas.getBoundingClientRect(), n = new THREE.Vector2((px - r.left) / r.width * 2 - 1, -(py - r.top) / r.height * 2 + 1); tia.setFromCamera(n, cam);
      const trungThu = tia.intersectObject(thu.m).length > 0, p = tia.ray.intersectPlane(mat, v);
      return { thu: trungThu || (p && Math.hypot(p.x - s.b.x, p.z - s.b.y) < s.b.r + 0.4), x: p ? p.x : 0, y: p ? p.z : 0 };
    },
    chieuLen(x3, y3, z3) { v.set(x3, y3, z3).project(cam); return { x: (v.x + 1) / 2 * canvas.clientWidth, y: (1 - v.y) / 2 * canvas.clientHeight }; },
    ve(s, t, dt, chonKy) {
      co(s, dt || 0.016);
      if (rig && rig.san && rg.che.xuong && s.vkId === 'kiem') veXuong(s, dt); else veHinh(s, 'p', nguoi, `${s.vkId}_${s.p.khung > 0 ? 'phong_ngu' : s.p.mien > 0 ? 'phong_ngu' : s.p.pose}`, CAO_NGUOI, s.p, t, dt);
      veHinh(s, 'b', thu, s.thuId, s.T.cao * PHONG_THU, s.b, t, dt);
      const k = chonKy ? (chonKy === 'chieu' ? s.V.chieu : CF.ky[chonKy]) : null, tam = k ? (k.tam || k.xa) : s.V.tam + s.b.r;
      tamTa.position.set(s.p.x, 0.035, s.p.y); tamTa.scale.set(tam, tam, 1); tamTa.material.opacity = k ? 0.95 : 0.4;
      const l = s.p.lenh; dich.visible = l.k === 'di'; if (l.k === 'di') dich.position.set(l.x, 0.04, l.y);
      vongTroi.visible = s.b.troi > 0; if (vongTroi.visible) { vongTroi.position.set(s.b.x, 0.45, s.b.y); vongTroi.scale.setScalar(s.b.r * 1.15); }
      veVung(s);
      const con = new Set(s.dan); s.dan.forEach(o => { let m = danM.get(o); if (!m) danM.set(o, m = taoDan(o)); m.position.set(o.x, o.id === 'da' ? 1.1 : 1, o.y); if (o.id === 'da') m.rotation.x += dt * 9; else m.rotation.y = -Math.atan2(o.hy, o.hx); });
      danM.forEach((m, o) => { if (!con.has(o)) { sc.remove(m); dung(m); danM.delete(o); } });
      rd.render(sc, cam);
    },
  };
}
