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
    if (typeof Peer === 'undefined' || location.hash.includes('local') || warm.host) return;
    warm.hostCode = newCode(); warm.host = new Peer(PREFIX + warm.hostCode.toLowerCase(), OPTS);
    warm.host.on('error', () => { try { warm.host.destroy(); } catch (e) {} warm.host = null; });
  }
  function warmGuest() {
    if (typeof Peer === 'undefined' || location.hash.includes('local') || warm.guest) return;
    warm.guest = new Peer(OPTS);
    warm.guest.on('error', () => { try { warm.guest.destroy(); } catch (e) {} warm.guest = null; });
  }
  function cool() { ['host', 'guest'].forEach((k) => { if (warm[k]) { try { warm[k].destroy(); } catch (e) {} warm[k] = null; } }); }
  function newCode() { let s = ''; const a = new Uint32Array(6); crypto.getRandomValues(a); for (const v of a) s += CODE_CHARS[v % CODE_CHARS.length]; return s; }

  class Link {
    constructor() { this.h = {}; this.conn = null; this.peer = null; this.bc = null; this.role = null; this.code = null; this.open = false; }
    on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); return this; }
    emit(ev, ...a) { (this.h[ev] || []).forEach((f) => { try { f(...a); } catch (e) { console.error(e); } }); }
    get local() { return location.hash.includes('local') || typeof Peer === 'undefined'; }

    host() {
      this.role = 'host';
      if (this.local) { this.code = newCode(); return this._bcStart(), this.code; }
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
      if (warm.guest && !warm.guest.destroyed) { this.peer = warm.guest; warm.guest = null; this.peer.removeAllListeners && this.peer.removeAllListeners('error'); }
      else this.peer = new Peer(OPTS);
      const go = () => this._wire(this.peer.connect(PREFIX + this.code.toLowerCase(), CONN));
      if (this.peer.open) go(); else this.peer.on('open', go);
      this.peer.on('error', (e) => this.emit('error', this._err(e)));
    }
    reconnect() {
      if (this.role !== 'guest' || this.local) return;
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
      if (this.bc) { this.bc.postMessage({ from: this.role, m: obj }); return; }
      if (this.conn && this.open) try { this.conn.send(obj); } catch (e) {}
    }
    close() {
      try { if (this.bc) { this.bc.postMessage({ from: this.role, t: '__bye' }); this.bc.close(); } } catch (e) {}
      try { if (this.conn) this.conn.close(); } catch (e) {}
      try { if (this.peer) this.peer.destroy(); } catch (e) {}
      this.bc = this.conn = this.peer = null; this.open = false; this.h = {};
    }
  }
  window.BTNet = { Link, warmHost, warmGuest, cool };
})();
