require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

const env = process.env;
const PORT = Number(env.PORT) || 3000;
const multer = require('multer');
const { renderNotifBanner } = require('./banner.js');
const wa = require('./wa.js');
const STORE_NAME = env.STORE_NAME || 'DAMSSTORE';
const DB_FILE = path.join(__dirname, 'data', 'db.json');
const AVATAR_MAX_CHARS = 400000; /* ±300 KB setelah base64 */

/* ================= DATABASE (file JSON sederhana) ================= */
function seedProducts() {
  return [
    { id: 'p1', name: 'Panel Bot WhatsApp', cat: 'Bot WA', price: 45000, inStock: true, icon: 'bot', img: null, type: 'file', links: [], desc: 'Panel bot WhatsApp siap pakai, instan dan otomatis.' },
    { id: 'p2', name: 'Script Premium Web', cat: 'Script', price: 120000, inStock: true, icon: 'code', img: null, type: 'file', links: [], desc: 'Script website premium lengkap dengan dokumentasi.' },
    { id: 'p3', name: 'Top Up Diamond 100', cat: 'Top Up Game', price: 20000, inStock: true, icon: 'gem', img: null, type: 'account', links: [], desc: 'Top up diamond game favoritmu, proses cepat.' },
    { id: 'p4', name: 'Akun Netflix Premium', cat: 'Akun Premium', price: 35000, inStock: false, icon: 'film', img: null, type: 'account', links: [], desc: 'Akun Netflix Premium 1 bulan dengan garansi aktif.' },
    { id: 'p5', name: 'Canva Pro 1 Bulan', cat: 'Akun Premium', price: 15000, inStock: true, icon: 'palette', img: null, type: 'account', links: [], desc: 'Akses penuh fitur Canva Pro selama 30 hari.' }
  ];
}

/* Token sesi tidak disimpan mentah: database hanya menyimpan hash SHA-256-nya */
const hashTok = t => crypto.createHash('sha256').update(String(t)).digest('hex');

function loadDb() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { return null; }
}
const db = loadDb() || { users: {}, sessions: {}, products: seedProducts(), categories: [], topups: [], transactions: [] };

/* Migrasi data lama: customLink (satu link) menjadi links (daftar link), dan kategori dikumpulkan dari produk */
function migrateDb() {
  if (!Array.isArray(db.categories)) db.categories = [];
  for (const p of db.products) {
    if (!Array.isArray(p.links)) p.links = p.customLink ? [String(p.customLink)] : [];
    delete p.customLink;
    if (p.cat && !db.categories.includes(p.cat)) db.categories.push(p.cat);
    p.popular = !!p.popular;
    /* Stok berupa jumlah. Data lama (hanya Tersedia/Habis) dimigrasi: habis = 0, tersedia = jumlah link atau 10 */
    if (!Number.isInteger(p.stock) || p.stock < 0) p.stock = p.inStock ? (p.type === 'file' && p.links.length ? p.links.length : 10) : 0;
    p.unlimited = !!p.unlimited;
    if (!Array.isArray(p.variants)) p.variants = [];
    p.variants = p.variants.filter(v => v && v.id && v.label).map(v => ({
      id: String(v.id), label: String(v.label), price: Math.max(0, parseInt(v.price, 10) || 0),
      stock: Number.isInteger(v.stock) && v.stock >= 0 ? v.stock : 0, unlimited: !!v.unlimited
    }));
    syncStock(p);
  }
  for (const u of Object.values(db.users)) {
    if (u.provider === 'google' && !u.googleEmail) u.googleEmail = u.email;
  }
  /* Admin lama tanpa email: isi dari ADMIN_EMAIL agar bisa masuk lewat OTP */
  if (env.ADMIN_EMAIL) for (const u of Object.values(db.users)) if (u.role === 'admin' && !u.email) u.email = env.ADMIN_EMAIL.trim().toLowerCase();
  /* Migrasi sesi lama: kunci sesi diganti hash-nya, token yang sudah ada tetap berlaku */
  if (!db.sessionsHashed) {
    const old = db.sessions || {};
    db.sessions = {};
    for (const [tok, uname] of Object.entries(old)) db.sessions[hashTok(tok)] = uname;
    db.sessionsHashed = true;
  }
}
migrateDb();

function saveDb() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

/* ================= PASSWORD ================= */
function hashPw(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
}
function checkPw(pw, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, h] = stored.split(':');
  const t = crypto.scryptSync(String(pw), salt, 64);
  const b = Buffer.from(h, 'hex');
  return b.length === t.length && crypto.timingSafeEqual(b, t);
}

/* Akun admin dibuat dari .env. Jika password di .env berubah (dan admin belum mengganti password
   lewat Edit Profil), hash di database ikut disamakan supaya login admin selalu sesuai .env. */
(function seedAdmin() {
  const username = (env.ADMIN_USERNAME || 'admin').toLowerCase();
  const pw = env.ADMIN_PASSWORD || 'ganti-password-ini';
  let admin = db.users[username] || Object.values(db.users).find(u => u.seedAdmin);
  /* Username admin dari .env diterapkan ke akun admin lama (mis. 'dams') agar bisa login dengan nilai .env */
  if (admin && admin.username !== username && !db.users[username]) {
    const old = admin.username;
    delete db.users[old];
    admin.username = username;
    db.users[username] = admin;
    for (const [h, u] of Object.entries(db.sessions)) if (u === old) db.sessions[h] = username;
    for (const list of [db.transactions, db.topups]) for (const t of list) if (t.username === old) t.username = username;
  }
  if (!admin) {
    admin = db.users[username] = { username, name: 'Admin ' + STORE_NAME, role: 'admin', provider: 'local', balance: 0 };
  }
  admin.seedAdmin = true;
  admin.role = 'admin';
  if (!admin.pwChanged && !checkPw(pw, admin.passwordHash)) admin.passwordHash = hashPw(pw);
  saveDb();
})();

/* Migrasi sekali jalan: akun Google lama berusername g_email@... diganti ke format baru (dams_g).
   Hanya akun yang usernamenya masih bawaan otomatis; username yang sudah diubah sendiri oleh user tidak disentuh. */
(function migrateGoogleUsernames() {
  let changed = 0;
  if (!Array.isArray(db.topups)) db.topups = [];
  if (!Array.isArray(db.transactions)) db.transactions = [];
  for (const u of Object.values(db.users)) {
    if (u.provider !== 'google' || !u.googleEmail || u.username !== 'g_' + u.googleEmail) continue;
    renameUser(u.username, googleUsername(u.googleEmail));
    changed++;
  }
  if (changed) { saveDb(); console.log('[migrasi] username Google diperbarui:', changed); }
})();

/* ================= TELEGRAM ================= */
const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

