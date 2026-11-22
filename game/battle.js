// BẢN THỬ CHIẾN ĐẤU 1 ĐẤU 1 (canvas 2D, không phụ thuộc thư viện): nhân vật đứng (rung nhẹ, giật, lao tới) + hiệu ứng: vết chém, nổ, khiên bật, mắt lóe, lướt/tàn ảnh, hào quang, sét.
// Ảnh hiệu ứng ở art/fx/*.png (vẽ bằng ComfyUI, alpha = độ sáng; nhuộm màu theo hệ lúc chạy). Mỗi đòn là một hàm; combo = chuỗi (thời gian, hàm) -> sau này lấy từ danh sách sự kiện của engine.fight.
// Dùng: const B = BATTLE.create(canvas); await B.load({ A: 'giang_bat', B: 'ly_tam_dao' }); B.start(); B.play('pha_giap'); ... Số liệu hiệu năng: B.stats().
(function (root) {
  'use strict';
  const LW = 1280, LH = 720, GROUND = 655, EH = 480;
  const ELEM = { kim: ['Kim', '#ffe9a8'], moc: ['Mộc', '#8be88a'], thuy: ['Thủy', '#74c8ff'], hoa: ['Hỏa', '#ff8040'], tho: ['Thổ', '#d8aa60'], loi: ['Lôi', '#c0a8ff'] };
  const FX_FILES = ['slash_a', 'slash_b', 'glint', 'hex_shield', 'fire_burst', 'smoke', 'lightning', 'aura_swirl'];
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const EASE = { out: t => 1 - Math.pow(1 - t, 3), inout: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, lin: t => t, back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2) };
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  function create(canvas) {
    const ctx = canvas.getContext('2d'); canvas.width = LW; canvas.height = LH;
    const TEX = {}, cache = {}; let BG = null;
    const S = { ents: {}, tweens: [], queue: [], back: [], front: [], parts: [], nums: [], ghosts: [], time: 0, hitstop: 0, shake: 0, flash: 0, flashCol: '#fff', el: 'kim', q: 1, jitter: true, running: false, fps: 60, last: 0 };

    /* ---------- ảnh nhuộm màu theo hệ (alpha của ảnh = cường độ) ---------- */
    function tinted(name, color, core = 0.55) {
      const k = name + color + core; if (cache[k]) return cache[k]; const im = TEX[name]; if (!im) return mkCanvas(2, 2);
      const c = mkCanvas(im.width, im.height), x = c.getContext('2d'); x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = core; x.drawImage(im, 0, 0); return cache[k] = c;
    }
    function silhouette(img, color) { const k = 'sil' + img.src + color; if (cache[k]) return cache[k]; const c = mkCanvas(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return cache[k] = c; }
    const col = () => ELEM[S.el][1];

    /* ---------- tween + hàng đợi thời gian ---------- */
    function tween(o, props, dur, ease = EASE.out, done) { const from = {}; for (const k in props) from[k] = o[k]; S.tweens.push({ o, props, from, t: 0, dur, ease, done }); }
    const after = (ms, fn) => S.queue.push({ at: S.time + ms, fn });
    const ent = k => S.ents[k], other = k => S.ents[k === 'A' ? 'B' : 'A'];
    const bodyC = (e, f = 0.5) => ({ x: e.x + e.ox, y: e.y + e.oy - EH * f });

    /* ---------- hạt ---------- */
    const cap = () => Math.round(700 * S.q);
    function spark(x, y, n, color, o = {}) {
      n = Math.round(n * S.q); for (let i = 0; i < n && S.parts.length < cap(); i++) { const a = o.dir != null ? o.dir + rnd(-o.spread || 0.9, o.spread || 0.9) : rnd(0, Math.PI * 2), sp = rnd(o.min || 180, o.max || 620); S.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g == null ? 520 : o.g, life: 0, max: rnd(0.28, o.life || 0.7), size: rnd(1.5, o.size || 4), color, line: true, mode: 'lighter' }); }
    }
    function dust(x, y, n) { n = Math.round(n * S.q); for (let i = 0; i < n && S.parts.length < cap(); i++) S.parts.push({ x: x + rnd(-30, 30), y, vx: rnd(-60, 60), vy: rnd(-90, -20), g: -10, life: 0, max: rnd(0.4, 0.9), size: rnd(6, 16), color: 'rgba(200,185,160,', mode: 'source-over', soft: true }); }

    /* ---------- hiệu ứng ---------- */
    const addFx = (fx, layer = 'front') => { fx.t = 0; S[layer].push(fx); return fx; };
    function slash(key, o = {}) {      // vết chém quét qua thân mục tiêu
      const e = ent(key), c = bodyC(e, o.at == null ? 0.52 : o.at), name = o.tex || 'slash_a', img = tinted(name, ELEM[o.el || S.el][1]), sc = (o.scale || 1) * EH * 1.05 / Math.max(img.width, img.height), w = img.width * sc, h = img.height * sc, oc = mkCanvas(img.width, img.height), ox = oc.getContext('2d');
      const ang = (o.angle == null ? -25 : o.angle) * Math.PI / 180, flip = o.flip ? -1 : 1, dur = o.dur || 360;
      addFx({ dur, update(dt) { this.t += dt; return this.t < dur; }, draw(g) {
        const p = clamp(this.t / dur, 0, 1), head = EASE.out(Math.min(1, p / 0.7)), tail = clamp((p - 0.35) / 0.65, 0, 1);
        ox.globalCompositeOperation = 'source-over'; ox.clearRect(0, 0, oc.width, oc.height); ox.drawImage(img, 0, 0);
        ox.globalCompositeOperation = 'destination-in'; const gr = ox.createLinearGradient(0, 0, oc.width, 0), t0 = tail * 1.0, h0 = head;
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(clamp(t0 - 0.001, 0, 1), 'rgba(0,0,0,0)'); gr.addColorStop(clamp(t0 + 0.18, 0, 1), 'rgba(0,0,0,1)'); gr.addColorStop(clamp(h0, 0, 1), 'rgba(0,0,0,1)'); gr.addColorStop(clamp(h0 + 0.03, 0, 1), 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ox.fillStyle = gr; ox.fillRect(0, 0, oc.width, oc.height);
        g.save(); g.translate(c.x, c.y); g.rotate(ang); g.scale(flip, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - clamp((p - 0.75) / 0.25, 0, 1) * 0.6; g.drawImage(oc, -w / 2, -h / 2, w, h); g.globalAlpha *= 0.55; g.drawImage(oc, -w * 0.54, -h * 0.54, w * 1.08, h * 1.08); g.restore();
      } });
      after(dur * 0.22, () => spark(c.x, c.y, 12, ELEM[o.el || S.el][1], { dir: ang + (flip > 0 ? 0 : Math.PI), spread: 1.4 }));
    }
    function hit(key, dmg, o = {}) {      // trúng đòn: khựng khung hình, nháy trắng, giật lùi, rung màn hình, số sát thương
      const e = ent(key), crit = !!o.crit, c = bodyC(e, 0.55), dir = key === 'A' ? -1 : 1;
      S.hitstop = crit ? 120 : 65; S.shake = Math.max(S.shake, crit ? 18 : 9); e.white = 1; if (crit) { S.flash = 0.28; S.flashCol = '#fff0c8'; }
      tween(e, { ox: dir * (crit ? 46 : 26) }, 70, EASE.out, () => tween(e, { ox: 0 }, 260, EASE.out));
      spark(c.x, c.y, crit ? 34 : 18, ELEM[o.el || S.el][1], { dir: dir > 0 ? 0 : Math.PI, spread: 1.3 }); spark(c.x, c.y, 8, '#ffffff', { max: 380 });
      if (dmg != null) S.nums.push({ x: c.x + rnd(-20, 20), y: c.y - 70, text: String(dmg) + (crit ? '!' : ''), t: 0, crit });
    }
    function explode(x, y, o = {}) {      // nổ: quả cầu lửa + vòng sóng xung + khói + tia lửa
      const color = ELEM[o.el || S.el][1], size = (o.size || 1) * EH * 0.8, fire = tinted('fire_burst', color, 0.35), ring = o.ring !== false;
      S.shake = Math.max(S.shake, 16 * (o.size || 1)); S.flash = Math.max(S.flash, 0.2); S.flashCol = color; S.hitstop = Math.max(S.hitstop, 60);
      addFx({ dur: 620, update(dt) { this.t += dt; return this.t < this.dur; }, draw(g) {
        const p = this.t / this.dur, e1 = EASE.out(Math.min(1, p / 0.45)), a = 1 - clamp((p - 0.35) / 0.65, 0, 1), s = size * (0.25 + 0.95 * e1) / Math.max(fire.width, fire.height) * 1.0;
        g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(p * 0.6); g.globalAlpha = a; g.drawImage(fire, -fire.width * s / 2, -fire.height * s / 2, fire.width * s, fire.height * s); g.restore();
        const gr = g.createRadialGradient(x, y, 0, x, y, size * 0.5 * (0.3 + e1)); gr.addColorStop(0, 'rgba(255,255,240,' + 0.9 * a + ')'); gr.addColorStop(1, 'rgba(255,255,240,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.beginPath(); g.arc(x, y, size * 0.6, 0, 7); g.fill(); g.restore();
        if (ring) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = color; g.lineWidth = 10 * (1 - p) + 1; g.globalAlpha = 0.8 * (1 - p); g.beginPath(); g.ellipse(x, y, size * 0.9 * EASE.out(p), size * 0.32 * EASE.out(p), 0, 0, 7); g.stroke(); g.restore(); }
      } });
      spark(x, y, 46, color, { max: 760, life: 0.9, size: 5 }); spark(x, y, 16, '#ffffff', { max: 520 });
      for (let i = 0; i < 4; i++) after(60 + i * 70, () => { const sx = x + rnd(-60, 60), sy = y + rnd(-40, 30), sm = tinted('smoke', '#8a8478', 0.2); addFx({ dur: 900, update(dt) { this.t += dt; return this.t < this.dur; }, draw(g) { const p = this.t / this.dur, s = (0.25 + p * 0.45) * size / 340; g.save(); g.globalAlpha = 0.45 * (1 - p); g.drawImage(sm, sx - sm.width * s / 2, sy - sm.height * s / 2 - p * 60, sm.width * s, sm.height * s); g.restore(); } }); });
    }
    function shield(key, on = true, o = {}) {      // khiên: bật/tắt; đỡ đòn -> shieldHit
      const e = ent(key); if (!on) { if (e.shield) e.shield.off = true; return; }
      if (e.shield && !e.shield.off) return; const sh = e.shield = { t: 0, a: 0, hit: 0, off: false, el: o.el || S.el };
      addFx({ update(dt) { sh.t += dt; sh.a = sh.off ? sh.a - dt / 260 : Math.min(1, sh.a + dt / 220); sh.hit = Math.max(0, sh.hit - dt / 380); if (sh.off && sh.a <= 0) { e.shield = null; return false; } return true; }, draw(g) {
        const im = tinted('hex_shield', ELEM[sh.el][1], 0.35), c = bodyC(e, 0.5), pulse = 0.06 * Math.sin(sh.t / 260), s = (EH * 1.18 / Math.max(im.width, im.height)) * (EASE.out(Math.min(1, sh.t / 260)) * 0.5 + 0.5) * (1 + pulse + sh.hit * 0.07);
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(sh.a, 0, 1) * (0.5 + 0.12 * Math.sin(sh.t / 160) + sh.hit * 0.5); g.drawImage(im, c.x - im.width * s / 2, c.y - im.height * s / 2, im.width * s, im.height * s); g.restore();
        if (sh.hit > 0) { const rr = (1 - sh.hit) * EH * 0.55; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = ELEM[sh.el][1]; g.globalAlpha = sh.hit * 0.8; g.lineWidth = 6 * sh.hit + 1; g.beginPath(); g.arc(sh.hx || c.x, sh.hy || c.y, rr * 0.6, 0, 7); g.stroke(); g.restore(); }
      } }, 'front');
    }
    function shieldHit(key, fromKey) {
      const e = ent(key); if (!e.shield) return; const c = bodyC(e, 0.5), dir = fromKey === 'A' || (fromKey == null && key === 'B') ? -1 : 1; e.shield.hit = 1; e.shield.hx = c.x + dir * EH * 0.22; e.shield.hy = c.y + rnd(-60, 40);
      S.hitstop = Math.max(S.hitstop, 45); S.shake = Math.max(S.shake, 6); spark(e.shield.hx, e.shield.hy, 22, ELEM[e.shield.el][1], { dir: dir > 0 ? Math.PI : 0, spread: 1.2 }); tween(e, { ox: -dir * 10 }, 60, EASE.out, () => tween(e, { ox: 0 }, 200));
    }
    function eyes(key, o = {}) {      // mắt lóe sáng (hiện tại gắn vào vùng đầu; về sau lấy toạ độ mắt từ điểm neo)
      const e = ent(key), im = tinted('glint', o.color || '#fff2c0', 0.8), c = { x: e.x + e.ox, y: e.y + e.oy - EH * (e.eyeY || 0.865) }, dur = o.dur || 640;
      addFx({ update(dt) { this.t += dt; return this.t < dur; }, draw(g) {
        const p = this.t / dur, pop = p < 0.3 ? EASE.back(p / 0.3) : 1 - (p - 0.3) / 0.7 * 0.35, a = p < 0.15 ? p / 0.15 : 1 - clamp((p - 0.5) / 0.5, 0, 1), s = 0.26 * pop * (EH / 480) / Math.max(1, im.width / 700);
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(a, 0, 1); for (const dx of [-15, 15]) { g.save(); g.translate(c.x + dx, c.y); g.rotate(0.08 * Math.sin(p * 9)); g.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s * (0.7)); g.restore(); }
        g.globalAlpha = clamp(a, 0, 1) * 0.55; g.fillStyle = o.color || '#fff2c0'; g.fillRect(c.x - 90 * pop, c.y - 1.2, 180 * pop, 2.4); g.restore();
      } });
    }
    function dash(key, toX, dur = 240, o = {}) {      // lướt: tàn ảnh + vệt gió + bụi
      const e = ent(key), color = ELEM[o.el || S.el][1]; let acc = 0; const dir = Math.sign(toX - e.x) || 1;
      tween(e, { x: toX }, dur, EASE.out); dust(e.x, e.y, 8);
      addFx({ dur: dur + 120, update(dt) { this.t += dt; acc += dt; if (this.t < dur) while (acc > 28) { acc -= 28; S.ghosts.push({ e, x: e.x + e.ox, y: e.y + e.oy, a: 0.5, color }); } return this.t < this.dur; }, draw(g) {
        if (this.t > dur) return; const c = bodyC(e, 0.5); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = color; g.lineCap = 'round'; for (let i = 0; i < 10 * S.q; i++) { const y = c.y + rnd(-EH * 0.42, EH * 0.42), len = rnd(90, 260), x0 = c.x - dir * rnd(40, 200); g.globalAlpha = rnd(0.15, 0.5); g.lineWidth = rnd(1, 3); g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 - dir * len, y); g.stroke(); } g.restore();
      } });
      after(dur, () => dust(e.x, e.y, 10));
    }
    function aura(key, o = {}) {      // hào quang tích khí: vòng xoáy sau lưng + hạt bay lên
      const e = ent(key), dur = o.dur || 1400, im = tinted('aura_swirl', ELEM[o.el || S.el][1], 0.5); let acc = 0;
      addFx({ update(dt) { this.t += dt; acc += dt; while (acc > 45) { acc -= 45; spark(e.x + rnd(-110, 110), e.y - rnd(0, EH * 0.7), 1, ELEM[o.el || S.el][1], { dir: -Math.PI / 2, spread: 0.3, min: 60, max: 220, g: -40, life: 1.0, size: 3 }); } return this.t < dur; }, draw(g) {
        const p = this.t / dur, a = Math.min(1, p / 0.2) * (1 - clamp((p - 0.75) / 0.25, 0, 1)), s = (EH * 1.05 / Math.max(im.width, im.height)) * (1 + 0.06 * Math.sin(this.t / 140)), c = bodyC(e, 0.45);
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.75; g.translate(c.x, c.y); g.rotate(this.t / 380); g.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); g.rotate(-this.t / 190); g.globalAlpha = a * 0.4; g.scale(0.7, 0.7); g.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); g.restore();
      } }, 'back');
    }
    function lightning(key, o = {}) {      // sét đánh xuống mục tiêu
      const e = ent(key), im = tinted('lightning', ELEM[o.el || 'loi'][1], 0.7), c = bodyC(e, 0.55), x = c.x + rnd(-20, 20), top = 0, bot = c.y + EH * 0.3, dur = 380;
      S.flash = Math.max(S.flash, 0.35); S.flashCol = ELEM[o.el || 'loi'][1];
      addFx({ update(dt) { this.t += dt; return this.t < dur; }, draw(g) { const p = this.t / dur, fl = (p < 0.5 ? (Math.floor(p * 18) % 2 ? 1 : 0.35) : 1 - (p - 0.5) / 0.5), h = bot - top, w = im.width * h / im.height; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(fl, 0, 1); g.drawImage(im, x - w / 2 * 1.6, top, w * 1.6, h); g.globalAlpha *= 0.5; g.drawImage(im, x - w * 1.2, top, w * 2.4, h); g.restore(); } });
      after(80, () => spark(x, bot - 60, 30, ELEM[o.el || 'loi'][1], { dir: -Math.PI / 2, spread: 1.6 }));
    }

    /* ---------- combo mẫu (sau này: danh sách sự kiện từ engine.fight) ---------- */
    const COMBOS = {
      pha_giap() {      // Phá Giáp Thương: tích khí -> lao tới -> ba nhát -> nổ
        const A = ent('A'), B = ent('B'), x0 = A.x0, near = B.x0 - EH * 0.48; S.el = 'kim';
        eyes('A'); aura('A', { dur: 1000 }); after(1000, () => dash('A', near, 230)); after(1180, () => { slash('B', { angle: -32, scale: 0.9 }); }); after(1230, () => hit('B', 128)); after(1420, () => { slash('B', { angle: 28, tex: 'slash_b', scale: 0.95, flip: true }); }); after(1470, () => hit('B', 141));
        after(1700, () => { slash('B', { angle: -62, scale: 1.2, dur: 460 }); }); after(1790, () => { hit('B', 366, { crit: true }); explode(B.x + B.ox, B.y - EH * 0.5, { size: 1.0, el: 'hoa' }); }); after(2300, () => dash('A', x0, 320));
      },
      khien() {      // đối phương bật khiên, đỡ ba đòn, khiên vỡ
        const A = ent('A'), B = ent('B'); S.el = 'thuy'; shield('B', true); eyes('B', { color: '#bfe8ff' });
        for (let i = 0; i < 3; i++) after(700 + i * 520, () => { slash('B', { angle: -20 + i * 25, tex: i === 1 ? 'slash_b' : 'slash_a', at: 0.5 }); after(120, () => shieldHit('B', 'A')); });
        after(2500, () => { explode(B.x + B.ox - 80, B.y - EH * 0.5, { size: 0.9, el: 'hoa' }); shieldHit('B', 'A'); }); after(2900, () => { shield('B', false); hit('B', 212, { crit: true }); });
      },
      loi() { S.el = 'loi'; aura('A', { el: 'loi', dur: 900 }); eyes('A', { color: '#d8caff' }); after(800, () => { lightning('B'); after(90, () => hit('B', 180, { el: 'loi' })); }); after(1300, () => { lightning('B'); after(90, () => hit('B', 205, { el: 'loi', crit: true })); }); },
    };

    /* ---------- vòng lặp ---------- */
    function update(raw) {
      let dt = raw; if (S.hitstop > 0) { S.hitstop -= raw; dt = 0; } S.time += dt;
      for (let i = S.queue.length - 1; i >= 0; i--) if (S.queue[i].at <= S.time) { const q = S.queue.splice(i, 1)[0]; q.fn(); }
      for (let i = S.tweens.length - 1; i >= 0; i--) { const t = S.tweens[i]; t.t += dt; const p = clamp(t.t / t.dur, 0, 1), k = t.ease(p); for (const key in t.props) t.o[key] = t.from[key] + (t.props[key] - t.from[key]) * k; if (p >= 1) { S.tweens.splice(i, 1); if (t.done) t.done(); } }
      for (const L of ['back', 'front']) S[L] = S[L].filter(f => f.update(dt));
      for (const p of S.parts) { p.life += dt / 1000; p.vy += p.g * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; p.vx *= 1 - 0.8 * dt / 1000; } S.parts = S.parts.filter(p => p.life < p.max);
      for (const n of S.nums) n.t += raw; S.nums = S.nums.filter(n => n.t < 1100);
      for (const g of S.ghosts) g.a -= raw / 330 * 0.5; S.ghosts = S.ghosts.filter(g => g.a > 0);
      S.shake *= Math.pow(0.002, raw / 1000); if (S.shake < 0.2) S.shake = 0; S.flash = Math.max(0, S.flash - raw / 400);
      for (const k in S.ents) { const e = S.ents[k]; e.idle += raw; e.white = Math.max(0, e.white - raw / 140); }
    }
    function drawEnt(e) {
      const im = e.img; if (!im) return; const dh = EH, dw = EH * im.width / im.height, br = 1 + 0.007 * Math.sin(e.idle * 0.0034 + e.ph), jx = S.jitter ? Math.sin(e.idle * 0.011 + e.ph) * 1.2 : 0, jy = S.jitter ? Math.sin(e.idle * 0.017 + e.ph * 2) * 0.8 : 0;
      ctx.save(); ctx.translate(e.x + e.ox + jx, e.y + e.oy + jy); ctx.scale(1, br); ctx.drawImage(im, -dw / 2, -dh, dw, dh); if (e.white > 0) { ctx.globalAlpha = e.white; ctx.drawImage(silhouette(im, '#ffffff'), -dw / 2, -dh, dw, dh); } ctx.restore();
    }
    function draw() {
      ctx.clearRect(0, 0, LW, LH); const sx = S.shake ? rnd(-S.shake, S.shake) : 0, sy = S.shake ? rnd(-S.shake, S.shake) : 0;
      ctx.save(); ctx.translate(sx, sy); if (BG) { const r = Math.max((LW + 40) / BG.width, (LH + 40) / BG.height); ctx.drawImage(BG, (LW - BG.width * r) / 2, (LH - BG.height * r) / 2, BG.width * r, BG.height * r); } ctx.fillStyle = 'rgba(10,8,5,.18)'; ctx.fillRect(-20, -20, LW + 40, LH + 40);
      for (const k in S.ents) { const e = S.ents[k]; ctx.save(); ctx.fillStyle = 'rgba(15,10,5,.42)'; ctx.beginPath(); ctx.ellipse(e.x + e.ox * 0.4, e.y - 2, EH * 0.2, 14, 0, 0, 7); ctx.fill(); ctx.restore(); }
      for (const f of S.back) f.draw(ctx);
      for (const g of S.ghosts) { const im = g.e.img; if (!im) continue; const dw = EH * im.width / im.height; ctx.save(); ctx.globalAlpha = clamp(g.a, 0, 1) * 0.7; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(silhouette(im, g.color), g.x - dw / 2, g.y - EH, dw, EH); ctx.restore(); }
      for (const k of ['A', 'B']) drawEnt(S.ents[k]);
      for (const f of S.front) f.draw(ctx);
      for (const p of S.parts) { const a = 1 - p.life / p.max; ctx.save(); ctx.globalCompositeOperation = p.mode; if (p.soft) { ctx.fillStyle = p.color + (0.35 * a).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.5 - a * 0.5), 0, 7); ctx.fill(); } else { ctx.globalAlpha = a; ctx.strokeStyle = p.color; ctx.lineWidth = p.size; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.022, p.y - p.vy * 0.022); ctx.stroke(); } ctx.restore(); }
      ctx.restore();
      for (const n of S.nums) { const p = n.t / 1100, rise = EASE.out(Math.min(1, p / 0.5)) * 60, a = 1 - clamp((p - 0.6) / 0.4, 0, 1), sc = n.crit ? 1.35 + 0.4 * (1 - Math.min(1, p / 0.25)) : 1; ctx.save(); ctx.globalAlpha = a; ctx.translate(n.x, n.y - rise); ctx.scale(sc, sc); ctx.font = '800 44px Cambria, serif'; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(30,10,0,.9)'; ctx.strokeText(n.text, 0, 0); ctx.fillStyle = n.crit ? '#ffd24a' : '#fff6e0'; ctx.fillText(n.text, 0, 0); ctx.restore(); }
      if (S.flash > 0) { ctx.save(); ctx.globalAlpha = clamp(S.flash, 0, 1) * 0.5; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = S.flashCol; ctx.fillRect(0, 0, LW, LH); ctx.restore(); }
    }
    function frame(ts) {
      if (!S.running) return; const raw = Math.min(50, ts - (S.last || ts)); S.last = ts; if (raw > 0) S.fps += (1000 / raw - S.fps) * 0.08; update(raw); draw(); requestAnimationFrame(frame);
    }
    async function load(ids, opt = {}) {
      const bg = await loadImg(opt.bg || 'art/in_vo_quan.png'); BG = bg; for (const n of FX_FILES) TEX[n] = await loadImg(`art/fx/${n}.png`);
      const mk = async (k, id, x) => { const f = root.FIGURES && root.FIGURES[id]; const img = f ? await loadImg(f.f) : null; S.ents[k] = { id, img, x, x0: x, y: GROUND, ox: 0, oy: 0, white: 0, idle: Math.random() * 3000, ph: Math.random() * 6 }; };
      await mk('A', ids.A, 400); await mk('B', ids.B, 880); return S;
    }
    function reset() { S.queue.length = 0; S.tweens.length = 0; S.back.length = 0; S.front.length = 0; S.parts.length = 0; S.ghosts.length = 0; S.nums.length = 0; S.hitstop = 0; S.shake = 0; S.flash = 0; for (const k in S.ents) { const e = S.ents[k]; e.x = e.x0; e.ox = e.oy = 0; e.shield = null; e.white = 0; } }
    return {
      advance(ms) { for (let t = 0; t < ms; t += 16) update(16); draw(); },      // chạy mô phỏng theo thời gian cố định (dùng để chụp / kiểm thử không phụ thuộc tốc độ máy)
      load, reset, start() { if (!S.running) { S.running = true; S.last = 0; requestAnimationFrame(frame); } }, stop() { S.running = false; },
      slash, hit, explode, shield, shieldHit, eyes, dash, aura, lightning, play: n => { COMBOS[n](); }, combos: () => Object.keys(COMBOS),
      setElement: k => { S.el = k; }, setQuality: q => { S.q = q; }, setJitter: v => { S.jitter = !!v; }, elements: () => ELEM, ent, rawState: () => S,
      stats: () => ({ fps: Math.round(S.fps), parts: S.parts.length, fx: S.back.length + S.front.length, ghosts: S.ghosts.length })
    };
  }
  root.BATTLE = { create, ELEM, LW, LH };
})(typeof window !== 'undefined' ? window : globalThis);
