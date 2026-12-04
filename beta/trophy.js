// Cúp vô địch & khung giải đấu: vẽ bằng SVG theo tham số (8 dòng thiết kế × chất liệu × biểu tượng). © Nguyen Khang MEDIA
(function () {
  'use strict';
  let N = 0;
  const PAL = {
    gold: ['#4a2800', '#a8700e', '#f2c240', '#fff7cc', '#e2a722', '#6a3e04', '#d39a24'],
    rose: ['#5a0f2a', '#b8366a', '#f59ab8', '#fff0f4', '#e0608c', '#6a1434', '#d04a7a'],
    silver: ['#2c333c', '#7c8794', '#d4dbe4', '#ffffff', '#a8b2be', '#3e4650', '#9aa4b0'],
    jade: ['#03271a', '#11704a', '#4fd59a', '#e4fff2', '#28a872', '#063a26', '#2fb07c'],
    bronze: ['#2a1204', '#7a4318', '#d79a52', '#fff0d0', '#b0702e', '#4a2408', '#a86a2c'],
    crystal: ['#06203e', '#1f6fb0', '#8fd8ff', '#ffffff', '#4fb0ef', '#0a3462', '#3aa0e0'],
    ruby: ['#3a0006', '#a8101e', '#ff5a6a', '#fff0f0', '#e2242a', '#5a0a10', '#c8303a'],
    sapphire: ['#04103a', '#1a3aa8', '#6a9aff', '#f0f6ff', '#3a6ae0', '#0a1a5a', '#2a50c8'],
    amethyst: ['#1e0830', '#6a2a9a', '#c890ff', '#f8f0ff', '#9a50d8', '#2e0a4a', '#8a40c8'],
    emerald: ['#022014', '#0a6a3a', '#3ae08a', '#effff6', '#1aa860', '#04381e', '#20a060'],
    obsidian: ['#050507', '#2a2a34', '#7a7a8a', '#e8e8f6', '#44444f', '#101016', '#3a3a44'],
    pearl: ['#5a5064', '#b8b0c8', '#f0ecf8', '#ffffff', '#d8d0e6', '#7a7090', '#c8c0d8'],
  };
  const DARK = (m) => PAL[m][5];
  const BC = { 1: '#f5c400', 2: '#1a4fd6', 3: '#e01b1b', 4: '#6a1fb0', 5: '#ff7a00', 6: '#0f9a3a', 7: '#8a1414', 8: '#141414', 9: '#f5c400' };

  // ---------- phần dùng chung ----------
  function metal(id, m, vertical) {
    const p = PAL[m] || PAL.gold;
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vertical ? 0 : 1) + '" y2="' + (vertical ? 1 : 0) + '"><stop offset="0" stop-color="' + p[0] + '"/><stop offset=".12" stop-color="' + p[1] + '"/><stop offset=".3" stop-color="' + p[2] + '"/><stop offset=".4" stop-color="' + p[3] + '"/><stop offset=".52" stop-color="' + p[2] + '"/><stop offset=".75" stop-color="' + p[5] + '"/><stop offset=".9" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[6] + '"/></linearGradient>';
  }
  function common(i) {
    return '<radialGradient id="aura' + i + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c0" stop-opacity=".45"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="marb' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a30"/><stop offset=".45" stop-color="#0c0c10"/><stop offset=".55" stop-color="#26262c"/><stop offset="1" stop-color="#050507"/></linearGradient>' +
      '<filter id="glow' + i + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="soft' + i + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<linearGradient id="sw' + i + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="30"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-80 -40;300 150;300 150" keyTimes="0;.55;1" dur="3.4s" repeatCount="indefinite"/></linearGradient>';
  }
  const SW = (i) => 'fill="url(#sw' + i + ')" style="mix-blend-mode:screen"';
  function sparkle(x, y, s, d) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 -' + s + ' L' + s * .22 + ' -' + s * .22 + ' L' + s + ' 0 L' + s * .22 + ' ' + s * .22 + ' L0 ' + s + ' L-' + s * .22 + ' ' + s * .22 + ' L-' + s + ' 0 L-' + s * .22 + ' -' + s * .22 + 'Z" fill="#fff"><animateTransform attributeName="transform" type="scale" values="0;1;0;0" keyTimes="0;.15;.3;1" dur="2.8s" begin="' + d + 's" repeatCount="indefinite"/></path></g>';
  }
  function ball(i, x, y, r, n) {
    const id = 'b' + i + '_' + n + '_' + Math.round(x) + '_' + Math.round(y);
    if (n === 0) return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f4f0e4"/><ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .4) + '" rx="' + r * .28 + '" ry="' + r * .16 + '" fill="#fff"/>';
    const c = BC[n];
    return '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="' + c + '"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient><clipPath id="k' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath></defs>' +
      (n === 9 ? '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f4f0e4"/><g clip-path="url(#k' + id + ')"><rect x="' + (x - r) + '" y="' + (y - r * .5) + '" width="' + r * 2 + '" height="' + r + '" fill="' + c + '"/></g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')" opacity=".45"/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>') +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r * .45 + '" fill="#fff"/><text x="' + x + '" y="' + (y + r * .2) + '" font-family="Arial" font-weight="900" font-size="' + r * .58 + '" text-anchor="middle" fill="#111">' + n + '</text>' +
      '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .4) + '" rx="' + r * .28 + '" ry="' + r * .16 + '" fill="#fff" opacity=".8" transform="rotate(-30 ' + (x - r * .35) + ' ' + (y - r * .4) + ')"/>';
  }
  function laurel(cx, cy, r, a0, a1, side, fill) {
    let s = ''; const n = 9;
    for (let k = 0; k < n; k++) { const a = (a0 + (a1 - a0) * k / (n - 1)) * Math.PI / 180, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, deg = a * 180 / Math.PI + (side > 0 ? 60 : 120);
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="9" ry="3.6" transform="rotate(' + deg.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + fill + '" stroke="#4a2800" stroke-width=".5"/>'; }
    const p0 = [cx + Math.cos(a0 * Math.PI / 180) * r, cy + Math.sin(a0 * Math.PI / 180) * r], p1 = [cx + Math.cos(a1 * Math.PI / 180) * r, cy + Math.sin(a1 * Math.PI / 180) * r];
    return '<path d="M' + p0[0] + ' ' + p0[1] + ' A' + r + ' ' + r + ' 0 0 ' + (side > 0 ? 0 : 1) + ' ' + p1[0] + ' ' + p1[1] + '" stroke="' + fill + '" stroke-width="2" fill="none"/>' + s;
  }
  // biểu tượng của giải: vẽ trong hộp −20..20 quanh (x, y), tỉ lệ s
  function emblem(e, x, y, s, fill) {
    const F = 'fill="' + fill + '"', S = 'stroke="' + fill + '" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const D = {
      tower: '<g ' + F + '><rect x="-7" y="2" width="14" height="13"/><rect x="-5" y="-8" width="10" height="10"/><rect x="-3" y="-16" width="6" height="8"/><path d="M-10 3 Q0 -3 10 3Z M-8 -7 Q0 -12 8 -7Z M-6 -15 Q0 -20 6 -15Z M-16 17 Q0 11 16 17 Q0 20 -16 17Z"/></g>',
      pagoda: '<g ' + F + '><path d="M-16 -2 Q0 -10 16 -2 L12 -4 Q0 -12 -12 -4Z M-13 8 Q0 0 13 8 L10 6 Q0 -2 -10 6Z M-18 18 Q0 10 18 18 L14 16 Q0 8 -14 16Z"/><rect x="-7" y="-2" width="14" height="6"/><rect x="-9" y="8" width="18" height="7"/><path d="M0 -18 L2 -10 H-2Z"/></g>',
      lotus: '<g ' + F + '><path d="M0 14 q-8 -14 0 -26 q8 12 0 26z M0 14 q-18 -4 -18 -18 q10 4 18 18z M0 14 q18 -4 18 -18 q-10 4 -18 18z"/><path d="M-18 16 Q0 22 18 16" stroke="' + fill + '" stroke-width="2.4" fill="none"/></g>',
      star: '<path ' + F + ' d="M0 -18 L5 -6 L18 -5 L8 3 L11 16 L0 9 L-11 16 L-8 3 L-18 -5 L-5 -6Z"/>',
      mountain: '<g ' + F + '><path d="M-19 15 L-6 -12 L1 0 L7 -8 L19 15Z"/></g><path d="M-10 -4 L-6 -12 L-2 -5 L-5 -7Z" fill="#fff" opacity=".85"/>',
      wave: '<path ' + S + ' stroke-width="3.4" d="M-18 10 C-18 -6 -4 -14 6 -10 C14 -6 12 4 4 4 C-2 4 -2 -4 4 -4 M-18 16 Q-9 10 0 16 T18 16"/>',
      sun: '<g ' + F + '><circle r="8"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => '<path transform="rotate(' + k * 45 + ')" d="M-2.6 -11 L0 -18 L2.6 -11Z"/>').join('') + '</g>',
      crown: '<g ' + F + '><path d="M-16 10 L-18 -10 L-8 -2 L0 -16 L8 -2 L18 -10 L16 10Z"/><rect x="-16" y="11" width="32" height="5" rx="1"/></g>',
      gate: '<g ' + F + '><path d="M-18 16 V2 H18 V16 H6 V9 A6 6 0 0 0 -6 9 V16Z"/><rect x="-12" y="-6" width="24" height="7"/><path d="M-19 -5 Q0 -14 19 -5 L15 -8 Q0 -16 -15 -8Z M-10 -13 Q0 -20 10 -13Z"/></g>',
      lantern: '<g ' + F + '><rect x="-6" y="-16" width="12" height="3" rx="1"/><ellipse cx="0" cy="0" rx="12" ry="13"/><rect x="-6" y="12" width="12" height="3" rx="1"/><path d="M-2 15 l-1 5 M2 15 l1 5" stroke="' + fill + '" stroke-width="1.4"/></g><path d="M-6 -10 Q0 0 -6 10 M6 -10 Q0 0 6 10" stroke="#000" stroke-opacity=".35" fill="none"/>',
      bridge: '<path ' + S + ' stroke-width="3" d="M-19 0 Q0 -16 19 0 M-19 4 H19 M-12 4 V14 M0 4 V14 M12 4 V14 M-13 -5 V-1 M-6 -8 V-3 M0 -9 V-4 M6 -8 V-3 M13 -5 V-1"/>',
      leaf: '<path ' + F + ' d="M0 18 L0 10 L-14 12 L-10 4 L-18 -2 L-9 -4 L-12 -14 L-4 -8 L0 -18 L4 -8 L12 -14 L9 -4 L18 -2 L10 4 L14 12 L0 10Z"/>',
      palm: '<g><path d="M2 18 Q4 4 0 -8" stroke="' + fill + '" stroke-width="3" fill="none"/><path ' + F + ' d="M0 -8 Q-12 -16 -20 -6 Q-10 -10 0 -8 Q-8 -20 2 -20 Q2 -12 0 -8 Q10 -18 18 -10 Q8 -10 0 -8 Q14 -6 16 4 Q8 -4 0 -8Z"/></g>',
      city: '<g ' + F + '><rect x="-18" y="2" width="7" height="14"/><rect x="-10" y="-8" width="7" height="24"/><rect x="-2" y="-18" width="6" height="34"/><rect x="5" y="-4" width="6" height="20"/><rect x="12" y="4" width="6" height="12"/></g>',
      column: '<g ' + F + '><path d="M-18 -6 L0 -17 L18 -6Z"/><rect x="-17" y="-5" width="34" height="3"/><rect x="-14" y="-1" width="4" height="14"/><rect x="-5" y="-1" width="4" height="14"/><rect x="4" y="-1" width="4" height="14"/><rect x="11" y="-1" width="4" height="14"/><rect x="-18" y="13" width="36" height="4"/></g>',
      anchor: '<path ' + S + ' stroke-width="3" d="M0 -12 V16 M-8 -6 H8 M-16 4 Q-14 16 0 16 Q14 16 16 4"/><circle cx="0" cy="-15" r="3.6" stroke="' + fill + '" stroke-width="2.6" fill="none"/>',
      snow: '<g stroke="' + fill + '" stroke-width="2.6" stroke-linecap="round">' + [0, 60, 120].map((a) => '<g transform="rotate(' + a + ')"><path d="M0 -17 V17 M-5 -12 L0 -8 L5 -12 M-5 12 L0 8 L5 12"/></g>').join('') + '</g>',
      flower: '<g ' + F + '>' + [0, 72, 144, 216, 288].map((a) => '<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(' + a + ')"/>').join('') + '</g><circle r="4" fill="#fff6b0"/>',
      pyramid: '<path ' + F + ' d="M-19 15 L0 -16 L19 15Z"/><path d="M0 -16 L5 15 M-9 0 H9 M-14 8 H14" stroke="#000" stroke-opacity=".3" fill="none"/>',
      eiffel: '<path ' + F + ' d="M-2 -19 H2 L5 -2 Q9 8 16 17 H9 Q4 9 0 9 Q-4 9 -9 17 H-16 Q-9 8 -5 -2Z"/>',
    };
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (D[e] || D.star) + '</g>';
  }
  function pedestal(i, m, label, w) {
    w = w || 120; const x = 120 - w / 2;
    return '<path d="M' + (x + 10) + ' 246 H' + (x + w - 10) + ' L' + (x + w - 4) + ' 254 H' + (x + 4) + 'Z" fill="url(#' + m + ')"/>' +
      '<rect x="' + x + '" y="254" width="' + w + '" height="32" rx="3" fill="url(#marb' + i + ')"/><rect x="' + x + '" y="254" width="' + w + '" height="2.5" fill="url(#' + m + ')"/><rect x="' + x + '" y="283.5" width="' + w + '" height="2.5" fill="url(#' + m + ')"/>' +
      '<rect x="80" y="263" width="80" height="15" rx="2" fill="url(#' + m + ')"/><text x="120" y="274" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="' + (label.length > 10 ? 6.4 : 7.6) + '" text-anchor="middle" fill="#2a1600" letter-spacing="1">' + label + '</text>';
  }
  function stemFoot(i, m, top, knot, kw) {
    const M = 'url(#' + m + ')';
    return '<path d="M112 ' + top + ' H128 L125 ' + (top + 18) + ' H115Z" fill="' + M + '"/><ellipse cx="120" cy="' + (top + 22) + '" rx="' + (kw || 14) + '" ry="6" fill="' + (knot || M) + '"/>' +
      '<path d="M114 ' + (top + 26) + ' H126 L128 ' + (top + 42) + ' H112Z" fill="' + M + '"/>' +
      '<path d="M110 ' + (top + 42) + ' H130 C132 ' + (top + 56) + ' 150 236 162 246 H78 C90 236 108 ' + (top + 56) + ' 110 ' + (top + 42) + 'Z" fill="' + M + '" stroke="#0005"/>' +
      '<path d="M110 ' + (top + 42) + ' H130 C132 ' + (top + 56) + ' 150 236 162 246 H78 C90 236 108 ' + (top + 56) + ' 110 ' + (top + 42) + 'Z" ' + SW(i) + '/>';
  }
  const hl = (d) => '<path d="' + d + '" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  const blossom = (i, x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + [0, 72, 144, 216, 288].map((a) => '<path d="M0 0 C-5 -4 -5 -11 0 -13 C5 -11 5 -4 0 0Z" fill="url(#pk' + i + ')" transform="rotate(' + a + ')"/>').join('') + '<circle r="2.2" fill="#ffd34a"/></g>';
  const pinkDef = (i) => '<radialGradient id="pk' + i + '" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#ff6a98"/><stop offset=".6" stop-color="#ffd0de"/><stop offset="1" stop-color="#fff"/></radialGradient>';

  // ================= CÚP: 8 dòng thiết kế =================
  // t = { f: dòng, m: chất liệu thân, a: chất liệu viền, e: biểu tượng, b: số bi, plate: chữ trên đế }
  const CUP = {};
  CUP.guom = (i, t, A) => {
    const sword = (s) => '<path d="M' + (120 + s * 64) + ' 66 C' + (120 + s * 100) + ' 66 ' + (120 + s * 104) + ' 110 ' + (120 + s * 70) + ' 128" fill="none" stroke="#2c333c" stroke-width="8" stroke-linecap="round"/><path d="M' + (120 + s * 64) + ' 66 C' + (120 + s * 100) + ' 66 ' + (120 + s * 104) + ' 110 ' + (120 + s * 70) + ' 128" fill="none" stroke="url(#sv' + i + ')" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M' + (120 + s * 62) + ' 58 l' + s * 10 + ' 0 l0 16 l' + -s * 10 + ' 0z" fill="url(#ac' + i + ')"/><rect x="' + (s > 0 ? 120 + s * 56 : 120 + s * 56 - 22) + '" y="54" width="22" height="4" rx="2" fill="url(#ac' + i + ')"/><circle cx="' + (120 + s * 67) + '" cy="50" r="3.4" fill="#e2242a"/>';
    return '<defs>' + metal('sv' + i, 'silver') + '</defs>' + sword(1) + sword(-1) +
      '<path d="M120 10 c-14 0 -20 8 -20 14 c0 4 6 6 20 6 c14 0 20 -2 20 -6 c0 -6 -6 -14 -20 -14z" fill="url(#bd' + i + ')" stroke="url(#ac' + i + ')" stroke-width="1.5"/><path d="M106 18 l7 -3 l7 2 l7 -2 l7 3 M110 24 l5 -3 h10 l5 3" stroke="url(#ac' + i + ')" stroke-width="1" fill="none"/><path d="M138 18 q8 -2 10 4 q-4 3 -10 0z" fill="url(#ac' + i + ')"/>' +
      '<path d="M74 36 Q120 24 166 36 L162 42 H78Z" fill="url(#bd' + i + ')" stroke="url(#ac' + i + ')"/>' +
      '<path d="M68 44 H172 C174 100 152 136 120 142 C88 136 66 100 68 44Z" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/><path d="M68 44 H172 C174 100 152 136 120 142 C88 136 66 100 68 44Z" ' + SW(i) + '/>' +
      '<rect x="64" y="40" width="112" height="7" rx="3" fill="url(#ac' + i + ')"/>' +
      '<circle cx="120" cy="90" r="25" fill="' + DARK(t.m) + '" stroke="url(#ac' + i + ')" stroke-width="3"/>' + emblem(t.e, 120, 90, .95, 'url(#ac' + i + ')') +
      [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k / 8 * Math.PI * 2; return '<circle cx="' + (120 + Math.cos(a) * 25).toFixed(1) + '" cy="' + (90 + Math.sin(a) * 25).toFixed(1) + '" r="1.8" fill="#fff6c0"/>'; }).join('') +
      hl('M78 56 C78 92 90 118 106 132') + stemFoot(i, 'ac' + i, 142, 'url(#bd' + i + ')') + pedestal(i, 'ac' + i, t.plate) +
      (A ? sparkle(160, 40, 6, .2) + sparkle(84, 120, 4, 1.4) + sparkle(150, 220, 4, 2.2) : '');
  };
  CUP.cau = (i, t, A) => {
    const arch = (s) => { let r = ''; for (let k = 0; k < 7; k++) { const q = k / 6, x = 120 + s * (60 + Math.sin(q * Math.PI) * 38), y = 50 + q * 70; r += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + s * 9).toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="url(#ac' + i + ')" stroke-width="1.4"/>'; }
      return '<path d="M' + (120 + s * 58) + ' 48 C' + (120 + s * 112) + ' 52 ' + (120 + s * 112) + ' 116 ' + (120 + s * 56) + ' 122" fill="none" stroke="' + DARK(t.a) + '" stroke-width="9" stroke-linecap="round"/><path d="M' + (120 + s * 58) + ' 48 C' + (120 + s * 112) + ' 52 ' + (120 + s * 112) + ' 116 ' + (120 + s * 56) + ' 122" fill="none" stroke="url(#ac' + i + ')" stroke-width="6" stroke-linecap="round"/><path d="M' + (120 + s * 66) + ' 44 C' + (120 + s * 124) + ' 48 ' + (120 + s * 124) + ' 120 ' + (120 + s * 64) + ' 128" fill="none" stroke="url(#ac' + i + ')" stroke-width="2"/>' + r + '<circle cx="' + (120 + s * 98) + '" cy="86" r="4" fill="#e2242a"/>'; };
    let rail = ''; for (let k = 0; k < 13; k++) { const x = 72 + k * 8; rail += '<line x1="' + x + '" y1="96" x2="' + x + '" y2="88" stroke="' + DARK(t.a) + '" stroke-width="1"/>'; }
    const cloud = (y, d, dir) => A ? '<g opacity=".45"><ellipse cx="0" cy="' + y + '" rx="20" ry="6" fill="#fff"/><ellipse cx="12" cy="' + (y - 4) + '" rx="12" ry="6" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="' + (dir > 0 ? '10 0;230 0' : '230 0;10 0') + '" dur="' + d + 's" repeatCount="indefinite"/></g>' : '';
    return cloud(40, 15, 1) + cloud(196, 19, -1) +
      '<path d="M62 30 H178 C180 92 156 132 120 140 C84 132 60 92 62 30Z" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/><path d="M62 30 H178 C180 92 156 132 120 140 C84 132 60 92 62 30Z" ' + SW(i) + '/>' +
      '<ellipse cx="120" cy="30" rx="58" ry="7" fill="' + DARK(t.m) + '"/><ellipse cx="120" cy="29" rx="55" ry="5" fill="' + PAL[t.m][3] + '"/><ellipse cx="120" cy="30" rx="48" ry="3" fill="' + PAL[t.m][1] + '"/>' +
      (t.e ? emblem(t.e, 120, 60, .7, DARK(t.m)) : '') +
      '<path d="M64 96 Q120 108 176 96 L174 104 Q120 116 66 104Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '" stroke-width=".8"/><path d="M66 88 Q120 100 174 88" stroke="' + DARK(t.a) + '" stroke-width="1.4" fill="none"/>' + rail +
      hl('M72 40 C72 80 86 110 104 128') + arch(1) + arch(-1) + stemFoot(i, 'bd' + i, 140) + pedestal(i, 'ac' + i, t.plate) +
      (A ? sparkle(164, 40, 6, .3) + sparkle(86, 70, 4, 1.4) + sparkle(150, 210, 4, 2.2) : '');
  };
  CUP.non = (i, t, A) => {
    let ribs = ''; for (let k = 0; k <= 12; k++) ribs += '<line x1="120" y1="8" x2="' + (70 + k * 8.3) + '" y2="46" stroke="' + DARK(t.a) + '" stroke-width=".6" opacity=".6"/>';
    const p = PAL[t.m];
    return '<defs><linearGradient id="en' + i + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + p[0] + '"/><stop offset=".3" stop-color="' + p[1] + '"/><stop offset=".42" stop-color="' + p[2] + '"/><stop offset=".55" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[0] + '"/></linearGradient>' +
      '<linearGradient id="rv' + i + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="70" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="' + (A ? 0 : .5) + '"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="' + (A ? 0 : .5) + '"/>' + (A ? '<animateTransform attributeName="gradientTransform" type="translate" values="-70 0;240 0;240 0" keyTimes="0;.6;1" dur="4s" repeatCount="indefinite"/>' : '<animateTransform attributeName="gradientTransform" type="translate" values="85 0"/>') + '</linearGradient><mask id="mk' + i + '"><rect width="240" height="300" fill="' + (A ? 'url(#rv' + i + ')' : '#fff') + '"/></mask></defs>' +
      [1, -1].map((s) => '<path d="M' + (120 + s * 56) + ' 60 C' + (120 + s * 98) + ' 50 ' + (120 + s * 100) + ' 110 ' + (120 + s * 60) + ' 116 C' + (120 + s * 84) + ' 104 ' + (120 + s * 84) + ' 70 ' + (120 + s * 56) + ' 70Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '" stroke-width=".8"/><path d="M' + (120 + s * 82) + ' 108 q' + s * 8 + ' 20 ' + s * 2 + ' 40" stroke="url(#ac' + i + ')" stroke-width="3" fill="none">' + (A ? '<animate attributeName="d" values="M' + (120 + s * 82) + ' 108 q' + s * 8 + ' 20 ' + s * 2 + ' 40;M' + (120 + s * 82) + ' 108 q' + s * 14 + ' 18 ' + s * 10 + ' 38;M' + (120 + s * 82) + ' 108 q' + s * 8 + ' 20 ' + s * 2 + ' 40" dur="3s" repeatCount="indefinite"/>' : '') + '</path>').join('') +
      '<path d="M120 6 L172 46 Q120 54 68 46Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '"/>' + ribs + '<path d="M120 6 L172 46 Q120 54 68 46Z" ' + SW(i) + '/><circle cx="120" cy="6" r="3" fill="#ff2a6a"/>' +
      '<rect x="66" y="48" width="108" height="6" rx="3" fill="url(#ac' + i + ')"/>' +
      '<path d="M68 54 H172 C174 104 154 136 120 142 C86 136 66 104 68 54Z" fill="url(#en' + i + ')" stroke="' + p[0] + '"/>' +
      '<g mask="url(#mk' + i + ')" opacity="' + (A ? 1 : .55) + '">' + emblem(t.e, 120, 96, 1.5, '#fff4d8') + '</g>' +
      '<path d="M70 64 H170 M72 70 H168" stroke="url(#ac' + i + ')" stroke-width="1.3"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => '<circle cx="' + (80 + k * 10) + '" cy="67" r="1.4" fill="#fff3c0"/>').join('') +
      hl('M78 64 C78 98 90 122 106 134') + stemFoot(i, 'ac' + i, 142, 'url(#en' + i + ')') + pedestal(i, 'ac' + i, t.plate) +
      (A ? sparkle(160, 30, 6, .2) + sparkle(80, 120, 4, 1.4) + sparkle(150, 214, 4, 2.2) : '');
  };
  CUP.tulip = (i, t, A) => {
    const branch = (s) => '<path d="M' + (120 + s * 50) + ' 50 C' + (120 + s * 92) + ' 36 ' + (120 + s * 104) + ' 90 ' + (120 + s * 62) + ' 120" fill="none" stroke="#2a140c" stroke-width="6" stroke-linecap="round"/><path d="M' + (120 + s * 50) + ' 50 C' + (120 + s * 92) + ' 36 ' + (120 + s * 104) + ' 90 ' + (120 + s * 62) + ' 120" fill="none" stroke="url(#ac' + i + ')" stroke-width="1.4" stroke-dasharray="6 6"/>' +
      [[84, 42, .9], [98, 62, .8], [92, 92, .85], [74, 112, .7], [102, 80, .6]].map(([x, y, sc]) => blossom(i, 120 + s * x, y, sc)).join('');
    let fall = ''; if (A) for (let k = 0; k < 7; k++) { const x = 40 + k * 26, dur = 4 + (k % 3); fall += '<path d="M0 0 C-3 -2 -3 -7 0 -8 C3 -7 3 -2 0 0Z" fill="#ffc0d4"><animateMotion dur="' + dur + 's" begin="-' + (k * .8).toFixed(1) + 's" repeatCount="indefinite" path="M' + x + ' 30 q' + (k % 2 ? 20 : -20) + ' 100 ' + (k % 2 ? -10 : 10) + ' 220"/></path>'; }
    const tb = 'M70 28 Q80 40 90 26 Q100 40 110 24 Q120 40 130 24 Q140 40 150 26 Q160 40 170 28 C172 96 152 134 120 142 C88 134 68 96 70 28Z';
    return '<defs>' + pinkDef(i) + '</defs>' + branch(1) + branch(-1) +
      '<path d="' + tb + '" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/><path d="' + tb + '" ' + SW(i) + '/>' +
      '<path d="M96 40 C92 80 100 112 116 138 M144 40 C148 80 140 112 124 138" stroke="' + DARK(t.m) + '" stroke-width="1" fill="none" opacity=".5"/>' +
      (A ? '<circle cx="120" cy="86" r="26" fill="' + BC[t.b] + '" opacity=".3" filter="url(#soft' + i + ')"><animate attributeName="opacity" values=".2;.55;.2" dur="2.4s" repeatCount="indefinite"/></circle>' : '') +
      '<circle cx="120" cy="86" r="21" fill="none" stroke="url(#ac' + i + ')" stroke-width="4"/>' + ball(i, 120, 86, 18, t.b) +
      hl('M80 44 C80 90 92 118 108 134') + stemFoot(i, 'bd' + i, 142, 'url(#ac' + i + ')') + pedestal(i, 'ac' + i, t.plate) + fall +
      (A ? sparkle(160, 120, 5, .3) + sparkle(76, 60, 4, 1.4) : '');
  };
  CUP.flute = (i, t, A) => {
    let bub = ''; if (A) for (let k = 0; k < 16; k++) { const x = 92 + (k * 29) % 56, d = 2 + (k % 4) * .6; bub += '<circle cx="' + x + '" cy="118" r="' + (1 + k % 3 * .7) + '" fill="none" stroke="#fff" stroke-opacity=".9"><animate attributeName="cy" values="118;40" dur="' + d + 's" begin="-' + (k * .37).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + d + 's" begin="-' + (k * .37).toFixed(2) + 's" repeatCount="indefinite"/></circle>'; }
    let lat = ''; for (let k = 0; k < 6; k++) { const y = 148 + k * 15, w = 6 + k * 5; lat += '<path d="M' + (120 - w) + ' ' + y + ' L' + (120 + w + 5) + ' ' + (y + 15) + ' M' + (120 + w) + ' ' + y + ' L' + (120 - w - 5) + ' ' + (y + 15) + '" stroke="url(#ac' + i + ')" stroke-width="1"/>'; }
    const tint = PAL[t.m][2];
    return '<defs><linearGradient id="cg' + i + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + tint + '" stop-opacity=".55"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".12"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".6"/><stop offset=".6" stop-color="' + tint + '" stop-opacity=".1"/><stop offset="1" stop-color="' + tint + '" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="ch' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".25"/><stop offset="1" stop-color="#ffcf50" stop-opacity=".6"/></linearGradient><clipPath id="bw' + i + '"><path d="M76 30 H164 C166 86 148 128 120 136 C92 128 74 86 76 30Z"/></clipPath></defs>' +
      [1, -1].map((s) => '<path d="M' + (120 + s * 44) + ' 40 C' + (120 + s * 80) + ' 30 ' + (120 + s * 90) + ' 66 ' + (120 + s * 70) + ' 84 C' + (120 + s * 56) + ' 96 ' + (120 + s * 62) + ' 112 ' + (120 + s * 40) + ' 118" fill="none" stroke="url(#ac' + i + ')" stroke-width="5" stroke-linecap="round"/><circle cx="' + (120 + s * 70) + '" cy="84" r="3.4" fill="#3ad0ff"/>').join('') +
      '<g clip-path="url(#bw' + i + ')"><rect x="70" y="56" width="100" height="90" fill="url(#ch' + i + ')"/>' + ball(i, 120, 104, 20, t.b) + bub + '</g>' +
      '<path d="M76 30 H164 C166 86 148 128 120 136 C92 128 74 86 76 30Z" fill="url(#cg' + i + ')" stroke="#e6f6ff" stroke-width="1.4"/><path d="M76 56 Q120 62 164 56" stroke="#fff" stroke-opacity=".6" fill="none"/>' +
      '<ellipse cx="120" cy="30" rx="44" ry="5" fill="none" stroke="url(#ac' + i + ')" stroke-width="3"/>' + hl('M84 40 C84 82 94 112 108 128') +
      '<path d="M112 136 H128 L144 236 Q150 242 160 246 H80 Q90 242 96 236Z" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '" stroke-width=".8"/>' + lat +
      '<path d="M108 176 H132 M102 206 H138" stroke="url(#ac' + i + ')" stroke-width="3"/><path d="M106 246 Q120 222 134 246Z" fill="#141820"/>' + pedestal(i, 'bd' + i, t.plate) +
      (A ? sparkle(160, 36, 6, 0) + sparkle(84, 100, 4, 1.2) + sparkle(150, 200, 4, 2) : '');
  };
  CUP.shell = (i, t, A) => {
    let ribs = ''; for (let k = 0; k < 9; k++) { const x = 76 + k * 11; ribs += '<path d="M120 140 Q' + (x + (x - 120) * .1) + ' 90 ' + x + ' 40" stroke="' + DARK(t.m) + '" stroke-width="1" fill="none" opacity=".5"/>'; }
    let sc = 'M70 44 '; for (let k = 0; k < 9; k++) { const x = 70 + k * 11.1; sc += 'Q' + (x + 5.5).toFixed(1) + ' 30 ' + (x + 11.1).toFixed(1) + ' 44 '; }
    const wave = (s) => '<path d="M' + (120 + s * 56) + ' 56 C' + (120 + s * 92) + ' 40 ' + (120 + s * 104) + ' 86 ' + (120 + s * 80) + ' 102 C' + (120 + s * 66) + ' 112 ' + (120 + s * 62) + ' 96 ' + (120 + s * 72) + ' 90 C' + (120 + s * 80) + ' 86 ' + (120 + s * 82) + ' 74 ' + (120 + s * 72) + ' 70 C' + (120 + s * 66) + ' 68 ' + (120 + s * 60) + ' 72 ' + (120 + s * 58) + ' 78" fill="none" stroke="url(#ac' + i + ')" stroke-width="7" stroke-linecap="round"/>';
    const body = sc + 'C172 98 152 134 120 142 C88 134 68 98 70 44Z';
    return '<defs><radialGradient id="pr' + i + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f2eaff"/><stop offset=".85" stop-color="#cfc0ea"/><stop offset="1" stop-color="#8a90c0"/></radialGradient></defs>' + wave(1) + wave(-1) +
      (A ? '<circle cx="120" cy="18" r="22" fill="#fff" opacity=".35" filter="url(#soft' + i + ')"><animate attributeName="opacity" values=".2;.6;.2" dur="2.2s" repeatCount="indefinite"/></circle>' : '') +
      '<circle cx="120" cy="18" r="13" fill="url(#pr' + i + ')"/><ellipse cx="115" cy="13" rx="4" ry="2.6" fill="#fff"/><path d="M100 32 Q120 26 140 32 L136 38 H104Z" fill="url(#bd' + i + ')"/>' +
      '<path d="' + body + '" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/>' + ribs + '<path d="' + body + '" ' + SW(i) + '/>' +
      '<g opacity=".45">' + emblem(t.e, 120, 92, 1.15, DARK(t.m)) + '</g>' +
      '<path d="M84 112 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0" stroke="' + PAL[t.a][1] + '" stroke-width="2" fill="none" opacity=".8">' + (A ? '<animateTransform attributeName="transform" type="translate" values="0 0;-8 0;0 0" dur="2.4s" repeatCount="indefinite"/>' : '') + '</path>' +
      hl('M80 52 C80 92 92 118 108 134') + stemFoot(i, 'bd' + i, 142, 'url(#ac' + i + ')') + pedestal(i, 'bd' + i, t.plate) +
      (A ? sparkle(160, 46, 6, .2) + sparkle(80, 30, 4, 1.4) + sparkle(150, 212, 4, 2.2) : '');
  };
  CUP.neon = (i, t, A) => {
    let bulbs = ''; const NB = 22; for (let k = 0; k < NB; k++) { const x = 66 + k * (108 / (NB - 1)); bulbs += '<circle cx="' + x.toFixed(1) + '" cy="38" r="2.6" fill="#fff6b0">' + (A ? '<animate attributeName="opacity" values="1;.15;.15;1" keyTimes="0;.33;.9;1" dur="1.2s" begin="-' + ((k % 3) * .4).toFixed(1) + 's" repeatCount="indefinite"/>' : '') + '</circle>'; }
    const gems = [1, 2, 3, 4, 9, 5, 6, 7, 8].map((n, k) => { const q = k / 8; return ball(i, 82 + q * 76, 74 + Math.sin(q * Math.PI) * 10, n === 9 ? 9 : 6.5, n); }).join('');
    const tint = PAL[t.m];
    return '<defs><linearGradient id="dm' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + tint[3] + '" stop-opacity=".9"/><stop offset=".35" stop-color="' + tint[2] + '" stop-opacity=".55"/><stop offset=".6" stop-color="#ffffff" stop-opacity=".8"/><stop offset="1" stop-color="' + tint[1] + '" stop-opacity=".75"/></linearGradient>' +
      '<linearGradient id="nn' + i + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff2ad0"/><stop offset=".5" stop-color="#2ad8ff"/><stop offset="1" stop-color="#ff2ad0"/>' + (A ? '<animateTransform attributeName="gradientTransform" type="translate" values="0 0;1 0" dur="2s" repeatCount="indefinite"/>' : '') + '</linearGradient></defs>' +
      [1, -1].map((s) => '<path d="M' + (120 + s * 56) + ' 50 L' + (120 + s * 88) + ' 56 L' + (120 + s * 82) + ' 100 L' + (120 + s * 50) + ' 112" fill="none" stroke="url(#nn' + i + ')" stroke-width="5" stroke-linejoin="round"' + (A ? ' filter="url(#glow' + i + ')"' : '') + '/>').join('') +
      '<path d="M64 34 H176 L170 64 L148 118 L120 140 L92 118 L70 64Z" fill="url(#dm' + i + ')" stroke="#e8fbff" stroke-width="1.2"/>' +
      '<path d="M70 64 H170 M92 118 H148 M64 34 L92 64 L120 34 L148 64 L176 34 M92 64 L92 118 L120 140 L148 118 L148 64 M92 64 L120 118 L148 64 M120 118 V140" stroke="#ffffff" stroke-width=".8" fill="none" opacity=".7"/>' +
      '<path d="M64 34 H176 L170 64 L148 118 L120 140 L92 118 L70 64Z" ' + SW(i) + '/>' + gems +
      '<rect x="60" y="32" width="120" height="12" rx="6" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '"/>' + bulbs +
      stemFoot(i, 'ac' + i, 140, 'url(#nn' + i + ')') + pedestal(i, 'ac' + i, t.plate) +
      (A ? sparkle(164, 96, 6, .1) + sparkle(78, 100, 5, 1.2) + sparkle(150, 214, 4, 2.1) : '');
  };
  CUP.legend = (i, t, A) => {
    let rays = ''; if (A) { for (let k = 0; k < 18; k++) rays += '<path d="M120 60 L' + (120 + Math.cos(k / 18 * Math.PI * 2) * 160).toFixed(1) + ' ' + (60 + Math.sin(k / 18 * Math.PI * 2) * 160).toFixed(1) + ' L' + (120 + Math.cos((k + .45) / 18 * Math.PI * 2) * 160).toFixed(1) + ' ' + (60 + Math.sin((k + .45) / 18 * Math.PI * 2) * 160).toFixed(1) + 'Z" fill="#ffe7a0" opacity=".1"/>'; rays = '<g>' + rays + '<animateTransform attributeName="transform" type="rotate" values="0 120 60;360 120 60" dur="26s" repeatCount="indefinite"/></g>'; }
    return rays +
      [1, -1].map((s) => '<path d="M' + (120 + s * 58) + ' 52 C' + (120 + s * 112) + ' 34 ' + (120 + s * 116) + ' 120 ' + (120 + s * 52) + ' 124" fill="none" stroke="' + DARK(t.a) + '" stroke-width="12" stroke-linecap="round"/><path d="M' + (120 + s * 58) + ' 52 C' + (120 + s * 112) + ' 34 ' + (120 + s * 116) + ' 120 ' + (120 + s * 52) + ' 124" fill="none" stroke="url(#ac' + i + ')" stroke-width="9" stroke-linecap="round"/><circle cx="' + (120 + s * 100) + '" cy="74" r="4" fill="#ff2a4a"/>').join('') +
      '<path d="M94 40 L98 22 L108 32 L120 16 L132 32 L142 22 L146 40Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '" stroke-linejoin="round"/><circle cx="98" cy="22" r="2.6" fill="#3ad0ff"/><circle cx="142" cy="22" r="2.6" fill="#3ad0ff"/><circle cx="120" cy="34" r="2.6" fill="#5dff9a"/>' +
      '<g>' + (A ? '<circle cx="120" cy="2" r="22" fill="#ffd34a" opacity=".35" filter="url(#soft' + i + ')"/>' : '') + ball(i, 120, 2, 13, 9) + (A ? '<animateTransform attributeName="transform" type="translate" values="0 2;0 -4;0 2" dur="2.4s" repeatCount="indefinite"/>' : '') + '</g>' +
      '<path d="M58 42 H182 C184 104 158 140 120 148 C82 140 56 104 58 42Z" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/><path d="M58 42 H182 C184 104 158 140 120 148 C82 140 56 104 58 42Z" ' + SW(i) + '/>' +
      '<rect x="54" y="38" width="132" height="9" rx="4" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '"/>' + [0, 1, 2, 3, 4, 5, 6].map((k) => '<circle cx="' + (72 + k * 16) + '" cy="42.5" r="2.6" fill="' + ['#ff2a4a', '#3ad0ff', '#5dff9a'][k % 3] + '"/>').join('') +
      '<g stroke="' + DARK(t.m) + '" stroke-width="3.4" stroke-linecap="round" opacity=".75"><line x1="92" y1="122" x2="148" y2="62"/><line x1="148" y1="122" x2="92" y2="62"/></g><g stroke="#fff6c8" stroke-width="1.4" stroke-linecap="round" opacity=".8"><line x1="92" y1="121" x2="148" y2="61"/><line x1="148" y1="121" x2="92" y2="61"/></g>' +
      laurel(120, 92, 30, 110, 240, -1, DARK(t.m)) + laurel(120, 92, 30, 70, -60, 1, DARK(t.m)) +
      '<circle cx="120" cy="92" r="12" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '"/>' + (t.e ? emblem(t.e, 120, 92, .5, DARK(t.a)) : '<text x="120" y="97" font-family="Anton,Arial" font-size="14" text-anchor="middle" fill="#4a2800">9</text>') +
      hl('M70 54 C70 98 84 126 104 140') + stemFoot(i, 'bd' + i, 148, '#e2242a', 18) + pedestal(i, 'ac' + i, t.plate, 140) +
      (A ? sparkle(176, 30, 7, 0) + sparkle(66, 130, 5, .9) + sparkle(166, 140, 5, 1.7) + sparkle(64, 30, 5, 2.4) : '');
  };

  // anim: có hiệu ứng động hay không (danh sách nhỏ dùng bản tĩnh cho nhẹ máy)
  // bản tĩnh → ảnh <img> (trình duyệt vẽ 1 lần rồi giữ lại, cuộn trang mượt)
  const IMG = new Map();
  const toImg = (svg, cls, w, h) => '<img class="' + cls + '" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/<svg [^>]*?viewBox=/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox=')) + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + ' alt="" draggable="false" decoding="async">';
  function cup(t, size, dim, anim) {
    if (!anim || dim) {
      const key = 'c' + t.f + t.m + t.a + t.e + t.b + t.plate + size + (dim ? 'd' : '');
      let h = IMG.get(key); if (h) return h;
      let svg = cupSvgRaw(t, size, dim, false);
      if (dim) svg = svg.replace(/(<svg[^>]*>)/, '$1<defs><filter id="gs"><feColorMatrix type="matrix" values=".11 .22 .04 0 0  .11 .22 .04 0 0  .11 .22 .04 0 0  0 0 0 .75 0"/></filter></defs><g filter="url(#gs)">').replace(/<\/svg>$/, '</g></svg>');
      h = toImg(svg, 'cup cimg' + (dim ? ' dim' : ''), size, size); IMG.set(key, h); return h;
    }
    return cupSvgRaw(t, size, dim, true);
  }
  function cupSvgRaw(t, size, dim, anim) {
    const i = 'q' + (++N), A = !!anim && !dim;
    let body = (CUP[t.f] || CUP.guom)(i, t, A);
    let s = '<svg class="cup' + (dim ? ' dim' : '') + '" width="' + size + '" height="' + size + '" viewBox="0 -22 240 314" aria-hidden="true"><defs>' + common(i) + metal('bd' + i, t.m) + metal('ac' + i, t.a) + '</defs>' +
      (dim ? '' : '<ellipse cx="120" cy="110" rx="110" ry="105" fill="url(#aura' + i + ')"/>') + body + '</svg>';
    if (!A) s = s.replace(/<animate[^>]*\/>/g, '').replace(/<animateTransform[^>]*\/>/g, '').replace(/ filter="url\(#(glow|soft)[^)]*\)"/g, '');
    return s;
  }

  // ================= KHUNG: 8 dòng thiết kế (viewBox 6..294, ảnh đại diện nằm ở 70..230) =================
  function ring(i, m, w, extra) {
    return '<rect x="70" y="70" width="160" height="160" rx="30" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="' + (w + 4) + '"/>' +
      '<rect x="70" y="70" width="160" height="160" rx="30" fill="none" stroke="url(#' + m + ')" stroke-width="' + w + '"/>' +
      '<rect x="70" y="70" width="160" height="160" rx="30" fill="none" stroke="url(#rs' + i + ')" stroke-width="' + w + '" style="mix-blend-mode:screen"/>' +
      '<rect x="' + (71 + w / 2) + '" y="' + (71 + w / 2) + '" width="' + (158 - w) + '" height="' + (158 - w) + '" rx="' + (28 - w / 2) + '" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>' + (extra || '');
  }
  const ringSweep = (i) => '<linearGradient id="rs' + i + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0"><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="rotate" values="0 150 150;360 150 150" dur="3.2s" repeatCount="indefinite"/></linearGradient>';
  const FR = {};
  FR.guom = (i, t, A) => {
    const sword = (s) => '<g transform="rotate(' + s * 40 + ' 150 250)"><rect x="147" y="186" width="6" height="74" rx="2" fill="url(#sv' + i + ')"/><path d="M147 186 L150 176 L153 186Z" fill="url(#sv' + i + ')"/><rect x="138" y="258" width="24" height="5" rx="2" fill="url(#ac' + i + ')"/><rect x="147.5" y="263" width="5" height="14" fill="url(#ac' + i + ')"/><circle cx="150" cy="280" r="3.4" fill="#e2242a"/></g>';
    const lotus = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 q-7 -10 0 -18 q7 8 0 18z M0 0 q-14 -4 -13 -15 q8 3 13 15z M0 0 q14 -4 13 -15 q-8 3 -13 15z" fill="url(#pk' + i + ')" stroke="#a8306a" stroke-width=".5"/><ellipse cx="0" cy="2" rx="14" ry="3.4" fill="#1f8a4a"/></g>';
    const rip = (d) => A ? '<rect x="70" y="70" width="160" height="160" rx="30" fill="none" stroke="' + PAL[t.m][2] + '" stroke-width="2"><animate attributeName="x" values="70;46" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="y" values="70;46" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="width" values="160;208" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="height" values="160;208" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="rx" values="30;48" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" begin="' + d + 's" repeatCount="indefinite"/></rect>' : '';
    return '<defs>' + metal('sv' + i, 'silver') + pinkDef(i) + '</defs>' + rip(0) + rip(1.5) + sword(1) + sword(-1) +
      ring(i, 'bd' + i, 12, '<rect x="62" y="62" width="176" height="176" rx="36" fill="none" stroke="url(#ac' + i + ')" stroke-width="2.4"/><rect x="77" y="77" width="146" height="146" rx="24" fill="none" stroke="url(#ac' + i + ')" stroke-width="1.6"/>') +
      [[70, 150], [230, 150], [150, 230]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#fff6c0" stroke="url(#ac' + i + ')" stroke-width="2"/>').join('') +
      lotus(64, 238, 1.1) + lotus(236, 238, 1.1) +
      '<circle cx="150" cy="58" r="22" fill="url(#bd' + i + ')" stroke="url(#ac' + i + ')" stroke-width="3.5"/>' + emblem(t.e, 150, 58, .8, 'url(#ac' + i + ')') +
      (A ? sparkle(234, 70, 7, 0) + sparkle(66, 104, 5, 1.2) + sparkle(214, 210, 5, 2.1) : '');
  };
  FR.cau = (i, t, A) => {
    const rails = (y0, dir) => { let r = ''; for (let k = 0; k < 18; k++) { const x = 72 + k * 9.1, q = (x - 62) / 176, yb = y0 - dir * Math.sin(q * Math.PI) * 26; r += '<line x1="' + x.toFixed(1) + '" y1="' + yb.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (yb - dir * 13).toFixed(1) + '" stroke="url(#ac' + i + ')" stroke-width="1.6"/>'; } return r; };
    const lantern = (x, d) => '<g><line x1="' + x + '" y1="236" x2="' + x + '" y2="250" stroke="url(#ac' + i + ')" stroke-width="1.4"/><rect x="' + (x - 7) + '" y="249" width="14" height="4" rx="1" fill="url(#ac' + i + ')"/><ellipse cx="' + x + '" cy="266" rx="14" ry="13" fill="url(#ln' + i + ')"/><path d="M' + (x - 9) + ' 256 Q' + x + ' 266 ' + (x - 9) + ' 276 M' + (x + 9) + ' 256 Q' + x + ' 266 ' + (x + 9) + ' 276 M' + x + ' 253 V279" stroke="#7a1010" stroke-width="1" fill="none"/><rect x="' + (x - 7) + '" y="278" width="14" height="4" rx="1" fill="url(#ac' + i + ')"/>' +
      (A ? '<ellipse cx="' + x + '" cy="266" rx="20" ry="18" fill="#ff8a3a" opacity=".3" filter="url(#soft' + i + ')"><animate attributeName="opacity" values=".2;.5;.2" dur="1.8s" repeatCount="indefinite"/></ellipse><animateTransform attributeName="transform" type="rotate" values="-6 ' + x + ' 236;6 ' + x + ' 236;-6 ' + x + ' 236" dur="' + d + 's" repeatCount="indefinite"/>' : '') + '</g>';
    const cloud = (y, d, dir, sc) => A ? '<g opacity=".55"><g transform="scale(' + sc + ')"><ellipse cx="0" cy="' + y / sc + '" rx="24" ry="7" fill="#fff"/><ellipse cx="14" cy="' + (y / sc - 5) + '" rx="14" ry="7" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" values="' + (dir > 0 ? '-20 0;320 0' : '320 0;-20 0') + '" dur="' + d + 's" repeatCount="indefinite"/></g>' : '';
    return '<defs><radialGradient id="ln' + i + '" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#e2242a"/><stop offset="1" stop-color="#7a0a0a"/></radialGradient></defs>' + cloud(40, 16, 1, 1) + ring(i, 'bd' + i, 11) +
      '<path d="M62 66 Q150 30 238 66" fill="none" stroke="url(#ac' + i + ')" stroke-width="6"/><path d="M62 52 Q150 16 238 52" fill="none" stroke="url(#ac' + i + ')" stroke-width="2"/>' + rails(66, 1) +
      '<path d="M62 234 Q150 270 238 234" fill="none" stroke="url(#ac' + i + ')" stroke-width="6"/><path d="M62 248 Q150 284 238 248" fill="none" stroke="url(#ac' + i + ')" stroke-width="2"/>' + rails(234, -1) +
      lantern(40, 2.8) + lantern(260, 3.2) + cloud(150, 20, -1, 1.2) + (A ? sparkle(236, 100, 7, .3) + sparkle(62, 140, 5, 1.4) : '');
  };
  FR.non = (i, t, A) => {
    let ribs = ''; for (let k = 0; k <= 10; k++) ribs += '<line x1="0" y1="-32" x2="' + (-44 + k * 8.8) + '" y2="0" stroke="' + DARK(t.a) + '" stroke-width=".6" opacity=".6"/>';
    const p = PAL[t.m];
    const rib = (d0, d1, w, dur) => '<path d="' + d0 + '" fill="none" stroke="url(#en' + i + ')" stroke-width="' + w + '" stroke-linecap="round">' + (A ? '<animate attributeName="d" values="' + d0 + ';' + d1 + ';' + d0 + '" dur="' + dur + 's" repeatCount="indefinite"/>' : '') + '</path>';
    return '<defs><linearGradient id="en' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[0] + '"/><stop offset=".35" stop-color="' + p[1] + '"/><stop offset=".5" stop-color="' + p[2] + '"/><stop offset=".65" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[0] + '"/></linearGradient></defs>' +
      rib('M232 98 C276 150 214 196 260 262', 'M232 98 C262 150 232 196 274 258', 9, 3.4) + rib('M68 202 C30 222 54 262 20 286', 'M68 202 C40 230 40 262 12 278', 7, 3) +
      ring(i, 'en' + i, 12, '<rect x="70" y="70" width="160" height="160" rx="30" fill="none" stroke="url(#ac' + i + ')" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round"/><rect x="62" y="62" width="176" height="176" rx="36" fill="none" stroke="url(#ac' + i + ')" stroke-width="2.4"/>') +
      '<g transform="translate(212 66) rotate(18)"><path d="M0 -32 L48 0 Q0 10 -48 0Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '"/>' + ribs + '<path d="M0 -32 L48 0 Q0 10 -48 0Z" ' + SW(i) + '/><ellipse cx="0" cy="1" rx="48" ry="5" fill="none" stroke="url(#ac' + i + ')" stroke-width="2"/></g>' +
      '<circle cx="150" cy="246" r="17" fill="url(#en' + i + ')" stroke="url(#ac' + i + ')" stroke-width="3"/>' + emblem(t.e, 150, 246, .62, 'url(#ac' + i + ')') +
      (A ? sparkle(76, 76, 6, .2) + sparkle(236, 210, 5, 1.3) : '');
  };
  FR.tulip = (i, t, A) => {
    let fall = ''; if (A) for (let k = 0; k < 10; k++) { const x = 30 + k * 26, dur = 4 + (k % 3); fall += '<path d="M0 0 C-3 -2 -3 -7 0 -8 C3 -7 3 -2 0 0Z" fill="#ffc0d4"><animateMotion dur="' + dur + 's" begin="-' + (k * .7).toFixed(1) + 's" repeatCount="indefinite" path="M' + x + ' 20 q' + (k % 2 ? 24 : -24) + ' 130 ' + (k % 2 ? -12 : 12) + ' 280"/></path>'; }
    return '<defs>' + pinkDef(i) + '</defs>' + ring(i, 'bd' + i, 11, '<rect x="62" y="62" width="176" height="176" rx="36" fill="none" stroke="url(#ac' + i + ')" stroke-width="2"/>') +
      '<path d="M30 150 C30 90 50 66 110 54" fill="none" stroke="#2a140c" stroke-width="6" stroke-linecap="round"/><path d="M270 150 C270 210 250 234 190 246" fill="none" stroke="#2a140c" stroke-width="6" stroke-linecap="round"/><path d="M48 96 q-16 -6 -22 -20 M252 204 q16 6 22 20" stroke="#2a140c" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      [[34, 140, 1.1], [42, 104, 1], [26, 76, .8], [62, 70, 1.2], [96, 56, 1], [80, 48, .7], [266, 160, 1.1], [258, 196, 1], [274, 224, .8], [238, 230, 1.2], [204, 244, 1], [222, 254, .7]].map(([x, y, s]) => blossom(i, x, y, s)).join('') +
      (A ? '<circle cx="150" cy="52" r="30" fill="' + BC[t.b] + '" opacity=".3" filter="url(#soft' + i + ')"><animate attributeName="opacity" values=".2;.55;.2" dur="2.4s" repeatCount="indefinite"/></circle>' : '') +
      '<circle cx="150" cy="52" r="20" fill="none" stroke="url(#ac' + i + ')" stroke-width="4"/>' + ball(i, 150, 52, 17, t.b) + fall + (A ? sparkle(236, 80, 6, .4) + sparkle(66, 220, 5, 1.5) : '');
  };
  FR.flute = (i, t, A) => {
    let bub = ''; if (A) for (let k = 0; k < 18; k++) { const x = 40 + (k * 47) % 220, d = 3 + (k % 4) * .7; bub += '<circle cx="' + x + '" cy="290" r="' + (1.4 + (k % 3)) + '" fill="none" stroke="#e8f6ff" stroke-width="1"><animate attributeName="cy" values="290;10" dur="' + d + 's" begin="-' + (k * .41).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + d + 's" begin="-' + (k * .41).toFixed(2) + 's" repeatCount="indefinite"/></circle>'; }
    const curl = (sx, sy) => '<path transform="translate(150 150) scale(' + sx + ' ' + sy + ') translate(-150 -150)" d="M150 60 C120 40 84 46 76 70 C70 88 90 96 98 84 C104 74 94 66 88 72" fill="none" stroke="url(#bd' + i + ')" stroke-width="3.4" stroke-linecap="round"/>';
    let lat = ''; for (let k = 0; k < 4; k++) { const y = 246 + k * 10, w = 4 + k * 5; lat += '<path d="M' + (150 - w) + ' ' + y + ' L' + (150 + w + 5) + ' ' + (y + 10) + ' M' + (150 + w) + ' ' + y + ' L' + (150 - w - 5) + ' ' + (y + 10) + '" stroke="url(#bd' + i + ')" stroke-width="1"/>'; }
    return bub + ring(i, 'bd' + i, 10, '<rect x="63" y="63" width="174" height="174" rx="35" fill="none" stroke="url(#ac' + i + ')" stroke-width="1.6"/>') + curl(1, 1) + curl(-1, 1) + curl(1, -1) + curl(-1, -1) +
      [[150, 60], [60, 150], [240, 150]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + PAL[t.m][2] + '" stroke="url(#bd' + i + ')" stroke-width="2.5"/>').join('') +
      '<circle cx="150" cy="60" r="0"/>' + ball(i, 150, 56, 12, t.b) +
      '<path d="M146 234 H154 L170 288 H130Z" fill="url(#bd' + i + ')"/>' + lat + '<path d="M142 266 H158" stroke="url(#ac' + i + ')" stroke-width="2.4"/><path d="M144 288 Q150 274 156 288Z" fill="#141820"/>' +
      (A ? sparkle(236, 76, 7, 0) + sparkle(64, 220, 5, 1.2) : '');
  };
  FR.shell = (i, t, A) => {
    let pearls = ''; for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2, sx = Math.sign(Math.cos(a)) * Math.min(1, Math.abs(Math.cos(a)) * 1.6), sy = Math.sign(Math.sin(a)) * Math.min(1, Math.abs(Math.sin(a)) * 1.6); pearls += '<circle cx="' + (150 + sx * 80).toFixed(1) + '" cy="' + (150 + sy * 80).toFixed(1) + '" r="3.4" fill="url(#pr' + i + ')"/>'; }
    let sc = ''; for (let k = 0; k < 9; k++) { const a = (-170 + k * 20) * Math.PI / 180, b = (-150 + k * 20) * Math.PI / 180; sc += (k ? 'L' : 'M') + (150 + Math.cos(a) * 44).toFixed(1) + ' ' + (66 + Math.sin(a) * 44).toFixed(1) + ' Q' + (150 + Math.cos((a + b) / 2) * 50).toFixed(1) + ' ' + (66 + Math.sin((a + b) / 2) * 50).toFixed(1) + ' ' + (150 + Math.cos(b) * 44).toFixed(1) + ' ' + (66 + Math.sin(b) * 44).toFixed(1) + ' '; }
    const wave = (y, d, op) => '<path d="M20 ' + y + ' q12 -9 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="url(#ac' + i + ')" stroke-width="5" fill="none" opacity="' + op + '" stroke-linecap="round">' + (A ? '<animateTransform attributeName="transform" type="translate" values="0 0;-24 0;0 0" dur="' + d + 's" repeatCount="indefinite"/>' : '') + '</path>';
    return '<defs><radialGradient id="pr' + i + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#efe6ff"/><stop offset="1" stop-color="#9a9cc8"/></radialGradient><clipPath id="wv' + i + '"><rect x="10" y="236" width="280" height="60"/></clipPath></defs>' +
      '<g clip-path="url(#wv' + i + ')">' + wave(256, 3, .9) + wave(270, 2.4, .6) + wave(284, 3.4, .8) + '</g>' + ring(i, 'bd' + i, 12) + pearls +
      '<path d="' + sc + 'Z" fill="url(#bd' + i + ')" stroke="' + DARK(t.m) + '"/><path d="' + sc + 'Z" ' + SW(i) + '/>' +
      [0, 1, 2, 3, 4, 5, 6].map((k) => { const a = (-160 + k * 23) * Math.PI / 180; return '<path d="M150 66 L' + (150 + Math.cos(a) * 44).toFixed(1) + ' ' + (66 + Math.sin(a) * 44).toFixed(1) + '" stroke="' + DARK(t.m) + '" stroke-width=".9" opacity=".5"/>'; }).join('') +
      (A ? '<circle cx="150" cy="56" r="20" fill="#fff" opacity=".4" filter="url(#soft' + i + ')"><animate attributeName="opacity" values=".2;.7;.2" dur="2.2s" repeatCount="indefinite"/></circle>' : '') + '<circle cx="150" cy="56" r="11" fill="url(#pr' + i + ')"/><ellipse cx="146" cy="52" rx="3.4" ry="2.2" fill="#fff"/>' +
      (A ? sparkle(236, 92, 7, .2) + sparkle(64, 200, 5, 1.3) : '');
  };
  FR.neon = (i, t, A) => {
    let bulbs = ''; const NB = 40; for (let k = 0; k < NB; k++) { const p = k / NB * 688; let x, y; if (p < 172) { x = 64 + p; y = 64; } else if (p < 344) { x = 236; y = 64 + p - 172; } else if (p < 516) { x = 236 - (p - 344); y = 236; } else { x = 64; y = 236 - (p - 516); }
      bulbs += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="#fff6b0">' + (A ? '<animate attributeName="opacity" values="1;.12;.12;1" keyTimes="0;.33;.9;1" dur="1.2s" begin="-' + ((k % 3) * .4).toFixed(1) + 's" repeatCount="indefinite"/>' : '') + '</circle>'; }
    const pos = [[150, 38], [228, 58], [262, 150], [228, 242], [150, 264], [72, 242], [38, 150], [72, 58]];
    return '<defs><linearGradient id="nn' + i + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="300"><stop offset="0" stop-color="#ff2ad0"/><stop offset=".5" stop-color="#2ad8ff"/><stop offset="1" stop-color="#ff2ad0"/>' + (A ? '<animateTransform attributeName="gradientTransform" type="rotate" values="0 150 150;360 150 150" dur="4s" repeatCount="indefinite"/>' : '') + '</linearGradient></defs>' +
      '<rect x="50" y="50" width="200" height="200" rx="44" fill="none" stroke="url(#nn' + i + ')" stroke-width="6"' + (A ? ' filter="url(#glow' + i + ')"' : '') + ' opacity=".9"/>' + ring(i, 'ac' + i, 10) + bulbs +
      [1, 2, 3, 4, 5, 6, 7, 8].map((n, k) => ball(i, pos[k][0], pos[k][1], 14, n)).join('') + ball(i, 262, 40, 16, 9) + (A ? sparkle(40, 262, 6, .3) + sparkle(262, 262, 5, 1.4) : '');
  };
  FR.legend = (i, t, A) => {
    let rays = ''; if (A) { for (let k = 0; k < 20; k++) rays += '<path d="M150 150 L' + (150 + Math.cos(k / 20 * Math.PI * 2) * 170).toFixed(1) + ' ' + (150 + Math.sin(k / 20 * Math.PI * 2) * 170).toFixed(1) + ' L' + (150 + Math.cos((k + .45) / 20 * Math.PI * 2) * 170).toFixed(1) + ' ' + (150 + Math.sin((k + .45) / 20 * Math.PI * 2) * 170).toFixed(1) + 'Z" fill="#ffe7a0" opacity=".12"/>'; rays = '<g>' + rays + '<animateTransform attributeName="transform" type="rotate" values="0 150 150;360 150 150" dur="28s" repeatCount="indefinite"/></g>'; }
    const cue = (s) => '<line x1="' + (150 - s * 130) + '" y1="270" x2="' + (150 + s * 130) + '" y2="30" stroke="#3a1e00" stroke-width="7" stroke-linecap="round"/><line x1="' + (150 - s * 130) + '" y1="270" x2="' + (150 + s * 130) + '" y2="30" stroke="url(#ac' + i + ')" stroke-width="5" stroke-linecap="round"/><line x1="' + (150 - s * 130) + '" y1="270" x2="' + (150 - s * 96) + '" y2="207" stroke="#1a0a00" stroke-width="5.5" stroke-linecap="round"/><circle cx="' + (150 + s * 130) + '" cy="30" r="3" fill="#f4f0e4"/>';
    return rays + cue(1) + cue(-1) +
      laurel(150, 150, 112, 100, 250, -1, 'url(#ac' + i + ')') + laurel(150, 150, 112, 80, -70, 1, 'url(#ac' + i + ')') +
      ring(i, 'bd' + i, 13, '<rect x="60" y="60" width="180" height="180" rx="38" fill="none" stroke="url(#ac' + i + ')" stroke-width="3"/><rect x="60" y="60" width="180" height="180" rx="38" fill="none" stroke="#e2242a" stroke-width="1" stroke-dasharray="2 10"/>') +
      [[70, 70], [230, 70], [70, 230], [230, 230]].map(([x, y], k) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + (k % 3 ? '#3ad0ff' : '#ff2a4a') + '" stroke="url(#ac' + i + ')" stroke-width="2.4"/>').join('') +
      '<g><path d="M118 62 L122 30 L136 46 L150 22 L164 46 L178 30 L182 62Z" fill="url(#ac' + i + ')" stroke="' + DARK(t.a) + '" stroke-linejoin="round"/><rect x="116" y="58" width="68" height="8" rx="1.5" fill="url(#ac' + i + ')"/><circle cx="150" cy="22" r="4.4" fill="#ff2a4a"/><circle cx="122" cy="30" r="3" fill="#3ad0ff"/><circle cx="178" cy="30" r="3" fill="#3ad0ff"/><circle cx="150" cy="62" r="2.6" fill="#5dff9a"/>' +
      (A ? '<animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="2.6s" repeatCount="indefinite"/>' : '') + '</g>' + ball(i, 150, 248, 17, 9) +
      (A ? sparkle(250, 110, 7, 0) + sparkle(50, 190, 5, .9) + sparkle(240, 220, 5, 1.7) + sparkle(60, 90, 5, 2.4) : '');
  };
  function frame(t, anim) {
    if (!anim) { const key = 'f' + t.f + t.m + t.a + t.e + t.b; let h = IMG.get(key); if (!h) { h = toImg(frameRaw(t, false), 'frdeco sv'); IMG.set(key, h); } return h; }
    return frameRaw(t, true);
  }
  function frameRaw(t, anim) {
    const i = 'r' + (++N), A = !!anim;
    let s = '<svg class="frdeco sv" viewBox="6 6 288 288" aria-hidden="true"><defs>' + common(i) + ringSweep(i) + metal('bd' + i, t.m) + metal('ac' + i, t.a) + '<mask id="out' + i + '" maskUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340"><rect x="-20" y="-20" width="340" height="340" fill="#fff"/><rect x="78" y="78" width="144" height="144" rx="24" fill="#000"/></mask></defs><g mask="url(#out' + i + ')">' + (FR[t.f] || FR.guom)(i, t, A) + '</g></svg>';
    if (!A) s = s.replace(/<animate[^>]*\/>/g, '').replace(/<animateTransform[^>]*\/>/g, '').replace(/ filter="url\(#(glow|soft)[^)]*\)"/g, '');
    return s;
  }
  window.BTTrophy = { cup, frame, PAL };
})();
