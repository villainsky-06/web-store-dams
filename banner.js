/* Banner notifikasi Telegram 16:9 gaya "Official Member Card" (SVG -> PNG, tanpa browser) */
const path = require('path');
const FONT_DIR = path.join(__dirname, 'assets', 'fonts');
const FONT_FILES = [path.join(FONT_DIR, 'Poppins-Bold.ttf'), path.join(FONT_DIR, 'Poppins-Regular.ttf')];

const W = 1280, H = 720;
const INK = '#1A1A1A';
const BG = '#FAF6EF';
const STORE = process.env.STORE_NAME || 'DAMSSTORE';
const C = {
  lavender: '#C9B8FF', yellow: '#FFE14D', blue: '#B5E7FF', pink: '#FFD3EA',
  mint: '#BFF7D3', peach: '#FFD8A8', white: '#FFFFFF', sky: '#38BDF8', red: '#E11D48', purple: '#7C3AED',
};
const THEMES = {
  user: {
    title: 'USER BARU', headPills: ['REGISTERED', 'VERIFIED', 'MEMBER'], headFills: [C.white, C.blue, C.mint],
    statusLabel: 'ACCOUNT STATUS', statusText: 'REGISTERED',
    progress: 'REGISTRATION COMPLETE', about: 'ABOUT ACCOUNT', badges: ['REGISTERED', 'VERIFIED', 'FREE MEMBER'],
    tiles: [C.yellow, C.blue, C.mint, C.pink],
  },
  produk: {
    title: 'PRODUK BARU', headPills: ['NEW', 'LISTED', 'DIGITAL'], headFills: [C.white, C.blue, C.mint],
    statusLabel: 'PRODUCT STATUS', statusText: 'AVAILABLE',
    progress: 'PRODUCT LISTED', about: 'ABOUT PRODUCT', badges: ['NEW', 'LISTED', 'DIGITAL'],
    tiles: [C.yellow, C.blue, C.mint, C.pink],
  },
  trx: {
    title: 'TRANSAKSI SUKSES', headPills: ['PAID', 'SUCCESS', 'DELIVERED'], headFills: [C.white, C.blue, C.mint],
    statusLabel: 'PAYMENT STATUS', statusText: 'BERHASIL',
    progress: 'TRANSACTION COMPLETE', about: 'ABOUT TRANSACTION', badges: ['PAID', 'SUCCESS', 'DELIVERED'],
    tiles: [C.yellow, C.blue, C.mint, C.pink],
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

/* Kotak dengan outline tebal dan bayangan, seperti kartu referensi */
function box(x, y, w, h, fill, rx = 18) {
  return `<rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" rx="${rx}" fill="${INK}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
}
/* Pill: kapsul kecil berisi teks */
function pill(x, y, w, h, fill, text, size = 15) {
  return `${box(x, y, w, h, fill, h / 2)}
  <text x="${x + w / 2}" y="${y + h / 2 + size * 0.36}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${INK}" text-anchor="middle">${svgEsc(text)}</text>`;
}
function txt(x, y, text, size, weight, fill = INK, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-family="Poppins" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${svgEsc(text)}</text>`;
}
function pillFitWidth(text, size) {
  return Math.max(90, Math.round(String(text).length * size * 0.66 + 36));
}

function buildSvg(kind, p) {
  const t = THEMES[kind];
  const time = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const initial = (String(p.name || '?').trim()[0] || '?').toUpperCase();
  let s = '';

  /* Header ungu */
  s += box(30, 24, 1220, 62, C.lavender);
  s += pill(52, 40, 140, 34, C.yellow, STORE, 17);
  s += txt(212, 64, t.title, 24, 700);
  let hx = 1232;
  const headW = t.headPills.map(x => pillFitWidth(x, 13));
  for (let i = t.headPills.length - 1; i >= 0; i--) {
    hx -= headW[i];
    s += pill(hx, 40, headW[i], 34, t.headFills[i], t.headPills[i], 13);
    hx -= 12;
  }

  /* Kartu profil */
  s += box(30, 116, 1220, 162, C.white);
  s += `<circle cx="124" cy="199" r="74" fill="${INK}"/><circle cx="120" cy="195" r="72" fill="${C.yellow}" stroke="${INK}" stroke-width="4"/>
  <circle cx="120" cy="195" r="58" fill="${p.avatar && p.avatar.type === 'img' ? C.white : C.lavender}"/>
  <clipPath id="avClip"><circle cx="120" cy="195" r="58"/></clipPath>`;
  if (p.avatar && p.avatar.type === 'img') {
    /* Gambar produk, dipotong bulat dan diisi penuh */
    s += `<image href="${svgEsc(p.avatar.href)}" x="62" y="137" width="116" height="116" preserveAspectRatio="xMidYMid slice" clip-path="url(#avClip)"/>`;
  } else if (p.avatar && p.avatar.type === 'user') {
    /* Icon user: kepala dan bahu */
    s += `<g clip-path="url(#avClip)"><circle cx="120" cy="176" r="21" fill="${C.white}" stroke="${INK}" stroke-width="4"/>
    <path d="M76 262 C76 222 98 206 120 206 C142 206 164 222 164 262 Z" fill="${C.white}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
  } else {
    s += txt(120, 215, initial, 58, 700, INK, 'middle');
  }
  s += `<circle cx="120" cy="195" r="58" fill="none" stroke="${INK}" stroke-width="3"/>
  <circle cx="172" cy="246" r="15" fill="${C.mint}" stroke="${INK}" stroke-width="3"/>`;
  const nameTxt = p.name || '-';
  s += txt(220, 190, clip(nameTxt, 26), fit(nameTxt, 600, 46), 700);
  s += pill(220, 206, pillFitWidth('VERIFIED', 15), 36, C.blue, 'VERIFIED', 15);
  const sub = p.sub1 || '';
  if (sub) s += pill(220 + pillFitWidth('VERIFIED', 15) + 12, 206, pillFitWidth(sub, 15), 36, C.pink, sub, 15);
  s += txt(220, 268, clip(p.sn ? 'SN: ' + p.sn : '', 40), 20, 700, C.purple);
  s += txt(520, 268, clip(p.joined ? 'Waktu: ' + p.joined : 'Waktu: ' + time, 42), 19, 400, '#555555');
  /* Kotak status */
  s += box(930, 140, 290, 110, C.pink);
  s += txt(1075, 176, t.statusLabel, 15, 700, '#9F1239', 'middle');
  s += txt(1075, 230, p.statusText || t.statusText, fit(p.statusText || t.statusText, 260, 40), 700, C.red, 'middle');

  /* Progress */
  s += box(30, 300, 1220, 100, C.white);
  s += pill(55, 316, 246, 40, C.yellow, t.progress, 14);
  s += txt(1200, 345, '100%', 24, 700, INK, 'end');
  s += box(55, 364, 1165, 22, C.sky, 11);

  /* Empat kartu berwarna */
  const tiles = p.tiles || [];
  for (let i = 0; i < 4; i++) {
    const x = 30 + i * 310, y = 425, w = 290, h = 110;
    const tile = tiles[i] || { label: '-', value: '-', sub: '-' };
    s += box(x, y, w, h, t.tiles[i]);
    s += txt(x + 18, y + 30, tile.label, 14, 700, '#333333');
    s += txt(x + 18, y + 70, clip(tile.value, 18), fit(tile.value, 250, 32, 20), 700);
    s += pill(x + 18, y + 80, Math.min(w - 36, pillFitWidth(tile.sub, 13)), 24, C.white, clip(tile.sub, 22), 13);
  }

  /* Panel bawah */
  s += box(30, 560, 720, 106, C.white);
  s += txt(52, 590, t.about, 14, 700, C.purple);
  s += txt(52, 620, clip(p.aboutTitle || '-', 56), fit(p.aboutTitle || '-', 680, 22, 16), 700);
  s += txt(52, 648, clip(p.aboutBody || '', 90), 16, 400, '#333333');
  s += box(770, 560, 480, 106, C.peach);
  s += txt(792, 590, 'BADGES', 14, 700, '#C2410C');
  let bx = 792;
  for (const b of t.badges) {
    const bw = pillFitWidth(b, 13);
    s += pill(bx, 604, bw, 30, C.white, b, 13);
    bx += bw + 12;
  }

  /* Footer */
  s += txt(34, 702, '© ' + STORE, 16, 700, '#6B6B6B');
  s += txt(1246, 702, 'POWERED BY ' + STORE, 16, 700, '#6B6B6B', 'end');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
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
    const short = username.replace(/^g_/, '').replace(/_g$/, '').replace(/@.*/, '').toUpperCase();
    p = {
      name, sn: short.slice(0, 16), sub1: 'FREE', joined: time, statusText: 'REGISTERED', avatar: okImg(opts.img) ? { type: 'img', href: opts.img } : { type: 'user' },
      tiles: [
        { label: 'REGISTRATION CODE', value: short.slice(0, 16) || '-', sub: 'YOUR UNIQUE CODE' },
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
    const stock = f['stok'] || '0';
    const stockText = /^unlimited$/i.test(stock) ? 'Unlimited' : stock;

    p = {
      name, sn: cat.toUpperCase().slice(0, 16), sub1: 'NEW PRODUCT', joined: time, statusText: 'AVAILABLE',
      avatar: okImg(opts.img) ? { type: 'img', href: opts.img } : null,
      tiles: [
        { label: 'PRICE', value: price, sub: 'HARGA JUAL' },
        { label: 'CATEGORY', value: cat, sub: 'KATALOG' },
        { label: 'AVAILABLE STOCK', value: stockText, sub: 'STOK TERSEDIA' },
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