async function tgSend(chatId, text) {
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token || !chatId) return false;
  try {
    const r = await fetch(`${TG_API}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true })
    });
    return r.ok;
  } catch (e) {
    console.error('[telegram]', e.message);
    return false;
  }
}
const notifyOwner = text => tgSend(env.TELEGRAM_OWNER_ID, text);
/* Notif kanal (user baru, produk baru, transaksi) dikirim sebagai foto banner 16:9 dengan teks sebagai caption.
   Jika render atau kirim foto gagal, otomatis kembali ke pesan teks biasa. */
/* opts.img = gambar produk (data URL atau link http/https) untuk avatar bulat pada banner transaksi */
async function imgToDataUrl(src) {
  src = String(src || '');
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(src)) return src;
  if (!/^https?:\/\//i.test(src)) return null;
  try {
    const r = await fetch(src, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    const type = (r.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!/^image\/(png|jpe?g|webp|gif)$/.test(type)) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 5 * 1024 * 1024) return null;
    return `data:${type};base64,${buf.toString('base64')}`;
  } catch (e) { return null; }
}
/* Bingkai dekorasi untuk teks di bawah banner (Telegram dan WhatsApp) */
const FRAME_TOP = '╭➤─┈───┈──✦➤', FRAME_BOTTOM = '╰─➤─┈───┈───┈';
const frameText = text => [FRAME_TOP, ...String(text).split('\n').map(l => l.trim()).filter(Boolean).map(l => '┆ ' + l), FRAME_BOTTOM].join('\n');
const notifyChannel = async (text, opts = {}) => {
  const chat = env.TELEGRAM_CHANNEL_ID;
  const tgOn = !!(chat && env.TELEGRAM_BOT_TOKEN);
  const waOn = wa.canSend();
  if (!tgOn && !waOn) return false;
  let png = null;
  try {
    const img = opts.img ? await imgToDataUrl(opts.img) : null;
    png = renderNotifBanner(text, { img });
  } catch (e) { console.error('[banner] gagal render:', e.message); }
  /* Channel WhatsApp (nomor yang ditautkan di menu Kelola). Gagal kirim tidak mengganggu Telegram. */
  const waJob = waOn
    ? (png ? wa.sendBanner(png, text) : wa.sendText(wa.toWaText(text))).catch(e => console.error('[wa] kirim channel gagal:', e.message))
    : null;
  let tgRes = false;
  if (tgOn) {
    /* Teks dikirim sebagai kutipan (blockquote bawaan Telegram) */
    const framed = frameText(text);
    const quoted = `<blockquote>${framed}</blockquote>`;
    if (!png || framed.length > 1000) tgRes = await tgSend(chat, quoted);
    else tgRes = await tgSendPhoto(chat, png, quoted).catch(e => { console.error('[bot] kirim foto gagal:', e.message); return tgSend(chat, quoted); });
  }
  if (waJob) await waJob;
  return tgRes;
};
const productImg = p => (p && p.img) || null;
async function tgSendPhoto(chatId, png, caption) {
  const form = new FormData();
  form.append('chat_id', String(chatId));
  form.append('caption', caption);
  form.append('parse_mode', 'HTML');
  form.append('photo', new Blob([png], { type: 'image/png' }), 'banner.png');
  await tgCall('sendPhoto', form);
  return true;
}

/* ================= MELDAPAY ================= */
/* Endpoint, nama field, dan header bisa disesuaikan lewat .env sesuai dokumentasi Meldapay. */
async function meldaCreatePayment({ amount, externalId, description }) {
  const key = env.MELDAPAY_API_KEY;
  if (!key) throw new Error('MELDAPAY_API_KEY belum diisi di .env');
  const base = (env.MELDAPAY_BASE_URL || 'https://meldapay.com/api').replace(/\/$/, '');
  const route = env.MELDAPAY_CREATE_PATH || '/payments';
  const r = await fetch(base + route, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`
    },
    body: JSON.stringify({
      amount,
      external_id: externalId,
      description,
      callback_url: `${env.PUBLIC_URL}/api/webhook/meldapay`,
      return_url: `${env.PUBLIC_URL}/?topup=${externalId}`
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || data.error || `Meldapay error ${r.status}`);
  const d = data.data || data;
  return {
    paymentUrl: d.payment_url || d.checkout_url || d.url,
    providerId: d.id || d.payment_id || null
  };
}

function verifyWebhookSignature(req) {
  const secret = env.MELDAPAY_WEBHOOK_SECRET;
  if (!secret || !req.rawBody) return false;
  const header = (env.MELDAPAY_SIGNATURE_HEADER || 'x-meldapay-signature').toLowerCase();
  const sig = String(req.headers[header] || '').replace(/^sha256=/, '');
  const expected = crypto.createHmac('sha256', secret).update(req.rawBody).digest('hex');
  if (sig.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

/* ================= METODE PEMBAYARAN MANUAL (QRIS & e-wallet) ================= */
/* Semua diatur lewat .env. QRIS memakai URL foto, e-wallet memakai nomor akun owner. Metode yang tidak diisi tidak ditampilkan. */
function paymentMethods() {
  const out = [];
  const qris = String(env.PAYMENT_QRIS_URL || '').trim();
  if (/^(https?:\/\/|\/)\S+$/i.test(qris)) {
    out.push({ id: 'qris', label: 'QRIS', kind: 'image', value: qris, holder: String(env.PAYMENT_QRIS_NAME || '').trim() });
  }
  for (const [id, label] of [['dana', 'DANA'], ['ovo', 'OVO'], ['gopay', 'GoPay']]) {
    const num = String(env['PAYMENT_' + id.toUpperCase() + '_NUMBER'] || '').trim();
    if (!num) continue;
    out.push({ id, label, kind: 'number', value: num, holder: String(env['PAYMENT_' + id.toUpperCase() + '_NAME'] || '').trim() });
  }
  return out;
}
const methodLabel = id => (paymentMethods().find(m => m.id === id) || {}).label || String(id || '').toUpperCase();
const meldaEnabled = () => { const k = String(env.MELDAPAY_API_KEY || '').trim(); return !!k && !/^isi_/i.test(k); };
const PROOF_MAX_CHARS = 600000;

/* Bukti transfer hanya dikirim ke admin, tidak ikut ke daftar topup user */
function publicTopup(t) {
  const { proof, ...rest } = t;
  return { ...rest, hasProof: !!proof };
}

/* Tambah saldo dari topup yang sudah dibayar (dipakai webhook Meldapay dan persetujuan admin) */
function creditTopup(topup) {
  topup.status = 'success';
  topup.paidAt = new Date().toISOString();
  const user = db.users[topup.username];
  if (user) user.balance = (user.balance || 0) + topup.amount;
  saveDb();
  if (user) {
    notifyChannel(
      `<b>TOPUP SUKSES</b>\n` +
      `Store: ${esc(STORE_NAME)}\n` +
      `User: ${esc(user.name)} (@${esc(user.username)})\n` +
      `Metode: ${esc(topup.manual ? methodLabel(topup.method) : 'Meldapay')}\n` +
      `Nominal: ${rp(topup.amount)}\n` +
      `Ref: ${esc(topup.externalId)}\n` +
      `Waktu: ${new Date(topup.paidAt).toLocaleString('id-ID')}`
    );
  }
  return user;
}

/* ================= PRODUK, KATEGORI, LINK ================= */
const LINK_RE = /^https?:\/\/\S+$/i;

/* Terima daftar link dari array atau teks (satu link per baris). Hanya http/https yang diterima. */
function parseLinks(v) {
  const list = Array.isArray(v) ? v : String(v || '').split(/\r?\n/);
  const out = [];
  for (const raw of list) {
    const l = String(raw).trim();
    if (!l) continue;
    if (!LINK_RE.test(l)) throw new Error(`Link tidak valid: ${l.slice(0, 80)}`);
    if (!out.includes(l)) out.push(l);
  }
  return out;
}

/* Link yang sudah pernah dikirim ke pembeli tidak boleh masuk lagi ke daftar */
function soldLinks(productId) {
  return new Set(db.transactions.filter(t => t.productId === productId && t.deliveryLink).map(t => t.deliveryLink));
}

/* Stok: angka, atau unlimited (tidak terbatas). Produk dengan varian (mis. RAM) mengatur stok dan harga per varian. */
function avail(o) { return !!o.unlimited || o.stock > 0; }
/* Teks stok untuk notifikasi: jumlah, atau Unlimited. Produk bervarian: unlimited jika ada varian unlimited, selain itu total stok semua varian. */
function stockText(p) {
  const list = p.variants && p.variants.length ? p.variants : [p];
  if (list.some(o => o.unlimited)) return 'Unlimited';
  return String(list.reduce((n, o) => n + (Number(o.stock) || 0), 0));
}
function syncStock(p) {
  if (p.variants && p.variants.length) {
    for (const v of p.variants) v.inStock = avail(v);
    p.inStock = p.variants.some(v => v.inStock);
  } else {
    p.inStock = avail(p);
  }
}

/* Nama kategori yang sudah ada dipakai ulang (tidak membedakan huruf besar/kecil) */
function canonicalCat(name) {
  const hit = db.categories.find(c => c.toLowerCase() === name.toLowerCase());
  if (hit) return hit;
  db.categories.push(name);
  return name;
}

/* Link produk tidak pernah dikirim ke publik, hanya diberikan setelah transaksi */
/* Gambar produk yang tersimpan sebagai data URL (base64) tidak lagi ikut di /api/state (sangat besar dan dikirim ulang tiap refresh).
   Diganti link /api/product-img/:id yang bisa di-cache browser. Versi (v) berubah otomatis saat gambar diganti. */
const imgVer = new Map(); /* id -> { src, v } */
function productImgUrl(p) {
  const src = p.img;
  if (!src || !/^data:image\//i.test(src)) return src || null;
  let e = imgVer.get(p.id);
  if (!e || e.src !== src) {
    e = { src, v: require('crypto').createHash('md5').update(src).digest('hex').slice(0, 10) };
    imgVer.set(p.id, e);
  }
  return `/api/product-img/${encodeURIComponent(p.id)}?v=${e.v}`;
}
function publicProduct(p) {
  const { links, panel, rentInfo, files, ...rest } = p;
  if (rest.img) rest.img = productImgUrl(p);
  return rest;
}
/* Pengaturan panel ditampilkan ke admin tanpa kunci API: hanya tanda sudah diisi atau belum */
function adminProduct(p) {
  const fileList = (p.files || []).map(({ id, name, size }) => ({ id, name, size }));
  const img = p.img ? productImgUrl(p) : p.img;
  if (!p.panel) return { ...p, img, files: fileList };
  const c = p.panel;
  return { ...p, img, files: fileList, panel: {
    domain: c.domain || '', nestId: c.nestId || '', eggId: c.eggId || '', locationId: c.locationId || '',
    nextId: c.nextId || 1, prefix: c.prefix || 'DAMS', memory: c.memory ?? 0, disk: c.disk ?? 0, cpu: c.cpu ?? 0,
    capikeySet: !!c.capikey, apikeySet: !!c.apikey
  } };
}

function handle(v) { return String(v || '').replace(/^@/, '').trim(); }

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  const username = token && db.sessions[hashTok(token)];
  const user = username && db.users[username];
  if (!user) return res.status(401).json({ error: 'Silakan masuk terlebih dahulu' });
  req.user = user;
  req.token = token;
  next();
}
function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Khusus admin' });
  next();
}
function newSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  db.sessions[hashTok(token)] = username;
  saveDb();
  return token;
}
function publicUser(u) {
  return { username: u.username, name: u.name, email: u.email || null, role: u.role, provider: u.provider, balance: u.balance || 0, avatar: u.avatar || null, hasPassword: !!u.passwordHash, telegramLinked: !!u.telegramChatId, emailVerified: !!u.emailVerified };
}

/* ================= FILE PRODUK ================= */
const FILES_DIR = path.join(path.dirname(DB_FILE), 'files');
const UPLOAD_TMP = path.join(path.dirname(DB_FILE), 'tmp');
fs.mkdirSync(UPLOAD_TMP, { recursive: true });
for (const f of fs.readdirSync(UPLOAD_TMP)) { try { fs.unlinkSync(path.join(UPLOAD_TMP, f)); } catch (_) {} } /* bersihkan sisa upload yang gagal */
function removeTmp(p) { if (p) { try { fs.unlinkSync(p); } catch (_) {} } }
const ALLOWED_EXT = new Set(['apk', 'zip', 'rar', '7z', 'tar', 'gz', 'py', 'js', 'ts', 'jsx', 'tsx', 'json', 'html', 'css', 'php', 'java', 'kt', 'c', 'cpp', 'h', 'cs', 'go', 'rs', 'rb', 'sql', 'txt', 'md', 'pdf', 'xml', 'yml', 'yaml', 'csv', 'sh', 'lua', 'dart', 'swift']);
/* Batas unduh diatur owner: global (db.settings.downloads) dan bisa ditimpa per produk (product.dlMax).
   max 0 = tanpa batas. Pengaturan hanya berlaku untuk pembelian baru. */
function dlDays() { const d = db.settings && db.settings.downloads; return Number.isInteger(d && d.days) ? d.days : 7; }
function dlMaxGlobal() { const d = db.settings && db.settings.downloads; return Number.isInteger(d && d.max) ? d.max : 5; }
function dlMaxFor(product) { return Number.isInteger(product && product.dlMax) ? product.dlMax : dlMaxGlobal(); }

/* File disimpan dengan nama acak. File yang berbahaya (.exe, .bat, .msi, dll.) tidak diizinkan. */
/* srcPath = file sementara hasil upload (disk). Dipindah ke folder file produk tanpa dimuat ke memori. */
/* Nama tampilan dari form: ekstensi dipaksa mengikuti file asli supaya jenis file tidak berubah */
function cleanDisplayName(raw, ext) {
  const s = path.basename(String(raw || '')).replace(/[^\w.\- ()\[\]]/g, '_').trim();
  const base = s.replace(/\.[^.]*$/, '').trim().slice(0, 100);
  return (base || 'file') + ext;
}
function saveProductFile(product, srcPath, originalName, size, displayName) {
  const ext = path.extname(String(originalName || '')).slice(1).toLowerCase();
  if (!ALLOWED_EXT.has(ext)) { removeTmp(srcPath); throw new Error('Jenis file tidak diizinkan: .' + ext); }
  if (!size) { removeTmp(srcPath); throw new Error('File kosong'); }
  fs.mkdirSync(FILES_DIR, { recursive: true });
  const id = crypto.randomBytes(12).toString('hex');
  const stored = id + '.' + ext;
  const dest = path.join(FILES_DIR, stored);
  try { fs.renameSync(srcPath, dest); }
  catch (_) { fs.copyFileSync(srcPath, dest); removeTmp(srcPath); }
  try { fs.chmodSync(dest, 0o600); } catch (_) {}
  const name = displayName ? cleanDisplayName(displayName, '.' + ext) : path.basename(String(originalName)).replace(/[^\w.\- ()\[\]]/g, '_').slice(0, 120);
  const entry = { id, name, stored, size };
  product.files = [...(product.files || []), entry];
  saveDb();
  return entry;
}

/* Setelah pesanan file berhasil: buat link unduh untuk setiap file produk, lalu kirim ke Telegram jika terhubung */
function attachDownloads(trx, product) {
  if (!product || !(product.files || []).length) return;
  trx.downloads = product.files.map(f => ({
    token: crypto.randomBytes(24).toString('hex'), fileId: f.id, name: f.name, size: f.size, stored: f.stored,
    expiresAt: Date.now() + dlDays() * 864e5, max: dlMaxFor(product), count: 0
  }));
  sendFilesToTelegram(trx).catch(e => console.error('[bot] kirim file', e.message));
}

/* ================= BOT TELEGRAM ================= */
const TG_API = env.TELEGRAM_API_BASE || 'https://api.telegram.org';
let botUsername = '';
let tgOffset = 0;

async function tgCall(method, body) {
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error('Bot belum aktif');
  const isForm = body instanceof FormData;
  const r = await fetch(`${TG_API}/bot${token}/${method}`, {
    method: 'POST',
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body: isForm ? body : JSON.stringify(body || {})
  });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw new Error(j.description || 'Telegram error');
  return j.result;
}

async function tgInit() {
  if (!env.TELEGRAM_BOT_TOKEN) return;
  try {
    const me = await tgCall('getMe');
    botUsername = me.username;
    console.log('[bot] aktif sebagai @' + botUsername);
    pollTelegram();
  } catch (e) {
    console.error('[bot] gagal mengaktifkan bot:', e.message);
  }
}

async function pollTelegram() {
  for (;;) {
    try {
      const updates = await tgCall('getUpdates', { offset: tgOffset, timeout: 25, allowed_updates: ['message'] });
      for (const u of updates) {
        tgOffset = u.update_id + 1;
        if (u.message) await handleTgMessage(u.message).catch(e => console.error('[bot]', e.message));
      }
    } catch (e) {
      console.error('[bot] polling:', e.message);
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}

async function handleTgMessage(m) {
  const chatId = m.chat.id;
  const reply = t => tgSend(chatId, t);
  const text = (m.text || '').trim();
  const isOwner = String(m.from.id) === String(env.TELEGRAM_OWNER_ID);

  if (text.startsWith('/code')) {
    if (!isOwner) return reply('Perintah ini khusus owner.');
    const parts = text.trim().split(/\s+/);
    const list = db.coupons || [];
    if (parts.length === 1) {
      return reply(list.length
        ? list.map(c => `${c.code}: ${couponValueText(c)} · ${c.active ? 'AKTIF' : 'NONAKTIF'} · ${c.used || 0}${c.maxUses ? '/' + c.maxUses : ''} klaim${c.minPurchase ? ' · min ' + rp(c.minPurchase) : ''}${c.expiresAt ? ' · s/d ' + fmtDate(c.expiresAt) : ''}`).join('\n')
        : 'Belum ada kode diskon.\nContoh: /code HEMAT10 10% 50 10000 7');
    }
    const code = parts[1].toUpperCase();
    const arg = (parts[2] || '').toLowerCase();
    const cp = couponFind(code);
    if (arg === 'del') {
      if (!cp) return reply('Kode ' + code + ' tidak ditemukan.');
      db.coupons = list.filter(x => x !== cp); saveDb();
      return reply('Kode ' + code + ' dihapus.');
    }
    if (arg === 'on' || arg === 'off') {
      if (!cp) return reply('Kode ' + code + ' tidak ditemukan.');
      cp.active = arg === 'on'; saveDb();
      return reply('Kode ' + code + ' sekarang ' + (cp.active ? 'AKTIF' : 'NONAKTIF') + '.');
    }
    /* /code KODE NILAI [klaim] [minbelanja] [hari]  - NILAI: 15 atau 15% = persen, rp10000 = nominal */
    const isFixed = /^rp/i.test(parts[2] || '');
    const r = couponUpsert({ code, type: isFixed ? 'fixed' : 'percent', value: parts[2], maxUses: parts[3], minPurchase: parts[4], days: parts[5], active: true });
    if (r.error) return reply(r.error + '\nFormat: /code KODE NILAI [klaim] [minbelanja] [hari]\nContoh: /code HEMAT10 15% 3 10000 5\nNominal: /code HEMAT rp5000 3 10000 5');
    notifyCoupon(r.coupon, r.isNew);
    return reply(`Kode ${r.coupon.code} diatur: ${couponValueText(r.coupon)}, klaim ${r.coupon.maxUses || 'tanpa batas'}, min belanja ${r.coupon.minPurchase ? rp(r.coupon.minPurchase) : '-'}, masa aktif ${couponMasaAktif(r.coupon)}, status AKTIF.`);
  }
  if (text.startsWith('/backup')) {
    if (!isOwner) return reply('Perintah ini khusus owner.');
    if (backupBusy) return reply('Backup sedang berjalan, tunggu sampai selesai.');
    sendBackupToTelegram(chatId); /* berjalan di latar belakang */
    return;
  }

  if (text.startsWith('/start')) {
    const code = text.split(/\s+/)[1];
    if (!code) return reply('Halo! Untuk menerima file pesanan, buka menu Profil di website DAMSSTORE, lalu tekan tombol Hubungkan Telegram.');
    const u = Object.values(db.users).find(x => x.telegramLink && x.telegramLink.code === code);
    if (!u || Date.now() > u.telegramLink.exp) return reply('Kode tidak valid atau sudah kedaluwarsa. Buat kode baru di website.');
    u.telegramChatId = String(chatId);
    delete u.telegramLink;
    saveDb();
    return reply(`Akun ${esc(u.name)} berhasil dihubungkan. File pesanan akan dikirim ke chat ini.`);
  }

  /* Owner mengirim file ke bot dengan caption #ID_PRODUK, misalnya #p5 */
  if (isOwner && m.document) {
    const pm = (m.caption || '').match(/#([a-z0-9]+)/i);
    const product = pm && db.products.find(p => p.id === pm[1].toLowerCase());
    if (!product) return reply('Tambahkan #ID_PRODUK di caption file. Contoh: #p5');
    if (m.document.file_size > 20 * 1024 * 1024) return reply('File lebih dari 20 MB tidak bisa diunduh lewat bot. Upload lewat Dashboard.');
    try {
      const f = await tgCall('getFile', { file_id: m.document.file_id });
      const fr = await fetch(`${TG_API}/file/bot${env.TELEGRAM_BOT_TOKEN}/${f.file_path}`);
      if (!fr.ok) throw new Error('Gagal mengunduh file dari Telegram');
      const buf = Buffer.from(await fr.arrayBuffer());
      const tmp = path.join(UPLOAD_TMP, crypto.randomBytes(16).toString('hex'));
      fs.writeFileSync(tmp, buf);
      const saved = saveProductFile(product, tmp, m.document.file_name || 'file', buf.length);
      return reply(`File "${esc(saved.name)}" tersimpan untuk ${esc(product.name)}.`);
    } catch (e) {
      return reply('Gagal menyimpan file: ' + esc(e.message));
    }
  }
  if (text.startsWith('/')) return reply('Perintah yang tersedia: /start untuk menghubungkan akun.');
}

/* Kirim file pesanan ke chat Telegram pembeli (jika sudah terhubung) */
async function sendFilesToTelegram(trx) {
  const u = db.users[trx.username];
  if (!u || !u.telegramChatId || !env.TELEGRAM_BOT_TOKEN) return;
  for (const d of trx.downloads || []) {
    if (d.size > 45 * 1024 * 1024) { console.log('[bot] file terlalu besar untuk Telegram, unduh dari website:', d.name); continue; }
    try {
      const buf = fs.readFileSync(path.join(FILES_DIR, d.stored));
      const fd = new FormData();
      fd.append('chat_id', u.telegramChatId);
      fd.append('caption', `Pesanan ${trx.id}: ${trx.name}`);
      fd.append('document', new Blob([buf]), d.name);
      await tgCall('sendDocument', fd);
    } catch (e) {
      console.error('[bot] kirim file gagal:', e.message);
    }
  }
}

/* Sensor email untuk notifikasi channel (Telegram/WhatsApp).
   damssky@gmail.com -> da***ky@gmail.com, damssky0612@gmail.com -> da***ky0612@gmail.com
   Aturan: 2 huruf awal + *** + 2 huruf akhir (bagian huruf), angka di ujung tetap ditampilkan. */
function censorEmail(email) {
  const e = String(email || '').trim();
  const at = e.lastIndexOf('@');
  if (at < 1) return e || '-';
  const local = e.slice(0, at), domain = e.slice(at);
  const digits = (local.match(/\d+$/) || [''])[0];
  const letters = local.slice(0, local.length - digits.length);
  if (!letters) return '***' + digits + domain;
  if (letters.length <= 4) return letters[0] + '***' + digits + domain;
  return letters.slice(0, 2) + '***' + letters.slice(-2) + digits + domain;
}
function userNotif(u, via) {
  /* Email selalu disensor (Google maupun daftar manual). Akun Google lama yang namanya berupa email dipotong jadi bagian sebelum @ */
  const name = u.provider === 'google' ? String(u.name || '').split('@')[0] : u.name;
  /* <code> menjaga tanda * tetap tampil apa adanya (di WhatsApp * bisa dianggap format tebal) */
  const mailOut = u.email ? `<code>${esc(censorEmail(u.email))}</code>` : '-';
  return `<b>USER BARU DAFTAR</b>\nNama: ${esc(name)}\nUsername: ${esc(u.username)}\nEmail: ${mailOut}\nVia: ${esc(via)}`;
}

/* ================= APP ================= */
const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
const isHttps = (env.PUBLIC_URL || '').startsWith('https://');
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net https://accounts.google.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "connect-src 'self' https://oauth2.googleapis.com https://accounts.google.com",
  "frame-src https://accounts.google.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"
].join('; ');
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  if (isHttps) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

/* Pembatas percobaan sederhana di memori (per IP atau kunci khusus). Cukup untuk satu instance server. */
const hits = new Map();
function rateLimit({ windowMs, max, name, keyFn }) {
  return (req, res, next) => {
    const key = name + ':' + (keyFn ? keyFn(req) : req.ip);
    const now = Date.now();
    let e = hits.get(key);
    if (!e || now > e.reset) { e = { count: 0, reset: now + windowMs }; hits.set(key, e); }
    e.count++;
    if (e.count > max) {
      res.setHeader('Retry-After', String(Math.ceil((e.reset - now) / 1000)));
      return res.status(429).json({ error: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' });
    }
    next();
  };
}
setInterval(() => { const now = Date.now(); for (const [k, e] of hits) if (now > e.reset) hits.delete(k); }, 60e3).unref();
app.use(express.json({
  limit: '4mb',
  verify: (req, res, buf) => { req.rawBody = buf; }
}));
/* Kompresi gzip untuk JSON/teks/JS/CSS (tanpa dependensi tambahan) */
const zlib = require('zlib');
app.use((req, res, next) => {
  if (req.method === 'HEAD' || !/\bgzip\b/.test(req.headers['accept-encoding'] || '')) return next();
  const w = res.write.bind(res), e = res.end.bind(res);
  let gz = null, decided = false;
  const decide = () => {
    decided = true;
    const type = String(res.getHeader('Content-Type') || '');
    if (res.getHeader('Content-Encoding') || res.statusCode === 204 || res.statusCode === 304) return;
    if (!/json|text\/(html|css|plain)|javascript|xml|svg/i.test(type)) return;
    gz = zlib.createGzip({ level: 5 });
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.removeHeader('Content-Length');
    gz.on('data', c => w(c));
    gz.on('drain', () => res.emit('drain')); /* teruskan sinyal drain agar pipe() tidak macet */
    gz.on('end', () => e());
  };
  res.write = (chunk, enc, cb) => { if (!decided) decide(); return gz ? gz.write(chunk, enc, cb) : w(chunk, enc, cb); };
  res.end = (chunk, enc, cb) => {
    if (!decided) decide();
    if (!gz) return e(chunk, enc, cb);
    if (typeof chunk === 'function') { chunk = null; }
    if (chunk) gz.write(chunk, typeof enc === 'string' ? enc : undefined);
    gz.end();
    return res;
  };
  next();
});
/* Gambar produk (data URL di database) disajikan sebagai file biasa agar bisa di-cache browser */
app.get('/api/product-img/:id', (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  const m = p && String(p.img || '').match(/^data:(image\/(?:png|jpe?g|webp|gif));base64,(.+)$/is);
  if (!m) return res.status(404).end();
  res.set('Content-Type', m[1].toLowerCase());
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.end(Buffer.from(m[2], 'base64'));
});
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, file) {
    if (/\.(html|js|css)$/i.test(file)) res.setHeader('Cache-Control', 'no-cache'); /* dicek ke server, 304 jika tidak berubah */
    else res.setHeader('Cache-Control', 'public, max-age=604800'); /* gambar, video, font: 7 hari */
  }
}));
app.use('/api', rateLimit({ windowMs: 60e3, max: 240, name: 'api' }));

/* ---------- Konfigurasi & state publik ---------- */
app.get('/api/state', (req, res) => {
  let user = null;
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (token && db.sessions[hashTok(token)] && db.users[db.sessions[hashTok(token)]]) user = db.users[db.sessions[hashTok(token)]];

  res.json({
    config: {
      storeName: STORE_NAME,
      googleClientId: env.GOOGLE_CLIENT_ID || '',
      downloads: { max: dlMaxGlobal(), days: dlDays() },
      telegramBot: botUsername || '',
      payments: paymentMethods(),
      meldapay: meldaEnabled(),
      socials: {
        whatsapp: env.OWNER_WHATSAPP ? `https://wa.me/${env.OWNER_WHATSAPP.replace(/\D/g, '')}` : '',
        instagram: env.OWNER_INSTAGRAM ? `https://instagram.com/${handle(env.OWNER_INSTAGRAM)}` : '',
        telegram: env.OWNER_TELEGRAM ? `https://t.me/${handle(env.OWNER_TELEGRAM)}` : '',
        tiktok: env.OWNER_TIKTOK ? `https://www.tiktok.com/@${handle(env.OWNER_TIKTOK)}` : ''
      }
    },
    me: user ? publicUser(user) : null,
    categories: db.categories,
    products: db.products.map(publicProduct),
    transactions: user ? db.transactions.filter(t => t.username === user.username).slice().reverse().map(publicTrx) : [],
    topups: user ? db.topups.filter(t => t.username === user.username).slice().reverse().map(publicTopup) : []
  });
});

/* ---------- Auth ---------- */

/* ---------- Login & daftar dengan OTP lewat SMTP ---------- */
const OTP_TTL = 5 * 60e3;
const OTP_MAX_TRY = 5;
const OTP_COOLDOWN = 30e3;
const pendingAuth = new Map(); /* pendingId -> data pendaftaran/login yang menunggu OTP (hanya di memori) */
setInterval(() => { const now = Date.now(); for (const [k, p] of pendingAuth) if (now > p.expires + 60e3) pendingAuth.delete(k); }, 60e3).unref();

function smtpEnabled() { return !!(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS); }
/* Jika BREVO_API_KEY diisi, email dikirim lewat API HTTP Brevo (HTTPS, tidak diblokir Railway) */
function brevoApiEnabled() { return !!env.BREVO_API_KEY; }

function parseFrom(v) {
  const m = String(v || '').match(/^\s*"?([^<"]*?)"?\s*<([^>]+)>\s*$/);
  if (m) return { name: m[1].trim() || STORE_NAME, email: m[2].trim() };
  return { name: STORE_NAME, email: String(v || env.SMTP_USER || '').trim() };
}

