/* Banner notifikasi Telegram 16:9 gaya "Official Member Card" (SVG -> PNG, tanpa browser) */
const path = require('path');
const FONT_DIR = path.join(__dirname, 'assets', 'fonts');
const FONT_FILES = [path.join(FONT_DIR, 'Poppins-Bold.ttf'), path.join(FONT_DIR, 'Poppins-Regular.ttf')];

const W = 1280, H = 720;
const STORE = process.env.STORE_NAME || 'DAMSSTORE';
/* Palet neon biru, selaras dengan tema web (--neon #00e5ff, --neon2 #3b82f6) */
const C = {
  cyan: '#22d3ee', neon: '#00e5ff', blue: '#3b82f6', indigo: '#818cf8', teal: '#2dd4bf',
  text: '#eaf9ff', soft: '#bfefff', muted: '#7fa9b8', dim: '#4f7a92', ok: '#34d399',
};
const THEMES = {
  user: {
    title: 'USER BARU', tag: 'VERIFIED', steps: ['REGISTERED', 'VERIFIED', 'ACTIVE'],
    statusLabel: 'ACCOUNT STATUS', statusText: 'REGISTERED', about: 'ABOUT ACCOUNT',
    tiles: [C.cyan, C.blue, C.indigo, C.teal],
  },
  produk: {
    title: 'PRODUK BARU', tag: 'NEW', steps: ['CREATED', 'LISTED', 'AVAILABLE'],
    statusLabel: 'PRODUCT STATUS', statusText: 'AVAILABLE', about: 'ABOUT PRODUCT',
    tiles: [C.cyan, C.blue, C.indigo, C.teal],
  },
  trx: {
    title: 'TRANSAKSI SUKSES', tag: 'SUCCESS', steps: ['ORDERED', 'PAID', 'DELIVERED'],
    statusLabel: 'PAYMENT STATUS', statusText: 'BERHASIL', about: 'ABOUT TRANSACTION',
    tiles: [C.cyan, C.blue, C.indigo, C.teal],
  },
};

