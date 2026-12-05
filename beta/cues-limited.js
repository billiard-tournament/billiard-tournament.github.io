// 2 cơ LIMITED (chỉ Admin tặng): MÈO THIÊN SỨ (hồng) và MÈO VŨ TRỤ (vũ trụ vàng). Linh vật mèo do game tự thiết kế.
// Khuôn cây cơ như game: 1920x64 đơn vị, đầu cơ bên trái; hiệu ứng vẽ quanh trục cơ (y = 0), có lớp sau và lớp trước thân cơ.
// © Nguyen Khang MEDIA
(function () {
  const W = 1920, H = 64, CY = 32, TAU = Math.PI * 2;
  const half = (x) => x < 920 ? 7.5 + (x / 920) * 6 : x < 1400 ? 13.5 + ((x - 920) / 480) * 3 : 16.5 + ((x - 1400) / 520) * 3.5;
  function silhouette(g) { g.beginPath(); g.moveTo(4, CY - half(4)); for (let x = 4; x <= W - 2; x += 16) g.lineTo(x, CY - half(x)); g.lineTo(W - 2, CY - half(W - 2)); g.quadraticCurveTo(W + 2, CY, W - 2, CY + half(W - 2)); for (let x = W - 2; x >= 4; x -= 16) g.lineTo(x, CY + half(x)); g.lineTo(4, CY + half(4)); g.quadraticCurveTo(0, CY, 4, CY - half(4)); g.closePath(); }
  const vg = (g, s) => { const gr = g.createLinearGradient(0, 0, 0, H); s.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  const hg = (g, x0, x1, s) => { const gr = g.createLinearGradient(x0, 0, x1, 0); s.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  function heartPath(g, x, y, r) { g.beginPath(); g.moveTo(x, y + r * .9); g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .8, y - r * 1.25, x, y - r * .45); g.bezierCurveTo(x + r * .8, y - r * 1.25, x + r * 1.5, y - r * .1, x, y + r * .9); g.closePath(); }
  function star(g, x, y, r, n, inner) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, rr = i % 2 ? r * (inner || .45) : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); }
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

  // ================= THÂN CƠ =================
  function spritePink() {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.save(); silhouette(g); g.clip();
    // thân trước: trắng ngọc trai ánh hồng
    g.fillStyle = vg(g, [[0, '#ffffff'], [.4, '#ffe3ef'], [1, '#e6a3c0']]); g.fillRect(0, 0, 930, H);
    // báng: pha lê hồng trong
    g.fillStyle = vg(g, [[0, '#ffd1e6'], [.35, '#ff7ab6'], [.7, '#e0408a'], [1, '#8a1c52']]); g.fillRect(930, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 960; x < W; x += 34) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, 0); g.lineTo(x + 2, H); g.lineTo(x - 16, H); g.fill(); } // mặt cắt pha lê
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, CY - 10, W, 3);
    // đầu cơ
    g.fillStyle = '#3d7fd6'; g.fillRect(0, 0, 18, H); g.fillStyle = '#fff8fb'; g.fillRect(18, 0, 26, H);
    // vòng vàng hồng
    const rg = vg(g, [[0, '#fff1e6'], [.45, '#f2b8a0'], [1, '#9a5a48']]); g.fillStyle = rg;
    [[44, 6], [330, 6], [640, 6], [912, 18], [1180, 8], [1460, 12], [1720, 20]].forEach(([x, w]) => g.fillRect(x, 0, w, H));
    // dấu chân mèo dọc báng
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (let x = 1000; x < 1440; x += 88) { const y = CY + ((x / 88) % 2 ? -5 : 5); g.beginPath(); g.ellipse(x, y, 7, 6, 0, 0, TAU); g.fill(); [-8, -3, 3, 8].forEach((dx, i) => { g.beginPath(); g.arc(x + dx, y - 8 + (i === 0 || i === 3 ? 2 : 0), 2.6, 0, TAU); g.fill(); }); }
    // tim pha lê dọc thân trước
    [480, 780].forEach((x) => { heartPath(g, x, CY, 9); g.fillStyle = hg(g, x - 9, x + 9, [[0, '#ff9ccb'], [1, '#d81b74']]); g.fill(); });
    // quấn tay: ruy băng hồng
    g.fillStyle = '#ff9cc8'; g.fillRect(1480, 0, 230, H); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3;
    for (let x = 1480; x < 1710; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 14, H); g.stroke(); }
    // đuôi: pha lê hồng + tim lớn
    g.fillStyle = vg(g, [[0, '#ffe0ee'], [.5, '#ff5aa5'], [1, '#9a1458']]); g.fillRect(1740, 0, 180, H);
    heartPath(g, 1832, CY + 2, 17); g.fillStyle = hg(g, 1810, 1850, [[0, '#fff0f6'], [.4, '#ff6fb0'], [1, '#b0125c']]); g.fill();
    g.fillStyle = '#1a0a12'; g.fillRect(1902, 0, 18, H);
    g.restore(); g.save(); silhouette(g); g.strokeStyle = 'rgba(120,20,70,.45)'; g.lineWidth = 2; g.stroke(); g.restore();
    return c;
  }
  function spriteCosmic() {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), R = rnd(23);
    g.save(); silhouette(g); g.clip();
    g.fillStyle = hg(g, 0, W, [[0, '#1b1748'], [.3, '#2a1a6e'], [.55, '#0d1240'], [.8, '#3a1460'], [1, '#120a30']]); g.fillRect(0, 0, W, H);
    // tinh vân
    [[300, '#7a5cff'], [760, '#ff5ec8'], [1150, '#45c8ff'], [1560, '#b06cff']].forEach(([x, col]) => { const gr = g.createRadialGradient(x, CY, 0, x, CY, 160); gr.addColorStop(0, col + 'aa'); gr.addColorStop(1, col + '00'); g.fillStyle = gr; g.fillRect(x - 160, 0, 320, H); });
    g.fillStyle = vg(g, [[0, 'rgba(255,255,255,.28)'], [.35, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,.45)']]); g.fillRect(0, 0, W, H);
    // sao li ti
    for (let i = 0; i < 260; i++) { const x = R() * W, y = R() * H; g.fillStyle = 'rgba(255,255,255,' + (.4 + R() * .6) + ')'; g.fillRect(x, y, R() < .15 ? 2.4 : 1.2, R() < .15 ? 2.4 : 1.2); }
    g.fillStyle = '#3d7fd6'; g.fillRect(0, 0, 18, H); g.fillStyle = '#fbf5e6'; g.fillRect(18, 0, 26, H);
    const gold = vg(g, [[0, '#fff6cc'], [.45, '#f0c040'], [1, '#7a5208']]); g.fillStyle = gold;
    [[44, 6], [360, 5], [700, 5], [912, 18], [1300, 8], [1700, 26]].forEach(([x, w]) => g.fillRect(x, 0, w, H));
    // đế vàng có trăng khuyết
    g.fillStyle = gold; g.fillRect(1740, 0, 180, H); g.fillStyle = 'rgba(110,70,0,.5)'; for (let x = 1750; x < 1900; x += 18) g.fillRect(x, 0, 2, H);
    g.fillStyle = '#20185a'; g.beginPath(); g.arc(1830, CY, 14, 0, TAU); g.fill(); g.fillStyle = '#ffe58a'; g.beginPath(); g.arc(1826, CY, 10, 0, TAU); g.fill(); g.fillStyle = '#20185a'; g.beginPath(); g.arc(1831, CY - 3, 9, 0, TAU); g.fill();
    g.fillStyle = '#0a0620'; g.fillRect(1902, 0, 18, H);
    g.restore(); g.save(); silhouette(g); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; g.stroke(); g.restore();
    return c;
  }

  // ================= MÈO (linh vật riêng của game) =================
  // P: bảng màu và phụ kiện. dir = 1 nhìn sang phải, -1 nhìn sang trái. pose: 'fly' | 'sit'
  function drawCat(g, x, y, s, t, P, dir, pose, ph) {
    g.save(); g.translate(x, y); g.scale(s * dir, s);
    const flap = Math.sin(t / 95 + ph) * (pose === 'sit' ? .15 : .55), bob = pose === 'sit' ? 0 : Math.sin(t / 260 + ph) * 3;
    g.translate(0, bob);
    // cánh (sau thân)
    for (const side of [-1, 1]) {
      g.save(); g.translate(-6, 0); g.scale(side === -1 ? .8 : 1, 1); g.rotate(-.75 - flap * (side === -1 ? .7 : 1)); g.shadowColor = P.wingEdge; g.shadowBlur = 6;
      for (let k = 0; k < 4; k++) { const L = 56 - k * 8, w = 20 - k * 3; g.save(); g.rotate(-k * .26);
        const wg = g.createLinearGradient(0, 0, -L, 0); wg.addColorStop(0, P.wing0); wg.addColorStop(1, P.wing1); g.fillStyle = wg; g.strokeStyle = P.wingEdge; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-L * .35, -w, -L * .8, -w * .8, -L, -2); g.bezierCurveTo(-L * .7, w * .25, -L * .3, w * .35, 0, 4); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      g.restore();
    }
    // đuôi uốn lượn
    const sw = Math.sin(t / 300 + ph) * 8;
    g.strokeStyle = P.fur1; g.lineWidth = 6.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, 16); g.bezierCurveTo(-30, 18, -30 + sw, -2, -38 + sw * 1.4, -12); g.stroke();
    g.strokeStyle = P.fur0; g.lineWidth = 3; g.stroke();
    P.tailTip(g, -38 + sw * 1.4, -14, t);
    // thân
    const bg = g.createRadialGradient(-2, 8, 2, 0, 14, 20); bg.addColorStop(0, P.fur0); bg.addColorStop(1, P.fur1);
    g.fillStyle = bg; g.beginPath(); g.ellipse(0, 15, 15, pose === 'sit' ? 14 : 12, 0, 0, TAU); g.fill();
    g.fillStyle = P.belly; g.beginPath(); g.ellipse(3, 17, 8, 8, 0, 0, TAU); g.fill();
    P.pattern && P.pattern(g, t, 'body');
    // chân
    g.fillStyle = P.fur0; [[-6, 26], [8, 26]].forEach(([a, b], i) => { g.beginPath(); g.ellipse(a, b + (pose === 'fly' ? Math.sin(t / 200 + i) * 1.5 : 0), 5, 3.6, 0, 0, TAU); g.fill(); });
    g.fillStyle = P.pad; [[-6, 27], [8, 27]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 1.4, 0, TAU); g.fill(); });
    // đầu
    g.save(); g.translate(2, -6); g.rotate(Math.sin(t / 700 + ph) * .08);
    // tai
    for (const ex of [-1, 1]) { g.save(); g.translate(ex * 12, -12); g.rotate(ex * .32); g.fillStyle = P.fur1; g.beginPath(); g.moveTo(-7, 4); g.quadraticCurveTo(-2, -16, 2, -14); g.quadraticCurveTo(7, -10, 8, 4); g.closePath(); g.fill();
      g.fillStyle = P.ear; g.beginPath(); g.moveTo(-3.5, 2); g.quadraticCurveTo(-1, -9, 1.5, -9); g.quadraticCurveTo(4, -6, 4.5, 2); g.closePath(); g.fill(); g.restore(); }
    const hgr = g.createRadialGradient(-6, -8, 2, 0, 0, 24); hgr.addColorStop(0, P.fur0); hgr.addColorStop(1, P.fur1);
    g.fillStyle = hgr; g.beginPath(); g.ellipse(0, 0, 21, 17.5, 0, 0, TAU); g.fill();
    P.pattern && P.pattern(g, t, 'head');
    // mắt to long lanh, chớp mắt
    const blink = (t + ph * 1000) % 3600 < 140 ? .15 : 1;
    for (const ex of [-1, 1]) { g.save(); g.translate(ex * 8.5, -1); g.scale(1, blink);
      g.fillStyle = P.eye; g.beginPath(); g.ellipse(0, 0, 5.2, 6.2, 0, 0, TAU); g.fill();
      g.fillStyle = P.iris; g.beginPath(); g.ellipse(0, 1, 3.6, 4.6, 0, 0, TAU); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(-1.6, -2, 1.9, 0, TAU); g.fill(); g.beginPath(); g.arc(1.6, 2.2, .9, 0, TAU); g.fill(); g.restore(); }
    // má hồng, mũi, miệng "ω", ria
    g.fillStyle = P.blush; [[-14, 6], [14, 6]].forEach(([a, b]) => { g.beginPath(); g.ellipse(a, b, 4, 2.4, 0, 0, TAU); g.fill(); });
    g.fillStyle = P.nose; g.beginPath(); g.moveTo(-2, 4); g.lineTo(2, 4); g.lineTo(0, 6.4); g.closePath(); g.fill();
    g.strokeStyle = P.line; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-4, 7.5); g.quadraticCurveTo(-2, 10, 0, 7.2); g.quadraticCurveTo(2, 10, 4, 7.5); g.stroke();
    g.strokeStyle = P.whisker; g.lineWidth = .9; for (const ex of [-1, 1]) for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(ex * 12, 5 + k * 2); g.lineTo(ex * 24, 3 + k * 3.5); g.stroke(); }
    g.restore();
    // phụ kiện trên đầu
    P.hat(g, t, ph);
    g.restore();
  }
  const PINK_CAT = {
    fur0: '#fff4fa', fur1: '#ffc9e2', belly: '#ffffff', ear: '#ff8fc2', pad: '#ff8fc2', eye: '#3a1a40', iris: '#7a2a8a', blush: 'rgba(255,110,170,.55)', nose: '#ff6fa8', line: '#7a2a5a', whisker: 'rgba(160,80,120,.6)',
    wing0: '#ffffff', wing1: '#ffd6ea', wingEdge: 'rgba(255,150,200,.9)',
    tailTip(g, x, y, t) { const p = 1 + Math.sin(t / 220) * .15; heartPath(g, x, y, 5.5 * p); g.fillStyle = '#ff4f9a'; g.fill(); },
    hat(g, t) { const b = Math.sin(t / 300) * 1.6; g.save(); g.translate(2, -34 + b); g.strokeStyle = '#ffe28a'; g.lineWidth = 2.6; g.shadowColor = '#ffe28a'; g.beginPath(); g.ellipse(0, 0, 13, 3.6, 0, 0, TAU); g.stroke(); g.restore(); },
  };
  const COSMIC_CAT = {
    fur0: '#4a3aa8', fur1: '#1a1450', belly: '#6a5ad0', ear: '#c77dff', pad: '#ffd34a', eye: '#1a0e00', iris: '#ffc92e', blush: 'rgba(199,125,255,.45)', nose: '#ffb0e0', line: '#e8d8ff', whisker: 'rgba(230,220,255,.7)',
    wing0: '#ffe9a0', wing1: 'rgba(120,100,255,.85)', wingEdge: 'rgba(255,230,140,.95)',
    tailTip(g, x, y, t) { star(g, x, y, 6 + Math.sin(t / 200) * 1.2, 5); g.fillStyle = '#ffd34a'; g.fill(); },
    pattern(g, t, part) { g.fillStyle = 'rgba(255,255,255,.85)'; const pts = part === 'head' ? [[-12, -6], [10, -10], [-4, -12], [14, 2], [-15, 4]] : [[-8, 12], [6, 10], [-2, 20], [10, 18]];
      pts.forEach(([a, b], i) => { const tw = .5 + .5 * Math.sin(t / 240 + i * 1.7); g.globalAlpha = tw; g.beginPath(); g.arc(a, b, i % 2 ? .9 : 1.3, 0, TAU); g.fill(); }); g.globalAlpha = 1; },
    hat(g, t) { const b = Math.sin(t / 300) * 1.6; g.save(); g.translate(4, -36 + b); g.rotate(-.3); g.fillStyle = '#ffd34a'; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); g.fillStyle = '#1a1450'; g.beginPath(); g.arc(3, -2.4, 6, 0, TAU); g.fill(); g.restore(); },
  };

  // ================= HIỆU ỨNG =================
  // mèo bay vòng xoắn quanh cây cơ; mỗi 9 giây đáp xuống ngồi trên thân cơ một lúc rồi bay tiếp
  function catState(t, sp, O) {
    const C = 9000, u = (t % C) / C, fly = O.flyFrac;
    if (u < fly) { const p = (t * sp / O.period) % 1, x = O.cx - O.ax * Math.cos(TAU * p), th = TAU * O.turns * p; return { x, y: O.r * Math.sin(th) - 6, z: Math.cos(th), pose: 'fly', dir: Math.sin(TAU * p) >= 0 ? -1 : 1 }; }
    // đáp: chuyển mượt từ vị trí bay về chỗ ngồi
    const k = (u - fly) / (1 - fly), land = Math.min(1, k / .18), lift = Math.max(0, (k - .82) / .18), e = (v) => v * v * (3 - 2 * v);
    const pEnd = ((t - (u - fly) * C) * sp / O.period) % 1, xs = O.cx - O.ax * Math.cos(TAU * pEnd), ys = O.r * Math.sin(TAU * O.turns * pEnd) - 6;
    const sx = O.perchX, sy = -O.perchY, w = e(land) * (1 - e(lift));
    return { x: xs + (sx - xs) * w, y: ys + (sy - ys) * w, z: w > .5 ? 1 : Math.cos(TAU * O.turns * pEnd), pose: w > .9 ? 'sit' : 'fly', dir: -1 };
  }
  function pool(K) { const P = POOL.get(K) || { a: [], b: [], last: 0 }; POOL.set(K, P); return P; }
  const POOL = new Map();
  function stepParts(arr, dt, max) { for (let i = arr.length - 1; i >= 0; i--) { const p = arr[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; p.r += (p.vr || 0) * dt; p.l -= p.dl * dt; if (p.l <= 0) arr.splice(i, 1); } if (arr.length > max) arr.splice(0, arr.length - max); }

  function fxPink(layer) { return (g, s, t, sc, K, o) => {
    const pw = (o && o.power) || 0, sp = 1 + pw * 1.6, eq = o && o.equipT != null ? Math.min(1, o.equipT / 1300) : 1;
    const cat = catState(t, sp, { cx: 1020, ax: 740, r: 150, turns: 2, period: 6200, flyFrac: .7, perchX: 1240, perchY: 80 });
    if (eq < 1) { cat.x = 1830 + (cat.x - 1830) * eq; cat.y *= eq; }
    const P = pool(K), dt = Math.min(50, t - (P.last || t)) / 16.67;
    if (layer === 'back') {
      P.last = t;
      g.save(); g.globalCompositeOperation = 'lighter';
      const ag = g.createLinearGradient(0, 0, W, 0); ag.addColorStop(0, 'rgba(255,120,190,' + (.12 + pw * .4) + ')'); ag.addColorStop(.5, 'rgba(255,170,220,' + (.2 + pw * .3) + ')'); ag.addColorStop(1, 'rgba(255,90,170,.25)');
      g.fillStyle = ag; g.beginPath(); g.ellipse(W / 2, 0, W / 2 + 30, 34 + pw * 34, 0, 0, TAU); g.fill();
      // ruy băng lụa hồng quấn quanh cây cơ (phần phía sau)
      ribbon(g, t, sp, false, '#ff8cc6', '#ffd6ea');
      g.restore();
      if (cat.z < 0) drawCat(g, cat.x, cat.y, 2.5 * (1 + .18 * cat.z), t, PINK_CAT, cat.dir, cat.pose, 0);
      return;
    }
    g.save(); g.globalCompositeOperation = 'lighter';
    ribbon(g, t, sp, true, '#ff8cc6', '#ffd6ea');
    // tim bong bóng bay lên dọc thân cơ
    if (Math.random() < (.18 + pw * .5) * dt) P.a.push({ x: 120 + Math.random() * 1760, y: (Math.random() - .5) * 20, vx: (Math.random() - .5) * .3, vy: -.5 - Math.random() * .6, r: 0, l: 1, dl: .012, s: 3 + Math.random() * 4 });
    // tim + bụi sao rơi từ đuôi mèo
    if (Math.random() < .55 * dt) P.b.push({ x: cat.x + 26 * cat.dir, y: cat.y + 6, vx: (Math.random() - .5) * .8, vy: (Math.random() - .5) * .6, r: 0, l: 1, dl: .022, s: 2 + Math.random() * 3, h: Math.random() < .4 });
    stepParts(P.a, dt, 50); stepParts(P.b, dt, 70);
    P.a.forEach((p) => { g.globalAlpha = p.l * .8; heartPath(g, p.x, p.y, p.s * (1.2 - p.l * .2)); g.fillStyle = '#ff6fb0'; g.fill(); });
    P.b.forEach((p) => { g.globalAlpha = p.l; if (p.h) { heartPath(g, p.x, p.y, p.s); g.fillStyle = '#ff9ccb'; g.fill(); } else { star(g, p.x, p.y, p.s, 4, .35); g.fillStyle = '#fff'; g.fill(); } });
    g.globalAlpha = 1;
    // tim pha lê ở đuôi đập theo nhịp
    const beat = 1 + Math.pow(Math.max(0, Math.sin(t / 260)), 6) * .35 + pw * .3, rg = g.createRadialGradient(1832, 0, 0, 1832, 0, 46 * beat); rg.addColorStop(0, 'rgba(255,160,210,.9)'); rg.addColorStop(1, 'rgba(255,60,150,0)'); g.fillStyle = rg; g.beginPath(); g.arc(1832, 0, 46 * beat, 0, TAU); g.fill();
    // lấp lánh dọc thân
    for (let i = 0; i < 9; i++) { const x = 140 + i * 205 + Math.sin(i * 7.3) * 60, tw = Math.max(0, Math.sin(t / 330 + i * 2.1)); if (tw < .2) continue; g.globalAlpha = tw; star(g, x, Math.sin(i * 3.1) * 10, 8 * tw, 4, .25); g.fillStyle = '#fff'; g.fill(); }
    g.globalAlpha = 1;
    // năng lượng dồn về đầu cơ khi kéo lực: trái tim phép thuật
    if (pw > .05) { const r = 14 + pw * 34; const tg = g.createRadialGradient(10, 0, 0, 10, 0, r * 1.6); tg.addColorStop(0, 'rgba(255,255,255,' + (.3 + pw * .6) + ')'); tg.addColorStop(1, 'rgba(255,80,170,0)'); g.fillStyle = tg; g.beginPath(); g.arc(10, 0, r * 1.6, 0, TAU); g.fill();
      if (pw > .6) { heartPath(g, 10, 0, r * .7); g.strokeStyle = 'rgba(255,200,230,' + (pw - .6) * 2.5 + ')'; g.lineWidth = 3; g.stroke(); } }
    if (pw > .4) { for (let i = 0; i < 6; i++) { const a = t / 260 * sp + i * TAU / 6, x = 1400 - ((t / 6 + i * 300) % 1300); g.globalAlpha = (pw - .4) * 1.6; heartPath(g, x, Math.sin(a) * 30, 6); g.fillStyle = '#ff8cc6'; g.fill(); } g.globalAlpha = 1; }
    g.restore();
    if (cat.z >= 0) drawCat(g, cat.x, cat.y, 2.5 * (1 + .18 * cat.z), t, PINK_CAT, cat.dir, cat.pose, 0);
  }; }
  function ribbon(g, t, sp, front, c1, c2) {
    // ruy băng xoắn: vẽ phần trước hoặc sau trục cơ theo độ sâu
    const amp = 30, k = TAU / 520;
    for (let x = 60; x < 1880; x += 14) { const ph = x * k - t / 600 * sp, z = Math.cos(ph); if ((z >= 0) !== front) continue;
      const y0 = Math.sin(ph) * amp, y1 = Math.sin(ph + 14 * k) * amp, fade = Math.min(1, (x - 60) / 200, (1880 - x) / 200);
      g.strokeStyle = z > 0 ? c2 : c1; g.globalAlpha = fade * (.45 + .4 * Math.abs(z)); g.lineWidth = 7; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 14, y1); g.stroke(); }
    g.globalAlpha = 1;
  }
  function fxCosmic(layer) { return (g, s, t, sc, K, o) => {
    const pw = (o && o.power) || 0, sp = 1 + pw * 1.6, eq = o && o.equipT != null ? Math.min(1, o.equipT / 1300) : 1;
    const cat = catState(t + 2500, sp, { cx: 1000, ax: 760, r: 160, turns: 2, period: 6800, flyFrac: .72, perchX: 1100, perchY: 80 });
    if (eq < 1) { cat.x = 1830 + (cat.x - 1830) * eq; cat.y *= eq; }
    const P = pool(K), dt = Math.min(50, t - (P.last || t)) / 16.67;
    // 2 hành tinh nhỏ quay quanh cây cơ
    const planets = [0, 1].map((i) => { const p = t / (5200 + i * 1700) * sp + i * .5, th = TAU * p; return { x: 520 + i * 820 + Math.sin(th * .5) * 120, y: Math.sin(th) * (54 + i * 10), z: Math.cos(th), r: i ? 11 : 14, c: i ? ['#ffd34a', '#ff8a2a'] : ['#7fd8ff', '#3a6cff'], ring: !i }; });
    const drawPlanet = (q) => { const gr = g.createRadialGradient(q.x - q.r * .4, q.y - q.r * .4, 1, q.x, q.y, q.r); gr.addColorStop(0, '#fff'); gr.addColorStop(.3, q.c[0]); gr.addColorStop(1, q.c[1]); g.fillStyle = gr; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill();
      if (q.ring) { g.strokeStyle = 'rgba(255,230,160,.8)'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(q.x, q.y, q.r * 1.9, q.r * .55, -.35, 0, TAU); g.stroke(); } };
    if (layer === 'back') {
      P.last = t;
      g.save(); g.globalCompositeOperation = 'lighter';
      const ag = g.createLinearGradient(0, 0, W, 0); ag.addColorStop(0, 'rgba(120,90,255,' + (.15 + pw * .4) + ')'); ag.addColorStop(.5, 'rgba(255,90,200,.18)'); ag.addColorStop(1, 'rgba(255,200,80,.25)');
      g.fillStyle = ag; g.beginPath(); g.ellipse(W / 2, 0, W / 2 + 40, 40 + pw * 40, 0, 0, TAU); g.fill();
      // xoáy thiên hà mờ phía sau báng cơ
      g.save(); g.translate(1450, 0); g.rotate(t / 3000 * sp); for (let a = 0; a < 3; a++) { g.rotate(TAU / 3); g.beginPath(); for (let r = 0; r < 90; r += 4) { const th = r / 22; g.lineTo(Math.cos(th) * r * 1.6, Math.sin(th) * r * .6); } g.strokeStyle = 'rgba(200,170,255,.22)'; g.lineWidth = 6; g.stroke(); } g.restore();
      g.restore();
      planets.filter((q) => q.z < 0).forEach(drawPlanet);
      if (cat.z < 0) drawCat(g, cat.x, cat.y, 2.5 * (1 + .18 * cat.z), t, COSMIC_CAT, cat.dir, cat.pose, 1.3);
      return;
    }
    g.save(); g.globalCompositeOperation = 'lighter';
    // chòm sao dọc thân: các điểm sáng nối nhau, nhấp nháy
    const S = [[180, -14], [300, 10], [420, -6], [560, 12], [690, -12], [860, 6], [1020, -10], [1180, 12], [1340, -8], [1520, 10], [1660, -12]];
    g.strokeStyle = 'rgba(200,220,255,.35)'; g.lineWidth = 1.4; g.beginPath(); S.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    S.forEach(([x, y], i) => { const tw = .5 + .5 * Math.sin(t / 280 + i * 1.9); g.globalAlpha = tw; star(g, x, y, 5 + 4 * tw, 4, .3); g.fillStyle = i % 3 ? '#ffffff' : '#ffd34a'; g.fill(); });
    g.globalAlpha = 1;
    // sao băng
    const sh = (t / 2600) % 1; if (sh < .35) { const k = sh / .35, x = 1900 - k * 1500, y = -70 + k * 40; const lg = g.createLinearGradient(x, y, x + 160, y - 30); lg.addColorStop(0, 'rgba(255,255,255,' + (1 - k) + ')'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.strokeStyle = lg; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y - 30); g.stroke(); }
    // bụi sao vàng từ mèo
    if (Math.random() < .7 * dt) P.b.push({ x: cat.x + 26 * cat.dir, y: cat.y + 6, vx: (Math.random() - .5) * .9, vy: (Math.random() - .5) * .6, r: Math.random() * TAU, vr: .05, l: 1, dl: .02, s: 2 + Math.random() * 3 });
    if (Math.random() < (.15 + pw * .4) * dt) P.a.push({ x: 120 + Math.random() * 1760, y: (Math.random() - .5) * 60, vx: 0, vy: 0, r: 0, l: 1, dl: .02, s: 2 + Math.random() * 3 });
    stepParts(P.a, dt, 40); stepParts(P.b, dt, 80);
    P.a.forEach((p) => { g.globalAlpha = Math.sin(p.l * Math.PI); star(g, p.x, p.y, p.s * 1.6, 4, .25); g.fillStyle = '#cfe0ff'; g.fill(); });
    P.b.forEach((p) => { g.globalAlpha = p.l; g.save(); g.translate(p.x, p.y); g.rotate(p.r); star(g, 0, 0, p.s, 5); g.fillStyle = p.l > .5 ? '#ffe58a' : '#ffb04a'; g.fill(); g.restore(); });
    g.globalAlpha = 1;
    // trăng ở đuôi toả sáng
    const mg = g.createRadialGradient(1830, 0, 0, 1830, 0, 50 + pw * 20); mg.addColorStop(0, 'rgba(255,230,140,.7)'); mg.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = mg; g.beginPath(); g.arc(1830, 0, 50 + pw * 20, 0, TAU); g.fill();
    // khi kéo lực: thiên hà xoáy dồn về đầu cơ
    if (pw > .05) { g.save(); g.translate(10, 0); g.rotate(-t / 400 * sp); const R = 16 + pw * 46; for (let a = 0; a < 3; a++) { g.rotate(TAU / 3); g.beginPath(); for (let r = 0; r < R; r += 2) { const th = r / (R / 3); g.lineTo(Math.cos(th) * r, Math.sin(th) * r); } g.strokeStyle = 'rgba(255,220,140,' + (.3 + pw * .6) + ')'; g.lineWidth = 3; g.stroke(); }
      const cg = g.createRadialGradient(0, 0, 0, 0, 0, R * .6); cg.addColorStop(0, 'rgba(255,255,255,' + (.4 + pw * .5) + ')'); cg.addColorStop(1, 'rgba(160,120,255,0)'); g.fillStyle = cg; g.beginPath(); g.arc(0, 0, R * .6, 0, TAU); g.fill(); g.restore(); }
    g.restore();
    planets.filter((q) => q.z >= 0).forEach(drawPlanet);
    if (cat.z >= 0) drawCat(g, cat.x, cat.y, 2.5 * (1 + .18 * cat.z), t, COSMIC_CAT, cat.dir, cat.pose, 1.3);
  }; }

  const CUES = [
    { id: 'lm-pink', name: 'Mèo Thiên Sứ', en: 'Angel Cat · Pink Fantasy', tier: 4, limited: true, st: { f: 9, a: 9, s: 9 }, color: '#ff6fb0', sprite: spritePink, back: fxPink('back'), front: fxPink('front') },
    { id: 'lm-cosmic', name: 'Mèo Vũ Trụ', en: 'Cosmic Cat · Galaxy Gold', tier: 4, limited: true, st: { f: 9, a: 9, s: 9 }, color: '#ffd34a', sprite: spriteCosmic, back: fxCosmic('back'), front: fxCosmic('front') },
  ];
  const SPR = new Map();
  const sprite = (s) => { let c = SPR.get(s.id); if (!c) { c = s.sprite(); SPR.set(s.id, c); } return c; };
  // vẽ: lớp sau -> thân cơ -> lớp trước. o: { power 0..1, equipT ms từ lúc trang bị }
  function draw(g, s, t, x, y, sc, o) {
    const K = s.id + '|' + Math.round(x) + '|' + Math.round(y);
    g.save(); g.translate(x, y + CY * sc); g.scale(sc, sc); s.back(g, s, t, sc, K, o); g.restore();
    g.drawImage(sprite(s), x, y, W * sc, H * sc);
    g.save(); g.translate(x, y + CY * sc); g.scale(sc, sc); s.front(g, s, t, sc, K, o); g.restore();
  }
  window.BTLimited = { CUES, sprite, draw };
})();