async function sendViaBrevoApi({ to, subject, html }) {
  const from = parseFrom(env.SMTP_FROM || env.SMTP_USER);
  const url = env.BREVO_API_URL || 'https://api.brevo.com/v3/smtp/email';
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: from, to: [{ email: to }], subject, htmlContent: html })
  });
  if (!r.ok) {
    let detail = '';
    try { detail = (await r.json()).message || ''; } catch (_) {}
    const err = new Error(detail || `HTTP ${r.status}`);
    err.code = r.status === 401 ? 'BREVO_AUTH' : 'BREVO_HTTP';
    err.status = r.status;
    throw err;
  }
  return true;
}
let mailer = null;
function getMailer() {
  if (!mailer) {
    const nodemailer = require('nodemailer');
    const port = Number(env.SMTP_PORT) || 587;
    mailer = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      /* Port 465 = SSL langsung; port 587 = STARTTLS (otomatis) */
      secure: port === 465 || String(env.SMTP_SECURE || '').toLowerCase() === 'true',
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      /* Jangan menggantung lama kalau server SMTP tidak bisa dihubungi */
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000
    });
  }
  return mailer;
}

/* Pesan error SMTP yang mudah dipahami untuk pemilik toko */
function smtpErrorMessage(e) {
  if (e && e.code === 'BREVO_AUTH') return 'API key Brevo ditolak. Cek BREVO_API_KEY di Railway (harus API key, bukan SMTP key).';
  if (e && e.code === 'BREVO_HTTP') return `Brevo API menolak pengiriman: ${String(e.message).slice(0, 160)}. Pastikan email pengirim (SMTP_FROM) sudah Verified di Brevo.`;
  const code = e && (e.code || e.responseCode);
  if (code === 'EAUTH' || e.responseCode === 535) return 'Login SMTP ditolak. Cek SMTP_USER dan SMTP_PASS (Gmail wajib pakai App Password).';
  if (['ECONNECTION', 'ETIMEDOUT', 'ESOCKET', 'ECONNREFUSED', 'ENOTFOUND', 'EDNS'].includes(code)) return `Tidak bisa terhubung ke server SMTP (kode: ${code}). Cek SMTP_HOST dan SMTP_PORT.`;
  const msg = String(e && e.message || '');
  if (/5\.7\.1|553|sender|from/i.test(msg) && /sender|from|not (?:authorized|allowed)|rejected/i.test(msg)) return 'Email pengirim (SMTP_FROM) ditolak server. Untuk Gmail, SMTP_FROM harus sama dengan SMTP_USER.';
  if (msg.includes('certificate')) return 'Sertifikat SMTP tidak valid. Cek SMTP_HOST.';
  return 'Gagal mengirim email: ' + (e && e.message ? e.message.slice(0, 160) : 'error tidak diketahui');
}
const maskEmail = e => { const [l, d] = String(e).split('@'); return l.slice(0, 2) + '*'.repeat(Math.max(2, l.length - 2)) + '@' + d; };
const otpHash = (id, code) => crypto.createHash('sha256').update(id + ':' + code).digest('hex');
const newCode = () => String(crypto.randomInt(100000, 1000000));

async function sendOtpMail(to, name, code, label) {
  if (!smtpEnabled() && !brevoApiEnabled()) {
    /* SMTP belum diisi: kode tetap wajib dimasukkan, hanya dicetak di log server (untuk tes lokal) */
    console.log(`[OTP] ${label} untuk ${to}: ${code}`);
    return;
  }
  const html = `
    <div style="background:#050b14;color:#e8fbff;padding:28px;font-family:Inter,Arial,sans-serif">
      <div style="max-width:480px;margin:0 auto;background:#0b1626;border:1px solid rgba(0,229,255,.35);border-radius:16px;padding:26px">
        <h2 style="margin:0 0 6px;color:#00e5ff;letter-spacing:2px">${esc(STORE_NAME)}</h2>
        <p style="margin:0 0 16px;color:#7fa9b8;font-size:14px">Kode verifikasi ${esc(label)}</p>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.6">Halo <b>${esc(name || 'Pelanggan')}</b>, gunakan kode berikut:</p>
        <div style="text-align:center;letter-spacing:10px;font-size:30px;font-weight:700;color:#00e5ff;background:rgba(0,229,255,.1);border:1px solid rgba(0,229,255,.4);border-radius:12px;padding:14px">${code}</div>
        <p style="margin:16px 0 0;color:#7fa9b8;font-size:12px">Kode berlaku 5 menit. Jangan bagikan kode ini kepada siapa pun.</p>
      </div>
    </div>`;
  const subject = `[${STORE_NAME}] Kode ${label}: ${code}`;
  if (brevoApiEnabled()) return sendViaBrevoApi({ to, subject, html });
  await getMailer().sendMail({
    from: env.SMTP_FROM || `"${STORE_NAME}" <${env.SMTP_USER}>`,
    to,
    subject,
    html
  });
}

function emailInUse(email, exceptUsername) {
  return Object.values(db.users).some(x => x.username !== exceptUsername && (x.email || '').toLowerCase() === email);
}
function adminEmailList() { return (env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean); }

/* Membuat kode baru untuk satu sesi pendaftaran/login, lalu mengirimnya ke email */
async function startOtp(data, label, res, extra = {}) {
  const pid = crypto.randomBytes(16).toString('hex');
  const code = newCode();
  pendingAuth.set(pid, { ...data, codeHash: otpHash(pid, code), expires: Date.now() + OTP_TTL, tries: 0, lastSent: Date.now() });
  try {
    await sendOtpMail(data.email, data.name, code, label);
  } catch (e) {
    pendingAuth.delete(pid);
    console.error('[smtp] gagal kirim OTP ke', data.email, '-', e.code || '', e.message);
    return res.status(502).json({ error: smtpErrorMessage(e) });
  }
  res.json({ pendingId: pid, maskedEmail: maskEmail(data.email), expiresIn: OTP_TTL / 1000, ...extra });
}

app.post('/api/auth/register', rateLimit({ windowMs: 60 * 60e3, max: 10, name: 'register' }), (req, res) => {
  const name = String(req.body.name || '').trim();
  const username = String(req.body.username || '').trim().toLowerCase();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !username || !email || password.length < 8) return res.status(400).json({ error: 'Nama, username, email, dan password (min. 8 karakter) wajib diisi' });
  if (name.length > 40) return res.status(400).json({ error: 'Nama terlalu panjang (maks. 40 karakter)' });
  if (password.length > 128) return res.status(400).json({ error: 'Password terlalu panjang (maks. 128 karakter)' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Format email tidak valid' });
  if (!/^[a-z0-9_.]{3,20}$/.test(username)) return res.status(400).json({ error: 'Username hanya huruf, angka, titik, atau underscore (3-20 karakter)' });
  if (db.users[username]) return res.status(409).json({ error: 'Username sudah dipakai' });
  if (emailInUse(email)) return res.status(409).json({ error: 'Email sudah terdaftar. Silakan masuk.' });
  startOtp({ purpose: 'register', name, username, email, passwordHash: hashPw(password) }, 'Pendaftaran', res, { purpose: 'register' });
});

app.post('/api/auth/login', rateLimit({ windowMs: 15 * 60e3, max: 10, name: 'login', keyFn: req => req.ip + '|' + String(req.body.identifier || '').toLowerCase() }), (req, res) => {
  /* Masuk langsung dengan username/email + password. OTP hanya dipakai saat daftar akun baru. */
  const id = String(req.body.identifier || '').trim().toLowerCase();
  const user = id.includes('@')
    ? Object.values(db.users).find(u => (u.email || '').toLowerCase() === id)
    : db.users[id];
  if (!user || !checkPw(req.body.password, user.passwordHash)) return res.status(401).json({ error: 'Username/email atau password salah' });
  res.json({ token: newSession(user.username), me: publicUser(user) });
});

app.post('/api/auth/verify', rateLimit({ windowMs: 15 * 60e3, max: 40, name: 'verify' }), (req, res) => {
  const pid = String(req.body.pendingId || '');
  const code = String(req.body.code || '').trim();
  const p = pendingAuth.get(pid);
  if (!p || Date.now() > p.expires) { pendingAuth.delete(pid); return res.status(400).json({ error: 'Kode sudah tidak berlaku. Minta kode baru.' }); }
  if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Kode OTP harus 6 digit' });
  const ok = crypto.timingSafeEqual(Buffer.from(otpHash(pid, code)), Buffer.from(p.codeHash));
  if (!ok) {
    p.tries++;
    if (p.tries >= OTP_MAX_TRY) { pendingAuth.delete(pid); return res.status(429).json({ error: 'Terlalu banyak kode salah. Ulangi dari awal.' }); }
    return res.status(400).json({ error: `Kode salah. Sisa percobaan: ${OTP_MAX_TRY - p.tries}` });
  }
  pendingAuth.delete(pid); /* OTP hanya bisa dipakai sekali */

  let user;
  if (p.purpose === 'register') {
    if (db.users[p.username]) return res.status(409).json({ error: 'Username sudah dipakai' });
    if (emailInUse(p.email)) return res.status(409).json({ error: 'Email sudah terdaftar. Silakan masuk.' });
    user = db.users[p.username] = { username: p.username, name: p.name, email: p.email, emailVerified: true, role: 'user', provider: 'local', passwordHash: p.passwordHash, balance: 0 };
    notifyChannel(userNotif(user, 'Username & password (OTP email)'));
  } else {
    user = db.users[p.username];
    if (!user) return res.status(404).json({ error: 'Akun tidak ditemukan' });
    user.emailVerified = true;
  }
  if (adminEmailList().includes((user.email || '').toLowerCase())) user.role = 'admin';
  saveDb();
  res.json({ token: newSession(user.username), me: publicUser(user) });
});

app.post('/api/auth/resend', rateLimit({ windowMs: 15 * 60e3, max: 10, name: 'resend' }), async (req, res) => {
  const pid = String(req.body.pendingId || '');
  const p = pendingAuth.get(pid);
  if (!p) return res.status(400).json({ error: 'Sesi sudah berakhir. Ulangi dari awal.' });
  if (Date.now() - p.lastSent < OTP_COOLDOWN) return res.status(429).json({ error: 'Tunggu 30 detik sebelum kirim ulang.' });
  const code = newCode();
  p.codeHash = otpHash(pid, code);
  p.expires = Date.now() + OTP_TTL;
  p.tries = 0;
  p.lastSent = Date.now();
  try {
    await sendOtpMail(p.email, p.name, code, p.purpose === 'register' ? 'Pendaftaran' : 'Masuk');
  } catch (e) {
    console.error('[smtp] gagal kirim ulang OTP ke', p.email, '-', e.code || '', e.message);
    return res.status(502).json({ error: smtpErrorMessage(e) });
  }
  res.json({ ok: true, maskedEmail: maskEmail(p.email) });
});

/* Login Google: credential (ID token) dicek ke server Google, lalu dibuat sesi */
app.post('/api/auth/google', rateLimit({ windowMs: 15 * 60e3, max: 30, name: 'google' }), async (req, res) => {
  const credential = String(req.body.credential || '');
  const accessToken = String(req.body.accessToken || '');
  if (!credential && !accessToken) return res.status(400).json({ error: 'Credential Google kosong' });
  try {
    let info;
    if (credential) {
      /* Jalur lama: id_token dari tombol Google Identity */
      const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
      info = await r.json();
      if (!r.ok || info.aud !== env.GOOGLE_CLIENT_ID || !info.email || info.email_verified !== 'true') {
        return res.status(401).json({ error: 'Verifikasi Google gagal' });
      }
    } else {
      /* Jalur baru: access token dari Token Client (pilih akun setiap kali) */
      const tr = await fetch('https://oauth2.googleapis.com/tokeninfo?access_token=' + encodeURIComponent(accessToken));
      const t = await tr.json();
      if (!tr.ok || (t.aud !== env.GOOGLE_CLIENT_ID && t.azp !== env.GOOGLE_CLIENT_ID) || !String(t.scope || '').includes('email')) {
        return res.status(401).json({ error: 'Verifikasi Google gagal' });
      }
      const ur = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: 'Bearer ' + accessToken } });
      if (!ur.ok) return res.status(401).json({ error: 'Verifikasi Google gagal' });
      info = await ur.json();
      if (!info.email || (info.email_verified !== true && info.email_verified !== 'true')) {
        return res.status(401).json({ error: 'Email Google belum terverifikasi' });
      }
    }
    const email = info.email.toLowerCase();
    const adminEmails = (env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase());
    let user = Object.values(db.users).find(u => u.provider === 'google' && u.googleEmail === email);
    if (!user) {
      const key = googleUsername(email);
      user = db.users[key] = { username: key, email, googleEmail: email, name: info.name || email.split('@')[0], role: 'user', provider: 'google', balance: 0, emailVerified: true };
      notifyChannel(userNotif(user, 'Google'), { img: info.picture || null });
    }
    user.role = adminEmails.includes(email) ? 'admin' : 'user';
    /* Foto profil selalu disamakan dengan foto akun Google setiap login. Tanpa foto dari Google, foto lama dihapus. */
    if (info.picture) user.avatar = String(info.picture);
    else delete user.avatar;
    saveDb();
    res.json({ token: newSession(user.username), me: publicUser(user) });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi Google' });
  }
});

