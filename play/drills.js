// Bài tập luyện theo hạng — xếp bi sẵn, có hình xem trước. © Nguyen Khang MEDIA
(function () {
  const TW = 1000, TH = 540, CUSH = 68, R = 12;
  const PK = [[54, 54], [946, 54], [54, 486], [946, 486], [500, 44], [500, 496]];
  const XMIN = CUSH + R + 6, XMAX = TW - CUSH - R - 6, YMIN = CUSH + R + 6, YMAX = TH - CUSH - R - 6;

  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const inside = (x, y) => x >= XMIN && x <= XMAX && y >= YMIN && y <= YMAX;
  const nearPocket = (x, y) => PK.some(([px, py]) => Math.hypot(px - x, py - y) < 62);
  const free = (pts, x, y, gap) => pts.every(([a, b]) => Math.hypot(a - x, b - y) >= gap);
  function blocked(x1, y1, x2, y2, pts) {
    const ex = x2 - x1, ey = y2 - y1, L2 = ex * ex + ey * ey || 1;
    return pts.some(([x, y]) => { let t = ((x - x1) * ex + (y - y1) * ey) / L2; t = Math.max(0, Math.min(1, t)); return Math.hypot(x - (x1 + ex * t), y - (y1 + ey * t)) < 2 * R + 2; });
  }
  // có đường đánh bi (tx,ty) vào lỗ nào đó với độ cắt tối thiểu không
  function shotOK(cx, cy, tx, ty, others, minCut) {
    for (const [px, py] of PK) {
      const dx = px - tx, dy = py - ty, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      const gx = tx - ux * 2 * R, gy = ty - uy * 2 * R, ax = gx - cx, ay = gy - cy, ad = Math.hypot(ax, ay);
      if (ad < 30) continue;
      if ((ax / ad) * ux + (ay / ad) * uy < minCut) continue;
      if (blocked(cx, cy, gx, gy, others) || blocked(tx, ty, px, py, others)) continue;
      return true;
    }
    return false;
  }

  const GROUPS = [
    { key: 'g1', title: 'NHẬP MÔN', ranks: 'Hạng K – J', minTier: 0, n: 1, cut: 0.95, names: ['Bi thẳng lỗ góc', 'Bi thẳng lỗ giữa', 'Bi gần lỗ', 'Bi xa lỗ', 'Thẳng băng dài'] },
    { key: 'g2', title: 'CƠ BẢN', ranks: 'Hạng I – H', minTier: 6, n: 2, cut: 0.8, names: ['Hai bi dễ', 'Cắt nhẹ', 'Đi bi trắng', 'Hai bi lỗ góc', 'Hai bi lỗ giữa'] },
    { key: 'g3', title: 'TRUNG BÌNH', ranks: 'Hạng G – F', minTier: 12, n: 3, cut: 0.65, names: ['Ba bi', 'Cắt nửa bi', 'Chạy bàn ngắn', 'Ba bi rải', 'Kiểm soát bi trắng'] },
    { key: 'g4', title: 'KHÁ', ranks: 'Hạng E – D', minTier: 18, n: 5, cut: 0.55, names: ['Năm bi', 'Cắt mỏng', 'Gom cụm', 'Đi vị trí', 'Năm bi rải'] },
    { key: 'g5', title: 'GIỎI', ranks: 'Hạng C – B', minTier: 24, n: 7, cut: 0.5, names: ['Bảy bi', 'Kết thúc bằng bi 9', 'Chạy bàn dài', 'Bi sát băng', 'Bảy bi rải'] },
    { key: 'g6', title: 'CAO THỦ', ranks: 'Hạng A', minTier: 30, n: 9, cut: 0.45, names: ['Dọn bàn 9 bi', 'Bàn rối', 'Bi kẹt băng', 'Tốc độ', 'Bàn tử thần'] },
  ];

  function make(g, gi, i) {
    for (let tries = 0; tries < 400; tries++) {
      const r = rng(9001 + gi * 1000 + i * 37 + tries * 7919);
      const balls = [], pts = [];
      const nums = g.n >= 9 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : g.n >= 7 ? [1, 2, 3, 4, 5, 6, 9] : Array.from({ length: g.n }, (_, k) => k + 1);
      let cue;
      if (g.n === 1) {
        // bi thẳng: chọn lỗ, đặt bi và bi trắng cùng một đường
        const pk = PK[(i * 3 + tries) % 6];
        const dirs = [[500, 270], [300, 200], [700, 340], [250, 380], [760, 160]];
        const [cx0, cy0] = dirs[(i + tries) % dirs.length];
        let dx = cx0 - pk[0], dy = cy0 - pk[1]; const d = Math.hypot(dx, dy); dx /= d; dy /= d;
        const tb = 90 + r() * (i < 5 ? 110 : 220), cb = tb + 130 + r() * 170;
        const tx = pk[0] + dx * tb, ty = pk[1] + dy * tb, cx = pk[0] + dx * cb, cy = pk[1] + dy * cb;
        if (!inside(tx, ty) || !inside(cx, cy) || nearPocket(tx, ty)) continue;
        balls.push([1, Math.round(tx), Math.round(ty)]); cue = [Math.round(cx), Math.round(cy)];
        return { id: g.key + '-' + i, group: gi, idx: i, name: 'Bài ' + (i + 1) + ': ' + g.names[i % 5], cue, balls };
      }
      let ok = true;
      for (const n of nums) {
        let placed = false;
        for (let k = 0; k < 60; k++) {
          const x = XMIN + r() * (XMAX - XMIN), y = YMIN + r() * (YMAX - YMIN);
          if (nearPocket(x, y) || !free(pts, x, y, 2 * R + 14)) continue;
          balls.push([n, Math.round(x), Math.round(y)]); pts.push([x, y]); placed = true; break;
        }
        if (!placed) { ok = false; break; }
      }
      if (!ok) continue;
      for (let k = 0; k < 80 && !cue; k++) {
        const x = XMIN + r() * (XMAX - XMIN), y = YMIN + r() * (YMAX - YMIN);
        if (!free(pts, x, y, 2 * R + 30)) continue;
        const t = balls[0];
        if (shotOK(x, y, t[1], t[2], pts.slice(1), g.cut)) cue = [Math.round(x), Math.round(y)];
      }
      if (!cue) continue;
      return { id: g.key + '-' + i, group: gi, idx: i, name: 'Bài ' + (i + 1) + ': ' + g.names[i % 5], cue, balls };
    }
    return { id: g.key + '-' + i, group: gi, idx: i, name: 'Bài ' + (i + 1), cue: [300, 270], balls: [[1, 700, 270]] };
  }

  const LIST = [];
  GROUPS.forEach((g, gi) => { g.drills = []; for (let i = 0; i < 10; i++) { const d = make(g, gi, i); g.drills.push(d); LIST.push(d); } });

  // vẽ hình xem trước lên canvas
  function preview(canvas, d, felt, COL) {
    const w = canvas.width, h = canvas.height, sx = w / TW, sy = h / TH, g = canvas.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#2a1a10'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#0d0d0d'; g.fillRect(40 * sx, 40 * sy, (TW - 80) * sx, (TH - 80) * sy);
    const grd = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6);
    grd.addColorStop(0, felt); grd.addColorStop(1, shade(felt, -0.35));
    g.fillStyle = grd; g.fillRect(CUSH * sx, CUSH * sy, (TW - 2 * CUSH) * sx, (TH - 2 * CUSH) * sy);
    g.fillStyle = '#050505';
    for (const [px, py] of PK) { g.beginPath(); g.arc(px * sx, py * sy, 24 * sx, 0, 7); g.fill(); }
    const rr = Math.max(4, R * sx * 1.6);
    const ball = (x, y, c, n) => {
      g.beginPath(); g.arc(x * sx, y * sy, rr, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
      if (n === 9) { g.save(); g.beginPath(); g.arc(x * sx, y * sy, rr, 0, 7); g.clip(); g.fillStyle = '#f4f0e6'; g.fillRect(x * sx - rr, y * sy - rr, rr * 2, rr * 0.55); g.fillRect(x * sx - rr, y * sy + rr * 0.45, rr * 2, rr * 0.6); g.restore(); }
      g.beginPath(); g.arc(x * sx - rr * 0.3, y * sy - rr * 0.3, rr * 0.3, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill();
    };
    const t = d.balls[0];
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.setLineDash([3, 3]); g.lineWidth = 1;
    g.beginPath(); g.moveTo(d.cue[0] * sx, d.cue[1] * sy); g.lineTo(t[1] * sx, t[2] * sy); g.stroke(); g.setLineDash([]);
    d.balls.forEach(([n, x, y]) => ball(x, y, COL[n], n));
    ball(d.cue[0], d.cue[1], '#f2eee3', 0);
  }
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 + k))));
    return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
  }

  window.BTDrills = { GROUPS, LIST, preview, byId: (id) => LIST.find((d) => d.id === id) };
})();
