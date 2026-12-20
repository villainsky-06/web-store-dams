/* Latar "Sonar Grid": titik-titik rapi yang membalas sentuhan dengan gelombang cincin yang menyebar.
   Port ke JavaScript biasa dari komponen React SonarGrid (21st.dev). Hanya tampilan.
   - Cincin muncul sendiri tiap beberapa detik dan saat layar disentuh / diklik.
   - Tidak ada animasi terus-menerus: saat tidak ada cincin, kanvas diam dan tidak menggambar ulang (hemat baterai).
   - Penuh di Home, lebih redup di halaman lain (diatur CSS #netbg). Berhenti saat tab disembunyikan.
   - Warna diambil dari variabel CSS --net (R,G,B), jadi mengikuti tema gelap/terang. */
(function(){
  var cv = document.getElementById('netbg');
  if(!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), root = document.documentElement;
  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches: false};
  var MAX_DPR = 2, TAU = Math.PI * 2;

  /* Pengaturan (sama dengan props SonarGrid) */
  var O = {
    spacing: 26,        /* jarak antar titik (px) */
    dotRadius: 1.4,     /* radius titik saat diam */
    baseOpacity: .3,    /* opasitas titik saat diam; titik di gelombang naik ke 1 */
    pingEvery: 2.4,     /* detik antar gelombang otomatis, 0 = mati */
    speed: 260,         /* kecepatan gelombang (px/detik) */
    ringWidth: 90,      /* tebal gelombang (px) */
    amplitude: 2.2,     /* seberapa besar titik membesar di puncak gelombang */
    maxRings: 6,        /* maksimal cincin bersamaan */
    interactive: true,  /* sentuh / klik memancarkan gelombang */
    pingArea: [.08, .1, .92, .9]
  };

  var W = 0, H = 0, rgb = '56,189,248', rings = [], raf = 0, timer = 0, seeded = false, scrolling = false, stT = 0;
  var nextPing = performance.now() + O.pingEvery * 1000;

  function color(){
    var v = getComputedStyle(root).getPropertyValue('--net').trim();
    if(v) rgb = v;
  }
  function isLight(){ return root.dataset.theme === 'light'; }

  function addRing(x, y, born){
    rings.push({x: x, y: y, born: born});
    while(rings.length > O.maxRings) rings.shift();
  }

  function draw(now){
    var lifetime = (Math.hypot(W, H) + O.ringWidth) / O.speed; /* detik sampai cincin keluar layar */
    rings = rings.filter(function(r){ return (now - r.born) / 1000 < lifetime; });
    var live = rings.map(function(r){
      var age = (now - r.born) / 1000, radius = age * O.speed;
      return {x: r.x, y: r.y, radius: radius, reach: radius + O.ringWidth, fade: 1 - age / lifetime};
    });
    var base = isLight() ? Math.min(1, O.baseOpacity + .14) : O.baseOpacity;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgb(' + rgb + ')';
    var cols = Math.ceil(W / O.spacing) + 1, rows = Math.ceil(H / O.spacing) + 1;
    var ox = (W - (cols - 1) * O.spacing) / 2, oy = (H - (rows - 1) * O.spacing) / 2;
    var hot = [], i, j, k, cx, cy, energy, r, dist, t, e;

    /* Tahap 1: semua titik diam digambar sekaligus dalam satu path */
    ctx.globalAlpha = base;
    ctx.beginPath();
    for(i = 0; i < cols; i++){
      cx = ox + i * O.spacing;
      for(j = 0; j < rows; j++){
        cy = oy + j * O.spacing; energy = 0;
        for(k = 0; k < live.length; k++){
          r = live[k];
          if(Math.abs(cx - r.x) > r.reach || Math.abs(cy - r.y) > r.reach) continue;
          dist = Math.abs(Math.hypot(cx - r.x, cy - r.y) - r.radius);
          if(dist >= O.ringWidth) continue;
          t = 1 - dist / O.ringWidth;
          e = t * t * (3 - 2 * t) * r.fade; /* smoothstep, memudar seiring umur */
          if(e > energy) energy = e;
        }
        if(energy < .01){ ctx.moveTo(cx + O.dotRadius, cy); ctx.arc(cx, cy, O.dotRadius, 0, TAU); }
        else hot.push(cx, cy, energy);
      }
    }
    ctx.fill();

    /* Tahap 2: hanya titik di gelombang yang punya alpha dan radius sendiri */
    for(k = 0; k < hot.length; k += 3){
      ctx.globalAlpha = base + (1 - base) * hot[k + 2];
      ctx.beginPath();
      ctx.arc(hot[k], hot[k + 1], O.dotRadius * (1 + O.amplitude * hot[k + 2]), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function size(){
    W = Math.max(1, window.innerWidth); H = Math.max(1, window.innerHeight);
    var dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if(!seeded){
      /* Satu gelombang sudah setengah jalan, supaya tampilan pertama langsung terlihat hidup */
      seeded = true;
      var a = O.pingArea;
      if(!reduceMQ.matches) addRing(W * (a[0] + (a[2] - a[0]) * .68), H * (a[1] + (a[3] - a[1]) * .34), performance.now() - 500);
    }
    draw(performance.now());
  }

  function tick(now){
    raf = 0;
    if(document.hidden) return;
    if(reduceMQ.matches){ rings = []; draw(now); return; }
    if(scrolling){ raf = requestAnimationFrame(tick); return; } /* saat scroll tidak menggambar ulang (ringan) */
    if(root.classList.contains('theme-switching')){ raf = requestAnimationFrame(tick); return; }
    if(O.pingEvery > 0 && now >= nextPing){
      var a = O.pingArea;
      addRing(W * (a[0] + Math.random() * (a[2] - a[0])), H * (a[1] + Math.random() * (a[3] - a[1])), now);
      nextPing = now + O.pingEvery * 1000;
    }
    draw(now);
    if(rings.length) raf = requestAnimationFrame(tick);
    else if(O.pingEvery > 0){ clearTimeout(timer); timer = setTimeout(function(){ tick(performance.now()); }, Math.max(16, nextPing - now)); }
  }
  function wake(){
    if(!raf){ clearTimeout(timer); raf = requestAnimationFrame(tick); }
  }

  /* Sentuh / klik di mana saja memancarkan gelombang dari titik itu */
  document.addEventListener('pointerdown', function(e){
    if(!O.interactive || reduceMQ.matches || document.hidden) return;
    addRing(e.clientX, e.clientY, performance.now());
    wake();
  }, {passive: true});

  /* Saat halaman di-scroll: kanvas berhenti digambar ulang dan blur kartu dimatikan sementara (lihat diezy.css .scrolling).
     Sekitar 0,16 detik setelah scroll berhenti semuanya hidup lagi. */
  window.addEventListener('scroll', function(){
    if(!scrolling){ scrolling = true; root.classList.add('scrolling'); }
    clearTimeout(stT);
    stT = setTimeout(function(){ scrolling = false; root.classList.remove('scrolling'); wake(); }, 160);
  }, {passive: true});

  window.addEventListener('resize', function(){ size(); wake(); });
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ if(raf){ cancelAnimationFrame(raf); raf = 0; } clearTimeout(timer); }
    else wake();
  });
  if(reduceMQ.addEventListener) reduceMQ.addEventListener('change', wake);
  new MutationObserver(function(){ color(); draw(performance.now()); wake(); }).observe(root, {attributes: true, attributeFilter: ['data-theme']});

  color(); size(); wake();

  /* Home = penuh; halaman lain = redup (hanya mengubah class, tidak menyentuh logika) */
  var app = document.getElementById('app');
  function mark(){ root.classList.toggle('on-home', !!(app && app.querySelector('.hero'))); }
  if(app){ mark(); new MutationObserver(mark).observe(app, {childList: true}); }
})();