app.post('/api/auth/logout', auth, (req, res) => {
  delete db.sessions[hashTok(req.token)];
  saveDb();
  res.json({ ok: true });
});

/* ---------- Foto profil (user dan admin) ---------- */
app.patch('/api/me/avatar', auth, (req, res) => {
  const img = req.body.img;
  if (img === null || img === '') {
    delete req.user.avatar;
  } else {
    if (typeof img !== 'string' || !/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(img)) {
      return res.status(400).json({ error: 'File harus berupa gambar (PNG, JPG, WEBP, atau GIF)' });
    }
    if (img.length > AVATAR_MAX_CHARS) return res.status(400).json({ error: 'Ukuran foto terlalu besar' });
    const head = Buffer.from(img.split(',')[1].slice(0, 24), 'base64');
    const sig = head[0] === 0x89 && head[1] === 0x50 || head[0] === 0xFF && head[1] === 0xD8 || head.slice(0, 4).toString('latin1') === 'RIFF' || head.slice(0, 3).toString('latin1') === 'GIF';
    if (!sig) return res.status(400).json({ error: 'Isi file bukan gambar yang valid' });
    req.user.avatar = img;
  }
  saveDb();
  res.json({ me: publicUser(req.user) });
});

/* ---------- Edit profil: nama, username, email, password ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Username akun Google: bagian depan email + "_g", contoh dams@gmail.com jadi dams_g.
   Jika sudah dipakai, ditambah angka: dams2_g. Hanya huruf kecil, angka, titik, underscore (maks 20). */
function googleUsername(email) {
  let base = String(email || '').split('@')[0].toLowerCase().replace(/[^a-z0-9_.]/g, '_').slice(0, 16) || 'user';
  let name = base + '_g';
  for (let n = 2; db.users[name]; n++) name = base.slice(0, 18 - String(n).length) + n + '_g';
  return name;
}

function renameUser(oldName, newName) {
  const u = db.users[oldName];
  delete db.users[oldName];
  u.username = newName;
  db.users[newName] = u;
  for (const t in db.sessions) if (db.sessions[t] === oldName) db.sessions[t] = newName;
  for (const t of db.transactions) if (t.username === oldName) t.username = newName;
  for (const t of db.topups) if (t.username === oldName) t.username = newName;
}

app.patch('/api/me/profile', auth, (req, res) => {
  const u = req.user;
  const b = req.body || {};
  const fail = (code, msg) => res.status(code).json({ error: msg });

  /* Validasi semua dulu, baru ubah data, supaya tidak ada perubahan setengah jalan */
  let name = u.name, email = u.email || null, newUsername = u.username;

  if ('name' in b) {
    name = String(b.name || '').trim().replace(/\s+/g, ' ');
    if (!name || name.length > 40) return fail(400, 'Nama wajib diisi (maksimal 40 karakter)');
  }
  if ('username' in b) {
    newUsername = String(b.username || '').trim().toLowerCase();
    if (!/^[a-z0-9_.]{3,20}$/.test(newUsername)) return fail(400, 'Username 3-20 karakter: huruf, angka, titik, atau underscore');
    if (newUsername !== u.username && db.users[newUsername]) return fail(409, 'Username sudah dipakai');
  }
  if ('email' in b && u.provider !== 'google') {
    email = String(b.email || '').trim().toLowerCase() || null;
    if (email && !EMAIL_RE.test(email)) return fail(400, 'Format email tidak valid');
    if (email && Object.values(db.users).some(x => x !== u && (x.email || '').toLowerCase() === email)) return fail(409, 'Email sudah dipakai akun lain');
  }
  const newPw = b.newPassword ? String(b.newPassword) : '';
  if (newPw) {
    if (newPw.length < 6) return fail(400, 'Password baru minimal 6 karakter');
    if (u.passwordHash && !checkPw(b.currentPassword || '', u.passwordHash)) return fail(401, 'Password saat ini salah');
  }

  u.name = name;
  if (u.provider !== 'google') { if (email) u.email = email; else delete u.email; }
  if (newPw) { u.passwordHash = hashPw(newPw); u.pwChanged = true; }
  if (newUsername !== u.username) renameUser(u.username, newUsername);
  saveDb();
  res.json({ me: publicUser(db.users[newUsername]) });
});

/* ---------- Topup saldo: Meldapay (otomatis) atau QRIS / e-wallet (verifikasi admin) ---------- */
app.post('/api/topup', auth, async (req, res) => {
  const amount = Math.floor(Number(req.body.amount));
  if (!(amount >= 10000 && amount <= 5000000)) return res.status(400).json({ error: 'Nominal topup antara Rp10.000 dan Rp5.000.000' });

  const method = String(req.body.method || (meldaEnabled() ? 'meldapay' : '')).toLowerCase();
  const externalId = 'TOP' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase();

  if (method !== 'meldapay') {
    if (!paymentMethods().some(m => m.id === method)) return res.status(400).json({ error: 'Metode pembayaran tidak tersedia' });
    const open = db.topups.filter(t => t.manual && t.username === req.user.username && ['pending', 'verifying'].includes(t.status)).length;
    if (open >= 5) return res.status(429).json({ error: 'Masih ada top up yang belum selesai. Selesaikan atau batalkan dulu.' });
    const topup = { externalId, username: req.user.username, amount, status: 'pending', manual: true, method, createdAt: new Date().toISOString() };
    db.topups.push(topup);
    saveDb();
    return res.json({ externalId, manual: true });
  }

  if (!meldaEnabled()) return res.status(400).json({ error: 'Pembayaran otomatis belum diaktifkan' });
  let pay;
  try {
    pay = await meldaCreatePayment({ amount, externalId, description: `Topup saldo ${STORE_NAME}` });
  } catch (e) {
    return res.status(502).json({ error: 'Gagal membuat pembayaran: ' + e.message });
  }
  if (!pay.paymentUrl) return res.status(502).json({ error: 'Meldapay tidak mengembalikan link pembayaran' });

  db.topups.push({
    externalId, username: req.user.username, amount, status: 'pending', method: 'meldapay',
    paymentUrl: pay.paymentUrl, providerId: pay.providerId, createdAt: new Date().toISOString()
  });
  saveDb();
  res.json({ externalId, paymentUrl: pay.paymentUrl });
});

/* User menekan "Saya sudah bayar" (bukti transfer opsional), lalu admin memverifikasi */
function ownManualTopup(req) {
  return db.topups.find(x => x.externalId === req.params.id && x.username === req.user.username && x.manual);
}
app.post('/api/topup/:id/confirm', auth, (req, res) => {
  const t = ownManualTopup(req);
  if (!t) return res.status(404).json({ error: 'Top up tidak ditemukan' });
  if (!['pending', 'verifying'].includes(t.status)) return res.status(400).json({ error: 'Top up ini sudah diproses' });
  const proof = req.body.proof;
  if (proof) {
    if (typeof proof !== 'string' || !/^data:image\/(png|jpe?g|webp);base64,/i.test(proof)) return res.status(400).json({ error: 'Bukti harus berupa gambar (PNG, JPG, atau WEBP)' });
    if (proof.length > PROOF_MAX_CHARS) return res.status(400).json({ error: 'Ukuran bukti terlalu besar' });
    t.proof = proof;
  }
  const first = t.status === 'pending';
  t.status = 'verifying';
  t.confirmedAt = new Date().toISOString();
  saveDb();
  if (first) {
    notifyOwner(
      `<b>TOPUP MENUNGGU VERIFIKASI</b>\n` +
      `Pembeli: ${esc(req.user.name)} (@${esc(req.user.username)})\n` +
      `Metode: ${esc(methodLabel(t.method))}\n` +
      `Nominal: ${rp(t.amount)}\n` +
      `Ref: ${esc(t.externalId)}\n` +
      `Cek mutasi, lalu setujui di Dashboard > Topup Menunggu Verifikasi.`
    );
  }
  res.json({ topup: publicTopup(t) });
});

app.post('/api/topup/:id/cancel', auth, (req, res) => {
  const t = ownManualTopup(req);
  if (!t) return res.status(404).json({ error: 'Top up tidak ditemukan' });
  if (t.status !== 'pending') return res.status(400).json({ error: 'Top up yang sudah dikonfirmasi tidak bisa dibatalkan' });
  t.status = 'cancelled';
  saveDb();
  res.json({ ok: true });
});

/* Webhook dari Meldapay: wajib lolos verifikasi signature HMAC */
app.post('/api/webhook/meldapay', async (req, res) => {
  if (!verifyWebhookSignature(req)) return res.status(401).json({ error: 'Signature tidak valid' });

  const body = req.body || {};
  const data = body.data || body;
  const externalId = data.external_id || data.reference || body.external_id;
  const status = String(data.status || body.status || body.event || '').toLowerCase();

  const topup = db.topups.find(t => t.externalId === externalId);
  if (!topup) return res.status(404).json({ error: 'Topup tidak ditemukan' });
  if (topup.status === 'success') return res.json({ ok: true, duplicate: true });

  const paid = ['paid', 'success', 'succeeded', 'settlement', 'completed', 'payment.success'].includes(status);
  const failed = ['failed', 'expired', 'cancelled', 'canceled', 'payment.failed'].includes(status);

  if (paid) {
    /* Nominal diambil dari database, bukan dari body webhook */
    creditTopup(topup);
  } else if (failed) {
    topup.status = 'failed';
    saveDb();
  }
  res.json({ ok: true });
});

