/* ============ ICONS ============ */
const ICONS = {
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M4 21V11M20 21V11M4 21h16"/><path d="M9 21v-5h6v5"/>',
  dashboard:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  receipt:'<path d="M5 2v20l2.5-1.5L10 22l2-1.5L14 22l2.5-1.5L19 22V2l-2.5 1.5L14 2l-2 1.5L10 2 7.5 3.5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  wallet:'<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M16 13h2M2 10h20"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  grip:'<circle cx="9" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.6" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.6" fill="currentColor" stroke="none"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M9 18h6"/>',
  code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/>',
  film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>',
  palette:'<path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4c3 0 5.6-2.5 5.6-5.6C22 6 17.5 2 12 2z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11.5" r="1"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  server:'<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1"/><rect x="17" y="14" width="4" height="7" rx="1"/>',
  package:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  whatsapp:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  telegram:'<path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.5c.2.6.9.8 1.4.4l2.6-2.1 4.6 3.4c.6.4 1.4.1 1.6-.6L23 4.9c.2-.9-.6-1.5-1.5-1.4z"/>',
  tiktok:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/>'
};
const ic = (name, cls='') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.package}</svg>`;
/* Ikon berkilau dengan bintang kecil yang memancar keluar */
const sparkIcon = () => `<span class="spk" aria-hidden="true">${ic('sparkle')}<i style="--x:-17px;--y:-15px;--d:0s"></i><i style="--x:18px;--y:-13px;--d:.45s"></i><i style="--x:-14px;--y:15px;--d:.9s"></i><i style="--x:16px;--y:14px;--d:1.35s"></i><i style="--x:1px;--y:-22px;--d:1.8s"></i><i style="--x:-22px;--y:3px;--d:.7s"></i></span>`;
const GOOGLE_G = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;

/* ============ STATE ============ */
let token = localStorage.getItem('dams_token');
const S = { config:{storeName:'DAMSSTORE', socials:{}, googleClientId:''}, me:null, categories:[], products:[], transactions:[], topups:[] };
let adminProducts = [], adminTrx = [], adminTopups = [], adminLoaded = false;
let navTok = 0;   /* nomor navigasi: kalau menu ditekan berulang, hanya yang terakhir yang dirender */
let payChoice = null, selVariant = null, buyChoice = 'saldo';
let adminCoupons = [];
let panelDraft = {u:'', p:''};
let rentQtyVal = 1;
let kelolaTab = 'list';
function kelolaTabs(){
  return `<div class="seg" role="tablist" data-anim>
    <button type="button" class="seg-btn ${kelolaTab === 'list' ? 'on' : ''}" data-act="kelola-tab" data-t="list">Daftar Produk (${adminProducts.length})</button>
    <button type="button" class="seg-btn ${kelolaTab === 'add' ? 'on' : ''}" data-act="kelola-tab" data-t="add">+ Tambah Produk</button>
  </div>`;
}
function savePanelDraft(){ const u = document.getElementById('panelUser'), pw = document.getElementById('panelPass'); if(u && pw) panelDraft = {u:u.value, p:pw.value}; }
const openVar = new Set();
let route = 'home', param = null, query = '', category = 'Semua';
let balHidden = localStorage.getItem('dams_bal_hidden') === '1';
let pending = null, authMode = 'login', authErr = '';

/* ============ HELPERS ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const fmtDate = d => new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
const initial = u => esc((u?.name || 'U').trim()[0]?.toUpperCase() || 'U');
/* Foto profil user; tanpa foto (atau foto Google kosong) tampil ikon profil di latar biru mengikuti tema */
const avatarFallback = () => `<span class="avatar-fallback">${ic('user')}</span>`;
const avatarHTML = u => `<span class="av-wrap">${u?.avatar ? `<img src="${esc(u.avatar)}" alt="Foto profil" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('av-fail')">` : ''}${avatarFallback()}</span>`;
const isAdmin = () => S.me?.role === 'admin';
const categories = () => ['Semua', ...new Set([...(S.categories || []), ...S.products.map(p => p.cat)])];
const thumb = (p, cls='') => p.img ? `<img src="${p.img}" alt="${esc(p.name)}">` : ic(p.icon || 'package', cls);
const statusBadge = s => `<span class="badge ${['Berhasil','success'].includes(s) ? 'ok' : ['failed','Gagal','Dibatalkan','Ditolak'].includes(s) ? 'no' : 'wait'}">${esc(s)}</span>`;
const topupLabel = t => ({success:'Berhasil', failed:'Gagal', cancelled:'Dibatalkan', verifying:'Menunggu verifikasi'}[t.status] || (t.manual ? 'Belum dibayar' : 'Menunggu'));
const methodName = id => id === 'meldapay' || !id ? 'Meldapay' : ((S.config.payments || []).find(m => m.id === id)?.label || String(id).toUpperCase());
/* Stok & varian */
const hasVar = p => (p.variants || []).length > 0;
const minPrice = p => { const on = p.variants.filter(v => v.inStock); return Math.min(...(on.length ? on : p.variants).map(v => v.price)); };
const priceText = p => hasVar(p) ? 'Mulai ' + rp(minPrice(p)) : rp(p.price);
const stockMode = o => o.unlimited ? 'unlimited' : (o.stock > 0 ? 'stock' : 'out');
function stockFields(o){
  const m = stockMode(o);
  return `<select name="mode" data-mode aria-label="Status stok">
      <option value="stock" ${m === 'stock' ? 'selected' : ''}>Ada (jumlah)</option>
      <option value="out" ${m === 'out' ? 'selected' : ''}>Habis</option>
      <option value="unlimited" ${m === 'unlimited' ? 'selected' : ''}>Unlimited</option>
    </select><input type="number" name="stock" min="0" step="1" value="${m === 'stock' ? Number(o.stock) : 1}" aria-label="Jumlah stok" style="${m === 'stock' ? '' : 'display:none'}">`;
}
function stockBody(fd){
  if(fd.mode === 'unlimited') return {unlimited:true};
  if(fd.mode === 'out') return {unlimited:false, stock:0};
  return {unlimited:false, stock:fd.stock};
}
const stockOk = fd => fd.mode !== 'stock' || (fd.stock !== '' && Number.isInteger(Number(fd.stock)) && Number(fd.stock) >= 0);
async function copyText(v){
  try{ await navigator.clipboard.writeText(v); toast('Disalin'); }
  catch(e){
    const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); toast('Disalin'); }catch(_){ toast('Gagal menyalin'); }
    ta.remove();
  }
}

/* Pesan gagal/error otomatis memakai ikon silang merah; pesan sukses memakai ceklis biru. */
const TOAST_ERR_RE = /gagal|error|salah|ditolak|terputus|tidak|belum|habis|kedaluwarsa|kedaluarsa|terlalu|harus|wajib|dikunci|kosong|invalid|percobaan/i;
function toast(msg, kind){
  const t = $('#toast');
  const text = String(msg ?? '');
  const isErr = kind === 'err' || (kind !== 'ok' && TOAST_ERR_RE.test(text));
  t.className = 'toast ' + (isErr ? 'err' : 'ok');
  t.innerHTML = `${ic(isErr ? 'x' : 'check')}<span>${esc(text)}</span>`;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), isErr ? 3600 : 2400);
}
function downscale(dataUrl, max, cb){
  const im = new Image();
  im.onload = () => {
    const s = Math.min(1, max / Math.max(im.width, im.height));
    const c = document.createElement('canvas');
    c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    cb(c.toDataURL('image/jpeg', .85));
  };
  im.src = dataUrl;
}
function readImage(file, cb, max = 320){
  if(!file || !file.type.startsWith('image/')) return toast('Pilih file gambar');
  const r = new FileReader();
  r.onload = () => downscale(r.result, max, cb);
  r.readAsDataURL(file);
}

/* ============ API ============ */
/* Upload file dengan progres (XHR, karena fetch tidak menyediakan progres upload) */
/* Pilih file bergaya kaca (pengganti input file polos) */
const PRODUCT_ACCEPT = '.apk,.zip,.rar,.7z,.tar,.gz,.pdf,.txt,.py,.js,.json,.html,.php,.java,.kt,.sql,.csv,.md';
function filePickHTML(id, accept, multiple){
  return `<div class="fp-wrap"><label class="btn ghost small fp-btn">${ic('image')} Pilih file<input type="file" id="${id}" ${multiple ? 'multiple' : ''} accept="${accept}" hidden></label><span class="fp-name muted small" data-for="${id}">Belum ada file dipilih</span></div>`;
}
/* Daftar file terpilih dengan kolom nama (bisa diubah sebelum produk disimpan) */
function renderPickList(files){
  const list = document.getElementById('prodPickList');
  const txt = document.querySelector('.fp-name[data-for="prodFiles"]');
  if(!list) return;
  const arr = [...files];
  if(txt) txt.textContent = arr.length ? arr.length + ' file dipilih' : 'Belum ada file dipilih';
  list.innerHTML = arr.map((f, i) => {
    const dot = f.name.lastIndexOf('.');
    const stem = dot > 0 ? f.name.slice(0, dot) : f.name;
    const ext = dot > 0 ? f.name.slice(dot) : '';
    return `<div class="pick-row"><input type="text" data-pickname="${i}" value="${esc(stem)}" maxlength="100" aria-label="Nama file"><span class="pick-ext">${esc(ext)}</span><span class="pick-size muted small">${(f.size / 1048576).toFixed(2)} MB</span></div>`;
  }).join('');
}
function uploadFile(path, file, onProgress, displayName){
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', path);
    if(token) xhr.setRequestHeader('Authorization', 'Bearer ' + token);
    xhr.upload.onprogress = e => { if(e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
    xhr.onload = () => {
      let j = {};
      try{ j = JSON.parse(xhr.responseText || '{}'); }catch(_){}
      if(xhr.status >= 200 && xhr.status < 300) resolve(j);
      else reject(new Error(j.error || 'Upload gagal'));
    };
    xhr.onerror = () => reject(new Error('Koneksi terputus saat upload'));
    const fd = new FormData();
    if(displayName) fd.append('name', displayName);
    fd.append('file', file);
    xhr.send(fd);
  });
}
function showProg(box, pct, label){
  if(!box) return;
  box.hidden = false;
  box.querySelector('i').style.width = Math.round(pct * 100) + '%';
  box.querySelector('span').textContent = label + ' — ' + Math.round(pct * 100) + '%';
}
async function api(path, opts = {}){
  const isForm = opts.body instanceof FormData;
  const headers = isForm ? {} : {'Content-Type':'application/json'};
  if(token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(path, {
    method: opts.method || 'GET',
    headers,
    body: isForm ? opts.body : (opts.body ? JSON.stringify(opts.body) : undefined)
  });
  const data = await r.json().catch(() => ({}));
  if(!r.ok){
    if(r.status === 401 && token){ setToken(null); }
    throw new Error(data.error || 'Terjadi kesalahan');
  }
  return data;
}
function setToken(t){
  token = t;
  if(t) localStorage.setItem('dams_token', t); else localStorage.removeItem('dams_token');
}
async function refresh(){
  const d = await api('/api/state');
  Object.assign(S, d);
  if(!S.me && token){ setToken(null); }
}
async function loadAdmin(){
  if(!isAdmin()) return;
  const [p, t, tp, cp] = await Promise.all([api('/api/admin/products'), api('/api/admin/transactions'), api('/api/admin/topups'), api('/api/admin/coupons')]);
  adminProducts = p.products;
  adminCoupons = cp.coupons;
  adminTrx = t.transactions;
  adminTopups = tp.topups;
  adminLoaded = true;
}
/* Tanda ringan isi data admin, untuk tahu apakah halaman perlu digambar ulang setelah data segar tiba */
function adminSig(){
  return JSON.stringify([adminProducts.map(p => ({...p, img: p.img || 0})), adminTrx, adminTopups]);
}
async function reload(){
  await refresh();
  if(route === 'kelola' || route === 'dashboard') await loadAdmin();
  render();
}

/* ============ ANIMATION ============ */
let lenis = null;
function initSmooth(){
  if(typeof Lenis === 'undefined') return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if(window.gsap){ gsap.config({force3D:true}); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const loop = t => { lenis.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
/* Loncat ke atas seketika saat halaman sedang transparan (tidak terlihat), supaya tidak ada gerakan scroll saat isi berganti */
function jumpTop(){ if(lenis) lenis.scrollTo(0, {immediate:true, force:true}); else window.scrollTo(0, 0); }
function fadeInPage(){
  const app = $('#app');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!window.gsap || reduce) return;
  gsap.killTweensOf(app);
  gsap.fromTo(app, {opacity:0, y:8}, {opacity:1, y:0, duration:.6, ease:'power3.out', force3D:true, clearProps:'opacity,transform'});
}
/* Angka dashboard bergerak naik dari 0 sampai nilai sebenarnya */
let countTweens = [];
function stopCounts(){ countTweens.forEach(t => t.kill()); countTweens = []; }
function countUp(root){
  stopCounts();
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!window.gsap || reduce) return;
  root.querySelectorAll('[data-count]').forEach((el, i) => {
    const end = Number(el.dataset.count) || 0;
    if(!end) return;
    const money = el.dataset.fmt === 'rp';
    const fmt = v => money ? rp(v) : Math.round(v).toLocaleString('id-ID');
    const o = {v:0};
    el.textContent = fmt(0);
    countTweens.push(gsap.to(o, {v:end, duration:end > 1000000 ? 1.8 : 1.3, delay:.3 + i * .08, ease:'power2.out',
      onUpdate:() => { el.textContent = fmt(o.v); },
      onComplete:() => { el.textContent = fmt(end); }}));
  });
}
function scrollTop(){ lenis ? lenis.scrollTo(0, {duration:.8}) : window.scrollTo({top:0, behavior:'smooth'}); }
/* Item halaman naik pelan satu per satu. Hanya item yang terlihat di layar yang dianimasikan,
   item di bawah layar langsung tampil biasa supaya ringan dan tidak patah-patah. */
function enterItems(sel){
  if(!window.gsap) return;
  const vh = window.innerHeight || 800;
  const els = [...document.querySelectorAll(sel)].filter(el => el.getBoundingClientRect().top < vh * 1.05);
  if(!els.length) return;
  /* Opacity tujuan = opacity asli dari CSS (kartu produk habis = pudar). Jadi kartu habis langsung muncul pudar,
     tidak tampil penuh dulu lalu jeda dan baru memudar setelah animasi selesai. */
  const target = new Map(els.map(el => [el, parseFloat(getComputedStyle(el).opacity) || 1]));
  gsap.fromTo(els, {y:30, opacity:0}, {y:0, opacity:(i, el) => target.get(el), duration:1, stagger:{amount:Math.min(.5, els.length * .06)}, ease:'expo.out', force3D:true, clearProps:'transform,opacity', overwrite:'auto'});
}
/* Bintang acak di latar splash: posisi, ukuran, dan kecepatan kedip berbeda-beda */
function buildStars(el, n){
  if(!el) return;
  el.innerHTML = Array.from({length: n}, () => `<i style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;--s:${(2 + Math.random()*3).toFixed(1)}px;--t:${(1.6 + Math.random()*2.4).toFixed(2)}s;--d:${(-Math.random()*3).toFixed(2)}s"></i>`).join('');
}
function runSplash(){
  const sp = $('#splash');
  const done = () => { sp.classList.add('gone'); if(splashWait){ const f = splashWait; splashWait = null; f(); } };   /* efek hero yang menunggu splash langsung jalan di sini, tanpa jeda */
  buildStars($('#splash .splash-stars'), 46);
  $('#splashLogo').innerHTML = 'DAMSSTORE'.split('').map((ch, i) => `<span class="sl ${i >= 4 ? 'w' : ''}" style="--i:${i}">${ch}</span>`).join('');
  if(!window.gsap){ setTimeout(done, 1400); return; }
  gsap.timeline({onComplete: done})
    .from('#splash .sl', {y:40, opacity:0, rotateX:-70, stagger:.06, duration:.7, ease:'back.out(1.6)'})
    .from('#splash .loader', {scale:.3, opacity:0, duration:.6, ease:'back.out(1.7)'}, '-=.3')
    .from('#splash .splash-tag', {opacity:0, y:8, duration:.5}, '<')
    .to('#splash .bar span', {width:'100%', duration:1.1, ease:'power2.inOut'}, '<.15')
    .to('#splash', {opacity:0, duration:.6, ease:'power2.in'}, '+=.25');
}
/* Ganti tema: "tinta" tema baru menyebar dari tombol tema ke seluruh layar (tepi organik), halaman diganti di bawah tutupan,
   lalu tinta menyusut membuka halaman tema baru sambil kontennya muncul. Digambar di satu kanvas biasa, tanpa View Transition
   dan tanpa snapshot halaman, jadi tidak ada potongan persegi / glitch seperti efek lingkaran sebelumnya. */
