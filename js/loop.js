/* ===========================================================================
   ONE RAID STUDIO: loop.js
   The home page's portfolio marquee. CSS does the moving; this file only
   decides when it may move: no reduced-motion setting, and on screen. Without this file the strip is a plain swipeable row.
   =========================================================================== */
(function () {
  'use strict';

  var loop = document.querySelector('[data-loop]');
  var track = loop && loop.querySelector('[data-loop-track]');
  if (!loop || !track) return;

  var SPEED = 40; // pixels per second, the same on a phone and an ultrawide
  var reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function allowed() {
    return document.body.getAttribute('data-motion') === 'max' && !(reduced && reduced.matches);
  }

  function fitSpeed() {
    var w = track.getBoundingClientRect().width;
    if (w) loop.style.setProperty('--loop-dur', Math.round(w / SPEED) + 's');
  }

  function update() {
    var on = allowed();
    loop.classList.toggle('is-running', on);
    if (on) fitSpeed();
  }

  // Stop drawing frames while the strip is off-screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      loop.classList.toggle('is-offscreen', !entries[0].isIntersecting);
    }).observe(loop);
  }

  // Follow the footer's motion switch and the OS setting as they change.
  if ('MutationObserver' in window) {
    new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['data-motion'] });
  }
  if (reduced) {
    if (reduced.addEventListener) reduced.addEventListener('change', update);
    else if (reduced.addListener) reduced.addListener(update);
  }

  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(fitSpeed, 200);
  }, { passive: true });
  // Lazy images change nothing here (fixed widths), but web fonts can nudge captions.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSpeed);

  update();
})();
