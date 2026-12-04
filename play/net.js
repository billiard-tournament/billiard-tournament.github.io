// Kết nối 2 máy trực tiếp (PeerJS / WebRTC). © Nguyen Khang MEDIA
// Thêm "#local" vào cuối địa chỉ để thử 2 cửa sổ trên cùng một máy (không cần mạng).
(function () {
  const PREFIX = 'bt9-nkmedia-';
  const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  // Nhiều máy chủ STUN (tìm đường nhanh) + TURN dự phòng cho mạng khó; gom sẵn đường đi trước khi kết nối
  const RTC = { iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun2.l.google.com:19302'] },
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' },
  ], iceCandidatePoolSize: 4 };
  const OPTS = { debug: 0, config: RTC };
  const CONN = { reliable: true, serialization: 'json' };
  // Chuẩn bị sẵn kết nối tới máy chủ bắt tay ngay khi mở màn "Chơi với bạn"/"Vào phòng"
  const warm = { host: null, hostCode: null, guest: null };
  function warmHost() {
    if (fsOK()) return;
    if (typeof Peer === 'undefined' || location.hash.includes('local') || warm.host) return;
    warm.hostCode = newCode(); warm.host = new Peer(PREFIX + warm.hostCode.toLowerCase(), OPTS);
    warm.host.on('error', () => { try { warm.host.destroy(); } catch (e) {} warm.host = null; });
  }
  function warmGuest() {
    if (fsOK()) return;
    if (typeof Peer === 'undefined' || location.hash.includes('local') || warm.guest) return;
    warm.guest = new Peer(OPTS);
    warm.guest.on('error', () => { try { warm.guest.destroy(); } catch (e) {} warm.guest = null; });
  }
  function cool() { ['host', 'guest'].forEach((k) => { if (warm[k]) { try { warm[k].destroy(); } catch (e) {} warm[k] = null; } }); }
  function newCode() { let s = ''; const a = new Uint32Array(6); crypto.getRandomValues(a); for (const v of a) s += CODE_CHARS[v % CODE_CHARS.length]; return s; }

  // ===== 2.0: chơi online qua máy chủ Firebase (Realtime Database) =====
  // Chạy được với mọi mạng (4G, wifi công ty, iPhone…) vì không cần nối thẳng 2 máy như WebRTC.
  const relayOK = () => !location.hash.includes('local') && window.FB && FB.getDatabase && window.BTAcc && BTAcc.app() && BTAcc.uid();
  let rdb = null;
  const relayWhy = () => !FB.fsTransaction ? 'Game đang chạy bản cũ. Tắt hẳn game rồi mở lại để cập nhật.' : !BTAcc.uid() ? 'Bạn cần đăng nhập để chơi online.' : 'Không khởi động được chế độ online.';
  let rConn = null, rConnAt = 0;
  const DB = () => { if (!rdb) { rdb = FB.getDatabase(BTAcc.app()); try { FB.onValue(FB.dbRef(rdb, '.info/connected'), (sn) => { rConn = sn.val() === true; if (rConn) rConnAt = Date.now(); }); } catch (e) {} } return rdb; };
  class Relay {
    constructor(link) { this.L = link; this.room = null; this.unsub = []; this.last = null; this.peerOn = false; this.closed = false; }
    async host() {
      const L = this.L, uid = BTAcc.uid();
      for (let i = 0; i < 5; i++) {
        const code = newCode(), r = FB.dbRef(DB(), 'rooms/' + code);
        try {
          const tx = await TO(FB.runTransaction(r, (cur) => (cur ? undefined : { host: uid, hOn: true, at: FB.dbNow() })), 12000);
          if (!tx.committed) continue;
          L.code = code; this.room = r; break;
        } catch (e) { L.emit('error', relayErr(e)); return; }
      }
      if (!this.room) { L.emit('error', 'Không tạo được phòng, thử lại.'); return; }
      FB.onDisconnect(FB.dbRef(DB(), 'rooms/' + L.code + '/hOn')).set(false);
      L.emit('ready', L.code);
      this._watch('gOn'); this._listen();
    }
    async join(code) {
      const L = this.L, uid = BTAcc.uid(), r = FB.dbRef(DB(), 'rooms/' + code); let why = '';
      try {
        const tx = await TO(FB.runTransaction(r, (cur) => {
          if (!cur) { why = 'Không tìm thấy phòng ' + code + '. Kiểm tra lại mã.'; return; }
          if (cur.guest && cur.guest !== uid && cur.gOn) { why = 'Phòng đã đủ 2 người.'; return; }
          if (cur.host === uid) { why = 'Đây là phòng do chính bạn tạo.'; return; }
          cur.guest = uid; cur.gOn = true; return cur;
        }), 12000);
        if (!tx.committed) { L.emit('error', why || 'Không vào được phòng.'); return; }
      } catch (e) { L.emit('error', relayErr(e)); return; }
      this.room = r; FB.onDisconnect(FB.dbRef(DB(), 'rooms/' + code + '/gOn')).set(false);
      this._watch('hOn'); this._listen();
    }
    _watch(key) { // máy bên kia vào/ra
      const u = FB.onValue(FB.dbRef(DB(), 'rooms/' + this.L.code + '/' + key), (sn) => {
        const on = sn.val() === true; if (on === this.peerOn) return; this.peerOn = on;
        if (on) { this.L.open = true; this.L.emit('open'); } else if (this.L.open) { this.L.open = false; this.L.emit('close'); }
      });
      this.unsub.push(u);
      // mình rớt mạng rồi có lại: bật lại cờ có mặt
      const me = this.L.role === 'host' ? 'hOn' : 'gOn';
      this.unsub.push(FB.onValue(FB.dbRef(DB(), '.info/connected'), (sn) => { if (sn.val() === true && this.room && !this.closed) { FB.onDisconnect(FB.dbRef(DB(), 'rooms/' + this.L.code + '/' + me)).set(false); FB.dbSet(FB.dbRef(DB(), 'rooms/' + this.L.code + '/' + me), true).catch(() => {}); } }));
    }
    _listen() {
      const me = this.L.role === 'host' ? 'h' : 'g', base = FB.dbRef(DB(), 'rooms/' + this.L.code + '/m');
      // chỉ nhận tin mới từ lúc vào phòng
      const q = FB.dbQuery(base, FB.orderByKey(), FB.startAfter(pushKeyNow()));
      this.unsub.push(FB.onChildAdded(q, (sn) => { const v = sn.val(); if (!v || v.f === me) return; this.L.emit('msg', v.d); }));
    }
    send(obj) { if (!this.room || this.closed) return; const me = this.L.role === 'host' ? 'h' : 'g'; FB.dbPush(FB.dbRef(DB(), 'rooms/' + this.L.code + '/m'), { f: me, d: JSON.parse(JSON.stringify(obj)) }).catch(() => {}); }
    close() {
      this.closed = true; this.unsub.forEach((u) => { try { u(); } catch (e) {} }); this.unsub = [];
      if (!this.room) return;
      if (this.L.role === 'host') FB.dbRemove(this.room).catch(() => {}); else FB.dbSet(FB.dbRef(DB(), 'rooms/' + this.L.code + '/gOn'), false).catch(() => {});
    }
  }
  // khoá theo thời gian kiểu push-id của Firebase để lọc tin cũ
  const PCH = '-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
  function pushKeyNow() { let t = Date.now() - 2000, s = ''; for (let i = 0; i < 8; i++) { s = PCH.charAt(t % 64) + s; t = Math.floor(t / 64); } return s; }
  // không chờ mãi khi máy chủ online chưa bật / sai địa chỉ / mạng yếu
  const TO = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
  function relayErr(e) { if (String(e && e.message) === 'timeout') return rConn ? 'Máy chủ online không trả lời (đã kết nối nhưng bị từ chối/chậm). Mã lỗi: R1' : 'Không kết nối được máy chủ chơi online (mạng chặn hoặc chưa tới máy chủ). Mã lỗi: R0';
    const m = String((e && (e.code || e.message)) || e); if (/PERMISSION_DENIED|permission/i.test(m)) return 'Máy chủ chưa cho phép chơi online (cần bật Realtime Database).'; if (/network|disconnect|offline/i.test(m)) return 'Mất kết nối mạng. Kiểm tra mạng rồi thử lại.'; return 'Lỗi kết nối: ' + m.slice(0, 120); }

  // ===== 2.0: chơi online qua Firestore (cùng máy chủ với đăng nhập, chạy được ở mọi mạng) =====
  const fsOK = () => !location.hash.includes('local') && window.FB && FB.fsTransaction && window.BTAcc && BTAcc.fsdb() && BTAcc.uid();
  const HB = 12000, DEAD = 35000; // nhịp "còn ở đây" và hạn coi như rớt mạng
  class FsRelay {
    constructor(link) { this.L = link; this.code = null; this.unsub = []; this.n = 0; this.peerOn = false; this.closed = false; this.hb = 0; this.chk = 0; this.peerAt = 0; this.seq = 0; this.want = 1; this.buf = new Map(); this.gapT = 0; this.pc = null; this.dc = null; }
    get me() { return this.L.role === 'host' ? 'h' : 'g'; }
    roomRef(c) { return FB.doc(BTAcc.fsdb(), 'rooms', c || this.code); }
    async host() {
      const L = this.L, uid = BTAcc.uid();
      for (let i = 0; i < 5 && !this.code; i++) {
        const code = newCode(), r = this.roomRef(code);
        try {
          const ok = await TO(FB.fsTransaction(BTAcc.fsdb(), async (t) => { const d = await t.get(r); if (d.exists()) return false; t.set(r, { host: uid, guest: null, hOn: true, gOn: false, hAt: Date.now(), gAt: 0, at: Date.now() }); return true; }), 15000);
          if (ok) this.code = code;
        } catch (e) { L.emit('error', fsErr(e)); return; }
      }
      if (!this.code) { L.emit('error', 'Không tạo được phòng, thử lại.'); return; }
      L.code = this.code; L.emit('ready', this.code); this._start();
    }
    async join(code) {
      const L = this.L, uid = BTAcc.uid(), r = this.roomRef(code); let why = '';
      try {
        const ok = await TO(FB.fsTransaction(BTAcc.fsdb(), async (t) => {
          const d = await t.get(r); if (!d.exists()) { why = 'Không tìm thấy phòng ' + code + '. Kiểm tra lại mã.'; return false; }
          const v = d.data(); if (v.host === uid) { why = 'Đây là phòng do chính bạn tạo.'; return false; }
          if (v.guest && v.guest !== uid && v.gOn && Date.now() - (v.gAt || 0) < DEAD) { why = 'Phòng đã đủ 2 người.'; return false; }
          if (!v.hOn || Date.now() - (v.hAt || 0) > DEAD) { why = 'Chủ phòng đã thoát. Hãy xin mã phòng mới.'; return false; }
          t.update(r, { guest: uid, gOn: true, gAt: Date.now() }); return true;
        }), 15000);
        if (!ok) { L.emit('error', why || 'Không vào được phòng.'); return; }
      } catch (e) { L.emit('error', fsErr(e)); return; }
      this.code = code; this._start();
    }
    _start() {
      const other = this.me === 'h' ? 'g' : 'h', room = this.roomRef();
      // phòng: theo dõi máy bên kia vào/ra
      this.unsub.push(FB.onSnapshot(room, (sn) => {
        if (!sn.exists()) { if (this.peerOn) { this.peerOn = false; this.L.open = false; this.L.emit('close'); } return; }
        const v = sn.data(), on = !!v[other + 'On'] && (other === 'g' ? !!v.guest : true); this.peerAt = v[other + 'At'] || 0;
        this._peer(on && Date.now() - this.peerAt < DEAD);
      }));
      // tin nhắn của máy bên kia
      const seen = new Set();
      this.unsub.push(FB.onSnapshot(FB.fsQuery(FB.collection(BTAcc.fsdb(), 'rooms', this.code, 'm'), FB.where('f', '==', other)), (qs) => {
        const add = []; qs.docChanges().forEach((c) => { if (c.type === 'added' && !seen.has(c.doc.id)) { seen.add(c.doc.id); add.push(c.doc.data()); } });
        add.sort((a, b) => a.n - b.n).forEach((v) => { try { this._in(JSON.parse(v.d)); } catch (e) {} });
      }));
      // báo "còn ở đây" + kiểm tra máy bên kia còn không
      const beat = () => { if (!this.closed) FB.updateDoc(room, { [this.me + 'On']: true, [this.me + 'At']: Date.now() }).catch(() => {}); };
      this.hb = setInterval(beat, HB);
      this.chk = setInterval(() => { if (this.peerOn && Date.now() - this.peerAt > DEAD) this._peer(false); }, 5000);
      this.onVis = () => { if (document.visibilityState === 'visible') beat(); }; document.addEventListener('visibilitychange', this.onVis);
    }
    _peer(on) { if (on === this.peerOn) return; this.peerOn = on; if (on) { this.L.open = true; this.L.emit('open'); this._rtcStart(); } else if (this.L.open) { this.L.open = false; this.L.emit('close'); } }
    // ---- nhận tin: đánh số thứ tự để 2 đường (nối thẳng / qua máy chủ) không bị lộn thứ tự ----
    _in(p) {
      if (!p || typeof p.s !== 'number') return;
      if (p.s < this.want || this.buf.has(p.s)) return;
      this.buf.set(p.s, p.o); this._flush();
    }
    _flush() {
      while (this.buf.has(this.want)) { const o = this.buf.get(this.want); this.buf.delete(this.want); this.want++; this._deliver(o); }
      clearTimeout(this.gapT);
      if (this.buf.size) this.gapT = setTimeout(() => { this.want = Math.min(...this.buf.keys()); this._flush(); }, 4000); // mất tin: bỏ qua chỗ hổng
    }
    _deliver(o) {
      if (o && o.t === '__rtc') { this._rtcMsg(o); return; }
      this.L.emit('msg', o);
    }
    // ---- nối thẳng 2 máy (WebRTC), máy chủ Firestore chỉ dùng để bắt tay ----
    _rtcStart() {
      if (this.L.role !== 'host' || typeof RTCPeerConnection === 'undefined' || this.closed) return;
      if (this.dc && this.dc.readyState === 'open') return;
      this._rtcNew(); const dc = this.pc.createDataChannel('bt', { ordered: true }); this._dcWire(dc);
      this.pc.createOffer().then((o) => this.pc.setLocalDescription(o)).then(() => this.send({ t: '__rtc', k: 'offer', sdp: this.pc.localDescription.toJSON() })).catch(() => {});
    }
    _rtcNew() {
      try { if (this.pc) this.pc.close(); } catch (e) {}
      const pc = this.pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: 'stun:stun.cloudflare.com:3478' }] });
      pc.onicecandidate = (e) => { if (e.candidate && pc === this.pc) this.send({ t: '__rtc', k: 'ice', c: e.candidate.toJSON() }); };
      pc.ondatachannel = (e) => this._dcWire(e.channel);
      pc.onconnectionstatechange = () => { if (pc === this.pc && /failed|closed/.test(pc.connectionState)) this.dc = null; };
    }
    async _rtcMsg(o) {
      try {
        if (o.k === 'offer') { this._rtcNew(); await this.pc.setRemoteDescription(o.sdp); const a = await this.pc.createAnswer(); await this.pc.setLocalDescription(a); this.send({ t: '__rtc', k: 'answer', sdp: this.pc.localDescription.toJSON() }); }
        else if (o.k === 'answer' && this.pc) await this.pc.setRemoteDescription(o.sdp);
        else if (o.k === 'ice' && this.pc) await this.pc.addIceCandidate(o.c);
      } catch (e) {}
    }
    _dcWire(dc) {
      dc.onopen = () => { this.dc = dc; this.L.direct = true; };
      dc.onclose = () => { if (this.dc === dc) { this.dc = null; this.L.direct = false; if (!this.closed && this.peerOn) setTimeout(() => this._rtcStart(), 3000); } };
      dc.onmessage = (e) => { try { this._in(JSON.parse(e.data)); } catch (er) {} };
    }
    send(obj) {
      if (!this.code || this.closed) return; const p = { s: ++this.seq, o: obj };
      if (this.dc && this.dc.readyState === 'open' && obj.t !== '__rtc') { try { this.dc.send(JSON.stringify(p)); return; } catch (e) { this.dc = null; } }
      FB.addDoc(FB.collection(BTAcc.fsdb(), 'rooms', this.code, 'm'), { f: this.me, n: p.s, d: JSON.stringify(p) }).catch(() => {});
    }
    close() {
      this.closed = true; clearInterval(this.hb); clearInterval(this.chk); clearTimeout(this.gapT); try { if (this.pc) this.pc.close(); } catch (e) {} this.pc = this.dc = null; if (this.onVis) document.removeEventListener('visibilitychange', this.onVis);
      this.unsub.forEach((u) => { try { u(); } catch (e) {} }); this.unsub = [];
      if (this.code) FB.updateDoc(this.roomRef(), { [this.me + 'On']: false }).catch(() => {});
    }
  }
  function fsErr(e) { const m = String((e && (e.code || e.message)) || e); if (m === 'timeout') return 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại. (F0)'; if (/permission/i.test(m)) return 'Máy chủ chưa cho phép chơi online, báo Admin cập nhật luật Firestore. (F1)'; if (/unavailable|network|offline/i.test(m)) return 'Mất kết nối mạng, thử lại. (F2)'; return 'Lỗi kết nối: ' + m.slice(0, 100); }

  class Link {
    constructor() { this.h = {}; this.conn = null; this.peer = null; this.bc = null; this.role = null; this.code = null; this.open = false; }
    on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); return this; }
    emit(ev, ...a) { (this.h[ev] || []).forEach((f) => { try { f(...a); } catch (e) { console.error(e); } }); }
    get local() { return location.hash.includes('local') || (typeof Peer === 'undefined' && !fsOK()); }

    host() {
      this.role = 'host';
      if (this.local) { this.code = newCode(); return this._bcStart(), this.code; }
      if (fsOK()) { this.relay = new FsRelay(this); this.relay.host(); return null; }
      if (window.FB && window.BTAcc) { setTimeout(() => this.emit('error', relayWhy()), 0); return null; }
      if (warm.host && !warm.host.destroyed) { this.peer = warm.host; this.code = warm.hostCode; warm.host = null; }
      else { this.code = newCode(); this.peer = new Peer(PREFIX + this.code.toLowerCase(), OPTS); }
      this.peer.removeAllListeners && this.peer.removeAllListeners('error');
      if (this.peer.open) setTimeout(() => this.emit('ready', this.code), 0); else this.peer.on('open', () => this.emit('ready', this.code));
      this.peer.on('connection', (c) => {
        if (this.conn && this.open) { c.on('open', () => { c.send({ t: 'full' }); setTimeout(() => c.close(), 300); }); return; }
        this._wire(c);
      });
      this.peer.on('disconnected', () => { try { this.peer.reconnect(); } catch (e) {} });
      this.peer.on('error', (e) => this.emit('error', this._err(e)));
      return this.code;
    }
    join(code) {
      this.role = 'guest'; this.code = String(code || '').trim().toUpperCase();
      if (this.local) return this._bcStart();
      if (fsOK()) { this.relay = new FsRelay(this); this.relay.join(this.code); return; }
      if (window.FB && window.BTAcc) { setTimeout(() => this.emit('error', relayWhy()), 0); return; }
      if (warm.guest && !warm.guest.destroyed) { this.peer = warm.guest; warm.guest = null; this.peer.removeAllListeners && this.peer.removeAllListeners('error'); }
      else this.peer = new Peer(OPTS);
      const go = () => this._wire(this.peer.connect(PREFIX + this.code.toLowerCase(), CONN));
      if (this.peer.open) go(); else this.peer.on('open', go);
      this.peer.on('error', (e) => this.emit('error', this._err(e)));
    }
    reconnect() {
      if (this.role !== 'guest' || this.local || this.relay) return;
      try { if (this.peer.disconnected) this.peer.reconnect(); } catch (e) {}
      this._wire(this.peer.connect(PREFIX + this.code.toLowerCase(), CONN));
    }
    _wire(c) {
      this.conn = c;
      c.on('open', () => { this.open = true; this.emit('open'); });
      c.on('data', (d) => { if (d && d.t === 'full') { this.emit('error', 'Phòng đã đủ 2 người.'); return; } this.emit('msg', d); });
      c.on('close', () => { if (this.conn === c) { this.open = false; this.emit('close'); } });
      c.on('error', () => {});
    }
    _err(e) {
      const t = e && e.type;
      if (t === 'peer-unavailable') return 'Không tìm thấy phòng ' + this.code + '. Kiểm tra lại mã.';
      if (t === 'unavailable-id') return 'Mã phòng đang được dùng, hãy tạo phòng khác.';
      if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed') return 'Không kết nối được máy chủ bắt tay. Kiểm tra mạng rồi thử lại.';
      if (t === 'browser-incompatible') return window.bt ? 'Máy không hỗ trợ kết nối trực tiếp (WebRTC bị chặn).' : 'Trang chơi thử trên trình duyệt không cho chơi online. Hãy mở bằng file exe để tạo phòng.';
      return 'Lỗi kết nối: ' + (t || e);
    }
    // kênh thử nghiệm giữa 2 cửa sổ cùng máy
    _bcStart() {
      this.bc = new BroadcastChannel('bt9-' + this.code);
      this.bc.onmessage = (ev) => {
        const d = ev.data;
        if (d.from === this.role) return;
        if (d.t === '__hello' && this.role === 'host') { this.open = true; this.bc.postMessage({ from: 'host', t: '__ack' }); this.emit('open'); return; }
        if (d.t === '__ack' && this.role === 'guest') { this.open = true; this.emit('open'); return; }
        if (d.t === '__bye') { this.open = false; this.emit('close'); return; }
        this.emit('msg', d.m);
      };
      if (this.role === 'host') setTimeout(() => this.emit('ready', this.code), 50);
      else this.bc.postMessage({ from: 'guest', t: '__hello' });
      addEventListener('beforeunload', () => { try { this.bc.postMessage({ from: this.role, t: '__bye' }); } catch (e) {} });
    }
    send(obj) {
      if (this.relay) { this.relay.send(obj); return; }
      if (this.bc) { this.bc.postMessage({ from: this.role, m: obj }); return; }
      if (this.conn && this.open) try { this.conn.send(obj); } catch (e) {}
    }
    close() {
      try { if (this.relay) this.relay.close(); } catch (e) {} this.relay = null;
      try { if (this.bc) { this.bc.postMessage({ from: this.role, t: '__bye' }); this.bc.close(); } } catch (e) {}
      try { if (this.conn) this.conn.close(); } catch (e) {}
      try { if (this.peer) this.peer.destroy(); } catch (e) {}
      this.bc = this.conn = this.peer = null; this.open = false; this.h = {};
    }
  }
  window.BTNet = { Link, warmHost, warmGuest, cool };
})();