let themeBusy = false;
const THEME_BG = {dark:'#070b10', light:'#f1f5f9'};
function inkShape(seed){
  let a = seed >>> 0;
  const rnd = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = 110, ph = [rnd() * 6.283, rnd() * 6.283, rnd() * 6.283, rnd() * 6.283], amp = [.17, .1, .06, .035], fr = [3, 5, 8, 13];
  return Array.from({length: N}, (_, i) => {
    const ang = i / N * 6.283185;
    let m = 1;
    for(let k = 0; k < 4; k++) m += amp[k] * Math.sin(fr[k] * ang + ph[k]);
    return m + (rnd() - .5) * .05;          /* sedikit gerigi supaya tepinya terasa seperti cipratan */
  });
}
function inkPath(ctx, x, y, R, shape){
  const N = shape.length;
  ctx.beginPath();
  for(let i = 0; i < N; i++){
    const ang = i / N * 6.283185, r = R * shape[i];
    const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
    if(i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
  }
  ctx.closePath();
}
function applyTheme(t, animate){
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = t;
    $('#themeBtn').innerHTML = ic(t === 'dark' ? 'moon' : 'sun');
  };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!animate || reduce || themeBusy){ apply(); return; }
  themeBusy = true;
  const btn = $('#themeBtn'), rc = btn ? btn.getBoundingClientRect() : null;
  const W = innerWidth, H = innerHeight;
  const x = rc ? rc.left + rc.width / 2 : W / 2, y = rc ? rc.top + rc.height / 2 : 0;
  const far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y));
  const s1 = inkShape(Math.floor(Math.random() * 1e9)), s2 = inkShape(Math.floor(Math.random() * 1e9));
  const full = far / Math.min(Math.min.apply(null, s1), Math.min.apply(null, s2)) * 1.03;   /* radius yang pasti menutup semua sudut */
  const color = THEME_BG[t] || '#000';
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483000;pointer-events:none';
  const ctx = cv.getContext('2d');
  document.body.appendChild(cv);
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const COVER = 560, HOLD = 150, OPEN = 720;

  const finish = () => {
    cv.remove();
    root.classList.remove('theme-switching');
    themeBusy = false;
  };
  const open = () => {                     /* tahap 2: tinta menyusut / terbuka dari tombol, halaman baru terlihat */
    const t0 = performance.now();
    if(window.gsap) enterItems('#app [data-anim]');
    const step = now => {
      const k = Math.min(1, (now - t0) / OPEN), R = full * ease(k);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-out';
      inkPath(ctx, x, y, R, s2); ctx.fill();
      if(k < 1) requestAnimationFrame(step); else finish();
    };
    requestAnimationFrame(step);
  };
  const cover = () => {                    /* tahap 1: tinta tema baru menyebar menutup layar */
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / COVER), R = full * ease(k);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      inkPath(ctx, x, y, R, s1); ctx.fill();
      if(k < 1) return requestAnimationFrame(step);
      ctx.fillRect(0, 0, W, H);            /* tutup penuh, lalu ganti tema di bawahnya */
      root.classList.add('theme-switching');
      apply();
      setTimeout(open, HOLD);
    };
    requestAnimationFrame(step);
  };
  cover();
}