/* ---------- Pembelian: saldo akun, atau QRIS / e-wallet (menunggu verifikasi admin) ---------- */
/* ================= PANEL PTERODACTYL ================= */
/* Kunci API disimpan terenkripsi (AES-256-GCM). Kunci diambil dari DATA_KEY di .env, atau dibuat otomatis di data/.key */
let _dataKey = null;
function dataKey() {
  if (_dataKey) return _dataKey;
  if (env.DATA_KEY) { _dataKey = crypto.createHash('sha256').update(String(env.DATA_KEY)).digest(); return _dataKey; }
  const file = path.join(__dirname, 'data', '.key');
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  }
  _dataKey = Buffer.from(fs.readFileSync(file, 'utf8').trim(), 'hex');
  return _dataKey;
}
function enc(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', dataKey(), iv);
  const data = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), data].map(b => b.toString('hex')).join(':');
}
function dec(v) {
  if (!v) return '';
  const [iv, tag, data] = String(v).split(':').map(h => Buffer.from(h, 'hex'));
  const d = crypto.createDecipheriv('aes-256-gcm', dataKey(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString('utf8');
}

function normDomain(d) {
  let s = String(d || '').trim().replace(/\/+$/, '');
  if (!s) throw new Error('Domain panel belum diisi');
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  return s;
}
function panelReady(cfg) {
  return !!(cfg && cfg.domain && cfg.capikey && cfg.nestId && cfg.eggId && cfg.locationId);
}
async function pteroCall(domain, key, method, route, body) {
  const r = await fetch(normDomain(domain) + route, {
    method,
    headers: { 'Authorization': 'Bearer ' + key, 'Accept': 'application/json', 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = Array.isArray(data.errors) ? data.errors.map(e => e.detail).filter(Boolean).join(', ') : (data.message || ('HTTP ' + r.status));
    throw new Error(msg);
  }
  return data;
}
const pteroApp = (cfg, method, route, body) => pteroCall(cfg.domain, dec(cfg.capikey), method, route, body);

/* Cari allocation (IP:port) kosong di node yang ada di location pilihan */
async function pickAllocation(cfg) {
  const loc = await pteroApp(cfg, 'GET', `/api/application/locations/${cfg.locationId}?include=nodes`);
  const nodes = ((loc.attributes.relationships || {}).nodes || {}).data || [];
  if (!nodes.length) throw new Error('Tidak ada node di location ini');
  for (const n of nodes) {
    const nodeId = n.attributes.id;
    for (let page = 1; page <= 10; page++) {
      const res = await pteroApp(cfg, 'GET', `/api/application/nodes/${nodeId}/allocations?page=${page}`);
      const free = (res.data || []).find(a => !a.attributes.assigned);
      if (free) return free.attributes.id;
      const pg = (res.meta || {}).pagination;
      if (!pg || pg.current_page >= pg.total_pages) break;
    }
  }
  throw new Error('Tidak ada allocation kosong di node location ini');
}

/* Buat user panel (username & password dari pembeli), lalu server sesuai egg */
async function createPanel(product, panelUser, panelPass) {
  const cfg = product.panel;
  const email = `${panelUser}@${env.PANEL_EMAIL_DOMAIN || 'damsstore.com'}`;
  const u = await pteroApp(cfg, 'POST', '/api/application/users', {
    email, username: panelUser, first_name: panelUser, last_name: 'DAMS', password: panelPass, language: 'en'
  });
  const userId = u.attributes.id;
  const egg = (await pteroApp(cfg, 'GET', `/api/application/nests/${cfg.nestId}/eggs/${cfg.eggId}?include=variables`)).attributes;
  const environment = {};
  for (const v of ((egg.relationships || {}).variables || {}).data || []) {
    environment[v.attributes.env_variable] = v.attributes.default_value ?? '';
  }
  const dockerImage = egg.docker_image || Object.values(egg.docker_images || {})[0];
  const allocation = await pickAllocation(cfg);
  const serverName = `${cfg.prefix || 'DAMS'}-${cfg.nextId || 1}`;
  const srv = await pteroApp(cfg, 'POST', '/api/application/servers', {
    name: serverName, user: userId, egg: Number(cfg.eggId), docker_image: dockerImage, startup: egg.startup, environment,
    limits: { memory: Number(cfg.memory) || 0, swap: 0, disk: Number(cfg.disk) || 0, io: 500, cpu: Number(cfg.cpu) || 0 },
    feature_limits: { databases: 0, allocations: 1, backups: 0 },
    allocation: { default: allocation }
  });
  return { serverName, serverId: srv.attributes.identifier || srv.attributes.id, login: normDomain(cfg.domain) };
}

/* Antrean: pembuatan panel dikerjakan satu per satu supaya tidak bentrok memakai allocation yang sama */
let provQueue = Promise.resolve();
function queueProvision(trxId) {
  provQueue = provQueue.then(() => provisionPanel(trxId)).catch(e => console.error('[panel]', e.message));
  return provQueue;
}

async function provisionPanel(trxId) {
  const trx = db.transactions.find(t => t.id === trxId);
  const product = trx && db.products.find(p => p.id === trx.productId);
  if (!trx || !product || !product.panel || trx.status !== 'Diproses') return;
  try {
    if (!panelReady(product.panel)) throw new Error('Pengaturan panel belum lengkap');
    const pass = dec(trx.panelPass);
    if (!trx.panelUser || !pass) throw new Error('Data login panel tidak ada');
    const r = await createPanel(product, trx.panelUser, pass);
    product.panel.nextId = (Number(product.panel.nextId) || 1) + 1;
    trx.status = 'Berhasil';
    trx.panelPass = null;
    trx.adminNote = null;
    trx.deliveryText = `Panel kamu sudah dibuat.\nLogin: ${r.login}\nUsername: ${trx.panelUser}\nPassword: ${pass}\nNama server: ${r.serverName}\nID server: ${r.serverId}`;
    saveDb();
    notifyChannel(
      `<b>TRANSAKSI SUKSES</b>\nStore: ${esc(STORE_NAME)}\nProduk: ${esc(trx.name)}\nHarga: ${rp(trx.price)}\nStatus: Panel dibuat otomatis\nID: ${esc(trx.id)}`,
      { img: productImg(product) }
    );
  } catch (e) {
    console.error('[panel]', trx.id, e.message);
    if (trx.manual) {
      /* Pesanan sudah dibayar: admin bisa coba ulang, atau kirim data panel secara manual */
      trx.status = 'Menunggu admin';
      trx.adminNote = 'Gagal membuat panel: ' + e.message;
      saveDb();
      notifyOwner(
        `<b>PANEL GAGAL DIBUAT</b>\nProduk: ${esc(trx.name)}\nPembeli: ${esc(trx.username)}\nID: ${esc(trx.id)}\n` +
        `Alasan: ${esc(e.message)}\nCoba ulang dari Dashboard, atau kirim data panel secara manual.`
      );
    } else {
      /* Saldo dan stok dikembalikan, pembeli bisa mencoba lagi */
      const user = db.users[trx.username];
      if (user) user.balance = (user.balance || 0) + trx.price;
      if (!product.unlimited) product.stock += 1;
      syncStock(product);
      trx.status = 'Gagal';
      trx.panelPass = null;
      trx.adminNote = 'Gagal membuat panel: ' + e.message;
      trx.deliveryText = 'Pembuatan panel gagal. Saldo kamu sudah dikembalikan, silakan coba lagi.';
      saveDb();
      notifyOwner(
        `<b>PANEL GAGAL DIBUAT</b>\nProduk: ${esc(trx.name)}\nPembeli: ${esc(trx.username)}\nID: ${esc(trx.id)}\n` +
        `Alasan: ${esc(e.message)}\nSaldo sudah dikembalikan ke pembeli.`
      );
    }
  }
}

const ORDER_OPEN = ['Menunggu pembayaran', 'Verifikasi admin'];
const newTrxId = () => 'TRX' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase();

/* Masa berlaku sewa: dihitung dari waktu mulai, per hari atau per bulan kalender */
function rentExpiry(start, qty, unit) {
  const d = new Date(start);
  if (unit === 'bulan') d.setMonth(d.getMonth() + qty); else d.setDate(d.getDate() + qty);
  return d;
}

/* Data transaksi yang dikirim ke browser: link cadangan dan bukti transfer tidak ikut */
function publicTrx(t) {
  const { reservedLink, proof, panelPass, downloads, ...rest } = t;
  return {
    ...rest, hasProof: !!proof,
    downloads: (downloads || []).map(d => ({ token: d.token, name: d.name, size: d.size, expiresAt: d.expiresAt, left: d.max > 0 ? Math.max(0, d.max - d.count) : null }))
  };
}

function ownOrder(req) {
  return db.transactions.find(t => t.id === req.params.id && t.username === req.user.username && t.manual);
}

/* Pesanan manual dibatalkan atau ditolak: stok dan link dikembalikan ke produk */
function releaseOrder(trx, status) {
  const product = db.products.find(p => p.id === trx.productId);
  if (product) {
    const target = trx.variantId ? product.variants.find(v => v.id === trx.variantId) : product;
    if (target && !target.unlimited) target.stock += 1;
    if (trx.reservedLink && trx.linkTaken) product.links.unshift(trx.reservedLink);
    syncStock(product);
  }
  trx.reservedLink = null;
  trx.status = status;
  saveDb();
}

/* ---------- Kode diskon ---------- */
const CODE_RE = /^[A-Z0-9_]{3,20}$/;
function couponFind(code) {
  const c = String(code || '').trim().toUpperCase();
  return (db.coupons || []).find(x => x.code === c) || null;
}
function couponAppliesTo(c, product) {
  const scope = c.scope || 'all';
  if (scope === 'all' || !product) return true;
  if (scope === 'product') return (c.productIds || []).includes(product.id);
  if (scope === 'category') {
    const pc = String(product.cat || '').toLowerCase();
    return (c.cats || []).some(x => String(x).toLowerCase() === pc);
  }
  return true;
}
/* Tipe & nilai kode: percent (persen) atau fixed (nominal rupiah). Kode lama tanpa tipe dianggap percent. */
const couponType = c => c.type === 'fixed' ? 'fixed' : 'percent';
const couponValue = c => couponType(c) === 'fixed' ? Number(c.value || 0) : Number(c.value != null ? c.value : c.percent || 0);
const couponValueText = c => couponType(c) === 'fixed' ? rp(couponValue(c)) : couponValue(c) + '%';
function couponDiscount(c, base) {
  const v = couponValue(c);
  return couponType(c) === 'fixed' ? Math.min(v, base) : Math.floor(base * v / 100);
}
const fmtDate = d => new Date(d).toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: '2-digit', year: 'numeric' });
function couponCheck(code, username, product, base) {
  const c = couponFind(code);
  if (!c) return { error: 'Kode diskon tidak ditemukan' };
  if (!c.active) return { error: 'Kode diskon sedang tidak aktif' };
  if (c.expiresAt && Date.now() > new Date(c.expiresAt).getTime()) return { error: 'Kode diskon sudah kedaluwarsa' };
  if (c.maxUses > 0 && (c.used || 0) >= c.maxUses) return { error: 'Kuota klaim kode diskon sudah habis' };
  if ((c.usedBy || []).includes(username)) return { error: 'Kamu sudah pernah memakai kode ini' };
  if (product && !couponAppliesTo(c, product)) {
    return { error: c.scope === 'category' ? 'Kode diskon ini tidak berlaku untuk kategori produk ini' : 'Kode diskon ini tidak berlaku untuk produk ini' };
  }
  if (base != null && c.minPurchase > 0 && base < c.minPurchase) return { error: `Minimal belanja ${rp(c.minPurchase)} untuk memakai kode ini` };
  return { coupon: c };
}
function couponPrice(base, c) { return base - couponDiscount(c, base); }
/* Rincian cakupan kode untuk notifikasi: produk / kategori yang tercantum diskon */
function couponScopeText(c) {
  const scope = c.scope || 'all';
  if (scope === 'product') {
    const names = (c.productIds || []).map(id => (db.products.find(p => p.id === id) || {}).name).filter(Boolean);
    return { label: 'Produk yang tercantum diskon', value: names.length ? names.join(', ') : '-', target: 'PRODUK' };
  }
  if (scope === 'category') return { label: 'Kategori yang tercantum diskon', value: (c.cats || []).length ? c.cats.join(', ') : '-', target: 'KATEGORI' };
  return { label: 'Berlaku untuk', value: 'Semua produk', target: 'SEMUA PRODUK' };
}
function couponMasaAktif(c) {
  return c.expiresAt ? `${c.days ? c.days + ' hari ' : ''}(${fmtDate(c.expiresAt)})`.trim() : 'Tanpa batas waktu';
}
/* Voucher dikirim ke channel Telegram dan WhatsApp */
function couponVoucherText(c, isNew) {
  const sc = couponScopeText(c);
  const lines = [
    '╭──『 ✦ LIMITED CODE VOUCHER 』──╮',
    '╭── ᴅᴇᴛᴀɪʟ ᴠᴏᴜᴄʜᴇʀ 〕',
    `├ ◈ Kode       : ${esc(c.code)}`,
    `├ ◈ Tipe       : ${couponType(c)}`,
    `├ ◈ Nilai      : ${esc(couponValueText(c))}`,
    `├ ◈ Max user claim  : ${c.maxUses ? c.maxUses + ' kali' : 'Tanpa batas'}`,
    `├ ◈ Target     : ${sc.target}`
  ];
  if (c.scope === 'product') lines.push(`├ ◈ Produk     : ${esc(sc.value)}`);
  if (c.scope === 'category') lines.push(`├ ◈ Kategori   : ${esc(sc.value)}`);
  lines.push(
    `├ ◈ Min Belanja: ${c.minPurchase > 0 ? rp(c.minPurchase) : 'Tanpa minimum'}`,
    `├ ◈ Masa Aktif : ${esc(couponMasaAktif(c))}`,
    '╰──────────────────────────◈'
  );
  return lines.join('\n');
}
function notifyCoupon(c, isNew) {
  try {
    notifyChannel(couponVoucherText(c, isNew)).catch(e => console.error('[promo] notif gagal:', e.message));
  } catch (e) { console.error('[promo] notif gagal:', e.message); }
}
function couponUpsert({ code, type, value, percent, maxUses, minPurchase, days, active, scope, productIds, cats }) {
  const c = String(code || '').trim().toUpperCase();
  if (!CODE_RE.test(c)) return { error: 'Kode 3-20 karakter: huruf, angka, atau underscore' };
  db.coupons = db.coupons || [];
  let cp = couponFind(c);
  const num = v => { let t = String(v === undefined || v === null ? '' : v).replace(/[%\s]|rp/gi, ''); if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); return /^\d+$/.test(t) ? Number(t) : NaN; };
  const tp = type === undefined ? (cp ? couponType(cp) : 'percent') : String(type);
  if (!['percent', 'fixed'].includes(tp)) return { error: 'Tipe diskon harus percent atau fixed' };
  const rawVal = value !== undefined ? value : (percent !== undefined ? percent : (cp ? couponValue(cp) : undefined));
  const val = num(rawVal);
  if (tp === 'percent' && !(Number.isInteger(val) && val >= 1 && val <= 100)) return { error: 'Diskon persen harus 1-100' };
  if (tp === 'fixed' && !(Number.isInteger(val) && val >= 1 && val <= 100000000)) return { error: 'Nominal diskon tidak valid (minimal Rp 1)' };
  const max = maxUses === undefined || maxUses === '' ? (cp ? cp.maxUses || 0 : 0) : num(maxUses);
  if (!Number.isInteger(max) || max < 0 || max > 100000) return { error: 'Max user claim 0 (tanpa batas) sampai 100000' };
  const minP = minPurchase === undefined || minPurchase === '' ? (cp ? cp.minPurchase || 0 : 0) : num(minPurchase);
  if (!Number.isInteger(minP) || minP < 0 || minP > 1000000000) return { error: 'Min belanja tidak valid' };
  let dy = cp ? cp.days || 0 : 0, exp = cp ? cp.expiresAt || null : null;
  if (days !== undefined && days !== '') {
    dy = num(days);
    if (!Number.isInteger(dy) || dy < 0 || dy > 3650) return { error: 'Masa aktif 0 (tanpa batas) sampai 3650 hari' };
    exp = dy > 0 ? new Date(Date.now() + dy * 86400000).toISOString() : null;
  }
  /* Cakupan diskon: all (semua produk), product (produk tertentu), category (kategori tertentu) */
  let sc = scope === undefined ? (cp ? cp.scope || 'all' : 'all') : String(scope);
  if (!['all', 'product', 'category'].includes(sc)) return { error: 'Cakupan diskon tidak valid' };
  let pids = cp ? cp.productIds || [] : [], cs = cp ? cp.cats || [] : [];
  if (productIds !== undefined) pids = [...new Set((Array.isArray(productIds) ? productIds : []).map(String))].filter(id => db.products.some(p => p.id === id));
  if (cats !== undefined) {
    cs = [...new Set((Array.isArray(cats) ? cats : []).map(x => String(x).trim()))]
      .map(x => (db.categories || []).find(k => k.toLowerCase() === x.toLowerCase()) || (db.products.find(p => String(p.cat).toLowerCase() === x.toLowerCase()) || {}).cat)
      .filter(Boolean);
  }
  if (sc === 'product' && !pids.length) return { error: 'Pilih minimal 1 produk untuk diskon per produk' };
  if (sc === 'category' && !cs.length) return { error: 'Pilih minimal 1 kategori untuk diskon per kategori' };
  if (sc === 'product') cs = []; else if (sc === 'category') pids = []; else { pids = []; cs = []; }
  const isNew = !cp;
  const fields = { type: tp, value: val, percent: tp === 'percent' ? val : 0, maxUses: max, minPurchase: minP, days: dy, expiresAt: exp, scope: sc, productIds: pids, cats: cs };
  if (cp) {
    Object.assign(cp, fields);
    if (active !== undefined) cp.active = !!active;
  } else {
    cp = { code: c, ...fields, used: 0, usedBy: [], active: active === undefined ? true : !!active, createdAt: new Date().toISOString() };
    db.coupons.push(cp);
  }
  saveDb();
  return { coupon: cp, isNew };
}

app.get('/api/coupon/check', auth, (req, res) => {
  const prod = req.query.productId ? db.products.find(p => p.id === req.query.productId) : null;
  const cr = couponCheck(req.query.code, req.user.username, prod);
  if (cr.error) return res.status(400).json({ error: cr.error });
  res.json({ code: cr.coupon.code, type: couponType(cr.coupon), value: couponValue(cr.coupon), percent: couponType(cr.coupon) === 'percent' ? couponValue(cr.coupon) : 0, minPurchase: cr.coupon.minPurchase || 0, expiresAt: cr.coupon.expiresAt || null, scope: cr.coupon.scope || 'all' });
});
app.get('/api/admin/coupons', auth, adminOnly, (req, res) => res.json({ coupons: db.coupons || [] }));
app.post('/api/admin/coupons', auth, adminOnly, (req, res) => {
  const r = couponUpsert(req.body || {});
  if (r.error) return res.status(400).json({ error: r.error });
  if (r.coupon.active) notifyCoupon(r.coupon, r.isNew);
  res.json({ coupon: r.coupon });
});
app.patch('/api/admin/coupons/:code', auth, adminOnly, (req, res) => {
  const c = couponFind(req.params.code);
  if (!c) return res.status(404).json({ error: 'Kode tidak ditemukan' });
  const b = req.body || {};
  const wasActive = c.active;
  if (b.active !== undefined) c.active = !!b.active;
  if (['type', 'value', 'percent', 'maxUses', 'minPurchase', 'days'].some(k => b[k] !== undefined)) {
    const r = couponUpsert({ code: c.code, type: b.type, value: b.value, percent: b.percent, maxUses: b.maxUses, minPurchase: b.minPurchase, days: b.days, active: c.active });
    if (r.error) return res.status(400).json({ error: r.error });
  }
  saveDb();
  if (c.active && !wasActive) notifyCoupon(c, false);
  res.json({ coupon: c });
});
app.delete('/api/admin/coupons/:code', auth, adminOnly, (req, res) => {
  const c = couponFind(req.params.code);
  if (!c) return res.status(404).json({ error: 'Kode tidak ditemukan' });
  db.coupons = db.coupons.filter(x => x !== c);
  saveDb();
  res.json({ ok: true });
});

app.post('/api/purchase', auth, async (req, res) => {
  const product = db.products.find(p => p.id === req.body.productId);
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' });

  /* Produk bervarian (mis. RAM): harga dan stok diambil dari varian yang dipilih */
  let variant = null;
  if (product.variants.length) {
    variant = product.variants.find(v => v.id === req.body.variantId);
    if (!variant) return res.status(400).json({ error: 'Pilih varian terlebih dahulu' });
  }
  const target = variant || product;
  if (!avail(target)) return res.status(400).json({ error: 'Stok habis' });
  /* Sewa: pembeli memilih lama sewa, total = harga per satuan x lama sewa */
  let rentQty = 1;
  if (product.type === 'sewa') {
    rentQty = Number(req.body.qty || 1);
    const maxQty = product.rentUnit === 'bulan' ? 12 : 365;
    if (!Number.isInteger(rentQty) || rentQty < 1 || rentQty > maxQty) return res.status(400).json({ error: `Lama sewa 1-${maxQty} ${product.rentUnit === 'bulan' ? 'bulan' : 'hari'}` });
  }
  const basePrice = (target === variant ? variant.price : product.price) * rentQty;
  /* Kode diskon (opsional): dicek dan dihitung sebelum saldo dipotong */
  let couponUse = null;
  let price = basePrice;
  const couponCode = String((req.body && req.body.coupon) || '').trim();
  if (couponCode) {
    const cr = couponCheck(couponCode, req.user.username, product, basePrice);
    if (cr.error) return res.status(400).json({ error: cr.error });
    couponUse = cr.coupon;
    price = couponPrice(basePrice, couponUse);
  }
  const couponInfo = couponUse ? { code: couponUse.code, type: couponType(couponUse), value: couponValue(couponUse), percent: couponType(couponUse) === 'percent' ? couponValue(couponUse) : 0, base: basePrice, discount: basePrice - price } : null;
  const markCoupon = () => {
    if (!couponUse) return;
    couponUse.used = (couponUse.used || 0) + 1;
    couponUse.usedBy = couponUse.usedBy || [];
    couponUse.usedBy.push(req.user.username);
  };

  /* Produk panel: pembeli menentukan username dan password panelnya sendiri */
  let panelUser = null, panelPass = null;
  if (product.type === 'panel') {
    if (!panelReady(product.panel)) return res.status(400).json({ error: 'Panel belum diatur oleh admin' });
    const pu = String(req.body.panelUser || '').trim().toLowerCase();
    const pp = String(req.body.panelPass || '');
    if (!/^[a-z0-9_]{3,20}$/.test(pu)) return res.status(400).json({ error: 'Username panel 3-20 karakter: huruf kecil, angka, atau underscore' });
    if (pp.length < 8 || pp.length > 64) return res.status(400).json({ error: 'Password panel 8-64 karakter' });
    panelUser = pu; panelPass = pp;
  }

  const user = req.user;
  const method = String(req.body.method || 'saldo').toLowerCase();
  const manual = method !== 'saldo';
  if (manual) {
    if (!paymentMethods().some(m => m.id === method)) return res.status(400).json({ error: 'Metode pembayaran tidak tersedia' });
    const open = db.transactions.filter(t => t.manual && t.username === user.username && ORDER_OPEN.includes(t.status)).length;
    if (open >= 5) return res.status(429).json({ error: 'Masih ada pesanan yang belum selesai. Selesaikan atau batalkan dulu.' });
  } else {
    if ((user.balance || 0) < price) return res.status(402).json({ error: 'Saldo tidak cukup, silakan top up terlebih dahulu' });
    user.balance -= price;
  }

  /* Stok berkurang 1 saat pesanan dibuat (kecuali unlimited). Langkah ini sinkron (tanpa await), jadi dua pembeli tidak bisa mengambil stok terakhir bersamaan. */
  if (!target.unlimited) target.stock -= 1;
  syncStock(product);
  const itemName = variant ? `${product.name} (${variant.label})` : product.name;
  const isFile = product.type === 'file';
  /* Stok unlimited: cukup 1 link dan dipakai untuk semua pembeli. Stok terbatas: setiap pembelian mengambil satu link dari daftar. */
  let link = null, linkTaken = false;
  if (isFile) {
    if (target.unlimited) link = product.links[0] || null;
    else { link = product.links.shift() || null; linkTaken = !!link; }
  }

  /* Pesanan QRIS / e-wallet: link ditahan dulu, baru diberikan setelah admin memverifikasi */
  if (manual) {
    const order = {
      id: newTrxId(), username: user.username, productId: product.id, variantId: variant ? variant.id : null,
      name: itemName, variantLabel: variant ? variant.label : null, price, type: product.type,
      manual: true, method, status: 'Menunggu pembayaran', reservedLink: link, linkTaken, rentQty, rentUnit: product.rentUnit || 'hari', panelUser, panelPass: panelPass ? enc(panelPass) : null,
      deliveryLink: null, deliveryText: null, createdAt: new Date().toISOString()
    };
    order.coupon = couponInfo; markCoupon(); db.transactions.push(order);
    saveDb();
    return res.json({ transaction: publicTrx(order), balance: user.balance });
  }

  if (product.type === 'panel') {
    const ptrx = {
      id: newTrxId(), username: user.username, productId: product.id, variantId: null, name: itemName,
      variantLabel: null, price, type: 'panel', status: 'Diproses', deliveryLink: null, deliveryText: null,
      panelUser, panelPass: enc(panelPass), createdAt: new Date().toISOString()
    };
    ptrx.coupon = couponInfo; markCoupon(); db.transactions.push(ptrx);
    saveDb();
    queueProvision(ptrx.id);
    return res.json({ transaction: publicTrx(ptrx), balance: user.balance });
  }

  if (product.type === 'sewa') {
    const now = new Date();
    const info = product.rentInfo || null;
    const srent = {
      id: newTrxId(), username: user.username, productId: product.id, variantId: null, name: itemName,
      variantLabel: null, price, type: 'sewa', rentQty, rentUnit: product.rentUnit || 'hari',
      status: info ? 'Berhasil' : 'Menunggu admin', deliveryLink: null, deliveryText: info,
      startAt: now.toISOString(), expiresAt: rentExpiry(now, rentQty, product.rentUnit).toISOString(),
      createdAt: now.toISOString()
    };
    srent.coupon = couponInfo; markCoupon(); db.transactions.push(srent);
    saveDb();
    if (!info) {
      notifyOwner(`<b>SEWA BARU, KIRIM AKSES</b>\nProduk: ${esc(itemName)}\nPembeli: ${esc(user.name)} (@${esc(user.username)})\nLama: ${rentQty} ${esc(srent.rentUnit)}\nID: ${esc(srent.id)}\nKirim akses lewat menu Pesanan Menunggu Pengiriman di Dashboard.`);
    }
    notifyChannel(`<b>TRANSAKSI SUKSES</b>\nStore: ${esc(STORE_NAME)}\nProduk: ${esc(itemName)}\nHarga: ${rp(price)}\nStatus: Sewa ${rentQty} ${esc(srent.rentUnit)}\nID: ${esc(srent.id)}`, { img: productImg(product) });
    return res.json({ transaction: publicTrx(srent), balance: user.balance });
  }

  /* Produk file yang sudah diupload admin: link unduh langsung dibuat, jadi pesanan dianggap berhasil */
  const delivered = !!link || (isFile && (product.files || []).length > 0);
  const trx = {
    id: newTrxId(),
    username: user.username,
    productId: product.id,
    variantId: variant ? variant.id : null,
    name: itemName,
    variantLabel: variant ? variant.label : null,
    price,
    type: product.type,
    status: delivered ? 'Berhasil' : 'Menunggu admin',
    deliveryLink: link,
    deliveryText: null,
    createdAt: new Date().toISOString()
  };
  trx.coupon = couponInfo; markCoupon(); db.transactions.push(trx);
  attachDownloads(trx, product);
  saveDb();

  if (!delivered) {
    notifyOwner(
      `<b>${isFile ? 'PESANAN MENUNGGU LINK' : 'PESANAN AKUN PREMIUM BARU'}</b>\n` +
      `Produk: ${esc(itemName)}\n` +
      `Pembeli: ${esc(user.name)} (@${esc(user.username)})\n` +
      `Harga: ${rp(price)}\n` +
      `ID Transaksi: ${esc(trx.id)}\n` +
      (isFile
        ? `Link untuk produk ini sudah habis. Tambahkan link di menu Kelola, lalu kirim manual lewat menu Pesanan Menunggu Pengiriman di Dashboard.`
        : `Kirim akun ke pembeli lewat menu Pesanan Menunggu Pengiriman di Dashboard.`)
    );
  }
  notifyChannel(
    `<b>TRANSAKSI SUKSES</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `Produk: ${esc(itemName)}\n` +
    `Harga: ${rp(price)}\n` +
    `Status: ${delivered ? 'Terkirim otomatis' : 'Menunggu pengiriman admin'}\n` +
    `ID: ${esc(trx.id)}`,
    { img: productImg(product) }
  );

  res.json({ transaction: trx, balance: user.balance });
});

/* User menekan "Saya sudah bayar" pada pesanan QRIS / e-wallet (bukti transfer opsional) */
app.post('/api/purchase/:id/confirm', auth, (req, res) => {
  const t = ownOrder(req);
  if (!t) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
  if (!ORDER_OPEN.includes(t.status)) return res.status(400).json({ error: 'Pesanan ini sudah diproses' });
  const proof = req.body.proof;
  if (proof) {
    if (typeof proof !== 'string' || !/^data:image\/(png|jpe?g|webp);base64,/i.test(proof)) return res.status(400).json({ error: 'Bukti harus berupa gambar (PNG, JPG, atau WEBP)' });
    if (proof.length > PROOF_MAX_CHARS) return res.status(400).json({ error: 'Ukuran bukti terlalu besar' });
    t.proof = proof;
  }
  const first = t.status === 'Menunggu pembayaran';
  t.status = 'Verifikasi admin';
  t.confirmedAt = new Date().toISOString();
  saveDb();
  if (first) {
    notifyOwner(
      `<b>PESANAN MENUNGGU VERIFIKASI</b>\n` +
      `Produk: ${esc(t.name)}\n` +
      `Pembeli: ${esc(req.user.name)} (@${esc(req.user.username)})\n` +
      `Metode: ${esc(methodLabel(t.method))}\n` +
      `Harga: ${rp(t.price)}\n` +
      `ID: ${esc(t.id)}\n` +
      `Cek mutasi, lalu setujui di Dashboard > Pesanan Menunggu Verifikasi.`
    );
  }
  res.json({ transaction: publicTrx(t) });
});

app.post('/api/purchase/:id/cancel', auth, (req, res) => {
  const t = ownOrder(req);
  if (!t) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
  if (t.status !== 'Menunggu pembayaran') return res.status(400).json({ error: 'Pesanan yang sudah dikonfirmasi tidak bisa dibatalkan' });
  releaseOrder(t, 'Dibatalkan');
  res.json({ ok: true });
});

/* ---------- Admin: kategori ---------- */
app.post('/api/admin/categories', auth, adminOnly, (req, res) => {
  const name = String(req.body.name || '').trim().replace(/\s+/g, ' ');
  if (!name) return res.status(400).json({ error: 'Nama kategori wajib diisi' });
  if (name.length > 30) return res.status(400).json({ error: 'Nama kategori maksimal 30 karakter' });
  if (name.toLowerCase() === 'semua') return res.status(400).json({ error: '"Semua" dipakai untuk menampilkan semua produk, pilih nama lain' });
  if (db.categories.some(c => c.toLowerCase() === name.toLowerCase())) return res.status(409).json({ error: 'Kategori sudah ada' });
  db.categories.push(name);
  saveDb();
  res.json({ categories: db.categories });
});

/* Ubah urutan kategori (hasil geser di panel admin). Urutan ini dipakai juga di katalog toko. */
app.put('/api/admin/categories/order', auth, adminOnly, (req, res) => {
  const order = req.body && req.body.order;
  if (!Array.isArray(order) || order.length > 200) return res.status(400).json({ error: 'Urutan kategori tidak valid' });
  const known = new Set(db.categories);
  const next = [];
  for (const n of order) {
    const name = String(n);
    if (known.has(name) && !next.includes(name)) next.push(name);
  }
  /* Kategori yang tidak ikut terkirim tetap dipertahankan di belakang */
  for (const c of db.categories) if (!next.includes(c)) next.push(c);
  db.categories = next;
  saveDb();
  res.json({ categories: db.categories });
});

app.delete('/api/admin/categories/:name', auth, adminOnly, (req, res) => {
  const name = req.params.name;
  if (!db.categories.includes(name)) return res.status(404).json({ error: 'Kategori tidak ditemukan' });
  const used = db.products.filter(p => p.cat === name).length;
  if (used) return res.status(409).json({ error: `Kategori masih dipakai ${used} produk. Pindahkan produknya ke kategori lain dulu.` });
  db.categories = db.categories.filter(c => c !== name);
  saveDb();
  res.json({ categories: db.categories });
});

/* ---------- Admin: produk ---------- */
app.get('/api/admin/products', auth, adminOnly, (req, res) => res.json({ products: db.products.map(adminProduct) }));

app.post('/api/admin/products', auth, adminOnly, (req, res) => {
  const b = req.body;
  const price = parseInt(b.price, 10);
  const name = String(b.name || '').trim();
  const cat = String(b.cat || '').trim();
  if (!name || !cat || isNaN(price)) return res.status(400).json({ error: 'Nama, kategori, dan harga wajib diisi' });
  if (cat.toLowerCase() === 'semua') return res.status(400).json({ error: 'Kategori "Semua" tidak bisa dipakai untuk produk' });
  let links;
  try { links = parseLinks(b.links ?? b.customLink); } catch (e) { return res.status(400).json({ error: e.message }); }
  /* Panel dibuat otomatis per pesanan, jadi stoknya tidak terbatas */
  const unlimited = b.unlimited === true || b.type === 'panel' || b.type === 'sewa';
  const stock = unlimited ? 0 : ((b.stock === undefined || b.stock === '') ? links.length : Number(b.stock));
  if (!Number.isInteger(stock) || stock < 0 || stock > 999999) return res.status(400).json({ error: 'Stok harus bilangan bulat 0 atau lebih' });

  const p = {
    id: 'p' + Date.now().toString(36),
    name, cat: canonicalCat(cat), price: Math.max(0, price),
    stock, unlimited, variants: [], inStock: unlimited || stock > 0, popular: b.popular === true, icon: b.icon || 'package', img: b.img || null,
    type: ['account', 'panel', 'sewa'].includes(b.type) ? b.type : 'file',
    links,
    desc: String(b.desc || '').trim() || '-'
  };
  db.products.push(p);
  notifyChannel(`<b>PRODUK BARU</b>\n${esc(p.name)}\nKategori: ${esc(p.cat)}\nHarga: ${rp(p.price)}\nStok Tersedia: ${esc(stockText(p))}`, { img: productImg(p) });
  saveDb();
  res.json({ product: p });
});

app.patch('/api/admin/products/:id', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Produk tidak ditemukan' });

  /* Validasi dulu supaya tidak ada perubahan setengah jalan */
  let cat = null, links = null;
  if ('cat' in req.body) {
    cat = String(req.body.cat || '').trim();
    if (!cat || cat.toLowerCase() === 'semua') return res.status(400).json({ error: 'Kategori tidak valid' });
  }
  if ('links' in req.body) {
    try { links = parseLinks(req.body.links); } catch (e) { return res.status(400).json({ error: e.message }); }
  }

  let unlimited = null;
  if ('unlimited' in req.body) unlimited = req.body.unlimited === true;

  /* Set stok: jumlah stok produk (bilangan bulat 0 atau lebih) */
  let stock = null;
  if ('stock' in req.body) {
    stock = Number(req.body.stock);
    if (req.body.stock === '' || !Number.isInteger(stock) || stock < 0 || stock > 999999) return res.status(400).json({ error: 'Stok harus bilangan bulat 0 atau lebih' });
  }

  const allowed = ['name', 'price', 'popular', 'icon', 'img', 'type', 'desc'];
  for (const k of allowed) if (k in req.body) p[k] = req.body[k];
  if (cat !== null) p.cat = canonicalCat(cat);
  if (links !== null) {
    const sold = soldLinks(p.id);
    p.links = links.filter(l => !sold.has(l));
  }
  p.price = Math.max(0, parseInt(p.price, 10) || 0);
  p.popular = !!p.popular;
  if (stock !== null) p.stock = stock;
  if (unlimited !== null) p.unlimited = unlimited;
  syncStock(p);
  saveDb();
  res.json({ product: p });
});

/* ---------- Admin: varian produk (mis. RAM 1GB-10GB + Unlimited), harga dan stok per varian ---------- */
function parseVariant(b, base) {
  const out = { ...base };
  if ('label' in b) {
    const l = String(b.label || '').trim().replace(/\s+/g, ' ');
    if (!l || l.length > 30) throw new Error('Nama varian wajib diisi (maksimal 30 karakter)');
    out.label = l;
  }
  if ('price' in b) {
    const n = Number(b.price);
    if (b.price === '' || !Number.isInteger(n) || n < 0 || n > 1e9) throw new Error('Harga varian harus bilangan bulat 0 atau lebih');
    out.price = n;
  }
  if ('unlimited' in b) out.unlimited = b.unlimited === true;
  if ('stock' in b) {
    const n = Number(b.stock);
    if (b.stock === '' || !Number.isInteger(n) || n < 0 || n > 999999) throw new Error('Stok varian harus bilangan bulat 0 atau lebih');
    out.stock = n;
  }
  return out;
}
const sameLabel = (a, b) => a.toLowerCase() === b.toLowerCase();

app.post('/api/admin/products/:id/variants', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  const items = Array.isArray(req.body.items) ? req.body.items : [req.body];
  if (!items.length || items.length > 40) return res.status(400).json({ error: 'Jumlah varian tidak valid (maksimal 40 sekali buat)' });
  const added = [];
  try {
    for (const it of items) {
      if (!('label' in it) || !('price' in it)) throw new Error('Nama dan harga varian wajib diisi');
      const v = parseVariant(it, { stock: 0, unlimited: false });
      if (p.variants.some(x => sameLabel(x.label, v.label)) || added.some(x => sameLabel(x.label, v.label))) continue;
      added.push({ id: 'v' + Date.now().toString(36) + crypto.randomBytes(2).toString('hex'), ...v });
    }
  } catch (e) { return res.status(400).json({ error: e.message }); }
  if (!added.length) return res.status(409).json({ error: 'Varian dengan nama itu sudah ada' });
  if (p.variants.length + added.length > 60) return res.status(400).json({ error: 'Maksimal 60 varian per produk' });
  p.variants.push(...added);
  syncStock(p);
  saveDb();
  res.json({ product: p, added: added.length });
});

app.patch('/api/admin/products/:id/variants/:vid', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  const v = p && p.variants.find(x => x.id === req.params.vid);
  if (!v) return res.status(404).json({ error: 'Varian tidak ditemukan' });
  let upd;
  try { upd = parseVariant(req.body, v); } catch (e) { return res.status(400).json({ error: e.message }); }
  if (p.variants.some(x => x !== v && sameLabel(x.label, upd.label))) return res.status(409).json({ error: 'Nama varian sudah dipakai' });
  Object.assign(v, upd);
  syncStock(p);
  saveDb();
  res.json({ product: p });
});

app.delete('/api/admin/products/:id/variants/:vid', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p || !p.variants.some(x => x.id === req.params.vid)) return res.status(404).json({ error: 'Varian tidak ditemukan' });
  p.variants = p.variants.filter(x => x.id !== req.params.vid);
  syncStock(p);
  saveDb();
  res.json({ product: p });
});

/* Pengaturan panel: hanya admin yang bisa melihat, kunci API tidak pernah dikembalikan setelah disimpan */
app.patch('/api/admin/products/:id/panel', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p || p.type !== 'panel') return res.status(404).json({ error: 'Produk panel tidak ditemukan' });
  const b = req.body || {};
  const next = { ...(p.panel || {}) };
  try {
    if ('domain' in b && String(b.domain || '').trim()) {
      const d = String(b.domain).trim();
      if (!/^(https?:\/\/)?[a-z0-9.-]+(:\d+)?(\/\S*)?$/i.test(d)) throw new Error('Format domain tidak valid');
      next.domain = normDomain(d);
    }
    const intField = (k, min, max) => {
      if (!(k in b) || b[k] === '' || b[k] === null) return;
      const n = Number(b[k]);
      if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${k} harus bilangan bulat ${min}-${max}`);
      next[k] = n;
    };
    intField('nestId', 1, 1e6);
    intField('eggId', 1, 1e6);
    intField('locationId', 1, 1e6);
    intField('nextId', 1, 1e9);
    intField('memory', 0, 1e7);
    intField('disk', 0, 1e7);
    intField('cpu', 0, 10000);
    if ('prefix' in b && String(b.prefix || '').trim()) next.prefix = String(b.prefix).trim().slice(0, 20);
    if (String(b.capikey || '').trim()) next.capikey = enc(String(b.capikey).trim());
    if (String(b.apikey || '').trim()) next.apikey = enc(String(b.apikey).trim());
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
  p.panel = next;
  saveDb();
  res.json({ ok: true });
});

