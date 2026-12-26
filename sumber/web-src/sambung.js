// Penghubung kamar "main bareng" lewat server perantara.
// Semua pemain tersambung ke server MQTT umum memakai WebSocket aman (wss), seperti situs web biasa,
// jadi tidak bergantung pada apakah jaringan pemain mengizinkan sambungan langsung.
// Isi pesan dienkripsi memakai kunci dari kode kamar; server hanya melihat data acak.
// Urutan ini hasil pengecekan dari jaringan di Indonesia (Desember 2026); yang paling atas dipakai lebih dulu.
export const SERVER = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://mqtt-dashboard.com:8884/mqtt',
  'wss://broker-cn.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
];
const te = new TextEncoder(), td = new TextDecoder();
const heks = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
const acak = n => heks(crypto.getRandomValues(new Uint8Array(n)));

// ---------- MQTT 3.1.1 secukupnya: CONNECT, SUBSCRIBE, PUBLISH (QoS 0), PING ----------
const teksMq = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
function paket(jenis, ...bagian) {
  const n = bagian.reduce((a, b) => a + b.length, 0), kepala = [jenis];
  let s = n;
  do { let b = s % 128; s = Math.floor(s / 128); if (s) b |= 128; kepala.push(b); } while (s);
  const o = new Uint8Array(kepala.length + n);
  o.set(kepala); let p = kepala.length;
  for (const b of bagian) { o.set(b, p); p += b.length; }
  return o;
}
export class Jalur {
  constructor(url, topik, saatPesan, saatStatus, akun, kotak) { Object.assign(this, { akun, kotak, url, topik, saatPesan, saatStatus, siap: false, mati: false, jeda: 1000 }); this.buka(); }
  buka() {
    if (this.mati) return;
    let ws; try { ws = new WebSocket(this.url, 'mqtt'); } catch (e) { this.galat = 'ditolak browser'; return this.ulang(); }
    this.ws = ws; ws.binaryType = 'arraybuffer'; this.sisa = new Uint8Array(0);
    const batas = setTimeout(() => { if (!this.siap) ws.close(); }, 9000);
    ws.onopen = () => ws.send(paket(0x10, teksMq('MQTT'), [4, this.akun ? 0xc2 : 2, 0, 40], teksMq('kb' + acak(9)), ...(this.akun ? this.akun.map(teksMq) : [])));
    ws.onmessage = e => { if (e.data instanceof ArrayBuffer) this.terima(new Uint8Array(e.data)); };
    ws.onclose = e => { this.galat = 'tertutup ' + e.code; clearTimeout(batas); clearInterval(this.ping); if (this.ws !== ws) return; this.ubah(false); this.ulang(); };
  }
  ulang() { if (this.mati) return; setTimeout(() => this.buka(), this.jeda + Math.random() * 500); this.jeda = Math.min(15000, this.jeda * 1.8); }
  ubah(v) { if (this.siap !== v) { this.siap = v; this.saatStatus(); } }
  terima(d) {
    let b = new Uint8Array(this.sisa.length + d.length); b.set(this.sisa); b.set(d, this.sisa.length);
    for (;;) {
      if (b.length < 2) break;
      let n = 0, k = 1, i = 1, x;
      do { if (i >= b.length) { this.sisa = b; return; } x = b[i++]; n += (x & 127) * k; k *= 128; } while (x & 128 && i < 5);
      if (b.length < i + n) break;
      this.olah(b[0], b.subarray(i, i + n)); b = b.slice(i + n);
    }
    this.sisa = b;
  }
  olah(h, b) {
    const j = h >> 4;
    if (j === 2) { if (b[1] !== 0) return this.ws.close(); this.ws.send(paket(0x82, [0, 1], teksMq(this.topik), [0], ...(this.kotak ? [teksMq(this.kotak), [0]] : []))); }
    else if (j === 9) { this.jeda = 1000; this.ping = setInterval(() => this.kirimMentah(Uint8Array.of(0xc0, 0)), 20000); this.ubah(true); }
    else if (j === 3) { const n = b[0] << 8 | b[1], o = 2 + n + ((h >> 1 & 3) ? 2 : 0); this.saatPesan(b.slice(o), td.decode(b.subarray(2, 2 + n))); }
  }
  kirimMentah(p) { if (this.ws && this.ws.readyState === 1) try { this.ws.send(p); } catch (e) { /* jalur putus, nanti disambung ulang */ } }
  kirim(isi) { if (this.siap) this.kirimMentah(paket(0x30, teksMq(this.topik), isi)); }
  // titipan: disimpan server supaya anggota yang sedang tidak main tetap kebagian
  titip(topik, isi) { if (this.siap) this.kirimMentah(paket(0x31, teksMq(topik), isi)); }
  tutup() { this.mati = true; this.siap = false; clearInterval(this.ping); setTimeout(() => { try { this.ws.close(); } catch (e) { /* sudah tertutup */ } }, 150); }
}