/* Video banner dibuat satu kali lalu dipindah antar halaman, jadi tidak mulai ulang / berkedip saat render */
let bannerVideo = null;
function getBannerVideo(){
  if(bannerVideo) return bannerVideo;
  const v = document.createElement('video');
  v.autoplay = true; v.loop = true; v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
  v.setAttribute('aria-label', 'Banner ' + (S.config.storeName || 'DAMSSTORE'));
  v.addEventListener('playing', () => v.classList.add('ready'));
  const src = document.createElement('source');
  src.src = '/banner.mp4'; src.type = 'video/mp4';
  src.addEventListener('error', () => { v.remove(); });   /* tanpa video: banner.jpg tetap tampil sebagai latar */
  v.appendChild(src);
  return bannerVideo = v;
}
function mountBannerVideo(){
  const slot = $('#app [data-video]');
  if(!slot) return;
  const v = getBannerVideo();
  slot.prepend(v);
  if(v.paused) v.play().catch(() => {});
}
function leavePage(){
  const app = $('#app');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!window.gsap || reduce || !app.firstElementChild) return Promise.resolve();
  gsap.killTweensOf(app);
  return new Promise(res => gsap.to(app, {opacity:0, y:-6, duration:.2, ease:'power2.inOut', force3D:true, onComplete:res}));
}
/* Slider Produk Populer: bergerak pelan kanan ke kiri, tapi bisa di-scroll / digeser user (sentuh, mouse drag, trackpad) */
let mqRaf = 0;
function initMarquee(){
  cancelAnimationFrame(mqRaf);
  const box = $('#app .marquee');
  if(!box) return;
  const track = box.querySelector('.track');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce || !track) return;
  let paused = false, hover = false, drag = null, moved = false, resumeT = 0, pos = 1, last = 0;
  const half = () => track.scrollWidth / 2;
  const hold = () => { paused = true; clearTimeout(resumeT); };
  const release = (d = 1800) => { clearTimeout(resumeT); resumeT = setTimeout(() => { paused = false; pos = box.scrollLeft; }, d); };
  box.scrollLeft = 1;
  box.addEventListener('touchstart', hold, {passive:true});
  box.addEventListener('touchend', () => release(), {passive:true});
  box.addEventListener('touchcancel', () => release(), {passive:true});
  box.addEventListener('wheel', () => { hold(); release(); }, {passive:true});
  box.addEventListener('mouseenter', () => { hover = true; });
  box.addEventListener('mouseleave', () => { hover = false; pos = box.scrollLeft; });
  box.addEventListener('pointerdown', e => {
    if(e.pointerType !== 'mouse' || e.button !== 0) return;
    hold(); drag = {x:e.clientX, sl:box.scrollLeft}; moved = false;
  });
  box.addEventListener('pointermove', e => {
    if(!drag) return;
    const dx = e.clientX - drag.x;
    if(!moved && Math.abs(dx) > 5){ moved = true; box.classList.add('drag'); try{ box.setPointerCapture(e.pointerId); }catch(_){} }
    if(moved) box.scrollLeft = drag.sl - dx;
  });
  const end = () => { if(!drag) return; drag = null; box.classList.remove('drag'); release(); };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);
  box.addEventListener('click', e => { if(moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  /* Isi digandakan dua kali, jadi saat sampai ujung loncat setengah lebar tanpa terlihat (loop tak berujung ke dua arah) */
  box.addEventListener('scroll', () => {
    const h = half();
    if(!h) return;
    if(box.scrollLeft >= h) box.scrollLeft -= h;
    else if(box.scrollLeft < 1) box.scrollLeft += h;
  });
  const tick = t => {
    if(!box.isConnected) return;
    const dt = last ? Math.min(64, t - last) : 16;
    last = t;
    const h = half();
    if(h && !paused && !hover && !drag && box.offsetParent !== null){
      pos += 38 * dt / 1000;
      if(pos >= h) pos -= h;
      box.scrollLeft = pos;
    }
    mqRaf = requestAnimationFrame(tick);
  };
  mqRaf = requestAnimationFrame(tick);
}
function motionPop(el){
  if(window.Motion && Motion.animate && el) Motion.animate(el, {scale:[.94,1], opacity:[0,1]}, {duration:.3});
}

/* ============ ROUTING ============ */
function canAccess(r){
  if(['riwayat','profile','detail','topup','edit','pay'].includes(r)) return !!S.me;
  if(['dashboard','kelola'].includes(r)) return isAdmin();
  return true;
}
async function go(r, p = null, opts = {}){
  const tok = ++navTok;
  if(!canAccess(r)){
    if(!S.me){ pending = {r, p}; authMode = 'login'; authErr = ''; route = 'login'; param = null; }
    else { toast('Halaman ini khusus admin'); route = 'home'; param = null; }
  } else {
    route = r; param = p;
  }
  if(route !== 'detail') window.__coupon = null;
  if(route === 'pay') window.__proof = null;
  if(route === 'detail') selVariant = null;
  if(route !== 'detail'){ buyChoice = 'saldo'; rentQtyVal = 1; }
  /* Data admin dimuat di belakang layar, tidak menahan perpindahan halaman */
  const adminPage = (route === 'kelola' || route === 'dashboard') && isAdmin();
  const hadData = adminLoaded;
  const sigBefore = adminPage && hadData ? adminSig() : '';
  const fresh = adminPage ? loadAdmin().then(() => true, e => { toast(e.message); return false; }) : null;
  await leavePage();
  if(tok !== navTok) return;   /* ada navigasi yang lebih baru */
  if(!opts.silentScroll) jumpTop();
  render({anim:true});
  fadeInPage();
  if(fresh){
    const loadedAtRender = adminLoaded;
    const ok = await fresh;
    if(tok !== navTok) return;
    if(!ok){
      if(!loadedAtRender) $('#app').innerHTML = '<div class="empty glass">Gagal memuat data. Ketuk menu ini sekali lagi untuk mencoba lagi.</div>';
      return;
    }
    if(!loadedAtRender) render({anim:true});               /* ganti tampilan "Memuat data" */
    else if(hadData && adminSig() !== sigBefore){          /* data berubah: segarkan diam-diam */
      const ae = document.activeElement;
      const typing = ae && ae !== document.body && ae.closest && ae.closest('#app') && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
      if(!typing) render();
    }
  }
}

/* ============ RENDER ============ */
/* ===== Efek hero Home: DAMSSTORE di-scramble dan paragraf diketik, berulang selama di Home ===== */
const FX_CHARS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
let heroFxTok = 0, heroFxTimer = null, splashWait = null;   /* splashWait: fungsi yang dijalankan tepat saat splash selesai */
let fxFrozen = false;   /* true selama transisi tema: teks hero (acak / ketik) dibekukan supaya tidak mengubah tampilan di tengah transisi */
function scrambleTo(el, final, dur){
  const start = performance.now();
  const len = final.length;
  const frame = () => {
    if(fxFrozen){ setTimeout(() => requestAnimationFrame(frame), 55); return; }
    const t = Math.min(1, (performance.now() - start) / dur);
    const locked = Math.floor(t * len * 1.1);
    let out = '';
    for(let i = 0; i < len; i++){
      if(final[i] === ' ' || i < locked) out += final[i];
      else out += FX_CHARS[Math.floor(Math.random() * FX_CHARS.length)];
    }
    el.textContent = out;
    if(t < 1) setTimeout(() => requestAnimationFrame(frame), 55);
    else el.textContent = final;
  };
  frame();
}
function typeInto(el, text, speed){
  /* Kunci tinggi paragraf sebesar teks penuh supaya halaman di bawahnya tidak naik-turun saat mengetik */
  const h = el.getBoundingClientRect().height;
  if(h) el.style.minHeight = h + 'px';
  el.textContent = '';
  el.classList.remove('done');
  el.classList.add('typing');
  let i = 0;
  const id = setInterval(() => {
    if(fxFrozen) return;
    el.textContent = text.slice(0, ++i);
    if(i >= text.length){
      clearInterval(id);
      setTimeout(() => el.classList.add('done'), 1500);
    }
  }, speed);
}
function stopHeroFx(){ heroFxTok++; clearTimeout(heroFxTimer); splashWait = null; tfStop(); }
function scheduleHeroFx(){
  stopHeroFx();
  if(route !== 'home') return;
  const tok = heroFxTok;
  const sp = $('#splash');
  /* Pertama kali buka: tunggu splash selesai lalu mulai seketika (tanpa jeda). Pindah halaman biasa: jeda singkat seperti semula. */
  if(sp && !sp.classList.contains('gone')){ splashWait = () => startHeroFx(tok); return; }
  heroFxTimer = setTimeout(() => startHeroFx(tok), 700);
}
function startHeroFx(tok){
  if(tok !== heroFxTok || route !== 'home') return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* Mulai setelah loading/splash selesai */
  const sp = $('#splash');
  if(sp && !sp.classList.contains('gone')){ splashWait = () => startHeroFx(tok); return; }
  tfStart();                                               /* TrueFocus: fokus berpindah antar kata */
  heroFxCycle(tok);
}
function heroFxCycle(tok){
  if(tok !== heroFxTok || route !== 'home') return;
  const tf = $('#tfHead'), p = $('#fxType');
  if(!tf || !p){ heroFxTimer = setTimeout(() => heroFxCycle(tok), 300); return; }
  const full = p.dataset.text || p.textContent;
  setTimeout(() => {
    if(tok !== heroFxTok) return;
    const el = $('#fxType');
    if(el) typeInto(el, full, 28);                                    /* paragraf: diketik */
  }, 700);
  /* Ulangi setelah diketik + jeda 3 detik */
  heroFxTimer = setTimeout(() => heroFxCycle(tok), 700 + full.length * 28 + 3000);
}

/* ===== TrueFocus (port dari React Bits, varian JS-CSS, ke JavaScript biasa + GSAP) =====
   Fokus berpindah berurutan antar kata: Selamat, datang, DAMSSTORE ("di" tetap diam dan tajam). Kata yang sedang fokus tajam dan
   dikelilingi empat kurung sudut (focusStyle "brackets"); kata lain di-blur. Pengaturan: blurAmount 5, unfocusedOpacity 1, cornerSize 16,
   borderWidth 3, animationDuration .5, pauseBetweenAnimations 1, focusScale 1, order sequential. */
const TF = {gap:10, size:16, dur:.5, pause:1};
let tfIdx = 0, tfLive = false, tfTimer = null, tfRO = null, tfPlaced = false;
const TF_DIR = {tl:[-1,-1], tr:[1,-1], bl:[-1,1], br:[1,1]};
function tfTarget(i){
  const w = document.querySelector('#tfHead .tf-w[data-i="' + i + '"]');
  if(!w) return null;
  const x = w.offsetLeft, y = w.offsetTop, W = w.offsetWidth, H = w.offsetHeight;
  return {
    tl: {x: x - TF.gap,                         y: y - TF.gap},
    tr: {x: x + W + TF.gap - TF.size,           y: y - TF.gap},
    bl: {x: x - TF.gap,                         y: y + H + TF.gap - TF.size},
    br: {x: x + W + TF.gap - TF.size,           y: y + H + TF.gap - TF.size}
  };
}
function tfSet(i, animate){
  const head = $('#tfHead');
  if(!head) return;
  head.querySelectorAll('.tf-w').forEach(w => w.classList.toggle('tf-on', +w.dataset.i === i));
  const T = tfTarget(i);
  if(!T) return;
  head.querySelectorAll('.tf-c').forEach(c => {
    const k = c.dataset.k, p = T[k], d = TF_DIR[k];
    if(!window.gsap){ c.style.transform = `translate(${p.x}px,${p.y}px)`; c.style.opacity = 1; return; }
    if(!animate) return void gsap.set(c, {x:p.x, y:p.y, opacity:1});
    if(!tfPlaced) gsap.set(c, {x:p.x + d[0] * 16, y:p.y + d[1] * 16, opacity:0});     /* kemunculan pertama: kurung menyempit ke kata */
    gsap.to(c, {x:p.x, y:p.y, opacity:1, duration:TF.dur, ease:'power3.inOut', force3D:true, overwrite:true});
  });
  tfPlaced = true;
}
function tfStop(){ clearInterval(tfTimer); tfTimer = null; }
function tfStart(){
  const head = $('#tfHead');
  if(!head) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){                                            /* tanpa animasi: kurung diam di DAMSSTORE, tidak ada blur */
    tfIdx = 2; tfPlaced = true;
    head.querySelectorAll('.tf-w').forEach(w => w.classList.toggle('tf-on', +w.dataset.i === 2));
    const T = tfTarget(2);
    if(T) head.querySelectorAll('.tf-c').forEach(c => { const p = T[c.dataset.k]; c.style.transform = `translate(${p.x}px,${p.y}px)`; c.style.opacity = 1; });
    return;
  }
  head.classList.add('tf-live');
  tfSet(tfIdx, !tfLive);
  tfLive = true;
  tfStop();
  tfTimer = setInterval(() => {
    if(document.hidden || !$('#tfHead')) return;
    tfIdx = (tfIdx + 1) % 3;
    tfSet(tfIdx, true);
  }, (TF.dur + TF.pause) * 1000);
}
function initTrueFocus(){                                /* dipanggil tiap Home di-render: pulihkan keadaan tanpa mengulang dari awal */
  if(tfRO){ tfRO.disconnect(); tfRO = null; }
  const head = $('#tfHead');
  if(!head) return;
  tfPlaced = false;
  if(tfLive){ head.classList.add('tf-live'); tfSet(tfIdx, false); tfPlaced = true; }
  if(window.ResizeObserver){
    tfRO = new ResizeObserver(() => { if(tfLive || tfPlaced) tfSet(tfIdx, false); });   /* font selesai dimuat / layar diputar: posisi kurung disesuaikan */
    tfRO.observe(head);
  }
}

function render(opts = {}){
  if(!categories().includes(category)) category = 'Semua';
  if(route !== 'home') stopHeroFx();
  stopCounts();
  document.documentElement.dataset.theme = theme();
  document.body.classList.toggle('is-admin', isAdmin());
  /* Kolom pencarian hanya di Home dan Produk */
  renderNav();
  if(route === 'login'){ gisTries = 0; setTimeout(renderGoogleButton, 0); }
  const views = {home:viewHome, produk:viewProduk, detail:viewDetail, login:viewLogin, riwayat:viewRiwayat,
    profile:viewProfile, edit:viewEdit, topup:viewTopup, pay:viewPay, dashboard:viewDashboard, kelola:viewKelola};
  const app = $('#app');
  if(bannerVideo && bannerVideo.parentNode) bannerVideo.remove();   /* dilepas sebentar lalu dipasang lagi di tick yang sama, jadi tidak berhenti */
  const adminWait = (route === 'kelola' || route === 'dashboard') && isAdmin() && !adminLoaded;
  app.innerHTML = (adminWait ? '<div class="empty glass" data-anim>Memuat data…</div>' : (views[route] || viewHome)()) + (['home','produk','riwayat','topup','pay','profile','edit','detail'].includes(route) ? footerHTML() : '');
  app.style.opacity = ''; app.style.transform = '';
  if(route === 'home'){ scheduleHeroFx(); initTrueFocus(); }
  mountBannerVideo();
  initMarquee();
  if(route === 'kelola' && !adminWait) waMount(); else { clearTimeout(waPoll); waPoll = null; }
  if(opts.anim) enterItems('#app [data-anim]');
  if(opts.anim && route === 'dashboard' && !adminWait) countUp(app);
  requestAnimationFrame(() => fitNames($('#app')));
}
function theme(){ return localStorage.getItem('dams_theme') || 'dark'; }

function renderHeader(){
  const logged = !!S.me;
  const av = $('#avatar');
  av.innerHTML = logged ? avatarHTML(S.me) : avatarFallback();
  av.title = logged ? 'Profil' : 'Masuk';
  const bal = $('#balancePill');
  bal.style.display = logged ? '' : 'none';
  bal.innerHTML = logged ? `<span class="pl">Saldo </span><span class="bal-val" data-go="topup">${balHidden ? '••••••' : rp(S.me.balance)}</span><button class="bal-eye" data-act="bal-toggle" aria-label="${balHidden ? 'Tampilkan saldo' : 'Sembunyikan saldo'}">${ic(balHidden ? 'eye' : 'eyeOff')}</button>` : '';
  $('#logoutBtn').style.display = logged ? '' : 'none';
  $('#logoutBtn').innerHTML = ic('logout');
  $('#themeBtn').innerHTML = ic(theme() === 'dark' ? 'moon' : 'sun');
}

/* Dock: semua item sama besar. Lingkaran penanda bergeser halus ke item yang aktif. */
function dockKey(r){ return ({detail:'produk', edit:'profile', pay:'topup', login:'profile'})[r] || r; }
function dockEl(key){ return key ? document.querySelector(`#dockItems [data-go="${key}"]`) : null; }
let dockReady = false;
function moveDock(el){
  const ind = $('#dockInd'), items = $('#dockItems');
  if(!ind || !items) return;
  if(!el){ ind.style.opacity = '0'; return; }
  /* Posisi dihitung dari offset layout (bukan getBoundingClientRect), jadi tidak ikut terpengaruh animasi naik icon */
  const d = ind.offsetWidth || 66;
  const x = items.offsetLeft + el.offsetLeft + el.offsetWidth / 2 - d / 2;
  const y = items.offsetTop + el.offsetTop + el.offsetHeight / 2 - d / 2 - 14;  /* lingkaran naik dan sebagian keluar dari atas dock */
  if(!dockReady){
    /* Posisi awal langsung tanpa animasi, supaya tidak terbang dari kiri saat halaman pertama dibuka */
    ind.style.transition = 'none';
    ind.style.transform = `translate(${x}px,${y}px)`;
    void ind.offsetWidth;
    ind.style.transition = '';
    dockReady = true;
  } else {
    ind.style.transform = `translate(${x}px,${y}px)`;
  }
  ind.style.opacity = '1';
}
let dockSig = '';
/* Ubah penanda aktif tanpa membangun ulang dock, supaya lingkaran dan icon bergerak mulus bersamaan */
function syncDock(){
  const key = dockKey(route);
  document.querySelectorAll('#dockItems .nav-item').forEach(b => b.classList.toggle('on', b.dataset.go === key));
  moveDock(dockEl(key));
}
/* ===== Kode diskon ===== */
const couponValTxt = c => c.type === 'fixed' ? rp(c.value) : (c.value != null ? c.value : c.percent) + '%';
const couponDisc = (c, base) => c.type === 'fixed' ? Math.min(Number(c.value || 0), base) : Math.floor(base * (c.value != null ? c.value : c.percent) / 100);
const fmtDateId = d => new Date(d).toLocaleDateString('id-ID', {timeZone:'Asia/Jakarta', day:'2-digit', month:'2-digit', year:'numeric'});
function couponBoxHTML(p, sel){
  const c = window.__coupon && window.__coupon.productId === p.id ? window.__coupon : null;
  const base = (sel ? sel.price : p.price) * (p.type === 'sewa' ? rentQtyVal : 1);
  let note = '';
  if(c){
    const clear = `<button type="button" class="btn ghost small" data-act="coupon-clear">Hapus</button>`;
    if(c.minPurchase > 0 && base < c.minPurchase){
      note = `<p class="muted small coupon-note">Kode ${esc(c.code)} butuh minimal belanja ${rp(c.minPurchase)}, belum berlaku untuk pilihan ini. ${clear}</p>`;
    }else{
      const after = base - couponDisc(c, base);
      note = `<p class="muted small coupon-note">Diskon ${couponValTxt(c)} (${esc(c.code)}): <s>${rp(base)}</s> <b>${rp(after)}</b> ${clear}</p>`;
    }
  }
  return `<div class="coupon-box"><div class="coupon-in"><input id="couponInput" placeholder="Punya kode diskon?" value="${esc(c ? c.code : '')}" autocomplete="off"><button type="button" class="btn ghost small" data-act="coupon-apply" data-p="${esc(p.id)}">Pakai</button></div>${note}</div>`;
}
/* Perbarui kotak kode di modal Beli (jika terbuka) atau di halaman produk */
function refreshCouponUI(){
  if(document.getElementById('buyModal')) return paintBuyModal();
  render();
}
function couponScopeLabel(c){
  const sc = c.scope || 'all';
  if(sc === 'product'){
    const names = (c.productIds || []).map(id => (adminProducts.find(p => p.id === id) || {}).name).filter(Boolean);
    return 'Produk: ' + (names.join(', ') || '-');
  }
  if(sc === 'category') return 'Kategori: ' + ((c.cats || []).join(', ') || '-');
  return 'Semua produk';
}
function couponAdminHTML(){
  const list = adminCoupons || [];
  const cats = categories().filter(c => c !== 'Semua');
  const info = c => [
    couponValTxt(c),
    `${c.used || 0}${c.maxUses ? '/' + c.maxUses : ''} klaim`,
    c.minPurchase > 0 ? 'min ' + rp(c.minPurchase) : 'tanpa minimum',
    c.expiresAt ? (Date.now() > new Date(c.expiresAt).getTime() ? 'kedaluwarsa ' : 's/d ') + fmtDateId(c.expiresAt) : 'tanpa batas waktu'
  ].join(' · ');
  return `
    <section class="glass" data-anim style="padding:14px;margin-top:8px">
      <b>Kode promo (voucher)</b>
      <div class="muted small">Setiap kode yang disimpan dikirim sebagai voucher ke channel Telegram dan WhatsApp. Satu akun hanya bisa memakai satu kode sekali. Lewat Telegram: /code KODE NILAI [klaim] [minbelanja] [hari], contoh /code HEMAT 15% 3 10000 5 atau /code HEMAT rp5000 3 10000 5</div>
      <form id="couponForm" class="row-in" style="margin-top:10px">
        <label class="field" style="flex:1">Kode<input name="code" required maxlength="20" placeholder="HEMAT10" style="text-transform:uppercase"></label>
        <label class="field" style="flex:1">Tipe
          <select name="type"><option value="percent">percent (%)</option><option value="fixed">fixed (nominal Rp)</option></select>
        </label>
        <label class="field" style="flex:1">Nilai (angka)<input name="value" type="number" min="1" required placeholder="15 atau 5000"></label>
        <label class="field" style="flex:1">Max user claim (0 = tanpa batas)<input name="maxUses" type="number" min="0" value="0"></label>
        <label class="field" style="flex:1">Min belanja (Rp, 0 = tanpa minimum)<input name="minPurchase" type="number" min="0" value="0"></label>
        <label class="field" style="flex:1">Masa aktif (hari, 0 = tanpa batas)<input name="days" type="number" min="0" value="0"></label>
        <label class="field" style="flex:1 1 100%">Target (berlaku untuk)
          <select name="scope" id="couponScope">
            <option value="all">Semua produk</option>
            <option value="product">Per produk</option>
            <option value="category">Per kategori</option>
          </select>
        </label>
        <div class="coupon-pick" id="couponPickProduct" hidden style="flex:1 1 100%">
          <span>Pilih produk</span>
          <div class="coupon-checks">${adminProducts.map(p => `<label class="chk"><input type="checkbox" name="pid" value="${esc(p.id)}"> ${esc(p.name)}</label>`).join('') || '<span class="muted small">Belum ada produk.</span>'}</div>
        </div>
        <div class="coupon-pick" id="couponPickCat" hidden style="flex:1 1 100%">
          <span>Pilih kategori</span>
          <div class="coupon-checks">${cats.map(c => `<label class="chk"><input type="checkbox" name="pcat" value="${esc(c)}"> ${esc(c)}</label>`).join('') || '<span class="muted small">Belum ada kategori.</span>'}</div>
        </div>
        <button class="btn small" type="submit">Simpan kode</button>
      </form>
      ${list.map(c => `<div class="coupon-item"><div><b>${esc(c.code)}</b> · <span class="${c.active ? 'ok-t' : 'muted'}">${c.active ? 'Aktif' : 'Nonaktif'}</span><div class="muted small">${esc(info(c))}</div><div class="muted small">${esc(couponScopeLabel(c))}</div></div><div class="coupon-acts"><button class="btn ghost small" data-act="coupon-toggle" data-c="${esc(c.code)}" data-on="${c.active ? '0' : '1'}">${c.active ? 'Nonaktifkan' : 'Aktifkan'}</button><button class="icon-btn danger" data-act="coupon-del" data-c="${esc(c.code)}" title="Hapus kode">${ic('trash')}</button></div></div>`).join('') || '<div class="muted small" style="margin-top:8px">Belum ada kode promo.</div>'}
    </section>`;
}
/* Status buka/tutup kartu produk di Kelola (tetap saat daftar di-render ulang) */
function pcOpen(id){ return !!(window.__pcOpen && window.__pcOpen.has(id)); }
function renderNav(){
  renderHeader();
  const slot = (k, i, l) => `<button class="nav-item ${dockKey(route) === k ? 'on' : ''}" data-go="${k}">${ic(i)}<span>${l}</span></button>`;
  const admin = isAdmin();
  $('#bottomnav').classList.toggle('admin-dock', admin);
  const sig = (admin ? 'a' : 'u') + (S.me ? 'in' : 'out');
  if(sig === dockSig && $('#dockItems').children.length){ syncDock(); return; }
  dockSig = sig;
  $('#dockItems').innerHTML = admin
    ? slot('home', 'home', 'Home') + slot('produk', 'store', 'Produk') + slot('riwayat', 'receipt', 'Riwayat') +
      slot('dashboard', 'dashboard', 'Dashboard') + slot('topup', 'wallet', 'Topup') +
      slot('profile', 'user', 'Profil') + slot('kelola', 'sliders', 'Kelola')
    : slot('home', 'home', 'Home') + slot('produk', 'store', 'Produk') + slot('topup', 'wallet', 'Topup') +
      slot('riwayat', 'receipt', 'Riwayat') + slot('profile', 'user', S.me ? 'Profil' : 'Masuk');
  moveDock(dockEl(dockKey(route)));
}
window.addEventListener('resize', () => moveDock(dockEl(dockKey(route))));

function chipsHTML(){
  return `<div class="chips" data-anim>${categories().map(c => `<button class="chip ${category === c ? 'on' : ''}" data-act="cat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
}
function filtered(){
  const q = query.trim().toLowerCase();
  return S.products.filter(p => (category === 'Semua' || p.cat === category) &&
    (!q || (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase().includes(q)));
}
function cardHTML(p, cls = '', anim = true){
  return `
    <article class="card glass ${p.inStock ? '' : 'out'} ${cls}" ${anim ? 'data-anim' : ''} data-go="detail" data-p="${esc(p.id)}">
      <div class="thumb">${thumb(p)}<span class="badge corner ${p.inStock ? 'ok' : 'no'}">${p.inStock ? (!hasVar(p) && !p.unlimited && p.stock <= 5 ? 'Sisa ' + p.stock : 'Tersedia') : 'Habis'}</span></div>
      <div class="pname"><span class="pn">${esc(p.name)}</span></div>
      <div class="pcat">${esc(p.cat)}</div>
      <div class="pprice">${priceText(p)}</div>
      ${(hasVar(p) || p.type === 'panel' || p.type === 'sewa')
        ? `<button class="btn buy-sm" data-go="detail" data-p="${esc(p.id)}" ${p.inStock ? '' : 'disabled'}>${ic('cart')} ${p.inStock ? (p.type === 'panel' ? 'Buat panel' : p.type === 'sewa' ? 'Sewa' : 'Pilih paket') : 'Habis'}</button>`
        : `<button class="btn buy-sm" data-act="buy-open" data-p="${esc(p.id)}" ${p.inStock ? '' : 'disabled'}>${ic('cart')} ${p.inStock ? 'Beli' : 'Habis'}</button>`}
    </article>`;
}
/* Nama produk 1 baris; kalau kepanjangan, digeser kanan ke kiri terus-menerus */
function fitNames(root = document){
  root.querySelectorAll('.pname').forEach(box => {
    const sp = box.querySelector('.pn');
    if(!sp || box.classList.contains('scroll')) return;
    if(sp.offsetWidth > box.clientWidth + 1){
      box.classList.add('scroll');
      const txt = sp.textContent;
      box.innerHTML = `<span class="ptrack" style="--d:${Math.max(6, txt.length * .28)}s"><span class="pn">${esc(txt)}</span><span class="pn" aria-hidden="true">${esc(txt)}</span></span>`;
    }
  });
}
/* Produk dikelompokkan per kategori: judul kategori lalu produknya */
function gridHTML(){
  const list = filtered();
  if(!list.length) return `<div class="empty glass">Produk tidak ditemukan</div>`;
  return categories().filter(c => c !== 'Semua').map(c => {
    const items = list.filter(p => p.cat === c);
    if(!items.length) return '';
    return `
      <section class="catgroup">
        <h3 class="cathead" data-anim>${esc(c)} <small>${items.length} produk</small></h3>
        <div class="grid">${items.map(p => cardHTML(p)).join('')}</div>
      </section>`;
  }).join('');
}
function popularHTML(){
  const list = S.products.filter(p => p.popular);
  if(!list.length) return '';
  const reps = Math.max(1, Math.ceil(10 / list.length));      /* isi satu bagian cukup panjang supaya loop mulus */
  const half = Array.from({length: reps}, () => list).flat();
  const cards = half.map(p => cardHTML(p, 'pcard', false)).join('');
  const dur = Math.round(half.length * 150 / 38);              /* ±38 px per detik, pelan */
  return `
    <section class="pop" id="pop" data-anim ${query.trim() ? 'style="display:none"' : ''}>
      <h2 class="title">${sparkIcon()} Produk Populer</h2>
      <div class="marquee"><div class="track" style="--dur:${dur}s"><div class="half">${cards}</div><div class="half" aria-hidden="true">${cards}</div></div></div>
    </section>`;
}
function searchHTML(){
  return `<div class="search" data-anim>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input id="search" type="search" placeholder="Cari produk yang ingin dibeli..." autocomplete="off" value="${esc(query)}">
  </div>`;
}
function productSection(){
  return `${chipsHTML()}<div id="grid">${gridHTML()}</div>`;
}

function banner(){
  /* Video dipasang oleh mountBannerVideo() setelah render. Latar banner.jpg tampil dulu, video muncul perlahan (fade). */
  return `<div class="banner" data-anim data-video></div>`;
}

function footerHTML(){
  const s = S.config.socials || {};
  const items = [['whatsapp','WhatsApp',s.whatsapp],['instagram','Instagram',s.instagram],['telegram','Telegram',s.telegram],['tiktok','TikTok',s.tiktok]]
    .filter(x => x[2]);
  return `
    <footer class="footer">
      <div class="foot-brand">DamsStore</div>
      <p class="foot-text">Penyedia produk digital terpercaya: bot, script, top up, dan akun premium.</p>
      ${items.length ? `<div class="socials">
        ${items.map(([k,label,url]) => `<a class="social" href="${esc(url)}" target="_blank" rel="noopener" title="${label}" aria-label="${label}">${ic(k)}</a>`).join('')}
      </div>` : ''}
      <p class="foot-copy">© ${new Date().getFullYear()} ${esc(S.config.storeName)}</p>
    </footer>`;
}

function viewHome(){
  return `
    ${banner()}
    <section class="hero glass" data-anim>
      <span class="status-pill"><i></i>Toko Digital Terpercaya</span>
      <h1 class="tfh" id="tfHead"><span class="tf-w" data-i="0">Selamat</span> <span class="tf-w" data-i="1">datang</span> <span class="tf-static">di</span> <span class="tf-w tf-dams" data-i="2">DAMSSTORE</span><span class="tf-frame" aria-hidden="true"><i class="tf-c tl" data-k="tl"></i><i class="tf-c tr" data-k="tr"></i><i class="tf-c bl" data-k="bl"></i><i class="tf-c br" data-k="br"></i></span></h1>
      <p class="fx-type" id="fxType" data-text="Temukan produk digital pilihanmu: bot, script, top up, akun premium, dan lainnya.">Temukan produk digital pilihanmu: bot, script, top up, akun premium, dan lainnya.</p>
      <div class="hero-cta">
        <button class="btn" data-go="produk">${ic('cart')} Belanja Sekarang ${ic('arrow')}</button>
        <button class="btn ghost" data-go="topup">${ic('wallet')} Top Up Saldo</button>
      </div>
      <ul class="checks">
        <li>${ic('check')} Produk digital lengkap</li>
        <li>${ic('check')} Bayar via QRIS &amp; saldo</li>
        <li>${ic('check')} Riwayat pesanan tersimpan</li>
      </ul>
    </section>
    ${searchHTML()}
    ${popularHTML()}
    <h2 class="title" data-anim style="margin-top:22px">Katalog Produk</h2>
    ${productSection()}`;
}
function viewProduk(){
  return `${searchHTML()}${popularHTML()}<h2 class="title" data-anim style="margin-top:22px">Semua Produk</h2>${productSection()}`;
}
function viewDetail(){
  const p = S.products.find(x => x.id === param);
  if(!p) return `<button class="back" data-go="produk">${ic('back')} Kembali</button><div class="empty glass">Produk tidak ditemukan</div>`;
  const vars = p.variants || [];
  const sel = vars.length ? (vars.find(v => v.id === selVariant && v.inStock) || vars.find(v => v.inStock) || vars[0]) : null;
  const cur = sel || p;
  const stockLabel = !cur.inStock ? 'Stok Habis' : (cur.unlimited ? 'Stok: Unlimited' : 'Stok: ' + cur.stock);
  return `
    <button class="back" data-go="produk" data-anim>${ic('back')} Kembali ke produk</button>
    <section class="detail glass" data-anim>
      <div class="dthumb">${thumb(p)}</div>
      <div class="dinfo">
        <span class="pcat">${esc(p.cat)}</span>
        <h2>${esc(p.name)}</h2>
        ${vars.length ? `
        <div class="muted small">Pilih paket</div>
        <div class="vchips">${vars.map(v => `<button type="button" class="vchip ${v === sel ? 'on' : ''} ${v.inStock ? '' : 'out'}" data-act="variant" data-v="${esc(v.id)}" ${v.inStock ? '' : 'disabled'}><b>${esc(v.label)}</b><small>${v.inStock ? rp(v.price) : 'Habis'}</small></button>`).join('')}</div>` : ''}
        <div class="pprice big">${rp(cur.price)}</div>
        <span class="badge ${cur.inStock ? 'ok' : 'no'}">${stockLabel}</span>
        <p class="muted">${esc(p.desc)}</p>
        ${p.type === 'panel' ? `
        <div class="form" style="margin-top:0">
          <label class="field">Username panel<input id="panelUser" maxlength="20" autocomplete="off" value="${esc(panelDraft.u)}" placeholder="huruf kecil, angka, _ (3-20)"></label>
          <label class="field">Password panel<input id="panelPass" type="password" maxlength="64" autocomplete="new-password" value="${esc(panelDraft.p)}" placeholder="minimal 8 karakter"></label>
        </div>
        <p class="muted small">Username dan password ini untuk login panel kamu. Data login dikirim ke riwayat transaksi setelah panel selesai dibuat.</p>` : ''}
        ${p.type === 'sewa' ? `
        <div class="form" style="margin-top:0">
          <label class="field">Lama sewa (${p.rentUnit === 'bulan' ? 'bulan' : 'hari'})<input id="rentQty" type="number" min="1" max="${p.rentUnit === 'bulan' ? 12 : 365}" value="${rentQtyVal}"></label>
        </div>
        <p class="muted small">Harga ${rp(p.price)} per ${p.rentUnit === 'bulan' ? 'bulan' : 'hari'}. Total: <b id="rentTotal" data-price="${Number(p.price)}">${rp(p.price * rentQtyVal)}</b></p>
        <p class="muted small">Sewa aktif setelah pembayaran diterima. Masa berlakunya tampil di riwayat.</p>` : ''}
        <div><small class="muted">Metode pembayaran</small>
          <div class="methods">${buyMethods().map(m => `<button type="button" class="method ${m.id === buyChoice ? 'on' : ''}" data-act="buymethod" data-m="${esc(m.id)}"><b>${esc(m.label)}</b><small>${m.id === 'saldo' ? rp(S.me.balance) : esc(m.sub)}</small></button>`).join('')}</div>
        </div>
        <p class="muted small">${buyChoice === 'saldo' ? `Saldo kamu: ${rp(S.me.balance)}. Produk file dikirim otomatis setelah pembelian.` : 'Setelah transfer, tekan "Saya sudah bayar". Produk dikirim setelah admin memverifikasi pembayaran.'}</p>
        ${couponBoxHTML(p, sel)}
        <button class="btn full" data-act="buy" data-p="${esc(p.id)}" data-v="${sel ? esc(sel.id) : ''}" data-m="${esc(buyChoice)}" ${cur.inStock ? '' : 'disabled'}>${ic('cart')} ${cur.inStock ? (buyChoice === 'saldo' ? 'Beli Sekarang' : 'Lanjut ke pembayaran') : 'Stok Habis'}</button>
      </div>
    </section>`;
}

/* Bingkai kartu login/daftar (hanya tampilan) */
function authShell(inner){
  const name = esc(S.config.storeName || 'DAMSSTORE');
  return `
    <button class="back-pill" type="button" data-go="home">${ic('back')} Home</button>
    <section class="auth glass" data-anim>
      <div class="auth-head"><span class="auth-brand"><i class="dot"></i>${name}</span><span class="auth-badge">${ic('shield')} SECURE</span></div>
      <div class="auth-logo"><img src="/logo.png" alt="${name}"></div>
      <div class="auth-body">${inner}</div>
    </section>`;
}
function viewLogin(){
  if(authStep === 'otp' && authPend){
    const isReg = authPend.purpose === 'register';
    return authShell(`
      <div class="auth-title"><span class="auth-ico">${ic('lock')}</span><div><h2>Masukkan kode OTP</h2><p class="muted">Kode 6 digit sudah dikirim ke <b>${esc(authPend.maskedEmail)}</b></p></div></div>
      <form id="otpForm" class="form">
        <label class="field">Kode OTP<input class="otp-input" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required placeholder="------"></label>
        ${authErr ? `<div class="err">${esc(authErr)}</div>` : ''}
        <button class="btn full" type="submit">${isReg ? 'Verifikasi & Daftar' : 'Verifikasi & Masuk'} ${ic('arrow')}</button>
      </form>
      <div class="otp-row">
        <button class="back" type="button" data-act="otp-back">${ic('back')} Ubah data</button>
        <button class="back" type="button" id="resendBtn" data-act="otp-resend" ${otpCooldown > 0 ? 'disabled' : ''}>${otpCooldown > 0 ? `Kirim ulang (${otpCooldown}s)` : 'Kirim ulang kode'}</button>
      </div>`);
  }
  const isReg = authMode === 'register';
  const hasGoogle = !!S.config.googleClientId;
  return authShell(`
      <div class="auth-title"><span class="auth-ico">${ic('lock')}</span><div><h2>${isReg ? 'Buat akun baru' : 'Selamat datang'}</h2><p class="muted">${pending ? 'Silakan masuk untuk melanjutkan.' : 'Masuk untuk mengakses akunmu.'}</p></div></div>
      <div class="tabs">
        <button class="${!isReg ? 'on' : ''}" data-act="authmode" data-m="login">Masuk</button>
        <button class="${isReg ? 'on' : ''}" data-act="authmode" data-m="register">Daftar</button>
      </div>
      <form id="authForm" class="form">
        ${isReg ? `
          <label class="field">Nama lengkap<input name="name" required maxlength="40" autocomplete="name"></label>
          <label class="field">Username<input name="username" required minlength="3" maxlength="20" pattern="[a-z0-9_.]{3,20}" autocomplete="username"></label>
          <label class="field">Email<input name="email" type="email" required autocomplete="email"></label>` : `
          <label class="field">Email atau username<input name="identifier" required autocomplete="username"></label>`}
        <label class="field">Password<input name="password" type="password" required minlength="${isReg ? 8 : 1}" autocomplete="${isReg ? 'new-password' : 'current-password'}"></label>
        ${authErr ? `<div class="err">${esc(authErr)}</div>` : ''}
        <button class="btn full" type="submit">${isReg ? 'Kirim Kode OTP' : 'Masuk'} ${ic('arrow')}</button>
      </form>
      ${hasGoogle ? `<div class="divider">atau</div><button class="btn google full" data-act="google">${GOOGLE_G} Lanjutkan dengan Google</button>` : ''}
      ${isReg ? '<p class="hint">Kode verifikasi dikirim lewat email untuk pendaftaran akun baru.</p>' : ''}`);
}

function viewRiwayat(){
  const list = S.transactions;
  return `
    <h2 class="title" data-anim>Riwayat Transaksi</h2>
    ${list.length ? list.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div><b>${esc(t.name)}</b><div class="muted small">${esc(t.id)} · ${fmtDate(t.createdAt)}</div></div>
          <div class="right"><b class="neon">${rp(t.price)}</b>${statusBadge(t.status)}</div>
        </div>
        ${t.deliveryLink ? `<a class="btn small" href="${esc(t.deliveryLink)}" target="_blank" rel="noopener" style="align-self:flex-start">${ic('link')} Buka produk</a>` : ''}
        ${t.deliveryText ? `<pre class="delivery">${esc(t.deliveryText)}</pre>` : ''}
        ${t.manual && ['Menunggu pembayaran','Verifikasi admin'].includes(t.status) ? `<button class="btn small" data-go="pay" data-p="${esc(t.id)}" style="align-self:flex-start">${t.status === 'Menunggu pembayaran' ? 'Bayar' : 'Lihat'}</button>` : ''}
        ${t.type === 'sewa' && t.expiresAt ? `<div class="muted small">Sewa ${t.rentQty} ${t.rentUnit === 'bulan' ? 'bulan' : 'hari'}, berlaku sampai ${fmtDate(t.expiresAt)}${new Date(t.expiresAt) < new Date() ? ' (sudah berakhir)' : ''}</div>` : ''}
        ${t.status === 'Diproses' ? `<p class="muted small">Panel sedang dibuat, mohon tunggu sebentar. Data login akan muncul di sini.</p>` : ''}
        ${(t.downloads || []).map(d => `<button class="btn small" data-act="dl" data-t="${esc(d.token)}" data-n="${esc(d.name)}" style="align-self:flex-start">${ic('download')} Unduh ${esc(d.name)} ${d.left === null ? '<span class="muted small">(tanpa batas)</span>' : d.left > 0 ? `<span class="muted small">(sisa ${d.left}x)</span>` : '<span class="muted small">(batas habis)</span>'} </button>`).join('')}
        ${PAID_WAIT.includes(t.status) ? ownerContactHTML(t) : ''}
        ${t.status === 'Menunggu admin' ? `<p class="muted small">Pesanan sudah dibayar dan sedang diproses admin. Detail akan muncul di sini.</p>` : ''}
      </div>`).join('')
    : `<div class="empty glass" data-anim>Belum ada transaksi.<br><br><button class="btn ghost" data-go="produk">${ic('store')} Mulai belanja</button></div>`}`;
}

function viewProfile(){
  const u = S.me;
  const total = S.transactions.reduce((a, t) => a + t.price, 0);
  return `
    <h2 class="title" data-anim>Profil Saya</h2>
    ${telegramCardHTML()}
    <section class="profile glass" data-anim>
      <div class="pava">${avatarHTML(u)}</div>
      <div class="avtools">
        <label class="photo-btn">${ic('image')} ${u.avatar ? 'Ganti foto' : 'Pasang foto profil'}<input type="file" accept="image/*" data-avatar></label>
        ${u.avatar ? `<button class="badge-btn no" data-act="avatar-del">Hapus foto</button>` : ''}
      </div>
      <h3>${esc(u.name)}</h3>
      <p class="muted">${u.email ? esc(u.email) : '@' + esc(u.username)} · ${u.role === 'admin' ? 'Administrator' : 'Member'}${u.provider === 'google' ? ' · Google' : ''}</p>
      <div class="stats2">
        <div class="glass stat"><span>${rp(u.balance)}</span><small>Saldo</small></div>
        <div class="glass stat"><span>${rp(total)}</span><small>Total belanja</small></div>
      </div>
      <button class="btn full" data-go="topup">${ic('plus')} Top Up Saldo</button>
      <button class="btn ghost full" data-go="edit">${ic('user')} Edit Profil</button>
      <button class="btn ghost full" data-act="logout">${ic('logout')} Keluar</button>
    </section>`;
}

function viewEdit(){
  const u = S.me;
  const google = u.provider === 'google';
  return `
    <button class="back" data-go="profile" data-anim>${ic('back')} Kembali ke profil</button>
    <h2 class="title" data-anim style="margin-top:6px">Edit Profil</h2>
    <section class="editform glass" data-anim>
      <div class="avrow">
        <div class="pava">${avatarHTML(u)}</div>
        <div class="avtools">
          <label class="photo-btn">${ic('image')} ${u.avatar ? 'Ganti foto' : 'Pasang foto profil'}<input type="file" accept="image/*" data-avatar></label>
          ${u.avatar ? `<button class="badge-btn no" type="button" data-act="avatar-del">Hapus foto</button>` : ''}
        </div>
      </div>
      <form id="profileForm" class="form">
        <label class="field">Nama<input name="name" value="${esc(u.name)}" maxlength="40" required></label>
        <label class="field">Username<input name="username" value="${esc(u.username)}" minlength="3" maxlength="20" pattern="[A-Za-z0-9_.]{3,20}" autocomplete="username" required></label>
        <label class="field">Email${google ? ' (dari akun Google, tidak bisa diubah)' : ''}<input name="email" type="email" value="${esc(u.email || '')}" ${google ? 'readonly' : ''} autocomplete="email" placeholder="nama@email.com"></label>
        <h3>${u.hasPassword ? 'Ganti password' : 'Buat password'}</h3>
        <p class="muted small">Kosongkan jika tidak ingin mengubah password.</p>
        ${u.hasPassword ? `<label class="field">Password saat ini<input name="currentPassword" type="password" autocomplete="current-password"></label>` : ''}
        <label class="field">Password baru (min. 6 karakter)<input name="newPassword" type="password" minlength="6" autocomplete="new-password"></label>
        <label class="field">Ulangi password baru<input name="confirmPassword" type="password" minlength="6" autocomplete="new-password"></label>
        <button class="btn full" type="submit">${ic('check')} Simpan perubahan</button>
      </form>
    </section>`;
}

const PRESETS = [20000, 50000, 100000, 250000];
function topupMethods(){
  const list = [];
  if(S.config.meldapay) list.push({id:'meldapay', label:'Meldapay', sub:'Otomatis'});
  for(const m of (S.config.payments || [])) list.push({id:m.id, label:m.label, sub:'Verifikasi admin'});
  return list;
}
/* Tombol mata di setiap kolom password: bungkus input lalu tambahkan tombol lihat/sembunyikan */
function enhancePasswords(){
  document.querySelectorAll('input[type=password]:not([data-eye])').forEach(inp => {
    inp.dataset.eye = '1';
    const wrap = document.createElement('span');
    wrap.className = 'pw-wrap';
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pw-eye';
    btn.setAttribute('aria-label', 'Lihat password');
    btn.innerHTML = ic('eye');
    wrap.appendChild(btn);
  });
}
function startPwEye(){
  enhancePasswords();
  new MutationObserver(enhancePasswords).observe(document.body, {childList: true, subtree: true});
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startPwEye); else startPwEye();
let buyModalId = null;
function openBuyModal(id){
  buyModalId = id; buyChoice = 'saldo';
  let bg = document.getElementById('buyModal');
  if(!bg){ bg = document.createElement('div'); bg.id = 'buyModal'; bg.className = 'modal-bg'; document.body.appendChild(bg); }
  paintBuyModal();
}
function closeBuyModal(){
  const bg = document.getElementById('buyModal');
  if(bg) bg.remove();
  buyModalId = null;
}
function paintBuyModal(){
  const bg = document.getElementById('buyModal');
  const p = S.products.find(x => x.id === buyModalId);
  if(!bg) return;
  if(!p || !p.inStock || !S.me){ return closeBuyModal(); }
  bg.innerHTML = `
    <div class="modal glass" role="dialog" aria-modal="true">
      <div class="muted small">${esc(p.cat)}</div>
      <h3 class="sub" style="margin-top:2px">${esc(p.name)}</h3>
      <div class="pprice big">${rp(p.price)}</div>
      <div><small class="muted">Pilih metode pembayaran</small>
        <div class="methods">${buyMethods().map(m => `<button type="button" class="method ${m.id === buyChoice ? 'on' : ''}" data-act="buymethod" data-m="${esc(m.id)}"><b>${esc(m.label)}</b><small>${m.id === 'saldo' ? rp(S.me.balance) : esc(m.sub)}</small></button>`).join('')}</div>
      </div>
      <p class="muted small" style="margin-top:10px">${buyChoice === 'saldo' ? 'Saldo langsung terpotong. Produk file dikirim otomatis.' : 'Setelah transfer, tekan "Saya sudah bayar". Produk dikirim setelah admin memverifikasi.'}</p>
      ${couponBoxHTML(p, null)}
      <div class="mctl" style="margin-top:12px">
        <button class="btn full" data-act="buy-confirm" data-m="${esc(buyChoice)}">${ic('cart')} ${buyChoice === 'saldo' ? 'Beli dengan saldo' : 'Lanjut ke pembayaran'}</button>
        <button class="btn ghost full" data-act="buy-close">Batal</button>
      </div>
    </div>`;
}
function buyMethods(){
  return [{id:'saldo', label:'Saldo akun', sub:'Bayar langsung'}, ...(S.config.payments || []).map(m => ({id:m.id, label:m.label, sub:'Verifikasi admin'}))];
}
function payHint(id){
  if(id === 'meldapay') return 'Pembayaran diproses oleh Meldapay. Saldo masuk otomatis setelah pembayaran berhasil.';
  return 'Kamu akan diberi QRIS atau nomor tujuan. Setelah transfer, tekan "Saya sudah bayar" dan saldo masuk setelah admin memverifikasi.';
}
function viewTopup(){
  const methods = topupMethods();
  if(!methods.some(m => m.id === payChoice)) payChoice = methods[0]?.id || null;
  return `
    <h2 class="title" data-anim>Top Up Saldo</h2>
    <section class="glass topup" data-anim>
      <div><small class="muted">Saldo saat ini</small><div class="neon big">${rp(S.me.balance)}</div></div>
      ${methods.length ? `
      <div><small class="muted">Metode pembayaran</small>
        <div class="methods">${methods.map(m => `<button type="button" class="method ${m.id === payChoice ? 'on' : ''}" data-act="method" data-m="${esc(m.id)}"><b>${esc(m.label)}</b><small>${esc(m.sub)}</small></button>`).join('')}</div>
      </div>
      <div class="presets">${PRESETS.map(v => `<button class="preset" data-act="preset" data-v="${v}">${rp(v)}</button>`).join('')}</div>
      <form id="topupForm" class="form" style="margin-top:0">
        <label class="field">Nominal (Rp)<input id="topupAmt" name="amount" type="number" min="10000" max="5000000" step="1000" placeholder="Minimal Rp10.000" required></label>
        <button class="btn full" type="submit" id="topupBtn">${ic('wallet')} Lanjut ke pembayaran</button>
      </form>
      <p class="hint" id="payHint">${payHint(payChoice)}</p>` : `<div class="empty" style="margin:0">Belum ada metode pembayaran yang diaktifkan. Hubungi admin.</div>`}
    </section>
    <h3 class="sub" data-anim>Riwayat Top Up</h3>
    ${S.topups.length ? S.topups.map(t => `
      <div class="row glass" data-anim>
        <div><b>${rp(t.amount)}</b><div class="muted small">${esc(methodName(t.method))} · ${esc(t.externalId)} · ${fmtDate(t.createdAt)}</div></div>
        <div class="right">${statusBadge(topupLabel(t))}${t.manual && ['pending','verifying'].includes(t.status) ? `<button class="btn small" data-go="pay" data-p="${esc(t.externalId)}">${t.status === 'pending' ? 'Bayar' : 'Lihat'}</button>` : ''}</div>
      </div>`).join('') : `<div class="empty glass" data-anim>Belum ada top up</div>`}`;
}

const ORDER_STATUS = {'Menunggu pembayaran':'pending','Verifikasi admin':'verifying','Diproses':'verifying','Berhasil':'success','Menunggu admin':'success','Dibatalkan':'cancelled','Ditolak':'failed'};
/* Tombol hubungi owner: muncul setelah pembayaran tercatat tapi pesanan belum diterima */
const PAID_WAIT = ['Verifikasi admin', 'Menunggu admin', 'Diproses'];
function ownerContactHTML(t){
  const base = (S.config.socials || {}).whatsapp;
  if(!base) return '';
  const msg = `Halo owner, saya sudah melakukan pembayaran untuk ${t.name} (ID ${t.id}), tapi pesanan belum saya terima. Mohon dibantu, terima kasih.`;
  return `<div class="owner-box"><span class="muted small">Sudah bayar tapi belum diterima? Hubungi owner langsung.</span><a class="btn ghost small owner-wa" href="${esc(base)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('whatsapp')} Hubungi owner</a></div>`;
}
function payTarget(){
  const t = S.topups.find(x => x.externalId === param);
  if(t) return {kind:'topup', id:t.externalId, amount:t.amount, method:t.method, status:t.status, manual:!!t.manual};
  const o = S.transactions.find(x => x.id === param && x.manual);
  if(o) return {kind:'order', id:o.id, name:o.name, raw:o.status, amount:o.price, method:o.method, status:ORDER_STATUS[o.status] || 'pending', manual:true};
  return null;
}
function viewPay(){
  const p = payTarget();
  const isOrder = !!p && p.kind === 'order';
  const back = `<button class="back" data-go="${isOrder ? 'riwayat' : 'topup'}" data-anim>${ic('back')} Kembali ${isOrder ? 'ke riwayat' : 'ke top up'}</button>`;
  if(!p || !p.manual) return `${back}<div class="empty glass">Pembayaran tidak ditemukan</div>`;
  const m = (S.config.payments || []).find(x => x.id === p.method) || {label:methodName(p.method), kind:'number', value:'', holder:''};
  const what = isOrder ? 'Pesanan' : 'Top up';
  let body;
  if(p.status === 'success') body = `<div class="paynote ok">${ic('check')} ${isOrder ? 'Pembayaran sudah diverifikasi. Produk ada di riwayat transaksi.' : 'Pembayaran sudah diverifikasi dan saldo sudah masuk.'}</div>${isOrder && p.raw === 'Menunggu admin' ? ownerContactHTML(p) : ''}`;
  else if(p.status === 'failed') body = `<div class="paynote no">${what} ini ditolak admin. Hubungi admin jika kamu sudah transfer.</div>`;
  else if(p.status === 'cancelled') body = `<div class="paynote no">${what} ini dibatalkan.</div>`;
  else {
    const target = m.kind === 'image'
      ? `<div class="qris"><img src="${esc(m.value)}" alt="QRIS"></div><p class="muted small" style="text-align:center">Scan QRIS ini dengan aplikasi e-wallet atau m-banking apa saja.</p>`
      : `<div class="numbox"><small class="muted">Nomor ${esc(m.label)}</small><div class="numval">${esc(m.value)}</div><button class="btn ghost small" data-act="copy" data-v="${esc(m.value)}">Salin nomor</button></div>`;
    body = `
      ${target}
      ${m.holder ? `<p class="muted small" style="text-align:center">a.n. <b>${esc(m.holder)}</b></p>` : ''}
      ${p.status === 'verifying'
        ? `<div class="paynote wait">Pembayaran kamu sedang diverifikasi admin. ${isOrder ? 'Produk dikirim setelah disetujui.' : 'Saldo masuk setelah disetujui.'}</div>${isOrder ? ownerContactHTML(p) : ''}`
        : `<label class="photo-btn" style="align-self:center">${ic('image')} Upload bukti transfer (opsional)<input type="file" accept="image/*" data-proof></label>
           <div id="proofPrev" style="text-align:center"></div>
           <button class="btn full" data-act="payconfirm" data-kind="${p.kind}" data-id="${esc(p.id)}">${ic('check')} Saya sudah bayar</button>
           <button class="btn ghost full" data-act="paycancel" data-kind="${p.kind}" data-id="${esc(p.id)}">Batalkan</button>`}`;
  }
  return `
    ${back}
    <h2 class="title" data-anim style="margin-top:6px">Pembayaran ${esc(m.label)}</h2>
    <section class="glass paybox" data-anim>
      <div style="text-align:center"><small class="muted">Total yang harus dibayar</small><div class="neon big">${rp(p.amount)}</div>
        <button class="btn ghost small" style="margin-top:8px" data-act="copy" data-v="${Number(p.amount)}">Salin nominal</button>
        <div class="muted small" style="margin-top:6px">${esc(p.id)}</div></div>
      ${body}
    </section>`;
}

