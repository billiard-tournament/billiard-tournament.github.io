// Lõi game bida 9 bi: vật lý, luật, vẽ, điều khiển. © Nguyen Khang MEDIA
(function () {
  // ===================== hằng số =====================
  const TW = 1000, TH = 540, R = 12, CUSH = 68;
  const FOOT = [716, 270], HEAD_X = 284;
  const PHYS_DT = 1 / 600; // bước vật lý cố định -> 2 máy cho ra cùng kết quả
  const TABLES = [
    { name: 'DIAMOND', felt: '#1f5ea6', src: 'assets/table-pro.webp' },
    { name: 'PLATINUM', felt: '#8d9398', src: 'assets/table-pro_grey.webp' },
    { name: 'KING KONG', felt: '#23784a', src: 'assets/table-pro_green.webp' },
  ];
  const CUES = [
    { name: 'PHONG CỔ ĐIỂN', src: 'assets/cue-maple.webp', price: 0 },
    { name: 'GỖ THÔNG', src: 'assets/cue-go-thong.webp', price: 100 },
    { name: 'GỖ SỒI', src: 'assets/cue-go-soi.webp', price: 250 },
    { name: 'LỤC BẢO', src: 'assets/cue-xanh-la.webp', price: 500 },
    { name: 'RƯỢU VANG', src: 'assets/cue-do-ruou.webp', price: 800 },
    { name: 'HOẢ DIỆM', src: 'assets/cue-cam-lua.webp', price: 1200 },
    { name: 'TÍM ĐÊM', src: 'assets/cue-tim-dem.webp', price: 1800 },
    { name: 'NGỌC BÍCH', src: 'assets/cue-ngoc-bich.webp', price: 2500 },
    { name: 'HOA ĐÀO', src: 'assets/cue-hong-dao.webp', price: 3500 },
    { name: 'CARBON ĐEN', src: 'assets/cue-carbon.webp', price: 4800 },
    { name: 'BẠC TRẮNG', src: 'assets/cue-bac-trang.webp', price: 6500 },
    { name: 'LAM NGỌC', src: 'assets/cue-lam-ngoc.webp', price: 8500 },
    { name: 'THẦN ĐÁ', src: 'assets/cue-than-da.webp', price: 11000 },
    { name: 'HẮC LONG', src: 'assets/cue-hac-long.webp', price: 14000 },
    { name: 'BĂNG GIÁ', src: 'assets/cue-bang-gia.webp', price: 17500 },
    { name: 'HOÀNG KIM', src: 'assets/cue-hoang-kim.webp', price: 21000 },
    { name: 'NGỌC LỤC', src: 'assets/cue-ngoc-luc.webp', price: 25000 },
    { name: 'HỒNG NGỌC', src: 'assets/cue-hong-ngoc.webp', price: 30000 },
    { name: 'THIÊN THẦN', src: 'assets/cue-thien-than.webp', price: 36000 },
    { name: 'ÁC QUỶ', src: 'assets/cue-ac-quy.webp', price: 42000 },
    { name: 'KIM CƯƠNG', src: 'assets/cue-kim-cuong.webp', price: 50000 },
    { name: 'CARBON HUYẾT', src: 'assets/cue-cb-do.webp', price: 1500, carbon: true },
    { name: 'CARBON LAM', src: 'assets/cue-cb-lam.webp', price: 2200, carbon: true },
    { name: 'CARBON LỤC', src: 'assets/cue-cb-luc.webp', price: 3000, carbon: true },
    { name: 'CARBON CAM', src: 'assets/cue-cb-cam.webp', price: 4000, carbon: true },
    { name: 'CARBON ANH ĐÀO', src: 'assets/cue-cb-hong.webp', price: 5200, carbon: true },
    { name: 'CARBON TÍM', src: 'assets/cue-cb-tim.webp', price: 6800, carbon: true },
    { name: 'CARBON BẠC', src: 'assets/cue-cb-bac.webp', price: 8800, carbon: true },
    { name: 'CARBON NGỌC', src: 'assets/cue-cb-ngoc.webp', price: 11000, carbon: true },
    { name: 'CARBON VÀNG', src: 'assets/cue-cb-vang.webp', price: 13500, carbon: true },
    { name: 'CARBON BĂNG', src: 'assets/cue-cb-bang.webp', price: 16500, carbon: true },
    { name: 'CARBON LỬA', src: 'assets/cue-cb-lua.webp', price: 20000, carbon: true },
    { name: 'CARBON SẤM', src: 'assets/cue-cb-sam.webp', price: 24000, carbon: true },
    { name: 'CARBON BÓNG ĐÊM', src: 'assets/cue-cb-dem.webp', price: 28500, carbon: true },
    { name: 'CARBON PHƯỢNG', src: 'assets/cue-cb-phuong.webp', price: 33500, carbon: true },
    { name: 'CARBON THIÊN HÀ', src: 'assets/cue-cb-thienha.webp', price: 39000, carbon: true },
    { name: 'CARBON RỒNG VÀNG', src: 'assets/cue-cb-rongvang.webp', price: 45000, carbon: true },
    { name: 'CARBON HẮC KIM', src: 'assets/cue-cb-hackim.webp', price: 52000, carbon: true },
    { name: 'CARBON LÔI THẦN', src: 'assets/cue-cb-loithan.webp', price: 60000, carbon: true },
    { name: 'CARBON VÔ CỰC', src: 'assets/cue-cb-vocuc.webp', price: 70000, carbon: true },
    { name: 'CARBON ĐẾ VƯƠNG', src: 'assets/cue-cb-devuong.webp', price: 80000, carbon: true },
  ];
  // Chỉ số gốc của cơ (1..10): Lực, Ngắm, Xoáy — tăng theo giá; cơ carbon mạnh lực/xoáy, cơ gỗ dễ ngắm.
  CUES.forEach((c, i) => {
    const t = c.price ? Math.log10(c.price) / Math.log10(80000) : 0.3;
    const base = 1.6 + 6.2 * t, j = ((i * 37) % 7) / 10 - 0.3;
    const cl = (v) => Math.max(1, Math.min(9, Math.round(v)));
    c.st = c.carbon ? { f: cl(base + 0.9 + j), a: cl(base - 0.6), s: cl(base + 0.6 - j) } : { f: cl(base - 0.3 + j), a: cl(base + 0.6), s: cl(base - j) };
    if (!c.price) c.st = { f: 4, a: 4, s: 4 };
  });
  // 2.1: 60 cơ trong 5 hòm (vẽ bằng BTCues), nối sau 41 cơ cửa hàng
  const SHOP_N = CUES.length;
  const SPR = new Map();
  function chestSprite(sp) { let c = SPR.get(sp.id); if (!c) { c = window.BTCues.sprite(sp); c.complete = true; c.naturalWidth = c.width; c.src = 'chest:' + sp.id; SPR.set(sp.id, c); } return c; }
  if (window.BTCues) window.BTCues.CUES.forEach((sp, j) => {
    const TB = [[5, 5, 5], [6, 6, 6], [7, 7, 7], [8, 8, 8], [9, 9, 9]][sp.tier], d = (j * 37) % 3 - 1;
    const c = { name: sp.name.toUpperCase(), price: 0, chest: sp, theme: sp.theme, tier: sp.tier, st: { f: TB[0] + (d > 0 ? 1 : 0), a: TB[1] + (d < 0 ? 1 : 0), s: TB[2] + (d === 0 ? 1 : 0) } };
    let url = null; Object.defineProperty(c, 'src', { get() { if (!url) { const k = chestSprite(sp), t = document.createElement('canvas'); t.width = 960; t.height = 32; t.getContext('2d').drawImage(k, 0, 0, 960, 32); url = t.toDataURL('image/png'); } return url; } });
    CUES.push(c);
  });
  const COL = { 0: '#f2eee3', 1: '#f0b400', 2: '#1d3f9e', 3: '#c4141b', 4: '#3f2a7a', 5: '#e3590c', 6: '#0f6b3a', 7: '#6a1018', 8: '#0c0c0c', 9: '#f0b400' };
  // [x, y, bán kính rơi]: tâm bi phải vào sâu trong lòng lỗ mới rơi (không hút); chạm má lỗ thì nảy/lắc lỗ
  const POCKETS = [[54, 54, 21], [946, 54, 21], [54, 486, 21], [946, 486, 21], [500, 44, 19], [500, 496, 19]];
  const E_JAW = 0.6;
  const LAMPS = [[250, 270], [500, 270], [750, 270]];
  const SEG = [];
  const addSeg = (a, b) => SEG.push([a[0], a[1], b[0], b[1], 0]);
  const addJaw = (a, b) => SEG.push([a[0], a[1], b[0], b[1], 1]); // má lỗ: mềm hơn băng, làm bi lắc lỗ
  for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const f = (x, y) => [mx > 0 ? x : TW - x, my > 0 ? y : TH - y];
    addSeg(f(104, CUSH), f(468, CUSH)); addJaw(f(104, CUSH), f(78, 44)); addJaw(f(468, CUSH), f(482, 42));
  }
  for (const mx of [1, -1]) {
    const f = (x, y) => [mx > 0 ? x : TW - x, y];
    addSeg(f(CUSH, 104), f(CUSH, 436)); addJaw(f(CUSH, 104), f(44, 78)); addJaw(f(CUSH, 436), f(44, 462));
  }

  // ===================== trạng thái =====================
  const S = {
    mode: 'local', me: 0, names: ['Người chơi 1', 'Người chơi 2'], cues: [0, 0], race: 5, table: 0,
    aimAid: true, pathAid: true, seed: 1, firstBreaker: 0, aiSkill: 0, nextBreaker: null, drill: null, aimSens: 1, gfxMode: 'auto', gfxAuto: (function () { try { return localStorage.getItem('bt-gfxauto'); } catch (e) { return null; } })(), powSide: 'left', fineSpd: 1, touch: false, vibrate: true, gfxHigh: true, gfx: 'high', fpsCap: 0, shadows: true, mouseLock: false, vc: null, cueLv: [null, null],
    score: [0, 0], rackNo: 0, turn: 0, balls: [], moving: false, waiting: false, ballInHand: true, kitchen: true, isBreak: true,
    aim: 0, power: 0, spin: [0, 0], dragging: false, placing: false, locked: false, cueAnim: 0, pending: null, edit: false, edDrag: null,
    shot: null, over: false, paused: false, acc: 0, potLog: [],
  };
  const hooks = { send: null, toast: null, hud: null, rackWon: null, matchOver: null };
  let cv, ctx, scale = 1, dpr = 1, ocv = null, octx = null, fcv = null, fctx = null, fDirty = false; const OV = { x: 0, y: 0, k: 1, d: 1, dirty: false };
  const imgs = {};
  const img = (src) => { if (!imgs[src]) { const i = new Image(); i.src = src; imgs[src] = i; } return imgs[src]; };

  // ===================== tiện ích =====================
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function mat3(ax, ang) { const [x, y, z] = ax, c = Math.cos(ang), s = Math.sin(ang), t = 1 - c; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; }
  function mul(a, b) { const r = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; }
  function randRot(r) { let m = [1, 0, 0, 0, 1, 0, 0, 0, 1]; m = mul(mat3([1, 0, 0], (r() - .5) * 1.1), m); m = mul(mat3([0, 1, 0], (r() - .5) * 1.1), m); return mul(mat3([0, 0, 1], r() * 6.28), m); }
  const mkBall = (n, x, y, r) => ({ n, x, y, vx: 0, vy: 0, sx: 0, sy: 0, side: 0, rot: randRot(r), in: false, fall: 0, px: 0, py: 0, dirty: true });
  const cueBall = () => S.balls.find((b) => b.n === 0);
  const onTable = () => S.balls.filter((b) => !b.in);
  const lowest = () => { const l = onTable().filter((b) => b.n > 0).map((b) => b.n); return l.length ? Math.min(...l) : 0; };
  const myTurn = () => S.mode === 'local' || S.mode === 'solo' || S.turn === S.me;
  const canControl = () => !S.edit && !S.rackEnd && !S.moving && !S.waiting && !S.over && !S.paused && !S.pending && S.cueAnim <= 0 && myTurn() && S.balls.length;

  // ===================== xếp bi =====================
  function rack(no) {
    S.rackEnd = false;
    S.clock = null;
    S.rackNo = no;
    const r = rng(S.seed * 1000 + no);
    const dx = 2 * R * Math.cos(Math.PI / 6) + 0.25, g = R + 0.12;
    const o = [2, 3, 4, 5, 6, 7, 8];
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const rows = [[1], [o[0], o[1]], [o[2], 9, o[3]], [o[4], o[5]], [o[6]]];
    let b;
    if (S.drill) {
      b = [mkBall(0, S.drill.cue[0], S.drill.cue[1], r)];
      S.drill.balls.forEach(([n, x, y]) => b.push(mkBall(n, x, y, r)));
      S.balls = b; S.ballInHand = false; S.kitchen = false; S.isBreak = false; S.turn = 0;
    } else {
      b = [mkBall(0, HEAD_X - 60, 270, r)];
      rows.forEach((row, i) => row.forEach((n, j) => b.push(mkBall(n, FOOT[0] + i * dx, FOOT[1] + (j - (row.length - 1) / 2) * 2 * g, r))));
      S.balls = b; S.ballInHand = true; S.kitchen = true; S.isBreak = true;
      S.turn = S.nextBreaker != null ? S.nextBreaker : (S.firstBreaker + no) % 2;
      if (no > 0 && S.mode !== 'solo' && hooks.toast) setTimeout(() => hooks.toast(S.names[S.turn].toUpperCase() + ' PHÁ BI', 'Người thắng ván được phá', 'var(--sky)'), 50);
    }
    S.shot = null; S.moving = false; S.waiting = false; S.aim = 0; S.locked = false; S.spin = [0, 0]; S.power = 0; S.pending = null; S.cueAnim = 0;
    aiReset(); ballCache.clear(); S.potLog = S.balls.filter((q) => q.in).map((q) => q.n); hooks.tray && hooks.tray(S); hud();
  }

  // ===================== vật lý =====================
  const MU_SLIDE = 520, MU_ROLL = 42, E_BALL = 0.95, E_RAIL = 0.78;
  const REAL = { rotate: true, hit: (a, c) => onHit(a, c), rail: () => { if (S.shot && S.shot.contact) S.shot.rail = true; }, pot: (b, px, py) => pot(b, px, py) };
  function step(dt) { physStep(onTable(), dt, REAL); }
  // Mã vật lý viết dạng chuỗi để luồng chính và luồng phụ của bot dùng chung đúng một bản,
  // không phụ thuộc tên biến bên ngoài (luồng phụ luôn khởi động được trong mọi bản build).
  const PHYS_SRC = String.raw`function physStep(list, dt, ev) {
    for (const b of list) {
      const sp = Math.hypot(b.vx, b.vy);
      const slx = b.vx - b.sx, sly = b.vy - b.sy, sl = Math.hypot(slx, sly);
      if (sl > 2) {
        const frac = Math.min(1, MU_SLIDE * dt * 3.5 / sl);
        b.vx -= slx * frac * (2 / 7); b.vy -= sly * frac * (2 / 7);
        b.sx += slx * frac * (5 / 7); b.sy += sly * frac * (5 / 7);
      } else if (sp > 0) {
        const d = Math.max(0, sp - MU_ROLL * dt) / sp; b.vx *= d; b.vy *= d; b.sx = b.vx; b.sy = b.vy;
      }
      b.side *= (1 - 0.6 * dt);
      if (Math.hypot(b.vx, b.vy) < 1.5 && Math.hypot(b.sx, b.sy) < 3) { b.vx = b.vy = b.sx = b.sy = 0; }
      const ss = Math.hypot(b.sx, b.sy);
      if (ev.rotate && ss > 0.01) { b.rot = mul(mat3([-b.sy / ss, b.sx / ss, 0], ss * dt / R), b.rot); b.dirty = true; }
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], c = list[j]; const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy);
      if (d < 2 * R && d > 0) {
        const nx = dx / d, ny = dy / d, ov = 2 * R - d;
        a.x -= nx * ov / 2; a.y -= ny * ov / 2; c.x += nx * ov / 2; c.y += ny * ov / 2;
        const rv = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny;
        if (rv > 0) { const jn = rv * (1 + E_BALL) / 2; a.vx -= jn * nx; a.vy -= jn * ny; c.vx += jn * nx; c.vy += jn * ny; ev.hit(a, c); }
      }
    }
    for (const b of list) {
      for (const [x1, y1, x2, y2, jaw] of SEG) {
        const ex = x2 - x1, ey = y2 - y1, L2 = ex * ex + ey * ey;
        let t = ((b.x - x1) * ex + (b.y - y1) * ey) / L2; t = Math.max(0, Math.min(1, t));
        const px = x1 + ex * t, py = y1 + ey * t, dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy);
        if (d < R && d > 0) {
          const nx = dx / d, ny = dy / d; b.x += nx * (R - d); b.y += ny * (R - d);
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            const er = jaw ? E_JAW : E_RAIL, tx = -ny, ty = nx, vt = b.vx * tx + b.vy * ty, vt2 = vt * (jaw ? 0.85 : 0.92) + b.side * Math.abs(vn) * 0.45;
            b.vx = -vn * er * nx + vt2 * tx; b.vy = -vn * er * ny + vt2 * ty;
            const sn = b.sx * nx + b.sy * ny, st = b.sx * tx + b.sy * ty;
            b.sx = -sn * 0.3 * nx + st * 0.8 * tx; b.sy = -sn * 0.3 * ny + st * 0.8 * ty;
            b.side *= 0.55;
            ev.rail(b);
          }
        }
      }
      for (const [px, py, pr] of POCKETS) if (Math.hypot(b.x - px, b.y - py) < pr) { ev.pot(b, px, py); break; }
      if (!b.in && (b.x < 20 || b.x > TW - 20 || b.y < 20 || b.y > TH - 20)) ev.pot(b, Math.max(54, Math.min(946, b.x)), Math.max(54, Math.min(486, b.y)));
    }
  }`;
  const physStep = new Function('R', 'TW', 'TH', 'CUSH', 'MU_SLIDE', 'MU_ROLL', 'E_BALL', 'E_RAIL', 'E_JAW', 'SEG', 'POCKETS', 'mat3', 'mul', PHYS_SRC + '\nreturn physStep;')(R, TW, TH, CUSH, MU_SLIDE, MU_ROLL, E_BALL, E_RAIL, E_JAW, SEG, POCKETS, mat3, mul);

  function onHit(a, c) {
    if (!S.shot) return; S.shot.contact = true;
    const cb = a.n === 0 ? a : c.n === 0 ? c : null;
    if (cb && S.shot.first == null) S.shot.first = (cb === a ? c : a).n;
  }
  // cơ LIMITED: hiệu ứng riêng khi bi vào lỗ
  function limPocket(px, py) { const c = CUES[S.shotCue], L = c && c.chest && c.chest.lim; if (!L || !window.BTLimited || !window.BTLimited.pocket) return; const pk = POCKETS.reduce((a, q) => (Math.hypot(q[0] - px, q[1] - py) < Math.hypot(a[0] - px, a[1] - py) ? q : a)); (S.pfx = S.pfx || []).push({ id: L.id, x: pk[0], y: pk[1], r: pk[2], t0: performance.now() }); }
  function pot(b, px, py) { limPocket(px, py); b.in = true; b.fall = 1; b.px = px; b.py = py; b.vx = b.vy = b.sx = b.sy = 0; if (S.shot) S.shot.potted.push(b.n); if (!S.potLog.includes(b.n)) S.potLog.push(b.n); hooks.tray && hooks.tray(S); }

  // ===================== đánh & luật =====================
  const LAUNCH_SRC = String.raw`function launch(cb, p) {
    const V = (90 + 2350 * Math.pow(p.power, 1.15)) * (p.force || 1), dx = Math.cos(p.aim), dy = Math.sin(p.aim);
    cb.vx = dx * V; cb.vy = dy * V;
    const sm = p.spinMul || 1;
    cb.sx = -dx * V * 1.125 * p.spin[1] * sm; cb.sy = -dy * V * 1.125 * p.spin[1] * sm;
    cb.side = -p.spin[0] * sm;
  }`;
  const launch = new Function(LAUNCH_SRC + '\nreturn launch;')();
  function cueStatsRaw(who) {
    const c = CUES[S.cues[who]] || CUES[0], lv = (S.cueLv && S.cueLv[who]) || 0;
    return { f: Math.min(10, c.st.f + lv), a: Math.min(10, c.st.a + lv), s: Math.min(10, c.st.s + lv) };
  }
  // hệ số thật: Lực 0.82+0.03/điểm, Xoáy 0.55+0.075/điểm, Ngắm (độ dài đường hướng bi) 0.55+0.13/điểm
  function cueStats(who) { const r = cueStatsRaw(who); return { force: 0.82 + r.f * 0.03, spinMul: 0.55 + r.s * 0.075 }; }
  const aimMul = (who) => 0.4 + cueStatsRaw(who).a * 0.06; // Ngắm 10 = dài như vạch gốc ban đầu, cơ thường ngắn hơn
  function shoot(p) {
    cursorA = null;
    if (S.potLog.includes(0)) { S.potLog = S.potLog.filter((n) => n !== 0); hooks.tray && hooks.tray(S); }
    const cb = cueBall(); if (!cb) return;
    if (p.cx != null) { cb.x = p.cx; cb.y = p.cy; }
    S.shotAt = performance.now(); S.shotCue = S.cues[S.turn]; S.shotXY = [cb.x - Math.cos(p.aim) * R, cb.y - Math.sin(p.aim) * R];
    launch(cb, p); hooks.powBack && hooks.powBack(); // mọi cú đánh (cả của đối thủ): thanh lực trở về như cũ
    S.aim = p.aim;
    S.shot = { first: null, potted: [], contact: false, rail: false, low: lowest(), shooter: S.turn };
    S.moving = true; S.ballInHand = false; S.kitchen = false; S.isBreak = false; S.power = 0; S.locked = false; S.acc = 0;
    S.spin = [0, 0]; hooks.spin && hooks.spin(S.spin);
  }
  // ---- cơ xoay về phía con trỏ: Cao = ngay lập tức; mức thấp hơn xoay êm và chậm hơn nhưng luôn tới đúng con trỏ ----
  function aimFollow(dt) {
    if (S.aimTarget == null || S.aimSens >= 1 || S.locked || S.dragging || !canControl()) return; // (không còn dùng)
    const d = Math.atan2(Math.sin(S.aimTarget - S.aim), Math.cos(S.aimTarget - S.aim));
    if (Math.abs(d) < 0.0004) { if (d) { S.aim = S.aimTarget; sendAim(); } return; }
    const maxV = S.aimSens >= 0.7 ? 5 : S.aimSens >= 0.4 ? 2.2 : 0.9; // rad/giây
    const ease = 1 - Math.exp(-dt * (S.aimSens >= 0.7 ? 14 : S.aimSens >= 0.4 ? 8 : 5));
    let step = d * ease; const cap = maxV * dt; if (Math.abs(step) > cap) step = Math.sign(step) * cap;
    S.aim += step; sendAim();
  }
  // ---- đồng hồ mỗi cú đánh: hết giờ = phạm lỗi, đối thủ được đặt bi tự do ----
  const SHOT_TIME = 30, BREAK_TIME = 40;
  const shotTime = () => (S.isBreak ? BREAK_TIME : SHOT_TIME);
  let clockSent = 0;
  function clockTick(dt) {
    if (S.mode === 'solo' || S.rackEnd || S.over || S.paused || S.moving || S.waiting || S.pending || S.cueAnim > 0 || !S.balls.length) return;
    if (S.clock == null) S.clock = shotTime();
    S.clock = Math.max(0, S.clock - dt);
    if (hooks.clock && performance.now() - clockSent > 100) { clockSent = performance.now(); hooks.clock(S.clock, shotTime(), S.turn); }
    if (S.clock > 0) return;
    // máy nào chịu trách nhiệm xử lý hết giờ: online = máy của người đang đánh
    if (S.mode === 'online' && S.turn !== S.me) return;
    timeOut();
  }
  function timeOut() {
    const who = S.turn, them = 1 - who;
    S.dragging = false; S.placing = false; S.locked = false; S.power = 0; hooks.power && hooks.power(0);
    if (S.mode === 'ai') aiReset();
    S.turn = them; S.ballInHand = true; S.kitchen = S.isBreak; 
    const snap = snapshot(); snap.toast = ['HẾT GIỜ', S.names[who] + ' quá ' + shotTime() + ' giây · ' + S.names[them] + ' được đặt bi tự do', 'var(--red)']; snap.rackWin = null;
    applyOutcome(snap);
    if (S.mode === 'online' && hooks.send) hooks.send({ t: 'state', s: snap });
  }
  function endShot() {
    const sh = S.shot; S.shot = null; if (!sh) return;
    const me = sh.shooter, them = S.mode === 'solo' ? me : 1 - me;
    const scratch = sh.potted.includes(0);
    const foul = scratch || sh.first == null || sh.first !== sh.low;
    const nine = sh.potted.includes(9);
    const obj = sh.potted.filter((n) => n > 0);
    if (scratch) { const cb = cueBall(); cb.in = false; cb.fall = 0; cb.x = HEAD_X - 60; cb.y = 270; cb.vx = cb.vy = 0; }
    if (S.mode === 'solo') {
      S.moving = false; S.waiting = false; S.shot = null;
      const cleared = (nine && !foul) || (!foul && !onTable().some((q) => q.n > 0));
      if (cleared) {
        if (S.drill && S.drill.custom) { if (hooks.toast) hooks.toast('DỌN XONG BÀN!', 'Xếp lại thế bi của bạn', 'var(--gold)'); hud(); setTimeout(() => { if (!S.over && S.drill && S.drill.custom && !S.edit) rack(S.rackNo); }, 1400); return; }
        if (S.drill) { if (hooks.toast) hooks.toast('HOÀN THÀNH!', 'Bài tập xong', 'var(--gold)'); hud(); setTimeout(() => hooks.drillDone && hooks.drillDone(S.drill), 900); return; }
        hooks.rackWon && hooks.rackWon(); if (hooks.toast) hooks.toast('DỌN XONG BÀN!', 'Xếp bàn mới', 'var(--gold)'); hud(); setTimeout(() => { if (!S.over) rack(S.rackNo + 1); }, 1400); return;
      }
      if (foul) { // luyện tập: phạm lỗi thì tập lại từ đầu (bài tập hoặc bàn hiện tại)
        const why = scratch ? 'Bi trắng rơi lỗ' : sh.first == null ? 'Không chạm bi nào' : 'Chạm sai bi';
        S.waiting = true; if (hooks.toast) hooks.toast('PHẠM LỖI', why + ' · tập lại từ đầu', 'var(--red)'); hud();
        setTimeout(() => { if (!S.over && S.mode === 'solo') rack(S.rackNo); }, 1300); return;
      }
      else if (obj.length && hooks.toast) hooks.toast('VÀO BI!', 'Đánh tiếp', 'var(--green)');
      hud(); return;
    }
    let toastArgs, rackWin = null;
    if (nine && !foul) {
      S.score[me]++; rackWin = me;
      const over = S.score[me] >= S.race;
      toastArgs = ['BI 9 VÀO!', S.names[me] + (over ? ' thắng chung cuộc' : ' thắng ván · ' + S.score[0] + ' – ' + S.score[1]), 'var(--gold)'];
    } else {
      if (nine && foul) respotNine();
      let why = scratch ? 'Bi trắng rơi lỗ' : sh.first == null ? 'Không chạm bi nào' : 'Chạm sai bi';
      if (foul) { S.turn = them; S.ballInHand = true; S.kitchen = false; toastArgs = ['PHẠM LỖI', why + ' · ' + S.names[them] + ' được đặt bi tự do', 'var(--red)']; }
      else if (obj.length) toastArgs = ['VÀO BI!', 'Tiếp tục lượt', 'var(--green)'];
      else { S.turn = them; toastArgs = ['ĐẾN LƯỢT ' + S.names[them].toUpperCase(), '', 'var(--sky)']; }
    }
    const snap = snapshot(); snap.toast = toastArgs; snap.rackWin = rackWin;
    applyOutcome(snap);
    if (S.mode === 'online' && hooks.send) hooks.send({ t: 'state', s: snap });
  }
  function respotNine() {
    const b = S.balls.find((x) => x.n === 9); b.in = false; b.fall = 0; b.vx = b.vy = 0;
    let x = FOOT[0]; while (onTable().some((o) => o !== b && Math.hypot(o.x - x, o.y - FOOT[1]) < 2 * R + 0.5)) x += 2;
    b.x = x; b.y = FOOT[1];
  }
  function snapshot() {
    return { balls: S.balls.map((b) => [b.n, b.x, b.y, b.in ? 1 : 0]), turn: S.turn, score: S.score.slice(), ballInHand: S.ballInHand, kitchen: S.kitchen, isBreak: S.isBreak, rackNo: S.rackNo };
  }
  function applySnapshot(s) {
    for (const [n, x, y, inn] of s.balls) {
      const b = S.balls.find((q) => q.n === n); if (!b) continue;
      if (!b.in && inn) { b.in = true; b.fall = 1; b.px = x; b.py = y; }
      if (!inn) { b.in = false; b.fall = 0; }
      b.x = x; b.y = y; b.vx = b.vy = b.sx = b.sy = 0; b.dirty = true;
    }
    S.turn = s.turn; S.score = s.score.slice(); S.ballInHand = s.ballInHand; S.kitchen = s.kitchen; S.isBreak = s.isBreak;
  }
  function applyOutcome(s) {
    S.moving = false; S.waiting = false; S.shot = null; S.clock = shotTime(); S.aimTarget = null;
    if (s.rackWin != null) { S.rackEnd = true; if (S.mode === 'ai') aiReset(); }
    if (s.toast && hooks.toast) hooks.toast(...s.toast);
    hud();
    if (s.rackWin != null) {
      if (S.score[s.rackWin] >= S.race) { S.over = true; setTimeout(() => hooks.matchOver && hooks.matchOver(s.rackWin), 900); }
      else { S.nextBreaker = s.rackWin; setTimeout(() => { if (!S.over) rack(S.score[0] + S.score[1]); }, 1600); }
    }
  }
  function remoteState(s) {
    applySnapshot(s); applyOutcome(s);
  }

  // ===================== mạng =====================
  let lastAimSent = 0, remoteT = null;
  // nội suy mượt hướng ngắm, lực và vị trí đặt bi của đối thủ
  function smoothRemote(dt) {
    if (!remoteT || S.mode !== 'online' || myTurn() || S.moving || S.pending) return;
    const k = 1 - Math.exp(-dt * 18);
    S.aim += Math.atan2(Math.sin(remoteT.a - S.aim), Math.cos(remoteT.a - S.aim)) * k;
    S.power += (remoteT.p - S.power) * k;
    const cb = cueBall(); if (cb && S.ballInHand && remoteT.x) { cb.x += (remoteT.x - cb.x) * k; cb.y += (remoteT.y - cb.y) * k; }
  }
  function sendAim(force) {
    if (S.mode !== 'online' || !hooks.send || !myTurn()) return;
    const now = performance.now(); if (!force && now - lastAimSent < 33) return; lastAimSent = now;
    const cb = cueBall();
    hooks.send({ t: 'aim', a: S.aim, p: S.power, x: cb ? cb.x : 0, y: cb ? cb.y : 0, sp: S.spin });
  }
  function remoteAim(m) {
    if (myTurn() || S.moving) return;
    remoteT = { a: m.a, p: m.p, x: m.x, y: m.y }; S.spin = m.sp || [0, 0]; hooks.spin && hooks.spin(S.spin);
  }
  function remoteShot(m) {
    if (S.moving) return;
    remoteT = null;
    const cb = cueBall(); if (cb && m.cx != null) { cb.x = m.cx; cb.y = m.cy; }
    S.aim = m.aim; S.power = m.power; S.spin = m.spin; hooks.spin && hooks.spin(S.spin);
    S.pending = { aim: m.aim, power: m.power, spin: m.spin, cx: m.cx, cy: m.cy, force: m.force || 1, spinMul: m.spinMul || 1, remote: true }; S.cueAnim = 1;
  }

  // ===================== điều khiển =====================
  let press = null, cursorA = null;
  function toTable(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * TW, (e.clientY - r.top) / r.height * TH]; }
  // Khoá chuột: bấm vào bàn thì chuột bị giữ trong game (Esc / Alt+Tab để nhả).
  // Khi đã khoá: đẩy chuột ngang = xoay cơ theo độ nhạy; đè chuột rồi kéo về phía mình = lấy lực.
  const AIM_RAD_PER_PX = 0.0015;
  const isLocked = () => !!cv && document.pointerLockElement === cv;
  let vc = null; // con trỏ ảo (toạ độ bàn) khi đã khoá chuột, dùng để đặt bi
  function askLock(e) {
    if (!S.mouseLock || e.pointerType !== 'mouse' || isLocked() || !cv.requestPointerLock) return false;
    vc = toTable(e);
    try { const r = cv.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (err) { return false; }
    return true;
  }
  // Con trỏ riêng trên bàn: cơ dính vào nó; độ nhạy làm con trỏ chạy nhanh/chậm (Cao = đúng tốc độ chuột thật)
  let vp = null, ownCursor = false, touchAim = null, barPow = null;
  function ptr(e, noMove) {
    const real = toTable(e);
    if (e.pointerType !== 'mouse' || S.aimSens >= 1) { vp = null; S.vp = null; return real; }
    if (!vp) vp = real;
    else if (!noMove) { const r = cv.getBoundingClientRect(), k = S.aimSens; vp = [Math.max(0, Math.min(TW, vp[0] + e.movementX * TW / r.width * k)), Math.max(0, Math.min(TH, vp[1] + e.movementY * TH / r.height * k))]; }
    S.vp = vp; return vp;
  }
  function bindInput() {
    document.addEventListener('pointerlockchange', () => { S.vc = isLocked() ? vc : null; hooks.lock && hooks.lock(isLocked()); if (!isLocked() && S.dragging) { S.dragging = false; press = null; S.power = 0; hooks.power && hooks.power(0); S.locked = false; } });
    cv.addEventListener('pointerdown', (e) => {
      if (S.edit) { editDown(e); return; }
      if (!canControl()) { askLock(e); return; }
      if (askLock(e)) return; // cú bấm đầu tiên chỉ để khoá chuột
      const locked = isLocked(), [x, y] = locked ? vc : ptr(e, true); const cb = cueBall();
      if (!locked) cv.setPointerCapture(e.pointerId);
      if (S.ballInHand && Math.hypot(x - cb.x, y - cb.y) < R * 2.2) { S.placing = true; return; }
      if (e.pointerType !== 'mouse') { // cảm ứng: vuốt để xoay cơ, lực lấy bằng thanh lực
        if (S.ballInHand && Math.hypot(x - cb.x, y - cb.y) < R * 4) { S.placing = true; return; }
        touchAim = { a: Math.atan2(y - cb.y, x - cb.x), x0: e.clientX, y0: e.clientY, t: performance.now(), moved: false }; return;
      }
      S.locked = true; press = toTable(e); S.dragging = true; S.power = 0; hooks.power && hooks.power(0);
    });
    cv.addEventListener('pointermove', (e) => {
      if (S.edit) { editMove(e); return; }
      const cb = cueBall(); if (!cb) return;
      if (isLocked()) {
        const r = cv.getBoundingClientRect(), mx = e.movementX * TW / r.width, my = e.movementY * TH / r.height;
        vc = [Math.max(0, Math.min(TW, vc[0] + mx)), Math.max(0, Math.min(TH, vc[1] + my))]; S.vc = vc;
        if (S.placing) { placeCue(vc[0], vc[1]); sendAim(); return; }
        if (S.dragging) { S.power = Math.max(0, Math.min(1, S.power + my / 230)); hooks.power && hooks.power(S.power); sendAim(); return; }
        if (canControl() && !S.locked && e.movementX) { S.aim += e.movementX * AIM_RAD_PER_PX * S.aimSens * (e.shiftKey ? 4 : 1); sendAim(); }
        return;
      }
      if (touchAim && e.pointerType !== 'mouse') {
        if (!canControl()) { touchAim = null; return; }
        const [tx, ty] = toTable(e), d = Math.hypot(tx - cb.x, ty - cb.y);
        if (Math.hypot(e.clientX - touchAim.x0, e.clientY - touchAim.y0) > 6) touchAim.moved = true;
        if (d > R * 1.5) { const a = Math.atan2(ty - cb.y, tx - cb.x); let da = a - touchAim.a; da = Math.atan2(Math.sin(da), Math.cos(da)); S.aim += da * (d < R * 6 ? 0.35 : 1); touchAim.a = a; sendAim(); }
        return;
      }
      if (!canControl() && !S.dragging && !S.placing) { vp = null; S.vp = null; S.hover = e.pointerType === 'mouse'; return; }
      const [x, y] = ptr(e);
      if (e.pointerType === 'mouse') { S.ptr = [x, y]; S.hover = true; }
      if (S.placing) { placeCue(x, y); sendAim(); return; }
      if (S.dragging && press) {
        const [rx, ry] = toTable(e); // lực kéo theo chuột thật, không bị độ nhạy xoay cơ làm chậm
        const back = -((rx - press[0]) * Math.cos(S.aim) + (ry - press[1]) * Math.sin(S.aim));
        S.power = Math.max(0, Math.min(1, back / 260)); hooks.power && hooks.power(S.power); sendAim(); return;
      }
      if (e.pointerType === 'mouse' && !S.locked) {
        // cơ dính theo con trỏ (con trỏ thật ở mức Cao, con trỏ riêng chạy chậm hơn ở các mức thấp)
        if (Math.hypot(x - cb.x, y - cb.y) > R * 1.2) { S.aim = Math.atan2(y - cb.y, x - cb.x); sendAim(); }
        cursorA = 1;
      }
    });
    const release = (e) => {
      if (S.edit) { editUp(e); return; }
      if (touchAim) { // chạm nhanh không vuốt: chĩa cơ thẳng tới chỗ chạm
        const ta = touchAim; touchAim = null;
        if (!ta.moved && performance.now() - ta.t < 350 && canControl() && e && e.clientX != null) { const cb = cueBall(), [tx, ty] = toTable(e); if (cb && Math.hypot(tx - cb.x, ty - cb.y) > R * 1.5) { S.aim = Math.atan2(ty - cb.y, tx - cb.x); sendAim(true); } }
        return;
      }
      if (S.placing) { S.placing = false; sendAim(true); return; }
      if (!S.dragging) return;
      S.dragging = false; press = null;
      if (S.power > 0.02) {
        const cb = cueBall();
        const p = Object.assign({ aim: S.aim, power: S.power, spin: S.spin.slice(), cx: cb.x, cy: cb.y }, cueStats(S.turn));
        S.pending = p; S.cueAnim = 1; hooks.powBack && hooks.powBack();
        if (S.mode === 'online' && hooks.send) hooks.send({ t: 'shot', ...p });
      } else { S.power = 0; hooks.power && hooks.power(0); S.locked = false; sendAim(true); }
    };
    cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
    cv.addEventListener('pointerleave', () => { S.hover = false; if (!S.dragging) { cursorA = null; vp = null; S.vp = null; } });
    cv.addEventListener('wheel', (e) => {
      if (!canControl()) return; e.preventDefault();
      S.aim += Math.sign(e.deltaY) * (e.shiftKey ? 0.012 : 0.0012); sendAim();
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (!cv.offsetParent || !canControl()) return;
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const st = e.shiftKey ? 0.02 : 0.002;
      if (e.key === 'ArrowLeft') { S.aim -= st; e.preventDefault(); sendAim(); }
      if (e.key === 'ArrowRight') { S.aim += st; e.preventDefault(); sendAim(); }
      if (e.key === 'Escape') { S.dragging = false; press = null; S.power = 0; hooks.power && hooks.power(0); S.locked = false; sendAim(true); }
    });
  }
  // ===================== ĐẶT BI TỰ DO (luyện tập) =====================
  // Kéo bi để di chuyển, kéo ra khỏi mặt bàn để bỏ bi (trừ bi trắng). Bấm số ở thanh dưới để thêm/bỏ bi.
  const ED_MIN = [CUSH + R, CUSH + R], ED_MAX = [TW - CUSH - R, TH - CUSH - R];
  const edFree = (b, x, y) => !S.balls.some((o) => o !== b && !o.in && Math.hypot(o.x - x, o.y - y) < 2 * R + 0.5);
  function edSpot(x0, y0) { // chỗ trống gần (x0,y0) nhất
    for (let rr = 0; rr < 400; rr += 6) for (let k = 0; k < Math.max(1, rr / 3); k++) { const a = k / Math.max(1, rr / 3) * Math.PI * 2, x = x0 + Math.cos(a) * rr, y = y0 + Math.sin(a) * rr;
      if (x >= ED_MIN[0] && x <= ED_MAX[0] && y >= ED_MIN[1] && y <= ED_MAX[1] && edFree(null, x, y)) return [x, y]; }
    return null;
  }
  function edNotify() { hooks.edit && hooks.edit(S.edit, S.balls.filter((b) => !b.in).map((b) => b.n)); hooks.tray && hooks.tray(S); hud(); }
  function editStart(layout) {
    const r = rng(7); layout = layout && layout.cue ? layout : { cue: [HEAD_X - 60, 270], balls: [[1, FOOT[0], FOOT[1]]] };
    S.drill = null; S.edit = true; S.edDrag = null; S.rackEnd = false; S.moving = false; S.waiting = false; S.pending = null; S.cueAnim = 0; S.power = 0; S.dragging = false; S.placing = false; S.locked = false;
    S.balls = [mkBall(0, layout.cue[0], layout.cue[1], r)]; layout.balls.forEach(([n, x, y]) => { if (n >= 1 && n <= 9 && !S.balls.some((b) => b.n === n)) S.balls.push(mkBall(n, x, y, r)); });
    S.ballInHand = false; S.kitchen = false; S.isBreak = false; S.turn = 0; S.potLog = []; ballCache.clear(); edNotify();
  }
  function editLayout() { const cb = cueBall(); return { cue: [cb.x, cb.y], balls: S.balls.filter((b) => b.n > 0 && !b.in).sort((a, b) => a.n - b.n).map((b) => [b.n, Math.round(b.x * 10) / 10, Math.round(b.y * 10) / 10]) }; }
  function editToggle(n) {
    if (!S.edit || !(n >= 1 && n <= 9)) return;
    const i = S.balls.findIndex((b) => b.n === n);
    if (i >= 0) S.balls.splice(i, 1);
    else { const p = edSpot(FOOT[0] - 40 + (n % 3) * 30, FOOT[1] - 30 + Math.floor((n - 1) / 3) * 30); if (p) S.balls.push(mkBall(n, p[0], p[1], rng(n))); }
    ballCache.clear(); edNotify();
  }
  function editClear() { if (!S.edit) return; S.balls = S.balls.filter((b) => b.n === 0); edNotify(); }
  function editPlay() {
    if (!S.edit) return false; const L = editLayout(); if (!L.balls.length) return false;
    S.edit = false; S.edDrag = null; S.drill = { custom: true, id: 'custom', name: 'Đặt bi tự do', cue: L.cue, balls: L.balls };
    rack(0); edNotify(); return L;
  }
  function editAgain() { if (S.moving || S.waiting) return false; const L = S.drill && S.drill.custom ? { cue: S.drill.cue, balls: S.drill.balls } : null; editStart(L); return true; }
  function editDown(e) {
    const [x, y] = toTable(e); let best = null, bd = R * 2.2;
    for (const b of S.balls) { if (b.in) continue; const d = Math.hypot(b.x - x, b.y - y); if (d < bd) { bd = d; best = b; } }
    if (!best) return; cv.setPointerCapture(e.pointerId); S.edDrag = { b: best, dx: best.x - x, dy: best.y - y, out: false };
  }
  function editMove(e) {
    const d = S.edDrag, [x, y] = toTable(e); S.ptr = [x, y]; if (!d) return;
    const nx = x + d.dx, ny = y + d.dy;
    d.out = d.b.n > 0 && (nx < CUSH - R || nx > TW - CUSH + R || ny < CUSH - R || ny > TH - CUSH + R); // kéo ra khỏi mặt bàn: sẽ bỏ bi
    const cx = Math.max(ED_MIN[0], Math.min(ED_MAX[0], nx)), cy = Math.max(ED_MIN[1], Math.min(ED_MAX[1], ny));
    if (edFree(d.b, cx, cy)) { d.b.x = cx; d.b.y = cy; d.b.dirty = true; }
    else { // trượt dọc theo bi đang chắn thay vì đứng im
      for (const [tx, ty] of [[cx, d.b.y], [d.b.x, cy]]) if (edFree(d.b, tx, ty)) { d.b.x = tx; d.b.y = ty; d.b.dirty = true; break; }
    }
  }
  function editUp() {
    const d = S.edDrag; S.edDrag = null; if (!d) return;
    if (d.out) { const i = S.balls.indexOf(d.b); if (i >= 0) S.balls.splice(i, 1); ballCache.clear(); }
    edNotify();
  }
  function editDraw() {
    const d = S.edDrag;
    ctx.save(); ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.strokeRect(CUSH, CUSH, TW - 2 * CUSH, TH - 2 * CUSH); ctx.restore();
    if (d) { ctx.strokeStyle = d.out ? 'rgba(255,90,90,.95)' : 'rgba(95,224,143,.95)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(d.b.x, d.b.y, R + 6, 0, 7); ctx.stroke();
      if (d.out) { ctx.fillStyle = 'rgba(255,90,90,.9)'; ctx.font = 'bold 14px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Thả ra để bỏ bi', d.b.x, d.b.y - R - 12); } }
    const want = d ? 'grabbing' : (S.ptr && S.balls.some((b) => !b.in && Math.hypot(b.x - S.ptr[0], b.y - S.ptr[1]) < R * 2.2)) ? 'grab' : '';
    if (cv.style.cursor !== want) cv.style.cursor = want;
  }
  function placeCue(x, y) {
    const cb = cueBall(), maxX = S.kitchen ? HEAD_X : TW - CUSH - R;
    x = Math.max(CUSH + R, Math.min(maxX, x)); y = Math.max(CUSH + R, Math.min(TH - CUSH - R, y));
    if (onTable().some((o) => o !== cb && Math.hypot(o.x - x, o.y - y) < 2 * R + 0.5)) return;
    cb.x = x; cb.y = y;
  }
  function setSpin(sp) { if (!canControl()) return; S.spin = sp; sendAim(true); }
  // Thanh lực dọc: bắt đầu kéo, đặt lực 0..1, thả để đánh (lực ~0 = huỷ)
  function powerStart() { if (!canControl() || S.moving || S.pending || S.placing) return false; barPow = true; S.locked = true; S.dragging = 'bar'; S.power = 0; hooks.power && hooks.power(0); return true; }
  function powerSet(p) { if (!barPow) return; S.power = Math.max(0, Math.min(1, p)); hooks.power && hooks.power(S.power); sendAim(); }
  function powerEnd() {
    if (!barPow) return; barPow = null; S.dragging = false;
    if (S.power > 0.02 && canControl()) {
      const cb = cueBall(); const p = Object.assign({ aim: S.aim, power: S.power, spin: S.spin.slice(), cx: cb.x, cy: cb.y }, cueStats(S.turn));
      S.pending = p; S.cueAnim = 1;
      if (S.mode === 'online' && hooks.send) hooks.send({ t: 'shot', ...p });
    } else { S.power = 0; hooks.power && hooks.power(0); S.locked = false; sendAim(true); }
  }
  // Con lăn: xoay cơ thật nhỏ (rad)
  function aimNudge(d) { if (!canControl() || S.locked) return; S.aim += d * (S.fineSpd || 1); sendAim(); }

  // ===================== vẽ bi =====================
  const glyph = {};
  function makeGlyphs() {
    for (let n = 1; n <= 9; n++) {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      g.fillStyle = '#000'; g.font = '700 44px "Barlow", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 32, 35);
      const d = g.getImageData(0, 0, 64, 64).data, a = new Float32Array(4096); for (let i = 0; i < 4096; i++) a[i] = d[i * 4 + 3] / 255; glyph[n] = a;
    }
  }
  const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const IVORY = [0xf4 / 255, 0xf0 / 255, 0xe6 / 255];
  const ballCache = new Map();
  const COS31 = Math.cos(31 * Math.PI / 180), SIN31 = Math.sin(31 * Math.PI / 180);
  // Lớp ánh sáng tính sẵn: theo cỡ sprite + vùng bàn (ô 125x135) + màu nỉ. Mỗi khung hình chỉ còn xoay hoa văn.
  const lightCache = new Map();
  function lightMap(size, rp, x, y) {
    const gx = Math.max(0, Math.min(7, (x / 125) | 0)), gy = Math.max(0, Math.min(3, (y / 135) | 0));
    const key = size + '|' + gx + '|' + gy + '|' + S.table;
    let L = lightCache.get(key); if (L) return L;
    const cx = gx * 125 + 62.5, cy = gy * 135 + 67.5, felt = hex(TABLES[S.table].felt);
    const lamps = LAMPS.map(([lx, ly]) => { const v = [lx - cx, ly - cy, 380], l = Math.hypot(...v), L0 = v.map((q) => q / l), H = [L0[0], L0[1], L0[2] + 1], hl = Math.hypot(...H); return [L0, H.map((q) => q / hl)]; });
    const n = size * size, idx = [], DX = [], DY = [], NZ = [], A = [], B0 = [], B1 = [], B2 = [], AL = [];
    for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
      const dx = (px + 0.5 - size / 2) / rp, dy = (py + 0.5 - size / 2) / rp, rr = dx * dx + dy * dy;
      if (rr >= 1) continue;
      const nz = Math.sqrt(1 - rr);
      let diff = 0, spec = 0;
      for (const [L0, H] of lamps) { diff += Math.max(0, dx * L0[0] + dy * L0[1] + nz * L0[2]); const nh = Math.max(0, dx * H[0] + dy * H[1] + nz * H[2]); spec += Math.pow(nh, 220) * 2.2 + Math.pow(nh, 28) * 0.2; }
      diff /= lamps.length; spec /= lamps.length * 0.9;
      const F = 0.04 + 0.96 * Math.pow(1 - nz, 5), amb = 0.16 + 0.1 * nz, edge = 0.7 + 0.3 * Math.pow(nz, 0.35), aa = Math.min(1, (1 - Math.sqrt(rr)) * rp * 1.5);
      idx.push((py * size + px) * 4); DX.push(dx); DY.push(dy); NZ.push(nz);
      A.push((amb + 0.95 * diff) * (1 - F) * edge * 255);
      B0.push((felt[0] * 0.5 * F + spec) * edge * 255); B1.push((felt[1] * 0.5 * F + spec) * edge * 255); B2.push((felt[2] * 0.5 * F + spec) * edge * 255);
      AL.push(255 * aa);
    }
    L = { idx: Int32Array.from(idx), DX: Float32Array.from(DX), DY: Float32Array.from(DY), NZ: Float32Array.from(NZ), A: Float32Array.from(A), B0: Float32Array.from(B0), B1: Float32Array.from(B1), B2: Float32Array.from(B2), AL: Float32Array.from(AL) };
    if (lightCache.size > 400) lightCache.clear();
    lightCache.set(key, L); return L;
  }
  let shadowSpr = null, shadowScale = 0;
  function shadowSprite() {
    if (shadowSpr && shadowScale === scale) return shadowSpr;
    const r = Math.max(8, Math.round(R * 1.5 * scale)), c = document.createElement('canvas'); c.width = c.height = r * 2;
    const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2);
    shadowSpr = c; shadowScale = scale; return c;
  }
  const cueShadows = new Map();
  function cueShadow(C) {
    if (!C.complete || !C.naturalWidth) return null;
    const key = C.src + '|' + scale; let c = cueShadows.get(key); if (c) return c;
    const w = Math.round((480 + 24) * scale), h = Math.round((16 + 24) * scale);
    c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    // bóng cơ: tô đen hình cây cơ rồi làm nhoè bằng cách thu nhỏ - phóng to (chạy được cả trên iPhone, không cần ctx.filter)
    const sw = Math.max(8, Math.round(w / 6)), sh = Math.max(4, Math.round(h / 6)), t = document.createElement('canvas'); t.width = sw; t.height = sh;
    const tg = t.getContext('2d'); tg.drawImage(C, 12 * sw / 504, 12 * sh / 40, 480 * sw / 504, 16 * sh / 40);
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#000'; tg.fillRect(0, 0, sw, sh);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, w, h);
    if (cueShadows.size > 40) cueShadows.clear();
    cueShadows.set(key, c); return c;
  }
  function warmLights() {
    if (!cv) return; const rp = Math.max(4, Math.round(R * scale)), size = rp * 2 + 2;
    for (let gx = 0; gx < 8; gx++) for (let gy = 0; gy < 4; gy++) lightMap(size, rp, gx * 125 + 60, gy * 135 + 60);
  }
  function renderBall(b) {
    const rp = Math.max(4, Math.round(R * scale)), size = rp * 2 + 2;
    let ent = ballCache.get(b);
    if (!ent || ent.size !== size) { const c = document.createElement('canvas'); c.width = c.height = size; ent = { c, g: c.getContext('2d'), size }; ent.img = ent.g.createImageData(size, size); ballCache.set(b, ent); b.dirty = true; }
    if (!b.dirty) return ent.c;
    b.dirty = false;
    const data = ent.img.data, m = b.rot, base = hex(COL[b.n]), iv = IVORY, g = glyph[b.n];
    const L = lightMap(size, rp, b.x, b.y), n = L.idx.length;
    const m0 = m[0], m1 = m[1], m2 = m[2], m3 = m[3], m4 = m[4], m5 = m[5], m6 = m[6], m7 = m[7], m8 = m[8];
    for (let k = 0; k < n; k++) {
      const dx = L.DX[k], dy = L.DY[k], nz = L.NZ[k];
      const bx = m0 * dx + m3 * dy + m6 * nz, by = m1 * dx + m4 * dy + m7 * nz, bz = m2 * dx + m5 * dy + m8 * nz;
      let c0 = base[0], c1 = base[1], c2 = base[2];
      if (b.n === 9 && !(bx < 0.5 && bx > -0.5)) { c0 = iv[0]; c1 = iv[1]; c2 = iv[2]; }
      // bi cái: 1 chấm đỏ (lăn theo bi)
      if (b.n === 0 && bz > .968) { const k = Math.min(1, (bz - .968) / .006); c0 = c0 * (1 - k) + .82 * k; c1 = c1 * (1 - k) + .08 * k; c2 = c2 * (1 - k) + .1 * k; }
      if (b.n > 0 && bz > COS31) {
        c0 = iv[0]; c1 = iv[1]; c2 = iv[2];
        const gx = Math.min(63, Math.max(0, ((bx / SIN31) * 0.5 + 0.5) * 63 | 0)), gy = Math.min(63, Math.max(0, ((by / SIN31) * 0.5 + 0.5) * 63 | 0));
        const a = g[gy * 64 + gx]; if (a > 0) { const r = 1 - a; c0 = c0 * r + 0.05 * a; c1 = c1 * r + 0.05 * a; c2 = c2 * r + 0.06 * a; }
      }
      const i = L.idx[k], A = L.A[k];
      data[i] = c0 * A + L.B0[k]; data[i + 1] = c1 * A + L.B1[k]; data[i + 2] = c2 * A + L.B2[k]; data[i + 3] = L.AL[k];
    }
    ent.g.putImageData(ent.img, 0, 0);
    return ent.c;
  }

  // ===================== dự đoán đường ngắm =====================
  function predict() {
    const cb = cueBall(), dx = Math.cos(S.aim), dy = Math.sin(S.aim);
    let best = null, tMin = Infinity;
    for (const o of onTable()) {
      if (o === cb) continue;
      const fx = cb.x - o.x, fy = cb.y - o.y, bq = fx * dx + fy * dy, cq = fx * fx + fy * fy - 4 * R * R, disc = bq * bq - cq;
      if (disc >= 0) { const t = -bq - Math.sqrt(disc); if (t > 0 && t < tMin) { tMin = t; best = o; } }
    }
    const lo = [CUSH + R, CUSH + R], hi = [TW - CUSH - R, TH - CUSH - R];
    let tW = Infinity, ax = null;
    for (const [t, a] of [[dx > 0 ? (hi[0] - cb.x) / dx : dx < 0 ? (lo[0] - cb.x) / dx : Infinity, 'x'], [dy > 0 ? (hi[1] - cb.y) / dy : dy < 0 ? (lo[1] - cb.y) / dy : Infinity, 'y']]) if (t < tW) { tW = t; ax = a; }
    if (best && tMin < tW) {
      const gx = cb.x + dx * tMin, gy = cb.y + dy * tMin, nx = (best.x - gx) / (2 * R), ny = (best.y - gy) / (2 * R), cut = dx * nx + dy * ny;
      const tx = dx - cut * nx, ty = dy - cut * ny, tl = Math.hypot(tx, ty) || 1;
      return { gx, gy, obj: best, on: [nx, ny], cut, cueDir: [tx / tl, ty / tl] };
    }
    return { gx: cb.x + dx * tW, gy: cb.y + dy * tW, rdx: ax === 'x' ? -dx : dx, rdy: ax === 'y' ? -dy : dy };
  }

  // ===================== vẽ khung hình =====================
  let cueDrawn = false;
  function ovClear() { if (octx && OV.dirty) { octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, ocv.width, ocv.height); OV.dirty = false; } }
  function draw(dt) {
    cueDrawn = false; ovClear();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const cb = cueBall(); if (!cb) return;
    const idle = !S.moving && !S.waiting && !S.over && !S.edit;
    if (S.edit) editDraw();
    if (S.ballInHand && S.kitchen && idle) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(HEAD_X, CUSH); ctx.lineTo(HEAD_X, TH - CUSH); ctx.stroke(); ctx.setLineDash([]); }
    if (S.shadows) for (const b of S.balls) {
      if (b.in && b.fall <= 0) continue;
      const k = b.in ? b.fall : 1, lp = LAMPS.reduce((a, l) => (Math.abs(l[0] - b.x) < Math.abs(a[0] - b.x) ? l : a));
      const ox = (b.x - lp[0]) * 0.012 + 2, oy = (b.y - lp[1]) * 0.012 + 3.5, x = b.in ? b.px : b.x, y = b.in ? b.py : b.y;
      const sr = R * 1.5 * k; ctx.drawImage(shadowSprite(), x + ox - sr, y + oy - sr, sr * 2, sr * 2);
    }
    const showAim = idle && !cb.in && S.aimAid && !S.paused;
    if (showAim) {
      const p = predict(), mine = myTurn();
      ctx.strokeStyle = S.locked ? 'rgba(246,198,74,.95)' : mine ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.4)'; ctx.lineWidth = S.locked ? 1.8 : 1.4;
      ctx.beginPath(); ctx.moveTo(cb.x + Math.cos(S.aim) * R, cb.y + Math.sin(S.aim) * R); ctx.lineTo(p.gx, p.gy); ctx.stroke();
      ctx.beginPath(); ctx.arc(p.gx, p.gy, R, 0, 7); ctx.stroke();
      if (S.pathAid) {
        if (p.obj) {
          // đường đi của bi mục tiêu: đậm và dài hơn cho dễ nhìn
          ctx.strokeStyle = p.obj.n === lowest() ? 'rgba(255,255,255,.95)' : 'rgba(255,107,107,.95)';
          const am = aimMul(S.turn), L1 = (40 + 110 * Math.max(0.15, p.cut)) / 1.4 * am * 1.35, lw0 = ctx.lineWidth;
          ctx.lineWidth = lw0; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 2; // cùng độ dày với đường bi cái
          ctx.beginPath(); ctx.moveTo(p.obj.x + p.on[0] * R, p.obj.y + p.on[1] * R); ctx.lineTo(p.obj.x + p.on[0] * (R + L1), p.obj.y + p.on[1] * (R + L1)); ctx.stroke();
          ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.lineWidth = lw0; ctx.lineCap = 'butt';
          ctx.strokeStyle = 'rgba(255,255,255,.35)'; const L2 = (70 * (1 - p.cut) + 10) / 1.4 * am;
          ctx.beginPath(); ctx.moveTo(p.gx, p.gy); ctx.lineTo(p.gx + p.cueDir[0] * L2, p.gy + p.cueDir[1] * L2); ctx.stroke();
        } else { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(p.gx, p.gy); ctx.lineTo(p.gx + p.rdx * 50 * aimMul(S.turn), p.gy + p.rdy * 50 * aimMul(S.turn)); ctx.stroke(); }
      }
    }
    if (idle && lowest()) {
      const t = S.balls.find((b) => b.n === lowest() && !b.in);
      if (t) { const a = 0.5 + 0.4 * Math.sin(performance.now() / 220); ctx.strokeStyle = 'rgba(246,198,74,' + a + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(t.x, t.y, R + 4, 0, 7); ctx.stroke(); }
    }
    for (const b of S.balls) {
      if (b.in) {
        if (b.fall <= 0) continue;
        b.fall = Math.max(0, b.fall - dt * 4); const k = b.fall, x = b.px, y = b.py;
        ctx.globalAlpha = k; ctx.drawImage(renderBall(b), x - R * k, y - R * k, 2 * R * k, 2 * R * k); ctx.globalAlpha = 1; continue;
      }
      ctx.drawImage(renderBall(b), b.x - R - 1 / scale, b.y - R - 1 / scale, 2 * R + 2 / scale, 2 * R + 2 / scale);
    }
    // con trỏ chuột: mức Cao hiện bình thường (cơ đi đúng theo chuột); mức thấp hơn ẩn con trỏ khi ngắm để không lệch với cơ
    {
      const nearCb = S.ballInHand && S.ptr && Math.hypot(S.ptr[0] - cb.x, S.ptr[1] - cb.y) < R * 2.2;
      const own = S.vp && S.hover && S.aimSens < 1;
      const want = own ? 'none' : S.placing || nearCb ? 'grab' : '';
      if (cv.style.cursor !== want) cv.style.cursor = want;
      ownCursor = own;
    }
    if (S.vc && S.ballInHand && idle && myTurn()) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(S.vc[0], S.vc[1], 5, 0, 7); ctx.moveTo(S.vc[0] - 9, S.vc[1]); ctx.lineTo(S.vc[0] + 9, S.vc[1]); ctx.moveTo(S.vc[0], S.vc[1] - 9); ctx.lineTo(S.vc[0], S.vc[1] + 9); ctx.stroke(); }
    if (S.ballInHand && idle && !S.pending) { ctx.strokeStyle = 'rgba(95,224,143,.9)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(cb.x, cb.y, R + 6, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    // cơ
    if ((idle || S.pending) && !cb.in && !S.paused) {
      const CQ = CUES[S.cues[S.turn]] || CUES[0], C = CQ.chest ? chestSprite(CQ.chest) : img(CQ.src);
      let pull = S.power * 90;
      if (S.cueAnim > 0) {
        S.cueAnim -= dt * 9; pull = Math.max(0, S.cueAnim) * S.power * 90 - 4;
        if (S.cueAnim <= 0) { S.cueAnim = 0; const p = S.pending; S.pending = null; if (p) shoot(p); }
      }
      const ang = S.aim + Math.PI, tipD = R + 5 + pull, tx = cb.x - Math.cos(S.aim) * tipD, ty = cb.y - Math.sin(S.aim) * tipD;
      if (C.complete && C.naturalWidth) {
        const CS = S.shadows && cueShadow(C); if (CS) { ctx.save(); ctx.translate(tx + 6, ty + 9); ctx.rotate(ang); ctx.globalAlpha = 0.35; ctx.drawImage(CS, -5 - 12, -8 - 12, 480 + 24, 16 + 24); ctx.restore(); }
        const g = octx || ctx; if (octx) { g.setTransform(OV.d * OV.k, 0, 0, OV.d * OV.k, OV.d * OV.x, OV.d * OV.y); OV.dirty = true; }
        g.save(); g.translate(tx, ty); g.rotate(ang); if (CQ.chest && CQ.chest.lim) window.BTLimited.draw(g, CQ.chest.lim, performance.now(), -5, -8, 0.25, { power: S.power }); else { g.drawImage(C, -5, -8, 480, 16); if (CQ.chest && CQ.chest.tier >= 2) window.BTCues.effects(g, CQ.chest, performance.now(), -5, -8, 0.25); } g.restore();
        cueDrawn = true;
      }
    }
    // hiệu ứng cơ LIMITED (lúc đánh, bi vào lỗ) vẽ trên lớp phủ toàn màn hình nên không bị giới hạn trong mặt bàn
    { const c = CUES[S.shotCue], L = c && c.chest && c.chest.lim, live = S.pfx && S.pfx.length, now = performance.now(), hit = L && S.shotAt && S.shotXY && now - S.shotAt < 1700;
      if (fctx && fDirty) { fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.clearRect(0, 0, fcv.width, fcv.height); fDirty = false; }
      if ((hit || live) && window.BTLimited) { const g = fctx || octx || ctx; if (g !== ctx) { g.setTransform(OV.d * OV.k, 0, 0, OV.d * OV.k, OV.d * OV.x, OV.d * OV.y); if (g === fctx) fDirty = true; else OV.dirty = true; }
        if (hit && window.BTLimited.strike) window.BTLimited.strike(L.id, g, S.shotXY[0], S.shotXY[1], now - S.shotAt, 0.25);
        if (live) { S.pfx = S.pfx.filter((f) => now - f.t0 < 2800); S.pfx.forEach((f) => window.BTLimited.pocket(f.id, g, f.x, f.y, now - f.t0, f.r * .8, 'tam')); } } }
    // con trỏ riêng vẽ sau cùng (nằm trên cơ và bi)
    if (ownCursor && S.vp) {
        const k = 1 / (scale / dpr), x = S.vp[0], y = S.vp[1]; // 1 điểm ảnh màn hình theo đơn vị bàn
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 17); ctx.lineTo(4.2, 13); ctx.lineTo(7.2, 19.5); ctx.lineTo(9.8, 18.4); ctx.lineTo(6.9, 12); ctx.lineTo(12.3, 12); ctx.closePath();
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1;
        ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke(); ctx.restore();
    }
  }

  // ===================== đối thủ máy (AI) =====================
  // Bot tự mô phỏng các cú định đánh bằng chính vật lý của game (chỉ trong "đầu" bot, không vẽ ra),
  // chấm điểm kết quả: vào bi, phạm lỗi, vị trí bi trắng cho cú sau, hoặc phòng thủ.
  let aiBusy = false, aiShot = null, planner = null;
  function aiReset() { aiBusy = false; aiShot = null; planner = null; aiPh = 0; aiTL = null; aiStart = null; }
  function segBlocked(x1, y1, x2, y2, ignore, list) {
    const ex = x2 - x1, ey = y2 - y1, L2 = ex * ex + ey * ey || 1;
    for (const o of list || onTable()) {
      if (ignore.includes(o) || o.in) continue;
      let t = ((o.x - x1) * ex + (o.y - y1) * ey) / L2; t = Math.max(0, Math.min(1, t));
      if (Math.hypot(o.x - (x1 + ex * t), o.y - (y1 + ey * t)) < 2 * R + 1) return true;
    }
    return false;
  }
  // độ dễ của cú đánh bi tgt từ vị trí bi trắng (cx,cy): 0 (không có đường) .. 1 (thẳng, gần, trống)
  function shotEase(cx, cy, tgt, list) {
    let best = 0;
    for (const [px, py] of POCKETS) {
      const dxp = px - tgt.x, dyp = py - tgt.y, dp = Math.hypot(dxp, dyp); if (!dp) continue;
      const ux = dxp / dp, uy = dyp / dp, gx = tgt.x - ux * 2 * R, gy = tgt.y - uy * 2 * R;
      const adx = gx - cx, ady = gy - cy, ad = Math.hypot(adx, ady); if (ad < 1) continue;
      const cut = (adx / ad) * ux + (ady / ad) * uy; if (cut < 0.25) continue;
      if (segBlocked(cx, cy, gx, gy, [tgt], list.filter((o) => o.n !== 0)) || segBlocked(tgt.x, tgt.y, px, py, [tgt], list.filter((o) => o.n !== 0))) continue;
      const e = Math.pow(cut, 1.6) * (1 - Math.min(0.6, (ad + dp) / 2200));
      if (e > best) best = e;
    }
    return best;
  }
  function cloneBalls() { return onTable().map((b) => ({ n: b.n, x: b.x, y: b.y, vx: 0, vy: 0, sx: 0, sy: 0, side: 0, in: false, fall: 0, px: 0, py: 0 })); }
  function simulate(p) {
    const list = cloneBalls(), cue = list.find((b) => b.n === 0);
    if (p.cx != null) { cue.x = p.cx; cue.y = p.cy; }
    launch(cue, p);
    const r = { first: null, potted: [] };
    const ev = { rotate: false, rail: () => {}, hit: (a, c) => { if (r.first == null) { const cb = a.n === 0 ? a : c.n === 0 ? c : null; if (cb) r.first = (cb === a ? c : a).n; } },
      pot: (b) => { b.in = true; b.vx = b.vy = b.sx = b.sy = 0; r.potted.push(b.n); } };
    for (let i = 0; i < 6000; i++) {
      physStep(list.filter((b) => !b.in), PHYS_DT, ev);
      if (i % 30 === 29 && !list.some((b) => !b.in && (b.vx || b.vy))) break;
    }
    r.list = list.filter((b) => !b.in); r.cue = list.find((b) => b.n === 0); return r;
  }
  function scoreShot(p, low) {
    const r = simulate(p), scratch = r.potted.includes(0), legal = !scratch && r.first === low;
    if (scratch) return -120;
    if (!legal) return r.first == null ? -90 : -70;
    if (r.potted.includes(9)) return 1000;
    const rest = r.list.filter((b) => b.n > 0);
    const potted = r.potted.filter((n) => n > 0).length;
    if (potted) {
      const nl = rest.length ? rest.reduce((m, b) => (b.n < m.n ? b : m)) : null;
      return 60 * potted + (nl ? 70 * shotEase(r.cue.x, r.cue.y, nl, r.list) : 0);
    }
    // không vào: phòng thủ, đối thủ càng khó đánh càng tốt
    const tl = rest.reduce((m, b) => (b.n < m.n ? b : m), rest[0]);
    return 5 - 40 * (tl ? shotEase(r.cue.x, r.cue.y, tl, r.list) : 0);
  }
  function makePlanner() {
    const cb = cueBall(), low = lowest(), tgt = S.balls.find((b) => b.n === low && !b.in);
    const skill = S.aiSkill || 0.6, cands = [];
    if (!cb || !tgt) return null;
    // phá bi: đặt bi trắng giữa đầu bàn, đánh mạnh vào bi 1
    if (S.isBreak) {
      const cy = 270 + (Math.random() * 2 - 1) * 30, cx = HEAD_X - 40;
      return { done: true, best: Object.assign({ aim: Math.atan2(tgt.y - cy, tgt.x - cx), power: 0.96 + Math.random() * 0.04, spin: [0, 0], cx, cy }, cueStats(1)) };
    }
    // vị trí bi trắng: nếu được đặt tự do thì chọn vài chỗ tốt nhất
    let spots = [[cb.x, cb.y]];
    if (S.ballInHand) {
      const maxX = S.kitchen ? HEAD_X : TW - CUSH - R, opts = [];
      const free = (x, y) => x >= CUSH + R && x <= maxX && y >= CUSH + R && y <= TH - CUSH - R && !onTable().some((o) => o !== cb && Math.hypot(o.x - x, o.y - y) < 2 * R + 2);
      for (const [px, py] of POCKETS) {
        const ang = Math.atan2(tgt.y - py, tgt.x - px);
        for (const d of [80, 130, 190, 260]) for (const off of [0, -0.25, 0.25]) {
          const x = tgt.x + Math.cos(ang + off) * d, y = tgt.y + Math.sin(ang + off) * d;
          if (free(x, y)) opts.push([x, y, shotEase(x, y, tgt, onTable().filter((o) => o !== cb))]);
        }
      }
      opts.sort((a, b2) => b2[2] - a[2]);
      spots = opts.slice(0, 3).map((o) => [o[0], o[1]]);
      if (!spots.length) spots = [[cb.x, cb.y]];
    }
    const powers = skill > 0.75 ? [0.32, 0.48, 0.66, 0.88] : [0.36, 0.55, 0.78];
    // trô (xoáy đáy), xoáy đầu, xoáy ngang để chỉnh bi cái cho cú sau
    const spins = skill > 0.7 ? [[0, 0], [0, -0.6], [0, -0.3], [0, 0.45], [-0.5, 0], [0.5, 0], [-0.4, -0.35], [0.4, -0.35]] : [[0, 0], [0, -0.55], [0, 0.45], [-0.45, 0], [0.45, 0]];
    for (const [cx, cy] of spots) {
      for (const [px, py] of POCKETS) {
        const dxp = px - tgt.x, dyp = py - tgt.y, dp = Math.hypot(dxp, dyp), ux = dxp / dp, uy = dyp / dp;
        const gx = tgt.x - ux * 2 * R, gy = tgt.y - uy * 2 * R, adx = gx - cx, ady = gy - cy, ad = Math.hypot(adx, ady);
        if (ad < 1 || (adx / ad) * ux + (ady / ad) * uy < 0.12) continue;
        const aim = Math.atan2(ady, adx);
        for (const pw of powers) for (const sp of spins) cands.push(Object.assign({ aim, power: pw, spin: sp, cx, cy }, cueStats(1)));
      }
      // cú phòng thủ: chạm thẳng/chạm mỏng bi mục tiêu với lực nhẹ
      const dA = Math.atan2(tgt.y - cy, tgt.x - cx), dd = Math.hypot(tgt.x - cx, tgt.y - cy);
      for (const off of [0, 0.7, -0.7]) for (const pw of [0.22, 0.32, 0.45]) cands.push(Object.assign({ aim: dA + Math.asin(Math.max(-1, Math.min(1, off * 2 * R / Math.max(dd, 2 * R + 1)))), power: pw, spin: [0, 0], cx, cy }, cueStats(1)));
    }
    return { cands, i: 0, scored: [], done: false, low };
  }
  // ---- luồng phụ cho bot: mô phỏng chạy song song, không làm giật khung hình ----
  let aiWorker = null, aiWorkerOk = true, aiReqId = 0;
  function workerSrc() {
    const C = { R, TW, TH, CUSH, PHYS_DT, MU_SLIDE, MU_ROLL, E_BALL, E_RAIL, E_JAW };
    return 'const {R,TW,TH,CUSH,PHYS_DT,MU_SLIDE,MU_ROLL,E_BALL,E_RAIL,E_JAW}=' + JSON.stringify(C) + ';\n' +
      'const SEG=' + JSON.stringify(SEG) + ', POCKETS=' + JSON.stringify(POCKETS) + ';\n' +
      'function mat3(){return [1,0,0,0,1,0,0,0,1]} function mul(a){return a}\n' +
      PHYS_SRC + '\n' + LAUNCH_SRC + '\n' + `
function blocked(x1,y1,x2,y2,ign,list){const ex=x2-x1,ey=y2-y1,L2=ex*ex+ey*ey||1;for(const o of list){if(o.in||ign.includes(o))continue;let t=((o.x-x1)*ex+(o.y-y1)*ey)/L2;t=Math.max(0,Math.min(1,t));if(Math.hypot(o.x-(x1+ex*t),o.y-(y1+ey*t))<2*R+1)return true;}return false;}
function ease(cx,cy,tgt,list){const obs=list.filter(o=>o.n!==0);let best=0;for(const [px,py] of POCKETS){const dxp=px-tgt.x,dyp=py-tgt.y,dp=Math.hypot(dxp,dyp);if(!dp)continue;const ux=dxp/dp,uy=dyp/dp,gx=tgt.x-ux*2*R,gy=tgt.y-uy*2*R,adx=gx-cx,ady=gy-cy,ad=Math.hypot(adx,ady);if(ad<1)continue;const cut=(adx/ad)*ux+(ady/ad)*uy;if(cut<0.25)continue;if(blocked(cx,cy,gx,gy,[tgt],obs)||blocked(tgt.x,tgt.y,px,py,[tgt],obs))continue;const e=Math.pow(cut,1.6)*(1-Math.min(0.6,(ad+dp)/2200));if(e>best)best=e;}return best;}
function sim(balls,p){const list=balls.map(b=>({n:b.n,x:b.x,y:b.y,vx:0,vy:0,sx:0,sy:0,side:0,in:false,fall:0,px:0,py:0}));const cue=list.find(b=>b.n===0);if(p.cx!=null){cue.x=p.cx;cue.y=p.cy;}launch(cue,p);
 const r={first:null,potted:[]};const ev={rotate:false,rail(){},hit(a,c){if(r.first==null){const cb=a.n===0?a:c.n===0?c:null;if(cb)r.first=(cb===a?c:a).n;}},pot(b){b.in=true;b.vx=b.vy=b.sx=b.sy=0;r.potted.push(b.n);}};
 let act=list.slice();for(let i=0;i<6000;i++){physStep(act,PHYS_DT,ev);if(r.potted.length)act=act.filter(b=>!b.in);if(i%30===29&&!act.some(b=>b.vx||b.vy))break;}
 r.list=list.filter(b=>!b.in);r.cue=list.find(b=>b.n===0);return r;}
function score(balls,p,low){const r=sim(balls,p),scr=r.potted.includes(0),legal=!scr&&r.first===low;if(scr)return -120;if(!legal)return r.first==null?-90:-70;if(r.potted.includes(9))return 1000;
 const rest=r.list.filter(b=>b.n>0),pot=r.potted.filter(n=>n>0).length;if(pot){const nl=rest.length?rest.reduce((m,b)=>b.n<m.n?b:m):null;return 60*pot+(nl?70*ease(r.cue.x,r.cue.y,nl,r.list):0);}
 const tl=rest.reduce((m,b)=>b.n<m.n?b:m,rest[0]);return 5-40*(tl?ease(r.cue.x,r.cue.y,tl,r.list):0);}
onmessage=(e)=>{const {id,balls,cands,low,noise}=e.data;const sc=cands.map(c=>[score(balls,c,low),c]);sc.sort((a,b)=>b[0]-a[0]);
 const top=sc.slice(0,6).map(t=>{let n=0;for(const sg of [-1,1])n+=score(balls,Object.assign({},t[1],{aim:t[1].aim+sg*noise}),low);return [(t[0]+n)/3+Math.min(t[0],n/2)*0.3,t[1]];}).sort((a,b)=>b[0]-a[0]);
 postMessage({id,ranked:top});};`;
  }
  function getWorker() {
    if (aiWorker || !aiWorkerOk) return aiWorker;
    // ưu tiên file ai-worker.js (chạy ổn định ở mọi bản), không được thì dựng từ mã trong bộ nhớ
    const mk = (u) => { const w = new Worker(u); return w; };
    try { try { aiWorker = mk('ai-worker.js'); } catch (e1) { aiWorker = mk(URL.createObjectURL(new Blob([workerSrc()], { type: 'text/javascript' }))); } aiWorker.onerror = () => { aiWorkerOk = false; aiWorker = null; if (planner && planner.async && !planner.done) { planner.async = false; planner.started = true; } }; }
    catch (e) { aiWorkerOk = false; aiWorker = null; }
    return aiWorker;
  }
  function plannerAsync(pl) {
    const w = getWorker(); if (!w) return false;
    const id = ++aiReqId, skill = S.aiSkill || 0.6;
    pl.async = true;
    w.onmessage = (e) => {
      if (e.data.id !== aiReqId || planner !== pl) return;
      const ranked = e.data.ranked;
      let pick = 0; if (Math.random() > skill && ranked.length > 2) pick = 1 + Math.floor(Math.random() * 2);
      const ch = ranked[pick] || ranked[0];
      if (ch) pl.best = humanize(Object.assign({}, ch[1], { spin: ch[1].spin.slice() }), skill);
      pl.done = true;
    };
    w.postMessage({ id, balls: onTable().map((b) => ({ n: b.n, x: b.x, y: b.y })), cands: pl.cands, low: pl.low, noise: Math.max(0.004, (1 - skill) * 0.022) });
    return true;
  }
  function plannerStep(pl, budgetMs) {
    if (pl.async) return;
    if (!pl.started) { pl.started = true; if (plannerAsync(pl)) return; }
    const t0 = performance.now(), skill = S.aiSkill || 0.6, noise = Math.max(0.004, (1 - skill) * 0.022);
    // vòng 1: chấm tất cả cú với cú đánh chuẩn
    while (pl.i < pl.cands.length && performance.now() - t0 < budgetMs) { const c = pl.cands[pl.i++]; pl.scored.push([scoreShot(c, pl.low), c]); }
    if (pl.i < pl.cands.length) return;
    // vòng 2: 6 cú tốt nhất được thử lại khi tay hơi lệch, chọn cú vẫn tốt khi đánh lệch
    if (!pl.top) { pl.scored.sort((x, y) => y[0] - x[0]); pl.top = pl.scored.slice(0, 6).map((x) => [x[0], x[1], 0]); pl.j = 0; }
    while (pl.j < pl.top.length * 2 && performance.now() - t0 < budgetMs) {
      const t = pl.top[pl.j >> 1], sg = pl.j & 1 ? 1 : -1;
      t[2] += scoreShot(Object.assign({}, t[1], { aim: t[1].aim + sg * noise }), pl.low); pl.j++;
    }
    if (pl.j < pl.top.length * 2) return;
    const ranked = pl.top.map((t) => [(t[0] + t[2]) / 3 + Math.min(t[0], t[2] / 2) * 0.3, t[1]]).sort((x, y) => y[0] - x[0]);
    let pick = 0; if (Math.random() > skill && ranked.length > 2) pick = 1 + Math.floor(Math.random() * 2);
    const chosen = ranked[pick] || ranked[0];
    if (!chosen) { pl.done = true; return; }
    pl.best = humanize(Object.assign({}, chosen[1], { spin: chosen[1].spin.slice() }), skill); pl.done = true;
  }
  const angDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  // ---- tay người: sai số theo độ khó cú đánh (góc cắt, khoảng cách), không đều như máy ----
  function shotDifficulty(p) {
    const low = lowest(), t = S.balls.find((b) => b.n === low && !b.in); if (!t) return 0.3;
    const dx = t.x - p.cx, dy = t.y - p.cy, dist = Math.hypot(dx, dy), cut = Math.abs(angDiff(Math.atan2(dy, dx), p.aim));
    let pd = 1e9; for (const [px, py] of POCKETS) pd = Math.min(pd, Math.hypot(px - t.x, py - t.y));
    return Math.min(1.4, (cut / 1.1) * 0.55 + Math.min(1, dist / 650) * 0.3 + Math.min(1, pd / 650) * 0.25);
  }
  function humanize(best, skill) {
    const d = shotDifficulty(best), g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; // gần chuẩn Gauss
    best.diff = d;
    best.aim += g() * (1 - skill) * 0.02 * (0.45 + d);
    best.power = Math.max(0.15, Math.min(1, best.power * (1 + g() * (1 - skill) * 0.12)));
    best.spin = [Math.max(-0.9, Math.min(0.9, best.spin[0] + g() * (1 - skill) * 0.12)), Math.max(-0.9, Math.min(0.9, best.spin[1] + g() * (1 - skill) * 0.12))];
    return best;
  }
  // ---- dòng thời gian động tác của bot ----
  let aiPh = 0, aiT = 0, aiFrom = 0, aiCb0 = null, aiMin = 0, aiLook = [], aiTL = null, aiSeg = 0, aiSegT = 0, aiStart = null;
  const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const rr = (a, b) => a + Math.random() * (b - a);
  function buildTimeline(p, cb) {
    const tl = [], d = p.diff || 0.4, brk = S.isBreak, sg = Math.random() < 0.5 ? -1 : 1;
    if (S.ballInHand) {
      const ox = rr(-18, 18), oy = rr(-18, 18);
      tl.push({ dur: rr(0.45, 0.75), cb: [p.cx + ox, p.cy + oy] }, { dur: rr(0.1, 0.25) }, { dur: rr(0.25, 0.4), cb: [p.cx, p.cy] }, { dur: rr(0.1, 0.2) });
    }
    const over = brk ? 0.02 : rr(0.035, 0.11) * (0.6 + d);
    tl.push({ dur: rr(0.4, 0.7) + Math.abs(angDiff(S.aim, p.aim)) * 0.25, aim: p.aim + sg * over, spin: [p.spin[0] * 0.5, p.spin[1] * 0.5] });
    tl.push({ dur: rr(0.12, 0.3) });
    if (!brk) {
      const fixes = d > 0.6 ? 3 : 2;
      for (let i = 1; i <= fixes; i++) { tl.push({ dur: rr(0.18, 0.32), aim: p.aim + sg * over * Math.pow(-0.35, i), spin: i === fixes ? p.spin : null }); tl.push({ dur: rr(0.08, 0.22) + d * 0.12 }); }
    }
    tl.push({ dur: 0.14, aim: p.aim, spin: p.spin });
    // nhịp tập cơ: 2–3 lần đẩy thử trước khi đánh
    tl.push({ dur: rr(0.15, 0.35) + d * 0.35, trem: 0.5 });            // dừng lấy tập trung
    tl.push({ dur: 0.28 + p.power * 0.45, power: p.power });           // kéo cơ hết lực cần
    tl.push({ dur: rr(0.08, 0.18) });
    return tl;
  }
  function aiTick(dt) {
    if (S.mode !== 'ai' || S.turn !== 1 || S.over || S.paused) { if (S.turn !== 1) { aiBusy = false; planner = null; aiTL = null; } return; }
    if (S.rackEnd || S.moving || S.waiting || S.pending || S.cueAnim > 0 || !S.balls.length) return;
    const cb = cueBall();
    if (!aiBusy) {
      planner = makePlanner(); if (!planner) return;
      aiBusy = true; aiPh = -1; aiT = 0; aiFrom = S.aim; aiCb0 = [cb.x, cb.y]; aiTL = null;
      // nhìn quanh bàn: bi mục tiêu, vài bi khác, lỗ gần bi mục tiêu
      const low = lowest(), t = S.balls.find((b) => b.n === low && !b.in), others = onTable().filter((b) => b.n > 0 && b !== t).sort(() => Math.random() - 0.5).slice(0, 2);
      aiLook = []; if (t) aiLook.push(Math.atan2(t.y - cb.y, t.x - cb.x)); others.forEach((o) => aiLook.push(Math.atan2(o.y - cb.y, o.x - cb.x))); if (t) aiLook.push(Math.atan2(t.y - cb.y, t.x - cb.x) + rr(-0.15, 0.15));
      aiMin = S.isBreak ? rr(0.5, 0.9) : rr(0.8, 1.4);
      return;
    }
    aiT += dt;
    if (aiPh === -1) { // suy tính + liếc nhìn
      if (!planner.done && planner.async && aiT > 12) { aiWorkerOk = false; aiWorker = null; planner.async = false; planner.started = true; } // luồng phụ không trả lời: tự tính tiếp
      if (!planner.done) plannerStep(planner, 5);
      const slot = 0.75, i = Math.min(aiLook.length - 1, Math.floor(aiT / slot)), k = Math.min(1, (aiT - i * slot) / 0.4);
      if (aiLook.length) { const from = i === 0 ? aiFrom : aiLook[i - 1], to = aiLook[i]; S.aim = from + angDiff(from, to) * ease(k) + Math.sin(aiT * 5.3) * 0.002; }
      if (planner.done) {
        if (!aiStart) { aiShot = planner.best; if (!aiShot) { aiBusy = false; planner = null; return; } aiMin += (aiShot.diff || 0.3) * 1.4 + (S.aiSkill > 0.9 ? 0.3 : 0); aiStart = true; }
        if (aiT >= aiMin) { planner = null; aiStart = null; aiTL = buildTimeline(aiShot, cb); aiSeg = 0; aiSegT = 0; aiPh = 1; aiFrom = S.aim;
          aiTL.forEach((s) => { s.a0 = null; }); }
      }
      return;
    }
    // chạy dòng thời gian
    const s = aiTL[aiSeg];
    if (!s) return;
    if (aiSegT === 0) { s.a0 = S.aim; s.p0 = S.power; s.s0 = S.spin.slice(); s.c0 = [cb.x, cb.y]; if (s.power != null || s.trem) S.locked = true; }
    aiSegT += dt; const k = Math.min(1, aiSegT / s.dur), e = ease(k);
    if (s.cb && S.ballInHand) { cb.x = s.c0[0] + (s.cb[0] - s.c0[0]) * e; cb.y = s.c0[1] + (s.cb[1] - s.c0[1]) * e; cb.dirty = true; }
    if (s.aim != null) S.aim = s.a0 + angDiff(s.a0, s.aim) * e;
    if (s.trem) S.aim = aiShot.aim + Math.sin(aiSegT * 13 + aiSeg) * 0.0015 * s.trem;
    if (s.spin) { S.spin = [s.s0[0] + (s.spin[0] - s.s0[0]) * e, s.s0[1] + (s.spin[1] - s.s0[1]) * e]; hooks.spin && hooks.spin(S.spin); }
    if (s.power != null) { S.power = s.p0 + (s.power - s.p0) * e; hooks.power && hooks.power(S.power); }
    if (k >= 1) { aiSeg++; aiSegT = 0; }
    if (aiSeg >= aiTL.length) {
      const p = aiShot; aiShot = null; aiBusy = false; aiTL = null; S.locked = false;
      if (S.ballInHand) { cb.x = p.cx; cb.y = p.cy; cb.dirty = true; }
      S.aim = p.aim; S.power = p.power; S.spin = p.spin.slice(); hooks.spin && hooks.spin(S.spin);
      S.pending = Object.assign({ aim: p.aim, power: p.power, spin: p.spin.slice(), cx: cb.x, cy: cb.y }, cueStats(1)); S.cueAnim = 1;
    }
  }

  // ===================== vòng lặp =====================
  let last = performance.now(), running = false, fpsAcc = 0, fpsN = 0;
  let lastDraw = 0;
  const tune = { n: 0, t: 0, bad: 0 };
  function autoTune(ms) { // chỉ chạy khi đang thấy bàn; đo 3 giây một lần, hạ mức nếu khung hình quá chậm
    if (S.gfxMode !== 'auto' || S.fpsCap) return;
    tune.n++; tune.t += ms; if (ms > 24) tune.bad++;
    if (tune.t < 3000) return;
    const avg = tune.t / tune.n, slow = avg > 19.5 || tune.bad / tune.n > 0.2; tune.n = 0; tune.t = 0; tune.bad = 0;
    if (slow && S.gfx !== 'low') { S.gfx = S.gfx === 'high' ? 'mid' : 'low'; S.gfxAuto = S.gfx; try { localStorage.setItem('bt-gfxauto', S.gfx); } catch (e) {} lastFit = ''; fit(); }
  }
  function frame(now) {
    // giới hạn FPS theo nhịp đều (không bị tụt còn một nửa khi thời điểm khung hình bị lệch nhẹ)
    if (S.fpsCap > 0) { const iv = 1000 / S.fpsCap; if (now - lastDraw < iv - 3) { requestAnimationFrame(frame); return; } lastDraw = now - lastDraw > iv * 2 ? now : lastDraw + iv; }
    else lastDraw = now;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    clockTick(dt);
    aimFollow(dt);
    if (S.moving) {
      S.acc += dt; let n = 0;
      while (S.acc >= PHYS_DT && n < 60) { step(PHYS_DT); S.acc -= PHYS_DT; n++; }
      const any = onTable().some((b) => b.vx || b.vy);
      if (!any && S.balls.every((b) => !b.in || b.fall <= 0)) {
        if (S.mode !== 'online' || (S.shot && S.shot.shooter === S.me)) endShot();
        else { S.moving = false; S.waiting = true; }
      }
    }
    if (S.mode === 'ai') aiTick(dt);
    smoothRemote(dt);
    fpsAcc += dt; fpsN++; if (fpsAcc >= 0.5) { S.fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
    if (cv && cv.offsetParent) { draw(dt); if (!document.hidden) autoTune(Math.min(100, (now - (frame.p || now)))); }
    frame.p = now;
    requestAnimationFrame(frame);
  }
  // Bố cục tự thích ứng: mọi kích thước tính từ màn hình thật (không cố định)
  let safeProbe = null, lastFit = '';
  function safeArea() {
    if (!safeProbe) { safeProbe = document.createElement('div'); safeProbe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.appendChild(safeProbe); }
    if (window.__SA) return window.__SA;
    const c = getComputedStyle(safeProbe); return { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 };
  }
  function fit() {
    if (!cv || !cv.parentElement) return;
    const st = cv.parentElement, scr = st.parentElement, top = document.getElementById('gTop');
    const W = innerWidth, H = innerHeight; if (!W || !H) return;
    const sa = safeArea(), touch = S.touch;
    let u = Math.min(W / 1366, H / 768); if (touch && W < 1100) u *= 1.18;
    u = Math.min(u, (W - sa.l - sa.r) / 1180, 2.4); u = Math.max(u, 0.42);
    scr.style.setProperty('--u', u.toFixed(4));
    // nền quanh bàn: ánh sáng xám bạc (theo bàn Platinum), dùng chung cho mọi bàn
    { const t = TABLES[1], hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), f = hx(t.felt), d = [13, 18, 26];
      const mix = (k) => 'rgb(' + f.map((v, i) => Math.round(v * k + d[i] * (1 - k))).join(',') + ')';
      if (scr.dataset.bg !== t.felt) { scr.dataset.bg = t.felt; scr.style.background = 'radial-gradient(ellipse 72% 78% at 50% 48%,' + mix(0.62) + ' 0%,' + mix(0.4) + ' 45%,' + mix(0.2) + ' 85%,' + mix(0.12) + ' 100%)'; } }
    if (top) top.style.top = ((sa.t + 8 * u) / u) + 'px';
    const topH = (top ? top.getBoundingClientRect().height : 48 * u) + sa.t + 8 * u;
    const pw = (touch ? 54 : 58) * u, cw = (touch ? 64 : 58) * u, gap = (touch ? 12 : 22) * u, bot = touch ? Math.max(sa.b, 14 * u) + 8 * u : sa.b + Math.max(26 * u, 26);
    const TW_ = 46 * u; // PC: ống bi dọc thay chỗ thanh lực
    const sideL = touch ? Math.max(sa.l, 6 * u) + gap * 2 + (S.powSide === 'right' ? cw : pw) : Math.max(sa.l, 6 * u) + gap * 2 + pw, sideR = touch ? Math.max(sa.r, 6 * u) + gap * 2 + (S.powSide === 'right' ? pw : cw) : Math.max(sa.r, 6 * u) + gap * 2 + cw + 12 * u + TW_;
    const trayH = touch ? 34 * u : 0, trayGap = touch ? 6 * u : 0; // điện thoại: ống bi nằm ngang dưới bàn
    const availW = W - sideL - sideR, availH = H - topH - bot - 8 * u - trayH - trayGap;
    // điện thoại: cắt bớt phần khung gỗ ngoài cùng để mặt bàn và bi to hơn (vẫn thấy đủ lỗ)
    const CROP = touch ? 15 : 0, VW = TW - 2 * CROP, VH = TH - 2 * CROP;
    let w = Math.min(availW, availH * VW / VH), h = w * VH / VW;
    w = Math.max(w, 200); h = w * VH / VW;
    const x = Math.max(sideL, Math.min((W - w) / 2, W - sideR - w)), y = topH + 8 * u + Math.max(0, (availH - h) / 2);
    { const k = w / VW, cp = CROP * k; // phần tử bàn vẽ đủ cả khung, rồi che phần bị cắt
      st.style.left = (x - cp) + 'px'; st.style.top = (y - cp) + 'px'; st.style.width = (w + 2 * cp) + 'px'; st.style.height = (h + 2 * cp) + 'px';
      st.style.clipPath = CROP ? 'inset(' + cp.toFixed(1) + 'px round ' + (10 * u).toFixed(1) + 'px)' : ''; }
    // thanh lực và cột điều khiển bám sát hai bên bàn
    const pc = document.getElementById('powCol'), cc = document.getElementById('ctlCol');
    const L = (el, left, tp, wd, ht) => { if (!el) return; el.style.left = left + 'px'; el.style.top = tp + 'px'; el.style.width = wd + 'px'; el.style.height = ht + 'px'; };
    const pLeft = S.powSide === 'right' ? x + w + gap : x - gap - pw, cLeft = S.powSide === 'right' ? x - gap - cw : x + w + gap;
    // điện thoại: đặt thanh lực và cột điều khiển ở giữa khoảng trống hai bên bàn
    let pL = pLeft, cL = cLeft;
    if (touch) {
      const lo = Math.max(sa.l, 6 * u), hi = W - Math.max(sa.r, 6 * u), mid = (a0, a1, ww) => Math.max(a0, Math.min(a1 - ww, (a0 + a1 - ww) / 2));
      if (S.powSide === 'right') { pL = mid(x + w + 8 * u, hi, pw); cL = mid(lo, x - 8 * u, cw); } else { pL = mid(lo, x - 8 * u, pw); cL = mid(x + w + 8 * u, hi, cw); }
    }
    if (pc) pc.style.display = '';
    { ['fine', 'fineCap'].forEach((k) => { const fe = document.getElementById(k); if (fe) fe.style.display = touch ? '' : 'none'; }); }
    if (touch) { const ph = h * 0.66; L(pc, pL, y + (h - ph) / 2, pw, ph); }
    else { pL = x - gap - pw; cL = x + w + gap; L(pc, pL, y + h * 0.02, pw, h * 0.96); }
    if (touch) { const ct = sa.t + 6 * u, cb = y + h + trayGap + trayH; L(cc, cL, ct, cw, cb - ct); } // điện thoại: cột phải cao từ thanh trên tới đáy, con lăn dài gần hết chiều cao
    else L(cc, cL, y + 2 * u, cw, h - 2 * u);
    // thanh trên cùng không được đè lên cột điều khiển (nút cài đặt từng nằm đè lên chỗ chỉnh điểm đánh bi cái)
    { const gt = document.getElementById('gTop'); if (gt) { const z = parseFloat(getComputedStyle(gt).zoom) || 1, pad = 8 * u, ccLeftSide = cL < W / 2;
      gt.style.left = (touch && ccLeftSide ? (cL + cw + pad) / z : 0) + 'px'; gt.style.right = (touch && !ccLeftSide ? (W - cL + pad) / z : 0) + 'px'; } }
    const sp = document.getElementById('spin'); if (sp) { sp.style.width = sp.style.height = cw + 'px'; }
    // điện thoại: thanh lực dài đúng bằng con lăn chỉnh nhỏ
    if (touch) { const fe = document.getElementById('fine'), lab = document.getElementById('pwv'); if (fe && fe.offsetHeight) { const fr = fe.getBoundingClientRect(), lh = lab ? lab.offsetHeight * (parseFloat(getComputedStyle(pc).zoom) || 1) + 6 * u : 0; L(pc, pL, fr.top, pw, fr.height + lh); } }
    // ống bi: chỉ hiện khi còn đủ chỗ bên cạnh
    const tr = document.getElementById('tray');
    if (tr && touch) { const tl = Math.min(h, w * 0.6); tr.classList.add('horiz'); tr.style.display = ''; tr.style.left = (x + (w - tl) / 2) / u + 'px'; tr.style.top = (y + h + trayGap) / u + 'px'; tr.style.width = tl / u + 'px'; tr.style.height = trayH / u + 'px'; } // dài bằng ống dọc cũ (= chiều cao bàn), nằm giữa
    else if (tr) { tr.classList.remove('horiz'); tr.style.width = ''; tr.style.display = ''; tr.style.left = (x + w + gap + cw + 12 * u) / u + 'px'; tr.style.top = y / u + 'px'; tr.style.height = h / u + 'px'; } // PC: ống bi dọc bên phải
    const sv = document.getElementById('ovSpin'); if (sv) { sv.style.left = (x + w / 2) + 'px'; sv.style.top = (y + h / 2) + 'px'; sv.style.transform = 'translate(-50%,-50%)'; }
    const fw = w * TW / VW, fh = h * TH / VH;
    if (ocv) { const od = Math.min(touch ? 1.5 : 2, devicePixelRatio || 1); OV.x = x - (fw - w) / 2; OV.y = y - (fh - h) / 2; OV.k = fw / TW; OV.d = od; const ow = Math.round(W * od), oh = Math.round(H * od); if (ocv.width !== ow || ocv.height !== oh) { ocv.width = ow; ocv.height = oh; OV.dirty = false; } if (fcv && (fcv.width !== ow || fcv.height !== oh)) { fcv.width = ow; fcv.height = oh; fDirty = false; } }
    w = fw; h = fh;
    const key = Math.round(w) + 'x' + Math.round(h) + ':' + S.gfx + ':' + (devicePixelRatio || 1); if (key === lastFit) return; lastFit = key;
    const maxDpr = S.gfx === 'low' ? 1 : S.gfx === 'mid' ? 1.5 : touch ? 2 : 2.5;
    dpr = Math.min(maxDpr, devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); scale = cv.width / TW; ballCache.clear(); if (S.balls.length) setTimeout(warmLights, 0);
  }
  function hud() { hooks.hud && hooks.hud(S, lowest()); }

  // ===================== API =====================
  window.BTGame = {
    TABLES, CUES, SHOP_N, COL, S, hooks,
    statsOf(ci, lv) { const c = CUES[ci] || CUES[0]; lv = lv || 0; return { f: Math.min(10, c.st.f + lv), a: Math.min(10, c.st.a + lv), s: Math.min(10, c.st.s + lv) }; },
    init(canvas) {
      cv = canvas; ctx = cv.getContext('2d'); makeGlyphs();
      if (!ocv && cv.parentElement && cv.parentElement.parentElement) { ocv = document.createElement('canvas'); ocv.id = 'cueLayer'; ocv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2'; cv.parentElement.parentElement.appendChild(ocv); octx = ocv.getContext('2d');
        // lớp hiệu ứng cơ LIMITED: nằm trên cả thanh điểm số để hiệu ứng không bị che hay cắt
        fcv = document.createElement('canvas'); fcv.id = 'fxLayer'; fcv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:7'; cv.parentElement.parentElement.appendChild(fcv); fctx = fcv.getContext('2d'); }
      TABLES.forEach((t) => img(t.src)); CUES.forEach((c) => { if (!c.chest) img(c.src); });
      bindInput(); addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 120)); if (window.visualViewport) visualViewport.addEventListener('resize', fit);
      if (!running) { running = true; requestAnimationFrame(frame); }
    },
    fit,
    start(cfg) {
      Object.assign(S, { mode: cfg.mode, me: cfg.me || 0, names: cfg.names, cues: cfg.cues, race: cfg.race, table: cfg.table, seed: cfg.seed, firstBreaker: cfg.firstBreaker, aimAid: cfg.aimAid !== false, pathAid: cfg.pathAid !== false, aiSkill: cfg.aiSkill || 0, cueLv: cfg.cueLv || [0, 0], drill: cfg.drill || null, aimSens: cfg.aimSens || S.aimSens || 1, nextBreaker: null });
      S.score = [0, 0]; S.over = false; S.paused = false; S.pfx = []; S.shotAt = 0; aiReset();
      const tb = document.getElementById('tblBg'); if (tb) tb.style.backgroundImage = 'url(' + TABLES[S.table].src + ')';
      fit(); warmLights(); S.edit = false; rack(0); if (cfg.edit) editStart(cfg.edit === true ? null : cfg.edit);
    },
    restartRack() {
      if (S.edit) return;
      if (S.mode === 'solo') { // luyện tập: làm lại ngay, kể cả khi bi đang lăn
        S.moving = false; S.waiting = false; S.pending = null; S.cueAnim = 0; S.power = 0; S.dragging = false; S.placing = false; S.locked = false; S.pfx = []; S.shotAt = 0;
        hooks.power && hooks.power(0); aiReset(); rack(S.rackNo); return;
      }
      if (!S.moving && !S.waiting && S.mode === 'local') { aiReset(); rack(S.rackNo); }
    },
    editStart, editToggle, editClear, editPlay, editAgain, editLayout,
    setAimSens(v) { S.aimSens = v; },
    workerSource: () => workerSrc(),
    setMouseLock(on) { S.mouseLock = false; on = false; if (!on && document.pointerLockElement) document.exitPointerLock(); },
    unlockMouse() { if (document.pointerLockElement) document.exitPointerLock(); },
    setGfx(q) { S.gfx = q === true ? 'high' : q === false ? 'low' : q; fit(); },
    // Chế độ đồ hoạ: auto = bắt đầu ở mức Đẹp, tự hạ khi máy không giữ nổi khung hình
    setGfxMode(m) { S.gfxMode = m; tune.n = 0; tune.t = 0; tune.bad = 0; S.gfx = m === 'auto' ? (S.gfxAuto || 'high') : m; lastFit = ''; fit(); },
    setFpsCap(n) { S.fpsCap = n || 0; },
    setShadows(on) { S.shadows = !!on; },
    POCKETS, TW, TH, CUSH, R,
    stop() { S.balls = []; S.over = true; S.moving = false; S.pending = null; aiReset(); },
    setSpin, myTurn, canControl, powerStart, powerSet, powerEnd, aimNudge,
    onMessage(m) {
      if (m.t === 'aim') remoteAim(m);
      else if (m.t === 'shot') remoteShot(m);
      else if (m.t === 'state') remoteState(m.s);
    },
    setPaused(p) { S.paused = p; },
    getSnapshot() { return snapshot(); },
    resume(cfg, snap) { this.start(cfg); S.score = snap.score.slice(); rack(snap.rackNo); applySnapshot(snap); hud(); },
  };
})();
