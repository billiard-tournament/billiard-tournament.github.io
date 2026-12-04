// Tài khoản bản 2.0 (Firebase): tên đăng nhập + mật khẩu, thẻ kích hoạt dùng 1 lần, tối đa 2 máy, chơi offline 7 ngày.
// © Nguyen Khang MEDIA
(function () {
  'use strict';
  const DOMAIN = '@players.billiard.game';           // tên đăng nhập được đổi thành email nội bộ cho Firebase
  const MAX_DEV = 2, OFFLINE_DAYS = 7, DAY = 86400000;
  const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';     // không có 0/O, 1/I/L
  let FB = null, app = null, auth = null, db = null, unsub = null;
  const st = { status: 'boot', user: null, data: null, fromCache: true, err: null };
  const subs = new Set();
  const emit = () => subs.forEach((f) => { try { f(st); } catch (e) { console.error(e); } });

  // ---------- tiện ích ----------
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  function deviceId() { let d = ls.get('bt-device-id'); if (!d) { d = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); ls.set('bt-device-id', d); } return d; }
  function deviceName() {
    const u = navigator.userAgent || '';
    if (/iPhone/.test(u)) return 'iPhone'; if (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'iPad';
    if (/Android/.test(u)) return /Mobile/.test(u) ? 'Điện thoại Android' : 'Máy tính bảng Android';
    if (/Windows/.test(u)) return 'Windows PC'; if (/Mac/.test(u)) return 'Mac'; if (/Linux/.test(u)) return 'Linux'; return 'Thiết bị';
  }
  const app2 = () => (window.bt && !window.bt.dev ? ' · App' : window.matchMedia && matchMedia('(display-mode: standalone)').matches ? ' · App' : ' · Trình duyệt');
  function normUser(u) { return String(u || '').trim().toLowerCase(); }
  function validUser(u) { return /^[a-z0-9._]{4,16}$/.test(u) && !/^[._]|[._]$/.test(u); }
  function normCard(code) {
    let s = String(code || '').normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
    let kind = 'BT9'; if (s.startsWith('BT9')) s = s.slice(3); else if (s.startsWith('BTX')) { kind = 'BTX'; s = s.slice(3); }
    s = s.replace(/[01ILO]/g, '');
    if (s.length !== 12 || [...s].some((c) => !ALPHA.includes(c))) return null;
    return { kind, raw: kind + s, pretty: kind + '-' + s.match(/.{4}/g).join('-') };
  }
  async function sha256(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join(''); }
  function msg(e) {
    const c = (e && (e.code || e.message)) || '';
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'Sai tên đăng nhập hoặc mật khẩu.';
    if (/email-already-in-use/.test(c)) return 'Tên đăng nhập này đã có người dùng.';
    if (/weak-password/.test(c)) return 'Mật khẩu cần ít nhất 6 ký tự.';
    if (/too-many-requests/.test(c)) return 'Thử sai quá nhiều lần. Đợi vài phút rồi thử lại.';
    if (/network|unavailable|offline|failed-precondition/.test(c)) return 'Không có kết nối mạng. Kiểm tra mạng rồi thử lại.';
    if (/user-disabled/.test(c)) return 'Tài khoản đã bị khoá.';
    if (/permission-denied/.test(c)) return 'Không thực hiện được (bị từ chối). Thử lại sau.';
    if (/requires-recent-login/.test(c)) return 'Hãy nhập đúng mật khẩu hiện tại.';
    return 'Có lỗi xảy ra. Thử lại sau.';
  }

  // ---------- khởi tạo ----------
  function init(cfg) {
    FB = window.FB; if (!FB || !cfg) { st.status = 'nofb'; emit(); return; }
    app = FB.initializeApp(cfg);
    try { auth = FB.initializeAuth(app, { persistence: [FB.indexedDBLocalPersistence, FB.browserLocalPersistence] }); } catch (e) { auth = FB.initializeAuth(app); }
    try { db = FB.initializeFirestore(app, { localCache: FB.persistentLocalCache({ tabManager: FB.persistentSingleTabManager() }) }); }
    catch (e) { db = FB.initializeFirestore(app, { localCache: FB.memoryLocalCache() }); }
    FB.onAuthStateChanged(auth, (u) => {
      if (unsub) { unsub(); unsub = null; }
      st.user = u; st.data = null; st.err = null;
      if (!u) { st.status = 'out'; emit(); return; }
      st.status = 'loading'; emit();
      unsub = FB.onSnapshot(FB.doc(db, 'users', u.uid), { includeMetadataChanges: true }, (snap) => {
        st.fromCache = snap.metadata.fromCache;
        if (!snap.metadata.fromCache) ls.set('bt-lastsync-' + u.uid, String(Date.now()));
        if (!snap.exists()) { if (!snap.metadata.fromCache) { st.status = 'nodoc'; emit(); } return; }
        st.data = snap.data();
        // máy này đã bị đăng xuất từ xa (bị xoá khỏi danh sách thiết bị)
        const me = deviceId();
        if (st.registered && !snap.metadata.fromCache && !(st.data.devices || {})[me]) { st.kicked = true; logout(); return; }
        st.status = 'ok'; emit();
      }, (e) => { st.err = msg(e); emit(); });
    });
  }
  function onChange(f) { subs.add(f); f(st); return () => subs.delete(f); }

  // ---------- trạng thái ----------
  function lockInfo(d) { d = d || st.data; const L = d && d.lock; if (!L) return null; if (L.until && L.until <= Date.now()) return null; return L; }
  function license(d) {
    d = d || st.data; const l = (d && d.lic) || {};
    if (l.perm) return { active: true, perm: true, days: Infinity };
    const left = (l.until || 0) - Date.now();
    return { active: left > 0, perm: false, until: l.until || 0, days: Math.max(0, Math.ceil(left / DAY)) };
  }
  function offlineTooLong() { if (!st.user) return false; const t = +ls.get('bt-lastsync-' + st.user.uid) || 0; return st.fromCache && t > 0 && Date.now() - t > OFFLINE_DAYS * DAY; }

  // ---------- đăng ký / đăng nhập ----------
  async function register(username, password, name) {
    const u = normUser(username);
    if (!validUser(u)) throw new Error('Tên đăng nhập 4–16 ký tự: chữ không dấu, số, dấu chấm hoặc gạch dưới.');
    if (String(password).length < 6) throw new Error('Mật khẩu cần ít nhất 6 ký tự.');
    name = String(name || '').trim().slice(0, 16) || u;
    let cred; try { cred = await FB.createUserWithEmailAndPassword(auth, u + DOMAIN, password); } catch (e) { throw new Error(msg(e)); }
    try { await FB.updateProfile(cred.user, { displayName: name }); } catch (e) {}
    const now = Date.now();
    await FB.setDoc(FB.doc(db, 'users', cred.user.uid), { username: u, name, created: now, lic: { until: 0, perm: false }, devices: { [deviceId()]: { name: deviceName() + app2(), last: now } }, profile: null, updated: now });
    st.registered = true; return cred.user;
  }
  // tài khoản đã tạo nhưng chưa ghi được hồ sơ (mất mạng lúc đăng ký): tạo lại hồ sơ trống
  async function ensureDoc() {
    const u = st.user; if (!u) return; const name = (u.displayName || '').slice(0, 16), un = String(u.email || '').replace(DOMAIN, ''), now = Date.now();
    await FB.setDoc(FB.doc(db, 'users', u.uid), { username: un, name: name || un, created: now, lic: { until: 0, perm: false }, devices: { [deviceId()]: { name: deviceName() + app2(), last: now } }, profile: null, updated: now });
    st.registered = true;
  }
  async function login(username, password) {
    const u = normUser(username); if (!u) throw new Error('Nhập tên đăng nhập.');
    try { const c = await FB.signInWithEmailAndPassword(auth, u + DOMAIN, password); return c.user; } catch (e) { throw new Error(msg(e)); }
  }
  async function logout() { if (unsub) { unsub(); unsub = null; } st.registered = false; try { await FB.signOut(auth); } catch (e) {} }
  async function changePassword(oldPw, newPw) {
    if (String(newPw).length < 6) throw new Error('Mật khẩu mới cần ít nhất 6 ký tự.');
    try { await FB.reauthenticateWithCredential(st.user, FB.EmailAuthProvider.credential(st.user.email, oldPw)); await FB.updatePassword(st.user, newPw); } catch (e) { throw new Error(msg(e)); }
  }

  // ---------- thiết bị (tối đa 2) ----------
  function devices() { const d = (st.data && st.data.devices) || {}, me = deviceId(); return Object.entries(d).map(([id, v]) => ({ id, name: v.name, last: v.last, me: id === me })).sort((a, b) => (b.me - a.me) || (b.last - a.last)); }
  // gọi sau khi đăng nhập và tải xong dữ liệu; trả về null nếu ổn, hoặc danh sách máy khác nếu đã đủ 2 máy
  async function registerDevice() {
    const me = deviceId(), list = devices().filter((x) => !x.me);
    if (!(st.data.devices || {})[me] && list.length >= MAX_DEV) return list;
    await FB.updateDoc(FB.doc(db, 'users', st.user.uid), { ['devices.' + me]: { name: deviceName() + app2(), last: Date.now() } });
    st.registered = true; return null;
  }
  async function removeDevice(id) { await FB.updateDoc(FB.doc(db, 'users', st.user.uid), { ['devices.' + id]: FB.deleteField() }); }

  // ---------- thẻ kích hoạt / mã nạp xu ----------
  async function redeem(code) {
    const c = normCard(code); if (!c) throw new Error('Mã không đúng định dạng. Mã có dạng BT9-XXXX-XXXX-XXXX.');
    const id = await sha256(c.raw), ref = FB.doc(db, 'cards', id);
    let snap; try { snap = await FB.getDocFromServer(ref); } catch (e) { throw new Error(/permission/.test(e.code || '') ? 'Mã không hợp lệ.' : msg(e)); }
    if (!snap.exists()) throw new Error('Mã không hợp lệ.');
    const card = snap.data();
    if (card.voided) throw new Error('Mã này đã bị huỷ.');
    if (card.usedBy) throw new Error('Mã này đã được dùng rồi.');
    const b = FB.writeBatch(db), uref = FB.doc(db, 'users', st.user.uid);
    b.update(ref, { usedBy: st.user.uid, usedName: (st.data && st.data.username) || '', usedAt: FB.serverTimestamp() });
    if (card.kind === 'lic') {
      const cur = license(); let lic;
      if (card.days < 0) lic = { until: cur.until || 0, perm: true };
      else lic = { until: Math.max(cur.until || 0, Date.now()) + card.days * DAY, perm: !!cur.perm };
      b.update(uref, { lic, licCard: id, updated: Date.now() });
    } else b.update(uref, { coinCard: id, updated: Date.now() });
    try { await b.commit(); } catch (e) { throw new Error(/permission/.test(e.code || '') ? 'Mã không dùng được cho tài khoản này.' : msg(e)); }
    return card.kind === 'lic' ? { kind: 'lic', days: card.days } : { kind: 'coins', coins: card.coins || 0 };
  }

  // ---------- đồng bộ dữ liệu game (tự gom, ghi sau 2 giây; offline thì Firestore tự xếp hàng) ----------
  let saveT = null, pending = null;
  function saveProfile(p) {
    if (!st.user || !db) return; pending = p; clearTimeout(saveT);
    saveT = setTimeout(() => { const v = pending; pending = null; FB.updateDoc(FB.doc(db, 'users', st.user.uid), { profile: JSON.parse(JSON.stringify(v)), updated: Date.now() }).catch(() => {}); }, 2000);
  }
  function flush() { if (pending) { clearTimeout(saveT); const v = pending; pending = null; FB.updateDoc(FB.doc(db, 'users', st.user.uid), { profile: JSON.parse(JSON.stringify(v)), updated: Date.now() }).catch(() => {}); } }
  addEventListener('pagehide', flush); addEventListener('beforeunload', flush);
  async function setName(name) { await FB.updateDoc(FB.doc(db, 'users', st.user.uid), { name: String(name).slice(0, 16), updated: Date.now() }); }

  window.BTAcc = { app: () => app, fsdb: () => db, uid: () => (st.user ? st.user.uid : null), init, onChange, state: st, register, ensureDoc, login, logout, changePassword, devices, registerDevice, removeDevice, redeem, saveProfile, flush, setName,
    license, lockInfo, offlineTooLong, normCard, deviceId, MAX_DEV, OFFLINE_DAYS };
})();
