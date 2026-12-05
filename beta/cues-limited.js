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
    // khâu vàng hồng nối vào trái tim ở đuôi
    g.fillStyle = vg(g, [[0, '#fff1e6'], [.45, '#f2b8a0'], [1, '#9a5a48']]); g.fillRect(1710, 0, 44, H);
    g.fillStyle = 'rgba(255,255,255,.8)'; for (let y = 8; y < H; y += 12) { g.beginPath(); g.arc(1732, y, 3, 0, TAU); g.fill(); }
    g.restore(); g.save(); silhouette(g); g.strokeStyle = 'rgba(120,20,70,.45)'; g.lineWidth = 2; g.stroke(); g.restore();
    g.clearRect(1754, 0, W, H); // phần đuôi cơ thay bằng trái tim (vẽ ở lớp hiệu ứng)
    return c;
  }
  function spriteCosmic() {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.save(); silhouette(g); g.clip();
    g.fillStyle = '#5ad8ff'; g.fillRect(0, 0, 16, H); g.fillStyle = 'rgba(235,245,255,.9)'; g.fillRect(16, 0, 10, H); // đầu cơ phát sáng
    g.restore(); return c;
  }

  // ================= MÈO (linh vật riêng của game) =================
  // P: bảng màu và phụ kiện. dir = 1 nhìn sang phải, -1 nhìn sang trái. pose: 'fly' | 'sit'
  function drawCat(g, x, y, s, t, P, dir, pose, ph, bank) {
    g.save(); g.translate(x, y); { const m = g.getTransform(), k = Math.hypot(m.a, m.b); g.setTransform(k, 0, 0, k, m.e, m.f); } if (bank) g.rotate(bank); g.scale(s * dir, s);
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
    { const sh = g.createRadialGradient(6, 22, 2, 0, 15, 17); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, P.shade || 'rgba(120,40,90,.35)'); g.fillStyle = sh; g.beginPath(); g.ellipse(0, 15, 15, pose === 'sit' ? 14 : 12, 0, 0, TAU); g.fill(); }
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
    { const sh = g.createRadialGradient(-7, -8, 4, 0, 0, 22); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, P.shade || 'rgba(120,40,90,.32)'); g.fillStyle = sh; g.beginPath(); g.ellipse(0, 0, 21, 17.5, 0, 0, TAU); g.fill();
      g.strokeStyle = P.rim || 'rgba(255,255,255,.7)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, 20.4, 17, 0, Math.PI * 1.05, Math.PI * 1.7); g.stroke(); }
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
    const k = (u - fly) / (1 - fly), land = Math.min(1, k / .34), lift = Math.max(0, (k - .66) / .34), e = (v) => v * v * (3 - 2 * v);
    const pEnd = (t * sp / O.period) % 1, xs = O.cx - O.ax * Math.cos(TAU * pEnd), ys = O.r * Math.sin(TAU * O.turns * pEnd) - 6;
    const sx = O.perchX, sy = -O.perchY, w = e(land) * (1 - e(lift));
    return { x: xs + (sx - xs) * w, y: ys + (sy - ys) * w, z: Math.cos(TAU * O.turns * pEnd) * (1 - w) + w, pose: w > .9 ? 'sit' : 'fly', dir: -1 };
  }
  function pool(K) { const P = POOL.get(K) || { a: [], b: [], last: 0 }; POOL.set(K, P); return P; }
  const POOL = new Map();
  function stepParts(arr, dt, max) { for (let i = arr.length - 1; i >= 0; i--) { const p = arr[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; p.r += (p.vr || 0) * dt; p.l -= p.dl * dt; if (p.l <= 0) arr.splice(i, 1); } if (arr.length > max) arr.splice(0, arr.length - max); }

  // mèo con: 3 bé nhỏ bay vòng quanh cây cơ, mỗi bé một quỹ đạo, luôn đứng thẳng và quay theo hướng bay
  const MINI = [{ cx: 620, ax: 520, r: 120, turns: 1, period: 7400, off: 0 }, { cx: 1100, ax: 560, r: 140, turns: 2, period: 9200, off: 3100 }, { cx: 880, ax: 640, r: 105, turns: 1, period: 8300, off: 5600 }];
  function miniCats(g, t, P, front, dt) {
    const m = g.getTransform(), k = Math.hypot(m.a, m.b) || 1; P.mini = P.mini || [];
    MINI.forEach((q, i) => { const O = { cx: q.cx, ax: q.ax, r: q.r, turns: q.turns, period: q.period, flyFrac: 1, perchX: q.cx, perchY: 0 };
      const c = catState(t + q.off, 1, O), pv = catState(t + q.off - 40, 1, O), S = P.mini[i] || (P.mini[i] = {});
      if (!front) { const cvx = c.x - pv.x, cvy = c.y - pv.y, vx = (m.a * cvx + m.c * cvy) / k, vy = (m.b * cvx + m.d * cvy) / k, want = vx > .2 ? 1 : vx < -.2 ? -1 : (S.dir || 1);
        S.dir = S.dir == null ? want : S.dir + (want - S.dir) * Math.min(1, .09 * dt); S.bank = (S.bank || 0) + (Math.max(-.4, Math.min(.4, vy * .06)) * Math.sign(S.dir || 1) - (S.bank || 0)) * Math.min(1, .1 * dt); }
      if ((c.z >= 0) !== front) return;
      const dir = Math.sign(S.dir || 1) * Math.max(.18, Math.abs(S.dir || 1)), cs = 1.35 * (1 + .25 * c.z);
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, c.x, c.y, 30 * cs, 'rgba(255,170,215,.4)', 'rgba(255,90,170,0)'); g.restore();
      drawCat(g, c.x, c.y, cs, t + i * 777, PINK_CAT, dir, 'fly', 0, S.bank || 0); });
  }
  function fxPink(layer) { return (g, s, t, sc, K, o) => {
    // hiệu ứng và trái tim luôn cố định ở mức 65% lực, không đổi khi kéo
    const pw = .65, eq = o && o.equipT != null ? Math.min(1, o.equipT / 1600) : 1;
    // mèo bay độc lập, KHÔNG đổi theo lực kéo
    const LITE = false; // bản gọn trên bàn: tắt theo yêu cầu, giữ hiệu ứng đầy đủ như trước
    const st = o && o.strikeT != null ? o.strikeT : 1e9; // thời gian từ lúc đánh (ms)
    const O = LITE ? { cx: 1380, ax: 330, r: 150, turns: 1, period: 11000, flyFrac: .72, perchX: 1380, perchY: 96 } : { cx: 1000, ax: 720, r: 170, turns: 2, period: 11000, flyFrac: 1, perchX: 1220, perchY: 96 };
    { const m = g.getTransform(); O.perchY = (m.d >= 0 ? 1 : -1) * (LITE ? 130 : 96); } // phía 'trên' của cây cơ theo màn hình
    const cat = catState(t, 1, O), prev = catState(t - 40, 1, O);
    if (eq < 1) { cat.x = 1900 + (cat.x - 1900) * eq; cat.y *= eq; }
    const P = pool(K), dt = Math.min(50, t - (P.last || t)) / 16.67;
    // chuyển hướng và nghiêng mượt (xoay ngang như mô hình 3D, nghiêng theo hướng bay)
    if (layer === 'back') {
      const m = g.getTransform(), k = Math.hypot(m.a, m.b) || 1, cvx = cat.x - prev.x, cvy = cat.y - prev.y;
      const vx = (m.a * cvx + m.c * cvy) / k, vy = (m.b * cvx + m.d * cvy) / k; // vận tốc trên màn hình
      const want = cat.pose === 'sit' ? (P.dir || -1) : (vx > .3 ? 1 : vx < -.3 ? -1 : (P.dir || -1));
      P.dir = P.dir == null ? want : P.dir + (want - P.dir) * Math.min(1, .07 * dt);
      const wb = cat.pose === 'sit' ? 0 : Math.max(-.45, Math.min(.45, vy * .05)) * Math.sign(P.dir || 1);
      P.bank = P.bank == null ? wb : P.bank + (wb - P.bank) * Math.min(1, .08 * dt);
    }
    const dir = Math.sign(P.dir || -1) * Math.max(.18, Math.abs(P.dir || 1)), bank = P.bank || 0, cs = 3.3 * (LITE ? 1.7 : 1) * (1 + .2 * cat.z), cph = Math.min(st, 1200) / 22; // đánh: mèo vỗ cánh nhanh
    if (st < 700) cat.y -= Math.sin(st / 700 * Math.PI) * (LITE ? 70 : 40); // đánh: mèo nhún lên mừng
    const beat = Math.pow(Math.max(0, Math.sin(t / 520)), 8), HR = 92 * (1 + pw * .4) * (1 + beat * .06); HX = 1736 + HR * .9; // tim ở đuôi to dần theo lực, mũi tim cắm vào khâu đuôi cơ
    if (layer === 'back') {
      P.last = t;
      if (LITE) { ribbon(g, t, 1.1, false, '#c8206f', '#ff4fa0', 0, pw); ribbon(g, t, 1.1, false, '#d9307f', '#ff6fb1', Math.PI, pw); heartStream(g, t, pw, false, .45); }
      else {
      g.save(); g.globalCompositeOperation = 'lighter';
      const ag = g.createLinearGradient(0, 0, W, 0); ag.addColorStop(0, 'rgba(255,120,190,.1)'); ag.addColorStop(.5, 'rgba(255,170,220,.16)'); ag.addColorStop(1, 'rgba(255,90,170,.2)');
      g.fillStyle = ag; g.beginPath(); g.ellipse(W / 2, 0, W / 2, 34, 0, 0, TAU); g.fill();
      ribbon(g, t, 1 + pw * .15, false, '#ff5aa8', '#ffa3d0', 0, pw); ribbon(g, t, 1 + pw * .15, false, '#ff7ab8', '#ffc2df', Math.PI, pw);
      heartStream(g, t, pw, false);
      crystalHearts(g, t, pw, false);
      g.restore();
      }
      heartBack(g, t, HR); orbitHearts(g, t, false); charm(g, t);
      catGlow(g, cat, cs);
      miniCats(g, t, P, false, dt);
      if (cat.z < 0) drawCat(g, cat.x, cat.y, cs, t, PINK_CAT, dir, cat.pose, cph, bank);
      return;
    }
    if (LITE) { // trên bàn: ruy băng hồng đậm, dòng ngọc thưa, sao chổi tim, ít lấp lánh
      ribbon(g, t, 1.1, true, '#c8206f', '#ff4fa0', 0, pw); ribbon(g, t, 1.1, true, '#d9307f', '#ff6fb1', Math.PI, pw);
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5; ribbon(g, t, 1.1, true, '#ff7ab8', '#ffc2df', 0, pw); g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; heartStream(g, t, pw, true, .45); heartComet(g, t, pw); sparkleField(g, t, .1); g.restore();
      bigHeart(g, t, HR, pw); strikeFx(g, st, true);
      if (cat.z >= 0) drawCat(g, cat.x, cat.y, cs, t, PINK_CAT, dir, cat.pose, cph, bank);
      return;
    }
    // nền hồng đậm phủ thường bên dưới để lớp cộng sáng vẫn ánh hồng trên bàn xanh
    ribbon(g, t, 1 + pw * .15, true, '#d9307f', '#ff4fa0', 0, pw); ribbon(g, t, 1 + pw * .15, true, '#e8408f', '#ff6fb1', Math.PI, pw);
    g.save(); g.globalCompositeOperation = 'lighter';
    chargeCore(g, t, pw);
    ribbon(g, t, 1 + pw * .15, true, '#ff5aa8', '#ffa3d0', 0, pw); ribbon(g, t, 1 + pw * .15, true, '#ff7ab8', '#ffc2df', Math.PI, pw);
    bodySweep(g, t);
    heartStream(g, t, pw, true);
    chargeRings(g, t, pw);
    sparkleField(g, t, pw);
    crystalHearts(g, t, pw, true);
    heartComet(g, t, pw);
    // tim bong bóng bay chậm lên dọc thân cơ (dày hơn khi kéo lực)
    if (Math.random() < (.32 + pw * .6) * dt) P.a.push({ x: 120 + Math.random() * 1760, y: (Math.random() - .5) * 24, vx: (Math.random() - .5) * .2, vy: -.25 - Math.random() * .35, r: 0, l: 1, dl: .008, s: 3.5 + Math.random() * 5, w: Math.random() * TAU });
    if (Math.random() < .6 * dt) P.b.push({ x: cat.x + 30 * Math.sign(dir), y: cat.y + 14, vx: (Math.random() - .5) * .5, vy: (Math.random() - .3) * .4, r: 0, l: 1, dl: .014, s: 2.5 + Math.random() * 3.5, h: Math.random() < .45 });
    stepParts(P.a, dt, 90); stepParts(P.b, dt, 110);
    P.a.forEach((p) => { g.globalAlpha = Math.min(1, p.l * 1.4) * .85; heartPath(g, p.x + Math.sin(t / 700 + p.w) * 6, p.y, p.s * (1.25 - p.l * .25)); g.fillStyle = '#ff6fb0'; g.fill(); });
    P.b.forEach((p) => { g.globalAlpha = p.l; if (p.h) { heartPath(g, p.x, p.y, p.s); g.fillStyle = '#ff9ccb'; g.fill(); } else { star(g, p.x, p.y, p.s, 4, .35); g.fillStyle = '#fff'; g.fill(); } });
    g.globalAlpha = 1;
    // lấp lánh dọc thân (chậm, dày)
    for (let i = 0; i < 16; i++) { const x = 100 + i * 112 + Math.sin(i * 7.3) * 40, tw = Math.max(0, Math.sin(t / 700 + i * 2.1)); if (tw < .15) continue; g.globalAlpha = tw; star(g, x, Math.sin(i * 3.1) * 14, 9 * tw, 4, .22); g.fillStyle = '#fff'; g.fill(); }
    g.globalAlpha = 1;
    // kéo lực: năng lượng hồng dồn về đầu cơ, tim xoay chậm quanh thân
    petals(g, t, P, dt);
    g.restore();
    bigHeart(g, t, HR, pw);
    heartWave(g, t, HR);
    orbitHearts(g, t, true);
    strikeFx(g, st, false);
    miniCats(g, t, P, true, dt);
    if (cat.z >= 0) drawCat(g, cat.x, cat.y, cs, t, PINK_CAT, dir, cat.pose, cph, bank);
  }; }
  // tim tham số (đẹp, tròn trịa): t 0..2π, mũi tim ở dưới
  function heartPt(a, r) { return [r * 16 * Math.pow(Math.sin(a), 3) / 17, -r * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17]; }
  function heartShape(g, r) { g.beginPath(); for (let i = 0; i <= 64; i++) { const [x, y] = heartPt(i / 64 * TAU, r); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }
  let HX = 1838;
  function bigHeart(g, t, R, pw) {
    g.save(); g.translate(HX, 0); g.rotate(Math.PI / 2); // mũi tim nối vào đuôi cơ, hai thuỳ tim hướng ra ngoài
    // thân pha lê
    heartShape(g, R); const gr = g.createRadialGradient(-R * .3, -R * .35, R * .1, 0, 0, R * 1.2); gr.addColorStop(0, '#fff3f9'); gr.addColorStop(.3, '#ff9cc9'); gr.addColorStop(.7, '#ec3d8c'); gr.addColorStop(1, '#8a0f4a'); g.fillStyle = gr; g.fill();
    // mặt cắt kim cương
    g.save(); heartShape(g, R); g.clip(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.4;
    for (let i = 0; i < 14; i++) { const [x, y] = heartPt(i / 14 * TAU, R); g.beginPath(); g.moveTo(0, -R * .05); g.lineTo(x, y); g.stroke(); }
    heartShape(g, R * .55); g.strokeStyle = 'rgba(255,255,255,.5)'; g.stroke();
    const sw = ((t / 2200) % 1) * R * 4 - R * 2; const lg = g.createLinearGradient(sw - 30, -R, sw + 30, R); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.55)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(-R * 2, -R * 2, R * 4, R * 4); // ánh sáng quét
    g.restore();
    // viền vàng hồng + ngọc trai
    heartShape(g, R); g.strokeStyle = '#f6c7a6'; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#9a5a48'; g.lineWidth = 1.2; heartShape(g, R + 3); g.stroke();
    for (let i = 0; i < 26; i++) { const [x, y] = heartPt(i / 26 * TAU, R + 5); const pg = g.createRadialGradient(x - 1.2, y - 1.2, .3, x, y, 3.6); pg.addColorStop(0, '#fff'); pg.addColorStop(1, '#f2c9d8'); g.fillStyle = pg; g.beginPath(); g.arc(x, y, 3.4, 0, TAU); g.fill(); }
    // tim nhỏ phát sáng bên trong, đập theo nhịp
    const pulse = 1 + Math.pow(Math.max(0, Math.sin(t / 520)), 8) * .25; heartShape(g, R * .32 * pulse); g.fillStyle = 'rgba(255,240,248,.85)'; g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-R * .42, -R * .3, R * .2, R * .1, -.7, 0, TAU); g.fill();
    g.restore();
    // chụp vàng hồng nối khâu đuôi cơ với mũi tim (liền một khối)
    { const x0 = 1716, x1 = HX - R * .62, hh = 22; const cg = g.createLinearGradient(0, -hh, 0, hh); cg.addColorStop(0, '#fff1e6'); cg.addColorStop(.45, '#f2b8a0'); cg.addColorStop(1, '#8a4a38');
      g.fillStyle = cg; g.beginPath(); g.moveTo(x0, -half(x0) - 3); g.lineTo(x1, -hh * .45); g.quadraticCurveTo(x1 + 10, 0, x1, hh * .45); g.lineTo(x0, half(x0) + 3); g.closePath(); g.fill();
      g.strokeStyle = '#7a4030'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { const x = x0 + 8 + i * (x1 - x0 - 12) / 3; g.beginPath(); g.arc(x, 0, 2.6, 0, TAU); g.fill(); } }
    // lấp lánh quanh tim
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = t / 1400 + i * 1.3, tw = Math.max(0, Math.sin(t / 500 + i * 2)); g.globalAlpha = tw; star(g, HX + Math.cos(a) * R * 1.25, Math.sin(a) * R * 1.1, 10 * tw, 4, .2); g.fillStyle = '#fff'; g.fill(); } g.restore();
  }
  // tia sáng xoay chậm + quầng sáng sau trái tim
  function heartBack(g, t, R) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(HX, 0);
    const bl = g.createRadialGradient(0, 0, R * .2, 0, 0, R * 2.6); bl.addColorStop(0, 'rgba(255,170,215,.6)'); bl.addColorStop(.45, 'rgba(255,90,170,.18)'); bl.addColorStop(1, 'rgba(255,60,150,0)'); g.fillStyle = bl; g.beginPath(); g.arc(0, 0, R * 2.6, 0, TAU); g.fill();
    g.restore();
  }
  // sóng sáng toả ra từ trái tim theo nhịp, kèm sao bắn ra
  function heartWave(g, t, R) {
    const k = (t % 2600) / 2600; if (k > .6) return; const f = k / .6, e = 1 - Math.pow(1 - f, 3);
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(HX, 0); g.rotate(Math.PI / 2);
    for (const [w, a] of [[18, .12], [8, .3], [3, .8]]) { g.globalAlpha = (1 - f) * a; heartShape(g, R * (1.02 + e * .55)); g.strokeStyle = '#ffd6ea'; g.lineWidth = w * (1 - f * .5); g.stroke(); }
    g.restore();
  }
  // dòng ngọc trái tim bay xoắn ốc từ đuôi lên đầu cơ, có vệt sáng phía sau; kéo lực: nhiều hơn, nhanh hơn, sáng trắng hơn
  function heartStream(g, t, pw, front, dens) {
    const n = Math.round((12 + pw * 20) * (dens || 1)), spd = 6400 / (1 + pw * .3), amp = 44 * (1 + pw * .35);
    for (let i = 0; i < n; i++) {
      const f0 = ((t / spd + i / n) % 1);
      for (let j = 5; j >= 0; j--) { // vệt đuôi
        const f = f0 - j * .012; if (f < 0) continue; const x = 1690 - f * 1660, a = f * TAU * 4 + i * 2.3, z = Math.cos(a); if ((z >= 0) !== front) continue;
        const tp = taper(x), y = Math.sin(a) * amp * tp, fade = Math.min(1, f * 6, (1 - f) * 5), r = (j ? 3.2 - j * .4 : 6.5) * (1 + .3 * z) * (1 + pw * .5) * tp;
        g.globalAlpha = fade * (j ? .35 - j * .05 : 1) * (front ? 1 : .55);
        if (j) { g.fillStyle = '#ff8cc6'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
        else { glow(g, x, y, r * 3, 'rgba(255,230,245,.9)', 'rgba(255,100,180,0)');
          heartPath(g, x, y, r); g.fillStyle = pw > .6 ? '#ffd0e8' : '#ff9ccb'; g.fill(); }
      }
    }
    g.globalAlpha = 1;
  }
  // vòng năng lượng hình tim chạy từ đuôi về đầu cơ khi kéo lực (càng mạnh càng dày)
  function chargeRings(g, t, pw) {
    if (pw < .1) return; const n = 1 + Math.round(pw * 4), per = 3400 - pw * 600, k = Math.min(1, pw * 1.6);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const f = ((t / per + i / n) % 1), x = 1680 - f * 1640, al = Math.min(1, f * 5, (1 - f) * 4) * k, ry = (30 + pw * 22) * taper(x), rx = ry * .3;
      for (const [w, a] of [[16, .18], [6, .45], [2.2, 1]]) { g.globalAlpha = al * a; g.strokeStyle = w < 3 ? '#ffd6ea' : '#ff6fb1'; g.lineWidth = w; g.beginPath(); g.ellipse(x, 0, rx, ry, 0, 0, TAU); g.stroke(); }
      for (let j = 0; j < 4; j++) { const a = j * TAU / 4 + t / 500; if (Math.cos(a) < 0) continue; g.globalAlpha = al; heartPath(g, x + Math.cos(a) * rx, Math.sin(a) * ry, 4.5); g.fillStyle = '#fff'; g.fill(); } }
    g.restore();
  }
  // lõi năng lượng sáng dần trong thân cơ khi kéo lực
  function chargeCore(g, t, pw) {
    if (pw < .05) return; const lg = g.createLinearGradient(0, 0, 1750, 0); lg.addColorStop(0, 'rgba(255,190,225,' + pw + ')'); lg.addColorStop(.6, 'rgba(255,170,220,' + pw * .8 + ')'); lg.addColorStop(1, 'rgba(255,90,170,' + pw * .5 + ')');
    g.strokeStyle = lg; g.lineWidth = 3 + pw * 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 0); g.lineTo(1740, 0); g.stroke();
    // lực trên 75%: tim nhỏ từ xung quanh hút về đầu cơ
    if (pw > .75) { const k = (pw - .75) * 4; for (let i = 0; i < 10; i++) { const f = ((t / 1600 + i / 10) % 1), a = i * TAU / 10 + t / 2400, d = 120 * (1 - f); g.globalAlpha = k * f; heartPath(g, 12 + Math.cos(a) * d, Math.sin(a) * d * .6, 5 + 3 * f); g.fillStyle = '#fff'; g.fill(); } g.globalAlpha = 1; }
  }
  // vệt sáng chạy dọc thân cơ
  function heartComet(g, t, pw) {
    const per = 4200 - pw * 1600, run = 2600, n = 2;
    for (let c = 0; c < n; c++) { const tt = (t + c * per / 2) % per;
      if (tt < run) { const f = tt / run, e = f * f * (3 - 2 * f);
        const pos = (q) => { const x = 1700 - q * 1680, a = q * TAU * 3 + c * Math.PI; return [x, Math.sin(a) * 52 * taper(x), Math.cos(a)]; };
        for (let j = 40; j >= 1; j--) { const q = e - j * .006; if (q < 0) continue; const [x, y, z] = pos(q), k = 1 - j / 40;
          g.globalAlpha = k * .55; g.fillStyle = j % 3 ? '#ff8cc6' : '#ffd6ea'; g.beginPath(); g.arc(x, y + Math.sin(j * 1.7 + t / 200) * j * .25, (2 + 5 * k) * (1 + .3 * z), 0, TAU); g.fill();
          if (j % 7 === 0) glint(g, x, y + Math.cos(j) * j * .5, 8 * k + 4, k); }
        const [x, y, z] = pos(e), r = 13 * (1 + .25 * z) * (1 + pw * .4) * taper(x);
        g.globalAlpha = 1; glow(g, x, y, r * 4, 'rgba(255,150,205,.85)', 'rgba(255,60,150,0)');
        heartPath(g, x, y, r); g.fillStyle = '#ffe0ef'; g.fill(); glint(g, x, y, r * 2.2, .9); }
      else { const f = (tt - run) / 900; if (f < 1) { const e = 1 - Math.pow(1 - f, 3); // nở bông tim ở đầu cơ
        for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + c, d = 20 + e * 110; g.globalAlpha = 1 - f; heartPath(g, 20 + Math.cos(a) * d * .8, Math.sin(a) * d, 7 * (1 - f * .5)); g.fillStyle = i % 2 ? '#ff6fb1' : '#ffc2df'; g.fill(); }
        g.globalAlpha = (1 - f) * .8; glint(g, 20, 0, 40 * (1 - f) + 10, 1 - f); } } }
    g.globalAlpha = 1;
  }
  // lúc đánh: đầu cơ vỡ ra các mảnh pha lê hình tim xoay lấp lánh + một vòng sóng hồng nhẹ
  function crystalShard(g, r, spin, al) {
    const sx = Math.cos(spin); g.scale(Math.abs(sx) * .85 + .15, 1); // xoay 3D quanh trục đứng
    const front = sx >= 0, hg = g.createLinearGradient(-r, -r, r, r);
    hg.addColorStop(0, front ? '#ffffff' : '#ffd6ea'); hg.addColorStop(.35, front ? '#ffc2df' : '#ff9ccb'); hg.addColorStop(.7, '#ff6fb1'); hg.addColorStop(1, '#c8206f');
    g.globalAlpha = al; heartShape(g, r); g.fillStyle = hg; g.fill();
    // mặt cắt pha lê
    g.globalAlpha = al * .55; g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(1, r * .06); g.beginPath();
    g.moveTo(0, -r * .35); g.lineTo(-r * .5, -r * .55); g.moveTo(0, -r * .35); g.lineTo(r * .5, -r * .55); g.moveTo(0, -r * .35); g.lineTo(0, r * .9); g.moveTo(0, -r * .35); g.lineTo(-r * .62, r * .1); g.moveTo(0, -r * .35); g.lineTo(r * .62, r * .1); g.stroke();
    g.globalAlpha = al; heartShape(g, r); g.strokeStyle = 'rgba(255,240,248,.95)'; g.lineWidth = Math.max(1, r * .08); g.stroke();
    // vệt sáng lướt qua mặt pha lê
    const k = (Math.sin(spin * 2) + 1) / 2; g.globalAlpha = al * k * .8; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-r * .3, -r * .45, r * .22, r * .1, -.6, 0, TAU); g.fill();
  }
  function strikeFx(g, st, lite) {
    if (st > 1600) return;
    g.save(); g.translate(10, 0); { const m = g.getTransform(), k = Math.hypot(m.a, m.b); g.setTransform(k, 0, 0, k, m.e, m.f); } // thẳng đứng trên màn hình
    // chớp sáng ngắn
    if (st < 220) { const k = 1 - st / 220; g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, 90 + 120 * (1 - k), 'rgba(255,215,235,' + k.toFixed(2) + ')', 'rgba(255,80,170,0)'); glint(g, 0, 0, 110 * k + 20, k); g.globalCompositeOperation = 'source-over'; }
    // mảnh pha lê tim: bung nhanh, chậm dần, xoay, rơi nhẹ rồi tan
    const n = lite ? 12 : 18, f = st / 1600;
    for (let i = 0; i < n; i++) { const a = i * 2.399 + .2, v = 150 + (i * 61) % 190, e = e3(Math.min(1, st / 900)), x = Math.cos(a) * v * e, y = Math.sin(a) * v * e * .8 + f * f * 120,
        r = (16 + (i % 4) * 7) * (i % 5 === 0 ? 1.5 : 1), spin = st / (180 + (i % 5) * 40) + i, al = Math.min(1, st / 60) * (f < .6 ? 1 : 1 - (f - .6) / .4);
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * .5; glow(g, x, y, r * 2.4, 'rgba(255,160,210,.8)', 'rgba(255,60,150,0)'); g.globalCompositeOperation = 'source-over';
      g.save(); g.translate(x, y); g.rotate(Math.sin(st / 400 + i) * .5); crystalShard(g, r, spin, al); g.restore();
      if (Math.sin(spin * 2 + 1) > .92) glint(g, x - r * .3, y - r * .4, r * 1.4, al); }
    // bụi pha lê li ti
    for (let i = 0; i < 26; i++) { const a = i * 1.37, d = 30 + e3(st / 1100) * (90 + (i * 41) % 230), x = Math.cos(a) * d, y = Math.sin(a) * d * .8 + f * f * 80, al = Math.max(0, 1 - st / 1400) * (.4 + .6 * Math.abs(Math.sin(st / 90 + i)));
      g.globalAlpha = al; g.fillStyle = i % 3 ? '#ffffff' : '#ffb3d9'; g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, TAU); g.fill(); }
    g.globalAlpha = 1; g.restore();
  }
  function e3(q) { q = Math.min(1, Math.max(0, q)); return 1 - Math.pow(1 - q, 3); }
  // hiệu ứng bi vào lỗ (gọi từ game; x,y: tâm lỗ; age: ms; r: bán kính lỗ px; style: 'tam' | 'xoay' | 'hoa')
  const POCKET_LEN = { tam: 2300, xoay: 2400, hoa: 2600 };
  function flashAt(g, x, y, R, k) { g.globalCompositeOperation = 'lighter'; glow(g, x, y, R, 'rgba(255,225,240,' + k.toFixed(2) + ')', 'rgba(255,80,170,0)'); glint(g, x, y, R * .7 * k + R * .2, k); g.globalCompositeOperation = 'source-over'; }
  function holeGlow(g, r, k) { g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 3.2, 'rgba(255,150,205,' + (k * .9).toFixed(2) + ')', 'rgba(255,60,150,0)'); g.globalCompositeOperation = 'source-over'; }
  function dust(g, b, r, n, spread, life) { const f = b / life; for (let i = 0; i < n; i++) { const a = i * 1.37, d = r * (.5 + e3(b / (life * .6)) * (spread + (i * 41) % 25 / 10)), dx = Math.cos(a) * d, dy = Math.sin(a) * d, al = Math.max(0, 1 - f) * (.4 + .6 * Math.abs(Math.sin(b / 80 + i)));
    if (i % 4 === 0) glint(g, dx, dy, r * .5, al); else { g.globalAlpha = al; g.fillStyle = i % 3 ? '#ffffff' : '#ffb3d9'; g.beginPath(); g.arc(dx, dy, r * (.07 + (i % 3) * .03), 0, TAU); g.fill(); } } g.globalAlpha = 1; }
  function shardBurst(g, b, r, n, life, size) { const f = b / life; for (let i = 0; i < n; i++) { const a = i * TAU / n + i * .37, v = r * (2 + (i * 37) % 30 / 10), e = e3(Math.min(1, b / (life * .55))), R = r * size * (1 + (i % 3) * .3), al = f < .55 ? 1 : 1 - (f - .55) / .45;
    g.save(); g.translate(Math.cos(a) * v * e, Math.sin(a) * v * e); g.rotate(Math.sin(b / 300 + i) * .5); crystalShard(g, R, b / (150 + (i % 4) * 40) + i, al); g.restore(); } }
  function pocket(id, g, x, y, age, r, style) {
    return; /* đã bỏ hiệu ứng vào lỗ theo yêu cầu */ style = POCKET_LEN[style] ? style : 'tam'; if (age > POCKET_LEN[style]) return; r *= 1.5;
    g.save(); g.translate(x, y);
    if (style === 'tam') { // trái tim pha lê hiện giữa lỗ, xoay to dần và bay lên, đập một nhịp rồi vỡ toả đều ra mọi hướng (không có tia sáng thẳng)
      const T = 750; holeGlow(g, r, age < 120 ? age / 120 : Math.max(0, 1 - (age - 120) / 1000));
      if (age < T + 120) { const e = e3(Math.min(1, age / T)), beat = age > T ? 1 + Math.sin((age - T) / 120 * Math.PI) * .2 : 1, R = r * 1.4 * (.2 + .8 * e) * beat;
        const hy = -r * 2.3 * e + Math.sin(age / 260) * r * .08; g.save(); g.translate(Math.sin(age / 330) * r * .15, hy);
        g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, R * 2.6, 'rgba(255,170,215,.75)', 'rgba(255,60,150,0)'); g.globalCompositeOperation = 'source-over';
        crystalShard(g, R, age / 140, 1); glint(g, -R * .3, -R * .4, R * 1.2, .5 + .5 * Math.sin(age / 70)); g.restore();
        // vệt lấp lánh rơi lại phía sau khi tim bay lên
        for (let j = 0; j < 8; j++) { const q = Math.max(0, e - j * .07); g.globalAlpha = (1 - j / 8) * .7; glint(g, Math.sin(j * 2.1) * r * .3, -r * 2.3 * q + r * .3, r * (.35 - j * .03), (1 - j / 8) * .8); } g.globalAlpha = 1; }
      const b = age - T - 120; if (b >= 0) { g.save(); g.translate(0, -r * 2.3); if (b < 200) flashAt(g, 0, 0, r * 4, 1 - b / 200); shardBurst(g, b, r, 16, 1430, .34); dust(g, b, r, 24, 1.8, 1430); g.restore(); }
    } else if (style === 'xoay') { // các mảnh pha lê tim xoáy tròn hút vào lỗ, lỗ sáng dần, rồi bung ra một bông tim lấp lánh
      const T = 950; holeGlow(g, r, Math.min(1, age / T) * (age > T ? Math.max(0, 1 - (age - T) / 900) : 1));
      if (age < T) { const q = age / T; for (let i = 0; i < 12; i++) { const ph = (q + i / 12) % 1, rad = r * 3.6 * (1 - ph * q), ang = i * TAU / 12 + q * 5 + ph * 2.5, R = r * .34 * (1 - ph * q * .6);
          g.save(); g.translate(Math.cos(ang) * rad, Math.sin(ang) * rad * .8); g.rotate(ang + Math.PI / 2); crystalShard(g, R, age / 120 + i, Math.min(1, age / 200) * (1 - ph * q * .5)); g.restore(); }
        dust(g, (1 - q) * 600 + 200, r, 14, 2.6, 1400); }
      const b = age - T; if (b >= 0) { if (b < 220) flashAt(g, 0, 0, r * 4.5, 1 - b / 220);
        const f = b / 1450, e = e3(Math.min(1, b / 800)); for (let i = 0; i < 18; i++) { const a = i * TAU / 18 + Math.sin(i) * .2, d = r * (.6 + e * (2.4 + (i % 3) * .5)); g.globalAlpha = Math.max(0, 1 - f); heartPath(g, Math.cos(a) * d, Math.sin(a) * d, r * (.3 + (i % 2) * .12) * (1 - f * .4)); g.fillStyle = i % 2 ? '#ff6fb1' : '#ffc2df'; g.fill(); }
        g.globalAlpha = 1; dust(g, b, r, 20, 2.2, 1450); }
    } else { // 'hoa': 8 cánh pha lê hình tim nở ra quanh lỗ như bông hoa, xoay chậm, rồi các cánh bay tung ra
      const T = 900, H = 1250; holeGlow(g, r, age < 150 ? age / 150 : Math.max(0, 1 - (age - 150) / 1400));
      const open = e3(Math.min(1, age / T)), spin = age / 2200, fly = age > H ? e3((age - H) / 1000) : 0, al = age > H ? Math.max(0, 1 - (age - H) / 1350) : Math.min(1, age / 150);
      g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 3 * open, 'rgba(255,170,215,' + (.6 * al).toFixed(2) + ')', 'rgba(255,60,150,0)'); g.globalCompositeOperation = 'source-over';
      for (let L = 0; L < 2; L++) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + spin + (L ? TAU / 16 : 0), d = r * (L ? .9 : 1.5) * open + fly * r * 3.4, R = r * (L ? .5 : .75) * open;
        g.save(); g.rotate(a); g.translate(d, 0); g.rotate(-Math.PI / 2 + Math.sin(age / 400 + i) * .1 * fly); g.scale(.75, 1.1); crystalShard(g, R, age / 600 + i * .4, al * (L ? .9 : 1)); g.restore(); }
      if (age < H + 300) { const k = Math.min(1, age / 300); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 1.2, 'rgba(255,240,248,' + (k * .9).toFixed(2) + ')', 'rgba(255,120,190,0)'); g.globalCompositeOperation = 'source-over'; }
      if (age > H) { const b = age - H; if (b < 200) flashAt(g, 0, 0, r * 3.5, 1 - b / 200); dust(g, b, r, 22, 2.6, 1350); }
    }
    g.restore(); g.globalAlpha = 1;
  }
  const GL_PINK = ['rgba(255,150,205,.8)', 'rgba(255,80,170,0)']; let GL = GL_PINK;
  const GL_GAL = ['rgba(170,200,255,.8)', 'rgba(120,80,255,0)'];
  const GLOW = {};
  function glowImg(c0, c1) { const key = c0 + c1; if (GLOW[key]) return GLOW[key]; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, c0); gr.addColorStop(1, c1); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return (GLOW[key] = c); }
  function glow(g, x, y, r, c0, c1) { g.drawImage(glowImg(c0, c1), x - r, y - r, r * 2, r * 2); }
  function glint(g, x, y, r, a) {
    g.save(); g.translate(x, y); g.globalAlpha = a; glow(g, 0, 0, r * .9, GL[0], GL[1]);
    g.fillStyle = '#fff'; for (const [sx, sy] of [[1, .07], [.07, 1]]) { g.beginPath(); g.moveTo(-r * sx, 0); g.quadraticCurveTo(0, -r * sy, r * sx, 0); g.quadraticCurveTo(0, r * sy, -r * sx, 0); g.fill(); } g.restore();
  }
  // lấp lánh nở chậm dọc thân cơ (như kim cương bắt sáng); kéo lực: nhiều và to hơn
  function sparkleField(g, t, pw) {
    const n = Math.round(6 + pw * 22);
    for (let i = 0; i < n; i++) { const per = 2600 + (i * 389) % 1400, ph = (t + i * 977) % per / per, cyc = Math.floor((t + i * 977) / per);
      const x = 60 + ((i * 7919 + cyc * 3571) % 1640), y = (((i * 131 + cyc * 57) % 100) / 100 - .5) * (70 + pw * 70);
      glint(g, x, y, (10 + (i % 4) * 4) * (1 + pw * .9), Math.sin(ph * Math.PI)); }
  }
  // tim pha lê lớn bay vòng chậm quanh thân cơ, hiện dần khi kéo lực
  function crystalHearts(g, t, pw, front) {
    if (pw < .2) return; const k = Math.min(1, (pw - .2) * 2), n = 5;
    for (let i = 0; i < n; i++) { const a = t / 3000 + i * TAU / n, z = Math.sin(a); if ((z >= 0) !== front) continue;
      const x = 250 + i * 300 + Math.sin(t / 2600 + i) * 60, y = Math.cos(a) * (70 + pw * 30), r = (13 + 5 * z) * (.8 + pw * .5);
      g.globalAlpha = k * (front ? 1 : .5); glow(g, x, y, r * 3, 'rgba(255,190,225,.7)', 'rgba(255,90,170,0)');
      const hg = g.createLinearGradient(x - r, y - r, x + r, y + r); hg.addColorStop(0, '#ffffff'); hg.addColorStop(.4, '#ffb3d9'); hg.addColorStop(1, '#e8508f'); heartPath(g, x, y, r); g.fillStyle = hg; g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.5; g.stroke();
      glint(g, x - r * .35, y - r * .3, r * .7, .5 + .5 * Math.sin(t / 500 + i)); }
    g.globalAlpha = 1;
  }
  function bodySweep(g, t) {
    const x = ((t / 3200) % 1) * 2100 - 200, lg = g.createLinearGradient(x - 120, 0, x + 120, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,240,250,.85)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lg; g.beginPath(); for (let xx = Math.max(10, x - 120); xx <= Math.min(1750, x + 120); xx += 12) g.lineTo(xx, -half(xx)); for (let xx = Math.min(1750, x + 120); xx >= Math.max(10, x - 120); xx -= 12) g.lineTo(xx, half(xx)); g.closePath(); g.fill();
  }
  // hào quang mềm quanh mèo
  function catGlow(g, cat, cs) { g.save(); g.globalCompositeOperation = 'lighter'; const r = 34 * cs, gr = g.createRadialGradient(cat.x, cat.y, 0, cat.x, cat.y, r); gr.addColorStop(0, 'rgba(255,200,230,.45)'); gr.addColorStop(1, 'rgba(255,120,190,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cat.x, cat.y, r, 0, TAU); g.fill(); g.restore(); }
  // vòng tim nhỏ bay quanh trái tim lớn (trước/sau)
  function orbitHearts(g, t, front) {
    for (let i = 0; i < 7; i++) { const a = t / 2400 + i * TAU / 7, z = Math.sin(a); if ((z >= 0) !== front) continue;
      const x = HX + Math.cos(a) * 150, y = z * 34 + Math.cos(a * 2) * 6; g.globalAlpha = .55 + .45 * Math.abs(z); g.save(); g.translate(x, y); heartShape(g, 9 + 3 * z); g.fillStyle = front ? '#ffc2df' : '#d94b8f'; g.fill(); g.restore(); }
    g.globalAlpha = 1;
  }
  // móc treo đung đưa: dây xích + mặt khoá trái tim
  function charm(g, t) {
    const ox = 1736, oy = 20, ang = Math.sin(t / 900) * .32 + Math.sin(t / 370) * .05;
    g.save(); g.translate(ox, oy); { const m = g.getTransform(), k = Math.hypot(m.a, m.b); g.setTransform(k, 0, 0, k, m.e, m.f); } g.rotate(ang); // dây treo luôn rủ xuống theo màn hình
    for (let i = 0; i < 7; i++) { g.strokeStyle = i % 2 ? '#f6c7a6' : '#ffe2c8'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 7 + i * 9, 3.2, 5, 0, 0, TAU); g.stroke(); }
    g.translate(0, 82); g.rotate(-ang * .4);
    heartShape(g, 16); const gr = g.createLinearGradient(-16, -16, 16, 16); gr.addColorStop(0, '#fff2e0'); gr.addColorStop(.5, '#f2b8a0'); gr.addColorStop(1, '#9a5a48'); g.fillStyle = gr; g.fill(); g.strokeStyle = '#7a4030'; g.lineWidth = 1.2; g.stroke();
    heartShape(g, 10); g.fillStyle = '#ff6fb0'; g.fill();
    g.fillStyle = '#5a1030'; g.beginPath(); g.arc(0, -2, 2.4, 0, TAU); g.fill(); g.fillRect(-1, -1, 2, 5); // ổ khoá
    g.restore();
  }
  // cánh hoa rơi chậm quanh cây cơ
  function petals(g, t, P, dt) {
    P.c = P.c || []; if (Math.random() < .12 * dt) P.c.push({ x: 150 + Math.random() * 1600, y: -60 - Math.random() * 30, vx: .15 + Math.random() * .25, vy: .18 + Math.random() * .2, r: Math.random() * TAU, vr: .02 + Math.random() * .03, l: 1, dl: .004 });
    stepParts(P.c, dt, 26);
    P.c.forEach((p) => { g.save(); g.translate(p.x + Math.sin(t / 600 + p.r) * 10, p.y); g.rotate(p.r); g.globalAlpha = Math.min(1, p.l * 2) * .9; g.fillStyle = '#ffc3dc';
      g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(6, -4, 4, 4); g.quadraticCurveTo(0, 7, -4, 4); g.quadraticCurveTo(-6, -4, 0, -6); g.fill(); g.restore(); });
  }
  const taper = (x) => .5 + .5 * Math.min(1, Math.max(0, x - 40) / 1300); // thon dần về phía đầu cơ
  function ribbon(g, t, sp, front, c1, c2, off, pw) {
    // ruy băng lụa xoắn: phần trước/sau theo độ sâu; kéo lực thì quấn chặt và nhanh hơn
    const amp = 36 * (1 + (pw || 0) * .3), k = TAU / 640;
    for (let x = 60; x < 1700; x += 12) { const ph = x * k - t / 1700 * sp + (off || 0), z = Math.cos(ph); if ((z >= 0) !== front) continue;
      const tp = taper(x), y0 = Math.sin(ph) * amp * tp, y1 = Math.sin(ph + 12 * k) * amp * taper(x + 12), fade = Math.min(1, (x - 60) / 200, (1700 - x) / 160);
      g.strokeStyle = z > 0 ? c2 : c1; const wd = (8 + 8 * Math.abs(Math.sin(ph))) * (.35 + .65 * (tp - .5) * 2); g.globalAlpha = fade * .16; g.lineWidth = wd * 2.6; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 12, y1); g.stroke(); g.globalAlpha = fade * (.55 + .4 * Math.abs(z)); g.lineWidth = wd; g.stroke(); if (z > .3) { g.strokeStyle = '#ffffff'; g.globalAlpha = fade * z * .7; g.lineWidth = wd * .25; g.beginPath(); g.moveTo(x, y0 - wd * .25); g.lineTo(x + 12, y1 - wd * .25); g.stroke(); } }
    g.globalAlpha = 1;
  }
  // ================= MÈO VŨ TRỤ · GALAXY =================
  // thân cơ là ống năng lượng trong suốt có dòng sức mạnh chảy bên trong; đuôi là thiên hà xoắn ốc
  const GX = 1862, GAL = ['#ffffff', '#ffd6f6', '#ff6ad5', '#a35cff', '#4b6bff', '#2ad1ff'];
  const hw2 = (x) => half(x) * 1.35; // ống năng lượng to hơn thân cơ thường một chút
  function tubePath(g, k) { g.beginPath(); g.moveTo(26, -hw2(26) * k); for (let x = 26; x <= 1760; x += 20) g.lineTo(x, -hw2(x) * k); for (let x = 1760; x >= 26; x -= 20) g.lineTo(x, hw2(x) * k); g.closePath(); }
  function tubeGlow(g, t) { // quầng sáng ngoài ống
    g.save(); g.globalCompositeOperation = 'lighter';
    const RGB = [[127, 208, 255], [255, 106, 213], [122, 60, 255]];
    for (let i = 0; i < 7; i++) { const k = 1.15 + i * .36, c = RGB[i < 2 ? 0 : i < 4 ? 1 : 2], a = .03 * (.85 + .15 * Math.sin(t / 600)), lg = g.createLinearGradient(0, 0, 1760, 0);
      lg.addColorStop(0, 'rgba(' + c + ',' + a + ')'); lg.addColorStop(.86, 'rgba(' + c + ',' + a + ')'); lg.addColorStop(1, 'rgba(' + c + ',0)'); tubePath(g, k); g.fillStyle = lg; g.fill(); } // quầng mềm nhiều lớp, tan dần ở đuôi
    g.restore(); g.globalAlpha = 1;
  }
  let SHC = null;
  function energyShaft(g, t) {
    if (!SHC) { SHC = document.createElement('canvas'); SHC.width = 1800; SHC.height = 120; }
    const o = SHC.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.globalAlpha = 1; o.clearRect(0, 0, 1800, 120); o.translate(0, 60);
    energyShaftRaw(o, t);
    o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'destination-out'; const m = o.createLinearGradient(1600, 0, 1768, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)'); o.fillStyle = m; o.fillRect(1600, 0, 200, 120);
    g.drawImage(SHC, 0, -60);
  }
  function energyShaftRaw(g, t) {
    g.save(); tubePath(g, 1); g.clip();
    // lòng ống: kính trong suốt, mép đậm, giữa trong
    const vg2 = g.createLinearGradient(0, -20, 0, 20); vg2.addColorStop(0, 'rgba(150,120,255,.55)'); vg2.addColorStop(.3, 'rgba(60,40,160,.18)'); vg2.addColorStop(.5, 'rgba(40,30,120,.08)'); vg2.addColorStop(.7, 'rgba(60,40,160,.18)'); vg2.addColorStop(1, 'rgba(120,80,255,.55)');
    g.fillStyle = vg2; g.fillRect(0, -24, 1780, 48);
    // nền màu đậm (vẽ thường) để trên bàn xanh vẫn giữ tông tím hồng, không bị ngả trắng
    const deep = ['#c0208f', '#2a58d8', '#6a2ad8', '#d040b0', '#1a8ad0'];
    for (let k = 0; k < 5; k++) { g.strokeStyle = deep[k]; g.globalAlpha = .8; g.lineCap = 'round'; g.beginPath(); for (let x = 26; x <= 1760; x += 14) { const hw = hw2(x), y = Math.sin(x / (90 + k * 23) + t / (380 + k * 70) + k * 1.7) * hw * .62; x === 26 ? g.moveTo(x, y) : g.lineTo(x, y); } g.lineWidth = 4 + k; g.stroke(); }
    g.globalAlpha = 1;
    // cát thời gian vàng chảy dọc thân về phía đuôi
    for (let i = 0; i < 110; i++) { const f = (t / (4200 + (i % 6) * 300) + i * .0091 * 11) % 1, x = 40 + f * 1720, hw = hw2(x), y = Math.sin(i * 5.17 + f * 6) * hw * .58;
      g.globalAlpha = .8 + .2 * Math.sin(t / 150 + i); g.fillStyle = i % 4 ? '#ffb92a' : '#fff1b8'; g.beginPath(); g.arc(x, y, 1.8 + (i % 3) * .7, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'lighter';
    // các dải năng lượng uốn lượn chảy về đầu cơ
    const cols = ['#ff4fd8', '#4fc8ff', '#a35cff', '#ff9ef0', '#2ad1ff'];
    for (let k = 0; k < 5; k++) { g.strokeStyle = cols[k]; g.globalAlpha = .32; g.lineCap = 'round';
      g.beginPath(); for (let x = 26; x <= 1760; x += 14) { const hw = hw2(x), y = Math.sin(x / (90 + k * 23) + t / (380 + k * 70) + k * 1.7) * hw * .62; x === 26 ? g.moveTo(x, y) : g.lineTo(x, y); }
      g.lineWidth = 2.4 + k * .8; g.stroke(); }
    // xung năng lượng sáng chạy dọc ống
    for (let i = 0; i < 3; i++) { const x = 1760 - ((t / 2200 + i / 3) % 1) * 1760; g.globalAlpha = .9; glow(g, x, 0, 46, 'rgba(255,255,255,.75)', 'rgba(120,80,255,0)'); }
    // hạt sáng trôi trong ống
    for (let i = 0; i < 46; i++) { const x = 1760 - ((t / (3000 + (i % 7) * 300) + i * .137) % 1) * 1740, hw = hw2(x), y = Math.sin(i * 12.9 + t / 700) * hw * .7;
      g.globalAlpha = .6 + .4 * Math.sin(t / 200 + i); g.fillStyle = i % 3 ? '#ffffff' : GAL[2 + (i % 4)]; g.beginPath(); g.arc(x, y, 1.3 + (i % 3) * .7, 0, TAU); g.fill(); }
    // lõi sáng trắng xanh
    g.globalAlpha = 1; const lg = g.createLinearGradient(0, 0, 1760, 0); lg.addColorStop(0, 'rgba(220,250,255,.95)'); lg.addColorStop(.5, 'rgba(200,170,255,.8)'); lg.addColorStop(1, 'rgba(255,170,240,.9)');
    g.globalAlpha = .7; g.strokeStyle = lg; g.lineWidth = 2; g.beginPath(); g.moveTo(26, 0); g.lineTo(1760, 0); g.stroke(); g.globalAlpha = 1;
    g.restore();
    // viền kính + vệt bóng phía trên
    g.save(); tubePath(g, 1); g.strokeStyle = 'rgba(190,225,255,.7)'; g.lineWidth = 1.4; g.stroke();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath(); for (let x = 60; x <= 1720; x += 20) { const y = -hw2(x) * .62; x === 60 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.restore();
  }
  function funnel(g, t) { // phễu sáng nối đuôi ống vào lõi thiên hà
    g.save(); g.globalCompositeOperation = 'lighter'; const x0 = 1740, x1 = GX - 20, h0 = hw2(x0);
    const lg = g.createLinearGradient(x0, 0, x1, 0); lg.addColorStop(0, 'rgba(180,150,255,.55)'); lg.addColorStop(1, 'rgba(255,240,250,.95)');
    g.fillStyle = lg; g.beginPath(); g.moveTo(x0, -h0); g.quadraticCurveTo((x0 + x1) / 2, -h0 * .55, x1, -4); g.lineTo(x1, 4); g.quadraticCurveTo((x0 + x1) / 2, h0 * .55, x0, h0); g.closePath(); g.fill();
    for (let i = 0; i < 8; i++) { const f = (t / 900 + i / 8) % 1, x = x0 + f * (x1 - x0); g.globalAlpha = Math.sin(f * Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, Math.sin(i * 3 + t / 300) * h0 * (1 - f) * .6, 2, 0, TAU); g.fill(); }
    g.restore(); g.globalAlpha = 1;
  }
  function plume(g, t, front) { // năng lượng tuôn ra khỏi đuôi ống, toả rộng, mờ dần rồi biến mất
    const x0 = 1640, L = 640, h0 = hw2(x0);
    g.save(); g.globalCompositeOperation = 'lighter';
    if (!front) { // làn khói sáng mềm: các đốm quầng to dần, nhạt dần về cuối
      for (let i = 0; i < 16; i++) { const f = i / 15, x = x0 + f * L * .9, r = h0 * 1.8 + f * 130, a = Math.pow(1 - f, 1.4) * .5, w = Math.sin(t / 700 + i) * f * 10;
        glow(g, x, w, r, i % 2 ? 'rgba(150,120,255,' + a.toFixed(3) + ')' : 'rgba(255,120,225,' + (a * .8).toFixed(3) + ')', 'rgba(60,40,160,0)'); }
      g.restore(); return; }
    // lõi sáng kéo dài ra rồi tắt dần
    const cg = g.createLinearGradient(x0, 0, x0 + L * .7, 0); cg.addColorStop(0, 'rgba(255,240,255,.95)'); cg.addColorStop(.4, 'rgba(200,170,255,.5)'); cg.addColorStop(1, 'rgba(120,200,255,0)');
    g.strokeStyle = cg; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + L * .7, 0); g.stroke();
    // hai dải năng lượng uốn lượn tách ra, mờ dần
    for (let k = 0; k < 4; k++) { g.beginPath(); for (let i = 0; i <= 40; i++) { const f = i / 40, x = x0 + f * L * .85, y = (k % 2 ? 1 : -1) * f * h0 * (k < 2 ? 2.2 : 1.1) + Math.sin(f * (k < 2 ? 9 : 13) - t / (k < 2 ? 420 : 300) + k * 2) * (3 + f * (k < 2 ? 22 : 12)); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      const wg = g.createLinearGradient(x0, 0, x0 + L * .85, 0); wg.addColorStop(0, 'rgba(255,255,255,0)'); wg.addColorStop(.15, k % 2 ? 'rgba(90,220,255,.85)' : 'rgba(255,110,220,.85)'); wg.addColorStop(1, 'rgba(120,100,255,0)'); g.strokeStyle = wg; g.lineWidth = k < 2 ? 5 : 2.6; g.stroke(); }
    // hạt năng lượng tuôn ra, toả rộng, nhỏ dần rồi tan
    for (let i = 0; i < 150; i++) { const f = (t / (1500 + (i % 5) * 220) + i * .0127 * 7) % 1, e = Math.pow(f, .8), x = x0 + e * L, y = Math.sin(i * 7.31) * (h0 * .6 + e * 70) + Math.sin(t / 380 + i) * e * 10, a = Math.pow(1 - f, 1.6);
      g.globalAlpha = a; g.fillStyle = i % 4 === 0 ? '#ffffff' : GAL[2 + (i % 4)]; g.beginPath(); g.arc(x, y, (5.2 - e * 3.4) + (i % 3) * 1.1, 0, TAU); g.fill(); if (i % 6 === 0) glow(g, x, y, 10 * (1 - e) + 4, 'rgba(220,200,255,.7)', 'rgba(120,80,255,0)'); }
    // cát vàng tràn khỏi đuôi, toả rộng, lấp lánh rồi tan (vẽ thường để giữ màu vàng trên mọi nền)
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 90; i++) { const f = (t / (2000 + (i % 4) * 260) + i * .0137 * 5) % 1, e = Math.pow(f, .75), x = x0 + 40 + e * L * .95, y = Math.sin(i * 3.91) * (h0 * .5 + e * 95) + Math.sin(t / 500 + i) * e * 12;
      g.globalAlpha = Math.pow(1 - f, 1.3); g.fillStyle = i % 5 ? '#ffc94a' : '#fff1b8'; g.beginPath(); g.arc(x, y, 2.4 - e * 1.4, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'lighter';
    // hạt xoáy ốc toả ra như dòng thời gian cuộn
    for (let i = 0; i < 40; i++) { const f = (t / 2400 + i / 40) % 1, x = x0 + 60 + f * L * .9, a = f * TAU * 2.5 + i * .9 + t / 900, rr = h0 * .8 + f * 60, y = Math.sin(a) * rr; g.globalAlpha = Math.sin(f * Math.PI) * .9;
      g.fillStyle = i % 2 ? '#bfe9ff' : '#ffc6f2'; g.beginPath(); g.arc(x, y, 1.6 + Math.cos(a) * .8 + .8, 0, TAU); g.fill(); }
    // lấp lánh bay ra và tắt
    for (let i = 0; i < 9; i++) { const f = (t / 3000 + i / 9) % 1, x = x0 + 80 + f * L * .85, y = Math.sin(i * 4.1) * (20 + f * 70); glint(g, x, y, 14 * (1 - f) + 5, Math.sin(f * Math.PI)); }
    g.globalAlpha = 1; g.restore();
  }
  // (cũ) đuôi cơ: DÒNG CHẢY THỜI GIAN - mặt đồng hồ ánh sáng nhiều vòng xoay ngược chiều, kim chạy, hạt thời gian chảy xoáy vào tâm
  function galaxy(g, t, front) {
    const R = 120;
    g.save(); g.translate(GX, 0); { const m = g.getTransform(), k = Math.hypot(m.a, m.b); g.setTransform(k, 0, 0, k, m.e, m.f); } // luôn thẳng đứng trên màn hình
    g.globalCompositeOperation = 'lighter';
    if (!front) { glow(g, 0, 0, R * 2.2, 'rgba(120,90,255,.42)', 'rgba(30,20,120,0)'); glow(g, 0, 0, R * 1.4, 'rgba(90,220,255,.3)', 'rgba(60,80,255,0)'); g.restore(); return; }
    // vòng ngoài: mặt số 60 vạch, xoay chậm theo chiều kim
    g.save(); g.rotate(t / 24000);
    for (let i = 0; i < 60; i++) { const a = i * TAU / 60, L = i % 5 ? 7 : 16, w = i % 5 ? 1.6 : 3.4; g.strokeStyle = i % 5 ? 'rgba(170,220,255,.75)' : '#ffe9a8'; g.lineWidth = w; g.beginPath(); g.moveTo(Math.cos(a) * (R - L), Math.sin(a) * (R - L)); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); g.stroke(); }
    g.strokeStyle = 'rgba(150,200,255,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R + 6, 0, TAU); g.stroke();
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.save(); g.translate(Math.cos(a) * (R + 14), Math.sin(a) * (R + 14)); g.rotate(a); g.fillStyle = i % 3 ? '#bfa6ff' : '#ffe9a8'; g.beginPath(); g.moveTo(-4, 0); g.lineTo(0, -6); g.lineTo(4, 0); g.lineTo(0, 6); g.closePath(); g.fill(); g.restore(); }
    g.restore();
    // vòng giữa: các cung sáng xoay ngược chiều
    g.save(); g.rotate(-t / 5200);
    for (let i = 0; i < 6; i++) { const a0 = i * TAU / 6; g.strokeStyle = i % 2 ? 'rgba(255,110,220,.85)' : 'rgba(90,220,255,.85)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, R * .72, a0, a0 + .7); g.stroke(); }
    g.restore();
    // vòng trong: 4 quả cầu sáng chạy nhanh
    g.strokeStyle = 'rgba(200,180,255,.5)'; g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, R * .48, 0, TAU); g.stroke();
    for (let i = 0; i < 4; i++) { const a = t / 900 + i * TAU / 4; glow(g, Math.cos(a) * R * .48, Math.sin(a) * R * .48, 14, 'rgba(255,255,255,.95)', 'rgba(120,180,255,0)'); }
    // hạt thời gian chảy xoáy từ vành vào tâm
    for (let i = 0; i < 56; i++) { const f = (t / 2600 + i / 56) % 1, rr = R * (1 - f) * .98, a = i * 2.39 + f * 5.5 + t / 3000;
      g.globalAlpha = Math.sin(f * Math.PI); g.fillStyle = i % 3 === 0 ? '#ffe9a8' : i % 3 === 1 ? '#8fe6ff' : '#ff9ef0'; g.beginPath(); g.arc(Math.cos(a) * rr, Math.sin(a) * rr, 1.4 + (1 - f) * 1.8, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
    // kim đồng hồ: kim giờ, kim phút, kim giây quét nhanh có vệt
    const hand = (a, L, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(-Math.cos(a) * L * .15, -Math.sin(a) * L * .15); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); };
    hand(t / 40000 * TAU - Math.PI / 2, R * .45, 6, 'rgba(255,240,200,.95)'); hand(t / 8000 * TAU - Math.PI / 2, R * .68, 4, 'rgba(220,240,255,.95)');
    const sa = t / 3000 * TAU - Math.PI / 2; for (let j = 0; j < 8; j++) { g.globalAlpha = (1 - j / 8) * .5; hand(sa - j * .06, R * .86, 2, '#ff8fe6'); } g.globalAlpha = 1; hand(sa, R * .86, 2.2, '#ffffff');
    // lõi
    glow(g, 0, 0, 30 * (1 + .1 * Math.sin(t / 400)), 'rgba(255,255,255,.95)', 'rgba(140,120,255,0)'); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 4.5, 0, TAU); g.fill();
    g.restore(); g.globalAlpha = 1;
  }
  // gợn thời gian: vòng mặt số sáng trôi dọc thân cơ từ đuôi lên đầu
  function timeRipples(g, t) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) { const f = (t / 3600 + i / 3) % 1, x = 1720 - f * 1680, tp = taper(x), ry = (40 + 14 * Math.sin(f * Math.PI)) * tp, rx = ry * .32, al = Math.sin(f * Math.PI) * .9;
      g.globalAlpha = al; g.strokeStyle = 'rgba(150,210,255,.9)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, 0, rx, ry, 0, 0, TAU); g.stroke();
      for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + t / 1500; if (Math.cos(a) < 0) continue; g.fillStyle = k % 3 ? '#cfe9ff' : '#ffe9a8'; g.beginPath(); g.arc(x + Math.cos(a) * rx, Math.sin(a) * ry, k % 3 ? 1.6 : 2.6, 0, TAU); g.fill(); } }
    g.restore(); g.globalAlpha = 1;
  }
  function starDust(g, t) { // bụi sao nhỏ 5 cánh nhấp nháy quanh thân, vàng và trắng
    for (let i = 0; i < 30; i++) { const per = 2400 + (i * 331) % 1600, ph = ((t + i * 911) % per) / per, cyc = Math.floor((t + i * 911) / per), x = 80 + ((i * 7919 + cyc * 3571) % 1600), y = (((i * 131 + cyc * 57) % 100) / 100 - .5) * 120 * taper(x), a = Math.sin(ph * Math.PI);
      g.globalAlpha = a; g.save(); g.translate(x, y); g.rotate(ph * 2); star(g, 0, 0, (4 + (i % 3) * 2.2) * (.6 + .4 * a), 5, .42); g.fillStyle = i % 3 ? '#ffe39a' : '#ffffff'; g.fill(); g.restore(); }
    g.globalAlpha = 1;
  }
  function galStream(g, t, front) { // sao nhỏ xoắn quanh ống, có vệt
    const n = 22; for (let i = 0; i < n; i++) { const f0 = (t / 6800 + i / n) % 1;
      for (let j = 4; j >= 0; j--) { const f = f0 - j * .012; if (f < 0) continue; const x = 1690 - f * 1660, a = f * TAU * 4 + i * 2.3, z = Math.cos(a); if ((z >= 0) !== front) continue;
        const tp = taper(x), y = Math.sin(a) * 52 * tp, fade = Math.min(1, f * 6, (1 - f) * 5), r = (j ? 3 - j * .4 : 6) * (1 + .3 * z) * tp;
        g.globalAlpha = fade * (j ? .35 : 1) * (front ? 1 : .55);
        if (j) { g.fillStyle = GAL[2 + (i % 4)]; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } else { glow(g, x, y, r * 2.2, 'rgba(220,90,230,.6)', 'rgba(90,60,255,0)'); star(g, x, y, r * 1.3, 5, .42); g.fillStyle = i % 2 ? '#ffd76a' : '#ffe9ff'; g.fill(); } } }
    g.globalAlpha = 1;
  }
  function fxCosmic(layer) { return (g, s, t, sc, K, o) => { GL = GL_GAL; try { fxCosmicBody(layer, g, s, t, sc, K, o); } finally { GL = GL_PINK; } }; }
  function fxCosmicBody(layer, g, s, t, sc, K, o) {
    const pw = .65, eq = o && o.equipT != null ? Math.min(1, o.equipT / 1600) : 1;
    const O = { cx: 1000, ax: 720, r: 170, turns: 2, period: 11000, flyFrac: 1, perchX: 1220, perchY: 96 };
    { const m = g.getTransform(); O.perchY = (m.d >= 0 ? 1 : -1) * 96; }
    const cat = catState(t + 4000, 1, O), prev = catState(t + 3960, 1, O);
    if (eq < 1) { cat.x = 1900 + (cat.x - 1900) * eq; cat.y *= eq; }
    const P = pool(K), dt = Math.min(50, t - (P.last || t)) / 16.67;
    if (layer === 'back') {
      const m = g.getTransform(), k = Math.hypot(m.a, m.b) || 1, cvx = cat.x - prev.x, cvy = cat.y - prev.y, vx = (m.a * cvx + m.c * cvy) / k, vy = (m.b * cvx + m.d * cvy) / k;
      const want = cat.pose === 'sit' ? (P.dir || -1) : (vx > .3 ? 1 : vx < -.3 ? -1 : (P.dir || -1)); P.dir = P.dir == null ? want : P.dir + (want - P.dir) * Math.min(1, .07 * dt);
      const wb = cat.pose === 'sit' ? 0 : Math.max(-.45, Math.min(.45, vy * .05)) * Math.sign(P.dir || 1); P.bank = P.bank == null ? wb : P.bank + (wb - P.bank) * Math.min(1, .08 * dt);
    }
    const dir = Math.sign(P.dir || -1) * Math.max(.18, Math.abs(P.dir || 1)), bank = P.bank || 0, cs = 3.3 * (1 + .2 * cat.z);
    if (layer === 'back') {
      P.last = t;
      tubeGlow(g, t); plume(g, t, false);
      g.save(); g.globalCompositeOperation = 'lighter'; galStream(g, t, false); g.restore();
      return;
    }
    energyShaft(g, t); plume(g, t, true);
    g.save(); g.globalCompositeOperation = 'lighter';
    galStream(g, t, true); starDust(g, t);
    g.globalAlpha = 1; g.restore();
  }

  const CUES = [
    { id: 'lm-pink', name: 'Meow Meow', en: 'Angel Cat · Pink Fantasy', tier: 4, limited: true, st: { f: 9, a: 9, s: 9 }, color: '#ff6fb0', sprite: spritePink, back: fxPink('back'), front: fxPink('front') },
    { id: 'lm-cosmic', name: 'Dòng Chảy Thời Gian', en: 'Galaxy · Time Flow', tier: 4, limited: true, st: { f: 9, a: 9, s: 9 }, color: '#ffd34a', sprite: spriteCosmic, back: fxCosmic('back'), front: fxCosmic('front') },
  ];
  const SPR = new Map();
  const sprite = (s) => { let c = SPR.get(s.id); if (!c) { c = s.sprite(); SPR.set(s.id, c); } return c; };
  // vẽ: lớp sau -> thân cơ -> lớp trước. o: { power 0..1, equipT ms từ lúc trang bị }
  const THUMB = {};
  function thumb(s) { if (s.id !== 'lm-cosmic') return sprite(s); if (THUMB[s.id]) return THUMB[s.id]; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.translate(0, CY); GL = GL_GAL; try { energyShaft(g, 1234); } finally { GL = GL_PINK; } return (THUMB[s.id] = c); }
  function draw(g, s, t, x, y, sc, o) {
    const K = s.id + '|' + Math.round(x) + '|' + Math.round(y);
    g.save(); g.translate(x, y + CY * sc); g.scale(sc, sc); s.back(g, s, t, sc, K, o); g.restore();
    g.drawImage(sprite(s), x, y, W * sc, H * sc);
    g.save(); g.translate(x, y + CY * sc); g.scale(sc, sc); s.front(g, s, t, sc, K, o); g.restore();
  }
  // hiệu ứng lúc đánh vẽ riêng trên bàn (vì cơ ẩn đi khi bi đang lăn); x,y: điểm đánh; sc: tỉ lệ cơ
  function strike(id, g, x, y, age, sc) { return; /* đã bỏ theo yêu cầu */ if (age > 1600) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(-10, 0); strikeFx(g, age, false); g.restore(); }
  window.BTLimited = { CUES, sprite, thumb, draw, pocket, strike };
})();
