// Sân đấu nhìn chéo từ trên cho dau_tay.js (the_gioi/122). Máy quay giữ nguyên hướng, chỉ bám theo người chơi.
// Mỗi đấu sĩ là một tấm 2D (ảnh vẽ từ bộ xương) dựng đứng quay về máy quay.
async function san3D() {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const cv3 = document.createElement('canvas'); cv3.id = 'san3d'; document.body.appendChild(cv3);
  const rd = new THREE.WebGLRenderer({ canvas: cv3, antialias: true }); rd.setPixelRatio(Math.min(2, devicePixelRatio));
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xc4bda2); sc.fog = new THREE.Fog(0xc4bda2, 40, 80);
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 200);
  sc.add(new THREE.HemisphereLight(0xfff6e2, 0x5a5444, 1.6)); const nang = new THREE.DirectionalLight(0xfff0d8, 1.2); nang.position.set(-8, 14, 6); sc.add(nang);
  let hat = 7; const R = () => (hat = (hat * 16807) % 2147483647) / 2147483647;           // cảnh giống nhau mỗi lần
  const BK = 14, NGHIENG = .82, XA = 27;                                                   // bán kính sân (m) · máy quay chúc (rad) · xa (m)

  // đất: cỏ úa + vệt mực loang
  const nen = document.createElement('canvas'); nen.width = nen.height = 1024; const x = nen.getContext('2d');
  x.fillStyle = '#a9aa8c'; x.fillRect(0, 0, 1024, 1024);
  const lap = (px, py, r, ve_) => { for (const a of [-1024, 0, 1024]) for (const b of [-1024, 0, 1024]) if (px + a > -r && px + a < 1024 + r && py + b > -r && py + b < 1024 + r) ve_(px + a, py + b); };      // vẽ nối mép để lát không lộ đường ghép
  for (let i = 0; i < 520; i++) { const px = R() * 1024, py = R() * 1024, r = 10 + R() * 70, c = R() < .55 ? '70,88,66' : R() < .5 ? '122,100,72' : '200,194,160', dam = .08 + R() * .14; lap(px, py, r, (u, v) => { const g = x.createRadialGradient(u, v, 0, u, v, r); g.addColorStop(0, `rgba(${c},${dam})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(u - r, v - r, r * 2, r * 2); }); }
  x.strokeStyle = 'rgba(52,66,44,.45)'; x.lineWidth = 1;
  for (let i = 0; i < 2600; i++) { const px = R() * 1024, py = R() * 1024; for (let j = -1; j <= 1; j++) { x.beginPath(); x.moveTo(px + j * 1.5, py); x.quadraticCurveTo(px + j * 2, py - 3, px + j * 3.5, py - 4 - R() * 3); x.stroke(); } }
  const txNen = new THREE.CanvasTexture(nen); txNen.colorSpace = THREE.SRGBColorSpace; txNen.wrapS = txNen.wrapT = THREE.RepeatWrapping; txNen.repeat.set(4, 4); txNen.anisotropy = 8;
  const nam = (g, m, y, px = 0, pz = 0) => { const o = new THREE.Mesh(g, m); o.rotation.x = -Math.PI / 2; o.position.set(px, y, pz); sc.add(o); return o; };
  const trong = (c, a) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false, side: THREE.DoubleSide });
  nam(new THREE.PlaneGeometry(100, 100), new THREE.MeshBasicMaterial({ map: txNen }), 0);
  nam(new THREE.CircleGeometry(BK, 72), trong(0xc7b48c, .38), .01);
  nam(new THREE.RingGeometry(3.95, 4.05, 72), trong(0x6b5d45, .45), .02);

  const vl = c => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 1 });
  const go = vl(0x6f5537), ngoi = vl(0x454d4f), tuong = vl(0xc6b597), la = vl(0x47553c), tre = vl(0x66633f), da = vl(0x7f7d74);
  const hop = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cot = (r, h, m, n = 7) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r * .85, r, h, n), m); o.position.y = h / 2; return o; };
  const xep = (o, goc, xa) => { o.position.x = Math.cos(goc) * xa; o.position.z = Math.sin(goc) * xa; o.rotation.y = -goc - Math.PI / 2; sc.add(o); return o; };
  const da_ = r => new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), da);
  for (let i = 0; i < 80; i++) { const a = i / 80 * Math.PI * 2, g = new THREE.Group(); g.add(cot(.11, .9, go)); const n = hop(1.2, .1, .08, go); n.position.y = .62; g.add(n); xep(g, a, BK + .5); }
  for (const a of [.35, 1.9, 3.5, 5.2]) { const g = new THREE.Group(); g.add(cot(.26, 1.7, go, 8)); for (let j = 0; j < 3; j++) { const t = hop(.9, .12, .12, go); t.position.y = .7 + j * .35; t.rotation.y = j * 1.3; g.add(t); } xep(g, a, BK - 1.2); }
  for (const a of [.9, 2.6, 4.2, 5.8]) { const g = new THREE.Group(); const t = hop(2.2, .12, .12, go); t.position.y = 1.1; g.add(t); for (let j = -2; j <= 2; j++) { const c = cot(.04, 1.9, go, 5); c.position.x = j * .42; g.add(c); const m = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 5), da); m.position.set(j * .42, 2, 0); g.add(m); } xep(g, a, BK - .6); }
  const NHA = [[4.71, 8], [2.2, 5], [3.55, 4.5], [.5, 4.5]];
  for (const [a, w] of NHA) {
    const g = new THREE.Group(), than = hop(w, 2.6, 3.2, tuong); than.position.y = 1.3; g.add(than);
    const mai = new THREE.Mesh(new THREE.ConeGeometry(1, 1.5, 4), ngoi); mai.rotation.y = Math.PI / 4; mai.scale.set((w + 1.2) * .707, 1, 4.4 * .707); mai.position.y = 3.3; g.add(mai);
    const cua = hop(1.1, 1.8, .08, go); cua.position.set(0, .9, 1.62); g.add(cua); xep(g, a, BK + 4.5);
  }
  for (let i = 0; i < 420; i++) {
    const a = R() * Math.PI * 2, xa = BK + 1.6 + R() * 22, g = new THREE.Group();
    if (R() < .7) { const h = 1.6 + R() * 2.4; g.add(cot(.09, h, tre, 5)); for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.8 - j * .16, .9, 6), la); c.position.y = h * .65 + j * .55; g.add(c); } }
    else { const m = da_(.3 + R() * .8); m.position.y = .2; g.add(m); }
    if (xa < BK + 8.5 && NHA.some(([b]) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < .3)) continue;   // chừa chỗ cho nhà
    xep(g, a, xa);
  }
  for (let i = 0; i < 46; i++) { const a = R() * Math.PI * 2, xa = 5 + R() * (BK - 5.5), m = da_(.06 + R() * .14); m.position.set(Math.cos(a) * xa, .04, Math.sin(a) * xa); m.rotation.y = R() * 6; sc.add(m); }   // đá vụn trong sân (chỉ để thấy mình đang đi)

  // đấu sĩ: tấm ảnh + bóng + vòng chân
  function nguoi(anh, W, H, ax, ay, pxm, mauVong) {
    const tx = new THREE.CanvasTexture(anh); tx.colorSpace = THREE.SRGBColorSpace; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.anisotropy = 4;      // ảnh bị thu nhiều: lọc mipmap cho khỏi bạc, rỗ
    const g = new THREE.PlaneGeometry(W / pxm, H / pxm); g.translate((W / 2 - ax) / pxm, (ay - H / 2) / pxm, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false, fog: false })); sc.add(m);
    const bong = nam(new THREE.CircleGeometry(.42, 20), trong(0x241f16, .34), .025), vong = nam(new THREE.RingGeometry(.48, .56, 32), trong(mauVong, .85), .03);
    return {
      cap(px, pz, mau, coVong) {
        m.position.set(px, 0, pz); m.quaternion.copy(cam.quaternion); m.renderOrder = 100 + pz * 2; m.material.color.setRGB(...mau); tx.needsUpdate = true;      // ai đứng gần máy quay thì đè lên
        bong.position.set(px, .025, pz); vong.position.set(px, .03, pz); vong.visible = coVong;
      },
      bo() { for (const o of [m, bong, vong]) { sc.remove(o); o.geometry.dispose(); o.material.dispose(); } tx.dispose(); }
    };
  }
  // vùng quạt trên đất (tầm đòn): dùng lại mỗi khung
  const quat = []; let nQuat = 0;
  function vung(px, pz, ux, uz, r, cung, mau, a) {
    let o = quat[nQuat++];
    if (!o) { o = nam(new THREE.BufferGeometry(), trong(mau, a), .04); o.userData.k = ''; quat.push(o); }
    const k = r.toFixed(2) + '_' + cung;
    if (o.userData.k !== k) { o.geometry.dispose(); o.geometry = new THREE.CircleGeometry(r, 28, -cung / 2, cung); o.userData.k = k; }
    o.material.color.setHex(mau); o.material.opacity = a; o.position.set(px, .04, pz); o.rotation.z = Math.atan2(-uz, ux); o.visible = true; o.renderOrder = 1;
  }

  const nhin = { x: 0, z: 0 }; let moi = true, rong = 0, cao = 0;
  const tia = new THREE.Raycaster(), mp = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v = new THREE.Vector3(), n2 = new THREE.Vector2();
  return {
    BK, cv: cv3, nguoi, vung,
    lamLai() { moi = true; },
    batDau() { nQuat = 0; },
    theo(px, pz, rung, dt) {
      const w = innerWidth, h = innerHeight; if (w !== rong || h !== cao) { rong = w; cao = h; rd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      const f = moi ? 1 : 1 - Math.exp(-dt * 6); moi = false; nhin.x += (px - nhin.x) * f; nhin.z += (pz - nhin.z) * f;
      const xa = Math.max(XA, 9 / (Math.tan(cam.fov * Math.PI / 360) * cam.aspect)), lac = rung > 0 ? Math.sin(performance.now() / 14) * rung * .09 : 0;      // màn hẹp thì lùi ra
      cam.position.set(nhin.x + lac, xa * Math.sin(NGHIENG), nhin.z + xa * Math.cos(NGHIENG)); cam.lookAt(nhin.x + lac, .6, nhin.z); cam.updateMatrixWorld();
      sc.fog.near = xa + 10; sc.fog.far = xa + 48;
    },
    ve() { for (let i = nQuat; i < quat.length; i++) quat[i].visible = false; rd.render(sc, cam); },
    chieu(px, py, pz) { v.set(px, py, pz).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
    chiDat(mx, my) { n2.set(mx / innerWidth * 2 - 1, 1 - my / innerHeight * 2); tia.setFromCamera(n2, cam); mp.constant = -1; const p = tia.ray.intersectPlane(mp, v); return p ? [p.x, p.z] : null; }    // mặt phẳng ngang ngực (cao 1 m)
  };
}
