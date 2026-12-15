/* Koneksi WhatsApp (Baileys): tautkan nomor lewat pairing code, lalu kirim banner ke channel WA.
   Library "baileys" dimuat saat dibutuhkan, jadi web tetap jalan walau belum dipasang (npm install baileys). */
const fs = require('fs');
const path = require('path');

const SESSION_DIR = process.env.WA_SESSION_DIR || path.join(__dirname, 'data', 'wa-session');
const PAIR_TTL = 3 * 60e3; /* pairing code dianggap kedaluwarsa setelah 3 menit */

const st = { status: 'disconnected', phone: null, pairingCode: null, pairingExp: 0, error: null };
let sock = null, lib = null, reconnectTimer = null, pairTimer = null, gen = 0;
const jidCache = new Map();
const messageHandlers = [];

const noop = () => {};
const logger = { level: 'silent', trace: noop, debug: noop, info: noop, warn: noop, error: noop, fatal: noop, child() { return logger; } };

async function loadLib() {
  if (lib) return lib;
  let mod;
  try { mod = await import('baileys'); }
  catch (e) { throw new Error('Library baileys belum terpasang. Jalankan: npm install baileys (butuh Node 20 atau lebih baru).'); }
  const make = (mod.default && mod.default.default) || mod.default || mod.makeWASocket;
  if (typeof make !== 'function') throw new Error('Versi baileys tidak dikenali (makeWASocket tidak ditemukan).');
  lib = { make, useMultiFileAuthState: mod.useMultiFileAuthState, DisconnectReason: mod.DisconnectReason, Browsers: mod.Browsers, fetchLatestBaileysVersion: mod.fetchLatestBaileysVersion };
  return lib;
}

function wipeSession() {
  try { fs.rmSync(SESSION_DIR, { recursive: true, force: true }); } catch (e) { /* abaikan */ }
}
function clearTimers() {
  clearTimeout(reconnectTimer); reconnectTimer = null;
  clearTimeout(pairTimer); pairTimer = null;
}
function hasSession() {
  try { return !!JSON.parse(fs.readFileSync(path.join(SESSION_DIR, 'creds.json'), 'utf8')).registered; }
  catch (e) { return false; }
}
const fmtCode = c => String(c || '').replace(/[^A-Za-z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-');

/* phone: nomor untuk pairing (hanya saat belum pernah terhubung). */
async function connect(phone) {
  const L = await loadLib();
  const myGen = ++gen;
  fs.mkdirSync(SESSION_DIR, { recursive: true });
  const { state, saveCreds } = await L.useMultiFileAuthState(SESSION_DIR);
  let version;
  try { version = (await L.fetchLatestBaileysVersion()).version; } catch (e) { /* pakai versi bawaan library */ }

  const s = L.make({
    auth: state,
    logger,
    printQRInTerminal: false,
    browser: L.Browsers ? L.Browsers.ubuntu('Chrome') : undefined,
    markOnlineOnConnect: false,
    syncFullHistory: false,
    ...(version ? { version } : {}),
  });
  sock = s;
  s.ev.on('creds.update', saveCreds);

  let asked = false;
  const askCode = async () => {
    if (asked || !phone || state.creds.registered || myGen !== gen) return;
    asked = true;
    try {
      const code = await s.requestPairingCode(phone);
      if (myGen !== gen) return;
      st.pairingCode = fmtCode(code);
      st.pairingExp = Date.now() + PAIR_TTL;
      st.status = 'pairing';
      st.error = null;
    } catch (e) {
      st.error = 'Gagal membuat pairing code: ' + (e && e.message || e);
      st.status = 'disconnected';
    }
  };
  if (phone && !state.creds.registered) {
    st.status = 'connecting';
    setTimeout(askCode, 3000); /* cadangan jika event qr tidak datang */
    clearTimeout(pairTimer);
    pairTimer = setTimeout(() => { if (myGen === gen && st.status !== 'connected') stop(true, 'Pairing code kedaluwarsa. Buat kode baru.'); }, PAIR_TTL + 30e3);
  }

  s.ev.on('connection.update', async (u) => {
    if (myGen !== gen) return;
    const { connection, lastDisconnect, qr } = u;
    if (qr) askCode();
    if (connection === 'open') {
      clearTimeout(pairTimer); pairTimer = null;
      st.status = 'connected';
      st.phone = String((s.user && s.user.id) || '').split(':')[0].split('@')[0] || st.phone;
      st.pairingCode = null; st.error = null;
      console.log('[wa] terhubung sebagai', st.phone);
    } else if (connection === 'close') {
      const code = lastDisconnect && lastDisconnect.error && lastDisconnect.error.output && lastDisconnect.error.output.statusCode;
      const loggedOut = L.DisconnectReason && code === L.DisconnectReason.loggedOut;
      if (loggedOut) {
        console.log('[wa] logout dari perangkat, sesi dihapus');
        stop(true, 'WhatsApp keluar dari perangkat tertaut. Tautkan ulang.');
        return;
      }
      /* Termasuk restart wajib setelah pairing berhasil (kode 515): sambung ulang */
      if (st.status === 'pairing' && !hasSession() && Date.now() > st.pairingExp) return;
      if (st.status !== 'pairing') st.status = 'connecting';
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(() => connect(null).catch(e => { st.error = e.message; st.status = 'disconnected'; }), 3000);
    }
  });

  s.ev.on('messages.upsert', ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const m of messages || []) for (const h of messageHandlers) { try { h(m, s); } catch (e) { console.error('[wa] handler', e.message); } }
  });
}