function viewDashboard(){
  const ready = adminProducts.filter(p => p.inStock).length;
  const counted = t => !['Menunggu pembayaran','Verifikasi admin','Dibatalkan','Ditolak'].includes(t.status);
  const rev = adminTrx.filter(counted).reduce((a, t) => a + t.price, 0);
  const pending = adminTrx.filter(t => t.status === 'Menunggu admin');
  const waitOrd = adminTrx.filter(t => t.manual && t.status === 'Verifikasi admin');
  const rentals = adminTrx.filter(t => t.type === 'sewa' && t.expiresAt);
  const waitTop = adminTopups.filter(t => ['pending','verifying'].includes(t.status)).sort((a, b) => (a.status === 'verifying' ? 0 : 1) - (b.status === 'verifying' ? 0 : 1));
  return `
    <p class="kicker" data-anim>Ringkasan Toko</p>
    <h2 class="title" data-anim>Dashboard Admin</h2>
    <div class="live-row" data-anim><span class="live-pill"><i></i>ONLINE</span><span class="mono">Admin: ${esc(S.me?.username || '-')}</span></div>
    <div class="stats">
      <div class="glass stat" data-anim style="--tone:#34d399"><div class="st-top"><small>Total Produk</small>${ic('package')}</div><span data-count="${adminProducts.length}">${adminProducts.length}</span></div>
      <div class="glass stat" data-anim style="--tone:#38bdf8"><div class="st-top"><small>Stok Tersedia</small>${ic('check')}</div><span data-count="${ready}">${ready}</span></div>
      <div class="glass stat" data-anim style="--tone:#f87171"><div class="st-top"><small>Stok Habis</small>${ic('x')}</div><span data-count="${adminProducts.length - ready}">${adminProducts.length - ready}</span></div>
      <div class="glass stat" data-anim style="--tone:#fbbf24"><div class="st-top"><small>Transaksi</small>${ic('receipt')}</div><span data-count="${adminTrx.length}">${adminTrx.length}</span></div>
    </div>
    <div class="glass revbox" data-anim><div class="st-top"><small class="muted">Total pendapatan</small>${ic('wallet')}</div><div class="neon big" data-count="${rev}" data-fmt="rp">${rp(rev)}</div></div>

    <h3 class="sub" data-anim>Topup Menunggu Verifikasi (${waitTop.length})</h3>
    ${waitTop.length ? waitTop.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div><b>${rp(t.amount)}</b> · ${esc(t.methodLabel)}<div class="muted small">${esc(t.name)} (@${esc(t.username)}) · ${esc(t.externalId)} · ${fmtDate(t.createdAt)}</div></div>
          ${statusBadge(topupLabel(t))}
        </div>
        ${t.proof ? `<img class="proof" data-act="zoom" src="${esc(t.proof)}" alt="Bukti transfer" title="Ketuk untuk memperbesar">` : `<div class="muted small">${t.status === 'pending' ? 'User belum menekan "Saya sudah bayar".' : 'Tanpa bukti transfer.'}</div>`}
        <div class="mctl">
          <button class="btn small" data-act="topup-ok" data-id="${esc(t.externalId)}" data-amt="${Number(t.amount)}" data-u="${esc(t.username)}">${ic('check')} Setujui &amp; tambah saldo</button>
          <button class="btn ghost small" data-act="topup-no" data-id="${esc(t.externalId)}">Tolak</button>
        </div>
      </div>`).join('') : `<div class="empty glass" data-anim>Tidak ada topup yang menunggu</div>`}

    <section class="glass backupbox" data-anim>
      <div class="bk-head">
        <div class="bk-title">Backup data</div>
        <div class="muted small">Unduh db.json, file produk, kunci .key, dan .env dalam satu zip. Isinya berisi rahasia, jadi simpan di tempat aman.</div>
      </div>
      <form id="backupForm" class="bk-form">
        <label class="field">Password admin (konfirmasi)
          <input type="password" name="password" required autocomplete="current-password">
        </label>
        <div class="bk-actions">
          <button class="btn" type="submit" value="download">${ic('download')} Unduh zip</button>
          <button class="btn ghost" type="submit" value="telegram">${ic('link')} Kirim ke Telegram</button>
        </div>
      </form>
    </section>
    <section class="glass restorebox" data-anim>
      <div><b>Pulihkan dari backup</b><div class="muted small">Upload file db.json lama. Database sekarang disimpan dulu sebagai cadangan di server. Setelah berhasil, login ulang memakai akun dari backup. File produk (APK, script) perlu diupload ulang.</div></div>
      <label class="btn ghost small upl">${ic('image')} Pilih db.json<input type="file" accept=".json,application/json" data-restore hidden></label>
    </section>
    <h3 class="sub" data-anim>Sewa (${rentals.length})</h3>
    ${rentals.length ? rentals.map(t => `
      <div class="row glass" data-anim>
        <div><b>${esc(t.name)}</b> · @${esc(t.username)}<div class="muted small">${t.rentQty} ${t.rentUnit === 'bulan' ? 'bulan' : 'hari'} · sampai ${fmtDate(t.expiresAt)}${new Date(t.expiresAt) < new Date() ? ' · sudah berakhir' : ''}</div></div>
        ${statusBadge(t.status)}
      </div>`).join('') : `<div class="empty glass" data-anim>Belum ada sewa</div>`}

    <h3 class="sub" data-anim>Pesanan Menunggu Verifikasi (${waitOrd.length})</h3>
    ${waitOrd.length ? waitOrd.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div><b>${rp(t.price)}</b> · ${esc(methodName(t.method))}<div class="muted small">${esc(t.name)} · @${esc(t.username)} · ${esc(t.id)} · ${fmtDate(t.createdAt)}</div></div>
          ${statusBadge(t.status)}
        </div>
        ${t.proof ? `<img class="proof" data-act="zoom" src="${esc(t.proof)}" alt="Bukti transfer" title="Ketuk untuk memperbesar">` : `<div class="muted small">Tanpa bukti transfer.</div>`}
        <div class="mctl">
          <button class="btn small" data-act="order-ok" data-id="${esc(t.id)}" data-amt="${Number(t.price)}" data-name="${esc(t.name)}">${ic('check')} Setujui pesanan</button>
          <button class="btn ghost small" data-act="order-no" data-id="${esc(t.id)}">Tolak</button>
        </div>
      </div>`).join('') : `<div class="empty glass" data-anim>Tidak ada pesanan yang menunggu verifikasi</div>`}

    <h3 class="sub" data-anim>Pesanan Menunggu Pengiriman (${pending.length})</h3>
    ${pending.length ? pending.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div><b>${esc(t.name)}</b><div class="muted small">@${esc(t.username)} · ${esc(t.id)} · ${fmtDate(t.createdAt)}</div></div>
        ${t.adminNote ? `<div class="muted small">Catatan: ${esc(t.adminNote)}</div>` : ''}
        ${t.type === 'panel' ? `<div class="mctl"><button class="btn small" data-act="prov-retry" data-id="${esc(t.id)}">${ic('check')} Coba buat panel ulang</button></div>` : ''}
        <form class="inline deliver" data-trx="${esc(t.id)}">
          <div class="row-in">
            <input name="deliveryText" placeholder="Detail akun (email, password, dll)">
            <input name="deliveryLink" placeholder="Link (opsional)">
            <button class="btn small" type="submit">${ic('check')} Tandai terkirim</button>
          </div>
        </form>
      </div>`).join('') : `<div class="empty glass" data-anim>Tidak ada pesanan yang menunggu</div>`}

    <h3 class="sub" data-anim>Transaksi Terbaru</h3>
    ${adminTrx.slice(0, 8).map(t => `
      <div class="row glass" data-anim>
        <div><b>${esc(t.name)}</b><div class="muted small">@${esc(t.username)} · ${fmtDate(t.createdAt)}</div></div>
        <div class="right"><b class="neon">${rp(t.price)}</b>${statusBadge(t.status)}</div>
      </div>`).join('') || `<div class="empty glass" data-anim>Belum ada transaksi</div>`}`;
}

function variantsHTML(p){
  const vs = p.variants || [];
  return `
    <details class="vbox" data-vp="${esc(p.id)}" ${openVar.has(p.id) ? 'open' : ''}>
      <summary>Varian / paket, contoh RAM (${vs.length})</summary>
      <p class="muted small">Dengan varian, harga dan stok diatur per varian. Tiap varian bisa: ada (jumlah), habis, atau unlimited.</p>
      ${vs.map(v => `
      <form class="varform" data-vp="${esc(p.id)}" data-vid="${esc(v.id)}">
        <input name="label" value="${esc(v.label)}" maxlength="30" aria-label="Nama varian" required style="width:100px">
        <input name="price" type="number" min="0" value="${Number(v.price)}" aria-label="Harga varian" required>
        ${stockFields(v)}
        <button class="badge-btn ${v.inStock ? 'ok' : 'no'}" type="submit">Simpan</button>
        <button class="icon-btn danger" type="button" data-act="vdel" data-p="${esc(p.id)}" data-v="${esc(v.id)}" title="Hapus varian">${ic('trash')}</button>
      </form>`).join('') || '<div class="muted small">Belum ada varian.</div>'}

      <h4>Tambah satu varian</h4>
      <form class="varadd varform" data-vp="${esc(p.id)}">
        <input name="label" placeholder="Nama, mis. 2GB" maxlength="30" required style="width:120px">
        <input name="price" type="number" min="0" placeholder="Harga" required>
        ${stockFields({stock:1})}
        <button class="btn small" type="submit">${ic('plus')} Tambah</button>
      </form>

      <h4>Buat otomatis (RAM)</h4>
      <form class="vargen varform" data-vp="${esc(p.id)}">
        <label>Dari <input name="from" type="number" min="1" value="1" required></label>
        <label>sampai <input name="to" type="number" min="1" value="10" required></label>
        <label>satuan <input name="unit" value="GB" maxlength="6" style="width:60px"></label>
        <label>harga per satuan <input name="per" type="number" min="0" placeholder="Rp" required></label>
        ${stockFields({stock:10})}
        <label class="chk"><input type="checkbox" name="withUnl" checked> + varian Unlimited, harga <input name="unlPrice" type="number" min="0" placeholder="Rp"></label>
        <button class="btn small" type="submit">Buat varian</button>
      </form>
      <p class="muted small">Harga hasil otomatis = angka x harga per satuan. Setelah dibuat, harga tiap varian bisa diubah satu per satu di atas. Varian yang namanya sudah ada dilewati.</p>
    </details>`;
}
function rentFormHTML(p){
  return `
  <form class="inline rentform" data-rent="${esc(p.id)}" style="width:100%">
    <div class="linkinfo">Harga per ${p.rentUnit === 'bulan' ? 'bulan' : 'hari'} diatur di kolom Harga. Pembeli memilih lama sewa sendiri.</div>
    <label class="field">Satuan sewa<select name="rentUnit"><option value="hari" ${p.rentUnit !== 'bulan' ? 'selected' : ''}>Per hari</option><option value="bulan" ${p.rentUnit === 'bulan' ? 'selected' : ''}>Per bulan</option></select></label>
    <label class="field">Info akses setelah sewa (link grup, akun bot, dll.)<textarea name="rentInfo" rows="3" placeholder="Tampil di riwayat pembeli setelah sewa aktif">${esc(p.rentInfo || '')}</textarea></label>
    <div class="row-in"><button class="btn small" type="submit">Simpan pengaturan sewa</button></div>
  </form>`;
}
function panelFormHTML(p){
  const c = p.panel || {};
  return `
  <form class="inline panelform" data-panel="${esc(p.id)}" style="width:100%">
    <div class="linkinfo">Pengaturan panel Pterodactyl. Hanya admin yang bisa melihat. Kunci API tersimpan terenkripsi dan tidak ditampilkan lagi.</div>
    <div class="grid2">
      <label class="field">Domain panel<input name="domain" value="${esc(c.domain || '')}" placeholder="https://panel.contoh.com"></label>
      <label class="field">Application API key (capikey)<input name="capikey" type="password" autocomplete="off" placeholder="${c.capikeySet ? 'Tersimpan. Isi hanya jika mau ganti' : 'Masukkan API key admin'}"></label>
      <label class="field">Client API key (apikey)<input name="apikey" type="password" autocomplete="off" placeholder="${c.apikeySet ? 'Tersimpan. Isi hanya jika mau ganti' : 'Opsional, untuk tes koneksi'}"></label>
      <label class="field">Nest ID<input name="nestId" type="number" min="1" value="${esc(c.nestId || '')}"></label>
      <label class="field">Egg ID<input name="eggId" type="number" min="1" value="${esc(c.eggId || '')}"></label>
      <label class="field">Location ID<input name="locationId" type="number" min="1" value="${esc(c.locationId || '')}"></label>
      <label class="field">Next ID (nomor server berikutnya)<input name="nextId" type="number" min="1" value="${esc(c.nextId || 1)}"></label>
      <label class="field">Prefix nama server<input name="prefix" maxlength="20" value="${esc(c.prefix || 'DAMS')}"></label>
      <label class="field">RAM (MB, 0 = unlimited)<input name="memory" type="number" min="0" value="${esc(c.memory ?? 0)}"></label>
      <label class="field">Disk (MB, 0 = unlimited)<input name="disk" type="number" min="0" value="${esc(c.disk ?? 0)}"></label>
      <label class="field">CPU (%, 0 = unlimited)<input name="cpu" type="number" min="0" value="${esc(c.cpu ?? 0)}"></label>
    </div>
    <div class="row-in"><button class="btn small" type="submit">Simpan pengaturan</button><button class="btn ghost small" type="button" data-act="panel-test" data-p="${esc(p.id)}">Tes koneksi</button></div>
  </form>`;
}
/* ---------- Koneksi WhatsApp (menu Kelola) ---------- */
let waState = null, waPoll = null;
function waBoxHTML(){
  return `<section class="glass backupbox" id="waBox" data-anim>
    <div class="bk-head">
      <div class="bk-title">Koneksi WhatsApp</div>
      <div class="muted small">Tautkan nomor WhatsApp dengan pairing code. Nomor ini mengirim banner notifikasi ke channel WhatsApp (ID channel diatur di .env: WA_CHANNEL_ID) dan nanti dipakai untuk bot. Nomor harus pemilik atau admin channel.</div>
    </div>
    <div id="waBody" class="bk-form">${waBodyHTML(waState)}</div>
  </section>`;
}
function waBodyHTML(st){
  if(!st) return '<div class="muted small">Memuat status…</div>';
  const err = st.error ? `<div class="small" style="color:#ff6b81">${esc(st.error)}</div>` : '';
  const ch = st.channelId
    ? `<div class="muted small">Channel tujuan: <b>${esc(st.channelId)}</b></div>`
    : `<div class="small" style="color:#ffb347">WA_CHANNEL_ID belum diisi di .env, jadi banner belum dikirim ke channel.</div>`;
  if(st.status === 'connected') return `
    <div><span class="badge ok">Terhubung</span> <b>+${esc(st.phone || '')}</b></div>
    ${ch}${err}
    <div class="bk-actions">
      <button class="btn" type="button" data-act="wa-test">${ic('check')} Kirim pesan tes</button>
      <button class="btn ghost" type="button" data-act="wa-off">Putuskan</button>
    </div>`;
  if(st.status === 'pairing' && st.pairingCode) return `
    <div class="muted small">Buka WhatsApp di HP, pilih Perangkat tertaut, Tautkan perangkat, lalu Tautkan dengan nomor telepon saja. Masukkan kode ini:</div>
    <div class="neon big" style="text-align:center;letter-spacing:4px">${esc(st.pairingCode)}</div>
    <div class="bk-actions">
      <button class="btn" type="button" data-act="copy" data-v="${esc(st.pairingCode.replace(/-/g,''))}">Salin kode</button>
      <button class="btn ghost" type="button" data-act="wa-off">Batalkan</button>
    </div>
    <div class="muted small">Kode berlaku beberapa menit. Halaman ini otomatis berubah saat tautan berhasil.</div>${err}`;
  if(st.status === 'connecting') return `<div class="muted small">Menyambung ke WhatsApp…</div>${err}
    <div class="bk-actions"><button class="btn ghost" type="button" data-act="wa-off">Batalkan</button></div>`;
  return `
    <form id="waPairForm" class="bk-form">
      <label class="field">Nomor WhatsApp (format 628xxxxxxxxxx)
        <input type="tel" name="phone" inputmode="numeric" placeholder="6281234567890" required>
      </label>
      <button class="btn" type="submit">${ic('link')} Buat pairing code</button>
    </form>
    ${ch}${err}`;
}
function waPaint(st){
  waState = st;
  const el = document.getElementById('waBody');
  if(!el) return;
  /* Jangan timpa isian nomor saat user sedang mengetik */
  if(el.querySelector('#waPairForm') && st && st.status === 'disconnected' && document.activeElement && document.activeElement.name === 'phone') return;
  el.innerHTML = waBodyHTML(st);
}
async function waMount(){
  clearTimeout(waPoll); waPoll = null;
  if(!document.getElementById('waBox')) return;
  try{ waPaint(await api('/api/admin/wa')); }catch(e){ waPaint({status:'disconnected', error: e.message}); }
  if(waState && ['pairing','connecting'].includes(waState.status)) waPoll = setTimeout(waMount, 3000);
}

function viewKelola(){
  const cats = categories().filter(c => c !== 'Semua');
  const countOf = c => adminProducts.filter(p => p.cat === c).length;
  const catOptions = sel => cats.length
    ? cats.map(c => `<option value="${esc(c)}" ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('')
    : '<option value="">Belum ada kategori</option>';
  return `
    <h2 class="title" data-anim>Kelola Produk</h2>
    <p class="muted small" data-anim>Atur kategori, harga, stok, foto, jenis produk, dan daftar link. Setiap pembeli mendapat satu link yang berbeda.</p>
    ${kelolaTabs()}

    ${kelolaTab === 'list' ? `
    <form id="dlSettingsForm" class="glass inline" data-anim style="padding:14px;margin-top:8px">
      <div class="row-in">
        <label class="field" style="flex:1">Batas unduh per pembelian (0 = tanpa batas)<input type="number" name="max" min="0" max="1000" value="${S.config.downloads.max}" required></label>
        <label class="field" style="flex:1">Masa berlaku link (hari)<input type="number" name="days" min="1" max="365" value="${S.config.downloads.days}" required></label>
        <button class="btn small" type="submit">Simpan</button>
      </div>
      <div class="muted small">Berlaku untuk pembelian baru. Pesanan yang sudah ada tetap memakai batas saat dibeli.</div>
    </form>
    ${couponAdminHTML()}
    ${waBoxHTML()}
    <h3 class="sub" data-anim>Kategori (${cats.length})</h3>
    ${cats.length > 1 ? '<p class="muted small" data-anim>Tahan ikon titik-titik di kiri, lalu geser naik atau turun untuk mengubah urutan. Urutan ini juga dipakai di katalog toko.</p>' : ''}
    <form id="catForm" class="glass inline" data-anim style="padding:14px;margin-top:8px">
      <div class="row-in">
        <input name="name" maxlength="30" placeholder="Nama kategori baru" required>
        <button class="btn small" type="submit">${ic('plus')} Tambah kategori</button>
      </div>
    </form>
    <div class="glass catlist" data-anim>
      ${cats.length ? cats.map(c => `
        <div class="catrow" data-c="${esc(c)}">
          <span class="cat-grip" role="button" aria-label="Geser untuk mengubah urutan ${esc(c)}" title="Tahan lalu geser untuk mengubah urutan">${ic('grip')}</span>
          <span class="catname"><b>${esc(c)}</b> <small class="muted">· ${countOf(c)} produk</small></span>
          <button class="icon-btn danger" data-act="catdel" data-c="${esc(c)}" title="Hapus kategori">${ic('trash')}</button>
        </div>`).join('') : '<div class="muted small">Belum ada kategori.</div>'}
    </div>

    <h3 class="sub" data-anim>Daftar Produk</h3>
    <p class="muted small" data-anim>Tombol ★ Populer menaruh produk di slider "Produk Populer" yang bergerak pelan di atas katalog (${adminProducts.filter(p => p.popular).length} produk saat ini).</p>
    ${adminProducts.map(p => {
      const left = (p.links || []).length;
      return `
      <div class="row glass manage pmanage${pcOpen(p.id) ? ' open' : ''}" data-anim data-pcard="${esc(p.id)}">
        <div class="mi" data-act="pc-toggle" data-p="${esc(p.id)}" role="button" tabindex="0" aria-label="Buka atau tutup produk">
          <span class="mthumb">${thumb(p)}</span>
          <div><b>${esc(p.name)}</b><div class="muted small">${esc(p.cat)} · ${p.type === 'panel' ? 'Panel Pterodactyl' : p.type === 'sewa' ? 'Sewa' : p.type === 'account' ? 'Akun premium' : 'File / aplikasi'} · ${hasVar(p) ? 'Varian: <b>' + p.variants.length + '</b> (harga &amp; stok per varian)' : 'Stok: <b>' + (p.unlimited ? 'Unlimited' : (Number(p.stock) || 0)) + '</b>'}</div></div>
        </div>
        <div class="pc-body"${pcOpen(p.id) ? '' : ' hidden'}>
        <div class="mctl">
          <label class="photo-btn">${ic('image')} Foto<input type="file" accept="image/*" data-photo="${esc(p.id)}"></label>
          ${hasVar(p) ? '' : `<input type="number" min="0" value="${Number(p.price)}" data-price="${esc(p.id)}" aria-label="Harga ${esc(p.name)}">`}
          <select data-cat="${esc(p.id)}" aria-label="Kategori ${esc(p.name)}">${catOptions(p.cat)}</select>
          <button class="badge-btn ${p.popular ? 'pop-on' : 'pop-off'}" data-act="popular" data-p="${esc(p.id)}" title="Tampilkan di slider Produk Populer">${p.popular ? '★ Populer' : '☆ Populer'}</button>
${hasVar(p) ? '' : `<form class="stockform" data-stock="${esc(p.id)}">${stockFields(p)}<button class="badge-btn ${p.inStock ? 'ok' : 'no'}" type="submit" title="Simpan stok">Set stok</button></form>`}
          <button class="icon-btn danger" data-act="del" data-p="${esc(p.id)}" title="Hapus produk">${ic('trash')}</button>
        </div>
        ${p.type === 'file' ? `
        <form class="inline linkform" data-link="${esc(p.id)}" style="width:100%">
          <div class="linkinfo">${p.unlimited ? 'Stok unlimited: cukup isi 1 link. Link yang sama dikirim ke semua pembeli.' : (left ? `Link tersisa: <b>${left}</b>. Setiap pembelian mengambil satu link, lalu link itu dihapus dari daftar.` : 'Link habis. Pembelian berikutnya menunggu pengiriman manual dari admin.')}</div>
          <textarea name="links" rows="3" placeholder="Satu link per baris, diawali https://">${esc((p.links || []).join('\n'))}</textarea>
          <div class="row-in"><button class="btn small" type="submit">Simpan link</button></div>
        </form>` : ''}
        ${p.type === 'file' ? fileManagerHTML(p) : ''}
        ${p.type === 'panel' ? panelFormHTML(p) : ''}
        ${p.type === 'sewa' ? rentFormHTML(p) : ''}
        ${variantsHTML(p)}
        </div>
        <div class="pc-foot"><button class="pc-toggle" data-act="pc-toggle" data-p="${esc(p.id)}" aria-expanded="${pcOpen(p.id) ? 'true' : 'false'}" title="Buka / tutup">${ic('chevron')}</button></div>
      </div>`;
    }).join('')}

    `  : ''}
    ${kelolaTab === 'add' ? `
    <h3 class="sub" data-anim>Tambah Produk Baru</h3>
    <form id="addForm" class="glass addform form" data-anim style="margin-top:8px">
      <div class="grid2">
        <label class="field">Foto produk (dari galeri)
          <span class="preview" id="imgPreview">Ketuk untuk pilih foto
            <input type="file" accept="image/*" id="imgInput" style="display:none">
          </span>
        </label>
        <div style="display:flex;flex-direction:column;gap:12px">
          <label class="field">Nama produk<input name="name" required></label>
          <label class="field">Kategori<select name="cat" required>${catOptions('')}</select></label>
        </div>
        <label class="field">Harga (Rp)<input name="price" type="number" min="0" required></label>
        <label class="field">Jenis produk<select name="type">
          <option value="file">File / APK (dikirim otomatis setelah beli)</option>
          <option value="account">Akun premium (admin kirim manual)</option>
          <option value="panel">Panel Pterodactyl (dibuat otomatis, perlu pengaturan API)</option>
          <option value="sewa">Sewa (harga per hari atau per bulan)</option>
        </select></label>
        <div class="field"><span>File produk dari perangkat (APK, zip, dll., bisa lebih dari satu)</span>${filePickHTML('prodFiles', PRODUCT_ACCEPT, true)}</div>
        <div id="prodPickList"></div>
        <div class="upprog" id="prodUpProg" hidden><div class="upbar"><i></i></div><span class="muted small"></span></div>
        <label class="field">Daftar link (opsional, untuk file/aplikasi, satu per baris)<textarea name="links" rows="3" placeholder="https://link-1.com"></textarea></label>
        <label class="field">Produk populer<select name="popular"><option value="0">Tidak</option><option value="1">Ya, tampil di slider</option></select></label>
        <label class="field">Stok (jika produk punya varian, diatur per varian)<span class="stockrow">${stockFields({stock:1})}</span></label>
        <label class="field">Ikon cadangan (jika tanpa foto)<select name="icon">
          ${['bot','code','gem','film','palette','wallet','phone','shield','server','headphones','package'].map(k => `<option value="${k}">${k}</option>`).join('')}
        </select></label>
      </div>
      <label class="field">Deskripsi<textarea name="desc" rows="2"></textarea></label>
      <button class="btn full" type="submit">${ic('plus')} Tambah Produk</button>
    </form>` : ''}`;
}