// ---------- KAMAR ----------
export function joinRoom({ password = '', maxUsers = 4, servers, titip = false } = {}, nama) {
  const id = acak(8), mulai = performance.now(), teman = new Map(), aksi = {}, dengar = { join: [], leave: [], error: [], status: [], titip: [] };
  const url = servers || SERVER;
  let kunci, jalur = [], seq = 0, resmi = false, keluar = false, pamit = null, pertama = 0, beres, antre = Promise.resolve(), dasarTopik = '', titipan = null;
  const selesai = new Promise(r => { beres = r; });
  const panggil = (n, v) => { for (const f of dengar[n]) try { f(v); } catch (e) { console.error(e); } };
  const nyala = () => jalur.map((j, i) => j.siap ? i : -1).filter(i => i >= 0);

  const bungkus = async o => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kunci, te.encode(JSON.stringify(o))));
    const p = new Uint8Array(12 + c.length); p.set(iv); p.set(c, 12); return p;
  };
  // pesan sering (gerakan) cukup lewat satu server yang sama-sama terjangkau; pesan penting lewat semuanya
  const pilih = penting => { const n = nyala(); if (penting || !teman.size) return n; const s = n.find(i => [...teman.values()].every(t => t.j.includes(i))); return s === undefined ? n : [s]; };
  const kirim = (n, d, ke, penting) => {
    if (!kunci || keluar) return Promise.resolve();
    const o = { i: id, s: ++seq, n, d }; if (ke) o.k = ke;
    antre = antre.then(() => bungkus(o)).then(p => { for (const i of pilih(penting)) jalur[i].kirim(p); }).catch(() => {});
    return antre;
  };
  const detak = tanya => kirim('_d', { j: nyala(), u: Math.round(performance.now() - mulai), r: resmi, ...(tanya ? { q: 1 } : {}) }, null, true);

  const gabungkan = (pid, t) => { if (resmi && t.r && !t.gabung) { t.gabung = true; panggil('join', { peerId: pid }); } };
  const lepaskan = pid => { const t = teman.get(pid); if (!t) return; teman.delete(pid); if (t.gabung) panggil('leave', { peerId: pid }); };
  const penuh = () => { if (keluar) return; panggil('error', { code: 'room-full' }); tutup(); };

  // kirim ulang titipan ke server yang baru tersambung
  const titipkan = () => { if (titipan) for (const j of jalur) if (j.siap && j.sudah !== titipan) { j.titip(dasarTopik + '/s/' + titipan.k, titipan.p); j.sudah = titipan; } };

  async function buka(p, t0) {
    let o; try { o = JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: p.subarray(0, 12) }, kunci, p.subarray(12)))); } catch (e) { return; }
    if (!keluar && o && o.n === '_t') { if (t0 !== dasarTopik && o.i !== id) panggil('titip', o.d); return; }
    if (keluar || !o || t0 !== dasarTopik || typeof o.i !== 'string' || o.i === id || !/^[0-9a-f]{16}$/.test(o.i)) return;
    if (o.n === '_x') return lepaskan(o.i);
    let t = teman.get(o.i);
    if (!t) { if (teman.size > 24) return; t = { lihat: new Set(), j: [], u: 0, r: false }; teman.set(o.i, t); if (o.n !== '_d') detak(true); }
    if (t.lihat.has(o.s)) return;                       // pesan yang sama datang dari server lain
    t.lihat.add(o.s); if (t.lihat.size > 400) t.lihat = new Set([...t.lihat].slice(-200));
    t.kabar = performance.now();
    if (o.n === '_d') {
      const d = o.d || {}; t.j = Array.isArray(d.j) ? d.j.filter(Number.isInteger).slice(0, 8) : []; t.u = +d.u || 0; t.r = !!d.r;
      if (d.q) detak(false);
      if (resmi && t.r) {                               // kalau kebanyakan orang, yang paling belakangan datang yang keluar
        const u = performance.now() - mulai, duluan = [...teman].filter(([k, v]) => v.r && (v.u > u || v.u === u && k < id)).length;
        if (duluan >= maxUsers) return penuh();
      }
      return gabungkan(o.i, t);
    }
    if (o.k && o.k !== id || !resmi) return;
    if (!t.gabung) { t.r = true; gabungkan(o.i, t); }
    const f = aksi[o.n]; if (f) f(o.d, { peerId: o.i });
  }
  let bukaAntre = Promise.resolve();
  const saatPesan = (p, t0) => { if (p.length > 28 && p.length < 90000) bukaAntre = bukaAntre.then(() => buka(p, t0)).catch(e => console.error(e)); };

  function saatStatus() {
    if (keluar) return; const n = nyala().length; panggil('status', n); if (!n) return;
    for (const j of jalur) if (!j.siap) j.sudah = null;
    setTimeout(titipkan, 300);
    detak(true);
    if (!pertama) { pertama = 1; setTimeout(() => detak(true), 700); setTimeout(() => {
      if (keluar) return; if ([...teman.values()].filter(t => t.r).length >= maxUsers) return penuh();
      resmi = true; detak(true); for (const [k, t] of teman) gabungkan(k, t); beres({ peerId: id });
    }, 1700); }
  }
  const jam = setInterval(() => { const t = performance.now(); for (const [k, v] of teman) if (t - (v.kabar || 0) > 16000) lepaskan(k); }, 1000);
  const jam2 = setInterval(() => detak(false), 3000);
  const gagal = setTimeout(() => { if (!keluar && !nyala().length) panggil('error', { code: 'relay-failed' }); }, 11000);
  function tutup() { if (keluar) return Promise.resolve(); if (pamit) for (const j of jalur) j.kirim(pamit); keluar = true; clearInterval(jam); clearInterval(jam2); clearTimeout(gagal); for (const j of jalur) j.tutup(); return Promise.resolve(); }

  (async () => {
    const dasar = await crypto.subtle.importKey('raw', te.encode(password + '|' + nama), 'PBKDF2', false, ['deriveBits']);
    const bit = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('kampung-buntel-v2'), iterations: 150000 }, dasar, 384));
    kunci = await crypto.subtle.importKey('raw', bit.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    pamit = await bungkus({ i: id, s: 0, n: '_x' });
    dasarTopik = 'kampungbuntel/v2/' + heks(bit.slice(32));
    if (!keluar) jalur = url.map(u => new Jalur(u, dasarTopik, saatPesan, saatStatus, null, titip ? dasarTopik + '/s/+' : null));
  })().catch(e => { console.error(e); panggil('error', { code: 'relay-failed' }); });

  return {
    makeAction: n => ({ send: (d, o) => kirim(n, d, o && o.target, n !== 'gerak' && !(n === 'suara' && d.j === 'd')), onMessage(f) { aksi[n] = f; } }),
    onPeerJoin(f) { dengar.join.push(f); }, onPeerLeave(f) { dengar.leave.push(f); }, onError(f) { dengar.error.push(f); }, onStatus(f) { dengar.status.push(f); },
    onTitip(f) { dengar.titip.push(f); },
    async titipkan(k, d) { const p = await bungkus({ i: id, n: '_t', d }); titipan = { k, p }; titipkan(); },
    async hapusTitip(k) { titipan = null; for (const j of jalur) j.titip(dasarTopik + '/s/' + k, new Uint8Array(0)); },
    getSelf: () => selesai, leave: tutup, info: () => ({ id, resmi, server: nyala().map(i => url[i]), teman: teman.size }),
  };
}