/* Hentikan koneksi. wipe = hapus sesi tersimpan. */
function stop(wipe, errMsg) {
  gen++;
  clearTimers();
  const s = sock; sock = null;
  if (s) { try { s.ev.removeAllListeners(); } catch (e) { /* abaikan */ } try { s.end(undefined); } catch (e) { /* abaikan */ } }
  if (wipe) wipeSession();
  st.status = 'disconnected'; st.phone = wipe ? null : st.phone; st.pairingCode = null; st.pairingExp = 0;
  st.error = errMsg || null;
}

/* Mulai pairing dengan nomor (format internasional tanpa +). Menunggu kode muncul sampai 20 detik. */
async function pair(phone) {
  stop(true);
  st.status = 'connecting';
  try { await connect(phone); }
  catch (e) { stop(true, e.message); throw e; }
  const until = Date.now() + 20000;
  while (!st.pairingCode && !st.error && Date.now() < until) await new Promise(r => setTimeout(r, 400));
  if (st.error) throw new Error(st.error);
  if (!st.pairingCode) { stop(true); throw new Error('Pairing code belum keluar. Coba lagi.'); }
}

async function disconnect() {
  const s = sock;
  if (s && st.status === 'connected') { try { await s.logout(); } catch (e) { /* abaikan */ } }
  stop(true);
}

/* Dipanggil saat server start: sambung ulang jika sesi sudah ada */
function init() {
  if (!hasSession()) return;
  st.status = 'connecting';
  connect(null).catch(e => { st.error = e.message; st.status = 'disconnected'; console.error('[wa]', e.message); });
}

const channelId = () => String(process.env.WA_CHANNEL_ID || '').trim();
const canSend = () => st.status === 'connected' && !!sock && !!channelId();

/* ID channel boleh berupa 1203...@newsletter, angkanya saja, atau link channel (whatsapp.com/channel/xxxx) */
async function resolveJid() {
  const raw = channelId();
  if (jidCache.has(raw)) return jidCache.get(raw);
  let jid = raw;
  const m = raw.match(/whatsapp\.com\/channel\/([A-Za-z0-9_-]+)/i);
  if (m) {
    const meta = await sock.newsletterMetadata('invite', m[1]);
    if (!meta || !meta.id) throw new Error('Channel dari link tidak ditemukan');
    jid = meta.id;
  } else if (/^\d+$/.test(raw)) jid = raw + '@newsletter';
  jidCache.set(raw, jid);
  return jid;
}

const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
/* Teks notifikasi (HTML Telegram) -> format WhatsApp: tebal pakai *..*, diberi bingkai dekorasi, setiap baris dikutip dengan "> " */

function toWaText(html) {
  const t = decode(String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>\s*<p[^>]*>/gi, '\n')
    .replace(/<b>([\s\S]*?)<\/b>/gi, '*$1*')
    .replace(/<strong>([\s\S]*?)<\/strong>/gi, '*$1*')
    .replace(/<code>([\s\S]*?)<\/code>/gi, '```$1```')
    .replace(/<[^>]+>/g, ''))
    .replace(/\r\n?/g, '\n');

  const lines = t.split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => '┆ ' + l);

  return [
    '╭➤─┈───┈──✦➤',
    ...lines,
    '╰─➤─┈───┈───┈',
    'web-store-dams.up.railway.app'
  ].map(l => '' + l).join('\n');
}


async function sendBanner(png, text) {
  if (!canSend()) return false;
  const jid = await resolveJid();
  await sock.sendMessage(jid, { image: png, caption: toWaText(text) });
  return true;
}
async function sendText(text) {
  if (!canSend()) throw new Error(st.status !== 'connected' ? 'WhatsApp belum terhubung' : 'WA_CHANNEL_ID belum diisi di .env');
  const jid = await resolveJid();
  await sock.sendMessage(jid, { text });
  return true;
}

const publicState = () => ({
  status: st.status, phone: st.phone, error: st.error,
  pairingCode: st.status === 'pairing' && Date.now() < st.pairingExp ? st.pairingCode : null,
  pairingExp: st.pairingExp,
  channelId: channelId() || null,
});

module.exports = { init, pair, disconnect, canSend, sendBanner, sendText, publicState, toWaText, onMessage: fn => messageHandlers.push(fn), getSock: () => sock };
