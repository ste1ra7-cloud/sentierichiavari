/* Sentieri Chiavari - script unico, nessuna dipendenza */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  // Menu mobile
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // Anno nel copyright
  var y = d.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // Torna su
  var top = d.querySelector('.totop');
  if (top) {
    var tick = false;
    addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        top.classList.toggle('on', scrollY > 300);
        tick = false;
      });
    }, { passive: true });
  }

  // Contenuti esterni (YouTube, Google Maps) caricati solo al clic
  d.querySelectorAll('.embed button[data-src]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = b.dataset.src;
      f.title = b.dataset.title || '';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });

  // Lightbox galleria (senza JS i link aprono l'immagine intera)
  var links = Array.prototype.slice.call(d.querySelectorAll('.gallery a'));
  var box = d.getElementById('lightbox');
  if (!links.length || !box || !box.showModal) return;
  var img = d.createElement('img'), cap = box.querySelector('figcaption'), cur = 0;
  img.alt = '';
  box.querySelector('figure').prepend(img);
  function show(i) {
    cur = (i + links.length) % links.length;
    img.src = links[cur].href;
    img.alt = links[cur].querySelector('img').alt;
    cap.textContent = links[cur].title;
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(i); box.showModal(); });
  });
  box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
  box.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  box.addEventListener('close', function () { img.removeAttribute('src'); });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