/* Tes koneksi ke panel: Application API (wajib) dan Client API (jika diisi) */
app.post('/api/admin/products/:id/panel/test', auth, adminOnly, async (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p || !p.panel) return res.status(400).json({ error: 'Pengaturan panel belum diisi' });
  try {
    await pteroApp(p.panel, 'GET', '/api/application/locations');
  } catch (e) {
    return res.status(502).json({ error: 'Application API gagal: ' + e.message });
  }
  let client = 'tidak diisi';
  if (p.panel.apikey) {
    try { await pteroCall(p.panel.domain, dec(p.panel.apikey), 'GET', '/api/client/account'); client = 'tersambung'; }
    catch (e) { client = 'gagal (' + e.message + ')'; }
  }
  res.json({ ok: true, message: `Application API tersambung. Client API: ${client}` });
});

app.patch('/api/admin/products/:id/rent', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p || p.type !== 'sewa') return res.status(404).json({ error: 'Produk sewa tidak ditemukan' });
  const b = req.body || {};
  p.rentUnit = b.rentUnit === 'bulan' ? 'bulan' : 'hari';
  if ('rentInfo' in b) p.rentInfo = String(b.rentInfo || '').trim().slice(0, 2000);
  saveDb();
  res.json({ ok: true });
});

app.delete('/api/admin/products/:id', auth, adminOnly, (req, res) => {
  db.products = db.products.filter(p => p.id !== req.params.id);
  saveDb();
  res.json({ ok: true });
});

