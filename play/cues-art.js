// Cơ trong hòm: vẽ cơ theo khuôn cây cơ trong game (1920x64, đầu cơ bên trái) + hiệu ứng động. © Nguyen Khang MEDIA
// + hiệu ứng chuyển động cho cơ Sử thi / Siêu VIP. © Nguyen Khang MEDIA
(function () {
  const W = 1920, H = 64, CY = 32, TAILX = 1000; // kiểu 2: đuôi cơ tan dần từ TAILX
  // độ dày thân cơ theo vị trí (vuốt nhỏ dần về đầu cơ)
  const half = (x) => x < 920 ? 7.5 + (x / 920) * 6 : x < 1400 ? 13.5 + ((x - 920) / 480) * 3 : 16.5 + ((x - 1400) / 520) * 3.5;
  function silhouette(g) { g.beginPath(); g.moveTo(4, CY - half(4)); for (let x = 4; x <= W - 2; x += 16) g.lineTo(x, CY - half(x)); g.lineTo(W - 2, CY - half(W - 2)); g.quadraticCurveTo(W + 2, CY, W - 2, CY + half(W - 2)); for (let x = W - 2; x >= 4; x -= 16) g.lineTo(x, CY + half(x)); g.lineTo(4, CY + half(4)); g.quadraticCurveTo(0, CY, 4, CY - half(4)); g.closePath(); }
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  function lin(g, x0, x1, stops) { const gr = g.createLinearGradient(x0, 0, x1, 0); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
  function vgrad(g, c1, c2) { const gr = g.createLinearGradient(0, CY - 20, 0, CY + 20); gr.addColorStop(0, c1); gr.addColorStop(1, c2); return gr; }

  // ---- hoạ tiết phần báng (forearm 950..1400) và ống bọc (1750..1900) theo chủ đề ----
  const PAT = {
    fire(g, s, R) { // lưỡi lửa uốn lượn chĩa về đầu cơ
      const n = s.tier >= 3 ? 7 : s.tier >= 1 ? 5 : 4;
      for (let i = 0; i < n; i++) { const y = CY + (i - (n - 1) / 2) * (26 / n), len = 220 + R() * 200;
        const gr = lin(g, 1400, 1400 - len, [[0, s.a2], [.5, s.a1], [1, 'rgba(255,80,0,0)']]); g.fillStyle = gr; g.beginPath(); g.moveTo(1400, y - 4);
        g.bezierCurveTo(1300, y - 10, 1250, y + 6, 1400 - len, y + (R() - .5) * 8); g.bezierCurveTo(1260, y + 10, 1320, y + 2, 1400, y + 4); g.fill(); }
    },
    ice(g, s, R) { // mảnh pha lê nhọn + bông tuyết
      const n = s.tier >= 3 ? 9 : 6; for (let i = 0; i < n; i++) { const x = 980 + i * (400 / n), up = i % 2 ? -1 : 1, h = 10 + R() * 8;
        g.fillStyle = lin(g, x, x + 40, [[0, s.a2], [1, s.a1]]); g.beginPath(); g.moveTo(x, CY + up * 14); g.lineTo(x + 18 + R() * 20, CY - up * (h - 14)); g.lineTo(x + 36, CY + up * 14); g.fill(); }
      if (s.tier >= 1) { g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; [1080, 1250].forEach((x) => { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * 9, CY - Math.sin(a) * 9); g.lineTo(x + Math.cos(a) * 9, CY + Math.sin(a) * 9); g.stroke(); } }); }
    },
    bolt(g, s, R) { // tia sét gấp khúc phát sáng
      const n = s.tier >= 3 ? 3 : 2; g.lineJoin = 'miter';
      for (let k = 0; k < n; k++) { g.strokeStyle = k ? s.a1 : s.a2; g.lineWidth = k ? 2 : 3.2; g.shadowColor = s.a1; g.shadowBlur = 8; g.beginPath(); let x = 960, y = CY + (k - 1) * 7; g.moveTo(x, y);
        while (x < 1390) { x += 22 + R() * 26; y = CY + (k - 1) * 7 + (R() - .5) * 18; g.lineTo(x, y); } g.stroke(); } g.shadowBlur = 0;
    },
    star(g, s, R) { // tinh vân + sao + chòm sao
      const gr = g.createRadialGradient(1170, CY, 4, 1170, CY, 200); gr.addColorStop(0, s.a2); gr.addColorStop(.5, s.a1); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.globalAlpha = .75; g.fillRect(950, 0, 450, H); g.globalAlpha = 1;
      const pts = []; for (let i = 0; i < (s.tier >= 2 ? 26 : 14); i++) { const x = 960 + R() * 430, y = CY + (R() - .5) * 26, r = R() < .2 ? 2.2 : 1.1; pts.push([x, y]); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      if (s.tier >= 1) { g.strokeStyle = 'rgba(220,210,255,.6)'; g.lineWidth = .8; g.beginPath(); pts.slice(0, 6).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
    },
    gold(g, s, R) { // mũi nhọn cổ điển + đá quý khảm
      const n = 4; for (let i = 0; i < n; i++) { const y = CY + (i % 2 ? 1 : -1) * (i < 2 ? 4 : 9); g.fillStyle = lin(g, 1400, 1020, [[0, s.a2], [.6, s.a1], [1, s.a1]]); g.beginPath(); g.moveTo(1400, y - 6); g.lineTo(1020 + i * 30, y); g.lineTo(1400, y + 6); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1; g.stroke(); }
      if (s.tier >= 1) ['#ff2e55', '#2bd67b', '#57d4ff'].forEach((c, i) => { const x = 1100 + i * 90; g.fillStyle = c; g.beginPath(); g.moveTo(x, CY - 6); g.lineTo(x + 6, CY); g.lineTo(x, CY + 6); g.lineTo(x - 6, CY); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1; g.stroke(); });
    },
  };

  // vẽ ảnh tĩnh của cây cơ (giống ảnh cơ trong game), cache lại
  const CACHE = new Map();
  function sprite(s) {
    if (s.lim) return (window.BTLimited.thumb || window.BTLimited.sprite)(s.lim);
    const key = s.id; if (CACHE.has(key)) return CACHE.get(key);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), R = rnd(s.seed || 7);
    g.save(); silhouette(g); g.clip();
    // thân cơ (shaft)
    g.fillStyle = s.shaft === 'wood' ? lin(g, 0, 920, [[0, '#efe2c2'], [1, '#d9c091']]) : s.shaft === 'carbon' ? '#1b1d22' : lin(g, 0, 920, [[0, s.shaftC2 || s.base], [1, s.shaftC || s.base]]);
    g.fillRect(0, 0, 930, H);
    if (s.shaft === 'carbon') { g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2; for (let x = -40; x < 930; x += 7) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 40, H); g.stroke(); } }
    if (s.tier >= 3) { g.fillStyle = lin(g, 200, 920, [[0, 'rgba(0,0,0,0)'], [1, s.a1]]); g.globalAlpha = .35; g.fillRect(200, 0, 730, H); g.globalAlpha = 1; } // Siêu VIP: thân cơ ánh màu chủ đề
    // đầu cơ: da xanh + đai trắng (ferrule)
    g.fillStyle = '#3d7fd6'; g.fillRect(0, 0, 18, H); g.fillStyle = '#f4f1e8'; g.fillRect(18, 0, 26, H);
    // khớp nối (joint) và vòng kim loại
    g.fillStyle = lin(g, 915, 955, [[0, '#c9ced8'], [.5, '#ffffff'], [1, '#8a919e']]); g.fillRect(915, 0, 40, H);
    g.fillStyle = s.ring; g.fillRect(940, 0, 10, H);
    // báng (forearm)
    g.fillStyle = vgrad(g, s.base, s.base2 || s.base); g.fillRect(950, 0, 455, H);
    PAT[s.theme](g, s, R);
    g.fillStyle = s.ring; g.fillRect(1400, 0, 14, H); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(1403, 0, 2, H);
    // tay cầm quấn chỉ (wrap)
    g.fillStyle = s.wrap; g.fillRect(1414, 0, 340, H); g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 1; for (let x = 1414; x < 1754; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 3, H); g.stroke(); }
    g.fillStyle = s.ring; g.fillRect(1754, 0, 8, H);
    // đuôi cơ (butt sleeve) + khảm
    g.fillStyle = vgrad(g, s.butt || s.base, s.base2 || s.base); g.fillRect(1762, 0, 140, H);
    g.fillStyle = s.a1; for (let i = 0; i < 3; i++) { const x = 1790 + i * 36; g.beginPath(); g.moveTo(x, CY - 7); g.lineTo(x + 7, CY); g.lineTo(x, CY + 7); g.lineTo(x - 7, CY); g.fill(); }
    g.fillStyle = '#0d0d0f'; g.fillRect(1900, 0, 20, H);
    // đổ khối tròn (sáng trên, tối dưới) như cơ thật
    const sh = g.createLinearGradient(0, CY - 20, 0, CY + 20); sh.addColorStop(0, 'rgba(255,255,255,.0)'); sh.addColorStop(.28, 'rgba(255,255,255,.42)'); sh.addColorStop(.42, 'rgba(255,255,255,.05)'); sh.addColorStop(.75, 'rgba(0,0,0,.25)'); sh.addColorStop(1, 'rgba(0,0,0,.6)');
    g.fillStyle = sh; g.fillRect(0, 0, W, H);
    g.restore();
    if (s.vip === 1) { // Siêu VIP kiểu 2: bỏ đuôi cơ, thay bằng dải sao chổi (tan dần, không cắt phẳng)
      g.save(); g.globalCompositeOperation = 'destination-out'; const fo = g.createLinearGradient(TAILX - 40, 0, TAILX + 40, 0); fo.addColorStop(0, 'rgba(0,0,0,0)'); fo.addColorStop(1, 'rgba(0,0,0,1)');
      g.fillStyle = fo; g.fillRect(TAILX - 40, 0, 80, H); g.fillStyle = '#000'; g.fillRect(TAILX + 40, 0, W, H); g.restore(); }
    CACHE.set(key, c); return c;
  }

  // ---- hiệu ứng động (vẽ chồng lên cơ) ----
  const parts = new Map();
  function effects(g, s, t, x0, y0, sc) {
    if (s.lim) return;
    if (s.tier < 2) return;
    const L = W * sc, cy = y0 + CY * sc;
    // Sử thi + Siêu VIP: vệt sáng chạy dọc thân cơ
    const p = ((t / (s.tier >= 3 ? 1600 : 2400)) % 1) * (L + 300) - 150;
    g.save(); g.beginPath(); g.rect(x0, y0, L, H * sc); g.clip(); g.globalCompositeOperation = 'lighter';
    const gr = g.createLinearGradient(x0 + p - 80, 0, x0 + p + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, s.glow + 'cc'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(x0 + p - 80, y0 + (CY - 16) * sc, 160, 32 * sc); g.restore();
    if (s.tier === 2) { // Sử thi (hơi xịn): viền sáng phập phồng + vài đốm sáng
      const m = M(x0, y0, sc); const eg = (() => { const [ax] = m(950, 0), [bx2] = m(1900, 0); const gr = g.createLinearGradient(ax, 0, bx2, 0); gr.addColorStop(0, s.glow + '00'); gr.addColorStop(.2, s.glow + '88'); gr.addColorStop(.8, s.glow + '88'); gr.addColorStop(1, s.glow + '00'); return gr; })(); glowLine(g, [m(950, -15), m(1900, -19)], eg, 2 * Math.max(sc * 4, .8), 8 + Math.sin(t / 260) * 5); glowLine(g, [m(950, 15), m(1900, 19)], eg, 2 * Math.max(sc * 4, .8), 8 + Math.sin(t / 260) * 5);
      const P = emit(s.id + 'p' + x0 + y0, 14, () => { const [px, py] = m(960 + Math.random() * 940, (Math.random() - .5) * 30); return { x: px, y: py, vx: 0, vy: -.25, r: 1.2 + Math.random(), life: 1, dl: .015 }; }); stepParts(g, P, s.glow, s.a2, PSHAPE[s.theme]); return; }
    if (s.tier < 3) return;
    vipFx(g, s, t, x0, y0, sc);
  }
  // ===== 5 kiểu hiệu ứng Siêu VIP (dùng màu theo chủ đề) =====
  const M = (x0, y0, sc) => (x, y) => [x0 + x * sc, y0 + (CY + y) * sc];
  function glowLine(g, pts, col, w) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); const lw = w; g.lineWidth = lw * 3; g.globalAlpha = .2; g.stroke(); g.lineWidth = lw; g.globalAlpha = 1; g.stroke(); g.restore(); }
  function emit(key, max, mk) { let P = parts.get(key); if (!P) { P = []; parts.set(key, P); } if (P.length < max) P.push(mk()); return P; }
  function stepParts(g, P, col, col2, shape) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) { const q = P[i]; q.x += q.vx; q.y += q.vy; q.vy += q.ay || 0; q.life -= q.dl || .02; if (q.life <= 0) { P.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, q.life * 1.6); g.fillStyle = q.life > .55 ? col2 : col;
      if (shape === 'star') { const k = q.r * 2.4; g.beginPath(); g.moveTo(q.x, q.y - k); g.lineTo(q.x + k * .28, q.y); g.lineTo(q.x, q.y + k); g.lineTo(q.x - k * .28, q.y); g.fill(); g.beginPath(); g.moveTo(q.x - k, q.y); g.lineTo(q.x, q.y + k * .28); g.lineTo(q.x + k, q.y); g.lineTo(q.x, q.y - k * .28); g.fill(); }
      else { g.beginPath(); g.arc(q.x, q.y, q.r * (shape === 'ember' ? q.life : 1), 0, 7); g.fill(); } }
    g.restore();
  }
  const PSHAPE = { fire: 'ember', ice: 'dot', bolt: 'dot', star: 'star', gold: 'star' };
  const VIPFX = [
    // 1. Hai dải năng lượng xoắn quanh thân cơ
    (g, s, t, x0, y0, sc) => { const m = M(x0, y0, sc);
      for (let k = 0; k < 2; k++) { const pts = []; for (let x = 120; x <= 1900; x += 20) { const ph = x / 150 - t / 260 + k * Math.PI; pts.push(m(x, Math.sin(ph) * (24 + x / 120))); }
        glowLine(g, pts, k ? s.a2 : s.glow, 3.2 * Math.max(sc * 4, .8), 14); }
      const P = emit(s.id + 'a' + x0 + y0, 50, () => { const x = 200 + Math.random() * 1700; const [px, py] = m(x, Math.sin(x / 150 - t / 260) * (24 + x / 120)); return { x: px, y: py, vx: 0, vy: -.3 - Math.random() * .5, r: 1.4 + Math.random() * 1.6, life: 1, dl: .02 }; });
      stepParts(g, P, s.glow, s.a2, PSHAPE[s.theme]); },
    // 2. Đuôi sao chổi bùng ra sau đuôi cơ
    (g, s, t, x0, y0, sc) => { const m = M(x0, y0, sc);
      for (let k = 0; k < 5; k++) { const pts = []; for (let x = 1300; x <= 2600; x += 26) { const f = (x - 1300) / 1300; pts.push(m(x, Math.sin(x / 90 - t / 180 + k * 1.3) * f * 70 + (k - 2) * f * 26)); }
        glowLine(g, pts, k % 2 ? s.a2 : s.glow, (5 - k * .7) * Math.max(sc * 4, .8), 18); }
      const P = emit(s.id + 'b' + x0 + y0, 70, () => { const [px, py] = m(1750 + Math.random() * 200, (Math.random() - .5) * 30); return { x: px, y: py, vx: 1 + Math.random() * 2.4, vy: (Math.random() - .5) * 1.2, r: 1.5 + Math.random() * 2.2, life: 1, dl: .022 }; });
      stepParts(g, P, s.glow, s.a2, PSHAPE[s.theme]); },
    // 3. Hào quang bốc lên dọc cả cây cơ
    (g, s, t, x0, y0, sc) => { const m = M(x0, y0, sc);
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let x = 160; x <= 1900; x += 46) { const h = 26 + (Math.sin(x * .7 + t / 140) * .5 + .5) * (30 + x / 60); const [bx, by] = m(x, -10); const [tx, ty] = m(x + Math.sin(t / 200 + x) * 10, -10 - h);
        const gr = g.createLinearGradient(bx, by, tx, ty); gr.addColorStop(0, s.glow + 'dd'); gr.addColorStop(.6, s.a2 + '66'); gr.addColorStop(1, s.a2 + '00'); g.fillStyle = gr;
        g.beginPath(); g.moveTo(bx - 22 * sc, by); g.quadraticCurveTo(bx - 10 * sc, (by + ty) / 2, tx, ty); g.quadraticCurveTo(bx + 10 * sc, (by + ty) / 2, bx + 22 * sc, by); g.fill(); }
      g.restore();
      const P = emit(s.id + 'c' + x0 + y0, 60, () => { const [px, py] = m(200 + Math.random() * 1700, -20); return { x: px, y: py, vx: (Math.random() - .5) * .3, vy: -.6 - Math.random() * .9, r: 1.2 + Math.random() * 2, life: 1, dl: .018 }; });
      stepParts(g, P, s.glow, s.a2, PSHAPE[s.theme]); },
    // 4. Ba quả cầu năng lượng bay vòng quanh cơ, để lại vệt
    (g, s, t, x0, y0, sc) => { const m = M(x0, y0, sc);
      for (let k = 0; k < 3; k++) { const pts = []; let head;
        for (let j = 0; j < 22; j++) { const tt = t / 520 - j * .035 + k * 2.09, x = 1100 + Math.sin(tt * .7 + k) * 700, y = Math.sin(tt * 3) * 40; const p = m(x, y); pts.push(p); if (!j) head = [p, Math.cos(tt * 3)]; }
        glowLine(g, pts, k === 1 ? s.a2 : s.glow, 4 * Math.max(sc * 4, .8), 16);
        const [[hx, hy], z] = head; g.save(); g.globalCompositeOperation = 'lighter'; const r = (7 + z * 3) * Math.max(sc * 4, .8); const gr = g.createRadialGradient(hx, hy, 0, hx, hy, r * 2.4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, s.a2); gr.addColorStop(1, s.glow + '00'); g.fillStyle = gr; g.beginPath(); g.arc(hx, hy, r * 2.4, 0, 7); g.fill(); g.restore(); } },
    // 5. Linh thú có cánh bay dọc theo cây cơ, kéo theo dải đuôi dài
    (g, s, t, x0, y0, sc) => { const m = M(x0, y0, sc);
      const bx = 520 + Math.sin(t / 900) * 120, by = -46 + Math.sin(t / 420) * 10, flap = Math.sin(t / 110);
      // dải đuôi uốn lượn từ linh thú về phía đuôi cơ
      for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 60; i++) { const f = i / 60, x = bx + f * 1400, y = by + f * 46 + Math.sin(f * 9 - t / 160 + k) * (10 + f * 34) + (k - 1) * f * 14; pts.push(m(x, y)); } glowLine(g, pts, k === 1 ? s.a2 : s.glow, (4.2 - k) * Math.max(sc * 4, .8), 20); }
      // thân + cánh
      g.save(); g.globalCompositeOperation = 'lighter'; const [cx, cy] = m(bx, by), u = sc * 5.2;
      for (const side of [-1, 1]) { g.fillStyle = s.glow + 'cc'; g.shadowColor = s.glow; g.shadowBlur = 18; g.beginPath(); g.moveTo(cx, cy);
        g.bezierCurveTo(cx + 18 * u, cy + side * (10 + flap * 26) * u, cx + 52 * u, cy + side * (34 + flap * 30) * u, cx + 70 * u, cy + side * (22 + flap * 40) * u);
        g.bezierCurveTo(cx + 44 * u, cy + side * (14 + flap * 12) * u, cx + 30 * u, cy + side * 6 * u, cx + 14 * u, cy); g.fill();
        g.strokeStyle = s.a2; g.lineWidth = 1.5 * u; g.stroke();
        for (let f = 0; f < 4; f++) { const fx = cx + (26 + f * 11) * u, fy = cy + side * (14 + f * 4 + flap * (14 + f * 7)) * u; g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + 10 * u, fy + side * 10 * u, fx + 18 * u, fy + side * (16 + f * 3) * u); g.lineWidth = 2 * u; g.strokeStyle = f % 2 ? s.glow : s.a2; g.stroke(); } }
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, 16 * u); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.4, s.a2); gr.addColorStop(1, s.glow + '00'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 16 * u, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(cx - 14 * u, cy - 2 * u); g.lineTo(cx - 4 * u, cy - 5 * u); g.lineTo(cx - 4 * u, cy + 1 * u); g.fill(); g.restore();
      const P = emit(s.id + 'e' + x0 + y0, 60, () => ({ x: cx + (Math.random() * 40) * u, y: cy + (Math.random() - .5) * 20 * u, vx: .8 + Math.random() * 1.6, vy: (Math.random() - .3) * .8, r: 1.3 + Math.random() * 2, life: 1, dl: .02 }));
      stepParts(g, P, s.glow, s.a2, PSHAPE[s.theme]); },
  ];
  function __unused() {
  }
  // ===== 25 hiệu ứng Siêu VIP: 5 kiểu gốc, mỗi hòm biến tấu riêng =====
  // toạ độ theo cây cơ: trục y = 0, x từ 0 (đầu) đến 1920 (đuôi)
  const ST = new Map(), R2 = Math.random;
  const st = (k, f) => { let v = ST.get(k); if (!v) { v = f(); ST.set(k, v); } return v; };
  function GL() {}
  // nét vẽ tan dần ở 2 đầu (thay vì cắt phẳng): gradient theo trục x của cây cơ
  function fadeX(g, col, xa, xb, fa, fb) { const gr = g.createLinearGradient(xa, 0, xb, 0); const c0 = col.length === 7 ? col + '00' : 'rgba(0,0,0,0)';
    gr.addColorStop(0, c0); gr.addColorStop(Math.min(.45, fa == null ? .12 : fa), col); gr.addColorStop(Math.max(.55, 1 - (fb == null ? .18 : fb)), col); gr.addColorStop(1, c0); return gr; }
  const taper = (x, a, b, k) => Math.max(0, Math.min(1, (x - a) / k, (b - x) / k)); // không dùng shadowBlur (rất nặng); phát sáng bằng nét đôi bên dưới
  function GLOW(g) { const lw = g.lineWidth, a = g.globalAlpha; g.lineWidth = lw * 3.2; g.globalAlpha = a * .18; g.stroke(); g.lineWidth = lw * 1.8; g.globalAlpha = a * .35; g.stroke(); g.lineWidth = lw; g.globalAlpha = a; g.stroke(); }
  function poly(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); }
  function star4(g, x, y, k) { g.beginPath(); g.moveTo(x, y - k); g.lineTo(x + k * .25, y - k * .25); g.lineTo(x + k, y); g.lineTo(x + k * .25, y + k * .25); g.lineTo(x, y + k); g.lineTo(x - k * .25, y + k * .25); g.lineTo(x - k, y); g.lineTo(x - k * .25, y - k * .25); g.closePath(); g.fill(); }
  function flake(g, r, w) { g.lineWidth = w; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(-Math.cos(a) * r, -Math.sin(a) * r); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.stroke(); } }
  // hạt bay theo kiểu chủ đề
  function particles(g, S, sc, s, kind) {
    for (let i = S.length - 1; i >= 0; i--) { const q = S[i]; q.x += q.vx * KK; q.y += q.vy * KK; q.vy += (q.ay || 0) * KK; q.l -= (q.dl || .02) * KK; if (q.l <= 0) { S.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, q.l * 1.6); const c = q.l > .55 ? s.a2 : s.glow; g.fillStyle = c; g.strokeStyle = c;
      if (kind === 'star') star4(g, q.x, q.y, q.r * 2.6);
      else if (kind === 'flake') { g.save(); g.translate(q.x, q.y); g.rotate(q.l * 4); g.lineWidth = 2.2; flake(g, q.r * 2.4, 2.2); g.restore(); }
      else if (kind === 'spark') { g.lineWidth = 2.4; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * 4, q.y - q.vy * 4); g.stroke(); }
      else if (kind === 'coin') { g.beginPath(); g.ellipse(q.x, q.y, q.r * 1.6 * Math.abs(Math.cos(q.l * 9)) + 1, q.r * 1.6, 0, 0, 7); g.fill(); }
      else { g.beginPath(); g.arc(q.x, q.y, q.r * (kind === 'ember' ? q.l : 1), 0, 7); g.fill(); } }
    g.globalAlpha = 1;
  }
  let KK = 1; // hệ số thời gian của khung hình này (1 = 60 khung/giây)
  const add = (S, max, mk) => { let n = Math.floor(KK * .999 + R2() * KK); while (n-- > 0 && S.length < max) S.push(mk()); };
  // ---- kiểu 1: dải xoắn quanh thân cơ ----
  function ribbon(o) { return (g, s, t, sc, K) => {
    for (let k = 0; k < o.n; k++) { const pts = []; for (let x = 120; x <= 1900; x += 14) { const ph = x / o.f - t / o.sp + k * (6.283 / o.n); let y = Math.sin(ph) * (o.amp + x / 50); if (o.zig) y += (R2() - .5) * 9; pts.push([x, y]); }
      GL(g, s.glow, 14, sc); g.strokeStyle = fadeX(g, k % 2 ? s.a2 : s.glow, 120, 1900, .1, .14); g.lineWidth = o.w; g.lineCap = 'round';
      if (o.dots) { g.fillStyle = k % 2 ? s.a2 : s.glow; pts.forEach(([x, y], i) => { if (i % 3 === 0) { g.globalAlpha = taper(x, 120, 1900, 220); if (o.dots === 'star') star4(g, x, y, 7); else { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } } }); g.globalAlpha = 1; }
      else { poly(g, pts); GLOW(g); if (o.core) { g.strokeStyle = fadeX(g, '#ffffff', 120, 1900, .1, .14); g.lineWidth = o.w * .35; g.stroke(); } } }
    const S = st(K, () => []); add(S, 50, () => { const x = 200 + R2() * 1700; return { x, y: Math.sin(x / o.f - t / o.sp) * (o.amp + x / 50), vx: 0, vy: -.6 - R2() * .9, r: 3 + R2() * 3, l: 1, dl: .02 }; });
    particles(g, S, sc, s, o.p); }; }
  // ---- kiểu 2: đuôi sao chổi bùng ra sau đuôi cơ ----
  // ---- kiểu 2: nửa sau cây cơ là năng lượng (thay đuôi cơ thật), đúng hình dáng báng cơ ----
  function tail(o) { return (g, s, t, sc, K) => {
    const X0 = TAILX - 30, X1 = W - 6, fl = .82 + .18 * Math.sin(t / 95);
    g.save(); g.globalCompositeOperation = 'lighter';
    // thân năng lượng
    g.beginPath(); for (let x = X0; x <= X1; x += 24) g.lineTo(x, -half(x) * fl - Math.sin(x / 55 - t / 70) * 2.5);
    for (let x = X1; x >= X0; x -= 24) g.lineTo(x, half(x) * fl + Math.sin(x / 65 - t / 85) * 2.5); g.closePath();
    g.globalAlpha = .38; g.fillStyle = fadeX(g, s.a2, X0, X1 + 20, .12, .06); GL(g, s.glow, 22, sc); g.fill(); g.globalAlpha = 1;
    // các dải năng lượng chạy trong thân, ra tới đuôi
    for (let k = 0; k < o.n; k++) { const pts = []; for (let x = X0; x <= X1; x += 18) { let y = Math.sin(x / (o.f * .55) - t / 110 + k * 2.2) * half(x) * .78; if (o.zig) y += (R2() - .5) * 8; pts.push([x, y]); }
      GL(g, s.glow, 14, sc); g.globalAlpha = .75; g.strokeStyle = fadeX(g, k % 2 ? s.a2 : s.glow, X0, X1, .12, .08); g.lineWidth = Math.max(2.5, o.w * .4 - k); g.lineCap = 'round'; poly(g, pts); GLOW(g); g.globalAlpha = 1; }
    // lõi sáng + đầu đuôi rực sáng
    g.strokeStyle = fadeX(g, '#ffffff', X0, X1, .1, .05); g.lineWidth = 2; g.globalAlpha = .45; g.beginPath(); g.moveTo(X0, 0); g.lineTo(X1, 0); g.stroke(); g.globalAlpha = 1;
    const r = 34 + 10 * Math.sin(t / 120), rg = g.createRadialGradient(X1, 0, 0, X1, 0, r); rg.addColorStop(0, '#ffffff'); rg.addColorStop(.35, s.glow + 'cc'); rg.addColorStop(1, s.glow + '00'); g.fillStyle = rg; g.beginPath(); g.arc(X1, 0, r, 0, 7); g.fill();
    g.restore();
    const S = st(K, () => []); for (let i = 0; i < 2; i++) add(S, 70, () => { const x = X0 + R2() * (X1 - X0); return { x, y: (R2() - .5) * half(x) * 1.6, vx: 1.5 + R2() * 4, vy: (R2() - .5) * 1.2, r: 2.5 + R2() * 3.5, l: 1, dl: .025 }; });
    particles(g, S, sc, s, o.p); }; }
  // ---- kiểu 3: hào quang bốc lên dọc cây cơ ----
  function aura(o) { return (g, s, t, sc, K) => {
    for (let x = 160; x <= 1900; x += o.step) { const tp = taper(x, 120, 1940, 300); if (tp <= 0) continue; const h = (60 + (Math.sin(x * .7 + t / 140) * .5 + .5) * (70 + x / 25)) * o.h * (.25 + .75 * tp), sw = Math.sin(t / 200 + x) * 24; g.globalAlpha = .35 + .65 * tp;
      const gr = g.createLinearGradient(x, -10, x + sw, -10 - h); gr.addColorStop(0, s.glow + 'ee'); gr.addColorStop(.6, s.a2 + '77'); gr.addColorStop(1, s.a2 + '00'); g.fillStyle = gr; GL(g, s.glow, 8, sc);
      if (o.shape === 'shard') { g.beginPath(); g.moveTo(x - 18, -10); g.lineTo(x + sw * .3, -10 - h); g.lineTo(x + 18, -10); g.fill(); }
      else if (o.shape === 'ray') { g.beginPath(); g.moveTo(x - 6, -10); g.lineTo(x - 26 + sw, -10 - h * 1.2); g.lineTo(x + 26 + sw, -10 - h * 1.2); g.lineTo(x + 6, -10); g.fill(); }
      else if (o.shape === 'spark') { if (R2() < .5) { g.strokeStyle = gr; g.lineWidth = 4; g.beginPath(); let y = -10; g.moveTo(x, y); for (let j = 0; j < 5; j++) { y -= h / 5; g.lineTo(x + (R2() - .5) * 30, y); } g.stroke(); } }
      else if (o.shape === 'cloud') { const r = h * .45; const cg = g.createRadialGradient(x + sw, -10 - r, 0, x + sw, -10 - r, r); cg.addColorStop(0, s.a2 + '88'); cg.addColorStop(1, s.glow + '00'); g.fillStyle = cg; g.beginPath(); g.arc(x + sw, -10 - r, r, 0, 7); g.fill(); }
      else { g.beginPath(); g.moveTo(x - 22, -10); g.quadraticCurveTo(x - 10, -10 - h / 2, x + sw, -10 - h); g.quadraticCurveTo(x + 10, -10 - h / 2, x + 22, -10); g.fill(); } }
    g.globalAlpha = 1;
    const S = st(K, () => []); add(S, 60, () => ({ x: 200 + R2() * 1700, y: -20, vx: (R2() - .5) * .6, vy: -1.6 - R2() * 2.2, r: 3 + R2() * 3, l: 1, dl: .018 }));
    particles(g, S, sc, s, o.p); }; }
  // ---- kiểu 4: cầu năng lượng bay vòng quanh cơ, để lại vệt ----
  function orbs(o) { return (g, s, t, sc, K) => {
    const heads = [];
    for (let k = 0; k < o.n; k++) { const pts = []; for (let j = 0; j < 24; j++) { const tt = t / o.sp - j * .035 + k * (6.283 / o.n), x = 1100 + Math.sin(tt * .7 + k) * 720, y = Math.sin(tt * 3) * o.r; pts.push([x, y]); if (!j) heads.push([x, y, Math.cos(tt * 3), k]); }
      GL(g, s.glow, 16, sc); g.strokeStyle = k % 2 ? s.a2 : s.glow; g.lineCap = 'round';
      for (let j = 1; j < pts.length; j++) { const f = 1 - j / pts.length; g.globalAlpha = Math.min(1, f * 1.4); g.lineWidth = 5 + 11 * f; g.beginPath(); g.moveTo(pts[j - 1][0], pts[j - 1][1]); g.lineTo(pts[j][0], pts[j][1]); g.stroke(); }
      g.globalAlpha = 1; }
    if (o.link && heads.length > 1) { g.strokeStyle = '#ffffff'; g.lineWidth = 3; for (let i = 0; i < heads.length - 1; i++) { const [a, b] = [heads[i], heads[i + 1]]; g.beginPath(); g.moveTo(a[0], a[1]); for (let j = 1; j < 8; j++) g.lineTo(a[0] + (b[0] - a[0]) * j / 8 + (R2() - .5) * 20, a[1] + (b[1] - a[1]) * j / 8 + (R2() - .5) * 20); g.lineTo(b[0], b[1]); g.stroke(); } }
    heads.forEach(([x, y, z, k]) => { const r = 26 + z * 9;
      if (o.head === 'flake') { g.save(); g.translate(x, y); g.rotate(t / 500 + k); g.strokeStyle = '#fff'; flake(g, r, 6); g.restore(); }
      else if (o.head === 'planet') { const gr = g.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(.4, s.a2); gr.addColorStop(1, s.glow); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = s.a2; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, r * 1.9, r * .45, -.35, 0, 7); g.stroke(); }
      else if (o.head === 'gem') { g.fillStyle = ['#ff2e55', '#2bd67b', '#57d4ff', '#ffd34a'][k % 4]; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * .7, y - r * .2); g.lineTo(x, y + r); g.lineTo(x - r * .7, y - r * .2); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); }
      else { const gr = g.createRadialGradient(x, y, 0, x, y, r * 2.4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, s.a2); gr.addColorStop(1, s.glow + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.4, 0, 7); g.fill(); } });
    const S = st(K, () => []); heads.forEach(([x, y]) => add(S, 50, () => ({ x, y, vx: (R2() - .5) * 2, vy: (R2() - .5) * 2, r: 2.5 + R2() * 2, l: 1, dl: .03 }))); particles(g, S, sc, s, o.p); }; }
  // ---- kiểu 5: linh thú có cánh bay dọc cơ, kéo dải đuôi dài ----
  function spirit(o) { return (g, s, t, sc, K) => {
    const bx = 470 + Math.sin(t / 900) * 120, by = -150 + Math.sin(t / 420) * 22, fl = Math.sin(t / 110);
    for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 60; i++) { const f = i / 60; let y = by + f * 150 + Math.sin(f * 9 - t / 160 + k) * (24 + f * 90) + (k - 1) * f * 40; if (o.zig) y += (R2() - .5) * 26 * f; pts.push([bx + f * 1450, y]); }
      GL(g, s.glow, 20, sc); const col = k === 1 ? s.a2 : s.glow; g.strokeStyle = fadeX(g, col, bx, bx + 1450, .02, .4); g.lineWidth = 14 - k * 3; g.lineCap = 'round'; if (o.dots) { g.fillStyle = col; pts.forEach(([x, y], i) => { if (i % 2 === 0) { g.globalAlpha = Math.min(1, (1 - i / 60) * 1.6); star4(g, x, y, 8 - k * 2); } }); g.globalAlpha = 1; } else { poly(g, pts); GLOW(g); } }
    const u = 2.6 * o.size; GL(g, s.glow, 20, sc);
    for (const sd of [-1, 1]) {
      if (o.wing === 'angular' || o.wing === 'jag') { g.fillStyle = s.glow + 'cc'; g.beginPath(); g.moveTo(bx, by); const n = 5; for (let i = 0; i <= n; i++) { const f = i / n; g.lineTo(bx + (14 + f * 60) * u, by + sd * ((10 + f * 28 + fl * (20 + f * 30)) + (o.wing === 'jag' && i % 2 ? 12 : 0)) * u); } g.lineTo(bx + 20 * u, by + sd * 4 * u); g.closePath(); g.fill(); g.strokeStyle = s.a2; g.lineWidth = 4; g.stroke(); }
      else if (o.wing === 'stars') { g.fillStyle = s.a2; for (let i = 0; i < 26; i++) { const f = i / 26, wx = bx + (10 + f * 70) * u, wy = by + sd * (8 + f * 30 + fl * f * 40 + Math.sin(i) * 6) * u; star4(g, wx, wy, (6 - f * 3) * u * .5 + 3); } }
      else { g.fillStyle = s.glow + 'cc'; g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(bx + 18 * u, by + sd * (10 + fl * 26) * u, bx + 52 * u, by + sd * (34 + fl * 30) * u, bx + 70 * u, by + sd * (22 + fl * 40) * u); g.bezierCurveTo(bx + 44 * u, by + sd * (14 + fl * 12) * u, bx + 30 * u, by + sd * 6 * u, bx + 14 * u, by); g.fill(); g.strokeStyle = s.a2; g.lineWidth = 3; g.stroke();
        for (let f = 0; f < 4; f++) { const fx = bx + (26 + f * 11) * u, fy = by + sd * (14 + f * 4 + fl * (14 + f * 7)) * u; g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + 10 * u, fy + sd * 10 * u, fx + 18 * u, fy + sd * (16 + f * 3) * u); g.lineWidth = 5; g.strokeStyle = f % 2 ? s.glow : s.a2; g.stroke(); } } }
    const gr = g.createRadialGradient(bx, by, 0, bx, by, 16 * u); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.4, s.a2); gr.addColorStop(1, s.glow + '00'); g.fillStyle = gr; g.beginPath(); g.arc(bx, by, 16 * u, 0, 7); g.fill();
    if (o.crown) { g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(bx - 10 * u, by - 10 * u); g.lineTo(bx - 12 * u, by - 22 * u); g.lineTo(bx - 5 * u, by - 15 * u); g.lineTo(bx, by - 25 * u); g.lineTo(bx + 5 * u, by - 15 * u); g.lineTo(bx + 12 * u, by - 22 * u); g.lineTo(bx + 10 * u, by - 10 * u); g.fill(); }
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(bx - 14 * u, by - 2 * u); g.lineTo(bx - 4 * u, by - 5 * u); g.lineTo(bx - 4 * u, by + 1 * u); g.fill();
    const S = st(K, () => []); add(S, 60, () => ({ x: bx + R2() * 40 * u, y: by + (R2() - .5) * 20 * u, vx: 2 + R2() * 4, vy: (R2() - .3) * 2, r: 3 + R2() * 3, l: 1, dl: .02 })); particles(g, S, sc, s, o.p); }; }
  const FX = {
    fire: [ribbon({ n: 3, f: 150, sp: 260, amp: 26, w: 12, core: true, p: 'ember' }), tail({ n: 5, len: 1300, f: 90, spread: 220, w: 18, p: 'ember' }), aura({ step: 46, h: 1, shape: 'flame', p: 'ember' }), orbs({ n: 2, sp: 480, r: 120, head: 'ball', p: 'ember' }), spirit({ wing: 'feather', size: 1, p: 'ember' })],
    ice: [ribbon({ n: 2, f: 120, sp: 420, amp: 32, w: 8, dots: 'dot', p: 'flake' }), tail({ n: 4, len: 1100, f: 140, spread: 150, w: 10, p: 'flake' }), aura({ step: 40, h: .9, shape: 'shard', p: 'flake' }), orbs({ n: 4, sp: 700, r: 100, head: 'flake', p: 'dot' }), spirit({ wing: 'angular', size: 1, p: 'flake' })],
    bolt: [ribbon({ n: 2, f: 90, sp: 160, amp: 22, w: 7, zig: true, core: true, p: 'spark' }), tail({ n: 5, len: 1200, f: 70, spread: 180, w: 10, zig: true, p: 'spark' }), aura({ step: 34, h: 1.1, shape: 'spark', p: 'spark' }), orbs({ n: 3, sp: 520, r: 110, head: 'ball', link: true, p: 'spark' }), spirit({ wing: 'jag', size: 1.1, zig: true, p: 'spark' })],
    star: [ribbon({ n: 3, f: 170, sp: 340, amp: 30, w: 6, dots: 'star', p: 'star' }), tail({ n: 3, len: 1500, f: 120, spread: 120, w: 22, p: 'star' }), aura({ step: 60, h: 1.2, shape: 'cloud', p: 'star' }), orbs({ n: 3, sp: 900, r: 120, head: 'planet', p: 'star' }), spirit({ wing: 'stars', size: 1.1, dots: true, p: 'star' })],
    gold: [ribbon({ n: 2, f: 200, sp: 300, amp: 28, w: 14, core: true, p: 'star' }), tail({ n: 4, len: 1200, f: 100, spread: 160, w: 14, p: 'coin' }), aura({ step: 52, h: 1.1, shape: 'ray', p: 'star' }), orbs({ n: 4, sp: 620, r: 110, head: 'gem', p: 'star' }), spirit({ wing: 'feather', size: 1.25, crown: true, p: 'star' })],
  };
  const LT = new Map();
  function vipFx(g, s, t, x0, y0, sc) {
    const f = FX[s.theme] && FX[s.theme][s.vip]; if (!f) return;
    const key = s.id + ':' + Math.round(x0) + ':' + Math.round(y0), lt = LT.get(key); KK = lt ? Math.min(3, Math.max(.2, (t - lt) / 16.67)) : 1; LT.set(key, t);
    g.save(); g.translate(x0, y0 + CY * sc); g.scale(sc, sc); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
    f(g, s, t, sc, key); g.restore();
  }
  // ---- danh sách cơ theo 5 hòm ----
  const THEMES = {
    fire: { glow: '#ff7a1a', names: ['Than Hồng', 'Tro Tàn', 'Lửa Trại', 'Dung Nham', 'Hoả Tiễn', 'Núi Lửa', 'Bão Lửa', 'Phượng Lửa', 'Hỏa Thần', 'Mặt Trời Đỏ', 'Thiên Hỏa', 'Hỏa Ngục Vương'],
      pal: [['#3a1208', '#1a0804', '#ff7a1a', '#ffd27a'], ['#5a1a06', '#2a0a02', '#ff4a0a', '#ffe08a'], ['#1c0a06', '#0a0302', '#ff8a1d', '#fff1a0'], ['#7a1a00', '#2a0800', '#ffb02e', '#fff6c8'], ['#2a0606', '#100202', '#ff2a00', '#ffcc33']] },
    ice: { glow: '#7fe3ff', names: ['Sương Muối', 'Tuyết Trắng', 'Gió Bấc', 'Băng Tinh', 'Hàn Phong', 'Bắc Cực Quang', 'Bão Tuyết', 'Nữ Hoàng Băng', 'Kim Cương Băng', 'Vĩnh Đông', 'Băng Thần', 'Cực Quang Vương'],
      pal: [['#1b4f7a', '#0b2c4a', '#9fe6ff', '#ffffff'], ['#dff4ff', '#8cc4e8', '#2b86c9', '#0d3a63'], ['#0b2c4a', '#051628', '#57d4ff', '#e9fbff'], ['#2a6fa8', '#0d3a63', '#bff3ff', '#ffffff'], ['#0e1f3a', '#050c18', '#7fe3ff', '#d9f6ff']] },
    bolt: { glow: '#b07cff', names: ['Tĩnh Điện', 'Tia Lửa', 'Dòng Điện', 'Giông Bão', 'Cuồng Phong', 'Sấm Rền', 'Plasma', 'Lôi Vương', 'Thần Sấm', 'Thiên Lôi', 'Bão Điện Từ', 'Vạn Volt'],
      pal: [['#2a2c3a', '#111218', '#b07cff', '#ffffff'], ['#1f0f42', '#0a0518', '#d4b2ff', '#fff4b0'], ['#3a3f52', '#16171f', '#8a3dff', '#e0c4ff'], ['#140a2c', '#050210', '#c77dff', '#ffffff'], ['#23263a', '#0a0a12', '#7b5cff', '#fff4b0']] },
    star: { glow: '#9fb4ff', names: ['Sao Băng', 'Mặt Trăng', 'Sao Hôm', 'Tinh Vân', 'Thiên Thạch', 'Hố Đen', 'Dải Ngân Hà', 'Siêu Tân Tinh', 'Vũ Trụ', 'Thiên Vương', 'Lỗ Sâu', 'Big Bang'],
      pal: [['#1b1f5e', '#070821', '#4b3cff', '#d14cff'], ['#0a0d2e', '#03040f', '#2a5cff', '#9fb4ff'], ['#2a1450', '#0a0420', '#d14cff', '#ffd6f6'], ['#0d1a3a', '#030812', '#3cc8ff', '#c7b8ff'], ['#160a30', '#05020e', '#ff4cd2', '#9f7bff']] },
    gold: { glow: '#ffd34a', names: ['Đồng Xu', 'Thỏi Vàng', 'Ngọc Trai', 'Hồng Ngọc', 'Lục Bảo', 'Kim Cương', 'Vương Miện', 'Kho Báu', 'Ngai Vàng', 'Hoàng Đế', 'Vạn Kim', 'Đế Vương'],
      pal: [['#1a1206', '#080502', '#d4a017', '#fff1b3'], ['#6a0a1a', '#2a0006', '#f5c431', '#fff6c8'], ['#0d0d0f', '#000000', '#ffd23f', '#ffffff'], ['#b37b06', '#5a3a00', '#fff1b3', '#ffffff'], ['#3a0a3a', '#14001a', '#ffcc3a', '#fff6c8']] },
  };
  // 12 cơ / hòm: 3 Thường, 2 Hiếm, 2 Sử thi, 5 Siêu VIP
  const TIER_OF = [0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3];
  const CUES = [];
  Object.entries(THEMES).forEach(([theme, T], ti) => T.names.forEach((name, i) => {
    const tier = TIER_OF[i], p = T.pal[i % T.pal.length];
    CUES.push({ id: theme + i, theme, tier, name, vip: tier === 3 ? i - 7 : -1, seed: 101 + ti * 97 + i * 13, glow: T.glow,
      shaft: tier >= 3 ? 'color' : i % 3 === 1 ? 'carbon' : 'wood', shaftC: p[0], shaftC2: '#2a2a33',
      base: p[0], base2: p[1], a1: p[2], a2: p[3], ring: tier >= 2 ? p[3] : '#c9ced8', wrap: tier >= 3 ? p[1] : '#141414', butt: p[0] });
  }));
  // cơ LIMITED: chỉ admin tặng, không có trong hòm/cửa hàng (vẽ bằng BTLimited)
  const LIM_READY = ['lm-pink', 'lm-cosmic'];
  if (window.BTLimited) window.BTLimited.CUES.filter((L) => LIM_READY.includes(L.id)).forEach((L) => CUES.push({ id: L.id, theme: 'limited', tier: 4, name: L.name, lim: L, glow: L.color }));
  // vẽ cơ (ảnh tĩnh + hiệu ứng) vào ctx tại (x,y) với tỉ lệ sc
  function draw(g, s, t, x, y, sc, o) { if (s.lim) { window.BTLimited.draw(g, s.lim, t, x, y, sc, o || {}); return; } g.drawImage(sprite(s), x, y, W * sc, H * sc); effects(g, s, t, x, y, sc); }
  window.BTCues = { CUES, THEMES, sprite, effects, draw, W, H, TIERS: ['THƯỜNG', 'HIẾM', 'SỬ THI', 'SIÊU VIP', 'LIMITED'], TIER_COL: ['#9aa6b5', '#3d8bff', '#a35cff', '#f5b72a', '#ff6fb1'] };
})();
