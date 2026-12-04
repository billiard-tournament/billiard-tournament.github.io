// 5 khung Siêu VIP trong hòm (SVG động). Ảnh đại diện nằm giữa 2 lớp: lớp sau và lớp trước. © Nguyen Khang MEDIA
(function () {
const AV = () => '\u0001';
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
function tongue(x, y, w, h, dx) { return `M${x - w} ${y} C${x - w} ${y - h * .45} ${x - w * .25 + dx * .4} ${y - h * .62} ${x + dx} ${y - h} C${x + w * .3 + dx * .4} ${y - h * .6} ${x + w} ${y - h * .42} ${x + w} ${y} Z`; }
function flameSet(x, y, w, h, dur, delay, fill) {
  const v = [tongue(x, y, w, h, -w * .5), tongue(x, y, w * 1.05, h * 1.12, w * .45), tongue(x, y, w * .95, h * .9, -w * .2), tongue(x, y, w, h, -w * .5)].join(';');
  return `<path d="${tongue(x, y, w, h, 0)}" fill="${fill}"><animate attributeName="d" values="${v}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"/></path>`;
}
const F = {
// 🔥 HỎA NGỤC · VÒNG LỬA ĐỊA NGỤC: lửa 4 lớp (đỏ, cam, vàng, trắng) giống hòm Hỏa Ngục, cháy quanh toàn bộ khung, cao nhất ở đỉnh thành vương miện lửa
fire: (id) => { const rows = [];
  for (let k = 0; k <= 16; k++) { const a = (150 + k * 15) / 57.3, x = 150 + Math.cos(a) * 98, y = 150 + Math.sin(a) * 92, up = Math.max(0, -Math.sin(a));
    rows.push([x, y, 14 + up * 10, 30 + up * up * 58, .85 + (k % 5) * .13, (k * .37) % 1.2]); }
  const ring = (k, col) => rows.map(([x, y, w, h, d, dl]) => flameSet(x, y, w * (k * .6 + .4), h * k, d, dl, col)).join('');
  const embers = R(16, (i) => { const x = 60 + (i * 37) % 180, d = 1.4 + (i % 5) * .3, b = (i * .29) % 2; return `<circle cx="${x}" r="${1.4 + (i % 3) * .5}" fill="#ffd27a"><animate attributeName="cy" values="${i % 2 ? 120 : 70};${-10 + (i % 4) * 8}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x + 8};${x - 6}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`; });
  return `<defs><filter id="gl${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="mt${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".45" stop-color="#ff7a1a"/><stop offset="1" stop-color="#5a0e00"/></linearGradient>
  <radialGradient id="hl${id}"><stop offset=".5" stop-color="#ff4a0a" stop-opacity=".65"/><stop offset="1" stop-color="#ff4a0a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="150" cy="146" r="140" fill="url(#hl${id})"><animate attributeName="opacity" values=".7;1;.7" dur="1.6s" repeatCount="indefinite"/></circle>
  <g filter="url(#gl${id})">${ring(1, '#e5260a')}${ring(.74, '#ff7a14')}${ring(.48, '#ffd25a')}${ring(.24, '#fff7d6')}</g>
  ${AV(id)}
  <circle cx="150" cy="150" r="90" fill="none" stroke="url(#mt${id})" stroke-width="12"/><circle cx="150" cy="150" r="96.5" fill="none" stroke="#2a0600" stroke-width="2"/>
  <circle cx="150" cy="150" r="90" fill="none" stroke="#ffe680" stroke-width="2.6" stroke-dasharray="2 13 7 21 3 17 9 25" filter="url(#gl${id})"><animate attributeName="stroke" values="#ffe680;#ff4a0a;#fff6c0;#ffe680" dur="1.2s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" from="0 150 150" to="360 150 150" dur="20s" repeatCount="indefinite"/></circle>
  <g transform="translate(150 240)"><path d="M0 -15 C10 -6 12 2 9 8 C6 14 -6 14 -9 8 C-12 2 -8 -4 -3 -8 C-3 -2 0 0 2 -2 C3 -6 1 -11 0 -15Z" fill="#ffd25a" stroke="#5a0e00" stroke-width="2"/><circle r="0"/></g>
  ${embers}`; },

// ❄️ BĂNG GIÁ · VƯƠNG MIỆN BĂNG: khung lục giác pha lê, vương miện băng nhọn, cụm tinh thể 2 góc dưới, cực quang lượn phía sau, tuyết rơi
ice: (id) => { const hex = (r) => R(6, (i) => { const a = Math.PI / 3 * i - Math.PI / 2; return `${i ? 'L' : 'M'}${150 + Math.cos(a) * r} ${150 + Math.sin(a) * r}`; }) + 'Z';
  const shard = (x, y, h, w, rot) => `<path d="M${-w} 0 L0 ${-h} L${w} 0 L0 ${h * .18}Z" fill="url(#sh${id})" stroke="#e9fbff" stroke-width="1.2" transform="translate(${x} ${y}) rotate(${rot})"/>`;
  return `<defs><linearGradient id="sh${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#a8ecff"/><stop offset="1" stop-color="#1f74b8"/></linearGradient>
  <linearGradient id="fr${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset=".5" stop-color="#6fcfff"/><stop offset="1" stop-color="#0d3a63"/></linearGradient>
  <linearGradient id="au${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3dffb0" stop-opacity="0"/><stop offset=".5" stop-color="#3dffb0" stop-opacity=".55"/><stop offset="1" stop-color="#7f8cff" stop-opacity="0"/></linearGradient></defs>
  ${[0, 1].map((k) => `<path fill="url(#au${id})" opacity=".8"><animate attributeName="d" dur="${4 + k}s" repeatCount="indefinite" values="M20 ${60 + k * 30} Q90 ${20 + k * 20} 150 ${60 + k * 20} T280 ${50 + k * 30} L280 ${150 + k * 20} Q200 ${120} 150 ${150} T20 ${140} Z;M20 ${50 + k * 30} Q90 ${70 + k * 20} 150 ${40 + k * 20} T280 ${70 + k * 30} L280 ${140 + k * 20} Q200 ${160} 150 ${130} T20 ${150} Z;M20 ${60 + k * 30} Q90 ${20 + k * 20} 150 ${60 + k * 20} T280 ${50 + k * 30} L280 ${150 + k * 20} Q200 ${120} 150 ${150} T20 ${140} Z"/></path>`).join('')}
  ${AV(id, `<path d="${hex(86)}"/>`)}
  <path d="${hex(94)}" fill="none" stroke="url(#fr${id})" stroke-width="15" stroke-linejoin="round"/><path d="${hex(86)}" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".8"/>
  <g stroke="#ffffff" stroke-width="1.1" opacity=".7" fill="none"><path d="M76 108 l10 6 m-5 -3 l2 -7 M224 108 l-10 6 m5 -3 l-2 -7 M76 192 l10 -6 M224 192 l-10 -6"/></g>
  <path d="${hex(94)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 120" opacity=".95"><animate attributeName="stroke-dashoffset" values="0;-130" dur="2.2s" repeatCount="indefinite"/></path>
  ${shard(150, 58, 62, 11, 0)}${shard(126, 62, 44, 9, -14)}${shard(174, 62, 44, 9, 14)}${shard(106, 72, 28, 7, -30)}${shard(194, 72, 28, 7, 30)}
  ${shard(72, 214, 46, 10, -140)}${shard(86, 228, 34, 8, -165)}${shard(62, 196, 30, 7, -115)}${shard(228, 214, 46, 10, 140)}${shard(214, 228, 34, 8, 165)}${shard(238, 196, 30, 7, 115)}
  <circle cx="150" cy="112" r="0"/><g transform="translate(150 22)"><path d="M0 -8 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="1.4s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" values="0;90" dur="1.4s" repeatCount="indefinite"/></path></g>
  ${R(14, (i) => `<circle cx="${30 + (i * 19) % 240}" r="${1.2 + (i % 3) * .6}" fill="#fff"><animate attributeName="cy" values="-10;300" dur="${3 + (i % 5) * .7}s" begin="${i * .35}s" repeatCount="indefinite"/><animate attributeName="cx" values="${30 + (i * 19) % 240};${40 + (i * 19) % 240};${26 + (i * 19) % 240}" dur="${3 + (i % 5) * .7}s" begin="${i * .35}s" repeatCount="indefinite"/></circle>`)}`; },

// ⚡ SẤM SÉT · LÒ PHẢN ỨNG: 2 vòng kim loại xoay ngược nhau, lõi plasma, 2 cột thu sét hai bên, tia sét phóng qua đỉnh
bolt: (id) => `<defs><linearGradient id="mt${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e9f5"/><stop offset=".45" stop-color="#6b7088"/><stop offset="1" stop-color="#1a1c2a"/></linearGradient>
  <radialGradient id="cr${id}"><stop offset=".55" stop-color="#b07cff" stop-opacity=".0"/><stop offset=".75" stop-color="#b07cff" stop-opacity=".6"/><stop offset="1" stop-color="#5a1fd0" stop-opacity="0"/></radialGradient>
  <radialGradient id="pl${id}" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e0c4ff"/><stop offset=".75" stop-color="#8a3dff"/><stop offset="1" stop-color="#2a0a70"/></radialGradient></defs>
  <circle cx="150" cy="150" r="136" fill="url(#cr${id})"><animate attributeName="r" values="128;140;128" dur="1s" repeatCount="indefinite"/></circle>
  ${[-1, 1].map((sd) => `<g transform="translate(${150 + sd * 112} 150)"><rect x="-7" y="-70" width="14" height="96" rx="4" fill="url(#mt${id})" stroke="#11121d" stroke-width="2"/>${R(5, (i) => `<rect x="-13" y="${-62 + i * 18}" width="26" height="7" rx="3" fill="url(#mt${id})" stroke="#11121d" stroke-width="1.5"/>`)}<circle cy="-80" r="12" fill="url(#pl${id})"><animate attributeName="r" values="11;14;11" dur=".9s" repeatCount="indefinite"/></circle></g>`).join('')}
  ${['M38 70 L70 46 L84 58 L118 30 L130 44 L150 22 L170 44 L182 30 L216 58 L230 46 L262 70', 'M38 70 L64 36 L80 52 L112 26 L128 40 L150 16 L172 40 L188 26 L220 52 L236 36 L262 70', 'M38 70 L74 54 L92 34 L120 50 L138 24 L162 38 L180 22 L206 48 L226 36 L262 70'].map((d, i) => `<path d="${d}" fill="none" stroke="${i ? '#d4b2ff' : '#ffffff'}" stroke-width="${i ? 2 : 3}" stroke-linejoin="round"><animate attributeName="opacity" values="${['1;0;0;1;0', '0;1;0;0;1', '0;0;1;0;0'][i]}" dur="${.9 + i * .15}s" repeatCount="indefinite"/></path>`).join('')}
  ${AV(id)}
  <circle cx="150" cy="150" r="104" fill="none" stroke="url(#mt${id})" stroke-width="9" stroke-dasharray="40 14"><animateTransform attributeName="transform" type="rotate" from="0 150 150" to="360 150 150" dur="8s" repeatCount="indefinite"/></circle>
  <circle cx="150" cy="150" r="92" fill="none" stroke="url(#mt${id})" stroke-width="12"/>
  <circle cx="150" cy="150" r="92" fill="none" stroke="#b07cff" stroke-width="3" stroke-dasharray="3 9"><animateTransform attributeName="transform" type="rotate" from="360 150 150" to="0 150 150" dur="4s" repeatCount="indefinite"/></circle>
  <circle cx="150" cy="150" r="86" fill="none" stroke="#e0c4ff" stroke-width="2"><animate attributeName="opacity" values=".3;1;.3" dur=".6s" repeatCount="indefinite"/></circle>
  <g transform="translate(150 250)"><circle r="17" fill="#11121d" stroke="url(#mt${id})" stroke-width="4"/><path d="M4 -11 l-11 14 h8 l-4 10 11 -14 h-8z" fill="#fff4b0" stroke="#7a3dff" stroke-width="1.2"/></g>`,

// 🌌 THIÊN HÀ · CỔNG VŨ TRỤ: xoáy thiên hà quay sau avatar, vành hành tinh nghiêng đi qua trước và sau avatar, mặt trăng + sao băng
star: (id) => `<defs><radialGradient id="cs${id}"><stop offset=".45" stop-color="#ffd6f6"/><stop offset=".6" stop-color="#d14cff" stop-opacity=".7"/><stop offset=".8" stop-color="#4b3cff" stop-opacity=".35"/><stop offset="1" stop-color="#070821" stop-opacity="0"/></radialGradient>
  <linearGradient id="rn${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fd8ff" stop-opacity=".2"/><stop offset=".5" stop-color="#e8e2ff"/><stop offset="1" stop-color="#ff9ae6" stop-opacity=".2"/></linearGradient>
  <linearGradient id="mt${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0ebff"/><stop offset=".5" stop-color="#8a76ff"/><stop offset="1" stop-color="#1b1550"/></linearGradient>
  <clipPath id="bk${id}"><rect x="0" y="0" width="300" height="150"/></clipPath><clipPath id="ft${id}"><rect x="0" y="150" width="300" height="160"/></clipPath></defs>
  <circle cx="150" cy="150" r="138" fill="url(#cs${id})"/>
  <g transform="translate(150 150)">${R(3, (a) => `<path d="M0 0 C 40 -10 70 20 60 60 C 50 100 -10 120 -60 100" fill="none" stroke="${['#ffd6f6', '#a9b8ff', '#ff9ae6'][a]}" stroke-width="5" opacity=".55" transform="rotate(${a * 120})"/>`)}${R(40, (i) => `<circle cx="${Math.cos(i * 2.4) * (40 + i * 2.4)}" cy="${Math.sin(i * 2.4) * (40 + i * 2.4)}" r="${i % 4 ? 1.2 : 2.2}" fill="#fff" opacity=".8"/>`)}
   <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="16s" repeatCount="indefinite" additive="sum"/></g>
  <g clip-path="url(#bk${id})"><ellipse cx="150" cy="150" rx="140" ry="36" fill="none" stroke="url(#rn${id})" stroke-width="9" transform="rotate(-18 150 150)"/></g>
  ${AV(id)}
  <circle cx="150" cy="150" r="90" fill="none" stroke="url(#mt${id})" stroke-width="10"/>${R(12, (i) => `<circle cx="${150 + Math.cos(i * .524) * 90}" cy="${150 + Math.sin(i * .524) * 90}" r="2.2" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="${1 + (i % 4) * .4}s" repeatCount="indefinite"/></circle>`)}
  <g clip-path="url(#ft${id})"><ellipse cx="150" cy="150" rx="140" ry="36" fill="none" stroke="url(#rn${id})" stroke-width="9" transform="rotate(-18 150 150)"/></g>
  <g transform="rotate(-18 150 150)"><circle r="11" fill="#ffb25a" stroke="#fff3d6" stroke-width="2"><animateMotion dur="6s" repeatCount="indefinite" path="M10 150 A140 36 0 1 0 290 150 A140 36 0 1 0 10 150"/></circle></g>
  <g transform="translate(236 56)"><circle r="16" fill="#f4f0ff"/><circle cx="6" cy="-4" r="15" fill="#2a1f6e"/><circle cx="-6" cy="4" r="2.4" fill="#cfc8ff"/></g>
  ${[0, 1].map((k) => `<path d="M0 0 L46 -16" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0"><animateMotion dur="2.6s" begin="${k * 1.3}s" repeatCount="indefinite" path="M${300 - k * 60} ${10 + k * 30} L${120 - k * 60} ${80 + k * 30}"/><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="${k * 1.3}s" repeatCount="indefinite"/></path>`).join('')}`,

// 👑 HOÀNG KIM · HUY HIỆU HOÀNG GIA: vòng nguyệt quế vàng, vương miện lớn, dải ruy băng VIP, đôi cánh vàng nhiều lớp, đá quý, hào quang
gold: (id) => `<defs><linearGradient id="rg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".62" stop-color="#b8790a"/><stop offset=".85" stop-color="#ffe27a"/><stop offset="1" stop-color="#9a6100"/></linearGradient>
  <linearGradient id="wg${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#f5c431"/><stop offset="1" stop-color="#b8790a" stop-opacity=".1"/></linearGradient>
  <linearGradient id="rb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d81b3c"/><stop offset="1" stop-color="#6a0012"/></linearGradient>
  <radialGradient id="ry${id}"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffc83a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="150" cy="146" r="128" fill="url(#ry${id})" opacity=".28"><animate attributeName="opacity" values=".18;.34;.18" dur="3s" repeatCount="indefinite"/></circle>
  <g>${R(36, (k) => { const a = k * 10 / 57.3, r = 118 + (k % 3) * 7; return `<circle cx="${(150 + Math.cos(a) * r).toFixed(1)}" cy="${(148 + Math.sin(a) * r * .94).toFixed(1)}" r="${k % 4 ? .9 : 1.7}" fill="#fff1b8" opacity="${k % 4 ? .45 : .9}"/>`; })}<animateTransform attributeName="transform" type="rotate" from="0 150 148" to="360 150 148" dur="40s" repeatCount="indefinite"/></g>
  ${[-1, 1].map((sd) => `<g transform="translate(${150 + sd * 78} 128) scale(${sd} 1)"><g>${R(7, (i) => `<path d="M0 ${-6 + i * 7} Q${50 + i * 4} ${-54 + i * 12} ${108 - i * 11} ${-44 + i * 16} Q${56 - i * 3} ${-12 + i * 9} 0 ${6 + i * 7}Z" fill="url(#wg${id})" stroke="#9a6100" stroke-width="1" opacity="${1 - i * .06}"/>`)}<animateTransform attributeName="transform" type="rotate" values="0;-10;0" dur="1.8s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"/></g></g>`).join('')}
  ${AV(id)}
  ${[-1, 1].map((sd) => R(9, (i) => { const a = (sd < 0 ? 200 - i * 14 : -20 + i * 14) / 57.3, x = 150 + Math.cos(a) * 100, y = 150 + Math.sin(a) * 100; return `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="url(#rg${id})" stroke="#7a5200" stroke-width="1" transform="rotate(${a * 57.3 + 90 + sd * 35} ${x} ${y})"/>`; })).join('')}
  <circle cx="150" cy="150" r="90" fill="none" stroke="url(#rg${id})" stroke-width="13"/><circle cx="150" cy="150" r="84" fill="none" stroke="#7a5200" stroke-width="1.5"/>
  ${[['#ff2e55', -90], ['#2bd67b', -45], ['#2f8bff', 0], ['#c77dff', 45], ['#ff2e55', 135], ['#2f8bff', 180], ['#2bd67b', 225]].map(([c, a]) => `<circle cx="${150 + Math.cos(a / 57.3) * 90}" cy="${150 + Math.sin(a / 57.3) * 90}" r="6" fill="${c}" stroke="#fff" stroke-width="1.2"/>`).join('')}
  <g transform="translate(150 238)"><path d="M-78 -6 L-58 -14 L58 -14 L78 -6 L66 6 L78 18 L56 14 L-56 14 L-78 18 L-66 6Z" fill="url(#rb${id})" stroke="#ffd34a" stroke-width="2"/><text y="7" text-anchor="middle" font-size="17" font-weight="900" letter-spacing="6" font-family="system-ui" fill="#ffe27a">VIP</text></g>
  <g><g transform="translate(150 54)"><path d="M-42 18 L-50 -22 L-24 0 L0 -40 L24 0 L50 -22 L42 18Z" fill="url(#rg${id})" stroke="#6a4300" stroke-width="3"/><rect x="-44" y="12" width="88" height="12" rx="3" fill="url(#rg${id})" stroke="#6a4300" stroke-width="2"/>
   <circle cy="-40" r="6" fill="#57d4ff" stroke="#fff" stroke-width="1.5"/><circle cx="-50" cy="-22" r="5" fill="#ff2e55" stroke="#fff"/><circle cx="50" cy="-22" r="5" fill="#ff2e55" stroke="#fff"/><circle cy="2" r="6" fill="#2bd67b" stroke="#fff" stroke-width="1.5"/><circle cx="-26" cy="18" r="3.4" fill="#2f8bff"/><circle cx="26" cy="18" r="3.4" fill="#2f8bff"/></g>
   <animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.2s" repeatCount="indefinite"/></g>
  ${R(8, (i) => { const a = i * .785, x = 150 + Math.cos(a) * 128, y = 145 + Math.sin(a) * 118; return `<path d="M${x} ${y - 8} l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" fill="#fffbe0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${i * .2}s" repeatCount="indefinite"/></path>`; })}
  <clipPath id="sc${id}"><circle cx="150" cy="150" r="97"/></clipPath><g clip-path="url(#sc${id})"><linearGradient id="sw${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><rect x="-40" y="40" width="44" height="220" fill="url(#sw${id})" transform="skewX(-20)"><animate attributeName="x" values="-60;330" dur="3s" repeatCount="indefinite"/></rect></g>`,
};

  let N = 0;
  // trả về [lớp sau, lớp trước] dạng SVG; ảnh đại diện (tròn) đặt giữa, chiếm vòng tròn bán kính 84 quanh tâm (150,150)
  const LITE = (() => { try { return matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } })(); // điện thoại: bỏ lớp làm nhoè (nặng) cho mượt
  function layers(theme) { const id = 'vf' + (++N); let s = F[theme] ? F[theme](id) : ''; if (LITE) s = s.replace(/ filter="url\(#[^)]*\)"/g, ''); const i = s.indexOf('\u0001');
    const wrap = (x, cls) => '<svg class="frdeco vf' + cls + '" viewBox="0 0 300 300" aria-hidden="true">' + x + '</svg>';
    return [wrap(s.slice(0, i), ' back'), wrap(s.slice(i + 1), '')]; }
  window.BTVipFrames = { layers, THEMES: Object.keys(F) };
})();