/* ---------- Admin: verifikasi topup manual (QRIS / e-wallet) ---------- */
app.get('/api/admin/topups', auth, adminOnly, (req, res) => {
  const list = db.topups.filter(t => t.manual).slice().reverse().map(t => ({
    ...t,
    methodLabel: methodLabel(t.method),
    name: (db.users[t.username] || {}).name || t.username
  }));
  res.json({ topups: list });
});

function adminManualTopup(req, res) {
  const t = db.topups.find(x => x.externalId === req.params.id && x.manual);
  if (!t) { res.status(404).json({ error: 'Top up tidak ditemukan' }); return null; }
  if (!['pending', 'verifying'].includes(t.status)) { res.status(400).json({ error: 'Top up ini sudah diproses' }); return null; }
  return t;
}
app.post('/api/admin/topups/:id/approve', auth, adminOnly, (req, res) => {
  const t = adminManualTopup(req, res);
  if (!t) return;
  creditTopup(t);
  res.json({ ok: true });
});
app.post('/api/admin/topups/:id/reject', auth, adminOnly, (req, res) => {
  const t = adminManualTopup(req, res);
  if (!t) return;
  t.status = 'failed';
  t.rejectedAt = new Date().toISOString();
  saveDb();
  res.json({ ok: true });
});

/* ---------- Admin: pesanan & pengiriman manual (akun premium) ---------- */
app.get('/api/admin/transactions', auth, adminOnly, (req, res) => {
  res.json({ transactions: db.transactions.slice().reverse().map(({ panelPass, ...t }) => t) });
});

function adminOrder(req, res) {
  const t = db.transactions.find(x => x.id === req.params.id && x.manual);
  if (!t) { res.status(404).json({ error: 'Pesanan tidak ditemukan' }); return null; }
  if (t.status !== 'Verifikasi admin') { res.status(400).json({ error: 'Pesanan ini sudah diproses' }); return null; }
  return t;
}
app.post('/api/admin/transactions/:id/approve', auth, adminOnly, (req, res) => {
  const t = adminOrder(req, res);
  if (!t) return;
  if (t.type === 'sewa') {
    const now = new Date();
    const info = (db.products.find(p => p.id === t.productId) || {}).rentInfo || null;
    t.paidAt = now.toISOString();
    t.startAt = now.toISOString();
    t.expiresAt = rentExpiry(now, t.rentQty || 1, t.rentUnit).toISOString();
    t.deliveryText = info;
    t.status = info ? 'Berhasil' : 'Menunggu admin';
    saveDb();
    notifyChannel(`<b>TRANSAKSI SUKSES</b>\nStore: ${esc(STORE_NAME)}\nProduk: ${esc(t.name)}\nMetode: ${esc(methodLabel(t.method))}\nHarga: ${rp(t.price)}\nStatus: Sewa ${t.rentQty} ${esc(t.rentUnit)}\nID: ${esc(t.id)}`, { img: productImg(db.products.find(p => p.id === t.productId)) });
    if (!info) notifyOwner(`<b>SEWA SUDAH DIBAYAR, KIRIM AKSES</b>\nProduk: ${esc(t.name)}\nID: ${esc(t.id)}\nKirim akses lewat menu Pesanan Menunggu Pengiriman di Dashboard.`);
    return res.json({ ok: true });
  }
  if (t.type === 'panel') {
    t.status = 'Diproses';
    t.paidAt = new Date().toISOString();
    saveDb();
    queueProvision(t.id);
    return res.json({ ok: true });
  }
  /* Link ditahan saat pesanan dibuat, sekarang diberikan ke pembeli */
  t.deliveryLink = t.reservedLink || null;
  t.reservedLink = null;
  attachDownloads(t, db.products.find(p => p.id === t.productId));
  t.status = t.deliveryLink ? 'Berhasil' : 'Menunggu admin';
  t.paidAt = new Date().toISOString();
  saveDb();
  const delivered = !!t.deliveryLink;
  notifyChannel(
    `<b>TRANSAKSI SUKSES</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `Produk: ${esc(t.name)}\n` +
    `Metode: ${esc(methodLabel(t.method))}\n` +
    `Harga: ${rp(t.price)}\n` +
    `Status: ${delivered ? 'Terkirim otomatis' : 'Menunggu pengiriman admin'}\n` +
    `ID: ${esc(t.id)}`,
    { img: productImg(db.products.find(p => p.id === t.productId)) }
  );
  if (!delivered) {
    notifyOwner(
      `<b>PESANAN SUDAH DIBAYAR</b>\n` +
      `Produk: ${esc(t.name)}\n` +
      `ID: ${esc(t.id)}\n` +
      `Kirim akun ke pembeli lewat menu Pesanan Menunggu Pengiriman di Dashboard.`
    );
  }
  res.json({ ok: true });
});
app.post('/api/admin/transactions/:id/provision', auth, adminOnly, (req, res) => {
  const t = db.transactions.find(x => x.id === req.params.id);
  if (!t || t.type !== 'panel') return res.status(404).json({ error: 'Pesanan panel tidak ditemukan' });
  if (t.status !== 'Menunggu admin' || !t.panelPass) return res.status(400).json({ error: 'Pesanan ini tidak bisa dibuat ulang' });
  t.status = 'Diproses';
  saveDb();
  queueProvision(t.id);
  res.json({ ok: true });
});
app.post('/api/admin/transactions/:id/reject', auth, adminOnly, (req, res) => {
  const t = adminOrder(req, res);
  if (!t) return;
  releaseOrder(t, 'Ditolak');
  res.json({ ok: true });
});

app.post('/api/admin/transactions/:id/deliver', auth, adminOnly, (req, res) => {
  const trx = db.transactions.find(t => t.id === req.params.id);
  if (!trx) return res.status(404).json({ error: 'Transaksi tidak ditemukan' });
  trx.deliveryText = String(req.body.deliveryText || '').trim() || null;
  const link = String(req.body.deliveryLink || '').trim();
  if (link && !LINK_RE.test(link)) return res.status(400).json({ error: 'Link harus diawali http:// atau https://' });
  trx.deliveryLink = link || trx.deliveryLink;
  trx.status = 'Berhasil';
  saveDb();
  res.json({ transaction: trx });
});

/* ---------- WhatsApp: tautkan nomor lewat pairing code (khusus admin) ---------- */
function normalizeWaPhone(v) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  return d.length >= 9 && d.length <= 15 ? d : null;
}
app.get('/api/admin/wa', auth, adminOnly, (req, res) => res.json(wa.publicState()));
app.post('/api/admin/wa/pair', auth, adminOnly, rateLimit({ windowMs: 10 * 60e3, max: 8, name: 'wa-pair', keyFn: req => req.user.username }), async (req, res) => {
  const phone = normalizeWaPhone(req.body && req.body.phone);
  if (!phone) return res.status(400).json({ error: 'Nomor tidak valid. Pakai format 628xxxxxxxxxx' });
  if (wa.publicState().status === 'connected') return res.status(409).json({ error: 'WhatsApp sudah terhubung. Putuskan dulu jika ingin ganti nomor.' });
  try { await wa.pair(phone); }
  catch (e) { return res.status(500).json({ error: e.message }); }
  res.json(wa.publicState());
});
app.post('/api/admin/wa/disconnect', auth, adminOnly, async (req, res) => {
  await wa.disconnect();
  res.json({ ok: true });
});
app.post('/api/admin/wa/test', auth, adminOnly, rateLimit({ windowMs: 60e3, max: 5, name: 'wa-test', keyFn: req => req.user.username }), async (req, res) => {
  try { await wa.sendText(`Tes koneksi ${STORE_NAME}: nomor WhatsApp berhasil tertaut.`); }
  catch (e) { return res.status(400).json({ error: e.message }); }
  res.json({ ok: true, message: 'Pesan tes terkirim ke channel WhatsApp' });
});

/* ---------- Telegram: hubungkan akun user ---------- */
app.post('/api/me/telegram-link', auth, rateLimit({ windowMs: 10 * 60e3, max: 5, name: 'tglink', keyFn: req => req.user.username }), (req, res) => {
  if (!botUsername) return res.status(503).json({ error: 'Bot Telegram belum aktif' });
  const code = crypto.randomBytes(6).toString('hex');
  req.user.telegramLink = { code, exp: Date.now() + 10 * 60e3 };
  saveDb();
  res.json({ url: `https://t.me/${botUsername}?start=${code}`, expiresIn: 600 });
});
app.delete('/api/me/telegram', auth, (req, res) => {
  delete req.user.telegramChatId;
  delete req.user.telegramLink;
  saveDb();
  res.json({ me: publicUser(req.user) });
});

/* ---------- Unduh file pesanan (login, pemilik pesanan, kedaluwarsa, batas unduh) ---------- */
app.get('/api/download/:token', auth, (req, res) => {
  const t = db.transactions.find(x => (x.downloads || []).some(d => d.token === req.params.token));
  if (!t || t.username !== req.user.username) return res.status(404).json({ error: 'File tidak ditemukan' });
  const d = t.downloads.find(x => x.token === req.params.token);
  if (Date.now() > d.expiresAt) return res.status(410).json({ error: 'Link unduh sudah kedaluwarsa' });
  if (d.max > 0 && d.count >= d.max) return res.status(410).json({ error: 'Batas unduh sudah habis, hubungi owner' });
  const fp = path.join(FILES_DIR, d.stored);
  if (!fs.existsSync(fp)) return res.status(404).json({ error: 'File tidak tersedia, hubungi owner' });
  d.count++;
  saveDb();
  res.download(fp, d.name);
});

/* ---------- Unduh langsung lewat tiket sekali pakai (browser mengunduh sendiri, tanpa muat ke memori) ---------- */
const dlTickets = new Map(); /* ticket -> { token, exp } */
setInterval(() => { const now = Date.now(); for (const [k, v] of dlTickets) if (v.exp < now) dlTickets.delete(k); }, 60e3).unref();

function findDownload(token) {
  const t = db.transactions.find(x => (x.downloads || []).some(d => d.token === token));
  if (!t) return null;
  return { trx: t, d: t.downloads.find(x => x.token === token) };
}

app.post('/api/download/:token/ticket', auth, (req, res) => {
  const f = findDownload(req.params.token);
  if (!f || f.trx.username !== req.user.username) return res.status(404).json({ error: 'File tidak ditemukan' });
  const { d } = f;
  if (Date.now() > d.expiresAt) return res.status(410).json({ error: 'Link unduh sudah kedaluwarsa' });
  if (d.max > 0 && d.count >= d.max) return res.status(410).json({ error: 'Batas unduh sudah habis, hubungi owner' });
  if (!fs.existsSync(path.join(FILES_DIR, d.stored))) return res.status(404).json({ error: 'File tidak tersedia, hubungi owner' });
  const ticket = crypto.randomBytes(24).toString('hex');
  dlTickets.set(ticket, { token: d.token, exp: Date.now() + 60e3 });
  res.json({ url: '/api/dl/' + ticket });
});

app.get('/api/dl/:ticket', (req, res) => {
  const tk = dlTickets.get(req.params.ticket);
  dlTickets.delete(req.params.ticket); /* sekali pakai */
  if (!tk || Date.now() > tk.exp) return res.status(410).send('Link unduh sudah tidak berlaku. Ulangi dari menu Riwayat.');
  const f = findDownload(tk.token);
  if (!f) return res.status(404).send('File tidak ditemukan');
  const { d } = f;
  if (Date.now() > d.expiresAt) return res.status(410).send('Link unduh sudah kedaluwarsa');
  if (d.max > 0 && d.count >= d.max) return res.status(410).send('Batas unduh sudah habis, hubungi owner');
  const fp = path.join(FILES_DIR, d.stored);
  if (!fs.existsSync(fp)) return res.status(404).send('File tidak tersedia, hubungi owner');
  d.count++;
  saveDb();
  res.download(fp, d.name);
});

/* ---------- Admin: batas unduh (global dan per produk) ---------- */
app.patch('/api/admin/settings/downloads', auth, adminOnly, (req, res) => {
  const max = Number(req.body && req.body.max), days = Number(req.body && req.body.days);
  if (!Number.isInteger(max) || max < 0 || max > 1000) return res.status(400).json({ error: 'Batas unduh harus 0 (tanpa batas) sampai 1000' });
  if (!Number.isInteger(days) || days < 1 || days > 365) return res.status(400).json({ error: 'Masa berlaku harus 1 sampai 365 hari' });
  db.settings = db.settings || {};
  db.settings.downloads = { max, days };
  saveDb();
  res.json({ downloads: db.settings.downloads });
});
app.patch('/api/admin/products/:id/downloads', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  const raw = req.body && req.body.max;
  if (raw === '' || raw === null || raw === undefined) p.dlMax = null; /* ikut pengaturan global */
  else {
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 0 || n > 1000) return res.status(400).json({ error: 'Batas unduh harus 0 (tanpa batas) sampai 1000' });
    p.dlMax = n;
  }
  saveDb();
  res.json({ product: p });
});

