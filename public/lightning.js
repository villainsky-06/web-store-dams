/* Percikan petir biru bercabang di sekitar logo header (digambar dengan canvas) */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.querySelector('.lg-arc');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, strikes = [], raf = 0, timer = 0;
  // area logo di dalam canvas (canvas = 128% x 144% dari logo)
  var LX = 0.14 / 1.28, LW = 1 / 1.28, LY = 0.22 / 1.44, LH = 1 / 1.44;

  function size(){
    var wrap = cv.closest('.lg-wrap');
    var w = wrap.offsetWidth, h = wrap.offsetHeight;
    if (!w || !h) return;
    var px = w * 0.14, py = h * 0.22;
    cv.style.left = -px + 'px'; cv.style.top = -py + 'px';
    cv.style.width = (w + px * 2) + 'px'; cv.style.height = (h + py * 2) + 'px';
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = w + px * 2; H = h + py * 2;
    cv.width = Math.max(1, W * dpr); cv.height = Math.max(1, H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function rnd(a, b){ return a + Math.random() * (b - a); }

  // zig-zag bertingkat (midpoint displacement) = bentuk petir tipis dan patah-patah
  function path(x1, y1, x2, y2, disp, pts){
    if (disp < 0.9) { pts.push([x2, y2]); return; }
    var mx = (x1 + x2) / 2 + rnd(-disp, disp), my = (y1 + y2) / 2 + rnd(-disp, disp);
    path(x1, y1, mx, my, disp / 2, pts);
    path(mx, my, x2, y2, disp / 2, pts);
  }
  function build(x1, y1, ang, len, power, out){
    var x2 = x1 + Math.cos(ang) * len, y2 = y1 + Math.sin(ang) * len;
    var pts = [[x1, y1]];
    path(x1, y1, x2, y2, len * 0.28, pts);
    out.push({ pts: pts, power: power });
    if (power < 0.35) return;
    for (var i = 2; i < pts.length - 1; i++) {
      if (Math.random() < 0.22) {
        var da = rnd(0.5, 1.2) * (Math.random() < 0.5 ? -1 : 1);
        build(pts[i][0], pts[i][1], ang + da, len * rnd(0.3, 0.55), power * 0.55, out);
      }
    }
  }
  // titik awal di pinggir logo, arah keluar menjauhi pusat
  function spawn(){
    var cx = W * (LX + LW / 2), cy = H * (LY + LH / 2);
    var t = Math.random(), x, y, ang;
    var side = Math.random();
    if (side < 0.38) { x = W * (LX + LW * t); y = H * LY + H * LH * 0.08; ang = -Math.PI / 2 + rnd(-0.9, 0.9); }      // atas
    else if (side < 0.62) { x = W * (LX + LW * t); y = H * (LY + LH * 0.95); ang = Math.PI / 2 + rnd(-0.9, 0.9); }    // bawah
    else if (side < 0.82) { x = W * (LX + LW * 0.03); y = H * (LY + LH * rnd(0.2, 0.8)); ang = Math.PI + rnd(-0.8, 0.8); } // kiri
    else { x = W * (LX + LW * 0.98); y = H * (LY + LH * rnd(0.2, 0.8)); ang = rnd(-0.8, 0.8); }                         // kanan
    var out = [], len = H * rnd(0.4, 0.8);
    build(x, y, ang, len, 1, out);
    strikes.push({ segs: out, born: performance.now(), life: rnd(160, 340) });
    if (Math.random() < 0.35) { // kadang dua arus sekaligus
      var o2 = []; build(x + rnd(-8, 8), y + rnd(-4, 4), ang + rnd(-0.6, 0.6), len * rnd(0.6, 1), 0.8, o2);
      strikes.push({ segs: o2, born: performance.now(), life: rnd(120, 260) });
    }
  }
  function stroke(pts, w, color, blur){
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineWidth = w; ctx.strokeStyle = color; ctx.shadowColor = '#2a86ff'; ctx.shadowBlur = blur; ctx.stroke();
  }
  function frame(now){
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    strikes = strikes.filter(function(s){ return now - s.born < s.life; });
    strikes.forEach(function(s){
      var k = 1 - (now - s.born) / s.life;
      var flick = Math.random() < 0.3 ? rnd(0.25, 0.6) : 1; // kedip cepat
      var a = k * flick;
      s.segs.forEach(function(g){
        var pa = a * g.power;
        stroke(g.pts, 4 * g.power + 1.2, 'rgba(30,110,255,' + (0.28 * pa).toFixed(3) + ')', 14);
        stroke(g.pts, 2 * g.power + .5, 'rgba(90,175,255,' + (0.8 * pa).toFixed(3) + ')', 8);
        stroke(g.pts, 1 * g.power + .3, 'rgba(235,248,255,' + Math.min(1, pa * 1.1).toFixed(3) + ')', 3);
      });
    });
    ctx.globalCompositeOperation = 'source-over';
    if (strikes.length) raf = requestAnimationFrame(frame);
    else { raf = 0; ctx.clearRect(0, 0, W, H); }
  }
  function loop(){
    if (!document.hidden && W > 0) {
      var n = Math.random() < 0.4 ? 2 : 1;
      for (var i = 0; i < n; i++) spawn();
      if (!raf) raf = requestAnimationFrame(frame);
    }
    timer = setTimeout(loop, rnd(400, 1300));
  }
  window.__lgSpark = function(){ spawn(); if(!raf) raf = requestAnimationFrame(frame); };
  size();
  addEventListener('resize', size);
  timer = setTimeout(loop, 600);
})();
