/* Banner notifikasi Telegram 16:9 bertema neobrutalism (SVG -> PNG, tanpa browser) */
const path = require('path');
const FONT_DIR = path.join(__dirname, 'assets', 'fonts');
const FONT_FILES = [path.join(FONT_DIR, 'Poppins-Bold.ttf'), path.join(FONT_DIR, 'Poppins-Regular.ttf')];

const W = 1280, H = 720;
const INK = '#0B0B0B';
const THEMES = {
  user: { bg: '#FFD23F', accent: '#FF5C8A', deco: '#4D7CFF', label: 'USER BARU', icon: 'circle' },
  produk: { bg: '#FF9AC7', accent: '#FFE94D', deco: '#4D7CFF', label: 'PRODUK BARU', icon: 'star' },
  trx: { bg: '#7DFFA6', accent: '#FFE94D', deco: '#FF5C8A', label: 'TRANSAKSI SUKSES', icon: 'bolt' },
};

function decodeHtml(s) {
  return String(s ?? '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}
function svgEsc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
/* Pecah teks jadi baris, maksimal `maxLines` baris berisi ~`maxChars` karakter. */
function wrapLines(text, maxChars, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (next.length <= maxChars) cur = next;
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].slice(0, maxChars - 1).trimEnd() + '…';
    return kept;
  }
  return lines;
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

/* Stiker neobrutal: kotak tebal, bayangan keras, sedikit miring */
function sticker({ x, y, w, h, fill, rot = 0, text, size = 40, color = INK, align = 'middle' }) {
  w = Math.max(w, Math.round(String(text || '').length * size * 0.68 + 70));
  const tx = align === 'start' ? x + 24 : x + w / 2;
  const anchor = align === 'start' ? 'start' : 'middle';
  return `
  <g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x + 10}" y="${y + 10}" width="${w}" height="${h}" rx="18" fill="${INK}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${INK}" stroke-width="7"/>
    <text x="${tx}" y="${y + h / 2 + size * 0.36}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${color}" text-anchor="${anchor}">${svgEsc(text)}</text>
  </g>`;
}
function deco(theme) {
  const d = theme.deco, a = theme.accent;
  return `
  <g stroke="${INK}" stroke-width="8">
    <circle cx="1130" cy="560" r="105" fill="${d}"/>
    <polygon points="1175,300 1235,405 1115,405" fill="${a}"/>
    <rect x="1010" y="380" width="90" height="90" fill="#FFFFFF" transform="rotate(14 1055 425)"/>
  </g>`;
}
function star(cx, cy, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push((cx + rad * Math.cos(ang)).toFixed(1) + ',' + (cy + rad * Math.sin(ang)).toFixed(1));
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="7"/>`;
}
function bolt(cx, cy, s, fill) {
  return `<polygon points="${cx},${cy - s} ${cx - s * 0.7},${cy + s * 0.1} ${cx - s * 0.05},${cy + s * 0.1} ${cx - s * 0.25},${cy + s} ${cx + s * 0.7},${cy - s * 0.15} ${cx + s * 0.05},${cy - s * 0.15}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
}
function dots() {
  let out = '';
  for (let y = 34; y < H; y += 44) for (let x = 34; x < W; x += 44) out += `<circle cx="${x}" cy="${y}" r="3.2" fill="${INK}" opacity="0.13"/>`;
  return out;
}
function frame(theme) {
  return `
  <rect x="26" y="26" width="${W - 52}" height="${H - 52}" rx="34" fill="none" stroke="${INK}" stroke-width="14"/>
  <rect x="${W - 86}" y="${H - 86}" width="10" height="10" fill="${INK}"/>`;
}
function footer(time) {
  return `
  <rect x="0" y="${H - 84}" width="${W}" height="84" fill="${INK}"/>
  <text x="60" y="${H - 30}" font-family="Poppins" font-weight="700" font-size="34" fill="#FFFFFF" letter-spacing="3">DAMSSTORE</text>
  <text x="${W - 60}" y="${H - 30}" font-family="Poppins" font-weight="700" font-size="26" fill="#FFFFFF" text-anchor="end">${svgEsc(time)}</text>`;
}

function buildSvg(kind, p) {
  const t = THEMES[kind];
  const time = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' });
  let body = '';
  if (kind === 'user') {
    const nameLines = wrapLines(p.name, 14, 2);
    body += chip(70, 90, t.label, INK, '#FFFFFF', 34);
    nameLines.forEach((ln, i) => { body += `<text x="70" y="${300 + i * 118}" font-family="Poppins" font-weight="700" font-size="104" fill="${INK}">${svgEsc(ln)}</text>`; });
    const base = 300 + (nameLines.length - 1) * 118 + 110;
    body += sticker({ x: 70, y: base, w: 520, h: 84, fill: '#FFFFFF', rot: -1.5, text: '@' + (p.username || '-'), size: 44, align: 'start' });
    body += sticker({ x: 70, y: base + 110, w: 720, h: 70, fill: t.accent, rot: 1, text: p.email || '-', size: 34, align: 'start' });
    body += sticker({ x: 800, y: 110, w: 300, h: 74, fill: t.deco, rot: 6, text: 'VIA ' + (p.via || '-').toUpperCase(), size: 30, color: '#FFFFFF' });
    body += deco(t);
  } else if (kind === 'produk') {
    const nameLines = wrapLines(p.name, 14, 2);
    body += chip(70, 90, t.label, INK, '#FFFFFF', 34);
    nameLines.forEach((ln, i) => { body += `<text x="70" y="${290 + i * 130}" font-family="Poppins" font-weight="700" font-size="112" fill="${INK}">${svgEsc(ln)}</text>`; });
    const base = 290 + (nameLines.length - 1) * 130 + 100;
    body += sticker({ x: 70, y: base, w: 430, h: 78, fill: '#FFFFFF', rot: -2, text: p.cat || '-', size: 40, align: 'start' });
    body += sticker({ x: 70, y: base + 110, w: 380, h: 78, fill: t.accent, rot: 1.5, text: p.type ? p.type.toUpperCase() : 'PRODUK', size: 36, align: 'start' });
    body += sticker({ x: 720, y: 330, w: 470, h: 150, fill: t.accent, rot: -4, text: p.price || '-', size: 84 });
    body += star(1040, 180, 90, '#FFFFFF');
    body += `<circle cx="1120" cy="560" r="70" fill="${t.deco}" stroke="${INK}" stroke-width="8"/>`;
  } else {
    body += chip(70, 90, t.label, '#0B0B0B', '#FFFFFF', 34);
    body += sticker({ x: 70, y: 210, w: 760, h: 200, fill: '#FFFFFF', rot: -2, text: p.price || '-', size: 140, align: 'start' });
    const nameLines = wrapLines(p.name, 22, 2);
    nameLines.forEach((ln, i) => { body += `<text x="70" y="${500 + i * 84}" font-family="Poppins" font-weight="700" font-size="74" fill="${INK}">${svgEsc(ln)}</text>`; });
    const base = 500 + (nameLines.length - 1) * 84 + 60;
    if (p.id) body += sticker({ x: 70, y: base, w: 560, h: 70, fill: t.accent, rot: 1, text: 'ID ' + p.id, size: 30, align: 'start' });
    body += bolt(1040, 260, 150, t.accent);
    body += sticker({ x: 850, y: 470, w: 340, h: 92, fill: '#FFFFFF', rot: 6, text: 'BERHASIL', size: 40 });
    body += `<circle cx="1120" cy="170" r="54" fill="${t.deco}" stroke="${INK}" stroke-width="8"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${t.bg}"/>
  ${dots()}
  ${frame(t)}
  ${footer(time)}
  ${body}
</svg>`;
}
function chip(x, y, text, fill, color, size) {
  const w = Math.round(text.length * size * 0.66 + 44);
  return `
  <g transform="rotate(-2 ${x} ${y})">
    <rect x="${x + 8}" y="${y + 8}" width="${w}" height="${size + 30}" rx="12" fill="${INK}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${size + 30}" rx="12" fill="${fill}" stroke="${INK}" stroke-width="6"/>
    <text x="${x + w / 2}" y="${y + size + 12}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${color}" text-anchor="middle" letter-spacing="2">${svgEsc(text)}</text>
  </g>`;
}

/* Render banner PNG dari teks notifikasi. Mengembalikan null jika bukan notif yang didukung. */
function renderNotifBanner(text) {
  const { Resvg } = require('@resvg/resvg-js');
  const { kind, fields, loose } = parseNotif(text);
  if (!kind) return null;
  const p = kind === 'user'
    ? { name: fields['nama'] || loose[0] || '-', username: fields['username'], email: fields['email'], via: fields['via'] }
    : kind === 'produk'
      ? { name: loose[0] || fields['nama'] || '-', cat: fields['kategori'], price: fields['harga'], type: fields['jenis'] }
      : { name: fields['produk'] || '-', price: fields['harga'], id: fields['id'] };
  const svg = buildSvg(kind, p);
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Poppins' },
  });
  return r.render().asPng();
}

module.exports = { renderNotifBanner, buildSvg, parseNotif };