/* ---------- Admin: upload dan hapus file produk ---------- */
const upload = multer({
  storage: multer.diskStorage({ destination: UPLOAD_TMP, filename: (req, file, cb) => cb(null, crypto.randomBytes(16).toString('hex')) }),
  limits: { fileSize: 1024 * 1024 * 1024, files: 1 }
});
/* ---------- Backup: db.json + .env + kunci .key + file produk, dalam satu zip ---------- */
const archiver = require('archiver');
const backupTickets = new Map(); /* ticket -> { exp } */
setInterval(() => { const now = Date.now(); for (const [k, v] of backupTickets) if (v.exp < now) backupTickets.delete(k); }, 60e3).unref();

/* Isi .env untuk backup: pakai file .env jika ada; di Railway/VPS yang memakai variabel server, ambil dari variabel yang aktif */
function envForBackup() {
  const envFile = path.join(__dirname, '.env');
  if (fs.existsSync(envFile)) return { source: '.env (file)', text: fs.readFileSync(envFile, 'utf8') };
  const keys = new Set();
  try {
    for (const line of fs.readFileSync(path.join(__dirname, '.env.example'), 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=/);
      if (m) keys.add(m[1]);
    }
  } catch (_) {}
  const lines = [...keys].filter(k => process.env[k] !== undefined).map(k => k + '=' + process.env[k]);
  return { source: 'variabel server (process.env)', text: lines.join('\n') + '\n' };
}

app.post('/api/admin/backup', rateLimit({ windowMs: 60 * 60e3, max: 20, name: 'backup' }), auth, adminOnly, (req, res) => {
  const admin = db.users[req.user.username];
  const pw = String((req.body && req.body.password) || '');
  if (!admin || !admin.passwordHash || !checkPw(pw, admin.passwordHash)) return res.status(401).json({ error: 'Password admin salah' });
  const ticket = crypto.randomBytes(24).toString('hex');
  backupTickets.set(ticket, { exp: Date.now() + 60e3 });
  res.json({ url: '/api/backup/' + ticket });
});

app.get('/api/backup/:ticket', (req, res) => {
  const tk = backupTickets.get(req.params.ticket);
  backupTickets.delete(req.params.ticket); /* sekali pakai */
  if (!tk || Date.now() > tk.exp) return res.status(410).send('Link backup sudah tidak berlaku. Buat ulang dari dashboard.');
  saveDb(); /* pastikan db.json terbaru */
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="damsstore-backup-${stamp}.zip"`);
  const archive = archiver('zip', { zlib: { level: 6 } });
  archive.on('error', err => { console.error('[backup] gagal:', err.message); res.destroy(err); });
  archive.pipe(res);
  fillBackupArchive(archive);
  archive.finalize();
});

/* Isi zip backup (dipakai oleh unduhan browser dan pengiriman ke Telegram) */
function fillBackupArchive(archive) {
  archive.file(DB_FILE, { name: 'data/db.json' });
  const keyFile = path.join(__dirname, 'data', '.key');
  if (fs.existsSync(keyFile)) archive.file(keyFile, { name: 'data/.key' });
  if (fs.existsSync(FILES_DIR)) archive.directory(FILES_DIR, 'data/files');
  const envInfo = envForBackup();
  archive.append(envInfo.text, { name: '.env' });
  archive.append([
    'Backup DAMSSTORE',
    'Dibuat: ' + new Date().toISOString(),
    'Isi: data/db.json, data/.key, data/files/, .env',
    'Sumber .env: ' + envInfo.source,
    '',
    'PERINGATAN: file .env dan .key berisi rahasia. Simpan backup ini dengan aman.',
    'Cara pulihkan: taruh isi zip di folder project (ganti data/ dan .env), lalu jalankan server.',
  ].join('\n') + '\n', { name: 'BACKUP-INFO.txt' });
}

/* Simpan backup ke file sementara di disk (tidak dimuat ke memori) */
function buildBackupZip(dest) {
  return new Promise((resolve, reject) => {
    saveDb();
    const out = fs.createWriteStream(dest);
    const archive = archiver('zip', { zlib: { level: 6 } });
    out.on('close', resolve);
    out.on('error', reject);
    archive.on('error', reject);
    archive.pipe(out);
    fillBackupArchive(archive);
    archive.finalize();
  });
}

/* Kirim backup ke Telegram owner. Zip dipotong per 45 MB (batas Bot API 50 MB), tiap potongan dikirim sebagai dokumen. */
let backupBusy = false;
const sleepMs = ms => new Promise(r => setTimeout(r, ms));
async function sendBackupToTelegram(chatId) {
  if (backupBusy) return { busy: true };
  backupBusy = true;
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const base = 'damsstore-backup-' + stamp + '.zip';
  const tmpZip = path.join(UPLOAD_TMP, 'backup-' + stamp + '.zip');
  const PART = 45 * 1024 * 1024;
  try {
    await tgSend(chatId, 'Membuat backup, mohon tunggu...');
    await buildBackupZip(tmpZip);
    const size = fs.statSync(tmpZip).size;
    const parts = Math.max(1, Math.ceil(size / PART));
    const fd = fs.openSync(tmpZip, 'r');
    try {
      for (let i = 0; i < parts; i++) {
        const start = i * PART;
        const len = Math.min(PART, size - start);
        const buf = Buffer.alloc(len);
        fs.readSync(fd, buf, 0, len, start);
        const name = `${base}.part${String(i + 1).padStart(3, '0')}`;
        const form = new FormData();
        form.append('chat_id', String(chatId));
        let caption = `Backup DAMSSTORE (${i + 1}/${parts})`;
        if (i === 0 && parts > 1) caption += `\nGabungkan setelah semua part diterima:\nLinux/Mac: cat ${base}.part* > backup.zip\nWindows: copy /b ${base}.part* backup.zip`;
        form.append('caption', caption);
        form.append('document', new Blob([buf]), name);
        await tgCall('sendDocument', form);
        if (i < parts - 1) await sleepMs(1200);
      }
    } finally {
      fs.closeSync(fd);
    }
    await tgSend(chatId, `Backup selesai dikirim (${parts} file). Simpan semua part dengan aman.`);
    return { parts };
  } catch (e) {
    console.error('[backup telegram] gagal:', e.message);
    await tgSend(chatId, 'Backup gagal dikirim: ' + esc(e.message));
    return { error: e.message };
  } finally {
    removeTmp(tmpZip);
    backupBusy = false;
  }
}

app.post('/api/admin/backup/telegram', rateLimit({ windowMs: 60 * 60e3, max: 10, name: 'backup-tg' }), auth, adminOnly, (req, res) => {
  const admin = db.users[req.user.username];
  const pw = String((req.body && req.body.password) || '');
  if (!admin || !admin.passwordHash || !checkPw(pw, admin.passwordHash)) return res.status(401).json({ error: 'Password admin salah' });
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_OWNER_ID) return res.status(400).json({ error: 'Telegram belum diatur. Isi TELEGRAM_BOT_TOKEN dan TELEGRAM_OWNER_ID.' });
  if (backupBusy) return res.status(409).json({ error: 'Backup sedang berjalan, tunggu sampai selesai.' });
  sendBackupToTelegram(env.TELEGRAM_OWNER_ID); /* berjalan di latar belakang */
  res.json({ ok: true, message: 'Backup sedang dibuat dan dikirim ke Telegram owner. Owner akan menerima pesan saat selesai.' });
});

/* Pulihkan database dari file backup (db.json). Database yang sekarang disimpan dulu sebagai cadangan. */
app.post('/api/admin/restore', auth, adminOnly, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Pilih file db.json terlebih dahulu' });
  let data;
  try { data = JSON.parse(fs.readFileSync(req.file.path, 'utf8')); } catch (e) { removeTmp(req.file.path); return res.status(400).json({ error: 'File bukan JSON yang valid' }); }
  removeTmp(req.file.path);
  const valid = data && typeof data === 'object' && data.users && typeof data.users === 'object' &&
    Array.isArray(data.products) && Array.isArray(data.transactions) && Array.isArray(data.topups) && Array.isArray(data.categories);
  if (!valid) return res.status(400).json({ error: 'Struktur db.json tidak sesuai dengan aplikasi ini' });
  if (fs.existsSync(DB_FILE)) {
    fs.copyFileSync(DB_FILE, path.join(path.dirname(DB_FILE), 'db.before-restore-' + Date.now() + '.json'));
  }
  for (const k of Object.keys(db)) delete db[k];
  Object.assign(db, data);
  migrateDb();
  saveDb();
  res.json({ ok: true, users: Object.keys(db.users).length, products: db.products.length, transactions: db.transactions.length });
});

app.post('/api/admin/products/:id/files', auth, adminOnly, upload.single('file'), (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  if (!req.file) return res.status(400).json({ error: 'Pilih file terlebih dahulu' });
  try {
    const f = saveProductFile(p, req.file.path, req.file.originalname, req.file.size, req.body && req.body.name);
    res.json({ file: { id: f.id, name: f.name, size: f.size } });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
/* Ubah nama file yang sudah diupload. Ekstensi asli tetap dijaga. Pesanan yang sudah ada ikut memakai nama baru. */
app.patch('/api/admin/products/:id/files/:fid', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  const f = p && (p.files || []).find(x => x.id === req.params.fid);
  if (!f) return res.status(404).json({ error: 'File tidak ditemukan' });
  const raw = path.basename(String((req.body && req.body.name) || '')).replace(/[^\w.\- ()\[\]]/g, '_').trim();
  if (!raw) return res.status(400).json({ error: 'Nama file tidak boleh kosong' });
  const ext = path.extname(f.name).toLowerCase();
  const base = raw.replace(/\.[^.]*$/, '').trim().slice(0, 100) || 'file';
  const name = base + ext;
  f.name = name;
  for (const t of db.transactions) for (const d of t.downloads || []) if (d.fileId === f.id) d.name = name;
  saveDb();
  res.json({ file: { id: f.id, name: f.name, size: f.size } });
});

app.delete('/api/admin/products/:id/files/:fid', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  const f = p && (p.files || []).find(x => x.id === req.params.fid);
  if (!f) return res.status(404).json({ error: 'File tidak ditemukan' });
  p.files = p.files.filter(x => x.id !== f.id);
  try { fs.unlinkSync(path.join(FILES_DIR, f.stored)); } catch (e) { /* file sudah tidak ada */ }
  saveDb();
  res.json({ ok: true });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan' }));

/* Penanganan error terpusat: pesan umum ke browser, detail hanya di log server */
app.use((err, req, res, next) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Ukuran file melebihi 1 GB' });
  if (err && err.type === 'entity.too.large') return res.status(413).json({ error: 'Data terlalu besar' });
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Format data tidak valid' });
  console.error('[error]', err && err.stack ? err.stack : err);
  res.status(500).json({ error: 'Terjadi kesalahan di server' });
});

/* Alamat LAN supaya server bisa dibuka dari HP di Wi-Fi yang sama */
function lanAddresses() {
  return Object.values(os.networkInterfaces()).flat()
    .filter(i => i && !i.internal && (i.family === 'IPv4' || i.family === 4))
    .map(i => i.address);
}

const httpServer = app.listen(PORT, () => {
  wa.init();
  console.log(`${STORE_NAME} berjalan di http://localhost:${PORT}`);
  tgInit();
  for (const ip of lanAddresses()) console.log(`Buka dari HP (Wi-Fi yang sama): http://${ip}:${PORT}`);
});
httpServer.requestTimeout = 60 * 60 * 1000; /* upload file besar dari HP: beri waktu hingga 1 jam */