/* ============ ACTIONS ============ */
async function afterLogin(){
  const next = pending;
  pending = null;
  await refresh();
  toast(`Selamat datang, ${S.me.name}`);
  if(next) go(next.r, next.p); else go('home');
}

/* ============ LOGIN & DAFTAR DENGAN OTP (SMTP) ============ */
let authStep = 'form', authPend = null, otpCooldown = 0, otpTimerId = null;
function startCooldown(sec){
  otpCooldown = sec;
  clearInterval(otpTimerId);
  otpTimerId = setInterval(() => {
    otpCooldown = Math.max(0, otpCooldown - 1);
    const b = $('#resendBtn');
    if(b){ b.disabled = otpCooldown > 0; b.textContent = otpCooldown > 0 ? `Kirim ulang (${otpCooldown}s)` : 'Kirim ulang kode'; }
    if(otpCooldown === 0) clearInterval(otpTimerId);
  }, 1000);
}
function startOtpStep(data, purpose){
  authPend = {pendingId: data.pendingId, maskedEmail: data.maskedEmail, purpose};
  authStep = 'otp'; authErr = '';
  startCooldown(30);
  toast('Kode OTP sudah dikirim ke email kamu');
  render();
}
/* Tampilkan error di form tanpa me-render ulang (isian tidak hilang) */
function setAuthBusy(busy, text){
  const btn = document.querySelector('#authForm button[type=submit], #otpForm button[type=submit]');
  if(!btn) return;
  if(busy){ btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.textContent = text || 'Mengirim...'; }
  else { btn.disabled = false; if(btn.dataset.label) btn.innerHTML = btn.dataset.label; }
}
function showAuthErr(msg){
  authErr = msg;
  const form = document.querySelector('#authForm, #otpForm');
  if(!form){ render(); return; }
  let err = form.querySelector('.err');
  if(!err){ err = document.createElement('div'); err.className = 'err'; form.insertBefore(err, form.querySelector('button[type=submit]')); }
  err.textContent = msg;
  setAuthBusy(false);
}
async function handleAuth(fd){
  setAuthBusy(true, authMode === 'register' ? 'Mengirim kode OTP...' : 'Memproses...');
  try{
    if(authMode === 'register'){
      const data = await api('/api/auth/register', {method:'POST', body:{name: fd.name, username: fd.username, email: fd.email, password: fd.password}});
      setAuthBusy(false);
      return startOtpStep(data, 'register');
    }
    const data = await api('/api/auth/login', {method:'POST', body:{identifier: fd.identifier, password: fd.password}});
    setToken(data.token);
    await afterLogin();
  }catch(e){
    showAuthErr(e.message);
  }
}
async function verifyOtp(fd){
  try{
    const data = await api('/api/auth/verify', {method:'POST', body:{pendingId: authPend.pendingId, code: String(fd.code || '').replace(/\D/g, '')}});
    setToken(data.token);
    authStep = 'form'; authPend = null; authErr = '';
    clearInterval(otpTimerId);
    await afterLogin();
  }catch(e){
    authErr = e.message;
    render();
  }
}
async function resendOtp(){
  if(!authPend || otpCooldown > 0) return;
  try{
    await api('/api/auth/resend', {method:'POST', body:{pendingId: authPend.pendingId}});
    toast('Kode baru sudah dikirim');
    startCooldown(30);
  }catch(e){
    toast(e.message);
    if(/berakhir|Ulangi/.test(e.message)) backFromOtp();
  }
}
function backFromOtp(){
  authStep = 'form'; authPend = null; authErr = '';
  clearInterval(otpTimerId);
  render();
}

