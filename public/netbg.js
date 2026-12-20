/* Latar jaringan segitiga (gaya Diezy Jadibot): simpul bercahaya + garis cyan panjang.
   Hanya tampilan. Penuh di Home, lebih redup di halaman lain. Berhenti saat tab disembunyikan. */
(function(){
  var cv = document.getElementById('netbg');
  if(!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), W = 0, H = 0, pts = [], raf = 0, rgb = '56,189,248';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var K = 4; /* tiap simpul tersambung ke 3 tetangga terdekat */
  function color(){
    var v = getComputedStyle(document.documentElement).getPropertyValue('--net').trim();
    if(v) rgb = v;
  }
  function mk(i){
    var teal = Math.random() < .35;
    return {x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      r: 2.4 + Math.random() * 2.4, teal: teal};
  }
  function size(){
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(64, Math.max(34, W * H / 11000)));
    while(pts.length < n) pts.push(mk(pts.length));
    pts.length = n;
  }
  function draw(move, f){
    f = f || 1;
    ctx.clearRect(0, 0, W, H);
    var i, j, p, q, dx, dy, a, k, d, order, seen = {}, key, maxD = Math.max(W, H) * .62;
    for(i = 0; i < pts.length; i++){
      p = pts[i];
      if(move){
        p.x += p.vx * f; p.y += p.vy * f;
        if(p.x < -30) p.x = W + 30; else if(p.x > W + 30) p.x = -30;
        if(p.y < -30) p.y = H + 30; else if(p.y > H + 30) p.y = -30;
      }
    }
    for(i = 0; i < pts.length; i++){
      p = pts[i]; order = [];
      for(j = 0; j < pts.length; j++){
        if(j === i) continue;
        q = pts[j]; dx = p.x - q.x; dy = p.y - q.y;
        order.push([dx * dx + dy * dy, j]);
      }
      order.sort(function(A, B){ return A[0] - B[0]; });
      for(k = 0; k < K && k < order.length; k++){
        j = order[k][1]; key = i < j ? i + '_' + j : j + '_' + i;
        if(seen[key]) continue; seen[key] = 1;
        q = pts[j]; d = Math.sqrt(order[k][0]);
        if(d > maxD) continue;
        a = (.62 - (d / maxD) * .38) * (document.documentElement.dataset.theme === 'light' ? .75 : 1);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a.toFixed(3) + ')';
        ctx.lineWidth = k === 0 ? 1.7 : 1.1;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
    var light = document.documentElement.dataset.theme === 'light';
    for(i = 0; i < pts.length; i++){
      p = pts[i];
      var c = p.teal ? '45,212,191' : rgb;
      if(!light){ /* mode gelap: simpul bercahaya */
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        g.addColorStop(0, 'rgba(' + c + ',.5)'); g.addColorStop(1, 'rgba(' + c + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.4, 0, 6.2832); ctx.fill();
      }
      ctx.fillStyle = light ? 'rgba(' + c + ',.8)' : 'rgba(' + c + ',.95)';
      ctx.beginPath(); ctx.arc(p.x, p.y, light ? p.r * .8 : p.r, 0, 6.2832); ctx.fill();
    }
  }
  var last = 0;
  /* Saat halaman sedang di-scroll: konstelasi berhenti digambar ulang dan blur kartu dimatikan sementara (lihat diezy.css .scrolling).
     Setelah berhenti scroll ~0,16 detik semuanya hidup lagi. Ini yang paling meringankan scroll di HP. */
  var scrolling = false, stT = 0, root = document.documentElement;
  window.addEventListener('scroll', function(){
    if(!scrolling){ scrolling = true; root.classList.add('scrolling'); }
    clearTimeout(stT);
    stT = setTimeout(function(){ scrolling = false; root.classList.remove('scrolling'); }, 160);
  }, {passive: true});
  /* 60 fps penuh: gerak dihitung dari selisih waktu antar frame, jadi kecepatan tetap sama di layar 60/90/120 Hz dan tetap halus saat frame sempat turun */
  function loop(t){
    raf = requestAnimationFrame(loop);
    var f = last ? Math.min(3, (t - last) / 16.667) : 1; last = t;
    if(!scrolling && !root.classList.contains('theme-switching')) draw(true, f);
  }
  function start(){ if(!raf && !reduce){ last = 0; raf = requestAnimationFrame(loop); } }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf = 0; } }
  color(); size(); draw(false); start();
  window.addEventListener('resize', function(){ size(); draw(false); });
  document.addEventListener('visibilitychange', function(){ document.hidden ? stop() : start(); });
  new MutationObserver(function(){ color(); if(reduce) draw(false); }).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

  /* Home = mesh penuh; halaman lain = redup (hanya mengubah class, tidak menyentuh logika) */
  var app = document.getElementById('app');
  function mark(){ document.documentElement.classList.toggle('on-home', !!(app && app.querySelector('.hero'))); }
  if(app){ mark(); new MutationObserver(mark).observe(app, {childList: true}); }
})();
