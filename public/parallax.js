/* Foto banner naik lebih lambat daripada scroll, jadi kartu hero tampak menimpa foto.
   Memakai properti CSS "translate" (terpisah dari transform milik animasi lain). */
(function(){
  var app = document.getElementById('app');
  if(!app || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var el = null, ticking = false, K = 0.45;
  function upd(){
    ticking = false;
    if(!el || !el.isConnected) el = app.querySelector('.banner');
    if(!el) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var t = Math.min(Math.max(y, 0) * K, el.offsetHeight * .7);
    el.style.translate = t > 0.5 ? '0 ' + t.toFixed(1) + 'px' : '';
  }
  function req(){ if(!ticking){ ticking = true; requestAnimationFrame(upd); } }
  window.addEventListener('scroll', req, {passive: true});
  window.addEventListener('resize', req);
  new MutationObserver(req).observe(app, {childList: true});
  req();
})();