/* Hapus ingatan akun Google di browser (tidak menutup sesi Google di browser) */
function clearGoogleAccount(){
  try{ if(window.google?.accounts?.id) google.accounts.id.disableAutoSelect(); }catch(_){}
}
async function logout(){
  clearGoogleAccount();
  try{ await api('/api/auth/logout', {method:'POST'}); }catch(e){}
  setToken(null);
  S.me = null; S.transactions = []; S.topups = [];
  toast('Berhasil keluar');
  go('home');
}

async function buy(id, variantId, method){
  const pu = document.getElementById('panelUser'), pp = document.getElementById('panelPass');
  const panelBody = pu && pp ? {panelUser: pu.value.trim().toLowerCase(), panelPass: pp.value} : {};
  const rq = document.getElementById('rentQty');
  const rentBody = rq ? {qty: Math.max(1, Math.floor(Number(rq.value) || 1))} : {};
  if(pu && pp){
    if(!/^[a-z0-9_]{3,20}$/.test(panelBody.panelUser)) return toast('Username panel 3-20 karakter: huruf kecil, angka, atau _');
    if(panelBody.panelPass.length < 8) return toast('Password panel minimal 8 karakter');
  }
  if(method && method !== 'saldo'){
    try{
      const r = await api('/api/purchase', {method:'POST', body:{productId:id, variantId: variantId || undefined, method, coupon: window.__coupon && window.__coupon.productId === id ? window.__coupon.code : undefined, ...panelBody, ...rentBody}});
      await refresh();
      toast('Pesanan dibuat, selesaikan pembayaran');
      return go('pay', r.transaction.id);
    }catch(e){ toast(e.message); return; }
  }
  try{
    const r = await api('/api/purchase', {method:'POST', body:{productId:id, variantId: variantId || undefined, coupon: window.__coupon && window.__coupon.productId === id ? window.__coupon.code : undefined, ...panelBody, ...rentBody}});
    panelDraft = {u:'', p:''};
    window.__coupon = null;
    await refresh();
    if(r.transaction.deliveryLink){
      toast('Pembelian sukses, produk sudah dikirim');
    } else {
      toast(r.transaction.status === 'Diproses' ? 'Pesanan diterima, panel sedang dibuat' : 'Pesanan dibuat, admin akan mengirim akun');
    }
    go('riwayat');
    if(r.transaction.status === 'Diproses') pollOrders();
  }catch(e){
    toast(e.message);
    if(e.message.includes('Saldo')) go('topup');
  }
}