const okImg = v => /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(String(v || ''));
function decodeHtml(s) {
  return String(s ?? '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}
function svgEsc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
/* Ukuran font diperkecil sampai teks muat di lebar maksimal */
function fit(text, maxW, size, min = 18) {
  let s = size;
  while (s > min && String(text).length * s * 0.68 > maxW) s -= 2;
  return s;
}
function clip(text, max) {
  const t = String(text || '');
  return t.length > max ? t.slice(0, max - 1) + '…' : t;
}

function parseNotif(text) {
  const plain = decodeHtml(String(text || '').replace(/<[^>]+>/g, ''));
  const lines = plain.split('\n').map(s => s.trim()).filter(Boolean);
  const title = (lines[0] || '').toUpperCase();
  const fields = {};
  const loose = [];
  for (const l of lines.slice(1)) {
    const m = l.match(/^([^:]{2,24}):\s*(.+)$/);
    if (m) fields[m[1].trim().toLowerCase()] = m[2].trim();
    else loose.push(l);
  }
  let kind = null;
  if (title.includes('USER BARU')) kind = 'user';
  else if (title.includes('PRODUK BARU')) kind = 'produk';
  else if (title.includes('TRANSAKSI')) kind = 'trx';
  return { kind, fields, loose };
}

/* ---------- Elemen gambar bertema neon ---------- */
/* Panel kaca gelap dengan garis tepi neon bercahaya */
function panel(x, y, w, h, accent = C.cyan, rx = 20) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="2" filter="url(#glow)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#panel)" stroke="${accent}" stroke-opacity=".6" stroke-width="1.4"/>
  <rect x="${x + 18}" y="${y + 1}" width="${Math.max(0, w - 36)}" height="1.4" fill="url(#shine)"/>`;
}
/* Pill: kapsul transparan berwarna dengan garis tepi */
function pill(x, y, w, h, color, text, size = 15, textColor = null) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-opacity=".75" stroke-width="1.4"/>
  <text x="${x + w / 2}" y="${y + h / 2 + size * 0.36}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${textColor || color}" text-anchor="middle" letter-spacing="0.6">${svgEsc(text)}</text>`;
}
function txt(x, y, text, size, weight, fill = C.text, anchor = 'start', extra = '') {
  return `<text x="${x}" y="${y}" font-family="Poppins" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${svgEsc(text)}</text>`;
}
function pillFitWidth(text, size) {
  return Math.max(90, Math.round(String(text).length * size * 0.66 + 36));
}
const CHECK = (cx, cy, k = 1, col = '#03131f') => `<path d="M${cx - 6 * k} ${cy + 0.5 * k} L${cx - 1.5 * k} ${cy + 5 * k} L${cx + 7 * k} ${cy - 5 * k}" fill="none" stroke="${col}" stroke-width="${3 * k}" stroke-linecap="round" stroke-linejoin="round"/>`;

function buildSvg(kind, p) {
  const t = THEMES[kind];
  const time = p.joined || new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const initial = (String(p.name || '?').trim()[0] || '?').toUpperCase();
  let s = '';

  /* Header: nama toko, judul, waktu */
  s += panel(30, 24, 1220, 64, C.cyan);
  const sw = Math.max(140, pillFitWidth(STORE, 17));
  s += pill(52, 40, sw, 34, C.cyan, STORE, 17);
  s += txt(52 + sw + 22, 64, t.title, 25, 700, C.text, 'start', 'letter-spacing="1" filter="url(#tglow)"');
  s += `<circle cx="${1232 - time.length * 7.7 - 24}" cy="57" r="4.5" fill="${C.ok}" filter="url(#tglow)"/>`;
  s += txt(1232, 63, time, 17, 400, C.muted, 'end');

  /* Kartu profil */
  s += panel(30, 112, 1220, 170, C.blue);
  const hasImg = p.avatar && p.avatar.type === 'img';
  s += `<circle cx="124" cy="197" r="70" fill="none" stroke="url(#edge)" stroke-width="5" filter="url(#glow)"/>
  <circle cx="124" cy="197" r="70" fill="none" stroke="url(#edge)" stroke-width="4"/>
  <circle cx="124" cy="197" r="59" fill="${hasImg ? '#0a1a2e' : '#0b2038'}"/>
  <clipPath id="avClip"><circle cx="124" cy="197" r="59"/></clipPath>`;
  if (hasImg) {
    s += `<image href="${svgEsc(p.avatar.href)}" x="65" y="138" width="118" height="118" preserveAspectRatio="xMidYMid slice" clip-path="url(#avClip)"/>`;
  } else if (p.avatar && p.avatar.type === 'user') {
    s += `<g clip-path="url(#avClip)"><circle cx="124" cy="178" r="21" fill="#0e3a5c" stroke="${C.neon}" stroke-width="3.5"/>
    <path d="M80 264 C80 224 102 208 124 208 C146 208 168 224 168 264 Z" fill="#0e3a5c" stroke="${C.neon}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
  } else {
    s += txt(124, 217, initial, 58, 700, C.neon, 'middle', 'filter="url(#tglow)"');
  }
  s += `<circle cx="124" cy="197" r="59" fill="none" stroke="${C.neon}" stroke-opacity=".5" stroke-width="2"/>
  <circle cx="176" cy="250" r="15" fill="${C.ok}" stroke="#06111e" stroke-width="4"/>${CHECK(176, 250, 0.9)}`;
  const nameTxt = p.name || '-';
  s += txt(224, 190, clip(nameTxt, 26), fit(nameTxt, 620, 46), 700, C.text);
  const vw = pillFitWidth(t.tag, 15);
  s += pill(224, 206, vw, 36, C.cyan, t.tag, 15);
  const sub = p.sub1 || '';
  if (sub) s += pill(224 + vw + 12, 206, pillFitWidth(sub, 15), 36, C.indigo, sub, 15);
  const info = p.info != null ? p.info : (p.sn ? 'SN: ' + p.sn : '');
  s += txt(224, 270, clip(info, 40), 20, 700, '#67e8f9');
  /* Kotak status */
  s += panel(930, 136, 296, 122, C.teal, 18);
  s += txt(1078, 172, t.statusLabel, 14, 700, C.muted, 'middle', 'letter-spacing="2"');
  const st = p.statusText || t.statusText;
  s += txt(1078, 226, st, fit(st, 260, 40), 700, '#5eead4', 'middle', 'filter="url(#tglow)"');
  s += `<rect x="1018" y="240" width="120" height="3" rx="1.5" fill="url(#edge)"/>`;

  /* Alur status: semua langkah sudah selesai */
  s += panel(30, 306, 1220, 96, C.cyan);
  const nx = [150, 640, 1130], ny = 338;
  s += `<rect x="${nx[0]}" y="${ny - 2}" width="${nx[2] - nx[0]}" height="4" rx="2" fill="url(#edge)" filter="url(#glow)"/>
  <rect x="${nx[0]}" y="${ny - 2}" width="${nx[2] - nx[0]}" height="4" rx="2" fill="url(#edge)"/>`;
  t.steps.forEach((lb, i) => {
    s += `<circle cx="${nx[i]}" cy="${ny}" r="17" fill="${C.neon}" fill-opacity=".35" filter="url(#glow)"/>
    <circle cx="${nx[i]}" cy="${ny}" r="15" fill="#06182a" stroke="${C.neon}" stroke-width="3"/>${CHECK(nx[i], ny, 0.8, C.neon)}`;
    s += txt(nx[i], 382, lb, 15, 700, C.soft, 'middle', 'letter-spacing="2"');
  });

  /* Empat kartu info */
  const tiles = p.tiles || [];
  for (let i = 0; i < 4; i++) {
    const x = 30 + i * 310, y = 426, w = 290, h = 118;
    const tile = tiles[i] || { label: '-', value: '-', sub: '-' };
    const ac = t.tiles[i];
    s += panel(x, y, w, h, ac);
    s += `<circle cx="${x + 24}" cy="${y + 30}" r="5" fill="${ac}" filter="url(#tglow)"/>`;
    s += txt(x + 38, y + 35, tile.label, 14, 700, C.muted, 'start', 'letter-spacing="1.5"');
    s += txt(x + 20, y + 76, clip(tile.value, 22), fit(tile.value, 250, 32, 16), 700, C.text);
    s += pill(x + 20, y + 86, Math.min(w - 40, pillFitWidth(tile.sub, 12)), 24, ac, clip(tile.sub, 22), 12);
  }

  /* Panel keterangan */
  s += panel(30, 566, 1220, 100, C.indigo);
  s += `<rect x="52" y="584" width="4" height="64" rx="2" fill="url(#edgeV)"/>`;
  s += txt(72, 598, t.about, 14, 700, C.cyan, 'start', 'letter-spacing="2"');
  s += txt(72, 628, clip(p.aboutTitle || '-', 60), fit(p.aboutTitle || '-', 1000, 24, 16), 700, C.text);
  s += txt(72, 654, clip(p.aboutBody || '', 110), 16, 400, '#9ec5d6');
  /* Segel toko */
  s += `<path d="M1190 584 L1216 594 V616 C1216 634 1204 645 1190 651 C1176 645 1164 634 1164 616 V594 Z" fill="${C.neon}" fill-opacity=".12" stroke="${C.neon}" stroke-width="2.5" stroke-linejoin="round" filter="url(#tglow)"/>
  <path d="M1190 584 L1216 594 V616 C1216 634 1204 645 1190 651 C1176 645 1164 634 1164 616 V594 Z" fill="none" stroke="${C.neon}" stroke-width="2.5" stroke-linejoin="round"/>${CHECK(1190, 616, 1.1, C.neon)}`;

  /* Footer */
  s += `<rect x="30" y="684" width="1220" height="1.4" fill="url(#shine)"/>`;
  s += txt(34, 708, '© ' + STORE, 15, 700, C.dim);
  s += txt(1246, 708, 'POWERED BY ' + STORE, 15, 700, C.dim, 'end', 'letter-spacing="1"');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060d1b"/><stop offset="1" stop-color="#02060d"/></linearGradient>
    <radialGradient id="gA" cx="1080" cy="40" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.neon}" stop-opacity=".20"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></radialGradient>
    <radialGradient id="gB" cx="140" cy="690" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blue}" stop-opacity=".26"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="#38bdf8" stroke-opacity=".055" stroke-width="1"/></pattern>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1f38" stop-opacity=".92"/><stop offset="1" stop-color="#07111f" stop-opacity=".92"/></linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
    <linearGradient id="edgeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".5" stop-color="${C.neon}" stop-opacity=".55"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
    <filter id="glow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="tglow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#gA)"/>
  <rect width="${W}" height="${H}" fill="url(#gB)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  ${s}
</svg>`;
}

/* Render banner PNG dari teks notifikasi. Mengembalikan null jika bukan notif yang didukung. */
function renderNotifBanner(text, opts = {}) {
  const { Resvg } = require('@resvg/resvg-js');
  const { kind, fields: f, loose } = parseNotif(text);
  if (!kind) return null;
  const time = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  let p;
  if (kind === 'user') {
    const name = f['nama'] || loose[0] || '-';
    const username = f['username'] || '-';
    const via = f['via'] || '-';
    const email = f['email'] && f['email'] !== '-' ? f['email'] : '';
    p = {
      name, sub1: 'FREE', joined: time, statusText: 'REGISTERED', avatar: okImg(opts.img) ? { type: 'img', href: opts.img } : { type: 'user' },
      info: email || ('@' + username),
      tiles: [
        { label: 'USERNAME', value: username, sub: 'LOGIN ID' },
        { label: 'ACCOUNT TYPE', value: 'FREE', sub: 'STANDARD MEMBER' },
        { label: 'VERIFICATION', value: 'VERIFIED', sub: via.toUpperCase() },
        { label: 'MEMBERSHIP', value: 'ACTIVE', sub: 'MEMBER STATUS' },
      ],
      aboutTitle: 'Registered as ' + name,
      aboutBody: 'Akun ' + username + ' berhasil didaftarkan lewat ' + via + '.',
    };
  } else if (kind === 'produk') {
    const name = loose[0] || f['nama'] || '-';
    const price = f['harga'] || '-';
    const cat = f['kategori'] || '-';
    const stok = f['stok tersedia'] || '-';
    p = {
      name, info: 'Katalog ' + STORE, sub1: cat.toUpperCase().slice(0, 16), joined: time, statusText: 'AVAILABLE',
      avatar: okImg(opts.img) ? { type: 'img', href: opts.img } : null,
      tiles: [
        { label: 'PRICE', value: price, sub: 'HARGA JUAL' },
        { label: 'CATEGORY', value: cat, sub: 'KATALOG' },
        { label: 'STOCK', value: stok.toUpperCase(), sub: 'STOK TERSEDIA' },
        { label: 'STATUS', value: 'ACTIVE', sub: 'SIAP DIJUAL' },
      ],
      aboutTitle: name,
      aboutBody: 'Produk baru telah ditambahkan ke katalog ' + STORE + '.',
    };
  } else {
    const product = f['produk'] || '-';
    const price = f['harga'] || '-';
    const id = f['id'] || '-';
    const status = f['status'] || '-';
    const method = f['metode'] || 'Saldo';
    p = {
      name: product, sn: id.slice(0, 16), sub1: 'PAID', joined: time, statusText: 'BERHASIL',
      avatar: /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(String(opts.img || '')) ? { type: 'img', href: opts.img } : null,
      tiles: [
        { label: 'AMOUNT', value: price, sub: 'TOTAL BAYAR' },
        { label: 'PRODUCT', value: product, sub: 'PRODUK DIBELI' },
        { label: 'METHOD', value: method, sub: 'METODE' },
        { label: 'TRANSACTION ID', value: id.slice(0, 18), sub: clip(status, 22) },
      ],
      aboutTitle: product,
      aboutBody: 'Pembayaran berhasil. Pesanan Anda sudah diproses.',
    };
  }
  const svg = buildSvg(kind, p);
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Poppins' },
  });
  return r.render().asPng();
}

module.exports = { renderNotifBanner, buildSvg, parseNotif };
