// Giao diện: sảnh, tìm trận, phòng bạn bè, luyện tập, kết quả, hạng. © Nguyen Khang MEDIA
(function () {
  const VER = '2.1.0';
  const $ = (id) => document.getElementById(id);
  const G = window.BTGame;
  G.S.touch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches);
  const PF = window.BTProfile;
  const RACES = [3, 5, 7, 9];
  PF.load();

  // ---------- cầu nối Electron (hoặc chế độ thử trong trình duyệt) ----------
  const BT = window.bt || (() => {
    let code = localStorage.getItem('dev-code');
    if (!code) { const C = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; code = Array.from({ length: 16 }, () => C[Math.floor(Math.random() * C.length)]).join('').match(/.{4}/g).join('-'); localStorage.setItem('dev-code', code); }
    const ok = (k) => String(k || '').trim().startsWith('BT9-') && String(k).trim().length > 20;
    return {
      dev: true,
      status: async () => { const k = localStorage.getItem('dev-key'); return ok(k) ? { code, active: true, ok: true, expiry: '31/12/2099', daysLeft: 27, key: k } : { code, active: false }; },
      activate: async (k) => { if (!ok(k)) return { code, active: false, ok: false, error: 'Key không đúng với mã máy này.' }; localStorage.setItem('dev-key', k.trim()); return { code, active: true, ok: true, expiry: '31/12/2099', daysLeft: 27, key: k.trim() }; },
      verifyPeer: async (c, k) => ({ ok: ok(k) }),
      copy: async (t) => { try { await navigator.clipboard.writeText(t); } catch (e) {} return true; },
      fullscreen: async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch (e) {} },
      quit: async () => {},
      redeem: async (v) => {
        v = String(v || '').normalize('NFKC').replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-').replace(/[\s\u200B-\u200F\u2028-\u202F\u2060\uFEFF\u00AD]+/g, '').replace(/^btx-/i, 'BTX-');
        if (!v.startsWith('BTX-')) return { ok: false, error: 'Mã nạp xu không đúng định dạng.' };
        let b; try { b = Uint8Array.from(atob(v.slice(4).replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)); } catch (e) { return { ok: false, error: 'Mã nạp xu không đúng định dạng.' }; }
        if (b.length !== 74) return { ok: false, error: 'Mã nạp xu không đúng định dạng.' };
        const amount = ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3], nonce = Array.from(b.slice(4, 10)).join('.');
        const used = JSON.parse(localStorage.getItem('dev-redeemed') || '[]');
        if (used.includes(nonce)) return { ok: false, error: 'Mã này đã được dùng rồi.' };
        used.push(nonce); localStorage.setItem('dev-redeemed', JSON.stringify(used));
        return { ok: true, amount }; // bản thử trên trình duyệt không kiểm tra chữ ký
      },
    };
  })();

  // ---------- điều hướng màn ----------
  const SCREENS = ['sLogin', 'sUnact', 'sAct', 'sTitle', 'sLobby', 'sShop', 'sMatch', 'sFriend', 'sJoin', 'sRoom', 'sLocal', 'sPractice', 'sGame', 'sBag', 'sTour', 'sProfile'];
  // tiết kiệm máy: khung động (SVG) không nằm trên màn hình thì dừng chuyển động; trong trận trên điện thoại cũng dừng
  // điện thoại: chặn kéo cả trang (hiệu ứng nảy của iOS); chỉ cho cuộn trong các vùng có nội dung dài
  if (G.S.touch) {
    let sy = 0, sx = 0;
    document.addEventListener('touchstart', (e) => { sy = e.touches[0] ? e.touches[0].clientY : 0; sx = e.touches[0] ? e.touches[0].clientX : 0; }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (e.touches.length > 1) { e.preventDefault(); return; }
      let el = e.target; const dy = (e.touches[0] ? e.touches[0].clientY : 0) - sy, dx = (e.touches[0] ? e.touches[0].clientX : 0) - sx;
      if (Math.abs(dy) < 14 && Math.abs(dx) < 14) return; // ngón tay rung nhẹ khi bấm: không chặn, để nút vẫn nhận bấm
      while (el && el !== document.body) {
        const cs = getComputedStyle(el), oy = cs.overflowY, ox = cs.overflowX;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) { if ((dy > 0 && el.scrollTop > 0) || (dy < 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1)) return; }
        if ((ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 1) return;
        el = el.parentElement;
      }
      e.preventDefault();
    }, { passive: false });
  }
  function syncFrameAnims() {
    const inGame = !$('sGame').hidden, lite = G.S.touch && inGame;
    document.querySelectorAll('svg.frdeco').forEach((sv) => { const on = !lite && !!sv.closest('.scr:not([hidden]),.ov:not([hidden]),.ck-ov.on,.ck-show.on') && sv.getClientRects().length > 0; try { if (on) sv.unpauseAnimations(); else sv.pauseAnimations(); } catch (e) {} });
  }
  setInterval(syncFrameAnims, 1200);
  function show(id) {
    SCREENS.forEach((s) => { $(s).hidden = s !== id; });
    if (window.BTNet && BTNet.cool) { if (id === 'sLobby') BTNet.cool(); else if (id === 'sFriend' || id === 'sJoin') { BTNet.warmHost(); BTNet.warmGuest(); } }
    document.body.classList.toggle('ingame', id === 'sGame'); if (G.S.touch) requestAnimationFrame(relayout);
    setTimeout(syncFrameAnims, 30);
    if (id === 'sGame') requestAnimationFrame(() => G.fit());
    if (id === 'sLobby') refreshLobby();
    if (id !== 'sGame') { G.unlockMouse(); if (typeof accAfterScreen === 'function') accAfterScreen(id); }
  }
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => show(b.dataset.go)));

  // ---------- cài đặt cục bộ ----------
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const SET = { aim: store('bt-aim') !== '0', path: store('bt-path') !== '0', sens: +(store('bt-sens') || 1) };
  const SENS = [['Rất thấp', 0.2], ['Thấp', 0.4], ['Vừa', 0.7], ['Cao', 1]];
  if (!SENS.some((x) => x[1] === SET.sens)) SET.sens = 1;
  SET.lock = false; G.setMouseLock(false);
  G.setAimSens(SET.sens);
  SET.gfx = ['high', 'mid', 'low'].includes(store('bt-gfx')) ? store('bt-gfx') : (G.S.touch ? 'mid' : 'high');
  SET.perf = store('bt-perf') === '1'; SET.fps = [60, 90, 120, 144].includes(+store('bt-fps')) ? +store('bt-fps') : 60; SET.awake = store('bt-awake') !== '0'; SET.shadow = store('bt-shadow') !== '0'; SET.fx = store('bt-fx') !== '0';
  G.setGfxMode(SET.gfx); G.setFpsCap(SET.fps); G.setShadows(SET.shadow); document.body.classList.toggle('nofx', !SET.fx);

  // ---------- thông báo nhỏ ----------
  let toastT = 0;
  function toast(t, s, c) {
    const el = $('toast'); el.querySelector('b').style.background = c || 'var(--sky)';
    el.querySelector('strong').textContent = t; const sp = el.querySelector('span'); sp.textContent = s || ''; sp.style.display = s ? '' : 'none';
    el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- KÍCH HOẠT ----------
  async function boot() { accBoot(); }
  function goTitle() {
    const L = window.BTAcc ? BTAcc.license() : { perm: true }, el = $('keyLeft');
    el.querySelector('span').innerHTML = L.perm ? 'Bản quyền <b>vĩnh viễn</b>' : 'Bản quyền còn <b>' + L.days + ' ngày</b> · đến ' + fmtDate(L.until);
    el.classList.toggle('warn', !L.perm && L.days <= 7 && L.days > 3); el.classList.toggle('bad', !L.perm && L.days <= 3);
    show('sTitle');
  }
  const fmtDate = (ms) => { const d = new Date(ms); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear(); };
  const fmtTime = (ms) => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' · ' + fmtDate(ms); };

  // khoá màn hình ngang khi trình duyệt cho phép (Android: mở từ màn hình chính / toàn màn hình)
  if (G.S.touch && screen.orientation && screen.orientation.lock) { const tryLock = () => screen.orientation.lock('landscape').catch(() => {}); tryLock(); addEventListener('pointerdown', tryLock, { once: true }); }
  // =================== 2.0: THÊM VÀO MÀN HÌNH CHÍNH (bản web) ===================
  // Điện thoại mở bằng trình duyệt: bắt buộc cài game ra màn hình chính rồi mới chơi (giống app thật)
  const A2 = (() => {
    const standalone = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
    const ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const iosSafari = ios && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\/|Zalo|Telegram/i.test(ua);
    const inApp = /FBAN|FBAV|Instagram|Line\/|Zalo|Telegram|; wv\)/i.test(ua);
    const desk = !window.bt && !G.S.touch && !/[?&]web=1/.test(location.search); // máy tính mở link web: chỉ cho tải bản cài
    const need = desk || (!window.bt && G.S.touch && !standalone() && !/[?&]web=1/.test(location.search));
    let ev = null, installed = false;
    const SHR = '<i class="shr"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7.5 7.5 12 3l4.5 4.5"/><path d="M8.5 10H6.5a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5h-2"/></svg></i>', DOTS = '<i class="shr"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></i>';
    const step = (n, html) => '<div><b>BƯỚC ' + n + '</b><span>' + html + '</span></div>';
    function paint() {
      const st = $('a2Steps'), btn = $('a2Btns'), cp = $('a2Copy');
      cp.hidden = true; btn.hidden = true; st.hidden = false;
      if (desk) {
        $('a2Title').textContent = 'BẢN NÀY DÀNH CHO ĐIỆN THOẠI'; $('a2Note').textContent = 'Trên máy tính, hãy tải bản cài Windows để chơi mượt nhất và tự cập nhật. Tài khoản dùng chung với điện thoại.';
        st.hidden = true; btn.hidden = false; $('bA2Yes').textContent = 'TẢI BẢN MÁY TÍNH'; return;
      }
      if (installed) {
        $('a2Title').textContent = 'ĐÃ CÀI XONG!'; $('a2Note').textContent = 'Thoát trình duyệt và mở game từ biểu tượng Billiard trên màn hình chính để chơi.'; st.hidden = true; return;
      }
      $('a2Title').textContent = 'CÀI GAME VÀO ĐIỆN THOẠI';
      if (ios && !iosSafari) {
        $('a2Note').textContent = 'Trên iPhone, game chỉ cài được bằng Safari. Sao chép link rồi dán vào Safari để cài.';
        st.innerHTML = step(1, 'Bấm <b>Sao chép link</b> bên dưới') + step(2, 'Mở <b>Safari</b>, dán link vào ô địa chỉ rồi làm theo hướng dẫn'); cp.hidden = false;
      } else if (ios) {
        $('a2Note').textContent = 'Thêm game ra màn hình chính để chơi toàn màn hình như ứng dụng. Chỉ làm một lần.';
        st.innerHTML = step(1, 'Bấm nút <b>Chia sẻ</b> ' + SHR + ' ở thanh dưới (hoặc trên) của Safari') + step(2, 'Chọn <b>Thêm vào MH chính</b> rồi bấm <b>Thêm</b>');
      } else if (inApp) {
        $('a2Note').textContent = 'Ứng dụng này không cài được game. Hãy mở link bằng Chrome.';
        st.innerHTML = step(1, 'Bấm <b>Sao chép link</b> bên dưới') + step(2, 'Mở <b>Chrome</b>, dán link vào ô địa chỉ rồi bấm <b>Cài đặt game</b>'); cp.hidden = false;
      } else if (ev) {
        $('a2Note').textContent = 'Bấm nút bên dưới để cài game ra màn hình chính, chơi toàn màn hình như ứng dụng.'; st.hidden = true; btn.hidden = false;
      } else {
        $('a2Note').textContent = 'Thêm game ra màn hình chính để chơi toàn màn hình như ứng dụng. Chỉ làm một lần.';
        st.innerHTML = step(1, 'Bấm nút menu ' + DOTS + ' ở góc trên bên phải của Chrome') + step(2, 'Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>');
      }
    }
    addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ev = e; if (need) paint(); });
    addEventListener('appinstalled', () => { installed = true; if (need) paint(); });
    $('bA2Yes').onclick = async () => { if (desk) { location.href = 'https://github.com/iamkhang8739/billiard-tournament-ban-cai/releases/latest/download/BilliardTournament-Setup.exe'; return; } if (!ev) return; const e = ev; try { e.prompt(); const r = await e.userChoice; if (r && r.outcome === 'accepted') { installed = true; ev = null; } } catch (er) {} paint(); };
    $('bA2Copy').onclick = async () => { await BT.copy(location.href.split('?')[0]); $('bA2Copy').textContent = 'ĐÃ SAO CHÉP'; setTimeout(() => { $('bA2Copy').textContent = 'SAO CHÉP LINK'; }, 1600); };
    // true = phải cài trước, không cho chơi trên trình duyệt
    function gate() { if (!need) return false; SCREENS.forEach((x) => { $(x).hidden = true; }); paint(); $('ovA2hs').hidden = false; return true; }
    return { gate };
  })();

  // =================== 2.0: TÀI KHOẢN ===================
  const AC = window.BTAcc; let accUid = null, accLimited = false, accLoadT = null, nodocT = null, lockDefer = false;
  const lp = (id) => ['pLogin', 'pReg', 'pBusy'].forEach((x) => { $(x).hidden = x !== id; });
  const busy = (t) => { $('busyTxt').textContent = t || 'Đang kết nối…'; lp('pBusy'); };
  const inMatch = () => !$('sGame').hidden && !G.S.over;
  function accBoot() {
    if (A2.gate()) return;
    show('sLogin');
    if (!AC || !window.FB || !window.BT_FIREBASE) { lp('pLogin'); $('lgErr').textContent = 'Thiếu thành phần tài khoản. Hãy cài lại game.'; return; }
    busy('Đang kết nối…'); AC.onChange(onAcc); AC.init(window.BT_FIREBASE);
  }
  function onAcc(st) {
    clearTimeout(accLoadT);
    if (st.status === 'out') {
      accUid = null; accLimited = false; PF.unbind(); ['ovLock', 'ovAcc', 'ovPass', 'ovDev', 'ovSet'].forEach((x) => { $(x).hidden = true; });
      if (!$('sGame').hidden) G.stop();
      show('sLogin'); lp('pLogin'); $('lgErr').textContent = st.kicked ? 'Tài khoản đã được đăng xuất khỏi máy này từ một thiết bị khác.' : ''; st.kicked = false; return;
    }
    if (st.status === 'loading') {
      if (!accUid) { show('sLogin'); busy('Đang tải tài khoản…'); }
      accLoadT = setTimeout(() => { if (AC.state.status === 'loading' && !accUid) { busy('Không kết nối được máy chủ. Kiểm tra mạng, game sẽ tự thử lại…'); } }, 12000);
      return;
    }
    if (st.status === 'nodoc' && accUid) { AC.logout(); setTimeout(() => { $('lgErr').textContent = 'Tài khoản không còn tồn tại. Liên hệ Admin.'; }, 300); return; }
    if (st.status === 'nodoc') { clearTimeout(nodocT); nodocT = setTimeout(() => { if (AC.state.status === 'nodoc') AC.ensureDoc().catch(() => {}); }, 3000); return; }
    if (st.status !== 'ok' || !st.data) return;
    const first = accUid !== st.user.uid;
    if (first) {
      accUid = st.user.uid;
      PF.bindAccount(accUid, st.data.profile, (p) => AC.saveProfile(p));
      if (!PF.hasName()) PF.setName(st.data.name || st.data.username);
      paintAv();
      if (!st.fromCache) {
        AC.registerDevice().then((others) => { if (others) showDevFull(others); else accRoute(false); }).catch(() => accRoute(false));
        return;
      }
    }
    accRoute(!first);
  }
  function accRoute(update) {
    const st = AC.state; if (!st.data) return;
    paintMail();
    if (st.data.grants) { const fresh = Object.keys(st.data.grants).some((k) => !(PF.get().grantsDone || []).includes(k)); if (fresh) { const n = PF.applyGrants(st.data.grants); if (n) { toastMini((n > 0 ? 'Admin đã cộng ' : 'Admin đã trừ ') + vn(Math.abs(n)) + ' xu'); refreshLobby(); if (!$('sShop').hidden) renderShop(); } } }
    // khoá
    const L = AC.lockInfo();
    if (L) { if (inMatch()) { lockDefer = true; return; } showLock(L); return; }
    if (!$('ovLock').hidden) $('ovLock').hidden = true;
    // offline quá lâu
    if (AC.offlineTooLong()) { if (!inMatch()) { show('sLogin'); busy('Bạn đã chơi không có mạng quá ' + AC.OFFLINE_DAYS + ' ngày. Hãy kết nối mạng để tiếp tục.'); } return; }
    const was = accLimited; accLimited = !AC.license().active;
    paintAccRows(); if (!$('ovAcc').hidden) paintAcc();
    if (!update) { if (accLimited) openUnact(); else goTitle(); return; }
    if (was && !accLimited) { if (!$('sUnact').hidden || !$('sLobby').hidden) { refreshLobby(); show('sLobby'); } toastMini('Tài khoản đã được kích hoạt! Chơi vui nhé.'); }
    else if (!was && accLimited && !inMatch() && !$('sLogin').hidden === false) { openUnact(); toastMini('Bản quyền đã hết hạn. Nhập thẻ để gia hạn.'); }
    refreshLobby();
  }
  function needLic() { if (!accLimited) return false; toastMini('Cần kích hoạt tài khoản để dùng chức năng này.'); openUnact(); return true; }
  function openUnact() {
    const d = AC.state.data || {};
    $('uaHi').textContent = 'CHÀO ' + String(d.name || d.username || '').toUpperCase() + '!'; $('uaUser').textContent = '@' + (d.username || '');
    $('uaAv').src = PF.av(); $('uaErr').textContent = ''; show('sUnact');
  }
  function showLock(L) {
    const d = AC.state.data || {};
    $('lkViol').textContent = L.viol || 'Vi phạm quy định';
    $('lkWhy').textContent = L.reason ? 'Lý do: ' + L.reason : ''; $('lkWhy').hidden = !L.reason;
    $('lkAt').textContent = L.at ? fmtTime(L.at) : '—';
    $('lkUntil').textContent = L.until ? fmtTime(L.until) + ' (' + Math.max(1, Math.ceil((L.until - Date.now()) / 86400000)) + ' ngày)' : 'Vĩnh viễn';
    $('lkUser').textContent = '@' + (d.username || ''); $('bLkQuit').hidden = !!BT.dev;
    $('ovLock').hidden = false;
  }
  setInterval(() => { if (!$('ovLock').hidden && AC && !AC.lockInfo()) { $('ovLock').hidden = true; accRoute(false); } }, 30000);
  function accAfterScreen(id) { if (lockDefer && id !== 'sGame') { lockDefer = false; const L = AC.lockInfo(); if (L) showLock(L); } }
  // ----- đăng nhập / đăng ký -----
  $('bLogin').onclick = async () => {
    $('lgErr').textContent = ''; const u = $('lgUser').value, p = $('lgPass').value;
    if (!u.trim() || !p) { $('lgErr').textContent = 'Nhập tên đăng nhập và mật khẩu.'; return; }
    busy('Đang đăng nhập…');
    try { await AC.login(u, p); $('lgPass').value = ''; } catch (e) { lp('pLogin'); $('lgErr').textContent = e.message; }
  };
  $('bReg').onclick = async () => {
    $('rgErr').textContent = ''; const n = $('rgName').value.trim(), u = $('rgUser').value, p = $('rgPass').value;
    if (n.length < 2) { $('rgErr').textContent = 'Tên hiển thị cần ít nhất 2 ký tự.'; return; }
    if (p !== $('rgPass2').value) { $('rgErr').textContent = 'Hai lần nhập mật khẩu không khớp.'; return; }
    busy('Đang tạo tài khoản…');
    try { await AC.register(u, p, n); ['rgPass', 'rgPass2'].forEach((x) => { $(x).value = ''; }); } catch (e) { lp('pReg'); $('rgErr').textContent = e.message; }
  };
  $('bToReg').onclick = () => { $('rgErr').textContent = ''; lp('pReg'); setTimeout(() => $('rgName').focus(), 30); };
  $('bToLogin').onclick = () => { $('lgErr').textContent = ''; lp('pLogin'); };
  ['lgUser', 'lgPass'].forEach((x) => $(x).addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bLogin').click(); }));
  ['rgName', 'rgUser', 'rgPass', 'rgPass2'].forEach((x) => $(x).addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bReg').click(); }));
  document.querySelectorAll('.eye').forEach((b) => { b.onclick = () => { const i = $(b.dataset.for); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'HIỆN' : 'ẨN'; }; });
  // ----- thẻ kích hoạt / mã nạp xu -----
  async function useCode(inputId, errId, btn) {
    $(errId).textContent = ''; const v = $(inputId).value; if (!v.trim()) { $(errId).textContent = 'Nhập mã.'; return; }
    btn.disabled = true;
    try {
      const r = await AC.redeem(v); $(inputId).value = '';
      if (r.kind === 'coins') { PF.addCoins(r.coins); toastMini('Đã nạp ' + vn(r.coins) + ' xu!'); if (!$('sShop').hidden) renderShop(); refreshLobby(); }
      else toastMini(r.days < 0 ? 'Đã kích hoạt vĩnh viễn!' : 'Đã cộng ' + r.days + ' ngày bản quyền!');
    } catch (e) { $(errId).textContent = e.message; }
    btn.disabled = false;
  }
  $('bUaAct').onclick = () => useCode('uaCard', 'uaErr', $('bUaAct'));
  $('uaCard').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bUaAct').click(); });
  $('bUaCopy').onclick = async () => { await BT.copy((AC.state.data || {}).username || ''); toastMini('Đã sao chép tên đăng nhập'); };
  $('bUaPrac').onclick = () => { refreshLobby(); show('sLobby'); };
  $('bUaOut').onclick = () => { AC.flush(); AC.logout(); };
  $('bLkCopy').onclick = async () => { await BT.copy((AC.state.data || {}).username || ''); toastMini('Đã sao chép tên đăng nhập'); };
  $('bLkOut').onclick = () => { AC.logout(); };
  $('bLkQuit').onclick = () => BT.quit();
  // ----- trang tài khoản -----
  function paintAccRows() {
    if (!AC || !AC.state.data) return; const d = AC.state.data, L = AC.license(), dv = AC.devices();
    $('setAccNow').textContent = '@' + d.username + ' · ' + (L.perm ? 'Vĩnh viễn' : L.active ? 'Còn ' + L.days + ' ngày' : 'Chưa kích hoạt');
    $('setDevNow').textContent = 'Đang đăng nhập ' + dv.length + '/' + AC.MAX_DEV + ' máy · ' + dv.map((x) => x.name.split(' · ')[0]).join(', ');
  }
  function devRow(x, btnTxt) { return '<div class="dv"><span><b>' + esc(x.name) + '</b><small>' + (x.me ? 'Đang dùng' : 'Lần cuối ' + fmtTime(x.last || 0)) + '</small></span>' + (x.me ? '<span class="me2">MÁY NÀY</span>' : '<button class="btn sm red" data-dev="' + x.id + '">' + btnTxt + '</button>') + '</div>'; }
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function paintAcc() {
    const d = AC.state.data || {}, L = AC.license(), dv = AC.devices();
    $('acAv').src = PF.av(); $('acName').textContent = d.name || ''; $('acUser').textContent = '@' + (d.username || '');
    const el = $('acLic'); el.className = 'licst ' + (L.active ? 'ok' : 'no');
    el.innerHTML = '<i></i><b>' + (L.active ? 'ĐÃ KÍCH HOẠT' : 'CHƯA KÍCH HOẠT') + '</b><span>' + (L.perm ? 'Vĩnh viễn' : L.active ? 'Còn ' + L.days + ' ngày · đến ' + fmtDate(L.until) : 'Nhập thẻ để kích hoạt') + '</span>';
    $('acDevLab').textContent = 'Thiết bị đăng nhập · ' + dv.length + '/' + AC.MAX_DEV;
    $('acDevs').innerHTML = dv.map((x) => devRow(x, 'ĐĂNG XUẤT')).join('');
  }
  function openAcc() { $('ovSet').hidden = true; $('acErr').textContent = ''; paintAcc(); $('ovAcc').hidden = false; }
  $('acDevs').onclick = async (e) => { const b = e.target.closest('[data-dev]'); if (!b) return; b.disabled = true; try { await AC.removeDevice(b.dataset.dev); toastMini('Đã đăng xuất thiết bị'); } catch (er) { toastMini('Không đăng xuất được, thử lại sau'); } };
  $('bAccClose').onclick = () => { $('ovAcc').hidden = true; };
  $('bAcAct').onclick = () => useCode('acCard', 'acErr', $('bAcAct'));
  $('bAcPass').onclick = $('bSetPass').onclick = () => { $('ovAcc').hidden = true; $('ovSet').hidden = true; ['pwOld', 'pwNew', 'pwNew2'].forEach((x) => { $(x).value = ''; }); $('pwErr').textContent = ''; $('ovPass').hidden = false; };
  $('bPwNo').onclick = () => { $('ovPass').hidden = true; };
  $('bPwYes').onclick = async () => {
    $('pwErr').textContent = ''; if ($('pwNew').value !== $('pwNew2').value) { $('pwErr').textContent = 'Hai lần nhập mật khẩu mới không khớp.'; return; }
    try { await AC.changePassword($('pwOld').value, $('pwNew').value); $('ovPass').hidden = true; toastMini('Đã đổi mật khẩu'); } catch (e) { $('pwErr').textContent = e.message; }
  };
  $('bAcOut').onclick = $('bSetOut').onclick = () => { AC.flush(); AC.logout(); };
  $('bSetAcc').onclick = $('bSetDev').onclick = openAcc;
  // ----- quá 2 thiết bị -----
  function showDevFull(others) { $('dvList').innerHTML = others.map((x) => devRow(x, 'ĐĂNG XUẤT MÁY NÀY')).join(''); $('ovDev').hidden = false; }
  $('dvList').onclick = async (e) => {
    const b = e.target.closest('[data-dev]'); if (!b) return; b.disabled = true;
    try { await AC.removeDevice(b.dataset.dev); const again = await AC.registerDevice(); if (again) showDevFull(again); else { $('ovDev').hidden = true; accRoute(false); } }
    catch (er) { b.disabled = false; toastMini('Không đăng xuất được, kiểm tra mạng'); }
  };
  $('bDvCancel').onclick = () => { $('ovDev').hidden = true; AC.logout(); };

  // ---------- BẮT ĐẦU ----------
  // nhập tên + chọn avatar
  function avPicker(el, onPick) {
    el.innerHTML = PF.AVS.map((k) => '<button class="avo" data-k="' + k + '" aria-label="Ảnh ' + k + '"><img src="assets/av-' + k + '.webp" alt=""></button>').join('');
    const sync = () => [...el.children].forEach((b) => b.classList.toggle('on', b.dataset.k === PF.avKey()));
    el.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; PF.setAv(b.dataset.k); sync(); onPick && onPick(); };
    sync();
  }
  function paintAv() { const s = PF.av(); ['avMe', 'mAvMe', 'nmAv'].forEach((id) => { const e = $(id); if (e) e.src = s; }); try { paintFrames(); } catch (e) {} }
  avPicker($('nmAvPick'), paintAv);
  function askName() { $('nmIn').value = PF.hasName() ? PF.name() : ''; $('nmErr').textContent = ''; paintAv(); $('ovName').hidden = false; setTimeout(() => $('nmIn').focus(), 50); }
  $('bNameOk').onclick = () => {
    const n = $('nmIn').value.trim();
    if (n.length < 2) { $('nmErr').textContent = 'Tên cần ít nhất 2 ký tự.'; return; }
    PF.setName(n); $('ovName').hidden = true; show('sLobby');
  };
  $('nmIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bNameOk').click(); });
  $('bStart').onclick = () => { if (!PF.hasName()) askName(); else show('sLobby'); };
  $('bFull').onclick = () => BT.fullscreen();
  $('bQuit').onclick = () => BT.quit();
  if (BT.dev) $('bQuit').hidden = true;

  // số phiên bản thật lấy từ bản cài (không gắn vào tên game)
  if (BT.version) BT.version().then((v) => { if (v) { $('verTxt').textContent = 'Phiên bản ' + v; $('verTxt2').textContent = 'Phiên bản ' + v + ' · '; } }).catch(() => {});
  // ---------- tự cập nhật ----------
  if (BT.onUpdate) BT.onUpdate((st) => {
    let el = document.getElementById('updBar');
    if (!el) { el = document.createElement('div'); el.id = 'updBar'; el.className = 'updbar'; document.body.appendChild(el); }
    if (st.s === 'downloading' || st.s === 'progress') { el.innerHTML = '<b>Đang tải bản mới' + (st.v ? ' ' + st.v : '') + '</b>' + (st.p != null ? '<span>' + st.p + '%</span>' : ''); el.hidden = false; }
    else if (st.s === 'ready') { el.innerHTML = '<b>Bản mới ' + (st.v || '') + ' đã sẵn sàng</b><button class="btn sm gold" id="bUpd">KHỞI ĐỘNG LẠI ĐỂ CẬP NHẬT</button>'; el.hidden = false; $('bUpd').onclick = () => BT.installUpdate(); }
  });

  // ---------- HÒM THƯ (quà admin gửi) ----------
  const mails = () => { const m = (AC && AC.state.data && AC.state.data.mail) || {}; return Object.entries(m).filter(([id, v]) => v && typeof v === 'object').map(([id, v]) => ({ id, ...v })).sort((a, b) => (b.at || 0) - (a.at || 0)); };
  const unread = () => mails().filter((m) => !PF.mailDone(m.id)).length;
  function paintMail() { const n = unread(), b = $('mailBadge'); if (b) { b.textContent = n > 9 ? '9+' : n; b.hidden = !n; } if (!$('ovMail').hidden) renderMail(); }
  const itemTxt = (it) => {
    if (it.k === 'coins') return coinSvg + ' ' + (it.n < 0 ? '' : '+') + vn(it.n) + ' xu';
    if (it.k === 'chest') { const c = PF.CHESTS.find((x) => x.id === it.id); return '<span class="mchest">' + window.BTChest.svg(it.id, 'ck-mini') + '</span>Hòm ' + (c ? c.name : '') + ' ×' + (it.n || 1); }
    if (it.k === 'card') return 'Thẻ đổi tên ×' + (it.n || 1);
    if (it.k === 'frame') { const f = frameInfo('vf-' + it.id); return 'Khung ' + (f ? f.name : ''); }
    if (it.k === 'cue') { const i = G.SHOP_N + window.BTCues.CUES.findIndex((x) => x.id === it.id), c = G.CUES[i]; return c ? 'Cơ ' + c.name + ' <i style="color:' + window.BTCues.TIER_COL[c.chest.tier] + '">' + window.BTCues.TIERS[c.chest.tier] + '</i>' : 'Cơ'; }
    if (it.k === 'shopcue') { const c = G.CUES[it.i | 0]; return c ? 'Cơ ' + c.name : 'Cơ'; }
    return '';
  };
  const esc2 = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function renderMail() {
    const L = mails().filter((m) => !PF.mailDone(m.id)); // nhận xong thì thư tự biến mất
    $('mailList').innerHTML = L.length ? L.map((m) => { const done = false; return '<div class="mitem" data-id="' + esc2(m.id) + '"><div class="mhead"><b>' + esc2(m.title || 'Quà tặng') + '</b><small>' + new Date(m.at || 0).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + '</small></div>' + (m.msg ? '<div class="mmsg">' + esc2(m.msg) + '</div>' : '') + '<div class="mits">' + (m.items || []).map((it) => '<span class="mit">' + itemTxt(it) + '</span>').join('') + '</div>' + (done ? '<span class="sbadge on">ĐÃ NHẬN</span>' : '<button class="btn sm gold" data-act="claim">NHẬN</button>') + '</div>'; }).join('') : '<div class="bagempty">Chưa có thư nào.</div>';
    $('bMailAll').hidden = !unread();
  }
  function claim(id) { const m = mails().find((x) => x.id === id); if (!m) return 0; const r = PF.claimMail(id, m); return r.ok ? 1 : 0; }
  $('chMail').onclick = () => { renderMail(); $('ovMail').hidden = false; };
  $('bMailClose').onclick = () => { $('ovMail').hidden = true; };
  $('bMailAll').onclick = () => { let n = 0; mails().forEach((m) => { if (!PF.mailDone(m.id)) n += claim(m.id); }); if (n) toastMini('Đã nhận quà từ ' + n + ' thư'); refreshLobby(); paintMail(); renderMail(); };
  $('mailList').onclick = (e) => { const b = e.target.closest('[data-act="claim"]'); if (!b) return; const id = b.closest('.mitem').dataset.id; if (claim(id)) { toastMini('Đã nhận quà. Xem trong Balo / Cửa hàng › Hòm'); refreshLobby(); paintMail(); renderMail(); } };

  // hiệu ứng cơ Sử thi / Siêu VIP trong Balo
  let bagRaf = 0;
  function startBagFx() { if (bagRaf) return; const DPR = Math.min(1.5, devicePixelRatio || 1);
    const tick = (t) => { const cv = document.querySelector('#sBag:not([hidden]) .bagcv'); if (!cv) { bagRaf = 0; return; }
      const w = cv.clientWidth, h = cv.clientHeight; if (w) { if (cv.width !== Math.round(w * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); }
        const g = cv.getContext('2d'), sp = G.CUES[+cv.dataset.ci].chest, sc = cv.width * .8 / 1920; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); window.BTCues.draw(g, sp, t, cv.width * .1, cv.height / 2 - 32 * sc, sc); }
      bagRaf = requestAnimationFrame(tick); };
    bagRaf = requestAnimationFrame(tick); }

  // ---------- SẢNH ----------
  function refreshLobby() {
    const L = AC && AC.state.data ? AC.license() : { perm: false, active: false, days: 0 }, d = L.days;
    $('chKeyTxt').textContent = L.perm ? 'Vĩnh viễn' : L.active ? d + ' ngày' : 'Chưa kích hoạt';
    $('chKey').classList.toggle('warn', !L.perm && L.active && d <= 7 && d > 3); $('chKey').classList.toggle('bad', !L.perm && (!L.active || d <= 3));
    document.querySelectorAll('#sLobby .mode').forEach((b) => b.classList.toggle('lockm', accLimited && b.dataset.mode !== 'practice'));
    $('coinTxt').textContent = PF.get().coins.toLocaleString('vi-VN');
    $('shopCoin').textContent = PF.get().coins.toLocaleString('vi-VN');
    $('avRank').textContent = PF.rank(); paintAv();
    $('pfName').textContent = PF.name().toUpperCase();
    $('pfRank').textContent = PF.title() + ' · ' + PF.rankName();
    $('pfBar').style.width = PF.pct() + '%';
    const ms = PF.missions();
    ['mis0', 'mis1', 'mis2'].forEach((id, i) => {
      const m = ms[i], el = $(id);
      el.querySelector('.mbar div').style.width = Math.round(m.cur / m.goal * 100) + '%';
      el.querySelector('.mv').textContent = m.done ? 'XONG' : m.cur + '/' + m.goal;
      el.classList.toggle('done', m.done);
    });
  }
  document.querySelectorAll('#sLobby .mode').forEach((b) => b.addEventListener('click', () => onMode(b.dataset.mode)));
  function onMode(m) {
    if (m !== 'practice' && needLic()) return;
    if (m === 'friend') { $('menuMsg').textContent = ''; show('sFriend'); }
    else if (m === 'practice') openPractice();
    else startMatch(m); // quick | ranked
  }

  // key info dialog
  $('chKey').onclick = () => openAcc();
  $('chProfile').onclick = () => $('chKey').click();

  // settings dialog
  function paintSw(el, on) { el.classList.toggle('on', on); el.setAttribute('aria-checked', on); }
  $('chSettings').onclick = () => openSettings(false);
  $('swAim').onclick = () => { SET.aim = !SET.aim; store('bt-aim', SET.aim ? '1' : '0'); paintSw($('swAim'), SET.aim); G.S.aimAid = SET.aim; $('oAim').checked = SET.aim; };
  $('swPath').onclick = () => { SET.path = !SET.path; store('bt-path', SET.path ? '1' : '0'); paintSw($('swPath'), SET.path); G.S.pathAid = SET.path; };
  const GFX = [['Mượt', 'low'], ['Cân bằng', 'mid'], ['Đẹp', 'high']];
  seg($('setGfx'), GFX, () => GFX.findIndex((x) => x[1] === SET.gfx), (i) => { SET.gfx = GFX[i][1]; store('bt-gfx', SET.gfx); G.S.gfxAuto = null; store('bt-gfxauto', ''); G.setGfxMode(SET.gfx); }, (x) => x[0]);
  const FPS = [['60', 60], ['90', 90], ['120', 120], ['144', 144]];
  seg($('setFps'), FPS, () => FPS.findIndex((x) => x[1] === SET.fps), (i) => { SET.fps = FPS[i][1]; store('bt-fps', SET.fps); G.setFpsCap(SET.fps); }, (x) => x[0]);
  $('swShadow').onclick = () => { SET.shadow = !SET.shadow; store('bt-shadow', SET.shadow ? '1' : '0'); paintSw($('swShadow'), SET.shadow); G.setShadows(SET.shadow); };
  $('swFx').onclick = () => { SET.fx = !SET.fx; store('bt-fx', SET.fx ? '1' : '0'); paintSw($('swFx'), SET.fx); document.body.classList.toggle('nofx', !SET.fx); };
  $('setTabs').onclick = (e) => { const b = e.target.closest('.stab'); if (!b) return; setTab(b.dataset.t); };
  function setTab(t) { [...$('setTabs').children].forEach((x) => x.classList.toggle('on', x.dataset.t === t)); document.querySelectorAll('#ovSet .setpane').forEach((p) => { p.hidden = p.dataset.p !== t; }); }
  $('swPerf').onclick = () => { SET.perf = !SET.perf; store('bt-perf', SET.perf ? '1' : '0'); paintSw($('swPerf'), SET.perf); $('perf').hidden = !SET.perf; };
  const SIDES = [['Trái', 'left'], ['Phải', 'right']];
  seg($('setPowSide'), SIDES, () => SIDES.findIndex((x) => x[1] === G.S.powSide), (i) => { G.S.powSide = SIDES[i][1]; store('bt-powside', G.S.powSide); G.fit(); }, (x) => x[0]);
  const FINES = [['Chậm', 0.4], ['Vừa', 1], ['Nhanh', 2.4]];
  seg($('setFine'), FINES, () => FINES.findIndex((x) => x[1] === G.S.fineSpd), (i) => { G.S.fineSpd = FINES[i][1]; store('bt-finespd', String(i)); }, (x) => x[0]);
  $('swAwake').onclick = () => { SET.awake = !SET.awake; store('bt-awake', SET.awake ? '1' : '0'); paintSw($('swAwake'), SET.awake); keepAwake(true); };
  let wakeLk = null;
  // giữ màn hình sáng: Wake Lock (Android, iOS 16.4+) + video câm lặp lại (dự phòng cho iPhone/trình duyệt cũ)
  let awakeVid = null;
  async function keepAwake(on) {
    if (window.bt && window.bt.awake) { window.bt.awake(!!(on && SET.awake)); return; } // PC: chặn tắt màn hình bằng Electron
    on = on && SET.awake && document.visibilityState === 'visible';
    try {
      if (on && navigator.wakeLock && !wakeLk) { wakeLk = await navigator.wakeLock.request('screen'); wakeLk.addEventListener('release', () => { wakeLk = null; }); }
      else if (!on && wakeLk) { await wakeLk.release(); wakeLk = null; }
    } catch (e) { wakeLk = null; }
    if (on && G.S.touch) { // iPhone: Wake Lock trong app ở màn hình chính có thể báo thành công mà không giữ được, nên luôn chạy thêm video câm
      if (!awakeVid) { awakeVid = document.createElement('video'); Object.assign(awakeVid, { muted: true, loop: true, playsInline: true, src: 'assets/awake.mp4' }); awakeVid.setAttribute('playsinline', ''); awakeVid.setAttribute('muted', ''); awakeVid.style.cssText = 'position:fixed;width:2px;height:2px;opacity:.01;pointer-events:none;left:0;bottom:0;z-index:-1'; document.body.appendChild(awakeVid); }
      awakeVid.play().catch(() => {});
    } else if (awakeVid && !awakeVid.paused) awakeVid.pause();
  }
  document.addEventListener('visibilitychange', () => keepAwake(true));
  ['pointerdown', 'touchend'].forEach((t) => addEventListener(t, () => { if (SET.awake && ((!window.bt || !window.bt.awake) && (!wakeLk || (G.S.touch && (!awakeVid || awakeVid.paused))))) keepAwake(true); }, { passive: true }));
  setTimeout(() => keepAwake(true), 500);
  seg($('setSens'), SENS, () => SENS.findIndex((x) => x[1] === SET.sens), (i) => { SET.sens = SENS[i][1]; store('bt-sens', SET.sens); G.setAimSens(SET.sens); }, (x) => x[0]);
  function openSettings(inGame) {
    G.unlockMouse(); paintSw($('swAim'), SET.aim); paintSw($('swPath'), SET.path); paintSw($('swPerf'), SET.perf); paintSw($('swShadow'), SET.shadow); paintSw($('swFx'), SET.fx); paintSw($('swAwake'), SET.awake);  $('tabAcc').hidden = !!inGame; setTab(inGame ? 'gfx' : 'ctl'); avPicker($('setAv'), paintAv); $('setNameNow').textContent = 'Tên hiện tại: ' + PF.name() + ' · Thẻ đổi tên: ' + PF.cards(); $('rowName').hidden = $('rowAv').hidden = !!inGame; $('rowKey').hidden = $('rowReset').hidden = true; paintAccRows(); $('ovSet').hidden = false; }
  $('bGameSet').onclick = () => openSettings(true);
  $('bSetKey').onclick = () => openAcc();
  $('bKeyChange').onclick = () => { $('ovKey').hidden = true; openAcc(); };
  $('bRsNo').onclick = () => { $('ovReset').hidden = true; };
  $('bSetRename').onclick = () => { if (PF.cards() > 0) openRename(); else { $('ovSet').hidden = true; openShop('item'); } };
  $('lnkBuyAv').onclick = (e) => { e.preventDefault(); $('ovSet').hidden = true; openShop('av'); };
  function openRename() { $('rnLeft').textContent = 'Bạn có ' + PF.cards() + ' thẻ đổi tên. Dùng 1 thẻ để đổi tên.'; $('rnIn').value = ''; $('rnErr').textContent = ''; $('ovRename').hidden = false; setTimeout(() => $('rnIn').focus(), 50); }
  $('bRnNo').onclick = () => { $('ovRename').hidden = true; };
  $('bRnYes').onclick = () => { const r = PF.useCard($('rnIn').value); if (!r.ok) { $('rnErr').textContent = r.error; return; } $('ovRename').hidden = true; if (AC && AC.state.user) AC.setName(PF.name()).catch(() => {}); $('setNameNow').textContent = 'Tên hiện tại: ' + PF.name() + ' · Thẻ đổi tên: ' + PF.cards(); refreshLobby(); if (!$('sBag').hidden) renderBag(); shopToast('Đã đổi tên thành ' + PF.name()); };
  $('rnIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bRnYes').click(); });

  // ---------- CỬA HÀNG ----------
  const vn = (n) => Number(n).toLocaleString('vi-VN');
  let shopTab = 'cue', buying = null;
  function shopToast(t) { const el = $('menuMsg'); toastMini(t); }
  function toastMini(t) { let el = document.getElementById('miniToast'); if (!el) { el = document.createElement('div'); el.id = 'miniToast'; el.className = 'minitoast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200); }
  function openShop(tab) { shopTab = tab || shopTab; renderShop(); show('sShop'); }
  $('chShop').onclick = () => { if (!needLic()) openShop('chest'); };
  // 2.1: cửa hàng chỉ bán 15 cơ; cơ đẹp có hiệu ứng nằm trong hòm
  const SHOP_CUES = [0, 1, 3, 5, 7, 9, 11, 13, 15, 18, 20, 21, 25, 29, 33, 40];
  const chestHooks = () => ({ frameHtml: (k) => frPrev(k, null, true), onChange: () => { refreshLobby(); if (!$('sShop').hidden) renderShop(); if (!$('sBag').hidden) renderBag(); } });
  function openChestUI(id) { if (window.BTChest) window.BTChest.show(id, chestHooks()); }
  $('chCoin').onclick = () => openShop('cue');
  $('sTabs').onclick = (e) => { const b = e.target.closest('.stab'); if (!b) return; shopTab = b.dataset.t; renderShop(); };
  const coinSvg = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f6c64a"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#b98a12" stroke-width="2"/></svg>';
  function priceBtn(own, using, price, act) {
    if (using) return '<span class="sbadge on">ĐANG DÙNG</span>';
    if (own) return '<button class="btn sm blue" data-act="use-' + act + '">DÙNG</button>';
    return '<button class="btn sm gold" data-act="buy-' + act + '">' + coinSvg + ' ' + vn(price) + '</button>';
  }
  function tourItems(list, prev, kind) {
    return list.map((x) => { const t = PF.TOURS.find((y) => y.id === x.tour), own = kind === 'frame' ? PF.ownsFrame(x.k) : PF.ownsAv(x.k), using = kind === 'frame' ? PF.frame() === x.k : PF.avKey() === x.k;
      return '<div class="sitem ' + (kind === 'frame' ? 'fritem ' : '') + 'tourfr' + (own ? ' own' : '') + '" data-k="' + x.k + '">' + prev(x) + '<div class="sinfo"><b>' + x.name.toUpperCase() + '</b><span class="tier t-Giảiđấu">Vô địch ' + t.name + '</span></div>' + (own ? priceBtn(true, using, 0, kind) : '<button class="btn sm tourbtn" data-act="go-tour" data-t="' + t.id + '">THI ĐẤU ĐỂ NHẬN</button>') + '</div>'; }).join('');
  }
  function renderShop() {
    $('shopCoin').textContent = vn(PF.get().coins);
    [...$('sTabs').children].forEach((b) => b.classList.toggle('on', b.dataset.t === shopTab));
    $('sGrid').hidden = shopTab === 'topup'; $('sTopup').hidden = shopTab !== 'topup';
    $('sGrid').className = 'sgrid ' + shopTab;
    $('sGrid').classList.toggle('chest', shopTab === 'chest');
    if (shopTab === 'chest') {
      $('sGrid').innerHTML = PF.CHESTS.map((c) => window.BTChest.card(c.id)).join('');
    } else if (shopTab === 'cue') {
      const order = SHOP_CUES.slice().sort((a, b) => G.CUES[a].price - G.CUES[b].price);
      $('sGrid').innerHTML = order.map((i) => { const c = G.CUES[i], lv = PF.cueLv(i); return '<div class="sitem cueitem' + (PF.ownsCue(i) ? ' own' : '') + '" data-i="' + i + '"><div class="simg cue"><img src="' + c.src + '" alt=""></div><div class="cuerow"><div class="sinfo"><b>' + c.name + '</b><span>' + (c.carbon ? 'Dòng carbon' : c.price ? 'Dòng gỗ' : 'Cơ mặc định') + (lv ? ' · Cấp ' + (lv + 1) : '') + '</span></div>' + statBars(i, lv) + '<div class="cueact">' + priceBtn(PF.ownsCue(i), PF.cue() === i, c.price, 'cue') + (PF.ownsCue(i) ? (lv < PF.CUE_MAX_LV ? '<button class="btn sm up" data-act="bag-cue">NÂNG CẤP TRONG BALO</button>' : '<span class="sbadge max">CẤP TỐI ĐA</span>') : '') + '</div></div></div>'; }).join('');
    } else if (shopTab === 'av') {
      $('sGrid').innerHTML = PF.ALL_AVS.filter((a) => a.price && !a.tour).map((a) => '<div class="sitem' + (PF.ownsAv(a.k) ? ' own' : '') + '" data-k="' + a.k + '"><div class="simg av"><img src="assets/av-' + a.k + '.webp" alt=""></div><div class="sinfo"><b>' + a.name.toUpperCase() + (a.anim ? ' <i class="animtag">VIP</i>' : '') + '</b><span class="tier t-' + a.tier.replace(/\s/g, '') + '">' + a.tier + (a.theme ? ' · ' + a.theme : '') + '</span></div>' + priceBtn(PF.ownsAv(a.k), PF.avKey() === a.k, a.price, 'av') + '</div>').join('') +
        '<div class="sghead">ẢNH GIẢI ĐẤU · ảnh động địa danh, chỉ nhận khi vô địch</div>' + tourItems(PF.ALL_AVS.filter((a) => a.tour), (a) => '<div class="simg av"><img src="assets/av-' + a.k + '.webp" alt=""></div>', 'av');
    } else if (shopTab === 'frame') {
      $('sGrid').innerHTML = PF.FRAMES.filter((x) => x.price).map((x) => '<div class="sitem fritem' + (PF.ownsFrame(x.k) ? ' own' : '') + '" data-k="' + x.k + '">' + frPrev(x.k) + '<div class="sinfo"><b>' + x.name.toUpperCase() + '</b><span class="' + tierCls(x.tier) + '">' + x.tier + (x.anim ? ' · Hiệu ứng động' : '') + '</span></div>' + priceBtn(PF.ownsFrame(x.k), PF.frame() === x.k, x.price, 'frame') + '</div>').join('') +
        '<div class="sghead">KHUNG SIÊU VIP · chỉ ra khi mở hòm cùng chủ đề</div>' + PF.FRAMES.filter((x) => x.vip).map((x) => { const own = PF.ownsFrame(x.k); return '<div class="sitem fritem' + (own ? ' own' : '') + '" data-k="' + x.k + '">' + frPrev(x.k) + '<div class="sinfo"><b>' + x.name.toUpperCase() + '</b><span class="tier t-SiêuVIP">Siêu VIP · Hòm ' + PF.CHESTS.find((c) => c.id === x.chest).name + '</span></div>' + (own ? priceBtn(true, PF.frame() === x.k, 0, 'frame') : '<button class="btn sm tourbtn" data-act="go-chest">MỞ HÒM ĐỂ NHẬN</button>') + '</div>'; }).join('') +
        '<div class="sghead">KHUNG GIẢI ĐẤU · chỉ nhận khi vô địch, không mua bằng xu</div>' + tourItems(PF.FRAMES.filter((x) => x.tour), (x) => frPrev(x.k), 'frame');
    } else if (shopTab === 'item') {
      $('sGrid').innerHTML = '<div class="sitem wide"><div class="simg card"><img src="assets/card-rename.webp" alt="Thẻ đổi tên"></div><div class="sinfo"><b>THẺ ĐỔI TÊN</b><span>Dùng 1 lần để đổi tên hiển thị. Đang có: <b>' + PF.cards() + '</b> thẻ.</span>' +
        (PF.cards() > 0 ? '<button class="btn sm blue" data-act="use-card" style="margin-top:8px;align-self:flex-start">DÙNG NGAY</button>' : '') + '</div><button class="btn sm gold" data-act="buy-card">' + coinSvg + ' ' + vn(PF.CARD_PRICE) + '</button></div>';
    } else {
      $('tuCode').textContent = '@' + ((AC.state.data || {}).username || '—'); $('tuErr').textContent = '';
    }
  }
  $('sGrid').onclick = (e) => {
    const ck = e.target.closest('[data-chest]'); if (ck) { openChestUI(ck.dataset.chest); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const it = b.closest('.sitem'), act = b.dataset.act;
    if (act === 'use-cue') { PF.setCue(+it.dataset.i); renderShop(); toastMini('Đã chọn cơ ' + G.CUES[+it.dataset.i].name); return; }
    if (act === 'use-av') { PF.setAv(it.dataset.k); paintAv(); renderShop(); toastMini('Đã đổi ảnh đại diện'); return; }
    if (act === 'use-card') { openRename(); return; }
    if (act === 'go-chest') { shopTab = 'chest'; renderShop(); return; }
    if (act === 'go-tour') { if (b.dataset.t) tourSel = b.dataset.t; openTour(); return; }
    if (act === 'use-frame') { PF.setFrame(it.dataset.k); paintAv(); renderShop(); toastMini('Đã đổi khung'); return; }
    if (act === 'buy-frame') { const x = frameInfo(it.dataset.k); askBuy({ kind: 'frame', id: x.k, price: x.price, name: 'KHUNG ' + x.name.toUpperCase(), prev: frPrev(x.k, null, true), note: x.anim ? 'Khung có hiệu ứng động.' : 'Khung tĩnh.' }); return; }
    if (act === 'bag-cue') { openBag('cue', +it.dataset.i); return; }
    if (act === 'up-cue') { const i = +it.dataset.i, c = G.CUES[i], lv = PF.cueLv(i); askBuy({ kind: 'up', id: i, price: PF.upgradeCost(i, c.price), name: c.name + ' → CẤP ' + (lv + 2), prev: '<div class="uppv"><div class="simg cue big"><img src="' + c.src + '" alt=""></div><div class="upcmp"><div><small>HIỆN TẠI · CẤP ' + lv + '</small>' + statBars(i, lv, true) + '</div><div><small>SAU NÂNG CẤP · CẤP ' + (lv + 1) + '</small>' + statBars(i, lv + 1, true) + '</div></div></div>', note: 'Mỗi cấp +1 Lực, Ngắm, Xoáy (tối đa cấp ' + (PF.CUE_MAX_LV + 1) + ').' }); return; }
    if (act === 'buy-cue') { const i = +it.dataset.i, c = G.CUES[i]; askBuy({ kind: 'cue', id: i, price: c.price, name: c.name, prev: '<div class="simg cue big"><img src="' + c.src + '" alt=""></div>', note: 'Mua xong có thể chọn cơ này ở phòng đấu và luyện tập.' }); }
    if (act === 'buy-av') { const a = PF.ALL_AVS.find((x) => x.k === it.dataset.k); askBuy({ kind: 'av', id: a.k, price: a.price, name: a.name.toUpperCase(), prev: '<div class="pa big"><img src="assets/av-' + a.k + '.webp" alt=""></div>', note: 'Hạng ảnh: ' + a.tier }); }
    if (act === 'buy-card') askBuy({ kind: 'card', id: 'card', price: PF.CARD_PRICE, name: 'THẺ ĐỔI TÊN', prev: '<img src="assets/card-rename.webp" alt="" style="width:260px;border-radius:12px">', note: 'Mỗi thẻ dùng được 1 lần.' });
  };
  function askBuy(o) {
    buying = o; const up = o.kind === 'up', sell = o.kind === 'sell' || o.kind === 'msell'; $('byTitle').textContent = sell ? 'BÁN CƠ' : up ? 'NÂNG CẤP CƠ' : 'XÁC NHẬN MUA'; $('bByYes').textContent = sell ? 'BÁN' : up ? 'NÂNG CẤP' : 'MUA'; $('ovBuy').querySelector('.dlg').style.width = up ? 'min(680px,100%)' : 'min(520px,100%)'; $('byPrev').innerHTML = o.prev; $('byName').textContent = o.name;
    $('byPrice').innerHTML = coinSvg.replace(/16/g, '22') + ' <b>' + vn(o.price) + '</b>'; $('byNote').textContent = o.note || '';
    const short = !sell && PF.get().coins < o.price; $('byErr').textContent = short ? 'Không đủ xu. Bạn đang có ' + vn(PF.get().coins) + ' xu.' : '';
    $('bByYes').disabled = short; $('ovBuy').hidden = false;
  }
  $('bByNo').onclick = () => { $('ovBuy').hidden = true; buying = null; };
  $('bByYes').onclick = () => {
    if (!buying) return; const r = buying.kind === 'msell' ? (() => { let c = 0; buying.id.forEach((k) => { const x = PF.sellCue(k); if (x.ok) c += x.coins; }); return { ok: true, coins: c }; })() : buying.kind === 'sell' ? PF.sellCue(buying.id) : buying.kind === 'up' ? PF.upgradeCue(buying.id, G.CUES[buying.id].price) : PF.buy(buying.kind, buying.id, buying.price);
    if (!r.ok) { $('byErr').textContent = r.error; return; }
    if (buying.kind === 'cue') PF.setCue(buying.id);
    if (buying.kind === 'av') { PF.setAv(buying.id); paintAv(); }
    if (buying.kind === 'frame') { PF.setFrame(buying.id); paintAv(); }
    $('ovBuy').hidden = true; if (buying.kind === 'msell') { bagMulti = null; buying.kind = 'sell'; }
    toastMini(buying.kind === 'sell' ? 'Đã bán, nhận ' + vn(r.coins) + ' xu' : buying.kind === 'up' ? 'Đã nâng cấp ' + buying.name : 'Đã mua ' + buying.name); if (buying.kind === 'sell') { bagSel = null; refreshLobby(); } buying = null; if (!$('sBag').hidden) renderBag(); else renderShop();
  };
  $('bTuCopy').onclick = async () => { await BT.copy((AC.state.data || {}).username || ''); $('bTuCopy').textContent = 'ĐÃ CHÉP'; setTimeout(() => ($('bTuCopy').textContent = 'SAO CHÉP'), 1500); };
  $('bTuGo').onclick = () => useCode('tuIn', 'tuErr', $('bTuGo'));
  $('bSetFull').onclick = () => BT.fullscreen();
  $('bSetClose').onclick = $('bSetDone').onclick = () => { $('ovSet').hidden = true; if (!$('sLobby').hidden) refreshLobby(); };

  // ---------- BALO ----------
  let bagTab = 'cue', bagSel = null, bagMulti = null; // bagMulti: Set các cơ đang chọn để bán nhiều
  const tierCls = (t) => 'tier t-' + t.replace(/\s/g, '');
  function openBag(tab, sel) { bagTab = tab || bagTab; bagSel = sel != null ? sel : null; renderBag(); show('sBag'); }
  $('chBag').onclick = () => openBag('cue');
  $('bTabs').onclick = (e) => { const b = e.target.closest('.stab'); if (!b) return; bagTab = b.dataset.t; bagSel = null; bagMulti = null; renderBag(); };
  function upDialog(i) {
    const c = G.CUES[i], lv = PF.cueLv(i);
    askBuy({ kind: 'up', id: i, price: PF.upgradeCost(i, c.price), name: c.name + ' → CẤP ' + (lv + 2), prev: '<div class="uppv"><div class="simg cue big"><img src="' + c.src + '" alt=""></div><div class="upcmp"><div><small>HIỆN TẠI · CẤP ' + lv + '</small>' + statBars(i, lv, true) + '</div><div><small>SAU NÂNG CẤP · CẤP ' + (lv + 1) + '</small>' + statBars(i, lv + 1, true) + '</div></div></div>', note: 'Mỗi cấp +1 Lực, Ngắm, Xoáy (tối đa cấp ' + (PF.CUE_MAX_LV + 1) + ').' });
  }
  function renderBag() {
    $('bagCoin').textContent = vn(PF.get().coins);
    [...$('bTabs').children].forEach((b) => b.classList.toggle('on', b.dataset.t === bagTab));
    const grid = $('bagGrid'), det = $('bagDet');
    if (bagTab === 'cue') {
      const rankOf = (i) => { const c = G.CUES[i]; return c.chest ? 1e6 * (c.chest.tier + 1) + i : c.price; };
      const own = PF.ownedCues().sort((a, b) => rankOf(b) - rankOf(a));
      if (bagSel == null || !own.includes(bagSel)) bagSel = PF.cue();
      const TCOL = window.BTCues.TIER_COL, TN = window.BTCues.TIERS;
      const kindOf = (c) => c.chest ? '<span style="color:' + TCOL[c.chest.tier] + '">' + TN[c.chest.tier] + '</span> · ' + (c.chest.lim ? 'Quà Admin' : 'Hòm ' + PF.CHESTS.find((h) => h.id === c.chest.theme).name) : c.carbon ? 'Carbon' : c.price ? 'Gỗ' : 'Mặc định';
      const canSell = (i) => i && PF.cue() !== i && !PF.isLim(i);
      if (bagMulti) { [...bagMulti].forEach((i) => { if (!own.includes(i) || !canSell(i)) bagMulti.delete(i); }); }
      grid.classList.toggle('multi', !!bagMulti);
      grid.innerHTML = own.map((i) => { const c = G.CUES[i], lv = PF.cueLv(i), cp = PF.copies(i); return '<button class="bcell' + (c.chest ? ' ckc t' + c.chest.tier : '') + (bagMulti ? (bagMulti.has(i) ? ' pick' : '') + (canSell(i) ? '' : ' nosell') : i === bagSel ? ' sel' : '') + '" data-i="' + i + '"' + (c.chest ? ' style="--rc:' + TCOL[c.chest.tier] + '"' : '') + '><span class="lvb">CẤP ' + (lv + 1) + (cp ? ' · +' + cp : '') + '</span>' + (PF.cue() === i ? '<span class="eq">ĐANG DÙNG</span>' : '') + '<div class="ci"><img src="' + c.src + '" alt=""></div><b>' + c.name + '</b><small>' + kindOf(c) + '</small></button>'; }).join('');
      if (bagMulti) { let tot = 0; bagMulti.forEach((k) => { tot += PF.sellPrice(k); });
        det.innerHTML = '<h3>BÁN NHIỀU CƠ</h3><div class="sub">Chạm vào các cây cơ bên trái để chọn. Không bán được cơ đang dùng và cơ mặc định.</div>' +
          '<div class="msum"><b>' + bagMulti.size + '</b> cây đã chọn<br>Nhận lại: ' + coinSvg + ' <b>' + vn(tot) + '</b> xu</div>' +
          '<div class="row2"><button class="btn ghost" data-act="mall">CHỌN HẾT</button><button class="btn ghost" data-act="mnone">BỎ CHỌN</button></div>' +
          '<button class="btn red" data-act="msell"' + (bagMulti.size ? '' : ' disabled') + '>BÁN ' + bagMulti.size + ' CÂY · ' + coinSvg + ' ' + vn(tot) + '</button>' +
          '<button class="btn ghost" data-act="mexit">XONG</button>';
        bagMulti.__all = own.filter(canSell); return; }
      const i = bagSel, c = G.CUES[i], lv = PF.cueLv(i), max = lv >= PF.CUE_MAX_LV, ckc = PF.isChestCue(i), cp = PF.copies(i), need = PF.needCopies(i), sp = PF.sellPrice(i);
      det.innerHTML = '<div class="bimg' + (c.chest && c.chest.tier >= 2 ? ' fxcue' : '') + '">' + (c.chest && c.chest.tier >= 2 ? '<canvas class="bagcv" data-ci="' + i + '"></canvas>' : '<img src="' + c.src + '" alt="">') + '</div><h3>' + c.name + '</h3><div class="sub">' + kindOf(c) + ' · Cấp ' + (lv + 1) + '/' + (PF.CUE_MAX_LV + 1) + '</div>' +
        '<div class="lvdots">' + Array.from({ length: PF.CUE_MAX_LV + 1 }, (_, k) => '<i class="' + (k <= lv ? 'on' : '') + '"></i>').join('') + '</div>' + statBars(i, lv, true) +
        (ckc && !max ? '<div class="cpbar"><div><b style="width:' + Math.min(100, cp / need * 100) + '%"></b></div><span>Bản trùng ' + cp + '/' + need + ' để lên cấp ' + (lv + 2) + '</span></div>' : '') +
        '<div class="note">Lực: đánh mạnh hơn · Ngắm: vạch hướng dài hơn · Xoáy: xoáy, effe ăn hơn' + (PF.isLim(i) ? '. Cơ Limited chỉ có khi được Admin tặng, luôn ở cấp tối đa.' : ckc ? '. Cơ hòm lên cấp bằng bản trùng khi mở hòm ra lại cây này.' : '') + '</div>' +
        (PF.cue() === i ? '<span class="sbadge on">ĐANG DÙNG</span>' : '<button class="btn blue" data-act="use">DÙNG CƠ NÀY</button>') +
        (max ? '<span class="sbadge max">ĐÃ ĐẠT CẤP TỐI ĐA</span>' : ckc ? '<button class="btn up" data-act="up"' + (cp < need ? ' disabled' : '') + '>NÂNG LÊN CẤP ' + (lv + 2) + ' · DÙNG ' + need + ' BẢN</button>' : '<button class="btn up" data-act="up">NÂNG LÊN CẤP ' + (lv + 2) + ' · ' + coinSvg + ' ' + vn(PF.upgradeCost(i, c.price)) + '</button>') +
        '<div class="row2">' + (i && PF.cue() !== i && !PF.isLim(i) ? '<button class="btn ghost sell" data-act="sell">BÁN · ' + coinSvg + ' ' + vn(sp) + '</button>' : '') + (own.length > 1 ? '<button class="btn ghost sell" data-act="multi">BÁN NHIỀU</button>' : '') + '</div>';
      startBagFx();
    } else if (bagTab === 'av') {
      const own = PF.ALL_AVS.filter((a) => PF.ownsAv(a.k));
      if (bagSel == null || !own.some((a) => a.k === bagSel)) bagSel = PF.avKey();
      grid.innerHTML = own.map((a) => '<button class="bcell av' + (a.k === bagSel ? ' sel' : '') + '" data-k="' + a.k + '">' + (PF.avKey() === a.k ? '<span class="eq">ĐANG DÙNG</span>' : '') + '<div class="ci"><img src="assets/av-' + a.k + '.webp" alt=""></div><b>' + a.name + '</b><small class="' + tierCls(a.tier) + '">' + a.tier + '</small></button>').join('');
      const a = PF.ALL_AVS.find((x) => x.k === bagSel);
      det.innerHTML = '<div class="bimg av"><img src="assets/av-' + a.k + '.webp" alt=""></div><h3>' + a.name.toUpperCase() + '</h3><div class="sub ' + tierCls(a.tier) + '">' + a.tier + (a.theme ? ' · ' + a.theme : '') + '</div>' +
        (PF.avKey() === a.k ? '<span class="sbadge on">ĐANG DÙNG</span>' : '<button class="btn blue" data-act="useav">DÙNG ẢNH NÀY</button>') + '<button class="btn ghost" data-act="shopav">MUA THÊM ẢNH</button>';
    } else if (bagTab === 'frame') {
      const own = PF.FRAMES.filter((x) => PF.ownsFrame(x.k));
      if (bagSel == null || (bagSel !== '' && !own.some((x) => x.k === bagSel))) bagSel = PF.frame();
      grid.innerHTML = '<button class="bcell' + (bagSel === '' ? ' sel' : '') + '" data-k="">' + (!PF.frame() ? '<span class="eq">ĐANG DÙNG</span>' : '') + '<div class="frprev"><span class="frw"><img src="' + PF.av() + '" alt="" style="width:72px;height:72px;border-radius:10px"></span></div><b>Không khung</b></button>' +
        own.map((x) => '<button class="bcell' + (x.k === bagSel ? ' sel' : '') + '" data-k="' + x.k + '">' + (PF.frame() === x.k ? '<span class="eq">ĐANG DÙNG</span>' : '') + frPrev(x.k) + '<b>' + x.name + '</b><small class="' + tierCls(x.tier) + '">' + x.tier + '</small></button>').join('');
      const x = frameInfo(bagSel);
      det.innerHTML = x ? '<div class="bimg">' + frPrev(x.k, null, true) + '</div><h3>KHUNG ' + x.name.toUpperCase() + '</h3><div class="sub ' + tierCls(x.tier) + '">' + x.tier + (x.anim ? ' · Hiệu ứng động' : ' · Khung tĩnh') + '</div>' + (PF.frame() === x.k ? '<span class="sbadge on">ĐANG DÙNG</span>' : '<button class="btn blue" data-act="usefr">DÙNG KHUNG NÀY</button>') + '<button class="btn ghost" data-act="shopfr">MUA THÊM KHUNG</button>'
        : '<div class="bimg"><div class="frprev"><img src="' + PF.av() + '" alt="" style="width:120px;border-radius:16px"></div></div><h3>KHÔNG KHUNG</h3>' + (!PF.frame() ? '<span class="sbadge on">ĐANG DÙNG</span>' : '<button class="btn blue" data-act="usefr">BỎ KHUNG</button>') + '<button class="btn ghost" data-act="shopfr">MUA KHUNG</button>' + (own.length ? '' : '<div class="note">Chưa có khung nào. Mua trong cửa hàng hoặc vô địch giải đấu để nhận khung động độc quyền.</div>');
    } else {
      const items = [];
      if (PF.cards() > 0) items.push({ k: 'card', name: 'Thẻ đổi tên', n: PF.cards(), img: 'assets/card-rename.webp' });
      if (PF.shields() > 0) items.push({ k: 'shield', name: 'Khiên giữ hạng', n: PF.shields(), svg: '<svg viewBox="0 0 24 24" width="90" height="90" fill="#5fb6ff" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/></svg>' });
      if (bagSel == null || !items.some((x) => x.k === bagSel)) bagSel = items[0] && items[0].k;
      grid.innerHTML = items.length ? items.map((x) => '<button class="bcell' + (x.k === bagSel ? ' sel' : '') + '" data-k="' + x.k + '"><span class="lvb">x' + x.n + '</span><div class="ci" style="display:flex;justify-content:center">' + (x.img ? '<img src="' + x.img + '" alt="">' : x.svg) + '</div><b>' + x.name + '</b></button>').join('') : '<div class="bagempty">Chưa có vật phẩm nào. Mua thẻ đổi tên trong cửa hàng, lên hạng để nhận khiên.</div>';
      const x = items.find((y) => y.k === bagSel);
      det.innerHTML = !x ? '<div class="note">Vật phẩm bạn mua hoặc nhận được sẽ nằm ở đây.</div><button class="btn gold" data-act="shopitem">ĐẾN CỬA HÀNG</button>'
        : x.k === 'card' ? '<div class="bimg"><img src="' + x.img + '" alt="" style="max-width:260px;border-radius:10px"></div><h3>THẺ ĐỔI TÊN</h3><div class="sub">Đang có ' + x.n + ' thẻ · mỗi thẻ đổi tên 1 lần</div><button class="btn blue" data-act="usecard">DÙNG THẺ</button>'
        : '<div class="bimg">' + x.svg + '</div><h3>KHIÊN GIỮ HẠNG</h3><div class="sub">Còn ' + x.n + ' khiên · tự dùng khi thua trận xếp hạng để không bị tụt hạng. Nhận 3 khiên mỗi lần lên hạng.</div>';
    }
  }
  $('bagGrid').onclick = (e) => { const b = e.target.closest('.bcell'); if (!b) return;
    if (bagMulti && b.dataset.i != null) { const i = +b.dataset.i; if (!i || PF.cue() === i) { toastMini(!i ? 'Không bán được cơ mặc định' : 'Không bán được cơ đang dùng'); return; } if (bagMulti.has(i)) bagMulti.delete(i); else bagMulti.add(i); renderBag(); return; }
    bagSel = b.dataset.i != null ? +b.dataset.i : b.dataset.k; renderBag(); };
  $('bagDet').onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
    if (a === 'multi') { bagMulti = new Set(); renderBag(); return; }
    if (a === 'mexit') { bagMulti = null; renderBag(); return; }
    if (a === 'mall') { (bagMulti.__all || []).forEach((k) => bagMulti.add(k)); renderBag(); return; }
    if (a === 'mnone') { bagMulti.clear(); renderBag(); return; }
    if (a === 'msell') { let tot = 0; bagMulti.forEach((k) => { tot += PF.sellPrice(k); }); const n = bagMulti.size; if (!n) return;
      askBuy({ kind: 'msell', id: [...bagMulti], price: tot, name: 'BÁN ' + n + ' CÂY CƠ', prev: '<div class="simg cue big"><img src="' + G.CUES[[...bagMulti][0]].src + '" alt=""></div>', note: 'Các cơ đã chọn sẽ bị xoá khỏi Balo, kèm cấp và bản trùng. Bạn nhận lại số xu trên.' }); return; }
    if (a === 'use') { PF.setCue(bagSel); toastMini('Đã chọn cơ ' + G.CUES[bagSel].name); renderBag(); }
    else if (a === 'up') { if (PF.isChestCue(bagSel)) { const r = PF.upgradeCue(bagSel, 0); toastMini(r.ok ? 'Đã nâng ' + G.CUES[bagSel].name + ' lên cấp ' + (r.lv + 1) : r.error); renderBag(); } else upDialog(bagSel); }
    else if (a === 'sell') { const i = bagSel, c = G.CUES[i]; askBuy({ kind: 'sell', id: i, price: PF.sellPrice(i), name: 'BÁN CƠ ' + c.name, prev: '<div class="simg cue big"><img src="' + c.src + '" alt=""></div>', note: 'Cơ sẽ bị xoá khỏi Balo, kèm cấp và bản trùng đang có. Bạn nhận lại số xu trên.' }); }
    else if (a === 'useav') { PF.setAv(bagSel); paintAv(); toastMini('Đã đổi ảnh đại diện'); renderBag(); }
    else if (a === 'shopav') openShop('av');
    else if (a === 'usefr') { PF.setFrame(bagSel || ''); paintAv(); toastMini(bagSel ? 'Đã đổi khung' : 'Đã bỏ khung'); renderBag(); }
    else if (a === 'shopfr') openShop('frame');
    else if (a === 'shopitem') openShop('item');
    else if (a === 'usecard') openRename();
  };

  // ---------- trang trí khung giải đấu (SVG, toạ độ: ảnh = 0..100) ----------
  const DECO = (() => {
    let uid = 0;
    const g2 = (a, b, c) => { const id = 'dg' + (++uid); return [id, '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".5" stop-color="' + b + '"/><stop offset="1" stop-color="' + (c || a) + '"/></linearGradient>']; };
    function laurel(a, b) {
      const [id, d] = g2(a, b); let s = d.replace(/^/, '<defs>') + '</defs>';
      [-1, 1].forEach((sd) => {
        const P0 = [50 + sd * 8, 116], P1 = [50 + sd * 70, 116], P2 = [50 + sd * 62, 22];
        const pt = (t) => [(1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
        s += '<path d="M' + P0 + ' Q' + P1 + ' ' + P2 + '" fill="none" stroke="url(#' + id + ')" stroke-width="2.2"/>';
        for (let t = 0.12; t < 0.98; t += 0.105) {
          const p = pt(t), q = pt(t + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
          [-1, 1].forEach((side) => { s += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="8" ry="3.2" fill="url(#' + id + ')" stroke="' + b + '" stroke-width=".5" transform="rotate(' + (ang + side * 38).toFixed(0) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') translate(6 0)"/>'; });
        }
      });
      return s;
    }
    function wings(a, b, big) {
      const [id, d] = g2(a, b, '#ffffff'); let s = '<defs>' + d + '</defs>'; const n = big ? 6 : 4, L = big ? 1.25 : 0.95;
      [-1, 1].forEach((sd) => {
        let w = '';
        for (let i = 0; i < n; i++) { const len = (34 - i * 3) * L, ang = -40 + i * 17, cx = 50 + sd * (54 + len * 0.45), cy = 34 + i * 7; w += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (len / 2).toFixed(1) + '" ry="5.2" fill="url(#' + id + ')" stroke="' + b + '" stroke-width=".6" transform="rotate(' + (sd * ang) + ' ' + (50 + sd * 52) + ' ' + cy.toFixed(1) + ')"/>'; }
        s += '<g>' + w + '<animateTransform attributeName="transform" type="rotate" values="0 ' + (50 + sd * 50) + ' 50;' + (sd * -7) + ' ' + (50 + sd * 50) + ' 50;0 ' + (50 + sd * 50) + ' 50" dur="2.4s" repeatCount="indefinite"/></g>';
      });
      return s;
    }
    function crown(a, b) {
      const [id, d] = g2(a, b); return '<defs>' + d + '</defs><g><path d="M26 -2 L30 -26 L40 -12 L50 -32 L60 -12 L70 -26 L74 -2 Z" fill="url(#' + id + ')" stroke="' + b + '" stroke-width="1.2" stroke-linejoin="round"/><rect x="25" y="-4" width="50" height="6" rx="2" fill="url(#' + id + ')" stroke="' + b + '" stroke-width="1"/>' +
        '<circle cx="50" cy="-32" r="3.2" fill="#ff3d6a"/><circle cx="30" cy="-26" r="2.4" fill="#4dd2ff"/><circle cx="70" cy="-26" r="2.4" fill="#4dd2ff"/><circle cx="50" cy="-8" r="3" fill="#5dff9a"/>' +
        '<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="2s" repeatCount="indefinite"/></g>';
    }
    function gems(col, sz) {
      let s = ''; [[-4, -4], [104, -4], [-4, 104], [104, 104]].forEach(([x, y], i) => {
        s += '<g><path d="M' + x + ' ' + (y - sz) + ' L' + (x + sz * .8) + ' ' + y + ' L' + x + ' ' + (y + sz) + ' L' + (x - sz * .8) + ' ' + y + 'Z" fill="' + col + '" stroke="#fff" stroke-width=".8"/><path d="M' + x + ' ' + (y - sz) + ' L' + (x + sz * .35) + ' ' + y + ' L' + x + ' ' + (y + sz) + 'Z" fill="#fff" opacity=".45"/>' +
          '<animate attributeName="opacity" values="1;.55;1" dur="' + (1.4 + i * .3) + 's" repeatCount="indefinite"/></g>';
      }); return s;
    }
    function sparkles(col, n) {
      let s = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + 0.4, r = 64 + (i % 3) * 6, x = 50 + Math.cos(a) * r, y = 50 + Math.sin(a) * r, z = 3 + (i % 2) * 2;
        s += '<path d="M' + x + ' ' + (y - z) + ' Q' + x + ' ' + y + ' ' + (x + z) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + z) + ' Q' + x + ' ' + y + ' ' + (x - z) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - z) + 'Z" fill="' + col + '"><animate attributeName="opacity" values="0;1;0" dur="' + (1.2 + (i % 4) * .35) + 's" begin="' + (i * .27) + 's" repeatCount="indefinite"/></path>'; }
      return s;
    }
    function orbit(col) {
      return '<g>' + [0, 120, 240].map((a) => { const x = 50 + Math.cos(a * Math.PI / 180) * 74, y = 50 + Math.sin(a * Math.PI / 180) * 74; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3" fill="' + col + '"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + col + '" opacity=".25"/>'; }).join('') + '<animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="6s" repeatCount="indefinite"/></g>';
    }
    function waves(a, b) {
      let s = ''; [0, 1].forEach((k) => { let p = 'M-12 ' + (110 + k * 6); for (let x = -12; x < 112; x += 14) p += ' q7 -7 14 0'; s += '<path d="' + p + ' V126 H-12Z" fill="' + (k ? b : a) + '" opacity="' + (k ? .9 : .7) + '"><animateTransform attributeName="transform" type="translate" values="0 0;' + (k ? -14 : 14) + ' 0;0 0" dur="' + (2.4 + k) + 's" repeatCount="indefinite"/></path>'; });
      for (let i = 0; i < 5; i++) s += '<circle cx="' + (8 + i * 21) + '" cy="110" r="' + (1.6 + i % 3) + '" fill="none" stroke="#dff" stroke-width=".8"><animate attributeName="cy" values="112;-10" dur="' + (2.6 + i * .5) + 's" begin="' + (i * .6) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="' + (2.6 + i * .5) + 's" begin="' + (i * .6) + 's" repeatCount="indefinite"/></circle>';
      return s;
    }
    function swords(a, b) {
      const blade = (rot) => '<g transform="rotate(' + rot + ' 50 112)"><path d="M48.5 62 L51.5 62 L52 112 L48 112Z" fill="' + a + '" stroke="' + b + '" stroke-width=".6"/><path d="M50 56 L52 62 L48 62Z" fill="' + a + '"/><rect x="41" y="112" width="18" height="3" rx="1.2" fill="' + b + '"/><rect x="48.6" y="115" width="2.8" height="9" fill="#5a3a1a"/><circle cx="50" cy="125.5" r="2.4" fill="' + b + '"/></g>';
      return blade(-42) + blade(42);
    }
    function flames(a, b) {
      let s = ''; for (let i = 0; i < 9; i++) { const x = -6 + i * 14, h = 18 + (i % 3) * 8; s += '<path d="M' + (x - 7) + ' 108 Q' + (x - 6) + ' ' + (108 - h * .6) + ' ' + x + ' ' + (108 - h) + ' Q' + (x + 6) + ' ' + (108 - h * .6) + ' ' + (x + 7) + ' 108Z" fill="' + (i % 2 ? a : b) + '" opacity=".9"><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 1;0 0" dur="' + (.7 + (i % 4) * .15) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values=".95;.6;.9;.95" dur="' + (.6 + (i % 3) * .2) + 's" repeatCount="indefinite"/></path>'; }
      return '<g transform="translate(0 6)">' + s + '</g>';
    }
    function star(col, y) {
      return '<g><path d="M50 ' + (y - 11) + ' L53 ' + (y - 3) + ' L61.5 ' + (y - 3) + ' L54.7 ' + (y + 2) + ' L57.3 ' + (y + 10) + ' L50 ' + (y + 5) + ' L42.7 ' + (y + 10) + ' L45.3 ' + (y + 2) + ' L38.5 ' + (y - 3) + ' L47 ' + (y - 3) + 'Z" fill="' + col + '" stroke="#fff" stroke-width=".8"/><animateTransform attributeName="transform" type="rotate" values="-8 50 ' + y + ';8 50 ' + y + ';-8 50 ' + y + '" dur="3s" repeatCount="indefinite"/></g>';
    }
    function lanterns() {
      const lc = ['#ff3d3d', '#ffb03a', '#ff4da6', '#ffe14a'];
      return [[-14, -18], [114, -18], [-24, 40], [124, 40]].map(([x, y], i) => '<g><line x1="' + x + '" y1="' + (y - 14) + '" x2="' + x + '" y2="' + (y - 4) + '" stroke="#5a3a1a" stroke-width="1"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="14" fill="' + lc[i] + '" opacity=".25"><animate attributeName="opacity" values=".25;.08;.25" dur="1.2s" repeatCount="indefinite"/></circle><ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="7" ry="9" fill="' + lc[i] + '"/><rect x="' + (x - 3.5) + '" y="' + (y - 4) + '" width="7" height="2.4" fill="#7a4a1a"/><rect x="' + (x - 3.5) + '" y="' + (y + 14) + '" width="7" height="2.4" fill="#7a4a1a"/><animateTransform attributeName="transform" type="rotate" values="-8 ' + x + ' ' + (y - 14) + ';8 ' + x + ' ' + (y - 14) + ';-8 ' + x + ' ' + (y - 14) + '" dur="' + (2 + i * .3) + 's" repeatCount="indefinite"/></g>').join('');
    }
    function lotus() {
      const one = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="6" rx="16" ry="4" fill="#3f8a3a"/><path d="M0 4 q-7 -12 0 -20 q7 8 0 20z" fill="#ff8fbf"/><path d="M0 4 q-15 -4 -13 -15 q8 3 13 15z" fill="#ff6aa8"/><path d="M0 4 q15 -4 13 -15 q-8 3 -13 15z" fill="#ff6aa8"/><path d="M0 4 q-4 -9 0 -13 q4 4 0 13z" fill="#ffe0ef"/></g>';
      return '<g>' + one(50, 112, 1.2) + one(14, 106, .9) + one(86, 106, .9) + '<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="2.2s" repeatCount="indefinite"/></g>';
    }
    function sunburst(col) {
      let s = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, a2 = a + 0.09; s += '<path d="M' + (50 + Math.cos(a) * 66).toFixed(1) + ' ' + (50 + Math.sin(a) * 66).toFixed(1) + ' L' + (50 + Math.cos(a - 0.05) * 92).toFixed(1) + ' ' + (50 + Math.sin(a - 0.05) * 92).toFixed(1) + ' L' + (50 + Math.cos(a2) * 92).toFixed(1) + ' ' + (50 + Math.sin(a2) * 92).toFixed(1) + 'Z" fill="' + col + '" opacity=".7"/>'; }
      return '<g>' + s + '<animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="14s" repeatCount="indefinite"/></g>';
    }
    function petals(col) {
      let s = ''; for (let i = 0; i < 8; i++) { const x = -20 + i * 18, d = 2.4 + (i % 3) * .5; s += '<ellipse cx="' + x + '" cy="-30" rx="3.4" ry="2" fill="' + col + '"><animateTransform attributeName="transform" type="translate" values="0 0;' + (14 + i % 3 * 6) + ' 170" dur="' + d + 's" begin="-' + (i * .37).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" dur="' + d + 's" begin="-' + (i * .37).toFixed(2) + 's" repeatCount="indefinite"/></ellipse>'; }
      return s;
    }
    const FN = { laurel, wings, crown, gems, sparkles, orbit, waves, swords, flames, star, lanterns, lotus, sunburst, petals };
    const MAP = {
      tdong: () => laurel('#f0b98a', '#7a3a12'),
      tsong: () => waves('#4fd2ff', '#1a6fc0'),
      tbac: () => wings('#ffffff', '#8a97a8') + sparkles('#fff', 4),
      tguom: () => swords('#e8fff4', '#2f9d6a') + sparkles('#9fffd0', 5),
      tvang: () => laurel('#ffe27a', '#9a6205') + star('#ffd34a', -16),
      tcodo: () => crown('#ffe27a', '#8a5a00') + gems('#b06bff', 7),
      tkc: () => gems('#9ff3ff', 9) + sparkles('#ffffff', 8),
      tchaua: () => flames('#ff3d00', '#ffcf3a') + wings('#ffb03a', '#c0280a'),
      ttg: () => wings('#fff3b0', '#c98a12', true) + star('#ffd34a', -18) + orbit('#9fe8ff'),
      tht: () => flames('#ff2a6a', '#ffd34a') + wings('#fff3b0', '#d08a00', true) + laurel('#ffe27a', '#9a6205') + crown('#ffe27a', '#8a5a00') + sparkles('#fff6c0', 8),
    };
    return (k, anim) => {
      const f = PF.FRAMES.find((x) => x.k === k); let inner = '';
      if (f && f.vip && window.BTVipFrames) return window.BTVipFrames.layers(f.vip).join('');
      if (f && f.svg) return window.BTTrophy.frame(f.svg, anim);
      const mk = (list) => list.map(([n, ...a]) => FN[n] ? FN[n](...a) : '').join('');
      let back = '';
      if (f && f.deco) { inner = mk(f.deco); }
      else if (MAP[k]) inner = MAP[k]();
      return (back ? '<svg class="frdeco back" viewBox="-40 -40 180 180" aria-hidden="true">' + back + '</svg>' : '') + (inner ? '<svg class="frdeco" viewBox="-40 -40 180 180" aria-hidden="true">' + inner + '</svg>' : '');
    };
  })();

  // ---------- KHUNG ẢNH ĐẠI DIỆN ----------
  const CROWN_OLD = '<svg class="crownf" viewBox="0 0 40 24" aria-hidden="true"><path d="M3 21l3-15 8 8 6-11 6 11 8-8 3 15z" fill="#ffd34a" stroke="#8a5a00" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="4" r="2.4" fill="#ff3d6a"/></svg>';
  function applyFrame(el, k) {
    if (!el) return;
    [...el.classList].forEach((c) => { if (c === 'fr' || c === 'dyn' || c === 'svf' || c === 'vipf' || c.startsWith('f-')) el.classList.remove(c); });
    el.querySelectorAll(':scope > .frdeco').forEach((x) => x.remove()); el.removeAttribute('style');
    if (k) { const fi = frameInfo(k); el.classList.add('fr', 'f-' + k); if (fi && fi.vip) el.classList.add('vipf'); else if (fi && fi.svg) el.classList.add('svf'); else if (fi && fi.ring) { el.classList.add('dyn'); el.setAttribute('style', frStyle(fi)); } el.insertAdjacentHTML('beforeend', DECO(k, true)); }
  }
  const frameInfo = (k) => PF.FRAMES.find((f) => f.k === k);
  const frStyle = (fi) => '--c1:' + fi.ring[0] + ';--c2:' + fi.ring[1] + ';--c3:' + fi.ring[2] + ';--c4:' + fi.ring[3] + ';--gl:' + fi.glow;
  const frPrev = (k, av, anim) => { const fi = frameInfo(k); return '<div class="frprev"><span class="frw fr f-' + k + (fi && fi.vip ? ' vipf' : fi && fi.svg ? ' svf' : fi && fi.ring ? ' dyn" style="' + frStyle(fi) : '') + '"><img src="assets/av-' + (av || PF.avKey()) + '.webp" alt="">' + DECO(k, anim) + '</span></div>'; };
  function paintFrames() {
    applyFrame($('avMe').parentNode, PF.frame());
    applyFrame($('mAvMe').parentNode, PF.frame());
  }

  // ---------- CÚP: vẽ theo từng giải (trophy.js) ----------
  function cupSvg(c, size, dim, idx, anim) { return window.BTTrophy.cup(c, size, dim, anim); }


  // ---------- GIẢI ĐẤU ----------
  let tourSel = null, tourGrp = null;
  const GRP = ['K', 'J', 'I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'A'];
  function openTour() { const r = PF.run(); tourSel = r ? r.id : (tourSel || (PF.TOURS.filter((t) => t.minTier <= PF.tier()).pop() || PF.TOURS[0]).id); tourGrp = PF.TOURS.find((t) => t.id === tourSel).group; setTimeout(() => { const el = document.querySelector('.titem.sel'); if (el) el.scrollIntoView({ block: 'nearest' }); }, 30); renderTour(); show('sTour'); }
  $('chTour').onclick = () => { if (!needLic()) openTour(); };
  function rewardHtml(t) {
    const fr = frameInfo(t.reward.frame), av = PF.ALL_AVS.find((a) => a.k === t.reward.av);
    return '<div class="trew"><div class="trimg">' + frPrev(fr.k, null, true) + '</div><div><b>KHUNG ' + fr.name.toUpperCase() + '</b><span>Khung động độc quyền</span></div></div>' +
      (av ? '<div class="trew"><div class="trimg avr"><img src="assets/av-' + av.k + '.webp" alt=""></div><div><b>ẢNH ' + av.name.toUpperCase() + '</b><span>Ảnh đại diện động độc quyền</span></div></div>' : '');
    if (t.reward.frame) { const f = frameInfo(t.reward.frame); return '<div class="trew"><div class="trimg">' + frPrev(f.k) + '</div><div><b>KHUNG ' + f.name.toUpperCase() + '</b><span>Khung động độc quyền giải đấu</span></div></div>'; }
    const c = G.CUES[t.reward.cue]; return '<div class="trew"><div class="trimg cue"><img src="' + c.src + '" alt=""></div><div><b>CƠ ' + c.name + '</b><span>Trị giá ' + vn(c.price) + ' xu</span></div></div>';
  }
  function renderTour() {
    $('tourCoin').textContent = vn(PF.get().coins);
    const run = PF.run(), cups = PF.cups(), tier = PF.tier();
    if (tourGrp == null) tourGrp = PF.TOURS.find((t) => t.id === tourSel).group;
    $('tList').innerHTML = '<div class="ttabs">' + GRP.map((g, k) => { const ts = PF.TOURS.filter((t) => t.group === k), won = ts.filter((t) => cups[t.id]).length;
      return '<button class="ttab' + (k === tourGrp ? ' on' : '') + (tier < ts[0].minTier ? ' lock' : '') + '" data-g="' + k + '"><b>' + g + '</b><small>' + won + '/' + ts.length + '</small></button>'; }).join('') + '</div>' +
      PF.TOURS.map((t, i) => { if (t.group !== tourGrp) return '';
      const lock = tier < t.minTier, cur = run && run.id === t.id;
      return '<button class="titem' + (t.id === tourSel ? ' sel' : '') + (lock ? ' lock' : '') + (cur ? ' live' : '') + '" data-id="' + t.id + '"><span class="tno">' + (i + 1) + '</span>' + cupSvg(t.cup, 44, !cups[t.id], t.idx) +
        '<span class="tnm"><b>' + t.name.toUpperCase() + '</b><small>' + (lock ? 'Mở ở hạng ' + PF.LADDER[t.minTier] : cur ? 'Đang thi đấu · ' + t.rounds[run.round] : t.rounds.length + ' trận · chạm ' + t.race) + '</small></span>' +
        (cups[t.id] ? '<span class="tcnt">×' + cups[t.id] + '</span>' : lock ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' : '') + '</button>';
    }).join('');
    const t = PF.TOURS.find((x) => x.id === tourSel), lock = tier < t.minTier, cur = run && run.id === t.id, other = run && !cur;
    const foes = cur ? run.foes : null;
    const path = t.rounds.map((rn, i) => {
      const st = !cur ? '' : i < run.round ? 'won' : i === run.round ? 'now' : '';
      const fo = foes && foes[i];
      return '<div class="tstep ' + st + '"><span class="tdot">' + (st === 'won' ? '✓' : i + 1) + '</span><div><b>' + rn + '</b><small>' + (fo && i <= run.round ? 'Đối thủ: ' + fo.name + ' · Hạng ' + PF.LADDER[fo.tier] : 'Chạm ' + (i === t.rounds.length - 1 ? t.race + 1 : t.race)) + '</small></div></div>';
    }).join('');
    $('tDet').innerHTML = '<div class="thead">' + cupSvg(t.cup, 110, !cups[t.id], t.idx, true) + '<div><div class="tname">' + t.name.toUpperCase() + '</div><div class="tsub">Yêu cầu hạng ' + PF.LADDER[t.minTier] + ' · Lệ phí ' + vn(t.fee) + ' xu · Đã vô địch ' + (cups[t.id] || 0) + ' lần</div><div class="ttitle">Danh hiệu: <b>' + t.title + '</b></div></div></div>' +
      '<div class="tpath">' + path + '</div>' +
      '<div class="tpz"><div class="tpzh">PHẦN THƯỞNG VÔ ĐỊCH</div><div class="tpzrow"><div class="trew"><div class="trimg">' + cupSvg(t.cup, 54, false, t.idx) + '</div><div><b>CÚP ' + t.name.toUpperCase() + '</b><span>Lưu trong tủ cúp</span></div></div>' +
      '<div class="trew"><div class="trimg coin">' + coinSvg.replace(/16/g, '40') + '</div><div><b>' + vn(cups[t.id] ? Math.round(t.coins / 200) * 100 : t.coins) + ' XU</b><span>' + (cups[t.id] ? 'Vô địch lại: 50% tiền thưởng' : 'Tiền thưởng lần đầu vô địch') + '</span></div></div>' + (t.chest && !cups[t.id] ? '<div class="trew"><div class="trimg">' + window.BTChest.svg(t.chest, 'ck-mini') + '</div><div><b>HÒM ' + PF.CHESTS.find((c) => c.id === t.chest).name + '</b><span>Quà giải mốc</span></div></div>' : '') + rewardHtml(t) + '</div><div class="note">Khung và ảnh giải đấu không bán bằng xu, chỉ nhận được khi vô địch.</div></div>' +
      '<div class="tact">' + (lock ? '<div class="err">Cần đạt hạng ' + PF.LADDER[t.minTier] + ' để tham gia giải này.</div>'
        : other ? '<div class="note">Bạn đang thi đấu ' + PF.TOURS.find((x) => x.id === run.id).name + '. Hãy hoàn thành hoặc bỏ giải đó trước.</div>'
        : cur ? '<button class="btn gold big" data-act="play">THI ĐẤU ' + t.rounds[run.round] + '</button><button class="btn ghost" data-act="quit">BỎ GIẢI</button>'
        : '<button class="btn gold big" data-act="join">ĐĂNG KÝ · ' + coinSvg + ' ' + vn(t.fee) + '</button>') + '</div>';
  }
  $('tList').onclick = (e) => { const g = e.target.closest('.ttab'); if (g) { tourGrp = +g.dataset.g; const first = PF.TOURS.find((t) => t.group === tourGrp); if (PF.TOURS.find((t) => t.id === tourSel).group !== tourGrp) tourSel = first.id; renderTour(); $('tList').scrollTop = 0; return; } const b = e.target.closest('.titem'); if (!b) return; tourSel = b.dataset.id; renderTour(); };
  $('tDet').onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
    if (a === 'join') { const r = PF.tourEnter(tourSel); if (!r.ok) { toastMini(r.error); return; } toastMini('Đã đăng ký ' + PF.TOURS.find((x) => x.id === tourSel).name); renderTour(); }
    else if (a === 'quit') { PF.tourAbandon(); toastMini('Đã bỏ giải'); renderTour(); }
    else if (a === 'play') startTourMatch();
  };
  function startTourMatch() {
    const run = PF.run(); if (!run) return; const t = PF.TOURS.find((x) => x.id === run.id), i = run.round, fo = run.foes[i], last = i === t.rounds.length - 1;
    clearTimeout(matchT1); clearTimeout(matchT2);
    $('matchTitle').textContent = t.name.toUpperCase() + ' · ' + t.rounds[i];
    $('sMatch').classList.add('ranked');
    $('mNameMe').textContent = PF.name().toUpperCase(); $('mRankMe').textContent = PF.rankName(); paintAv();
    $('mNameFoe').textContent = fo.name.toUpperCase(); $('mRankFoe').textContent = 'Hạng ' + PF.LADDER[fo.tier];
    $('mAvFoe').src = 'assets/av-' + fo.av + '.webp'; applyFrame($('mAvFoe').parentNode, fo.frame);
    $('mVs').classList.remove('searching'); $('matchNote').textContent = last ? 'Trận chung kết! Thắng để nâng cúp.' : 'Thắng để vào ' + t.rounds[i + 1];
    show('sMatch');
    const foeCue = Math.min(G.SHOP_N - 1, 14 + i * 6 + Math.floor(Math.random() * 6));
    matchCfg = { kind: 'tour', mode: 'ai', me: 0, names: [PF.name(), fo.name], cues: [PF.cue(), foeCue], cueLv: [PF.cueLv(PF.cue()), Math.min(4, 1 + i)],
      race: last ? t.race + 1 : t.race, table: pickTable(), seed: (Math.random() * 1e9) | 0, firstBreaker: Math.random() < 0.5 ? 0 : 1, aiSkill: t.skill[i], aimAid: SET.aim, pathAid: SET.path, tour: { id: t.id, round: i } };
    matchT2 = setTimeout(() => { if (matchCfg) startGame(matchCfg); }, 2200);
  }
  function showChamp(tr) {
    const t = tr.tour;
    $('chBg').style.backgroundImage = 'url(' + G.TABLES[t.table].src + ')';
    $('chName').textContent = t.name.toUpperCase();
    $('chCup').innerHTML = cupSvg(t.cup, 220, false, t.idx, true);
    let tiles = '<div class="rtile row"><div class="trimg coin">' + coinSvg.replace(/16/g, '34') + '</div><div><b class="gold">+' + vn(tr.coins + (tr.dupCoins || 0)) + ' xu</b><span>' + (tr.half ? 'Vô địch lại: 50% tiền thưởng' : 'Tiền thưởng') + '</span></div></div>';
    if (tr.chest) tiles += '<div class="rtile row"><div class="trimg" style="width:80px;height:80px">' + window.BTChest.svg(tr.chest, 'ck-mini') + '</div><div><b>Hòm ' + PF.CHESTS.find((c) => c.id === tr.chest).name + '</b><span>Đã thêm vào Cửa hàng › Hòm</span></div></div>';
    if (tr.frame) tiles += '<div class="rtile row">' + frPrev(tr.frame, null, true).replace('frprev', 'frprev sm') + '<div><b>Khung ' + frameInfo(tr.frame).name + '</b><span>Đã thêm vào Balo</span></div></div>';
    if (tr.av) tiles += '<div class="rtile row"><img src="assets/av-' + tr.av + '.webp" alt="" style="width:72px;height:72px;border-radius:12px"><div><b>Ảnh ' + PF.ALL_AVS.find((a) => a.k === tr.av).name + '</b><span>Đã thêm vào Balo</span></div></div>';
    if (tr.cue != null) tiles += '<div class="rtile row"><img src="' + G.CUES[tr.cue].src + '" alt="" style="width:170px"><div><b>Cơ ' + G.CUES[tr.cue].name + '</b><span>Đã thêm vào Balo</span></div></div>';
    $('chRewards').innerHTML = tiles;
    $('chNote').textContent = (tr.first ? 'Mở khoá danh hiệu "' + t.title + '". ' : '') + (tr.dupCoins ? 'Bạn đã có phần thưởng này nên được đổi thành ' + vn(tr.dupCoins) + ' xu.' : '');
    const el = $('confetti2'); el.innerHTML = ''; const colors = ['#f6c64a', '#7fb2ff', '#e23b3b', '#5fe08f', '#ffffff'];
    for (let i = 0; i < 40; i++) { const d = document.createElement('div'); d.className = 'cf'; d.style.left = ((i * 37) % 100) + '%'; d.style.background = colors[i % 5]; d.style.width = (6 + (i % 3) * 3) + 'px'; d.style.animationDuration = (3 + ((i * 7) % 10) / 4) + 's'; d.style.animationDelay = -((i * 13) % 40) / 10 + 's'; el.appendChild(d); }
    const ov = $('ovChamp'); ov.hidden = true; void ov.offsetWidth; ov.hidden = false;
  }
  $('bChampOk').onclick = () => { $('ovChamp').hidden = true; $('ovWin').hidden = true; G.stop(); openTour(); };

  // ---------- TRANG CÁ NHÂN ----------
  const MODE_NAMES = [['ranked', 'Xếp hạng'], ['quick', 'Đấu nhanh'], ['friend', 'Với bạn'], ['tour', 'Giải đấu']];
  function openProfile() { renderProfile(); show('sProfile'); }
  $('chProfile').onclick = openProfile;
  function renderProfile() {
    const s = PF.stats(), wr = s.games ? Math.round(s.wins / s.games * 100) : 0, cups = PF.cups(), ts = PF.titles(), cur = PF.title();
    $('pfCard').innerHTML = '<div class="ppicw"><span class="ppic frw" id="pfPic"><img src="' + PF.av() + '" alt=""></span></div>' +
      '<div class="pname">' + PF.name().toUpperCase() + '</div><div class="ptitle">' + cur + '</div>' +
      '<div class="prank"><span class="rkbig">' + PF.rank() + '</span><div><b>' + PF.rankName() + '</b><div class="pbar"><div style="width:' + PF.pct() + '%"></div></div><small>' + PF.pct() + '/100 điểm lên ' + PF.nextName() + '</small></div></div>' +
      '<label class="lab" for="pfTitleSel">Danh hiệu hiển thị</label><select id="pfTitleSel" class="name">' + ts.map((t) => '<option value="' + t.k + '"' + (t.name === cur ? ' selected' : '') + '>' + t.name + ' — ' + t.src + '</option>').join('') + '</select>' +
      '<div class="row2"><button class="btn sm" data-go2="av">ĐỔI ẢNH</button><button class="btn sm" data-go2="frame">ĐỔI KHUNG</button></div>';
    applyFrame($('pfPic'), PF.frame());
    $('pfTitleSel').onchange = (e) => { PF.setTitle(e.target.value); refreshLobby(); renderProfile(); };
    $('pfCard').querySelectorAll('[data-go2]').forEach((b) => { b.onclick = () => openBag(b.dataset.go2); });
    const tile = (lab, v, cls) => '<div class="pst' + (cls ? ' ' + cls : '') + '"><span>' + lab + '</span><b>' + v + '</b></div>';
    $('pfStats').innerHTML = '<div class="pstrow">' + tile('TỔNG TRẬN', vn(s.games)) + tile('THẮNG', vn(s.wins)) + tile('THUA', vn(s.games - s.wins)) +
      '<div class="pst wr"><span>TỈ LỆ THẮNG</span><div class="ring" style="--p:' + wr + '"><b>' + wr + '%</b></div></div>' + tile('CHUỖI THẮNG TỐT NHẤT', s.best) + tile('CÚP', s.cups, 'gold') +
      tile('LÃI/LỖ CƯỢC', (s.betNet >= 0 ? '+' : '−') + vn(Math.abs(s.betNet)), s.betNet >= 0 ? 'up' : 'down') + '</div>' +
      '<div class="pmodes">' + MODE_NAMES.map(([k, n]) => { const m = s.st[k] || { g: 0, w: 0 }, r = m.g ? Math.round(m.w / m.g * 100) : 0; return '<div class="pmode"><b>' + n + '</b><span>' + m.w + '/' + m.g + ' thắng</span><div class="mbar"><div style="width:' + r + '%"></div></div><small>' + r + '%</small></div>'; }).join('') + '</div>';
    const won = PF.TOURS.filter((t) => cups[t.id]).length;
    $('pfCupN').textContent = won + '/' + PF.TOURS.length + ' giải';
    $('pfCups').innerHTML = PF.TOURS.map((t) => '<div class="shcup' + (cups[t.id] ? '' : ' none') + '" title="' + t.name + '">' + cupSvg(t.cup, 58, !cups[t.id], t.idx) + '<small>' + t.name + '</small>' + (cups[t.id] > 1 ? '<i>×' + cups[t.id] + '</i>' : '') + '</div>').join('');
    const ach = PF.achievements(), done = ach.filter((a) => a.done).length;
    $('pfAchN').textContent = done + '/' + ach.length;
    $('pfAch').innerHTML = ach.map((a) => '<div class="ach' + (a.done ? ' done' : '') + '"><span class="amed">' + (a.done ? '★' : '☆') + '</span><div><b>' + a.name + '</b><small>' + a.desc + '</small>' + (a.done ? '' : '<div class="mbar"><div style="width:' + Math.round(a.cur / a.goal * 100) + '%"></div></div>') + '</div></div>').join('');
  }

  // ---------- bộ chọn dùng chung ----------
  function seg(el, items, get, set, render, disabled) {
    el.innerHTML = items.map((it, i) => '<button class="opt" role="radio" data-i="' + i + '">' + render(it) + '</button>').join('');
    const sync = () => [...el.children].forEach((b, i) => { b.classList.toggle('on', i === get()); b.setAttribute('aria-checked', i === get()); b.disabled = !!(disabled && disabled()); });
    el.onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; set(+b.dataset.i); sync(); };
    sync(); return sync;
  }
  function statBars(ci, lv, big) {
    const st = G.statsOf(ci, lv), row = (lab, v, cls) => '<div class="stb' + (big ? ' big' : '') + '"><span>' + lab + '</span><div class="stbar">' + Array.from({ length: 10 }, (_, k) => '<i class="' + (k < v ? 'on ' + cls : '') + '"></i>').join('') + '</div><b>' + v + '</b></div>';
    return '<div class="stats">' + row('LỰC', st.f, 'f') + row('NGẮM', st.a, 'a') + row('XOÁY', st.s, 's') + '</div>';
  }
  const tableHtml = (t) => '<span class="sw" style="background:' + t.felt + '"></span>' + t.name;
  const cueHtml = (c) => '<span>' + c.name + '</span><img src="' + c.src + '" alt="">';

  // bàn ngẫu nhiên, không bao giờ trùng màu bàn của trận ngay trước
  function pickTable() {
    const last = +store('bt-lasttable'), opts = [0, 1, 2].filter((i) => i !== last);
    const t = opts[Math.floor(Math.random() * opts.length)]; store('bt-lasttable', t); return t;
  }
  // ---------- TÌM TRẬN (đấu với máy) ----------
  const FOE_NAMES = ['Minh Quân', 'Tuấn Anh', 'Bảo Long', 'Hoàng Nam', 'Gia Huy', 'Đức Thịnh', 'Phúc Khang', 'Thành Đạt', 'Hải Đăng', 'Quốc Bảo', 'Nhật Minh', 'Trọng Nghĩa'];
  let matchT1 = 0, matchT2 = 0, matchCfg = null;
  function startMatch(kind) {
    clearTimeout(matchT1); clearTimeout(matchT2);
    const ranked = kind === 'ranked';
    $('matchTitle').textContent = ranked ? 'ĐẤU XẾP HẠNG' : 'ĐẤU NHANH 1 VS 1';
    $('sMatch').classList.toggle('ranked', ranked);
    $('matchNote').textContent = 'Đang ghép đối thủ phù hợp…';
    $('mNameMe').textContent = PF.name().toUpperCase();
    $('mRankMe').textContent = PF.rankName();
    $('mNameFoe').textContent = '…'; $('mRankFoe').textContent = ' ';
    $('mAvFoe').src = 'assets/av-wait.webp'; applyFrame($('mAvFoe').parentNode, ''); paintAv();
    $('mVs').classList.add('searching');
    show('sMatch');
    const foe = FOE_NAMES[Math.floor(Math.random() * FOE_NAMES.length)];
    const foeTier = ranked ? PF.get().tier : Math.max(0, Math.min(PF.TOP, PF.get().tier + (Math.floor(Math.random() * 3) - 1)));
    const foeCue = ranked ? Math.min(G.SHOP_N - 1, Math.floor(foeTier / PF.TOP * G.SHOP_N * 0.9 + Math.random() * 6)) : Math.floor(Math.random() * 22);
    const skill = ranked ? Math.min(0.93, 0.55 + foeTier / PF.TOP * 0.35 + Math.random() * 0.05) : 0.5 + Math.random() * 0.15;
    matchCfg = {
      kind, mode: 'ai', me: 0, names: [PF.name(), foe], cues: [PF.cue(), foeCue], cueLv: [PF.cueLv(PF.cue()), Math.min(4, Math.floor(foeTier / 6))],
      race: ranked ? 7 : 5, table: pickTable(), seed: (Math.random() * 1e9) | 0,
      firstBreaker: Math.random() < 0.5 ? 0 : 1, aiSkill: skill,
      aimAid: SET.aim, pathAid: SET.path, foeRank: PF.LADDER[foeTier],
    };
    const wait = 1800 + Math.random() * 4500;
    matchT1 = setTimeout(() => {
      $('mNameFoe').textContent = foe.toUpperCase();
      $('mRankFoe').textContent = 'Hạng ' + PF.LADDER[foeTier];
      $('mAvFoe').src = 'assets/av-' + PF.ALL_AVS[Math.floor(Math.random() * PF.ALL_AVS.length)].k + '.webp'; applyFrame($('mAvFoe').parentNode, ranked && Math.random() < 0.3 ? PF.FRAMES[Math.floor(Math.random() * 6)].k : '');
      $('mVs').classList.remove('searching');
      $('matchNote').textContent = 'Đã tìm thấy đối thủ!';
      matchT2 = setTimeout(() => { if (matchCfg) startGame(matchCfg); }, 1100);
    }, wait);
  }
  $('bMatchCancel').onclick = () => { clearTimeout(matchT1); clearTimeout(matchT2); matchCfg = null; show('sLobby'); };

  // ---------- LUYỆN TẬP ----------
  const D = window.BTDrills;
  const PR = { table: 0, cue: PF.cue(), group: 0 };
  seg($('pTable'), G.TABLES, () => PR.table, (i) => { PR.table = i; renderDrills(); }, tableHtml);
  // chọn cơ bằng hình cây cơ thật: 1 nút hiện cơ đang chọn, bấm vào mở danh sách cơ
  let cpDone = null;
  // trang bị cơ: lưu vào hồ sơ để mọi chế độ dùng luôn, không cần chọn lại
  function equip(i) { if (PF.cue() !== i) PF.setCue(i); }
  function cueSeg(el, get, set) {
    const own = PF.ownedCues(); if (!own.includes(get())) set(own.includes(PF.cue()) ? PF.cue() : own[0]);
    const paint = () => { const c = G.CUES[get()]; el.classList.add('cuepk'); el.innerHTML = '<button class="cpbtn" type="button"' + (c.chest ? ' style="--rc:' + window.BTCues.TIER_COL[c.chest.tier] + '"' : '') + '><img src="' + c.src + '" alt=""><span><b>' + c.name + '</b><small>Cấp ' + (PF.cueLv(get()) + 1) + ' · bấm để đổi cơ</small></span><i>›</i></button>'; };
    el.onclick = () => openCuePick(get(), (i) => { set(i); paint(); });
    paint(); return paint;
  }
  function openCuePick(cur, cb) {
    const own = PF.ownedCues().sort((a, b) => { const r = (i) => { const c = G.CUES[i]; return c.chest ? 1e6 * (c.chest.tier + 1) + i : c.price; }; return r(b) - r(a); }), TC = window.BTCues.TIER_COL, TN = window.BTCues.TIERS;
    $('cpList').innerHTML = own.map((i) => { const c = G.CUES[i]; return '<button class="cpitem' + (i === cur ? ' on' : '') + '" data-i="' + i + '"' + (c.chest ? ' style="--rc:' + TC[c.chest.tier] + '"' : '') + '><img src="' + c.src + '" alt=""><b>' + c.name + '</b><small>' + (c.chest ? '<span style="color:' + TC[c.chest.tier] + '">' + TN[c.chest.tier] + '</span>' : c.carbon ? 'Carbon' : c.price ? 'Gỗ' : 'Mặc định') + ' · Cấp ' + (PF.cueLv(i) + 1) + '</small></button>'; }).join('');
    cpDone = cb; $('ovCuePick').hidden = false;
  }
  $('cpList').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; $('ovCuePick').hidden = true; if (cpDone) cpDone(+b.dataset.i); cpDone = null; };
  $('bCpClose').onclick = () => { $('ovCuePick').hidden = true; cpDone = null; };
  function myGroup() { let g = 0; D.GROUPS.forEach((x, i) => { if (PF.tier() >= x.minTier) g = i; }); return g; }
  function renderTabs() {
    const mg = myGroup();
    $('pTabs').innerHTML = D.GROUPS.map((g, i) => '<button class="ptab' + (i === PR.group ? ' on' : '') + '" role="tab" data-i="' + i + '"><b>' + g.title + '</b><span>' + g.ranks + (i === mg ? ' · hạng của bạn' : '') + '</span></button>').join('');
  }
  $('pTabs').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; PR.group = +b.dataset.i; renderTabs(); renderDrills(); };
  function renderDrills() {
    const g = D.GROUPS[PR.group];
    $('pgTitle').textContent = g.title; $('pgRanks').textContent = ' · ' + g.ranks;
    const done = g.drills.filter((d) => PF.isDrillDone(d.id)).length;
    $('pgDone').textContent = 'Đã xong ' + done + '/' + g.drills.length;
    $('pGrid').innerHTML = g.drills.map((d) => '<button class="dcard' + (PF.isDrillDone(d.id) ? ' done' : '') + '" data-id="' + d.id + '"><canvas width="240" height="130"></canvas><span class="dn">' + d.name + '</span><span class="dm">' + d.balls.length + ' bi' + (PF.isDrillDone(d.id) ? ' · ✓ Đã xong' : '') + '</span></button>').join('');
    [...$('pGrid').children].forEach((el) => D.preview(el.querySelector('canvas'), D.byId(el.dataset.id), G.TABLES[PR.table].felt, G.COL));
  }
  $('pGrid').onclick = (e) => { const b = e.target.closest('.dcard'); if (b) startDrill(D.byId(b.dataset.id)); };
  function openPractice() { PR.group = myGroup(); PR.cue = PF.cue(); cueSeg($('pCue'), () => PR.cue, (i) => { PR.cue = i; equip(i); }); renderTabs(); renderDrills(); show('sPractice'); }
  let curDrill = null;
  function startDrill(d) {
    curDrill = d;
    startGame({ kind: 'solo', mode: 'solo', me: 0, names: [PF.name(), d.name], cues: [PR.cue, PR.cue], cueLv: [PF.cueLv(PR.cue), PF.cueLv(PR.cue)], race: 99, table: PR.table, seed: (Math.random() * 1e9) | 0, firstBreaker: 0, aimAid: SET.aim, pathAid: SET.path, drill: d });
  }
  $('bPracFree').onclick = () => {
    curDrill = null;
    startGame({ kind: 'solo', mode: 'solo', me: 0, names: [PF.name(), 'Bàn tự do'], cues: [PR.cue, PR.cue], cueLv: [PF.cueLv(PR.cue), PF.cueLv(PR.cue)], race: 99, table: PR.table, seed: (Math.random() * 1e9) | 0, firstBreaker: 0, aimAid: SET.aim, pathAid: SET.path });
  };
  // đặt bi tự do: tự đặt bất kỳ bi nào (1 bi cũng được) ở bất cứ đâu trên bàn rồi tập
  const edSaved = () => { try { return JSON.parse(localStorage.getItem('bt-edit') || 'null'); } catch (e) { return null; } };
  $('bPracEdit').onclick = () => {
    curDrill = null;
    startGame({ kind: 'solo', mode: 'solo', me: 0, names: [PF.name(), 'Đặt bi tự do'], cues: [PR.cue, PR.cue], cueLv: [PF.cueLv(PR.cue), PF.cueLv(PR.cue)], race: 99, table: PR.table, seed: (Math.random() * 1e9) | 0, firstBreaker: 0, aimAid: SET.aim, pathAid: SET.path, edit: edSaved() || true });
  };
  $('edPal').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => '<button type="button" data-n="' + n + '" aria-label="Bi ' + n + '" style="background:' + (n === 9 ? 'linear-gradient(#f4f0e6 0 24%,#f0b400 24% 76%,#f4f0e6 76%)' : G.COL[n]) + '"><i>' + n + '</i></button>').join('');
  $('edPal').onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) G.editToggle(+b.dataset.n); };
  $('edClear').onclick = () => G.editClear();
  $('edGo').onclick = () => { const L = G.editPlay(); if (!L) { toast('CHƯA CÓ BI', 'Đặt ít nhất 1 bi lên bàn', 'var(--red)'); return; } try { localStorage.setItem('bt-edit', JSON.stringify(L)); } catch (e) {} toast('BẮT ĐẦU!', 'Vào hết bi theo thứ tự · phạm lỗi thì xếp lại thế bi', 'var(--sky)'); };
  $('bEdit').onclick = () => G.editAgain();
  G.hooks.edit = (on, list) => {
    $('edBar').hidden = !on; $('sGame').classList.toggle('editing', on);
    if (on) [...$('edPal').children].forEach((b) => b.classList.toggle('off', !list.includes(+b.dataset.n)));
    const custom = !!(G.S.drill && G.S.drill.custom); $('bEdit').hidden = on || !custom;
    if (!on) $('bReset').textContent = G.S.drill ? 'LÀM LẠI' : 'XẾP LẠI';
  };
  G.hooks.drillDone = (d) => {
    const first = PF.drillDone(d.id);
    $('drName').textContent = d.name;
    $('drNote').textContent = first ? 'Thưởng +30 xu cho lần đầu hoàn thành.' : 'Bạn đã làm lại bài này.';
    const g = D.GROUPS[d.group]; $('bDrNext').hidden = !g.drills[d.idx + 1] && !D.GROUPS[d.group + 1];
    $('ovDrill').hidden = false;
  };
  function nextDrill(d) { const g = D.GROUPS[d.group]; return g.drills[d.idx + 1] || (D.GROUPS[d.group + 1] && D.GROUPS[d.group + 1].drills[0]); }
  $('bDrRetry').onclick = () => { $('ovDrill').hidden = true; startDrill(curDrill); };
  $('bDrNext').onclick = () => { $('ovDrill').hidden = true; const n = nextDrill(curDrill); if (n) { PR.group = n.group; startDrill(n); } };
  $('bDrBack').onclick = () => { $('ovDrill').hidden = true; G.stop(); openPractice(); };

  // ---------- CHƠI CHUNG MÁY ----------
  const myName = () => PF.name();
  $('mHost').onclick = () => openRoom('host');
  $('mJoin').onclick = () => { $('joinErr').textContent = ''; $('joinStatus').textContent = ''; show('sJoin'); $('joinCode').focus(); };
  $('mLocal').onclick = () => { $('ln0').value = store('bt-ln0') || myName(); $('ln1').value = store('bt-ln1') || ''; L.cues = [PF.cue(), PF.cue()]; cueSeg($('lc0'), () => L.cues[0], (i) => { L.cues[0] = i; equip(i); }); cueSeg($('lc1'), () => L.cues[1], (i) => { L.cues[1] = i; }); show('sLocal'); };

  const L = { race: 5, table: 0, cues: [0, 0] };
  seg($('lRace'), RACES, () => RACES.indexOf(L.race), (i) => { L.race = RACES[i]; }, (r) => 'CHẠM ' + r);
  seg($('lTable'), G.TABLES, () => L.table, (i) => { L.table = i; }, tableHtml);
  $('bLocalStart').onclick = () => {
    const n0 = $('ln0').value.trim() || 'Người chơi 1', n1 = $('ln1').value.trim() || 'Người chơi 2';
    store('bt-ln0', $('ln0').value); store('bt-ln1', $('ln1').value);
    startGame({ kind: 'local', mode: 'local', me: 0, names: [n0, n1], cues: L.cues.slice(), cueLv: [PF.cueLv(L.cues[0]), PF.cueLv(L.cues[1])], race: L.race, table: L.table, seed: (Math.random() * 1e9) | 0, firstBreaker: Math.random() < 0.5 ? 0 : 1, aimAid: SET.aim, pathAid: SET.path });
  };

  // ---------- ONLINE (phòng riêng) ----------
  let link = null, role = null, peerOk = false, inGame = false, wantRematch = [false, false];
  const R = { race: 5, table: 0, myCue: 0, peerCue: 0, peerLv: 0, peerName: '', hostName: '', peerAv: 'red', bet: 0, peerCoins: 0 };
  const BETS = [0, 50000, 200000, 500000, -1];
  let betCustom = false;
  const syncRace = seg($('oRace'), RACES, () => RACES.indexOf(R.race), (i) => { R.race = RACES[i]; pushLobby(); }, (r) => 'CHẠM ' + r, () => role !== 'host');
  const syncTable = seg($('oTable'), G.TABLES, () => R.table, (i) => { R.table = i; pushLobby(); }, tableHtml, () => role !== 'host');
  const syncBet = seg($('oBet'), BETS, () => (betCustom ? 4 : Math.max(0, BETS.indexOf(R.bet))), (i) => { if (BETS[i] < 0) { betCustom = true; $('betIn').value = R.bet ? vn(R.bet) : ''; roomUI(); setTimeout(() => $('betIn').focus(), 30); return; } betCustom = false; R.bet = BETS[i]; pushLobby(); }, (b) => (b === 0 ? 'KHÔNG CƯỢC' : b < 0 ? 'TUỲ CHỈNH' : vn(b)), () => role !== 'host');
  $('betIn').addEventListener('input', () => { const d = $('betIn').value.replace(/\D/g, '').slice(0, 9); $('betIn').value = d ? vn(+d) : ''; });
  $('bBetSet').onclick = () => { const n = +$('betIn').value.replace(/\D/g, ''); if (!n || n < 1000) { $('betInfo').innerHTML = '<span class="bad">Mức cược tối thiểu 1.000 xu.</span>'; return; } R.bet = n; pushLobby(); };
  $('betIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bBetSet').click(); });
  const funds = () => { if (link) link.send({ t: 'funds', coins: PF.get().coins }); };
  function betOk() { return !R.bet || (PF.get().coins >= R.bet && R.peerCoins >= R.bet); }
  const buildRoomCue = () => cueSeg($('oCue'), () => R.myCue, (i) => { R.myCue = i; equip(i); if (link) link.send({ t: 'cue', cue: i, lv: PF.cueLv(i) }); });

  function roomUI() {
    const me = role === 'host' ? 0 : 1;
    const names = role === 'host' ? [myName(), R.peerName] : [R.hostName, myName()];
    $('rn0').textContent = names[0] || '—'; $('rn1').textContent = names[1] || 'Đang chờ…';
    const avs = role === 'host' ? [PF.avKey(), R.peerAv] : [R.peerAv, PF.avKey()];
    $('av0').src = 'assets/av-' + avs[0] + '.webp';
    $('av1').src = names[1] ? 'assets/av-' + avs[1] + '.webp' : 'assets/av-wait.webp';
    const frs = role === 'host' ? [PF.frame(), names[1] ? R.peerFr : ''] : [R.peerFr, PF.frame()]; applyFrame($('fw0'), frs[0]); applyFrame($('fw1'), frs[1]);
    $('rs0').textContent = me === 0 ? 'Bạn · chủ phòng' : 'Chủ phòng';
    $('rs1').textContent = names[1] ? (me === 1 ? 'Bạn' : peerOk ? 'Đã vào phòng' : 'Đang vào phòng…') : '';
    $('hostNote1').textContent = $('hostNote2').textContent = role === 'host' ? '' : '· chủ phòng chọn';
    syncRace(); syncTable(); syncBet();
    $('hostNote3').textContent = role === 'host' ? '' : '· chủ phòng chọn';
    $('betCus').hidden = !(role === 'host' && betCustom);
    const mine = PF.get().coins;
    $('betInfo').innerHTML = !R.bet ? 'Chơi giao hữu, không mất xu.'
      : 'Mỗi người đặt <b>' + vn(R.bet) + '</b> xu · người thắng nhận <b>' + vn(R.bet * 2) + '</b> xu.' +
        (mine < R.bet ? '<br><span class="bad">Bạn không đủ xu (đang có ' + vn(mine) + ').</span>' : '') +
        (names[1] && peerOk && R.peerCoins < R.bet ? '<br><span class="bad">' + (role === 'host' ? 'Bạn của bạn' : 'Chủ phòng') + ' không đủ xu.</span>' : '') +
        '<br>Rời trận giữa chừng sẽ mất tiền cược.';
    $('bRoomStart').hidden = role !== 'host';
    $('bRoomStart').disabled = !(role === 'host' && peerOk && betOk());
  }
  function pushLobby() { if (role === 'host' && link) link.send({ t: 'lobby', race: R.race, table: R.table, bet: R.bet, hostName: myName() }); roomUI(); }
  async function hello() { link.send({ t: 'hello', ver: VER, name: myName(), av: PF.avKey(), fr: PF.frame(), coins: PF.get().coins, cue: R.myCue, lv: PF.cueLv(R.myCue), uid: accUid || '', user: (AC.state.data || {}).username || '', act: !accLimited }); }

  function openRoom(r) {
    closeLink(); role = r; peerOk = false; inGame = false; R.peerName = ''; R.hostName = ''; wantRematch = [false, false]; R.bet = 0; betCustom = false; R.peerCoins = 0;
    R.myCue = PF.cue(); buildRoomCue();
    link = new BTNet.Link(); wire(link);
    $('roomStatus').textContent = '';
    if (r === 'host') { link.host(); $('roomCodeWrap').hidden = true; $('roomStatus').textContent = 'Đang tạo phòng… (máy chủ online 2.0)'; }
    roomUI(); show('sRoom');
  }
  $('bJoin').onclick = () => {
    const code = $('joinCode').value.trim().toUpperCase();
    if (!/^[A-Z2-9]{6}$/.test(code)) { $('joinErr').textContent = 'Mã phòng gồm 6 ký tự.'; return; }
    closeLink(); role = 'guest'; peerOk = false; inGame = false; R.hostName = ''; wantRematch = [false, false]; R.bet = 0; betCustom = false; R.peerCoins = 0;
    R.myCue = PF.cue(); buildRoomCue();
    link = new BTNet.Link(); wire(link);
    $('joinErr').textContent = ''; $('joinStatus').textContent = 'Đang kết nối tới phòng ' + code + '…';
    link.join(code);
    // không treo mãi: sau 15 giây chưa vào được thì báo lỗi
    const mine = link; clearTimeout(joinT); joinT = setTimeout(() => { if (link === mine && !peerOk && !inGame && role === 'guest') { closeLink(); $('joinStatus').textContent = ''; $('joinErr').textContent = 'Không vào được phòng ' + code + '. Chủ phòng có thể đã thoát hoặc mạng yếu, thử lại nhé.'; } }, 15000);
  };
  let joinT = 0;
  $('joinCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('bJoin').click(); });
  $('joinCode').addEventListener('input', () => { $('joinCode').value = $('joinCode').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
  $('bCopyRoom').onclick = async () => { await BT.copy(link.code); $('bCopyRoom').textContent = 'ĐÃ CHÉP'; setTimeout(() => ($('bCopyRoom').textContent = 'SAO CHÉP'), 1500); };
  $('roomBack').onclick = () => { if (link) link.send({ t: 'leave' }); closeLink(); show('sFriend'); };
  $('bRoomStart').onclick = () => { if (role === 'host' && peerOk) hostStart(); };

  function wire(l) {
    l.on('ready', (code) => { $('roomCode').textContent = code; $('roomCodeWrap').hidden = false; $('roomStatus').textContent = ''; });
    l.on('open', () => {
      $('netDot').classList.remove('bad');
      if (role === 'guest' && !inGame) { $('joinStatus').textContent = 'Đã kết nối, đang vào phòng…'; }
      hello();
      if (inGame) { $('ovNet').hidden = true; G.setPaused(false); }
    });
    l.on('error', (msg) => {
      if (role === 'guest' && !inGame) { $('joinStatus').textContent = ''; $('joinErr').textContent = msg; if (!$('sJoin').hidden) return; show('sJoin'); }
      else $('roomStatus').textContent = msg;
    });
    l.on('close', () => {
      peerOk = false; $('netDot').classList.add('bad');
      if (inGame) { G.setPaused(true); $('netTxt').textContent = role === 'host' ? 'Đối thủ mất kết nối. Đang chờ vào lại bằng mã phòng ' + link.code + '…' : 'Mất kết nối với chủ phòng.'; $('bReconnect').hidden = role !== 'guest'; $('ovNet').hidden = false; }
      else if (role === 'host') { R.peerName = ''; roomUI(); $('roomStatus').textContent = 'Bạn của bạn đã rời phòng. Mã phòng vẫn dùng được.'; }
      else { $('joinErr').textContent = 'Mất kết nối với phòng.'; show('sJoin'); }
    });
    l.on('msg', onMsg);
  }
  async function onMsg(m) {
    if (!m || !m.t) return;
    switch (m.t) {
      case 'hello': {
        if (m.ver !== VER) { link.send({ t: 'reject', why: 'Hai máy đang dùng hai phiên bản game khác nhau (' + VER + ' và ' + m.ver + ').' }); return; }
        if (!m.act) {
          link.send({ t: 'reject', why: 'Tài khoản của bạn chưa được kích hoạt nên chưa chơi online được.' });
          if (role === 'host') { $('roomStatus').textContent = 'Có tài khoản chưa kích hoạt vừa vào phòng và đã bị từ chối.'; }
          return;
        }
        peerOk = true; R.peerCue = m.cue; R.peerAv = PF.isAv(m.av) ? m.av : 'red'; R.peerFr = PF.FRAMES.some((x) => x.k === m.fr) ? m.fr : ''; R.peerCue = (m.cue >= 0 && m.cue < G.CUES.length) ? m.cue : 0; R.peerLv = Math.max(0, Math.min(7, m.lv | 0)); R.peerCoins = Math.max(0, +m.coins || 0);
        if (role === 'host') {
          R.peerName = m.name; pushLobby();
          $('roomStatus').textContent = 'Bạn của bạn đã vào. Bấm Bắt đầu khi sẵn sàng.';
          if (inGame && lastCfg) link.send({ t: 'resume', cfg: lastCfg, snap: G.getSnapshot() });
        } else {
          R.hostName = m.name;
          if (!inGame) { roomUI(); show('sRoom'); $('roomStatus').textContent = 'Đã vào phòng. Chờ chủ phòng bắt đầu…'; $('roomCodeWrap').hidden = true; }
        }
        break;
      }
      case 'reject': {
        const why = m.why; closeLink();
        if (role === 'guest') { $('joinErr').textContent = why; $('joinStatus').textContent = ''; show('sJoin'); }
        else { show('sFriend'); $('menuMsg').textContent = why; }
        break;
      }
      case 'lobby': R.race = m.race; R.table = m.table; R.bet = Math.max(0, Math.floor(+m.bet || 0)); R.hostName = m.hostName; roomUI(); funds(); break;
      case 'funds': R.peerCoins = Math.max(0, +m.coins || 0); roomUI(); break;
      case 'ping': link && link.send({ t: 'pong', ts: m.ts }); break;
      case 'pong': pingMs = Math.round(performance.now() - m.ts); break;
      case 'cue': R.peerCue = (m.cue >= 0 && m.cue < G.CUES.length) ? m.cue : 0; R.peerLv = Math.max(0, Math.min(7, m.lv | 0)); break;
      case 'start': if (m.cfg.bet && PF.get().coins < m.cfg.bet) { link.send({ t: 'nofunds' }); show('sRoom'); roomUI(); $('roomStatus').textContent = 'Bạn không đủ xu để vào trận cược ' + vn(m.cfg.bet) + '.'; break; } startGame({ ...m.cfg, kind: 'friend', me: role === 'host' ? 0 : 1 }); break;
      case 'nofunds': G.stop(); inGame = false; $('ovWin').hidden = true; if (PF.betHeld()) { PF.get().coins += PF.betHeld(); PF.get().betHeld = 0; PF.save(); } R.peerCoins = 0; roomUI(); show('sRoom'); $('roomStatus').textContent = 'Bạn của bạn không đủ xu cho mức cược này. Đã hoàn lại tiền cược.'; break;
      case 'resume': inGame = true; lastCfg = m.cfg; G.resume({ ...m.cfg, me: 1 }, m.snap); setupGameUI(); show('sGame'); $('ovNet').hidden = true; break;
      case 'rematch': wantRematch[role === 'host' ? 1 : 0] = true; $('winNote').textContent = 'Đối thủ muốn đấu lại.'; if (role === 'host' && wantRematch[0]) hostStart(); break;
      case 'leave': if (inGame) { G.setPaused(true); const pot = PF.betHeld() && !G.S.over ? PF.settleBet(true) : 0; $('netTxt').textContent = 'Đối thủ đã rời trận.' + (pot > 0 ? ' Bạn nhận ' + vn(pot * 2) + ' xu tiền cược.' : ''); $('bReconnect').hidden = true; $('ovWin').hidden = true; $('ovNet').hidden = false; } else if (role === 'host') { R.peerName = ''; peerOk = false; roomUI(); } break;
      default: G.onMessage(m);
    }
  }
  function hostStart() {
    wantRematch = [false, false];
    if (!betOk()) { show('sRoom'); roomUI(); $('roomStatus').textContent = 'Một trong hai người không đủ xu cho mức cược.'; return; }
    const cfg = { mode: 'online', bet: R.bet, names: [myName(), R.peerName || 'Bạn'], cues: [R.myCue, R.peerCue], cueLv: [PF.cueLv(R.myCue), R.peerLv], race: R.race, table: R.table, seed: (Math.random() * 1e9) | 0, firstBreaker: Math.random() < 0.5 ? 0 : 1, aimAid: SET.aim, pathAid: SET.path };
    link.send({ t: 'start', cfg });
    startGame({ ...cfg, kind: 'friend', me: 0 });
  }
  function closeLink() { if (link) link.close(); link = null; peerOk = false; inGame = false; }
  $('bReconnect').onclick = () => { $('netTxt').textContent = 'Đang kết nối lại…'; link && link.reconnect(); };
  $('bNetMenu').onclick = () => { if (link) link.send({ t: 'leave' }); closeLink(); G.stop(); $('ovNet').hidden = true; $('ovWin').hidden = true; show('sLobby'); };

  // ---------- TRẬN ĐẤU ----------
  let lastCfg = null, curKind = 'quick';
  function setupGameUI() {
    const online = G.S.mode === 'online';
    $('bReset').hidden = !(G.S.mode === 'local' || G.S.mode === 'solo'); $('netDot').hidden = !online;
    $('bug').classList.toggle('solo', G.S.mode === 'solo'); // luyện tập: chỉ hiện tên bài tập / chế độ
    $('bReset').textContent = G.S.drill ? 'LÀM LẠI' : 'XẾP LẠI';
    if (!G.S.edit) { $('edBar').hidden = true; $('sGame').classList.remove('editing'); $('bEdit').hidden = true; }
    $('oAim').checked = G.S.aimAid;
  }
  function startGame(cfg) {
    lastCfg = cfg; curKind = cfg.kind || (cfg.mode === 'online' ? 'friend' : cfg.mode);
    inGame = cfg.mode === 'online';
    $('ovWin').hidden = true; $('ovNet').hidden = true; $('ovLevel').hidden = true; $('ovDrill').hidden = true; $('winNote').textContent = ''; confetti(false); rain(false);
    if (cfg.mode === 'online' && cfg.bet) { if (PF.betHeld()) PF.settleBet(false); PF.stake(cfg.bet); }
    $('betTag').hidden = !(cfg.mode === 'online' && cfg.bet); $('betTag').textContent = cfg.bet ? 'CƯỢC ' + vn(cfg.bet) : '';
    $('shotClock').hidden = cfg.mode === 'solo';
    show('sGame'); G.start(cfg); setupGameUI();
    const br = cfg.names[cfg.firstBreaker] || 'Bạn';
    if (cfg.edit) toast('ĐẶT BI TỰ DO', 'Đặt bi ở đâu cũng được rồi bấm Bắt đầu đánh', 'var(--sky)');
    else if (cfg.drill) toast(cfg.drill.name.toUpperCase(), 'Vào hết bi theo thứ tự', 'var(--sky)');
    else toast(br.toUpperCase() + ' PHÁ BI', cfg.mode === 'solo' ? 'Luyện tập' : 'Chạm ' + cfg.race, 'var(--sky)');
  }
  // qua máy chủ: gửi hướng ngắm thưa hơn (10 lần/giây) nhưng luôn gửi giá trị cuối cùng
  let aimLast = 0, aimTimer = 0, aimPend = null; const AIMMS = 220;
  G.hooks.send = (m) => {
    if (!link) return;
    if (m && m.t === 'aim' && link.relay) {
      aimPend = m; const now = performance.now();
      const AW = link.direct ? 33 : AIMMS; if (now - aimLast >= AW) { aimLast = now; link.send(aimPend); aimPend = null; clearTimeout(aimTimer); }
      else if (!aimTimer) aimTimer = setTimeout(() => { aimTimer = 0; if (aimPend && link) { aimLast = performance.now(); link.send(aimPend); aimPend = null; } }, AW - (now - aimLast));
      return;
    }
    if (m && m.t === 'shot' && aimPend) { clearTimeout(aimTimer); aimTimer = 0; link.send(aimPend); aimPend = null; }
    link.send(m);
  };
  G.hooks.toast = toast;
  G.hooks.clock = (t, max, turn) => {
    const el = $('shotClock'); if (!el) return;
    const k = Math.max(0, Math.min(1, t / max)), st = t <= 5 ? 'crit' : t <= 10 ? 'warn' : '';
    el.hidden = false; el.className = 'shotclock ' + (turn === 1 ? 'p2 ' : '') + st;
    el.querySelector('b').textContent = Math.ceil(t); $('scRing').style.strokeDashoffset = (97.4 * (1 - k)).toFixed(1);
    [$('p1'), $('p2')].forEach((p, i) => { const bar = p.querySelector('.tbar'); bar.style.width = i === turn ? k * 100 + '%' : '0'; bar.className = 'tbar ' + st; });
  };
  let powK = 0, powRaf = 0;
  G.hooks.power = (p) => { if (powRaf && p > 0) { cancelAnimationFrame(powRaf); powRaf = 0; } paintPow(p); };
  function paintPow(p) { const k = Math.max(0, Math.min(1, p)); powK = k; $('pwf').style.height = k * 88 + '%'; $('pwCue').style.transform = 'translate(-50%,' + k * 88 + '%)'; $('pwHand').style.top = 12 + k * 76 + '%'; $('pwv').textContent = k > 0.005 ? Math.round(k * 100) + '%' : 'LỰC'; }
  // thả tay: thanh lực trượt mượt về vị trí cũ ngay lập tức
  function powBack() { cancelAnimationFrame(powRaf); const k0 = powK, t0 = performance.now(), D = 260; if (k0 <= 0) return; const go = (t) => { const x = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - x, 3); paintPow(k0 * (1 - e)); powRaf = x < 1 && !pwDrag ? requestAnimationFrame(go) : 0; }; powRaf = requestAnimationFrame(go); }
  G.hooks.powBack = () => { if (!pwDrag) powBack(); };
  G.hooks.spin = (sp) => { $('sd').style.left = 50 + sp[0] * 37.5 + '%'; $('sd').style.top = 50 + sp[1] * 37.5 + '%'; $('spinBigDot').style.left = 50 + sp[0] * 40 + '%'; $('spinBigDot').style.top = 50 + sp[1] * 40 + '%'; };
  G.hooks.rackWon = () => { PF.soloRack(); };
  // ống bi đã rơi: thứ tự theo lúc vào lỗ, có cả bi cái khi rơi lỗ
  let trayShown = [];
  function trayBall(n) {
    const d = document.createElement('div'); d.className = 'tball' + (n === 0 ? ' cue' : ''); d.dataset.n = n;
    if (n === 9) d.style.background = 'linear-gradient(#f4f0e6 0 24%,#f0b400 24% 76%,#f4f0e6 76%)';
    else if (n) d.style.background = G.COL[n];
    if (n) d.innerHTML = '<i>' + n + '</i>';
    return d;
  }
  G.hooks.tray = (S) => {
    const want = S.potLog.filter((n) => n === 0 || S.balls.some((b) => b.n === n && b.in));
    S.balls.forEach((b) => { if (b.n && b.in && !want.includes(b.n)) want.push(b.n); });
    const box = $('trayBalls');
    // bi rời ống (bi cái quay lại bàn, bi 9 được đặt lại)
    [...box.children].forEach((el) => { if (!want.includes(+el.dataset.n) && !el.classList.contains('leave')) { el.classList.add('leave'); setTimeout(() => el.remove(), 400); } });
    if (!want.length) { box.innerHTML = ''; trayShown = []; return; }
    want.forEach((n) => { if (!trayShown.includes(n) || !box.querySelector('[data-n="' + n + '"]:not(.leave)')) { const el = trayBall(n); el.classList.add('drop'); box.appendChild(el); } });
    trayShown = want.slice();
  };
  G.hooks.hud = (S, low) => {
    G.hooks.tray(S);
    $('n1').textContent = S.names[0]; $('n2').textContent = S.names[1];
    $('s1').textContent = S.score[0]; $('s2').textContent = S.score[1]; $('raceV').textContent = S.mode === 'solo' ? '∞' : S.race;
    $('p1').classList.toggle('on', S.turn === 0); $('p2').classList.toggle('on', S.turn === 1);
    $('s1').style.background = S.turn === 0 ? 'var(--blue)' : '#3a4556'; $('s2').style.background = S.turn === 1 ? 'var(--red)' : '#3a4556';
    $('tracker').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
      const b = S.balls.find((x) => x.n === n), out = !b || b.in;
      const bg = n === 9 ? 'background-color:#f4f0e6;background-image:radial-gradient(circle at 34% 28%,rgba(255,255,255,.9) 0 7%,rgba(255,255,255,0) 26%),radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.5) 100%),linear-gradient(transparent 26%,#f0b400 26% 74%,transparent 74%)' : 'background-color:' + G.COL[n];
      return '<div class="tb' + (out ? ' out' : '') + (n === low ? ' tg' : '') + '" style="' + bg + '"><i>' + n + '</i></div>';
    }).join('');
  };
  G.hooks.matchOver = (w) => {
    const S = G.S;
    const iWon = S.mode === 'local' ? true : w === S.me;
    const before = { pct: PF.pct(), rank: PF.rank() };
    let reward = null;
    if (curKind === 'quick' || curKind === 'ranked') reward = PF.finishMatch(curKind, iWon);
    else if (curKind === 'tour') { reward = PF.finishMatch('tour', iWon); reward.tour = PF.tourResult(iWon); }
    else if (curKind === 'friend') { reward = PF.finishMatch('friend', iWon); if (lastCfg && lastCfg.bet && PF.betHeld()) reward.bet = PF.settleBet(iWon); setTimeout(funds, 300); }
    showWin(w, iWon, reward, before);
  };
  let countRaf = 0;
  function confetti(on) {
    const el = $('confetti'); el.innerHTML = '';
    if (!on) return;
    const colors = ['#f6c64a', '#7fb2ff', '#e23b3b', '#5fe08f', '#ffffff', '#f0b400'];
    for (let i = 0; i < 34; i++) {
      const d = document.createElement('div'); d.className = 'cf';
      d.style.left = ((i * 37) % 100) + '%'; d.style.background = colors[i % colors.length];
      d.style.width = (6 + (i % 3) * 3) + 'px';
      d.style.animationDuration = (3.2 + ((i * 7) % 10) / 4) + 's';
      d.style.animationDelay = -((i * 13) % 40) / 10 + 's';
      el.appendChild(d);
    }
  }
  // màn thua: mây đen trôi, mưa rơi chậm, thỉnh thoảng sấm chớp
  let rainRaf = 0;
  function rain(on) {
    cancelAnimationFrame(rainRaf);
    const cv = $('rainCv'), g = cv.getContext('2d');
    if (!on || !SET.fx) { cv.width = cv.width; return; }
    const k = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k);
    const W = cv.width, H = cv.height, drops = [], splash = [];
    for (let i = 0; i < 150; i++) drops.push({ x: Math.random() * W, y: Math.random() * H, v: Math.random() });
    // mây: nhiều cụm tròn mờ, dựng sẵn thành ảnh để vẽ nhanh
    const clouds = [];
    for (let i = 0; i < 7; i++) {
      const cw = (360 + Math.random() * 260) * k, ch = (150 + Math.random() * 70) * k, c = document.createElement('canvas'); c.width = cw; c.height = ch;
      const cg = c.getContext('2d');
      for (let j = 0; j < 16; j++) {
        const x = cw * (0.12 + Math.random() * 0.76), y = ch * (0.35 + Math.random() * 0.4), r = ch * (0.22 + Math.random() * 0.26);
        const gr = cg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(18,20,26,.85)'); gr.addColorStop(1, 'rgba(18,20,26,0)');
        cg.fillStyle = gr; cg.beginPath(); cg.arc(x, y, r, 0, 6.29); cg.fill();
      }
      clouds.push({ img: c, x: (i / 7) * W * 1.3 - cw * 0.4, y: -ch * (0.25 + Math.random() * 0.25), v: (0.12 + Math.random() * 0.18) * k });
    }
    let flash = 0, bolt = null, nextBolt = performance.now() + 1800 + Math.random() * 2500;
    function makeBolt() {
      const pts = []; let x = W * (0.15 + Math.random() * 0.7), y = H * 0.06;
      pts.push([x, y]);
      while (y < H * (0.55 + Math.random() * 0.25)) { x += (Math.random() * 2 - 1) * 34 * k; y += (18 + Math.random() * 26) * k; pts.push([x, y]); }
      const br = [], bi = 2 + Math.floor(Math.random() * (pts.length - 3));
      let bx = pts[bi][0], by = pts[bi][1]; br.push([bx, by]);
      for (let i = 0; i < 4; i++) { bx += (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 20) * k; by += (14 + Math.random() * 18) * k; br.push([bx, by]); }
      return { pts, br, life: 1 };
    }
    const line = (pts, w, col) => { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); };
    const step = (now) => {
      if ($('ovWin').hidden) { g.clearRect(0, 0, W, H); return; }
      g.clearRect(0, 0, W, H);
      // sấm chớp
      if (now > nextBolt) { bolt = makeBolt(); flash = 1; nextBolt = now + 3500 + Math.random() * 4500; if (Math.random() < 0.35) setTimeout(() => { flash = Math.max(flash, 0.6); }, 160); }
      if (flash > 0) { g.fillStyle = 'rgba(215,225,255,' + (flash * 0.28).toFixed(3) + ')'; g.fillRect(0, 0, W, H); flash = Math.max(0, flash - 0.06); }
      // mây đen trôi chậm, sáng lên khi chớp
      for (const c of clouds) {
        c.x += c.v; if (c.x > W) c.x = -c.img.width;
        g.globalAlpha = 0.95; g.drawImage(c.img, c.x, c.y);
        if (flash > 0) { g.globalAlpha = flash * 0.35; g.filter = 'brightness(3)'; g.drawImage(c.img, c.x, c.y); g.filter = 'none'; }
      }
      g.globalAlpha = 1;
      // tia sét
      if (bolt) {
        const a = bolt.life;
        g.lineCap = 'round'; g.lineJoin = 'round';
        line(bolt.pts, 9 * k, 'rgba(160,185,255,' + (a * 0.25).toFixed(3) + ')');
        line(bolt.pts, 2.6 * k, 'rgba(240,245,255,' + a.toFixed(3) + ')');
        line(bolt.br, 1.6 * k, 'rgba(225,235,255,' + (a * 0.8).toFixed(3) + ')');
        bolt.life -= 0.045; if (bolt.life <= 0) bolt = null;
      }
      // mưa
      g.lineWidth = 1.2 * k; g.strokeStyle = 'rgba(170,195,225,.5)';
      for (const p of drops) {
        p.y += (4.2 + p.v * 2.8) * k; p.x += 1.1 * k;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - 2 * k, p.y - (13 + p.v * 9) * k); g.stroke();
        if (p.y > H) { splash.push({ x: p.x, y: H - 2, l: 1 }); p.y = -20 * k; p.x = Math.random() * W; }
      }
      for (let i = splash.length - 1; i >= 0; i--) {
        const sp = splash[i]; sp.l -= 0.05; if (sp.l <= 0) { splash.splice(i, 1); continue; }
        g.strokeStyle = 'rgba(190,210,235,' + (sp.l * 0.6).toFixed(2) + ')'; g.lineWidth = 1.2 * k; g.beginPath(); g.ellipse(sp.x, sp.y, (1 - sp.l) * 11 * k, (1 - sp.l) * 3 * k, 0, 0, 6.29); g.stroke();
      }
      rainRaf = requestAnimationFrame(step);
    };
    rainRaf = requestAnimationFrame(step);
  }
  function showWin(w, iWon, reward, before) {
    G.unlockMouse();
    const S = G.S;
    $('resBg').style.backgroundImage = 'url(' + G.TABLES[S.table].src + ')';
    $('winLogo').hidden = !iWon; $('loseHead').hidden = iWon;
    $('loseTitle').textContent = S.names[w].toUpperCase() + ' THẮNG VÁN NÀY';
    confetti(iWon); rain(!iWon);
    $('rbN0').textContent = S.names[0]; $('rbN1').textContent = S.names[1];
    $('rbS0').textContent = S.score[0]; $('rbS1').textContent = S.score[1]; $('rbR').textContent = S.race;
    $('rbP0').classList.toggle('win', w === 0); $('rbP1').classList.toggle('win', w === 1);
    const winCol = iWon ? 'var(--blue)' : 'var(--red)';
    $('rbS0').style.background = w === 0 ? winCol : '#3a4556'; $('rbS1').style.background = w === 1 ? winCol : '#3a4556';
    $('winNote').textContent = '';
    const rw = $('winReward');
    rw.hidden = !reward;
    if (reward) {
      $('rtCoin').hidden = false; $('rtBet').hidden = !reward.bet; if (reward.bet) { $('rwBet').textContent = reward.bet > 0 ? '+' + vn(reward.bet * 2) : '−' + vn(-reward.bet); $('rwBet').className = reward.bet > 0 ? 'up' : 'down'; }
      $('rtPts').hidden = !reward.ranked; $('rtRank').hidden = !reward.ranked;
      const d = reward.rankDelta || 0;
      $('rwRankDelta').className = d >= 0 ? 'up' : 'down';
      if (reward.ranked) {
        $('rwRankTxt').textContent = reward.promoted ? 'HẠNG ' + reward.oldRank + ' → ' + reward.newRank
          : reward.demoted ? 'TỤT XUỐNG HẠNG ' + reward.newRank
          : 'HẠNG ' + PF.rank() + ' · ' + PF.pct() + '/100 LÊN ' + PF.nextName();
        $('rwGain').classList.toggle('loss', d < 0);
      }
      if (reward.shielded) $('winNote').textContent = 'Khiên bảo vệ đã giữ hạng cho bạn (còn ' + (reward.shieldLeft || 0) + ' khiên).';
      else if (reward.demoted) $('winNote').textContent = 'Bị tụt xuống hạng ' + reward.newRank + '. Cố lên!';
      const from = before.pct, to = reward.promoted ? 100 : reward.demoted ? PF.pct() : PF.pct();
      cancelAnimationFrame(countRaf); const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
        $('rwCoinV').textContent = '+' + Math.round(reward.coins * e);
        $('rwRankDelta').textContent = (d >= 0 ? '+' : '−') + Math.round(Math.abs(d) * e);
        if (reward.ranked) {
          if (d >= 0) { $('rwBase').style.width = from + '%'; $('rwGain').style.left = from + '%'; $('rwGain').style.width = (to - from) * e + '%'; $('rwNow').textContent = Math.round(from + (to - from) * e); }
          else { const cur = from - (from - to) * e; $('rwBase').style.width = cur + '%'; $('rwGain').style.left = cur + '%'; $('rwGain').style.width = (from - cur) + '%'; $('rwNow').textContent = Math.round(cur); }
        }
        if (p < 1) countRaf = requestAnimationFrame(step);
      };
      countRaf = requestAnimationFrame(step);
    }
    const tr = reward && reward.tour;
    $('bAgain').textContent = tr ? (tr.next ? 'VÀO ' + tr.nextName : 'VỀ GIẢI ĐẤU') : 'ĐẤU LẠI';
    $('bWinMenu').textContent = tr ? 'VỀ SẢNH' : 'VỀ SẢNH';
    if (tr) $('winNote').textContent = tr.out ? 'Bị loại ở ' + tr.roundName + ' ' + tr.tour.name + '. Đăng ký lại để thử sức lần nữa!' : tr.next ? 'Thắng ' + tr.roundName + '! Vào ' + tr.nextName + '.' : '';
    $('ovWin').hidden = false; $('bAgain').focus();
    if (tr && tr.champion) setTimeout(() => showChamp(tr), 1600);
    if (reward && reward.promoted) {
      setTimeout(() => {
        $('lvlBg').style.backgroundImage = 'url(' + G.TABLES[S.table].src + ')';
        $('lvlOld').textContent = reward.oldRank; $('lvlNew').textContent = reward.newRank;
        const ov = $('ovLevel'); ov.hidden = true; void ov.offsetWidth; ov.hidden = false;
      }, 1900);
    }
  }
  $('bLevelOk').onclick = () => { $('ovLevel').hidden = true; };
  $('bAgain').onclick = () => {
    const mode = G.S.mode;
    if (curKind === 'tour') { $('ovWin').hidden = true; G.stop(); if (PF.run()) startTourMatch(); else openTour(); return; }
    if (mode === 'ai') { $('ovWin').hidden = true; startMatch(curKind); return; }
    if (mode === 'solo' || mode === 'local') { startGame({ ...lastCfg, seed: (Math.random() * 1e9) | 0, firstBreaker: 1 - lastCfg.firstBreaker }); return; }
    wantRematch[role === 'host' ? 0 : 1] = true; link.send({ t: 'rematch' });
    $('winNote').textContent = 'Đang chờ đối thủ đồng ý đấu lại…';
    if (role === 'host' && wantRematch[1]) hostStart();
  };
  $('bWinMenu').onclick = () => { if (G.S.mode === 'online' && link) { link.send({ t: 'leave' }); closeLink(); } G.stop(); $('ovWin').hidden = true; $('ovLevel').hidden = true; show('sLobby'); };
  $('bLeave').onclick = () => { G.unlockMouse(); $('leaveTxt').textContent = G.S.mode === 'online' ? 'Bạn sẽ rời trận và đối thủ được báo.' : curKind === 'tour' ? 'Rời trận giải đấu sẽ bị xử thua và bị loại khỏi giải.' : 'Trận đấu hiện tại sẽ kết thúc.'; $('ovLeave').hidden = false; };
  $('bLeaveNo').onclick = () => { $('ovLeave').hidden = true; };
  $('bLeaveYes').onclick = () => { $('ovLeave').hidden = true; const solo = G.S.mode === 'solo'; if (curKind === 'tour' && PF.run() && !G.S.over) { PF.finishMatch('tour', false); PF.tourResult(false); G.stop(); openTour(); toastMini('Bạn đã bị loại vì rời trận'); return; } if (G.S.mode === 'online' && link) { link.send({ t: 'leave' }); closeLink(); } G.stop(); if (solo) openPractice(); else show('sLobby'); };
  $('bReset').onclick = () => G.restartRack();
  $('oAim').onchange = () => { SET.aim = SET.path = $('oAim').checked; store('bt-aim', SET.aim ? '1' : '0'); store('bt-path', SET.path ? '1' : '0'); G.S.aimAid = SET.aim; G.S.pathAid = SET.path; };
  // ---- 2.0: nút điểm đánh mở bảng chọn lớn ----
  const spinBtn = $('spin'), spinBig = $('spinBig');
  function spinAt(e) {
    const r = spinBig.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
    const d = Math.hypot(x, y); if (d > 0.8) { x *= 0.8 / d; y *= 0.8 / d; }
    if (!G.canControl()) return; let sp = [x / 0.8, y / 0.8]; if (Math.hypot(sp[0], sp[1]) < 0.08) sp = [0, 0]; G.setSpin(sp); G.hooks.spin(sp);
  }
  spinBtn.onclick = () => { if (!G.canControl()) return; $('ovSpin').hidden = !$('ovSpin').hidden; G.fit(); };
  spinBig.addEventListener('pointerdown', (e) => { spinBig.setPointerCapture(e.pointerId); spinAt(e); spinBig.onpointermove = spinAt; });
  let spinT = 0; // chọn xong (nhấc tay) thì tự đóng
  spinBig.addEventListener('pointerup', () => { spinBig.onpointermove = null; clearTimeout(spinT); spinT = setTimeout(() => { $('ovSpin').hidden = true; }, 380); });
  spinBig.addEventListener('pointerdown', () => clearTimeout(spinT));
  document.addEventListener('pointerdown', (e) => { const o = $('ovSpin'); if (!o.hidden && !o.contains(e.target) && !spinBtn.contains(e.target)) o.hidden = true; }, true);
  spinBig.addEventListener('dblclick', () => { if (G.canControl()) { G.setSpin([0, 0]); G.hooks.spin([0, 0]); } });
  $('bSpinOk').onclick = () => { $('ovSpin').hidden = true; };
  // ---- thanh lực dọc: đặt tay lên cây cơ, kéo xuống lấy lực, thả để đánh ----
  const pwBar = $('pwBar'); let pwDrag = null;
  pwBar.addEventListener('pointerdown', (e) => {
    if (!G.powerStart()) return; e.preventDefault(); $('ovSpin').hidden = true;
    pwBar.setPointerCapture(e.pointerId); const r = pwBar.getBoundingClientRect(); pwDrag = { y0: e.clientY, h: r.height * 0.8 }; pwBar.classList.add('on');
  });
  pwBar.addEventListener('pointermove', (e) => { if (!pwDrag) return; G.powerSet((e.clientY - pwDrag.y0) / pwDrag.h); });
  const pwUp = () => { if (!pwDrag) return; pwDrag = null; pwBar.classList.remove('on'); G.powerEnd(); powBack(); };
  pwBar.addEventListener('pointerup', pwUp); pwBar.addEventListener('pointercancel', pwUp);
  // ---- con lăn chỉnh nhỏ: vuốt lên/xuống hoặc lăn chuột ----
  const fine = $('fine'), fineRl = $('fineRl'); let fnDrag = null, fnOff = 0;
  const fineMove = (dy) => { fnOff += dy; fineRl.style.backgroundPosition = '0 ' + fnOff + 'px'; G.aimNudge(-dy * 0.0011); };
  fine.addEventListener('pointerdown', (e) => { fine.setPointerCapture(e.pointerId); fnDrag = e.clientY; fine.classList.add('on'); });
  fine.addEventListener('pointermove', (e) => { if (fnDrag == null) return; const dy = e.clientY - fnDrag; fnDrag = e.clientY; if (dy) fineMove(dy); });
  const fnUp = () => { fnDrag = null; fine.classList.remove('on'); };
  fine.addEventListener('pointerup', fnUp); fine.addEventListener('pointercancel', fnUp);
  fine.addEventListener('wheel', (e) => { e.preventDefault(); fineMove(Math.sign(e.deltaY) * 6); }, { passive: false });
  // FPS & ping
  let pingMs = 0;
  setInterval(() => { if (G.S.mode === 'online' && link && inGame) link.send({ t: 'ping', ts: performance.now() }); }, 2000);
  setInterval(() => {
    const el = $('perf'); el.hidden = !SET.perf || $('sGame').hidden; if (el.hidden) return;
    const f = G.S.fps || 0, on = G.S.mode === 'online';
    el.textContent = f + ' FPS' + (on ? ' · ' + (pingMs ? pingMs + ' ms' : '— ms') : '');
    el.className = 'perf' + (f < 30 || (on && pingMs > 200) ? ' bad' : f < 50 || (on && pingMs > 100) ? ' mid' : '');
  }, 500);
  // gợi ý khoá chuột
  G.hooks.lock = () => { $('lockTip').hidden = true; };

  // nhãn "đối thủ đang ngắm"
  setInterval(() => {
    const S = G.S;

  }, 200);

  // 2.0: nhận biết màn cảm ứng + tuỳ chọn điều khiển
  const isTouch = () => matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches);
  G.S.touch = isTouch(); document.body.classList.toggle('touch', G.S.touch);
  function uiScale() { // một tỉ lệ chung cho mọi màn menu: thiết kế gốc 1366x768, tự phóng to/thu nhỏ theo màn hình
    const W = innerWidth, H = innerHeight; if (!W || !H) return;
    let z = Math.min(W / 1366, H / 768); if (G.S.touch && W < 1100) z *= 1.18;
    z = Math.max(0.42, Math.min(z, W / 1180, 2.4));
    document.documentElement.style.setProperty('--z', z.toFixed(4));
  }
  // iPhone: sau khi bàn phím đóng (nhập thẻ, mật khẩu…) trang hay bị lệch/khuyết -> kéo về đúng chỗ và đo lại
  function relayout() { if (G.S.touch && (scrollX || scrollY)) scrollTo(0, 0); uiScale(); if (!$('sGame').hidden) G.fit(); }
  if (G.S.touch) {
    addEventListener('focusout', () => { setTimeout(relayout, 60); setTimeout(relayout, 400); });
    addEventListener('scroll', () => { if (scrollX || scrollY) { const a = document.activeElement; if (!a || !/INPUT|TEXTAREA/.test(a.tagName)) scrollTo(0, 0); } }, { passive: true });
    // không cho phóng to/thu nhỏ màn hình bằng 2 ngón hoặc chạm 2 lần
    ['gesturestart', 'gesturechange'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
    document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  }
  uiScale(); addEventListener('resize', uiScale); addEventListener('orientationchange', () => setTimeout(uiScale, 120)); if (window.visualViewport) visualViewport.addEventListener('resize', () => { uiScale(); clearTimeout(relayout.t); relayout.t = setTimeout(relayout, 250); });
  G.S.powSide = store('bt-powside') === 'right' ? 'right' : 'left';
  G.S.fineSpd = [0.4, 1, 2.4][+(store('bt-finespd') || 1)] || 1;
  G.init($('cv'));
  boot();
})();