/* Setelah beli panel, cek status beberapa kali sampai panel selesai dibuat */
function pollOrders(n = 20){
  if(n <= 0) return;
  setTimeout(async () => {
    try{ await refresh(); if(route === 'riwayat') render(); }catch(e){}
    if(S.transactions.some(t => t.status === 'Diproses')) pollOrders(n - 1);
  }, 3000);
}
async function startTopup(amount, method){
  const btn = $('#topupBtn');
  if(btn){ btn.disabled = true; btn.textContent = 'Memproses...'; }
  try{
    const r = await api('/api/topup', {method:'POST', body:{amount, method}});
    if(r.manual){ await refresh(); return go('pay', r.externalId); }
    location.href = r.paymentUrl;
  }catch(e){
    toast(e.message);
    if(btn){ btn.disabled = false; btn.innerHTML = `${ic('wallet')} Lanjut ke pembayaran`; }
  }
}

/* Tombol resmi Google: membuka popup saat diklik (lebih andal daripada One Tap / prompt) */
let gisTries = 0;
function renderGoogleButton(){
  const el = document.getElementById('gisBtn');
  if(!el) return;
  if(!window.google?.accounts?.id){
    if(gisTries++ < 25) setTimeout(renderGoogleButton, 300);
    return;
  }
  el.innerHTML = '';
  /* Lupakan akun Google terakhir: tombol kembali menampilkan pilihan akun, tidak langsung memakai akun sebelumnya */
  clearGoogleAccount();
  google.accounts.id.renderButton(el, {theme:'filled_black', size:'large', text:'continue_with', shape:'pill', width: Math.min(360, el.offsetWidth || 320)});
}
/* Pilih akun Google setiap kali (prompt select_account), tidak memakai akun yang tersimpan di browser */
function openGooglePicker(){
  if(!window.__gTok) return toast('Login Google belum siap, coba lagi sebentar');
  window.__gTok.requestAccessToken({prompt: 'select_account'});
}

function initGoogle(){
  const id = S.config.googleClientId;
  if(!id) return;
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true;
  s.onload = () => {
    window.__gTok = google.accounts.oauth2.initTokenClient({
      client_id: id,
      scope: 'openid email profile',
      callback: async resp => {
        if(resp.error){ return toast('Login Google dibatalkan'); }
        try{
          const data = await api('/api/auth/google', {method:'POST', body:{accessToken: resp.access_token}});
          setToken(data.token);
          await afterLogin();
        }catch(e){ toast(e.message); }
      }
    });
  };
  document.head.appendChild(s);
}

/* ============ TELEGRAM & FILE PESANAN ============ */
function telegramCardHTML(){
  if(!S.config.telegramBot || !S.me) return '';
  const linked = !!S.me.telegramLinked;
  return `<section class="glass tgcard" data-anim>
    <div><b>Telegram</b><div class="muted small">${linked ? 'Terhubung. File pesanan juga dikirim ke chat Telegram kamu.' : 'Hubungkan Telegram untuk menerima file pesanan langsung di chat.'}</div></div>
    ${linked ? `<button class="btn ghost small" data-act="tg-unlink">Putuskan</button>` : `<button class="btn small" data-act="tg-link">Hubungkan</button>`}
  </section>`;
}
function fileManagerHTML(p){
  const files = p.files || [];
  return `<div class="filemgr">
    <div class="muted small">File produk: ${files.length ? files.length + ' file' : 'belum ada. Upload di sini, atau kirim file ke bot Telegram dengan caption #' + esc(p.id)}.</div>
    ${files.map(f => `<div class="fileitem"><span>${esc(f.name)} <span class="muted small">(${(f.size / 1048576).toFixed(2)} MB)</span></span><span style="display:flex;gap:6px"><button class="btn ghost small" data-act="file-ren" data-f="${esc(f.id)}">Ubah nama</button><button class="btn ghost small" data-act="file-del" data-p="${esc(p.id)}" data-f="${esc(f.id)}">Hapus</button></span></div>
      <form class="fileren" data-rename="${esc(p.id)}" data-f="${esc(f.id)}" ${window.__focusFile === f.id ? '' : 'hidden'} style="display:flex;gap:8px;align-items:flex-end;margin:6px 0 10px;flex-wrap:wrap"><label class="field" style="flex:1;min-width:160px">Nama file (ekstensi ${esc(f.name.includes('.') ? f.name.slice(f.name.lastIndexOf('.')) : '')} tetap)<input name="name" value="${esc(f.name.replace(/\.[^.]*$/, ''))}" maxlength="100" required></label><button class="btn small" type="submit">Simpan</button><button class="btn ghost small" type="button" data-act="file-ren-cancel">Batal</button></form>`).join('')}
    <label class="btn ghost small upl">${ic('image')} Upload file<input type="file" data-upfile="${esc(p.id)}" hidden></label>
    <div class="upprog" data-prog="${esc(p.id)}" hidden><div class="upbar"><i></i></div><span class="muted small"></span></div>
    <form class="dlprodform" data-dlprod="${esc(p.id)}" style="display:flex;gap:8px;align-items:flex-end;margin-top:8px;flex-wrap:wrap">
      <label class="field" style="flex:1;min-width:160px">Batas unduh produk ini<input type="number" name="max" min="0" max="1000" value="${p.dlMax == null ? '' : p.dlMax}" placeholder="ikut global (${S.config.downloads.max})"></label>
      <button class="btn ghost small" type="submit">Simpan batas</button>
    </form>
  </div>`;
}

/* ============ EVENTS ============ */
document.addEventListener('change', e => {
  const sel = e.target.closest && e.target.closest('#couponScope');
  if(!sel) return;
  const pp = document.getElementById('couponPickProduct'), pc = document.getElementById('couponPickCat');
  if(pp) pp.hidden = sel.value !== 'product';
  if(pc) pc.hidden = sel.value !== 'category';
});
document.addEventListener('change', async e => {
  const inp = e.target;
  if(inp instanceof HTMLInputElement && inp.dataset.restore && inp.files[0]){
    if(!confirm('Timpa data sekarang dengan isi file ini? Data sekarang disimpan dulu sebagai cadangan di server.')){ inp.value = ''; return; }
    const fdr = new FormData();
    fdr.append('file', inp.files[0]);
    try{
      toast('Memulihkan data...');
      const r = await api('/api/admin/restore', {method:'POST', body: fdr});
      toast(`Dipulihkan: ${r.users} user, ${r.products} produk, ${r.transactions} transaksi`);
      setTimeout(() => { setToken(null); S.me = null; location.reload(); }, 1500);
    }catch(err){ toast(err.message); inp.value = ''; }
    return;
  }
  if(!(inp instanceof HTMLInputElement) || !inp.dataset.upfile || !inp.files[0]) return;
  const file = inp.files[0];
  const box = document.querySelector('[data-prog="' + inp.dataset.upfile + '"]');
  try{
    const up = await uploadFile('/api/admin/products/' + inp.dataset.upfile + '/files', file, pct => showProg(box, pct, file.name));
    if(box) box.hidden = true;
    /* Setelah upload selesai, langsung buka kolom nama supaya bisa diubah lalu disimpan */
    window.__focusFile = up.file && up.file.id;
    toast('File berhasil diupload. Atur nama file lalu simpan.');
    await reload();
    document.querySelector('form.fileren:not([hidden]) input')?.focus();
  }catch(err){
    if(box) box.hidden = true;
    toast(err.message);
  }
});
document.addEventListener('visibilitychange', async () => {
  if(document.visibilityState === 'visible' && route === 'profile' && token){ await refresh(); render(); }
});
document.addEventListener('input', e => {
  if(e.target.id !== 'rentQty') return;
  rentQtyVal = Math.max(1, Math.floor(Number(e.target.value) || 1));
  const t = document.getElementById('rentTotal');
  if(t) t.textContent = rp(Number(t.dataset.price) * rentQtyVal);
});
document.addEventListener('click', async e => {
  const eye = e.target.closest('.pw-eye');
  if(eye){
    e.preventDefault();
    const inp = eye.parentNode.querySelector('input');
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    eye.innerHTML = ic(show ? 'eyeOff' : 'eye');
    eye.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Lihat password');
    return;
  }
  if(e.target.id === 'buyModal'){ return closeBuyModal(); }
  const actEl = e.target.closest('[data-act]');
  if(actEl){
    const a = actEl.dataset.act, id = actEl.dataset.p;
    try{
      if(a === 'buy') return buy(id, actEl.dataset.v, actEl.dataset.m);
      if(a === 'buy-open') return openBuyModal(id);
      if(a === 'buy-close') return closeBuyModal();
      if(a === 'buy-confirm'){
        const pid = buyModalId, m = actEl.dataset.m;
        closeBuyModal();
        return buy(pid, '', m);
      }
      if(a === 'buymethod'){
        buyChoice = actEl.dataset.m;
        if(document.getElementById('buyModal')) return paintBuyModal();
        savePanelDraft();
        return render();
      }
      if(a === 'variant'){ savePanelDraft(); selVariant = actEl.dataset.v; return render(); }
      if(a === 'vdel'){
        if(!confirm('Hapus varian ini?')) return;
        await api('/api/admin/products/' + id + '/variants/' + actEl.dataset.v, {method:'DELETE'});
        toast('Varian dihapus');
        return reload();
      }
      if(a === 'wa-off'){
        if(!confirm('Putuskan WhatsApp dari web? Sesi login nomor akan dihapus.')) return;
        await api('/api/admin/wa/disconnect', {method:'POST'});
        toast('WhatsApp diputuskan');
        return waMount();
      }
      if(a === 'wa-test'){
        const r = await api('/api/admin/wa/test', {method:'POST'});
        return toast(r.message);
      }
      if(a === 'google') return openGooglePicker();
      if(a === 'logout') return logout();
      if(a === 'cat'){
        /* Hanya chip dan daftar produk yang diperbarui. Carousel "Produk Populer" tidak dibangun ulang, jadi tetap bergerak. */
        category = actEl.dataset.c;
        const chips = document.querySelector('.chips');
        if(chips){
          const keepLeft = chips.scrollLeft;
          chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.c === category));
          chips.scrollLeft = keepLeft;
          const on = chips.querySelector('.chip.on');
          if(on){
            const l = on.offsetLeft - chips.offsetLeft;
            if(l < chips.scrollLeft) chips.scrollLeft = l - 8;
            else if(l + on.offsetWidth > chips.scrollLeft + chips.clientWidth) chips.scrollLeft = l + on.offsetWidth - chips.clientWidth + 8;
          }
        }
        const grid = document.getElementById('grid');
        if(grid){ grid.innerHTML = gridHTML(); requestAnimationFrame(() => fitNames(grid)); }
        return;
      }
      if(a === 'authmode'){ authMode = actEl.dataset.m; authErr = ''; authStep = 'form'; return render(); }
      if(a === 'bal-toggle'){ balHidden = !balHidden; localStorage.setItem('dams_bal_hidden', balHidden ? '1' : '0'); return renderHeader(); }
      if(a === 'file-ren' || a === 'file-ren-cancel'){
        const form = document.querySelector('form.fileren[data-f="' + actEl.dataset.f + '"]');
        if(form){ form.hidden = a === 'file-ren-cancel' ? true : !form.hidden; if(!form.hidden) form.querySelector('input').focus(); }
        if(a === 'file-ren-cancel') window.__focusFile = null;
        return;
      }
      if(a === 'pc-toggle'){
        const id = actEl.dataset.p;
        const card = document.querySelector('[data-pcard="' + id + '"]');
        if(!card) return;
        window.__pcOpen = window.__pcOpen || new Set();
        const open = !card.classList.contains('open');
        card.classList.toggle('open', open);
        card.querySelector('.pc-body').hidden = !open;
        card.querySelector('.pc-toggle').setAttribute('aria-expanded', String(open));
        if(open) window.__pcOpen.add(id); else window.__pcOpen.delete(id);
        return;
      }
      if(a === 'coupon-apply'){
        const code = (document.getElementById('couponInput')?.value || '').trim();
        if(!code) return toast('Isi kode diskon dulu');
        try{
          const r = await api('/api/coupon/check?code=' + encodeURIComponent(code) + '&productId=' + encodeURIComponent(actEl.dataset.p || ''));
          window.__coupon = {code: r.code, type: r.type, value: r.value, percent: r.percent, minPurchase: r.minPurchase || 0, productId: actEl.dataset.p || ''};
          toast(`Diskon ${couponValTxt(r)} diterapkan`);
          refreshCouponUI();
        }catch(e){ window.__coupon = null; toast(e.message); refreshCouponUI(); }
        return;
      }
      if(a === 'coupon-clear'){ window.__coupon = null; refreshCouponUI(); return; }
      if(a === 'coupon-toggle'){
        await api('/api/admin/coupons/' + encodeURIComponent(actEl.dataset.c), {method:'PATCH', body:{active: actEl.dataset.on === '1'}});
        toast('Status kode diperbarui');
        return reload();
      }
      if(a === 'coupon-del'){
        if(!confirm('Hapus kode ' + actEl.dataset.c + '?')) return;
        await api('/api/admin/coupons/' + encodeURIComponent(actEl.dataset.c), {method:'DELETE'});
        toast('Kode dihapus');
        return reload();
      }
      if(a === 'otp-resend') return resendOtp();
      if(a === 'otp-back') return backFromOtp();
      if(a === 'preset'){ const i = $('#topupAmt'); if(i) i.value = actEl.dataset.v; return; }
      if(a === 'theme'){
        if(themeBusy) return;
        const next = theme() === 'dark' ? 'light' : 'dark';
        localStorage.setItem('dams_theme', next);
        applyTheme(next, true);
        motionPop($('#themeBtn'));
        return;
      }
      if(a === 'method'){
        payChoice = actEl.dataset.m;
        document.querySelectorAll('.method').forEach(b => b.classList.toggle('on', b.dataset.m === payChoice));
        const h = $('#payHint'); if(h) h.textContent = payHint(payChoice);
        return;
      }
      if(a === 'copy') return copyText(actEl.dataset.v);
      if(a === 'zoom') return actEl.classList.toggle('zoom');
      if(a === 'payconfirm'){
        actEl.disabled = true;
        try{
          await api((actEl.dataset.kind === 'order' ? '/api/purchase/' : '/api/topup/') + actEl.dataset.id + '/confirm', {method:'POST', body:{proof: window.__proof || null}});
        }catch(err){ actEl.disabled = false; throw err; }
        window.__proof = null;
        await refresh();
        toast('Terima kasih, pembayaran menunggu verifikasi admin');
        return render();
      }
      if(a === 'paycancel'){
        const isOrd = actEl.dataset.kind === 'order';
        await api((isOrd ? '/api/purchase/' : '/api/topup/') + actEl.dataset.id + '/cancel', {method:'POST'});
        await refresh();
        toast(isOrd ? 'Pesanan dibatalkan' : 'Top up dibatalkan');
        return go(isOrd ? 'riwayat' : 'topup');
      }
      if(a === 'tg-link' || a === 'tg-unlink' || a === 'dl' || a === 'file-del'){
        try{
          if(a === 'tg-link'){
            const r = await api('/api/me/telegram-link', {method:'POST'});
            window.open(r.url, '_blank', 'noopener');
            return toast('Buka bot, lalu tekan Start. Kode berlaku 10 menit.');
          }
          if(a === 'tg-unlink'){
            if(!confirm('Putuskan Telegram dari akun ini?')) return;
            await api('/api/me/telegram', {method:'DELETE'});
            await refresh();
            return render();
          }
          if(a === 'dl'){
            /* Browser mengunduh langsung dari URL sekali pakai, tidak memuat file besar ke memori */
            const r = await api('/api/download/' + actEl.dataset.t + '/ticket', {method:'POST'});
            const link = document.createElement('a');
            link.href = r.url; link.download = actEl.dataset.n;
            document.body.appendChild(link); link.click(); link.remove();
            toast('Unduhan dimulai. Cek notifikasi download di HP kamu.');
            setTimeout(async () => { await refresh(); render(); }, 2500);
            return;
          }
          if(a === 'file-del'){
            if(!confirm('Hapus file ini dari produk?')) return;
            await api('/api/admin/products/' + actEl.dataset.p + '/files/' + actEl.dataset.f, {method:'DELETE'});
            toast('File dihapus');
            return reload();
          }
        }catch(err){ toast(err.message); }
        return;
      }
      if(a === 'kelola-tab'){
        kelolaTab = actEl.dataset.t;
        render();
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      if(a === 'panel-test'){
        const r = await api('/api/admin/products/' + id + '/panel/test', {method:'POST'});
        return toast(r.message);
      }
      if(a === 'prov-retry'){
        await api('/api/admin/transactions/' + actEl.dataset.id + '/provision', {method:'POST'});
        toast('Mencoba membuat panel ulang');
        return reload();
      }
      if(a === 'order-ok'){
        if(!confirm(`Setujui pembayaran ${rp(actEl.dataset.amt)} untuk ${actEl.dataset.name}? Produk akan dikirim ke pembeli.`)) return;
        await api('/api/admin/transactions/' + actEl.dataset.id + '/approve', {method:'POST'});
        toast('Pesanan disetujui');
        return reload();
      }
      if(a === 'order-no'){
        if(!confirm('Tolak pesanan ini? Stok dan link produk akan dikembalikan.')) return;
        await api('/api/admin/transactions/' + actEl.dataset.id + '/reject', {method:'POST'});
        toast('Pesanan ditolak');
        return reload();
      }
      if(a === 'topup-ok'){
        if(!confirm(`Setujui top up ${rp(actEl.dataset.amt)} untuk @${actEl.dataset.u}? Saldo akan langsung ditambahkan.`)) return;
        await api('/api/admin/topups/' + actEl.dataset.id + '/approve', {method:'POST'});
        toast('Top up disetujui, saldo ditambahkan');
        return reload();
      }
      if(a === 'topup-no'){
        if(!confirm('Tolak top up ini?')) return;
        await api('/api/admin/topups/' + actEl.dataset.id + '/reject', {method:'POST'});
        toast('Top up ditolak');
        return reload();
      }
      if(a === 'popular'){
        const p = adminProducts.find(x => x.id === id);
        await api('/api/admin/products/' + id, {method:'PATCH', body:{popular: !p.popular}});
        toast(p.popular ? `${p.name} dihapus dari populer` : `${p.name} masuk produk populer`);
        return reload();
      }
      if(a === 'catdel'){
        await api('/api/admin/categories/' + encodeURIComponent(actEl.dataset.c), {method:'DELETE'});
        toast('Kategori dihapus');
        await reload(); return;
      }
      if(a === 'avatar-del'){
        await api('/api/me/avatar', {method:'PATCH', body:{img: null}});
        await refresh();
        toast('Foto profil dihapus');
        return render();
      }
      if(a === 'del'){
        await api('/api/admin/products/' + id, {method:'DELETE'});
        toast('Produk dihapus');
        return reload();
      }
    }catch(err){ toast(err.message); }
    return;
  }
  const goEl = e.target.closest('[data-go]');
  if(goEl) go(goEl.dataset.go, goEl.dataset.p ?? null);
});

