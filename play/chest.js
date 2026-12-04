// Hòm vật phẩm 2.1: 5 hòm, mở 1 hoặc 10, thẻ úp kiểu PUBG Mobile, màn khoe Siêu VIP. © Nguyen Khang MEDIA
(function () {
  const T = [
    { id: 'fire', name: 'HỎA NGỤC', tag: 'Lửa · đỏ cam', price: '5.000', c: '#ff6a1a', c1: '#5a1206', c2: '#b8320c', band: '#2a0b05', trim: '#ffb347', fx: 'fire',
      emb: '<path d="M100 74c10 12 16 22 6 34 4-10-2-16-6-20-2 8-10 12-10 22 0 9 7 15 16 15s16-6 16-16c0-14-14-22-22-35z" fill="#ffd27a" stroke="#7a1e00" stroke-width="2"/>',
      cues: ['Than Hồng', 'Tro Tàn', 'Lửa Trại', 'Dung Nham', 'Phượng Lửa', 'Hỏa Thần'] },
    { id: 'ice', name: 'BĂNG GIÁ', tag: 'Băng · xanh lạnh', price: '5.000', c: '#57d4ff', c1: '#0b2c4a', c2: '#1e6fa8', band: '#08213a', trim: '#bfefff', fx: 'ice',
      emb: '<g stroke="#e9fbff" stroke-width="4" stroke-linecap="round"><path d="M100 72v52M77 85l46 26M77 111l46-26"/><path d="M93 76l7 6 7-6M93 120l7-6 7 6" fill="none"/></g>',
      cues: ['Sương Muối', 'Tuyết Trắng', 'Gió Bấc', 'Băng Tinh', 'Bắc Cực Quang', 'Nữ Hoàng Băng'] },
    { id: 'bolt', name: 'SẤM SÉT', tag: 'Điện · tím sáng', price: '8.000', c: '#b07cff', c1: '#1f0f42', c2: '#4b25a0', band: '#140a2c', trim: '#e2cfff', fx: 'bolt',
      emb: '<path d="M108 70l-22 34h14l-8 26 24-36h-14z" fill="#fff4b0" stroke="#5a2bb0" stroke-width="2" stroke-linejoin="round"/>',
      cues: ['Tĩnh Điện', 'Tia Lửa Điện', 'Giông Bão', 'Cuồng Phong', 'Lôi Vương', 'Thần Sấm'] },
    { id: 'star', name: 'THIÊN HÀ', tag: 'Vũ trụ · tím xanh', price: '12.000', c: '#6f8cff', c1: '#0a0d2e', c2: '#2a2f8a', band: '#070920', trim: '#c7b8ff', fx: 'star',
      emb: '<circle cx="100" cy="100" r="18" fill="#2b1f6e" stroke="#d6ccff" stroke-width="3"/><ellipse cx="100" cy="100" rx="30" ry="9" fill="none" stroke="#9fb4ff" stroke-width="3" transform="rotate(-20 100 100)"/><circle cx="94" cy="95" r="4" fill="#fff"/>',
      cues: ['Sao Băng', 'Mặt Trăng', 'Tinh Vân', 'Hố Đen', 'Siêu Tân Tinh', 'Vũ Trụ'] },
    { id: 'gold', name: 'HOÀNG KIM', tag: 'Vàng · kim cương', price: '20.000', c: '#ffcc3a', c1: '#4a2d00', c2: '#b37b06', band: '#2a1a00', trim: '#fff1b3', fx: 'gold',
      emb: '<path d="M78 112l-6-30 16 12 12-20 12 20 16-12-6 30z" fill="#ffe27a" stroke="#6a4300" stroke-width="2.5" stroke-linejoin="round"/><rect x="78" y="112" width="44" height="8" rx="2" fill="#ffd34a" stroke="#6a4300" stroke-width="2"/><circle cx="100" cy="98" r="4" fill="#57d4ff"/>',
      cues: ['Đồng Xu', 'Thỏi Vàng', 'Ngọc Trai', 'Kim Cương', 'Vương Miện', 'Đế Vương'] },
  ];
  const D = {
  // HỎA NGỤC: hòm đá núi lửa, nứt dung nham, lửa liếm trên nắp
  fire: (u) => `
   <defs><linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1c14"/><stop offset="1" stop-color="#140806"/></linearGradient>
   <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".45" stop-color="#ff8a1d"/><stop offset="1" stop-color="#8a1e00"/></linearGradient>
   <filter id="${u}gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="${u}fl" cx=".5" cy=".85" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".35" stop-color="#ffb02e"/><stop offset=".75" stop-color="#ff3d0a"/><stop offset="1" stop-color="#ff3d0a" stop-opacity="0"/></radialGradient></defs>
   <ellipse cx="100" cy="178" rx="72" ry="9" fill="#000" opacity=".5"/>
   <ellipse cx="100" cy="176" rx="60" ry="6" fill="#ff5a14" opacity=".35" filter="url(#${u}gl)"><animate attributeName="opacity" values=".2;.5;.2" dur="1.6s" repeatCount="indefinite"/></ellipse>
   <path d="M28 100 L36 96 L60 98 L84 94 L118 97 L146 94 L172 99 L170 132 L174 168 L140 172 L102 169 L66 173 L30 170 L26 136 Z" fill="url(#${u}r)" stroke="#0a0302" stroke-width="3"/>
   <g fill="none" stroke="#ff7a1a" stroke-width="2.6" stroke-linecap="round" filter="url(#${u}gl)"><path d="M44 104 l8 14 -6 10 10 16 -4 18"/><path d="M150 102 l-6 12 8 10 -10 18 6 14"/><path d="M96 168 l4 -10 -6 -8"/>
    <animate attributeName="stroke" values="#ff7a1a;#ffd34a;#ff4a0a;#ff7a1a" dur="1.3s" repeatCount="indefinite"/></g>
   <rect x="24" y="160" width="152" height="12" rx="4" fill="url(#${u}m)" stroke="#3a0e00" stroke-width="2"/>
   <g class="lid">
    <path d="M26 100 L28 76 Q34 48 64 46 L96 42 Q140 40 164 54 Q174 64 172 100 Z" fill="url(#${u}r)" stroke="#0a0302" stroke-width="3"/>
    ${fireCrown(u)}
    <g fill="none" stroke="#ffb02e" stroke-width="2.2" stroke-linecap="round" filter="url(#${u}gl)"><path d="M70 50 l6 14 -8 10 6 14"/><path d="M128 46 l-4 12 10 10 -6 16"/>
     <animate attributeName="opacity" values="1;.4;1" dur="1.1s" repeatCount="indefinite"/></g>
    <rect x="22" y="92" width="156" height="12" rx="4" fill="url(#${u}m)" stroke="#3a0e00" stroke-width="2"/>
   </g>
   <g transform="translate(100 128)"><path d="M0 -26 L20 -6 L12 22 L-12 22 L-20 -6 Z" fill="#1c0905" stroke="url(#${u}m)" stroke-width="4"/>
    <path d="M0 -14 c6 8 9 13 4 19 2 -5 -1 -8 -4 -10 -1 4 -6 6 -6 12 0 5 4 9 9 9 s10 -4 10 -10 c0 -9 -8 -13 -13 -20z" fill="url(#${u}fl)" transform="translate(-3 -2)" filter="url(#${u}gl)"/></g>`,
  
  // BĂNG GIÁ: khối băng trong suốt, nắp là cụm pha lê nhọn
  ice: (u) => `
   <defs><linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8fbff" stop-opacity=".95"/><stop offset=".4" stop-color="#7fd8ff" stop-opacity=".85"/><stop offset="1" stop-color="#1b6fb0" stop-opacity=".95"/></linearGradient>
   <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#9fe6ff"/><stop offset="1" stop-color="#2b86c9"/></linearGradient>
   <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9bb3c7"/><stop offset=".5" stop-color="#f4fbff"/><stop offset="1" stop-color="#7d97ad"/></linearGradient>
   <radialGradient id="${u}c"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#7fe3ff" stop-opacity=".8"/><stop offset="1" stop-color="#7fe3ff" stop-opacity="0"/></radialGradient></defs>
   <ellipse cx="100" cy="178" rx="72" ry="9" fill="#06223a" opacity=".55"/>
   <path d="M18 176 q10 -10 22 -6 q8 -8 20 -2 q14 -8 28 0 q16 -8 30 0 q14 -6 26 2 q12 -4 20 6 z" fill="#e9fbff" opacity=".9"/>
   <rect x="30" y="98" width="140" height="72" rx="6" fill="url(#${u}b)" stroke="#d9f6ff" stroke-width="2.5"/>
   <circle cx="100" cy="132" r="34" fill="url(#${u}c)" opacity=".75"><animate attributeName="r" values="30;38;30" dur="2.4s" repeatCount="indefinite"/></circle>
   <g stroke="#ffffff" stroke-width="2" opacity=".55"><path d="M40 108 l22 -6"/><path d="M42 160 l30 -40"/><path d="M148 160 l14 -30"/></g>
   <g fill="url(#${u}m)" stroke="#5a7890" stroke-width="1.5"><path d="M28 96 h18 v8 h-10 v10 h-8z"/><path d="M172 96 h-18 v8 h10 v10 h8z"/><path d="M28 172 h18 v-8 h-10 v-10 h-8z"/><path d="M172 172 h-18 v-8 h10 v-10 h8z"/></g>
   <g class="lid">
    <path d="M28 100 L30 82 Q100 66 170 82 L172 100 Z" fill="url(#${u}b)" stroke="#d9f6ff" stroke-width="2.5"/>
    <g stroke="#e9fbff" stroke-width="1.6" stroke-linejoin="round">
     <path d="M44 84 L52 50 L60 82 Z" fill="url(#${u}s)"/><path d="M58 82 L70 30 L82 78 Z" fill="url(#${u}s)"/><path d="M80 78 L96 12 L110 76 Z" fill="url(#${u}s)"/>
     <path d="M106 76 L124 26 L134 80 Z" fill="url(#${u}s)"/><path d="M130 80 L146 46 L154 84 Z" fill="url(#${u}s)"/>
     <path d="M88 76 L80 40 L94 74 Z" fill="#ffffff" opacity=".7"/></g>
    <g fill="#ffffff"><path d="M96 20 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite"/></path>
     <path d="M124 34 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin=".9s" repeatCount="indefinite"/></path></g>
    <rect x="26" y="94" width="148" height="8" rx="3" fill="url(#${u}m)" stroke="#5a7890" stroke-width="1.5"/>
   </g>
   <g transform="translate(100 132)"><path d="M0 -22 L19 -11 L19 11 L0 22 L-19 11 L-19 -11 Z" fill="#0d3a63" stroke="url(#${u}m)" stroke-width="3.5"/>
    <g stroke="#e9fbff" stroke-width="3" stroke-linecap="round"><path d="M0 -13v26M-11 -6.5l22 13M-11 6.5l22 -13"/></g>
    <animateTransform attributeName="transform" type="rotate" values="0;8;-8;0" dur="4s" repeatCount="indefinite" additive="sum"/></g>`,
  
  // SẤM SÉT: hộp thép công nghệ, 2 cột phát điện, quả cầu plasma trên nắp
  bolt: (u) => `
   <defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f63"/><stop offset=".5" stop-color="#23263a"/><stop offset="1" stop-color="#11121d"/></linearGradient>
   <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b7088"/><stop offset=".5" stop-color="#d7dbea"/><stop offset="1" stop-color="#5a5f78"/></linearGradient>
   <radialGradient id="${u}p" cx=".45" cy=".4"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#e0c4ff"/><stop offset=".7" stop-color="#8a3dff"/><stop offset="1" stop-color="#3a0f8a"/></radialGradient>
   <filter id="${u}gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <ellipse cx="100" cy="178" rx="74" ry="9" fill="#000" opacity=".5"/>
   <path d="M38 100 h124 l8 10 v52 l-8 10 h-124 l-8 -10 v-52 z" fill="url(#${u}s)" stroke="#0a0a12" stroke-width="3"/>
   <g fill="none" stroke="#b07cff" stroke-width="2.4" filter="url(#${u}gl)"><path d="M44 112 h34 l6 8 h32 l6 -8 h34"/><path d="M44 160 h40 l6 -6 h20 l6 6 h40"/>
    <animate attributeName="stroke-opacity" values="1;.35;1;.6;1" dur="1.4s" repeatCount="indefinite"/></g>
   <g fill="url(#${u}m)" stroke="#16172a" stroke-width="1.5">${[0, 1, 2, 3, 4].map((i) => `<rect x="12" y="${92 + i * 15}" width="18" height="9" rx="3"/><rect x="170" y="${92 + i * 15}" width="18" height="9" rx="3"/>`).join('')}</g>
   <circle cx="21" cy="84" r="7" fill="url(#${u}p)" filter="url(#${u}gl)"/><circle cx="179" cy="84" r="7" fill="url(#${u}p)" filter="url(#${u}gl)"/>
   <g class="lid">
    <path d="M30 100 L36 72 L64 60 H136 L164 72 L170 100 Z" fill="url(#${u}s)" stroke="#0a0a12" stroke-width="3"/>
    <path d="M40 92 L44 76 L66 66 H134 L156 76 L160 92" fill="none" stroke="#b07cff" stroke-width="2" filter="url(#${u}gl)" opacity=".85"/>
    <ellipse cx="100" cy="60" rx="30" ry="8" fill="url(#${u}m)" stroke="#16172a" stroke-width="2"/>
    <circle cx="100" cy="40" r="24" fill="url(#${u}p)" opacity=".95" filter="url(#${u}gl)"><animate attributeName="r" values="23;25;23" dur="1.2s" repeatCount="indefinite"/></circle>
    <g fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".9"><path d="M100 40 l-8 -10 4 -4 -6 -6"><animate attributeName="opacity" values="1;0;1;0;1" dur=".8s" repeatCount="indefinite"/></path>
     <path d="M100 40 l10 -6 2 -8 8 -4"><animate attributeName="opacity" values="0;1;0;1;0" dur=".9s" repeatCount="indefinite"/></path><path d="M100 40 l-4 12 -8 4"><animate attributeName="opacity" values="1;0;0;1" dur="1.1s" repeatCount="indefinite"/></path></g>
    <path d="M30 98 h140 v6 h-140 z" fill="url(#${u}m)"/>
   </g>
   <path d="M21 84 Q60 54 100 40 T179 84" fill="none" stroke="#e6d4ff" stroke-width="2" filter="url(#${u}gl)" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" values="0;-22" dur=".5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0;1;0" dur="2.2s" repeatCount="indefinite"/></path>
   <g transform="translate(100 136)"><circle r="20" fill="#11121d" stroke="url(#${u}m)" stroke-width="4"/><path d="M4 -14 l-12 16 h8 l-4 12 12 -16 h-8z" fill="#fff2a0" stroke="#7a3dff" stroke-width="1.5" stroke-linejoin="round" filter="url(#${u}gl)"/></g>`,
  
  // THIÊN HÀ: hòm tròn đêm sao, nắp kính chứa tinh vân xoáy, vành quỹ đạo có hành tinh
  star: (u) => `
   <defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f5e"/><stop offset="1" stop-color="#070821"/></linearGradient>
   <radialGradient id="${u}n" cx=".4" cy=".45" r=".7"><stop offset="0" stop-color="#ffd6f6"/><stop offset=".25" stop-color="#d14cff"/><stop offset=".55" stop-color="#4b3cff"/><stop offset="1" stop-color="#070821"/></radialGradient>
   <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a76ff"/><stop offset=".5" stop-color="#e8e2ff"/><stop offset="1" stop-color="#6a58d8"/></linearGradient>
   <clipPath id="${u}cl"><path d="M34 96 Q34 34 100 34 Q166 34 166 96 Z"/></clipPath>
   <filter id="${u}gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <ellipse cx="100" cy="178" rx="70" ry="9" fill="#000" opacity=".5"/>
   <ellipse cx="100" cy="112" rx="92" ry="26" fill="none" stroke="#9fb4ff" stroke-width="2" opacity=".45" transform="rotate(-10 100 112)"/>
   <path d="M30 100 h140 v54 q0 18 -18 18 h-104 q-18 0 -18 -18z" fill="url(#${u}b)" stroke="#05061a" stroke-width="3"/>
   <g fill="#ffffff">${[[46, 118], [62, 150], [80, 112], [142, 120], [156, 152], [126, 160], [70, 132], [150, 136]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 2}"><animate attributeName="opacity" values=".2;1;.2" dur="${1.4 + i * .3}s" repeatCount="indefinite"/></circle>`).join('')}</g>
   <path d="M46 118 L70 132 L62 150 M142 120 L150 136 L156 152 L126 160" fill="none" stroke="#c7b8ff" stroke-width=".9" opacity=".6"/>
   <rect x="26" y="160" width="148" height="10" rx="5" fill="url(#${u}m)" opacity=".9"/>
   <g class="lid">
    <path d="M34 96 Q34 34 100 34 Q166 34 166 96 Z" fill="url(#${u}n)" stroke="url(#${u}m)" stroke-width="3"/>
    <g clip-path="url(#${u}cl)"><g transform="translate(100 70)"><path d="M0 0 C 18 -4 26 10 14 18 C 0 28 -26 14 -22 -6 C -18 -30 22 -34 34 -10" fill="none" stroke="#ffe3fb" stroke-width="3" opacity=".7" filter="url(#${u}gl)"/>
     <path d="M0 0 C -18 4 -26 -10 -14 -18 C 0 -28 26 -14 22 6 C 18 30 -22 34 -34 10" fill="none" stroke="#a9b8ff" stroke-width="3" opacity=".6" filter="url(#${u}gl)"/>
     <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="14s" repeatCount="indefinite" additive="sum"/></g>
     <circle cx="100" cy="70" r="6" fill="#fff" filter="url(#${u}gl)"/>
     <path d="M48 64 Q100 50 152 64" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/></g>
    <rect x="26" y="92" width="148" height="10" rx="5" fill="url(#${u}m)"/>
   </g>
   <path d="M8 112 A 92 26 -10 0 0 192 112" fill="none" stroke="#c7d2ff" stroke-width="2.4" transform="rotate(-10 100 112)" opacity=".85"/>
   <circle r="7" fill="#ffb25a" stroke="#fff3d6" stroke-width="1.5" filter="url(#${u}gl)"><animateMotion dur="6s" repeatCount="indefinite" path="M8 128 A 92 26 -10 0 0 192 96 A 92 26 -10 0 0 8 128"/></circle>
   <g transform="translate(100 136)"><circle r="18" fill="#0d0f3a" stroke="url(#${u}m)" stroke-width="3.5"/><path d="M4 -11 a12 12 0 1 0 6 20 a9 9 0 1 1 -6 -20z" fill="#fff6d0"/></g>`,
  
  // HOÀNG KIM: rương báu hoàng gia, hào quang xoay, ánh vàng rỉ từ khe nắp, vương miện lơ lửng, xu bật ra
  gold: (u) => `
   <defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".62" stop-color="#b8790a"/><stop offset=".85" stop-color="#ffe27a"/><stop offset="1" stop-color="#9a6100"/></linearGradient>
   <linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8163a"/><stop offset="1" stop-color="#3e0410"/></linearGradient>
   <radialGradient id="${u}c" cx=".35" cy=".3"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#f7c62e"/><stop offset="1" stop-color="#9a6100"/></radialGradient>
   <radialGradient id="${u}ray" gradientUnits="userSpaceOnUse" cx="100" cy="96" r="92"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".55" stop-color="#ffc83a" stop-opacity=".35"/><stop offset="1" stop-color="#ffc83a" stop-opacity="0"/></radialGradient>
   <linearGradient id="${u}beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff7d0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd34a" stop-opacity="0"/></linearGradient>
   <linearGradient id="${u}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <radialGradient id="${u}rb" cx=".35" cy=".3"><stop offset="0" stop-color="#ffd0da"/><stop offset=".5" stop-color="#ff2e55"/><stop offset="1" stop-color="#7a0018"/></radialGradient>
   <radialGradient id="${u}em" cx=".35" cy=".3"><stop offset="0" stop-color="#d6ffe8"/><stop offset=".5" stop-color="#1fd47a"/><stop offset="1" stop-color="#0a5a30"/></radialGradient>
   <radialGradient id="${u}sp" cx=".35" cy=".3"><stop offset="0" stop-color="#e0f4ff"/><stop offset=".5" stop-color="#2f8bff"/><stop offset="1" stop-color="#0a2a7a"/></radialGradient>
   <filter id="${u}gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <clipPath id="${u}cl"><path d="M24 100 V74 Q24 44 100 42 Q176 44 176 74 V172 H24 Z"/></clipPath></defs>
   <g opacity=".9" style="mask:radial-gradient(circle at 50% 48%,#000 30%,transparent 68%);-webkit-mask:radial-gradient(circle at 50% 48%,#000 30%,transparent 68%)"><circle cx="100" cy="96" r="92" fill="url(#${u}ray)"/>
    <g transform="translate(100 96)">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0 L-9 -90 L9 -90 Z" fill="#ffe9a0" opacity="${i % 2 ? .22 : .38}" transform="rotate(${i * 30})"/>`).join('')}
     <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="18s" repeatCount="indefinite" additive="sum"/></g>
    <g transform="translate(100 96)">${Array.from({ length: 18 }, (_, i) => `<path d="M0 0 L-3 -96 L3 -96 Z" fill="#fff6d0" opacity=".35" transform="rotate(${i * 20 + 10})"/>`).join('')}
     <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="26s" repeatCount="indefinite" additive="sum"/></g></g>
   ${[0, 1.1].map((b) => `<circle cx="100" cy="110" r="30" fill="none" stroke="#ffe27a" stroke-width="3"><animate attributeName="r" values="40;98" dur="2.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="4;.5" dur="2.2s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('')}
   <ellipse cx="100" cy="180" rx="80" ry="9" fill="#000" opacity=".5"/>
   <rect x="24" y="98" width="152" height="74" rx="8" fill="url(#${u}v)" stroke="#2a0006" stroke-width="3"/>
   <g fill="none" stroke="url(#${u}g)" stroke-width="3" stroke-linecap="round" opacity=".95">
    <path d="M60 120 q-10 6 -4 16 q6 10 16 4 q-12 -2 -8 -10"/><path d="M140 120 q10 6 4 16 q-6 10 -16 4 q12 -2 8 -10"/>
    <path d="M58 156 q14 -6 26 2"/><path d="M142 156 q-14 -6 -26 2"/></g>
   <path d="M24 98 h22 v74 h-22z M154 98 h22 v74 h-22z" fill="url(#${u}g)" stroke="#6a4300" stroke-width="2"/>
   <rect x="20" y="160" width="160" height="14" rx="5" fill="url(#${u}g)" stroke="#6a4300" stroke-width="2"/>
   <g stroke="#fff" stroke-width=".8">${[34, 58, 82, 118, 142, 166].map((x, i) => `<circle cx="${x}" cy="167" r="4" fill="url(#${u}${['rb', 'em', 'sp'][i % 3]})"/>`).join('')}</g>
   <circle cx="35" cy="130" r="6" fill="url(#${u}rb)" stroke="#fff" stroke-width="1"/><circle cx="165" cy="130" r="6" fill="url(#${u}em)" stroke="#fff" stroke-width="1"/>
   <path d="M70 96 L58 40 L142 40 L130 96 Z" fill="url(#${u}beam)" opacity=".55" filter="url(#${u}gl)"><animate attributeName="opacity" values=".35;.75;.35" dur="2s" repeatCount="indefinite"/></path>
   <g class="lid">
    <path d="M24 100 V74 Q24 44 100 42 Q176 44 176 74 V100 Z" fill="url(#${u}v)" stroke="#2a0006" stroke-width="3"/>
    <path d="M24 100 V74 Q24 44 100 42 Q176 44 176 74 V100" fill="none" stroke="url(#${u}g)" stroke-width="8"/>
    <path d="M48 100 V56 M152 100 V56" stroke="url(#${u}g)" stroke-width="12"/>
    <g fill="none" stroke="url(#${u}g)" stroke-width="2.6" stroke-linecap="round"><path d="M70 78 q8 -14 22 -10 q-8 4 -4 10"/><path d="M130 78 q-8 -14 -22 -10 q8 4 4 10"/></g>
    <circle cx="100" cy="72" r="7" fill="url(#${u}sp)" stroke="url(#${u}g)" stroke-width="3"/>
    <rect x="20" y="92" width="160" height="12" rx="4" fill="url(#${u}g)" stroke="#6a4300" stroke-width="2"/>
    <rect x="34" y="96" width="132" height="3" rx="1.5" fill="#fff7d0" filter="url(#${u}gl)"><animate attributeName="opacity" values=".6;1;.6" dur="1.4s" repeatCount="indefinite"/></rect>
   </g>
   <g filter="url(#${u}gl)">${[[78, 8, 0], [100, 13, .4], [122, 8, .8]].map(([x, w, b]) => `<path d="M${x - w} 98 L${x - w * .4} -30 L${x + w * .4} -30 L${x + w} 98 Z" fill="url(#${u}beam)"><animate attributeName="opacity" values=".15;.7;.15" dur="1.6s" begin="${b}s" repeatCount="indefinite"/></path>`).join('')}</g>
   <g filter="url(#${u}gl)"><g><circle cx="0" cy="-16" r="30" fill="url(#${u}ray)" opacity=".8"/><g transform="scale(.82)"><path d="M-30 0 L-35 -30 L-16 -14 L0 -40 L16 -14 L35 -30 L30 0 Z" fill="url(#${u}g)" stroke="#6a4300" stroke-width="2.5" stroke-linejoin="round"/>
     <rect x="-31" y="-4" width="62" height="9" rx="3" fill="url(#${u}g)" stroke="#6a4300" stroke-width="2"/>
     <circle cx="0" cy="-40" r="5" fill="url(#${u}sp)" stroke="#fff" stroke-width="1"/><circle cx="-35" cy="-30" r="4" fill="url(#${u}rb)"/><circle cx="35" cy="-30" r="4" fill="url(#${u}rb)"/>
     <circle cx="0" cy="-12" r="5" fill="url(#${u}em)" stroke="#fff" stroke-width="1"/><circle cx="-16" cy="0" r="3" fill="url(#${u}rb)"/><circle cx="16" cy="0" r="3" fill="url(#${u}sp)"/></g>
     <animateTransform attributeName="transform" type="translate" values="100 40;100 35;100 40" dur="2.4s" repeatCount="indefinite"/></g></g>
   <g transform="translate(100 134)" filter="url(#${u}gl)"><path d="M0 -24 L20 -8 L0 24 L-20 -8 Z" fill="#c9f4ff" stroke="url(#${u}g)" stroke-width="4"/><path d="M-20 -8 H20 M0 -24 L-7 -8 L0 24 L7 -8 Z" fill="none" stroke="#fff" stroke-width="1.4" opacity=".85"/>
    <path d="M-4 -14 l4 -4 4 4" stroke="#fff" stroke-width="2" fill="none"/></g>
   <g stroke="#7a5200" stroke-width="1.3">${[[30, 178, 1], [44, 176, 0], [58, 180, 1], [146, 178, 0], [160, 176, 1], [172, 180, 0], [128, 182, 1]].map(([x, y, k]) => k ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="4.5" fill="url(#${u}c)"/>` : `<circle cx="${x}" cy="${y - 5}" r="8.5" fill="url(#${u}c)"/>`).join('')}</g>
   ${[[40, 0, -30], [160, .5, 30], [150, 1.0, -18], [56, .8, 22], [120, 1.3, 26], [80, .25, -26]].map(([x, b, dx]) => `<g><ellipse rx="7" ry="7" fill="url(#${u}c)" stroke="#7a5200" stroke-width="1.2"><animate attributeName="rx" values="7;1.5;7;1.5;7" dur=".5s" repeatCount="indefinite"/></ellipse>
     <animateTransform attributeName="transform" type="translate" values="${x} 172;${x + dx / 2} 120;${x + dx} 176" keyTimes="0;.45;1" dur="1.6s" begin="${b}s" repeatCount="indefinite" calcMode="spline" keySplines=".2 .7 .4 1;.6 0 .8 .4"/>
     <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="1.6s" begin="${b}s" repeatCount="indefinite"/></g>`).join('')}
   ${['sp', 'rb', 'em'].map((g, i) => `<g><path d="M0 -7 L6 0 L0 7 L-6 0 Z" fill="url(#${u}${g})" stroke="#fff" stroke-width="1"/><animateMotion dur="5s" begin="${-i * 5 / 3}s" repeatCount="indefinite" path="M8 112 A 92 26 0 0 0 192 112 A 92 26 0 0 0 8 112"/></g>`).join('')}
   <g fill="#fffbe0">${[[30, 60, 0], [170, 52, .6], [150, 20, 1.1], [50, 26, 1.6], [176, 120, .3], [22, 118, 1.3]].map(([x, y, b]) => `<path d="M${x} ${y - 7} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${b}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};90 ${x} ${y}" dur="1.8s" begin="${b}s" repeatCount="indefinite"/></path>`).join('')}</g>
   <g clip-path="url(#${u}cl)"><rect x="-60" y="30" width="34" height="160" fill="url(#${u}sh)" transform="skewX(-20)"><animate attributeName="x" values="-80;260" dur="2.4s" repeatCount="indefinite"/></rect></g>`,
  };
  // ngọn lửa: 3 lớp (đỏ ngoài, cam giữa, vàng trắng trong), đầu lửa đung đưa và cao thấp liên tục
  function tongue(x, y, w, h, dx) { return `M${x - w} ${y} C${x - w} ${y - h * .45} ${x - w * .25 + dx * .4} ${y - h * .62} ${x + dx} ${y - h} C${x + w * .3 + dx * .4} ${y - h * .6} ${x + w} ${y - h * .42} ${x + w} ${y} Z`; }
  function flameSet(x, y, w, h, dur, delay, fill) {
    const v = [tongue(x, y, w, h, -w * .5), tongue(x, y, w * 1.05, h * 1.12, w * .45), tongue(x, y, w * .95, h * .9, -w * .2), tongue(x, y, w, h, -w * .5)].join(';');
    return `<path d="${tongue(x, y, w, h, 0)}" fill="${fill}"><animate attributeName="d" values="${v}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"/></path>`;
  }
  function fireCrown(u) {
    const T = [[56, 15, 24, .9, 0], [78, 17, 40, 1.1, .3], [100, 19, 54, 1, .15], [122, 17, 38, 1.2, .45], [144, 14, 22, .95, .2]];
    const lay = (k, col) => T.map(([x, w, h, d, dl]) => flameSet(x, 52, w * k, h * k, d, dl, col)).join('');
    const embers = [[70, 1.6, 0], [96, 2, .7], [118, 1.8, 1.2], [134, 1.5, .4], [88, 2.2, 1.6]].map(([x, d, b]) => `<circle cx="${x}" cy="40" r="1.8" fill="#ffd27a"><animate attributeName="cy" values="44;-6" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x + 6};${x - 4}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('');
    return `<g filter="url(#${u}gl)">${lay(1, '#e5260a')}${lay(.74, '#ff7a14')}${lay(.46, '#ffd25a')}${lay(.22, '#fff7d6')}</g>${embers}`;
  }
  T.forEach((t) => { t.cues = window.BTCues.THEMES[t.fx].names; });
  let UID = 0;
  function chestSvg(id, cls) { const t = T.find((x) => x.id === id) || T[0], u = 'ck' + (UID++); return '<svg class="' + (cls || 'ck-chest') + '" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' + D[t.fx](u) + '</svg>'; }
  function cardBack(t) {
    return `<svg viewBox="0 0 60 84" preserveAspectRatio="none"><defs><pattern id="cklat${t.id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${t.c1}"/><path d="M0 0H8M0 0V8" stroke="${t.trim}" stroke-width=".9" opacity=".5"/></pattern>
    <radialGradient id="ckglo${t.id}"><stop offset="0" stop-color="${t.c}" stop-opacity=".8"/><stop offset="1" stop-color="${t.c}" stop-opacity="0"/></radialGradient></defs>
    <rect width="60" height="84" rx="4" fill="url(#cklat${t.id})"/><rect x="3" y="3" width="54" height="78" rx="3" fill="none" stroke="${t.trim}" stroke-width="1.2"/><rect x="6" y="6" width="48" height="72" rx="2" fill="none" stroke="${t.trim}" stroke-width=".5" opacity=".7"/>
    <circle cx="30" cy="42" r="22" fill="url(#ckglo${t.id})"/><g transform="translate(30 42)"><ellipse rx="16" ry="20" fill="${t.band}" stroke="${t.trim}" stroke-width="1.4"/><g transform="scale(.3) translate(-100 -100)">${t.emb}</g></g>
    <g fill="${t.trim}"><path d="M10 12l2 -3 2 3 -2 3z"/><path d="M46 12l2 -3 2 3 -2 3z"/><path d="M10 72l2 -3 2 3 -2 3z"/><path d="M46 72l2 -3 2 3 -2 3z"/></g></svg>`;
  }

  // ---------- giao diện mở hòm ----------
  const CSS = `
.ck-card{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.01));border:1px solid #243043;border-radius:14px;padding:10px 10px 14px;text-align:center;overflow:hidden;cursor:pointer;transition:transform .2s,border-color .2s;color:#fff}
.ck-card:hover{transform:translateY(-3px);border-color:var(--c)}
.ck-card .ck-rib{position:absolute;top:12px;right:-30px;transform:rotate(38deg);background:linear-gradient(90deg,#b07a00,#ffe27a,#b07a00);color:#3a2300;font:900 13px 'Barlow Condensed',sans-serif;letter-spacing:.3em;padding:3px 40px;box-shadow:0 2px 8px rgba(0,0,0,.4);z-index:2}
.ck-card .ck-stage{position:relative;height:max(120px,calc(150px * var(--z,1)))}
.ck-card svg.ck-chest{overflow:visible;position:absolute;left:50%;top:50%;width:max(110px,calc(140px * var(--z,1)));height:max(110px,calc(140px * var(--z,1)));transform:translate(-50%,-48%);animation:ckfloat 3.2s ease-in-out infinite;filter:drop-shadow(0 12px 14px rgba(0,0,0,.55))}
.ck-aura{position:absolute;inset:6% 10%;border-radius:50%;background:radial-gradient(circle,var(--c) 0%,transparent 62%);opacity:.38;animation:ckpulse 2.6s ease-in-out infinite}
.ck-card .ck-nm{font:700 max(17px,calc(21px * var(--z,1))) 'Barlow Condensed',sans-serif;letter-spacing:.08em;color:#fff;text-shadow:0 0 14px var(--c)}
.ck-card .ck-have{position:absolute;top:8px;left:8px;z-index:3;padding:2px 9px;border-radius:999px;background:#1f7a46;color:#fff;font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:.06em}
.ck-price{display:inline-flex;align-items:center;gap:6px;margin-top:6px;padding:4px 14px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid var(--c);font:700 max(15px,calc(17px * var(--z,1))) 'Barlow Condensed',sans-serif;color:#ffe27a}
.ck-price i{width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f6c64a 50%,#b07a10)}
@keyframes ckfloat{0%,100%{transform:translate(-50%,-48%)}50%{transform:translate(-50%,-54%)}}
@keyframes ckpulse{0%,100%{opacity:.28;transform:scale(.94)}50%{opacity:.5;transform:scale(1.04)}}
.ck-ov{position:fixed;inset:0;z-index:950;display:none;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;padding:calc(12px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));overflow:hidden;background:radial-gradient(ellipse at 50% 30%,rgba(28,36,56,.98),rgba(3,6,12,.99) 70%);color:#eef2f7;font-family:'Barlow',system-ui,sans-serif}
.ck-ov.on{display:flex}
.ck-head{display:flex;align-items:center;gap:10px;width:min(860px,100%)}
.ck-head b{font:700 26px 'Barlow Condensed',sans-serif;letter-spacing:.08em;text-shadow:0 0 14px var(--c)}
.ck-head .ck-coin{margin-left:auto;display:flex;align-items:center;gap:6px;font:700 20px 'Barlow Condensed',sans-serif;color:#ffe27a}
.ck-mid{position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
.ck-big{position:absolute;left:50%;top:50%;width:min(300px,50vh,42vw);aspect-ratio:1.13;transform:translate(-50%,-50%) translateY(var(--my,0px)) scale(var(--ms,1));transition:transform 1.2s cubic-bezier(.45,0,.2,1),filter 1.2s ease,opacity .3s;will-change:transform,filter;z-index:2}
.ck-big svg{width:100%;height:100%;overflow:visible}
.ck-ov.idle .ck-big{animation:ckidle 3.2s ease-in-out infinite}
@keyframes ckidle{0%,100%{translate:0 0}50%{translate:0 -8px}}
.ck-ov.moving .ck-big{--ms:1.12}
.ck-ov.charging .ck-big{--ms:1.85;transition:transform 2.6s cubic-bezier(.55,0,.8,.4)}
.ck-ov.charging .ck-big svg{animation:ckhop 2.6s cubic-bezier(.3,0,.3,1) forwards;transform-origin:50% 100%}
@keyframes ckhop{0%{translate:0 0;scale:1 1}8%{translate:0 0;scale:1.08 .9}16%{translate:0 -9%;scale:.95 1.06}24%{translate:0 0;scale:1.1 .88}30%{translate:0 0;scale:1 1}
38%{translate:0 0;scale:1.1 .88}48%{translate:0 -16%;scale:.93 1.09}58%{translate:0 0;scale:1.14 .85}64%{translate:0 0;scale:1 1}
72%{translate:0 0;scale:1.14 .84}84%{translate:0 -24%;scale:.92 1.1}93%{translate:0 0;scale:1.18 .82}100%{translate:0 0;scale:1.05 .95}}
.ck-ov.charging .ck-big .ck-shake{animation:ckrumble .09s linear infinite}
.ck-ov.charging .ck-big::after{content:'';position:absolute;inset:-30%;border-radius:50%;background:radial-gradient(circle,var(--c),transparent 62%);opacity:0;animation:ckglow 2.4s ease-in forwards;z-index:-1}
@keyframes ckglow{0%{opacity:0;transform:scale(.6)}100%{opacity:.9;transform:scale(1.15)}}
.ck-ov.boom .ck-big{animation:ckpop .4s ease-out forwards}
@keyframes ckpop{0%{transform:translate(-50%,-50%) translateY(var(--my,0px)) scale(1.85);opacity:1}100%{transform:translate(-50%,-50%) translateY(var(--my,0px)) scale(2.6);opacity:0}}
.ck-ov.gone .ck-big{opacity:0;visibility:hidden;transition:none}
.ck-ov.reset .ck-big{transition:none}
.ck-ov .lid{transform-box:view-box;transform-origin:30px 100px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.ck-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;flex:none;transition:opacity .4s,transform .4s}
.ck-btn{appearance:none;border:0;border-radius:10px;padding:10px 22px;font:700 19px 'Barlow Condensed',sans-serif;letter-spacing:.08em;cursor:pointer;background:linear-gradient(#ffe07a,#e6a21f);color:#2a1700;line-height:1.1}
.ck-btn small{display:block;font:600 13px 'Barlow',sans-serif;letter-spacing:0;opacity:.85}
.ck-btn.x10{background:linear-gradient(#ffd0f0,#c044ff);color:#2a0040}
.ck-btn.g{background:#1d2738;color:#fff;border:1px solid #2f3a4b}
.ck-btn:disabled{opacity:.45;cursor:default}
.ck-skipchk{display:inline-flex;align-items:center;gap:6px;color:#cfd8e3;font:600 15px 'Barlow',sans-serif;cursor:pointer;user-select:none}.ck-skipchk input{width:18px;height:18px;accent-color:#f6c64a}
.ck-skip{position:fixed;right:18px;top:calc(14px + env(safe-area-inset-top));z-index:960;display:none}
.ck-ov.dealing .ck-skip{display:block}
.ck-ov.busy .ck-bar{opacity:0;transform:translateY(30px);pointer-events:none}
.ck-ov.busy .ck-head{opacity:.35;transition:opacity .4s}
.ck-err{color:#ff9a8a;font-size:14px;flex:none}.ck-err:empty{display:none}
.ck-rates{display:none;position:absolute;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;box-shadow:0 10px 30px rgba(0,0,0,.6);width:min(560px,94vw);background:#0e1420;border:1px solid #243043;border-radius:12px;padding:10px 14px;font-size:14px;color:#cfd8e3}
.ck-rates.on{display:block}
.ck-rates table{width:100%;border-collapse:collapse}.ck-rates td{padding:3px 6px}.ck-rates td:last-child{text-align:right;font-weight:700}
.ck-board{position:relative;z-index:1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;width:min(820px,96vw,calc((100vh - 150px) / 2.9 * 5 + 48px));perspective:1100px;flex:none}
.ck-board.one{grid-template-columns:minmax(0,170px);justify-content:center}
.ck-tc{position:relative;aspect-ratio:3/4.2;transform-style:preserve-3d;opacity:0;transform:translateY(-160px) scale(.3) rotateZ(-20deg)}
.ck-tc.in{opacity:1;transform:none;transition:transform .45s cubic-bezier(.2,1.3,.4,1),opacity .2s}
.ck-face{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
.ck-bk{background:#0e1420;border:2px solid #d9c28a;padding:5px}.ck-bk svg{width:100%;height:100%;display:block}
.ck-fr{transform:rotateY(180deg);border:3px solid var(--rc);background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--rc) 45%,#0b0f16),#0b0f16 80%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:8px 6px 10px;gap:3px;text-align:center}
.ck-fr canvas{position:absolute;inset:0;width:100%;height:100%}
.ck-fr .ck-fv{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) scale(.62)}
.ck-fr .nm{position:relative;font:700 clamp(11px,1.6vw,16px) 'Barlow Condensed',sans-serif;color:#fff;letter-spacing:.03em;line-height:1.05}
.ck-fr .rr{position:relative;font:700 clamp(9px,1.1vw,12px) 'Barlow Condensed',sans-serif;letter-spacing:.14em;color:var(--rc)}
.ck-fr .dup{position:absolute;top:6px;left:6px;right:6px;font:700 11px 'Barlow Condensed',sans-serif;background:rgba(0,0,0,.6);border-radius:6px;padding:2px 4px;color:#ffe27a;z-index:2}
.ck-tc.flip{transform:rotateY(180deg);transition:transform .55s cubic-bezier(.3,.9,.4,1.15)}
.ck-tc.spin{animation:ckspinY var(--sd) cubic-bezier(.4,0,.2,1) forwards}
@keyframes ckspinY{0%{transform:rotateY(0) scale(1)}35%{transform:rotateY(540deg) scale(1.12)}100%{transform:rotateY(var(--sr)) scale(1)}}
.ck-rays{position:absolute;left:50%;top:50%;width:260%;aspect-ratio:1;transform:translate(-50%,-50%);background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--rc) 70%,transparent) 0 8deg,transparent 8deg 24deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 62%);mask:radial-gradient(circle,#000 18%,transparent 62%);opacity:0;z-index:-2;animation:ckrays 6s linear infinite;pointer-events:none}
.ck-tc.shown.legend .ck-rays,.ck-tc.shown.epic .ck-rays{opacity:.9;transition:opacity .4s}
@keyframes ckrays{to{transform:translate(-50%,-50%) rotate(360deg)}}
.ck-flash{position:fixed;inset:0;background:var(--fc,#fff);opacity:0;pointer-events:none;z-index:970}
.ck-flash.on{animation:ckfl .6s ease-out}
@keyframes ckfl{0%{opacity:.85}100%{opacity:0}}
.ck-spark{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:var(--rc);box-shadow:0 0 10px var(--rc);pointer-events:none;animation:ckspk .8s ease-out forwards}
@keyframes ckspk{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
.ck-sum{color:#93a3b8;font-size:15px;text-align:center}.ck-sum b{color:#ffe27a}
.ck-blast{position:fixed;left:50%;top:var(--by,110px);border-radius:50%;transform:translate(-50%,-50%) scale(.03);pointer-events:none;z-index:965;will-change:transform,opacity}
.ck-blast.ring{width:900px;height:900px;border:5px solid #fff;box-shadow:0 0 40px var(--c),inset 0 0 30px var(--c);animation:ckring .75s cubic-bezier(.15,.7,.3,1) forwards}
@keyframes ckring{0%{transform:translate(-50%,-50%) scale(.03);opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
.ck-blast.core{width:560px;height:560px;background:radial-gradient(circle,#fff,var(--c) 40%,transparent 70%);animation:ckcore .6s cubic-bezier(.15,.7,.3,1) forwards}
@keyframes ckcore{0%{transform:translate(-50%,-50%) scale(.06);opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
.ck-deb{position:fixed;left:50%;top:var(--by,110px);width:var(--s);height:var(--s);border-radius:var(--r);background:var(--col);box-shadow:0 0 10px var(--col);pointer-events:none;z-index:965;animation:ckdeb var(--t) cubic-bezier(.15,.7,.35,1) forwards}
@keyframes ckdeb{0%{transform:translate(-50%,-50%) rotate(0)}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--rot));opacity:0}}
.ck-coinrain{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:958}
.ck-coinrain i{position:absolute;top:-30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fffbe0,#f7c62e 55%,#9a6100);box-shadow:0 0 8px rgba(255,210,60,.7);animation:ckcrain linear forwards}
@keyframes ckcrain{to{transform:translateY(110vh) rotateY(720deg)}}
.ck-pillar{position:fixed;left:50%;top:0;width:160px;height:62%;transform:translateX(-50%);background:linear-gradient(0deg,rgba(255,240,180,.9),rgba(255,210,60,0));filter:blur(6px);opacity:0;pointer-events:none;z-index:958;animation:ckpil 2.4s ease-out forwards}
@keyframes ckpil{0%{opacity:0;width:20px}20%{opacity:1;width:200px}100%{opacity:0;width:120px}}
.ck-fw{position:fixed;inset:0;pointer-events:none;z-index:990;overflow:hidden}
.ck-fwp{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c),0 0 14px var(--c);animation:ckfwp 1.3s cubic-bezier(.1,.7,.3,1) forwards}
@keyframes ckfwp{0%{transform:translate(0,0);opacity:1}70%{opacity:1}100%{transform:translate(var(--dx),calc(var(--dy) + 60px));opacity:0}}
.ck-cf{position:absolute;top:-20px;width:7px;height:12px;background:var(--c);border-radius:2px;animation:ckcf linear forwards}
@keyframes ckcf{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(var(--sw),55vh) rotate(360deg)}100%{transform:translate(0,110vh) rotate(720deg)}}
.ck-show{position:fixed;inset:0;z-index:980;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(ellipse at 50% 50%,#2a1d05,#07090f 72%);cursor:pointer}
.ck-show.on{display:flex;animation:ckshIn .35s ease-out}
@keyframes ckshIn{from{opacity:0;transform:scale(1.08)}to{opacity:1;transform:none}}
.ck-show canvas{width:min(980px,96vw);height:min(330px,32vw)}
.ck-show .ck-sfv{transform:scale(1.5);margin:40px 0}
.ck-show .r{font:700 clamp(14px,2vw,18px) 'Barlow Condensed',sans-serif;letter-spacing:.4em;color:#f5b72a}
.ck-show b{font:700 clamp(26px,5vw,48px) 'Barlow Condensed',sans-serif;letter-spacing:.06em;color:#fff;text-shadow:0 0 24px #f5b72a}
.ck-show small{color:#93a3b8;font-size:14px}
@media(max-width:700px),(max-height:520px){.ck-board{gap:6px}.ck-fr{padding:4px 3px 6px}.ck-fr .dup{font-size:9px;top:3px;left:3px;right:3px;padding:1px 2px}.ck-big{width:120px;height:104px}.ck-head b{font-size:20px}}
@media (max-height:520px){.ck-ov{gap:6px;padding-top:calc(6px + env(safe-area-inset-top));padding-bottom:calc(8px + env(safe-area-inset-bottom))}.ck-board{gap:6px;width:min(820px,96vw,calc((100vh - 110px) / 2.9 * 5 + 24px))}.ck-head b{font-size:18px}.ck-btn{padding:7px 16px;font-size:16px}.ck-btn small{font-size:11px}.ck-rates{bottom:60px}}
`;
  const LITE = (() => { try { return matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } })();
  let ov = null, cur = null, busy = false, skip = false, timers = [], hooks = {}, raf = 0;
  const $q = (s) => ov.querySelector(s);
  const vn = (n) => Number(n).toLocaleString('vi-VN');
  const PF = () => window.BTProfile, G = () => window.BTGame;
  const RC = () => window.BTCues.TIER_COL;
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  function stopAll() { timers.forEach(clearTimeout); timers = []; }
  function build() {
    if (ov) return;
    ov = document.createElement('div'); ov.className = 'ck-ov'; ov.innerHTML =
      '<button class="ck-btn g ck-skip" data-a="skip">BỎ QUA ›</button>' +
      '<div class="ck-head"><b class="ck-title"></b><span class="ck-coin"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f6c64a"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#b98a12" stroke-width="2"/></svg><span class="ck-cn">0</span></span></div>' +
      '<div class="ck-mid"><div class="ck-big"></div><div class="ck-board"></div></div>' +
      '<div class="ck-err"></div><div class="ck-rates"></div>' +
      '<div class="ck-bar"><button class="ck-btn" data-a="o1">MỞ 1<small class="ck-p1"></small></button><button class="ck-btn x10" data-a="o10">MỞ 10<small class="ck-p10"></small></button><button class="ck-btn g" data-a="rates">TỈ LỆ</button><button class="ck-btn g" data-a="close">ĐÓNG</button><label class="ck-skipchk"><input type="checkbox" class="ck-chk"> Bỏ qua hiệu ứng</label></div>' +
      '';
    document.body.appendChild(ov);
    const fl = document.createElement('div'); fl.className = 'ck-flash'; fl.id = 'ckFlash'; document.body.appendChild(fl);
    const sh = document.createElement('div'); sh.className = 'ck-show'; sh.id = 'ckShow'; sh.innerHTML = '<div class="r">SIÊU VIP</div><div class="ck-sbody"></div><b class="ck-sname"></b><small>Chạm để tiếp tục</small>'; document.body.appendChild(sh);
    try { $q('.ck-chk').checked = localStorage.getItem('bt-ckskip') === '1'; } catch (e) {}
    $q('.ck-chk').onchange = (e) => { try { localStorage.setItem('bt-ckskip', e.target.checked ? '1' : '0'); } catch (x) {} };
    ov.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
      if (a === 'o1') open(1); else if (a === 'o10') open(10); else if (a === 'close') close(); else if (a === 'skip') skipAll();
      else if (a === 'rates') $q('.ck-rates').classList.toggle('on'); });
  }
  function paintBar() {
    const p = PF(), ch = p.CHESTS.find((c) => c.id === cur.id), have = p.chests(cur.id);
    $q('.ck-cn').textContent = vn(p.get().coins);
    $q('.ck-title').textContent = 'HÒM ' + ch.name + (have ? ' · CÓ ' + have + ' HÒM' : '');
    $q('.ck-p1').textContent = have >= 1 ? 'Dùng 1 hòm có sẵn' : vn(ch.price) + ' xu';
    $q('.ck-p10').textContent = have >= 10 ? 'Dùng 10 hòm có sẵn' : vn(ch.price * 9) + ' xu (tặng 1)';
    const left = p.PITY - p.pity(cur.id);
    $q('.ck-rates').innerHTML = '<table><tr><td style="color:#f5b72a">Siêu VIP (5 cơ)</td><td>' + p.RATE[3] + '%</td></tr><tr><td style="color:#a35cff">Sử thi (2 cơ)</td><td>' + p.RATE[2] + '%</td></tr><tr><td style="color:#3d8bff">Hiếm (2 cơ)</td><td>' + p.RATE[1] + '%</td></tr><tr><td>Thường (3 cơ)</td><td>' + p.RATE[0] + '%</td></tr><tr><td style="color:#ffd34a">Khung Siêu VIP ' + ch.name + '</td><td>' + String(p.FRAME_RATE).replace('.', ',') + '%</td></tr></table>' +
      '<div style="margin-top:6px">Bảo hiểm: còn <b>' + left + '</b> lần mở hòm này nữa chắc chắn ra cơ Siêu VIP. Mở ' + p.FRAME_PITY + ' lần chưa có khung thì chắc chắn ra khung. Cơ trùng được cộng bản để nâng cấp trong Balo.</div>';
  }
  function show(id, h) {
    build(); hooks = h || {}; cur = T.find((t) => t.id === id); if (!cur) return;
    ov.style.setProperty('--c', cur.c); $q('.ck-big').innerHTML = chestSvg(id, 'ck-bigsvg'); $q('.ck-board').innerHTML = ''; $q('.ck-err').textContent = '';
    ov.className = 'ck-ov on idle'; ov.style.removeProperty('--my'); busy = false; paintBar(); if (!raf) raf = requestAnimationFrame(loop);
  }
  function close() { if (busy && !$q('.ck-ov.gone')) {} stopAll(); document.getElementById('ckShow').classList.remove('on'); ov.className = 'ck-ov'; busy = false; cancelAnimationFrame(raf); raf = 0; document.querySelectorAll('.ck-blast,.ck-deb,.ck-coinrain,.ck-pillar,.ck-fw').forEach((e) => e.remove()); hooks.onClose && hooks.onClose(); }
  function sparks(el, col, n) { for (let i = 0; i < n; i++) { const sp = document.createElement('i'); sp.className = 'ck-spark'; sp.style.setProperty('--rc', col); const a = Math.random() * 6.28, d = 60 + Math.random() * 90; sp.style.setProperty('--dx', Math.cos(a) * d + 'px'); sp.style.setProperty('--dy', Math.sin(a) * d + 'px'); el.appendChild(sp); setTimeout(() => sp.remove(), 900); } }
  function flash(col) { const f = document.getElementById('ckFlash'); f.style.setProperty('--fc', col); f.className = 'ck-flash on'; later(() => { f.className = 'ck-flash'; }, 620); }
  function faceHtml(r) {
    const col = RC()[r.tier];
    if (r.frame) { const fi = PF().FRAMES.find((f) => f.k === r.frame); return '<div class="ck-fv">' + (hooks.frameHtml ? hooks.frameHtml(r.frame) : '') + '</div>' + (r.dup ? '<div class="dup">ĐÃ CÓ · +' + vn(r.coins) + ' XU</div>' : '<div class="dup" style="color:#7dff9a">KHUNG MỚI</div>') + '<div class="nm">' + fi.name + '</div><div class="rr">KHUNG SIÊU VIP</div>'; }
    const c = G().CUES[r.cue];
    return '<canvas class="ck-cv" data-ci="' + r.cue + '"></canvas>' + (r.coins ? '<div class="dup">CẤP TỐI ĐA · +' + vn(r.coins) + ' XU</div>' : r.dup ? '<div class="dup">+1 BẢN · NÂNG CẤP</div>' : '<div class="dup" style="color:#7dff9a">MỚI</div>') +
      '<div class="nm">' + c.chest.name + '</div><div class="rr" style="color:' + col + '">' + window.BTCues.TIERS[r.tier] + '</div>';
  }
  function open(n) {
    if (busy || !cur) return; const r = PF().openChest(cur.id, n); if (!r.ok) { $q('.ck-err').textContent = r.error; return; }
    $q('.ck-err').textContent = ''; $q('.ck-rates').classList.remove('on');
    busy = true; skip = false; stopAll(); hooks.onChange && hooks.onChange(); paintBar();
    const board = $q('.ck-board'), res = r.res;
    board.className = 'ck-board' + (n === 1 ? ' one' : ''); board.innerHTML = '';
    const quick = $q('.ck-chk').checked, TM = quick ? 500 : 1100, TC = quick ? 900 : 2600;
    // về chỗ cũ (không hiệu ứng) rồi bay mượt vào đúng giữa màn hình, phóng to chậm, nổ
    ov.className = 'ck-ov on busy reset'; ov.style.setProperty('--my', '0px'); $q('.ck-big').innerHTML = chestSvg(cur.id, 'ck-bigsvg');
    const big = $q('.ck-big'); void big.offsetWidth;
    const rr = big.getBoundingClientRect(), dy = innerHeight / 2 - (rr.top + rr.height / 2);
    requestAnimationFrame(() => { ov.className = 'ck-ov on busy moving'; ov.style.setProperty('--my', dy.toFixed(1) + 'px'); big.style.transitionDuration = TM + 'ms'; });
    later(() => { big.style.transitionDuration = TC + 'ms'; const sv = big.querySelector('svg'); if (sv) sv.style.animationDuration = TC + 'ms'; ov.className = 'ck-ov on busy charging'; }, TM + 60);
    if (cur.fx === 'gold') later(() => { if (skip) return; const pl = document.createElement('div'); pl.className = 'ck-pillar'; document.body.appendChild(pl); const cr = document.createElement('div'); cr.className = 'ck-coinrain'; for (let i = 0; i < (LITE ? 24 : 50); i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.animationDuration = (1.6 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * 1.2 + 's'; const sz = 12 + Math.random() * 14; c.style.width = c.style.height = sz + 'px'; cr.appendChild(c); } document.body.appendChild(cr); setTimeout(() => { pl.remove(); cr.remove(); }, 4500); }, TM + TC - 700);
    later(() => { big.style.transitionDuration = ''; ov.className = 'ck-ov on busy boom'; explode(); later(() => {
      board.innerHTML = res.map((x, i) => '<div class="ck-tc ' + (x.tier === 3 ? 'legend' : x.tier === 2 ? 'epic' : '') + '" data-i="' + i + '" style="--rc:' + RC()[x.tier] + '"><div class="ck-rays"></div><div class="ck-face ck-bk" style="border-color:' + cur.trim + '">' + cardBack(cur) + '</div><div class="ck-face ck-fr">' + faceHtml(x) + '</div></div>').join('');
      const cards = [...board.children]; cards.forEach((c, i) => { c._r = res[i]; });
      if (quick) { ov.className = 'ck-ov on gone'; cards.forEach((c) => c.classList.add('in', 'flip', 'shown')); done(cards); if (res.some((x) => x.tier === 3)) fireworks(); return; }
      ov.className = 'ck-ov on busy gone dealing'; cards.forEach((c, i) => later(() => c.classList.add('in'), i * 80)); later(() => reveal(cards, 0), cards.length * 80 + 450); }, 320); }, TM + TC + 80);
  }
  function explode() {
    const r = $q('.ck-big').getBoundingClientRect(), by = r.top + r.height * .55 + 'px', col = [cur.c, '#ffffff', cur.c, '#ffe27a'];
    flash('#fff');
    const add = (el) => { el.style.setProperty('--by', by); el.style.setProperty('--c', cur.c); document.body.appendChild(el); setTimeout(() => el.remove(), 1600); };
    ['core', 'ring'].forEach((k) => { const e = document.createElement('div'); e.className = 'ck-blast ' + k; add(e); });
    later(() => { const e = document.createElement('div'); e.className = 'ck-blast ring'; add(e); }, 140);
    for (let i = 0; i < (LITE ? 22 : 40); i++) { const d = document.createElement('i'); d.className = 'ck-deb'; const a = Math.random() * 6.283, v = 140 + Math.random() * 320;
      d.style.cssText = `--s:${4 + Math.random() * 9}px;--r:${Math.random() < .5 ? '50%' : '2px'};--col:${col[i % 4]};--dx:${Math.cos(a) * v}px;--dy:${Math.sin(a) * v + 80}px;--rot:${Math.random() * 720}deg;--t:${.7 + Math.random() * .6}s`; add(d); }
  }
  function fireworks() {
    const box = document.createElement('div'); box.className = 'ck-fw'; document.body.appendChild(box); setTimeout(() => box.remove(), 5200);
    const COL = ['#ffd34a', '#ff4d6d', '#57d4ff', '#7dff9a', '#c77dff', '#ffffff'];
    for (let b = 0; b < (LITE ? 4 : 7); b++) setTimeout(() => { const x = 10 + Math.random() * 80, y = 10 + Math.random() * 40, c = COL[b % COL.length];
      const NP = LITE ? 16 : 26; for (let i = 0; i < NP; i++) { const p = document.createElement('i'); p.className = 'ck-fwp'; const a = i / NP * 6.283, v = 70 + Math.random() * 60;
        p.style.cssText = `left:${x}vw;top:${y}vh;--c:${c};--dx:${Math.cos(a) * v}px;--dy:${Math.sin(a) * v}px`; box.appendChild(p); } }, b * 380);
    for (let i = 0; i < (LITE ? 36 : 80); i++) { const q = document.createElement('i'); q.className = 'ck-cf'; q.style.cssText = `left:${Math.random() * 100}vw;--c:${COL[i % COL.length]};animation-delay:${Math.random() * 1.6}s;animation-duration:${2.4 + Math.random() * 1.8}s;--sw:${(Math.random() * 60 - 30).toFixed(0)}px`; box.appendChild(q); }
  }
  // màn khoe đồ Siêu VIP: chỉ chạm mới tiếp tục
  function showVip(r, then) {
    const sh = document.getElementById('ckShow'), body = sh.querySelector('.ck-sbody');
    if (r.frame) { const fi = PF().FRAMES.find((f) => f.k === r.frame); sh.querySelector('.r').textContent = 'KHUNG SIÊU VIP'; sh.querySelector('.ck-sname').textContent = fi.name.toUpperCase(); body.innerHTML = '<div class="ck-sfv">' + (hooks.frameHtml ? hooks.frameHtml(r.frame) : '') + '</div>'; }
    else { sh.querySelector('.r').textContent = 'CƠ SIÊU VIP'; sh.querySelector('.ck-sname').textContent = G().CUES[r.cue].name; body.innerHTML = '<canvas class="ck-scv" data-ci="' + r.cue + '"></canvas>'; }
    sh.classList.add('on'); let once = false;
    sh.onclick = () => { if (once) return; once = true; sh.classList.remove('on'); sh.onclick = null; body.innerHTML = ''; then && then(); };
  }
  function reveal(cards, i) {
    if (i >= cards.length) { done(cards); return; }
    const c = cards[i], r = c._r, col = RC()[r.tier];
    if (skip) { c.classList.add('flip', 'shown'); reveal(cards, i + 1); return; }
    if (r.tier >= 2) {
      later(() => { c.style.setProperty('--sd', r.tier === 3 ? '2.2s' : '1.4s'); c.style.setProperty('--sr', (r.tier === 3 ? 1980 : 1260) + 'deg'); c.classList.add('spin');
        later(() => { flash(col); sparks(c, col, r.tier === 3 ? 34 : 18); c.classList.add('shown'); if (r.tier === 3) { fireworks(); later(() => showVip(r, () => reveal(cards, i + 1)), 700); } else later(() => reveal(cards, i + 1), 500); }, r.tier === 3 ? 2200 : 1400); }, 250);
    } else { c.classList.add('flip', 'shown'); later(() => reveal(cards, i + 1), 260); }
  }
  function done(cards) {
    ov.className = 'ck-ov on gone'; busy = false; paintBar();
    hooks.onChange && hooks.onChange();
  }
  function skipAll() { skip = true; stopAll(); document.querySelectorAll('.ck-blast,.ck-deb,.ck-coinrain,.ck-pillar').forEach((e) => e.remove()); const cards = [...$q('.ck-board').children]; if (!cards.length) return; cards.forEach((c) => { c.classList.add('in'); c.classList.remove('spin'); c.classList.add('flip', 'shown'); }); done(cards); if (cards.some((c) => c._r.tier === 3)) fireworks(); }
  // vẽ cây cơ thật (kèm hiệu ứng động) lên mặt thẻ đã lật và màn khoe
  const DPR = Math.min(1.5, devicePixelRatio || 1);
  function drawCue(cv, t, fit) {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
    if (cv.width !== Math.round(w * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); cv.dataset.done = ''; }
    const sp = G().CUES[+cv.dataset.ci].chest; if (!sp) return;
    if (sp.tier < 2 && cv.dataset.done) return;
    const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (fit) { const sc = cv.width * .74 / 1920; window.BTCues.draw(g, sp, t, cv.width * .05, cv.height / 2 - 32 * sc, sc); }
    else { const diag = Math.hypot(cv.width, cv.height), sc = diag * 1.02 / 1920; g.translate(cv.width / 2, cv.height * .44); g.rotate(-Math.atan2(cv.height, cv.width)); window.BTCues.draw(g, sp, t, -960 * sc, -32 * sc, sc); }
    cv.dataset.done = 1;
  }
  function loop(t) {
    if (!ov || !ov.classList.contains('on')) { raf = 0; return; }
    ov.querySelectorAll('.ck-tc.shown .ck-cv').forEach((cv) => drawCue(cv, t));
    const sc = document.querySelector('#ckShow.on .ck-scv'); if (sc) drawCue(sc, t, true);
    raf = requestAnimationFrame(loop);
  }
  // thẻ hòm cho cửa hàng
  function card(id) {
    const t = T.find((x) => x.id === id), ch = PF().CHESTS.find((c) => c.id === id), have = PF().chests(id);
    return '<div class="ck-card" data-chest="' + id + '" style="--c:' + t.c + '">' + (id === 'gold' ? '<div class="ck-rib">VIP</div>' : '') + (have ? '<span class="ck-have">CÓ ' + have + '</span>' : '') + '<div class="ck-stage"><div class="ck-aura"></div>' + chestSvg(id) + '</div><div class="ck-nm">' + ch.name + '</div><div class="ck-price"><i></i>' + vn(ch.price) + ' xu</div></div>';
  }
  { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
  window.BTChest = { show, close, card, svg: chestSvg, isOpen: () => !!(ov && ov.classList.contains('on')), T };
})();
