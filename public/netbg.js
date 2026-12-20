/* Latar Animated Grid sekarang murni CSS (lihat #netbg di diezy.css): tanpa canvas, tanpa WebGL, tanpa loop JavaScript.
   File ini hanya menandai halaman Home dengan class "on-home" supaya latar penuh di Home dan lebih redup di halaman lain. */
(function(){
  var root = document.documentElement, app = document.getElementById('app');
  function mark(){ root.classList.toggle('on-home', !!(app && app.querySelector('.hero'))); }
  if(app){ mark(); new MutationObserver(mark).observe(app, {childList: true}); }
})();