document.addEventListener('change', async e => {
  const t = e.target;
  try{
    if(t.id === 'prodFiles'){ renderPickList(t.files); return; }
    if(t.id === 'imgInput'){
      readImage(t.files[0], dataUrl => {
        window.__pendingImg = dataUrl;
        $('#imgPreview').innerHTML = `<img src="${dataUrl}" alt="Pratinjau">`;
      });
      return;
    }
    if(t.hasAttribute('data-mode')){
      const n = t.parentElement.querySelector('input[name=stock]');
      if(n) n.style.display = t.value === 'stock' ? '' : 'none';
      return;
    }
    if(t.hasAttribute('data-proof')){
      readImage(t.files[0], dataUrl => {
        window.__proof = dataUrl;
        const box = $('#proofPrev');
        if(box) box.innerHTML = `<img class="proof" src="${dataUrl}" alt="Bukti transfer">`;
      }, 800);
      return;
    }
    if(t.hasAttribute('data-avatar')){
      readImage(t.files[0], async dataUrl => {
        try{
          await api('/api/me/avatar', {method:'PATCH', body:{img: dataUrl}});
          await refresh();
          toast('Foto profil diperbarui');
          render();
        }catch(err){ toast(err.message); }
      }, 192);
      return;
    }
    if(t.hasAttribute('data-cat')){
      await api('/api/admin/products/' + t.dataset.cat, {method:'PATCH', body:{cat: t.value}});
      toast('Kategori produk diperbarui');
      await reload(); return;
    }
    if(t.dataset.photo){
      readImage(t.files[0], async dataUrl => {
        await api('/api/admin/products/' + t.dataset.photo, {method:'PATCH', body:{img: dataUrl}});
        toast('Foto produk diperbarui');
        reload();
      });
      return;
    }
    if(t.dataset.price){
      const v = Math.max(0, parseInt(t.value, 10) || 0);
      await api('/api/admin/products/' + t.dataset.price, {method:'PATCH', body:{price: v}});
      t.value = v;
      toast('Harga diperbarui');
      await refresh();
      adminProducts = (await api('/api/admin/products')).products;
    }
  }catch(err){ toast(err.message); }
});

document.addEventListener('toggle', e => {
  const d = e.target;
  if(d.dataset && d.dataset.vp && d.tagName === 'DETAILS') d.open ? openVar.add(d.dataset.vp) : openVar.delete(d.dataset.vp);
}, true);

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const fd = Object.fromEntries(new FormData(f));
  try{
    if(f.id === 'authForm') return handleAuth(fd);
    if(f.id === 'otpForm') return verifyOtp(fd);
    if(f.id === 'topupForm'){
      const amount = parseInt(fd.amount, 10);
      return startTopup(amount, payChoice);
    }
    if(f.id === 'profileForm'){
      if(fd.newPassword && fd.newPassword !== fd.confirmPassword){ toast('Konfirmasi password tidak sama'); return; }
      const body = {name: fd.name, username: fd.username};
      if(!f.elements.email.readOnly) body.email = fd.email;
      if(fd.newPassword){ body.newPassword = fd.newPassword; body.currentPassword = fd.currentPassword || ''; }
      await api('/api/me/profile', {method:'PATCH', body});
      await refresh();
      toast('Profil berhasil diperbarui');
      return render();
    }
    if(f.id === 'catForm'){
      await api('/api/admin/categories', {method:'POST', body:{name: fd.name}});
      toast('Kategori ditambahkan');
      await reload(); return;
    }
    if(f.id === 'addForm'){
      const created = await api('/api/admin/products', {method:'POST', body:{
        name: fd.name, cat: fd.cat, price: fd.price, ...stockBody(fd), popular: fd.popular === '1',
        icon: fd.icon, type: fd.type, links: fd.links || '', desc: fd.desc || '',
        img: window.__pendingImg || null
      }});
      window.__pendingImg = null;
      /* Upload file dari perangkat untuk produk yang baru dibuat */
      const picked = [...(document.getElementById('prodFiles')?.files || [])];
      const box = document.getElementById('prodUpProg');
      let failed = [];
      for(let i = 0; i < picked.length; i++){
        const file = picked[i];
        try{
          const nm = document.querySelector('#prodPickList input[data-pickname="' + i + '"]');
          await uploadFile('/api/admin/products/' + created.product.id + '/files', file, pct => showProg(box, pct, '(' + (i + 1) + '/' + picked.length + ') ' + file.name), nm ? nm.value : undefined);
        }catch(e){ failed.push(file.name + ' (' + e.message + ')'); }
      }
      if(box) box.hidden = true;
      if(failed.length) toast('Sebagian file gagal diupload: ' + failed.join(', '));
      else toast('Produk ditambahkan' + (picked.length ? ' + ' + picked.length + ' file' : ''));
      kelolaTab = 'list';
      return reload();
    }
    if(f.classList.contains('stockform')){
      if(!stockOk(fd)){ toast('Stok harus bilangan bulat 0 atau lebih'); return; }
      const p = adminProducts.find(x => x.id === f.dataset.stock);
      await api('/api/admin/products/' + f.dataset.stock, {method:'PATCH', body: stockBody(fd)});
      toast(`Stok ${p ? p.name : 'produk'}: ${fd.mode === 'unlimited' ? 'Unlimited' : fd.mode === 'out' ? 'Habis' : fd.stock}`);
      return reload();
    }
    if(f.classList.contains('vargen')){
      const from = parseInt(fd.from, 10), to = parseInt(fd.to, 10), per = parseInt(fd.per, 10);
      if(!(from >= 1 && to >= from && to - from < 40) || !(per >= 0)){ toast('Isi rentang (maks. 40 varian) dan harga per satuan dengan benar'); return; }
      if(!stockOk(fd)){ toast('Stok harus bilangan bulat 0 atau lebih'); return; }
      const unit = (fd.unit || '').trim(), st = stockBody(fd), items = [];
      for(let i = from; i <= to; i++) items.push({label: i + unit, price: i * per, ...st});
      if(fd.withUnl) items.push({label:'Unlimited', price: parseInt(fd.unlPrice, 10) || 0, ...st});
      const r = await api('/api/admin/products/' + f.dataset.vp + '/variants', {method:'POST', body:{items}});
      toast(`${r.added} varian dibuat`);
      return reload();
    }
    if(f.classList.contains('varadd')){
      if(!stockOk(fd)){ toast('Stok harus bilangan bulat 0 atau lebih'); return; }
      await api('/api/admin/products/' + f.dataset.vp + '/variants', {method:'POST', body:{label: fd.label, price: fd.price, ...stockBody(fd)}});
      toast('Varian ditambahkan');
      return reload();
    }
    if(f.classList.contains('varform')){
      if(!stockOk(fd)){ toast('Stok harus bilangan bulat 0 atau lebih'); return; }
      await api('/api/admin/products/' + f.dataset.vp + '/variants/' + f.dataset.vid, {method:'PATCH', body:{label: fd.label, price: fd.price, ...stockBody(fd)}});
      toast('Varian disimpan');
      return reload();
    }
    if(f.classList.contains('linkform')){
      await api('/api/admin/products/' + f.dataset.link, {method:'PATCH', body:{links: fd.links || ''}});
      toast('Daftar link disimpan');
      return reload();
    }
    if(f.id === 'waPairForm'){
      const r = await api('/api/admin/wa/pair', {method:'POST', body:{phone: fd.phone}});
      waPaint(r);
      clearTimeout(waPoll); waPoll = setTimeout(waMount, 3000);
      return;
    }
    if(f.id === 'couponForm'){
      const pick = n => [...f.querySelectorAll('input[name="' + n + '"]:checked')].map(x => x.value);
      await api('/api/admin/coupons', {method:'POST', body:{code: fd.code, type: fd.type, value: fd.value, maxUses: fd.maxUses, minPurchase: fd.minPurchase, days: fd.days, scope: fd.scope, productIds: pick('pid'), cats: pick('pcat')}});
      toast('Kode promo disimpan dan dikirim ke channel');
      return reload();
    }
    if(f.classList.contains('fileren')){
      window.__focusFile = null;
      await api('/api/admin/products/' + f.dataset.rename + '/files/' + f.dataset.f, {method:'PATCH', body:{name: fd.name}});
      toast('Nama file diubah');
      return reload();
    }
    if(f.id === 'backupForm'){
      if(e.submitter && e.submitter.value === 'telegram'){
        const t = await api('/api/admin/backup/telegram', {method:'POST', body:{password: fd.password}});
        f.reset();
        return toast(t.message);
      }
      const r = await api('/api/admin/backup', {method:'POST', body:{password: fd.password}});
      const link = document.createElement('a');
      link.href = r.url; link.download = '';
      document.body.appendChild(link); link.click(); link.remove();
      f.reset();
      return toast('Backup mulai diunduh');
    }
    if(f.id === 'dlSettingsForm'){
      await api('/api/admin/settings/downloads', {method:'PATCH', body:{max: fd.max, days: fd.days}});
      toast('Batas unduh disimpan');
      return reload();
    }
    if(f.classList.contains('dlprodform')){
      await api('/api/admin/products/' + f.dataset.dlprod + '/downloads', {method:'PATCH', body:{max: fd.max}});
      toast('Batas unduh produk disimpan');
      return reload();
    }
    if(f.dataset.rent){
      await api('/api/admin/products/' + f.dataset.rent + '/rent', {method:'PATCH', body: fd});
      toast('Pengaturan sewa disimpan');
      return reload();
    }
    if(f.dataset.panel){
      await api('/api/admin/products/' + f.dataset.panel + '/panel', {method:'PATCH', body: fd});
      toast('Pengaturan panel disimpan');
      return reload();
    }
    if(f.classList.contains('deliver')){
      await api('/api/admin/transactions/' + f.dataset.trx + '/deliver', {method:'POST', body:fd});
      toast('Pesanan ditandai terkirim');
      return reload();
    }
  }catch(err){ toast(err.message); }
});

document.addEventListener('input', e => {
  if(e.target.id !== 'search') return;
  query = e.target.value;
  if(route === 'home' || route === 'produk'){
    const g = $('#grid');
    const pop = $('#pop');
    if(pop) pop.style.display = query.trim() ? 'none' : '';
    if(g){ g.innerHTML = gridHTML(); requestAnimationFrame(() => fitNames(g)); }
    else go('produk', null, {silentScroll:true});
  } else if(query){
    route = 'produk';
    render();
    $('#search').focus();
  }
});

/* ============ INIT ============ */
/* Geser urutan kategori seperti playlist: tahan ikon titik-titik, lalu geser naik/turun */
(function initCatDrag(){
  let d = null;
  const rowsOf = list => [...list.querySelectorAll('.catrow')];
  function place(){
    const row = d.row, h = row.offsetHeight;
    row.style.transform = '';
    const want = d.y - d.grab;           /* posisi atas baris yang diinginkan (viewport) */
    const center = want + h / 2;
    let sib;
    while((sib = row.previousElementSibling) && sib.classList.contains('catrow') &&
          center < sib.getBoundingClientRect().top + sib.offsetHeight / 2) row.parentElement.insertBefore(row, sib);
    while((sib = row.nextElementSibling) && sib.classList.contains('catrow') &&
          center > sib.getBoundingClientRect().top + sib.offsetHeight / 2) row.parentElement.insertBefore(sib, row);
    row.style.transform = `translateY(${want - row.getBoundingClientRect().top}px)`;
  }
  function tick(){
    if(!d) return;
    /* Gulir otomatis kalau baris diseret dekat tepi layar */
    const edge = 90, vh = window.innerHeight;
    if(d.y < edge) window.scrollBy(0, -Math.ceil((edge - d.y) / 6));
    else if(d.y > vh - edge) window.scrollBy(0, Math.ceil((d.y - (vh - edge)) / 6));
    place();
    d.raf = requestAnimationFrame(tick);
  }
  document.addEventListener('pointerdown', e => {
    const grip = e.target.closest && e.target.closest('.cat-grip');
    if(!grip || d || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const row = grip.closest('.catrow'), list = row.parentElement;
    e.preventDefault();
    d = { row, list, id: e.pointerId, y: e.clientY, grab: e.clientY - row.getBoundingClientRect().top,
          before: rowsOf(list).map(r => r.dataset.c).join('\n'), raf: 0 };
    row.classList.add('dragging'); list.classList.add('sorting');
    try{ grip.setPointerCapture(e.pointerId); }catch(_){}
    d.raf = requestAnimationFrame(tick);
  });
  document.addEventListener('pointermove', e => {
    if(d && e.pointerId === d.id){ d.y = e.clientY; e.preventDefault(); }
  }, {passive:false});
  async function finish(e){
    if(!d || e.pointerId !== d.id) return;
    const cur = d; d = null;
    cancelAnimationFrame(cur.raf);
    cur.row.style.transform = '';
    cur.row.classList.remove('dragging'); cur.list.classList.remove('sorting');
    const order = rowsOf(cur.list).map(r => r.dataset.c);
    if(order.join('\n') === cur.before) return;
    try{
      await api('/api/admin/categories/order', {method:'PUT', body:{order}});
      toast('Urutan kategori disimpan');
    }catch(err){ toast(err.message || 'Gagal menyimpan urutan'); }
    await reload();
  }
  document.addEventListener('pointerup', finish);
  document.addEventListener('pointercancel', finish);
  document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest('.cat-grip')) e.preventDefault(); });
})();

(async function init(){
  initSmooth();
  const params = new URLSearchParams(location.search);
  try{ await refresh(); }catch(e){ toast('Gagal memuat data: ' + e.message); }
  if(params.get('topup')){
    toast('Pembayaran diterima. Saldo akan masuk setelah dikonfirmasi.');
    history.replaceState({}, '', '/');
    setTimeout(() => refresh().then(render), 3000);
  }
  initGoogle();
  runSplash();
  render({anim:true});
})();

window.addEventListener('load', () => fitNames());


